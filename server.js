const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');
const {
  LOCKED_STATUSES,
  CANONICAL_STATUSES,
  syncDerivedStateFlags,
  canExecuteTrades,
  validateEventConfigPayload,
  validateActionEligibility,
  canTransitionTo,
  formatStatusLabel,
  pluralize
} = require('./server/state_machine');
const {
  generateCryptoSeed,
  createSeededRng,
  randomGaussian,
  initializeStockStochastics,
  computeMultiFactorStep,
  calculateOrderFlowImpact
} = require('./server/market_engine');
const {
  calculateLeaderboard: calculateLeaderboardEngine,
  calculateTeamInvestments: calculateTeamInvestmentsEngine,
  calculateMarketIndices: calculateMarketIndicesEngine,
  calculateTeamSectorAllocations: calculateTeamSectorAllocationsEngine
} = require('./server/accounting');
const {
  getReadingWindowForDuration,
  validateScheduleFeasibility
} = require('./server/news_scheduler');
const {
  serializeSessions,
  restoreSessions
} = require('./server/persistence');
const {
  sanitizeCsvCell
} = require('./server/sanitizer');
const logger = require('./server/logger');

let serverSimulationSeed = generateCryptoSeed();
let simulationRng = createSeededRng(serverSimulationSeed);

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({
  server,
  maxPayload: 64 * 1024 // 64 KB WebSocket frame cap to prevent memory exhaustion
});

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const LOGS_DIR = path.join(__dirname, 'logs');
if (!fs.existsSync(LOGS_DIR)) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
}

// Institutional HTTP Security Headers Middleware (100% Offline-First Compatible)
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' ws: wss: http: https:; font-src 'self' data:;"
  );
  next();
});

// Lightweight API Rate Limiter (240 req/min per IP, bypassed in automated test runs)
const apiRateMap = new Map();
app.use('/api', (req, res, next) => {
  if (process.env.NODE_ENV === 'test' || (process.argv[2] || '').toLowerCase() === 'test') return next();
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  let bucket = apiRateMap.get(ip);
  if (!bucket || now > bucket.resetAt) {
    bucket = { count: 1, resetAt: now + 60000 };
    apiRateMap.set(ip, bucket);
  } else {
    bucket.count++;
    if (bucket.count > 240) {
      return res.status(429).json({ error: 'Too many API requests. Please slow down.' });
    }
  }
  next();
});

app.use(express.static(path.join(__dirname, 'public'), {
  etag: true,
  maxAge: 0,
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    }
  }
}));
app.use(express.json({ limit: '10mb' }));

// ==========================================
// 1. CREDENTIALS, TIMING-SAFE AUTH & RATE LIMITING
// ==========================================
function generateEphemeralPin() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let pin = '';
  for (let i = 0; i < 6; i++) {
    pin += chars[crypto.randomInt(0, chars.length)];
  }
  return pin;
}

const useSecurePins = process.env.SECURE_PINS === '1';
const BOOT_PINS = {
  host: process.env.HOST_PIN || (useSecurePins ? generateEphemeralPin() : 'host'),
  projector: process.env.PROJECTOR_PIN || (useSecurePins ? generateEphemeralPin() : 'screen'),
  sound: process.env.SOUND_PIN || (useSecurePins ? generateEphemeralPin() : 'sound'),
  winner: process.env.WINNER_PIN || (useSecurePins ? generateEphemeralPin() : 'winner')
};

const USERS = {
  host: { username: 'host', password: BOOT_PINS.host, altPassword: process.env.HOST_PIN || (useSecurePins ? null : 'host2026'), role: 'HOST', id: 'host', name: 'Master Control' },
  projector: { username: 'projector', password: BOOT_PINS.projector, altPassword: process.env.PROJECTOR_PIN || (useSecurePins ? null : 'screen2026'), role: 'PROJECTOR', id: 'PROJECTOR', name: 'Main Stage Projector' },
  sound: { username: 'sound', password: BOOT_PINS.sound, altPassword: process.env.SOUND_PIN || (useSecurePins ? null : 'sound2026'), role: 'SOUND_CONSOLE', id: 'SOUND_CONSOLE', name: 'Hall Sound System' },
  winner: { username: 'winner', password: BOOT_PINS.winner, altPassword: process.env.WINNER_PIN || (useSecurePins ? null : 'winner2026'), role: 'WINNER_DISPLAY', id: 'WINNER_DISPLAY', name: 'Winner Presentation Stage' }
};

function safeCompareStrings(inputStr, targetStr) {
  if (typeof inputStr !== 'string' || typeof targetStr !== 'string') return false;
  const hashA = crypto.createHash('sha256').update(inputStr).digest();
  const hashB = crypto.createHash('sha256').update(targetStr).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

// Per-IP Login Rate Limiter (Max 12 failed attempts per 60s window)
const loginAttemptsByIp = new Map();
function checkLoginRateLimit(ip) {
  const now = Date.now();
  const rec = loginAttemptsByIp.get(ip);
  if (!rec || now > rec.resetAt) {
    return { allowed: true };
  }
  if (rec.failedCount >= 12) {
    const waitSec = Math.ceil((rec.resetAt - now) / 1000);
    return {
      allowed: false,
      waitSec,
      message: `Too many failed login attempts. Please wait ${waitSec} seconds before trying again.`
    };
  }
  return { allowed: true };
}

function recordFailedLoginAttempt(ip) {
  const now = Date.now();
  const rec = loginAttemptsByIp.get(ip);
  if (!rec || now > rec.resetAt) {
    loginAttemptsByIp.set(ip, { failedCount: 1, resetAt: now + 60000 });
  } else {
    rec.failedCount++;
  }
}

function clearLoginAttempts(ip) {
  loginAttemptsByIp.delete(ip);
}

// token -> { token, role, id, name, username, members, lastOrderAt }
const sessions = new Map();
// teamId -> active WebSocket (single-session desk lock)
const activeSocketByTeamId = new Map();

// Dedicated event-hall sound system output clients registry
const soundClients = new Set();
let activeCountdownTimer = null;
let activeCountdownInterval = null;

function clearActiveCountdownTimers() {
  if (activeCountdownTimer) { clearTimeout(activeCountdownTimer); activeCountdownTimer = null; }
  if (activeCountdownInterval) { clearInterval(activeCountdownInterval); activeCountdownInterval = null; }
}

function getCountdownSnapshot(nowMs = Date.now()) {
  const scheduledTargetMs = (typeof gameState !== 'undefined' && gameState.scheduledStartTime) ? Date.parse(gameState.scheduledStartTime) : NaN;
  const scheduledStartRemainingMs =
    (typeof gameState !== 'undefined' && gameState.status === 'SCHEDULED' && Number.isFinite(scheduledTargetMs))
      ? Math.max(0, scheduledTargetMs - nowMs)
      : null;

  const activeCountdown = (typeof gameState !== 'undefined' && gameState.activeCountdown)
    ? {
        ...gameState.activeCountdown,
        remainingMs: Math.max(0, gameState.activeCountdown.targetServerTimeMs - nowMs),
        remainingSeconds: Math.max(0, Math.ceil((gameState.activeCountdown.targetServerTimeMs - nowMs) / 1000))
      }
    : null;

  return { serverTimeMs: nowMs, scheduledStartRemainingMs, activeCountdown };
}

// ==========================================
// 2. AUDIT LOGGING & TRADE LEDGER ENGINE
// ==========================================
const sessionStartTimestamp = new Date().toISOString();
const auditFilename = `AUDIT_LOG_${sessionStartTimestamp.replace(/[:.]/g, '-')}.json`;
const auditFilePath = path.join(LOGS_DIR, auditFilename);

const auditLog = {
  event_session: 'THE_TRADING_FLOOR',
  start_time: sessionStartTimestamp,
  export_time: sessionStartTimestamp,
  total_records: 0,
  timeline_events: []
};

// Authoritative global executed trades ledger
const executedTrades = [];
let tradeSeqCounter = 0;

// Per-day fired news events registry to prevent duplicate triggers within same trading day
const firedNewsEventsPerDay = new Map(); // key: `day_${dayNum}_${event_id}`, value: true

let seqCounter = 0;
let isAuditDirty = false;
let isFlushingAudit = false;
let isStateDirty = false;

function recordAuditEvent(type, extraFields = {}) {
  seqCounter++;
  const entry = {
    seq: seqCounter,
    exact_timestamp: new Date().toISOString(),
    game_day: gameState ? gameState.currentDay : 1,
    game_second: gameState ? gameState.elapsedSeconds : 0,
    type,
    ...extraFields
  };
  auditLog.timeline_events.push(entry);
  auditLog.total_records = auditLog.timeline_events.length;
  auditLog.export_time = entry.exact_timestamp;
  isAuditDirty = true;
  isStateDirty = true;
}

function flushAuditLogToDisk() {
  if (!isAuditDirty || isFlushingAudit) return;
  isFlushingAudit = true;
  isAuditDirty = false;

  // Asynchronous non-blocking serialization & atomic .tmp + rename write
  const tmpAuditPath = auditFilePath + '.tmp';
  fs.writeFile(tmpAuditPath, JSON.stringify(auditLog), (err) => {
    if (err) {
      isFlushingAudit = false;
      isAuditDirty = true;
      console.error('[AUDIT ERROR]', err.message);
      return;
    }
    fs.rename(tmpAuditPath, auditFilePath, (renameErr) => {
      isFlushingAudit = false;
      if (renameErr) {
        isAuditDirty = true;
        console.error('[AUDIT ERROR]', renameErr.message);
      }
    });
  });
}
setInterval(flushAuditLogToDisk, 5000);

// Note: sanitizeCsvCell imported from ./server/sanitizer

// ==========================================
// 3. SCENARIO & SHARE UNIVERSE INITIALIZATION
// ==========================================
let activeScenarioMode = 'live'; // 'live' or 'test'
let scenarioData = null;
let companies = [];
let newsEvents = [];
let teams = {};
let gameState = {
  eventId: 'EVT_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8).toUpperCase(),
  stateVersion: 1,
  isReset: false,
  resetMessage: null,
  title: 'The Trading Floor Championship',
  subtitle: 'Gujarat Technological University • Intra-College Trading Championship',
  institution: 'Gujarat Technological University',
  status: 'SETUP',
  configLocked: false,
  startMode: 'IMMEDIATE',
  scheduledStartTime: null,
  pausePolicy: 'TRADING_TIME',
  currentDay: 1,
  totalDays: 3,
  dayDurationSeconds: 1800,
  startingCash: 500000,
  elapsedSeconds: 0,
  isPaused: true,
  pauseMode: 'NONE',
  pauseStartedAt: null,
  totalShiftOffsetSeconds: 0,
  tickIntervalMs: 1500,
  circuitBreakerPercent: 20,
  transactionFeeBps: 0,
  activeNewsFlash: null,
  newsHistory: [],
  isConcluded: false,
  podiumDismissed: false,
  winnerData: null,
  activeCountdown: null,
  finalResultsSnapshot: null,
  marketIndices: [],
  dailyLeaderboards: {},
  dailyClosingPrices: {},
  projectorState: {
    mode: 'AUTO_CYCLE',
    currentScene: 'SCENE_MARKET_BOARD',
    sceneDurationSeconds: 12,
    isWinnerActive: false,
    winnerScene: 'SCENE_INTRO',
    updatedAt: new Date().toISOString()
  },
  presentationState: {
    active: false,
    scene: 'SCENE_INTRO',
    currentTeamIndex: 0,
    revealedRanks: [],
    updatedAt: new Date().toISOString()
  },
  audioSettings: {
    masterEnabled: true,
    masterVolume: 85,
    categories: {
      lifecycle: true,
      news: true,
      alerts: true,
      presentation: true
    },
    muted: false
  }
};

let priceLoopHandle = null;

const DEFAULT_TEAM_COUNT = 16;

// Helper to configure default teams
function setupDefaultTeams(count = DEFAULT_TEAM_COUNT, startingCash = 500000) {
  Object.keys(USERS).forEach((key) => {
    if (USERS[key].role === 'TRADER') delete USERS[key];
  });

  const defaultNames = [
    'Dalal Street Titans', 'Bullish Bears', 'Alpha Hedge', 'Quantum Traders',
    'Apex Capital', 'Vanguard Vipers', 'Sterling Bulls', 'Maverick Fund',
    'Zenith Asset Mgmt', 'Phoenix Wealth', 'Starlight Equity', 'Omega Syndicate',
    'Matrix Capital', 'Falcon Traders', 'Centurion Wealth', 'Ironclad Asset'
  ];

  teams = {};
  for (let i = 1; i <= count; i++) {
    const teamId = `team_${i}`;
    const username = `team${i}`;
    const password = `trade${i}00`;
    const name = defaultNames[i - 1] || `Team ${i}`;
    const members = `Trader ${i}A, Trader ${i}B`;

    USERS[username] = {
      username,
      password,
      role: 'TRADER',
      id: teamId,
      name,
      members
    };

    const holdings = {};
    const avgBuyPrice = {};
    companies.forEach((c) => {
      holdings[c.ticker] = 0;
      avgBuyPrice[c.ticker] = 0;
    });

    teams[teamId] = {
      id: teamId,
      username,
      name,
      members,
      cash: startingCash,
      startingCash,
      dayOpeningPortfolioValue: startingCash,
      holdings,
      avgBuyPrice,
      realizedPnl: 0,
      tradeCount: 0,
      totalFeesPaid: 0,
      lastTradeTime: null,
      equityHistory: [],
      connected: false
    };
  }
}

// Persist customized active universe
const ACTIVE_UNIVERSE_FILE = path.join(DATA_DIR, 'universe_active.json');
const LIVE_STATE_FILE = path.join(DATA_DIR, 'live_game_state.json');
const CHECKPOINTS_DIR = path.join(DATA_DIR, 'checkpoints');
if (!fs.existsSync(CHECKPOINTS_DIR)) {
  fs.mkdirSync(CHECKPOINTS_DIR, { recursive: true });
}

function saveUniverseToDisk() {
  if (activeScenarioMode === 'test' || process.env.NODE_ENV === 'test') return;
  try {
    const dataToSave = companies.map((c) => ({
      ticker: c.ticker,
      name: c.name,
      sector: c.sector,
      exchange: c.exchange || 'NSE',
      currency: c.currency || 'INR',
      base_price: c.base_price,
      lot_presets: c.lot_presets,
      beta: c.beta,
      volatility_factor: c.volatility_factor,
      min_price: c.min_price || 1,
      max_price: c.max_price || 50000,
      isEnabled: c.isEnabled !== false,
      reference_source: c.reference_source || 'NSE',
      reference_timestamp: c.reference_timestamp || null,
      fundamentals: c.fundamentals || {}
    }));
    fs.writeFileSync(ACTIVE_UNIVERSE_FILE, JSON.stringify(dataToSave, null, 2));
  } catch (err) {
    console.error('[UNIVERSE SAVE ERROR]', err.message);
  }
}

let isSavingLiveState = false;
let pendingForceSave = false;
async function saveLiveGameState(force = false) {
  if (activeScenarioMode === 'test' || process.env.NODE_ENV === 'test') return;
  if (!force && !isStateDirty) return;
  if (isSavingLiveState) {
    if (force) pendingForceSave = true;
    return;
  }
  isSavingLiveState = true;
  isStateDirty = false;
  try {
    const traderUsers = {};
    Object.keys(USERS).forEach((k) => {
      if (USERS[k].role === 'TRADER') traderUsers[k] = USERS[k];
    });

    const activeSessions = serializeSessions(sessions);

    const stateToSave = {
      savedAt: new Date().toISOString(),
      activeScenarioMode,
      gameState,
      companies,
      teams,
      executedTrades,
      tradeSeqCounter,
      newsEvents,
      traderUsers,
      activeSessions
    };
    const tmpFile = LIVE_STATE_FILE + '.tmp';
    await fs.promises.writeFile(tmpFile, JSON.stringify(stateToSave), 'utf8');
    await fs.promises.rename(tmpFile, LIVE_STATE_FILE);
  } catch (err) {
    isStateDirty = true;
    console.error('[LIVE STATE SAVE ERROR]', err.message);
  } finally {
    isSavingLiveState = false;
    if (pendingForceSave) {
      pendingForceSave = false;
      saveLiveGameState(true);
    }
  }
}

function createCheckpoint(label = 'manual') {
  try {
    if (activeScenarioMode === 'test' || process.env.NODE_ENV === 'test') {
      return { filename: 'test_checkpoint_skipped.json', fullPath: null, snapshot: null };
    }
    const traderUsers = {};
    Object.keys(USERS).forEach((k) => {
      if (USERS[k].role === 'TRADER') traderUsers[k] = USERS[k];
    });

    const activeSessions = serializeSessions(sessions);

    const timestampStr = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `checkpoint_Day${gameState ? gameState.currentDay : 1}_${gameState ? gameState.elapsedSeconds : 0}s_${label}_${timestampStr}.json`;
    const fullPath = path.join(CHECKPOINTS_DIR, filename);

    const snapshot = {
      version: '3.0.0',
      savedAt: new Date().toISOString(),
      label,
      activeScenarioMode,
      gameState,
      companies,
      teams,
      executedTrades,
      tradeSeqCounter,
      newsEvents,
      traderUsers,
      activeSessions
    };

    const serialized = JSON.stringify(snapshot);
    const tmpCheckpointPath = fullPath + '.tmp';
    const tmpLivePath = LIVE_STATE_FILE + '.tmp';
    fs.writeFileSync(tmpCheckpointPath, serialized);
    fs.renameSync(tmpCheckpointPath, fullPath);
    fs.writeFileSync(tmpLivePath, serialized);
    fs.renameSync(tmpLivePath, LIVE_STATE_FILE);
    isStateDirty = false;
    recordAuditEvent('CHECKPOINT_SAVED', { filename, day: gameState ? gameState.currentDay : 1, second: gameState ? gameState.elapsedSeconds : 0, label });
    return { filename, fullPath, snapshot };
  } catch (err) {
    console.error('[CHECKPOINT CREATE ERROR]', err.message);
    return null;
  }
}

function listCheckpoints() {
  try {
    if (!fs.existsSync(CHECKPOINTS_DIR)) return [];
    const files = fs.readdirSync(CHECKPOINTS_DIR).filter((f) => f.endsWith('.json'));
    const items = files.map((f) => {
      const p = path.join(CHECKPOINTS_DIR, f);
      const stat = fs.statSync(p);
      let day = 1;
      let second = 0;
      let label = 'manual';
      const m = f.match(/Day(\d+)_(\d+)s_([^_]+)/);
      if (m) {
        day = parseInt(m[1], 10);
        second = parseInt(m[2], 10);
        label = m[3];
      }
      return {
        filename: f,
        sizeKB: (stat.size / 1024).toFixed(1),
        mtime: stat.mtime.toISOString(),
        day,
        second,
        label
      };
    });
    items.sort((a, b) => new Date(b.mtime) - new Date(a.mtime));
    return items;
  } catch (e) {
    return [];
  }
}

function restoreFromCheckpointData(data, sourceLabel = 'manual') {
  try {
    if (!data || !data.gameState || !Array.isArray(data.companies) || !data.teams) {
      return false;
    }

    activeScenarioMode = data.activeScenarioMode || 'live';
    gameState = data.gameState;
    if (!gameState.eventId) {
      gameState.eventId = 'EVT_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8).toUpperCase();
    }
    if (!gameState.stateVersion) {
      gameState.stateVersion = 1;
    }
    if (gameState.isReset === undefined) {
      gameState.isReset = false;
    }
    if (gameState.resetMessage === undefined) {
      gameState.resetMessage = null;
    }
    
    // Clear active countdown timer if any to prevent stale countdown from previous session
    clearActiveCountdownTimers();
    gameState.activeCountdown = null;
    
    // Preserve legitimate lifecycle states like DAY_COMPLETED, SETUP, STANDBY, CHAMPIONSHIP_CONCLUDED, RESET, SCHEDULED, WINNER_ANNOUNCEMENT
    // Only force pause if state was actively trading (LIVE / COUNTDOWN) to ensure safe recovery
    const legitimateStoppedStates = ['SETUP', 'STANDBY', 'SCHEDULED', 'DAY_COMPLETED', 'CHAMPIONSHIP_CONCLUDED', 'WINNER_ANNOUNCEMENT', 'FINAL_ANALYSIS', 'EMERGENCY_STOP', 'RESET'];
    if (!legitimateStoppedStates.includes(gameState.status)) {
      gameState.status = 'PAUSED';
      gameState.pauseMode = 'RECOVERY';
      gameState.pauseStartedAt = Date.now();
    }
    syncDerivedStateFlags(gameState);

    companies = data.companies;
    companies.forEach((c) => {
      const basePrice = parseFloat(c.base_price) || 100;
      const f = c.fundamentals || {};
      if (!c.week52High || isNaN(c.week52High)) {
        c.week52High = parseFloat(f.high_52w) || +(basePrice * 1.25).toFixed(2);
      }
      if (!c.week52Low || isNaN(c.week52Low)) {
        c.week52Low = parseFloat(f.low_52w) || +(basePrice * 0.75).toFixed(2);
      }
      if (c.currentPrice > c.week52High) c.week52High = c.currentPrice;
      if (c.currentPrice < c.week52Low) c.week52Low = c.currentPrice;
      c.isNew52WHigh = c.currentPrice >= c.week52High;
      c.isNew52WLow = c.currentPrice <= c.week52Low;
      if (!Array.isArray(c.activeTransitions)) {
        c.activeTransitions = c.activeTransition ? [{ ...c.activeTransition, lastS: 0 }] : [];
      }
      delete c.activeTransition;
    });
    teams = data.teams;
    Object.values(teams).forEach((t) => {
      if (t.totalFeesPaid === undefined) t.totalFeesPaid = 0;
      if (t.lastTradeTime === undefined) t.lastTradeTime = null;
      if (!Array.isArray(t.equityHistory)) t.equityHistory = [];
      t.connected = activeSocketByTeamId.has(t.id);
    });
    if (Array.isArray(data.executedTrades)) {
      executedTrades.length = 0;
      data.executedTrades.forEach((t) => executedTrades.push(t));
      tradeSeqCounter = data.tradeSeqCounter || executedTrades.length;
    }
    if (Array.isArray(data.auditLog)) {
      auditLog.length = 0;
      data.auditLog.forEach((entry) => auditLog.push(entry));
    }
    if (Array.isArray(data.newsEvents)) {
      newsEvents = data.newsEvents;
    }
    if (data.traderUsers && typeof data.traderUsers === 'object') {
      Object.keys(USERS).forEach((k) => {
        if (USERS[k].role === 'TRADER') delete USERS[k];
      });
      Object.assign(USERS, data.traderUsers);
    }

    if (Array.isArray(data.activeSessions)) {
      sessions.clear();
      restoreSessions(data.activeSessions, sessions);
    }

    // Preserve currently connected wss.clients sessions in sessions Map (Item 10)
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN && client.session && client.session.token) {
        sessions.set(client.session.token, client.session);
      }
    });

    // Rebuild per-day fired news events registry from restored events
    firedNewsEventsPerDay.clear();
    newsEvents.forEach((ev) => {
      if (ev.triggered && ev.day <= gameState.currentDay) {
        const firedKey = `day_${ev.day}_${ev.event_id}`;
        firedNewsEventsPerDay.set(firedKey, true);
      }
    });

    saveLiveGameState(true);
    restartEngineInterval();
    recordAuditEvent('CHECKPOINT_RESTORED', {
      source: sourceLabel,
      day: gameState.currentDay,
      status: gameState.status,
      elapsedSeconds: gameState.elapsedSeconds,
      tradesCount: executedTrades.length
    });
    return true;
  } catch (err) {
    console.error('[RESTORE CHECKPOINT ERROR]', err.message);
    return false;
  }
}

function restoreLiveGameState() {
  if (!fs.existsSync(LIVE_STATE_FILE)) return false;
  try {
    const raw = fs.readFileSync(LIVE_STATE_FILE, 'utf-8');
    const data = JSON.parse(raw);
    const success = restoreFromCheckpointData(data, 'CRASH_RECOVERY');
    if (success) {
      console.log('\x1b[33m⚡ [CRASH RECOVERY]\x1b[0m \x1b[90mActive session state restored cleanly from checkpoint.\x1b[0m');
    }
    return success;
  } catch (e) {
    console.error('[CRASH RECOVERY RESTORE ERROR]', e.message);
    return false;
  }
}

// Auto-save live state every 4 seconds, and auto-checkpoint every 120 seconds during live trading
let autoCheckpointCounter = 0;
setInterval(() => {
  if (activeScenarioMode !== 'test') {
    saveLiveGameState(false);
    autoCheckpointCounter += 4;
    if (autoCheckpointCounter >= 120 && gameState && gameState.status === 'LIVE' && !gameState.isPaused) {
      autoCheckpointCounter = 0;
      createCheckpoint('auto');
    }
  }
}, 4000);

function createInitialStockHistory(basePrice, day = 1) {
  return {
    history: [{ time: 0, price: basePrice, day }],
    multiDayHistory: [{ time: 0, cumulativeTime: 0, day, price: basePrice }],
    historyByDay: {},
    candles: [{
      time: 0,
      day,
      open: basePrice,
      high: basePrice,
      low: basePrice,
      close: basePrice,
      volume: 0,
      buyVolume: 0,
      sellVolume: 0,
      tradeCount: 0,
      isHalted: false
    }]
  };
}

// Authoritative 5s OHLCV Candlestick Engine Accumulators (v4.0 Pillar 2)
function getOrCreateCurrentCandle(stock) {
  if (!Array.isArray(stock.candles)) {
    stock.candles = [];
  }
  const bucketSec = Math.floor((gameState.elapsedSeconds || 0) / 5) * 5;
  let lastCandle = stock.candles[stock.candles.length - 1];
  if (!lastCandle || lastCandle.time !== bucketSec || lastCandle.day !== gameState.currentDay) {
    const prevClose = lastCandle ? lastCandle.close : stock.currentPrice;
    lastCandle = {
      time: bucketSec,
      day: gameState.currentDay,
      open: prevClose,
      high: Math.max(prevClose, stock.currentPrice),
      low: Math.min(prevClose, stock.currentPrice),
      close: stock.currentPrice,
      volume: 0,
      buyVolume: 0,
      sellVolume: 0,
      tradeCount: 0,
      isHalted: !!stock.isHalted
    };
    stock.candles.push(lastCandle);
    if (stock.candles.length > 720) stock.candles.shift(); // Keep last 60 minutes
  }
  return lastCandle;
}

function updateStockCandleTrade(stock, qty, price, orderSide) {
  const c = getOrCreateCurrentCandle(stock);
  c.high = Math.max(c.high, price);
  c.low = Math.min(c.low, price);
  c.close = price;
  c.volume += qty;
  if (orderSide === 'BUY') c.buyVolume += qty;
  else if (orderSide === 'SELL') c.sellVolume += qty;
  c.tradeCount++;
  c.isHalted = !!stock.isHalted;
}

function updateStockCandleTick(stock) {
  const c = getOrCreateCurrentCandle(stock);
  c.high = Math.max(c.high, stock.currentPrice);
  c.low = Math.min(c.low, stock.currentPrice);
  c.close = stock.currentPrice;
  c.isHalted = !!stock.isHalted;
}

function loadScenario(mode = 'live', forceBaseline = false) {
  activeScenarioMode = mode === 'test' ? 'test' : 'live';
  const fileName = activeScenarioMode === 'test' ? 'scenario_test.json' : 'scenario_live.json';
  const filePath = path.join(DATA_DIR, fileName);

  if (!fs.existsSync(filePath)) {
    console.error(`[WARN] Missing ${fileName} in /data. Falling back.`);
    activeScenarioMode = activeScenarioMode === 'test' ? 'live' : 'test';
  }

  const resolvedPath = path.join(DATA_DIR, activeScenarioMode === 'test' ? 'scenario_test.json' : 'scenario_live.json');
  const raw = fs.readFileSync(resolvedPath, 'utf-8');
  scenarioData = JSON.parse(raw);

  const meta = scenarioData.scenario_metadata;
  gameState = {
    eventId: (gameState && gameState.eventId) || ('EVT_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8).toUpperCase()),
    stateVersion: (gameState && gameState.stateVersion) || 1,
    isReset: false,
    resetMessage: null,
    title: meta.title || 'The Trading Floor Championship',
    subtitle: meta.subtitle || 'Gujarat Technological University • Intra-College Trading Championship',
    institution: meta.institution || 'Gujarat Technological University',
    status: 'SETUP',
    configLocked: false,
    startMode: 'IMMEDIATE',
    scheduledStartTime: null,
    pausePolicy: 'TRADING_TIME',
    currentDay: 1,
    totalDays: meta.total_days || 3,
    dayDurationSeconds: meta.day_duration_seconds || 1800,
    startingCash: meta.starting_cash || 500000,
    elapsedSeconds: 0,
    isPaused: true,
    pauseMode: 'VISIBLE_FROZEN',
    pauseStartedAt: Date.now(),
    totalShiftOffsetSeconds: 0,
    tickIntervalMs: meta.tick_interval_ms || 1500,
    circuitBreakerPercent: meta.circuit_breaker_percent || 20,
    transactionFeeBps: gameState.transactionFeeBps || 0,
    activeNewsFlash: null,
    newsHistory: [],
    isConcluded: false,
    winnerData: null,
    activeCountdown: null,
    finalResultsSnapshot: null,
    marketIndices: [],
    dailyLeaderboards: {},
    dailyClosingPrices: {},
    projectorState: {
      mode: 'AUTO_CYCLE',
      currentScene: 'SCENE_MARKET_BOARD',
      sceneDurationSeconds: 12,
      isWinnerActive: false,
      winnerScene: 'SCENE_INTRO',
      updatedAt: new Date().toISOString()
    },
    presentationState: {
      active: false,
      scene: 'SCENE_INTRO',
      currentTeamIndex: 0,
      revealedRanks: [],
      updatedAt: new Date().toISOString()
    },
    audioSettings: gameState.audioSettings || {
      masterEnabled: true,
      masterVolume: 85,
      categories: { lifecycle: true, news: true, alerts: true, presentation: true },
      muted: false
    }
  };

  let rawCompanies = scenarioData.companies;
  if (!forceBaseline && fs.existsSync(ACTIVE_UNIVERSE_FILE) && activeScenarioMode === 'live') {
    try {
      rawCompanies = JSON.parse(fs.readFileSync(ACTIVE_UNIVERSE_FILE, 'utf-8'));
    } catch (e) {
      rawCompanies = scenarioData.companies;
    }
  }

  serverSimulationSeed = generateCryptoSeed();
  simulationRng = createSeededRng(serverSimulationSeed);
  lastEquitySampleAtMs = 0;

  companies = rawCompanies.map((c, idx) => {
    const basePrice = parseFloat(c.base_price) || 100;
    const f = c.fundamentals || {};
    let week52High = parseFloat(f.high_52w);
    let week52Low = parseFloat(f.low_52w);
    if (isNaN(week52High) || week52High <= 0) week52High = +(basePrice * 1.25).toFixed(2);
    if (isNaN(week52Low) || week52Low <= 0) week52Low = +(basePrice * 0.75).toFixed(2);
    if (week52High < basePrice) week52High = +(basePrice * 1.05).toFixed(2);
    if (week52Low > basePrice) week52Low = +(basePrice * 0.95).toFixed(2);

    // Independent per-run stochastic wave phase & frequency (eliminates repetitive opening outcomes)
    const trendPhase = simulationRng() * Math.PI * 2;
    const trendFreq = 0.010 + simulationRng() * 0.025;
    // Unbiased market breadth: True statistical fairness (E[ΔP] = 0); divergence driven by cyclical waves
    const sentimentBias = 0;

    return {
      ticker: (c.ticker || '').toUpperCase().trim(),
      name: c.name || c.ticker,
      sector: c.sector || 'General',
      base_price: basePrice,
      lot_presets: Array.isArray(c.lot_presets) && c.lot_presets.length > 0 ? c.lot_presets : [1, 5, 10, 50, 100],
      beta: parseFloat(c.beta) || 1.0,
      volatility_factor: parseFloat(c.volatility_factor) || 0.005,
      min_price: parseFloat(c.min_price) || 1,
      max_price: parseFloat(c.max_price) || 500000,
      isEnabled: c.isEnabled !== false,
      fundamentals: {
        ...f,
        high_52w: week52High,
        low_52w: week52Low
      },
      currentPrice: basePrice,
      dayOpenPrice: basePrice,
      previousClosePrice: basePrice,
      dayHigh: basePrice,
      dayLow: basePrice,
      week52High,
      week52Low,
      isNew52WHigh: false,
      isNew52WLow: false,
      trendPhase,
      trendFreq,
      sentimentBias,
      isHalted: false,
      haltDirection: null,
      activeTransitions: [],
      ...createInitialStockHistory(basePrice, 1)
    };
  });

  newsEvents = scenarioData.news_events.map((ev) => ({
    ...ev,
    triggered: false
  }));

  setupDefaultTeams(DEFAULT_TEAM_COUNT, gameState.startingCash);
  recordAuditEvent('SCENARIO_LOADED', { mode: activeScenarioMode, title: meta.title, companiesCount: companies.length });
  restartEngineInterval();
}

// Note: randomGaussian imported from ./server/market_engine

// ==========================================
// 4. NEWS & CIRCUIT BREAKER HANDLERS
// ==========================================

// Smoothstep transition model: P(t) = P0 + (PT - P0) * s(u) where s(u) = 3u^2 - 2u^3
function applyStockTransition(stock, shockPct, durationSec, newsHeadline = null) {
  if (!stock || !stock.isEnabled || stock.isHalted) return;
  if (!Array.isArray(stock.activeTransitions)) stock.activeTransitions = [];
  // Always begin smoothly from the current official price (never snap):
  const startPrice = stock.currentPrice;
  const targetPrice = +(startPrice * (1 + shockPct / 100)).toFixed(2);
  if (durationSec === 0) {
    stock.activeTransitions = [];
    const minP = stock.min_price || 1;
    const maxP = stock.max_price || 500000;
    stock.currentPrice = Math.max(minP, Math.min(maxP, targetPrice));
    const upperLimit = +(stock.dayOpenPrice * (1 + gameState.circuitBreakerPercent / 100)).toFixed(2);
    const lowerLimit = +(stock.dayOpenPrice * (1 - gameState.circuitBreakerPercent / 100)).toFixed(2);
    const curPaise = Math.round(stock.currentPrice * 100);
    const isCooldown = stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch;
    if (isCooldown) {
      if (curPaise >= Math.round(upperLimit * 100)) stock.currentPrice = +(upperLimit - 0.10).toFixed(2);
      else if (curPaise <= Math.round(lowerLimit * 100)) stock.currentPrice = +(lowerLimit + 0.10).toFixed(2);
    } else {
      if (curPaise >= Math.round(upperLimit * 100) && !stock.isHalted) {
        triggerCircuitBreaker(stock, 'UPPER');
      } else if (curPaise <= Math.round(lowerLimit * 100) && !stock.isHalted) {
        triggerCircuitBreaker(stock, 'LOWER');
      }
    }
    if (stock.currentPrice > stock.dayHigh) stock.dayHigh = stock.currentPrice;
    if (stock.currentPrice < stock.dayLow) stock.dayLow = stock.currentPrice;
    if (stock.week52High && stock.currentPrice > stock.week52High) {
      stock.week52High = stock.currentPrice;
      if (!stock.fundamentals) stock.fundamentals = {};
      stock.fundamentals.high_52w = stock.currentPrice;
      stock.isNew52WHigh = true;
      stock.isNew52WLow = false;
    } else if (stock.week52Low && stock.currentPrice < stock.week52Low) {
      stock.week52Low = stock.currentPrice;
      if (!stock.fundamentals) stock.fundamentals = {};
      stock.fundamentals.low_52w = stock.currentPrice;
      stock.isNew52WLow = true;
      stock.isNew52WHigh = false;
    }
    recordStockHistoryPoint(stock);
    return;
  }
  const durSec = Math.max(1, durationSec !== undefined ? durationSec : 45);
  const startTimeMs = Date.now();
  const startTimeStr = new Date(startTimeMs).toLocaleTimeString();
  stock.activeTransitions.push({
    startPrice,
    targetPrice,
    startTimeMs,
    startTimeStr,
    durationMs: durSec * 1000,
    lastS: 0,
    shockPct,
    headline: newsHeadline || 'Market Wire Shock',
    preNewsHistory: (stock.history || []).slice(-10)
  });
}

// Balanced 30-Template News Deck (Bullish Catalysts, Bearish Shocks, Mixed/Rotation, Rumor vs Fact-Check Twists)
const NEWS_TEMPLATE_LIBRARY = [
  // --- BULLISH CATALYSTS (9) ---
  {
    template_id: 'BULL_AUTO_PLI_POLICY',
    sector: 'Automobile',
    type: 'SECTOR',
    headline: 'Ministry of Heavy Industries Expands EV & Component Production Incentives',
    simple_explanation: 'Updated production-linked subsidies lower manufacturing costs for domestic auto and electric vehicle makers.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 10.5 : (idx === 1 ? 7.2 : 4.5), duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_STEEL_IMPORT_DUTY',
    sector: 'Metals',
    type: 'SECTOR',
    headline: 'DGFT Enforces Anti-Dumping Duty Floor on Imported Alloy & Flat Steel',
    simple_explanation: 'Higher tariffs on foreign steel protect domestic mills and expand local pricing power.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 11.0 : 7.8, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_IT_CLOUD_CONTRACTS',
    sector: 'Information Technology',
    type: 'SECTOR',
    headline: 'Global Financial Institutions Sign Multi-Year Cloud Transformation Deals',
    simple_explanation: 'Strong North American and European enterprise IT spending boosts order books across software exporters.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx % 2 === 0 ? 8.5 : 6.4, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_RBI_LIQUIDITY_CUT',
    sector: 'Banking & Financial Services',
    type: 'MACRO',
    headline: 'Reserve Bank Announces Repo Rate Cut & Fresh System Liquidity Injection',
    simple_explanation: 'Lower borrowing costs and extra liquidity boost bank credit growth and financial margins.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 7.0 : 8.4, duration_sec: 50 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_ENERGY_GREEN_CORRIDOR',
    sector: 'Energy & Power',
    type: 'SECTOR',
    headline: 'Central Electricity Authority Approves Green Transmission Corridor Phase II',
    simple_explanation: 'Grid expansion tenders and renewable capacity mandates accelerate power utilities growth.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 8.2 : 5.6, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_PHARMA_USFDA_CLEAR',
    sector: 'Pharmaceuticals & Healthcare',
    type: 'SECTOR',
    headline: 'International Health Regulators Issue Zero-Observation Plant Clearances',
    simple_explanation: 'Clean regulatory audits unlock high-margin specialty drug exports to overseas markets.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 10.2 : 5.5, duration_sec: 40 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_INFRA_FREIGHT_CAPEX',
    sector: 'Infrastructure & Engineering',
    type: 'SECTOR',
    headline: 'Cabinet Clears Fast-Track Port & Expressway Capital Outlay Package',
    simple_explanation: 'New public infrastructure tenders swell construction and engineering order backlogs.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 9.4 : 5.8, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_TELECOM_ARPU_HIKE',
    sector: 'Telecommunications',
    type: 'SECTOR',
    headline: 'Telecom Operators Report Strong Subscriber Upgrades & 5G Tariff Expansion',
    simple_explanation: 'Higher average revenue per user lifts free cash flow across telecom carriers.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 9.0 : 5.2, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BULL_MACRO_GDP_SURGE',
    sector: 'MACRO',
    type: 'MACRO',
    headline: 'Quarterly Industrial Output & GST Collections Beat Consensus Forecasts',
    simple_explanation: 'Broad domestic manufacturing expansion lifts overall market risk appetite.',
    generator: () => ({
      GLOBAL_WEIGHTED: { base_pct: 4.8, duration_sec: 50 }
    })
  },

  // --- BEARISH SHOCKS (9) ---
  {
    template_id: 'BEAR_AUTO_CHIP_SHORTAGE',
    sector: 'Automobile',
    type: 'SECTOR',
    headline: 'Semiconductor Foundry Bottleneck Delays Powertrain Module Deliveries',
    simple_explanation: 'Component shortages threaten assembly schedules and quarterly vehicle dispatch volumes.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -9.5 : -6.2, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_IT_VISA_FEE_HIKE',
    sector: 'Information Technology',
    type: 'SECTOR',
    headline: 'Overseas Immigration Authority Proposes Higher Work-Permit Compliance Fees',
    simple_explanation: 'Elevated onsite staffing costs compress operating margins for software services firms.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx % 2 === 0 ? -8.4 : -5.8, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_BANKING_NPA_AUDIT',
    sector: 'Banking & Financial Services',
    type: 'SECTOR',
    headline: 'Banking Regulator Tightens Unsecured Retail Provisioning Norms',
    simple_explanation: 'Higher capital reserve requirements weigh on near-term lender profitability.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -6.8 : -8.5, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_PHARMA_PRICE_CAP',
    sector: 'Pharmaceuticals & Healthcare',
    type: 'SECTOR',
    headline: 'Essential Medicines Authority Expands Ceiling Price Controls on Formulations',
    simple_explanation: 'Stricter domestic price caps squeeze margins for major pharmaceutical producers.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -9.0 : -5.4, duration_sec: 40 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_METALS_ORE_SPIKE',
    sector: 'Metals',
    type: 'SECTOR',
    headline: 'Global Coking Coal & Iron Ore Freight Rates Jump on Port Congestion',
    simple_explanation: 'Rising raw material costs pinch smelter and steel mill EBITDA margins.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -8.8 : -6.0, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_ENERGY_CRUDE_SURGE',
    sector: 'Energy & Power',
    type: 'SECTOR',
    headline: 'Refining Margins Narrow as Upstream Crude Benchmarks Spike Sharply',
    simple_explanation: 'Sudden input cost volatility pressures downstream energy and distribution profits.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -7.5 : -5.2, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_FMCG_MONSOON_DEFICIT',
    sector: 'Consumer & Retail',
    type: 'SECTOR',
    headline: 'Meteorological Bulletin Warns of Uneven Rainfall Across Key Farm Belts',
    simple_explanation: 'Agricultural inflation fears dampen expectations for rural packaged consumer demand.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -7.2 : -4.8, duration_sec: 40 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_INFRA_PERMIT_FREEZE',
    sector: 'Infrastructure & Engineering',
    type: 'SECTOR',
    headline: 'Environmental Tribunal Orders Compliance Review on Major Corridor Projects',
    simple_explanation: 'Execution delays and working capital lockups weigh on engineering contractors.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -8.0 : -5.5, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'BEAR_MACRO_RATE_HAWKISH',
    sector: 'MACRO',
    type: 'MACRO',
    headline: 'Core Inflation Surprise Prompts Hawkish Central Bank Liquidity Withdrawal',
    simple_explanation: 'Tighter monetary conditions spark broad profit-booking across high-beta equities.',
    generator: () => ({
      GLOBAL_WEIGHTED: { base_pct: -4.6, duration_sec: 50 }
    })
  },

  // --- MIXED / SECTOR ROTATION EVENTS (6) ---
  {
    template_id: 'MIXED_AUTO_EV_VS_ICE',
    sector: 'Automobile',
    type: 'SECTOR',
    headline: 'Urban Fleet Buyers Pivot Rapidly Toward Hybrid & Battery Models',
    simple_explanation: 'EV-ready automakers gain market share while legacy combustion-heavy rivals face discounting.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx % 2 === 0 ? 8.5 : -6.5, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'MIXED_BANKING_PRIVATE_VS_PSU',
    sector: 'Banking & Financial Services',
    type: 'SECTOR',
    headline: 'Quarterly Deposit Mobilization Report Shows Divergence Across Lenders',
    simple_explanation: 'Banks with strong low-cost retail deposits outperform wholesale-funded peers.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 7.2 : (idx === 1 ? -5.8 : 2.5), duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'MIXED_IT_AI_AUTOMATION',
    sector: 'Information Technology',
    type: 'SECTOR',
    headline: 'Enterprise Clients Reallocate Legacy Maintenance Budgets to AI Platforms',
    simple_explanation: 'Digital-first engineering leaders win net-new deals while traditional outsourcing slows.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 8.0 : -5.2, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'MIXED_ENERGY_SOLAR_ROTATION',
    sector: 'Energy & Power',
    type: 'SECTOR',
    headline: 'Grid Dispatch Rules Prioritize Zero-Emission Solar & Hydro Generators',
    simple_explanation: 'Clean energy producers gain peak dispatch share while thermal coal plants face curtailments.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx % 2 === 0 ? 7.6 : -5.4, duration_sec: 45 };
      });
      return impacts;
    }
  },
  {
    template_id: 'MIXED_FMCG_PREMIUM_SHIFT',
    sector: 'Consumer & Retail',
    type: 'SECTOR',
    headline: 'Retail Scanner Data Shows Urban Premiumization Outpacing Mass Staples',
    simple_explanation: 'Branded lifestyle and specialty food lines expand margins as commodity staples stagnate.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 6.8 : -4.4, duration_sec: 40 };
      });
      return impacts;
    }
  },
  {
    template_id: 'MIXED_FX_RUPEE_SWING',
    sector: 'MACRO',
    type: 'MACRO',
    headline: 'Currency Desk Notes Sharp Domestic Currency Appreciation Against Dollar',
    simple_explanation: 'A stronger rupee lowers import bills for manufacturers but trims overseas export realizations.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx % 2 === 0 ? 4.2 : -4.0, duration_sec: 45 };
      });
      return impacts;
    }
  },

  // --- 2-PART RUMOR VS FACT-CHECK TWISTS (6) ---
  {
    template_id: 'RUMOR_MERGER_SPECULATION',
    sector: 'Banking & Financial Services',
    type: 'RUMOR',
    headline: 'Market Desk Hears Unconfirmed Talks of Strategic NBFC-Bank Alliance',
    simple_explanation: 'Unverified trading floor chatter sparks speculative buying ahead of any formal confirmation.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 7.5 : 3.2, duration_sec: 35 };
      });
      return impacts;
    }
  },
  {
    template_id: 'FACT_CHECK_ALLIANCE_DENIAL',
    sector: 'Banking & Financial Services',
    type: 'FACT_CHECK',
    headline: 'Exchange Filing: Management Formally Clarifies No Merger Talks Underway',
    simple_explanation: 'Official corporate disclosure refutes earlier speculation, unwinding speculative premiums.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -7.0 : -3.0, duration_sec: 35 };
      });
      return impacts;
    }
  },
  {
    template_id: 'RUMOR_TECH_DATA_BREACH',
    sector: 'Information Technology',
    type: 'RUMOR',
    headline: 'Unverified Wire Claims Major Client Contract Audit at Tier-1 Tech Vendor',
    simple_explanation: 'Short-term uncertainty triggers knee-jerk selling pending official company response.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -7.8 : -3.5, duration_sec: 35 };
      });
      return impacts;
    }
  },
  {
    template_id: 'FACT_CHECK_TECH_RENEWAL',
    sector: 'Information Technology',
    type: 'FACT_CHECK',
    headline: 'Exchange Filing: IT Major Confirms Full Contract Renewal & Clean Audit',
    simple_explanation: 'Verified exchange filing reassures institutional desks and sparks a sharp relief rebound.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 8.2 : 3.8, duration_sec: 35 };
      });
      return impacts;
    }
  },
  {
    template_id: 'RUMOR_PHARMA_PLANT_HALT',
    sector: 'Pharmaceuticals & Healthcare',
    type: 'RUMOR',
    headline: 'Market Chatter Suggests Temporary Packaging Line Inspection Delay',
    simple_explanation: 'Unconfirmed supply disruption rumors trigger cautious trimming across healthcare names.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? -6.8 : -3.0, duration_sec: 35 };
      });
      return impacts;
    }
  },
  {
    template_id: 'FACT_CHECK_PHARMA_NORMAL',
    sector: 'Pharmaceuticals & Healthcare',
    type: 'FACT_CHECK',
    headline: 'Exchange Filing: Pharma Operations Running at 100% Capacity Without Halt',
    simple_explanation: 'Official clarification restores supply confidence and reverses earlier rumor-driven losses.',
    generator: (sectorStocks) => {
      const impacts = {};
      sectorStocks.forEach((s, idx) => {
        impacts[s.ticker] = { delta_pct: idx === 0 ? 7.2 : 3.2, duration_sec: 35 };
      });
      return impacts;
    }
  }
];

function getShuffledNewsTemplates() {
  const deck = [...NEWS_TEMPLATE_LIBRARY];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(simulationRng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// Generates a balanced, seeded-shuffled multi-day news plan strictly for the selected companies
function generateAutoNewsPlan(selectedTickers, totalDays = 3, dayDurationSeconds = 1800) {
  let pool = [];
  if (Array.isArray(selectedTickers) && selectedTickers.length > 0) {
    pool = companies.filter((c) => selectedTickers.includes(c.ticker));
  }
  if (pool.length === 0) {
    pool = companies.filter((c) => c.isEnabled !== false);
  }
  if (pool.length === 0) {
    pool = companies.slice(0, Math.min(10, companies.length));
  }

  const generatedEvents = [];
  // Adapt timing fractions and reading windows intelligently by session duration
  let timeFractions = [0.18, 0.40, 0.65, 0.85];
  let readingWindowSec = 25;
  if (dayDurationSeconds <= 300) {
    timeFractions = [0.35, 0.70];
    readingWindowSec = 12;
  } else if (dayDurationSeconds <= 600) {
    timeFractions = [0.25, 0.55, 0.80];
    readingWindowSec = 18;
  } else if (dayDurationSeconds <= 1200) {
    timeFractions = [0.20, 0.45, 0.70, 0.88];
    readingWindowSec = 22;
  }

  const shuffledDeck = getShuffledNewsTemplates();

  for (let d = 1; d <= totalDays; d++) {
    timeFractions.forEach((frac, fIdx) => {
      const triggerSec = Math.round(dayDurationSeconds * frac);
      const templateIdx = ((d - 1) * timeFractions.length + fIdx) % shuffledDeck.length;
      const tpl = shuffledDeck[templateIdx];

      // Filter pool stocks belonging to template sector
      const sectorStocks = pool.filter((s) => s.sector && s.sector.toLowerCase().includes(tpl.sector.toLowerCase()));
      const targetStocks = sectorStocks.length > 0 ? sectorStocks : pool.slice(0, Math.min(3, pool.length));
      const rawImpacts = tpl.generator(targetStocks);

      // Strictly sanitize impacts so only stocks present in the pool can be affected
      const impacts = {};
      Object.keys(rawImpacts).forEach((ticker) => {
        if (ticker === 'GLOBAL_WEIGHTED' || pool.some((s) => s.ticker === ticker)) {
          impacts[ticker] = rawImpacts[ticker];
        }
      });

      generatedEvents.push({
        event_id: `EVT_D${d}_0${fIdx + 1}`,
        day: d,
        relative_position: frac,
        trigger_second: triggerSec,
        reading_duration_sec: readingWindowSec,
        type: tpl.type,
        headline: tpl.headline,
        simple_explanation: tpl.simple_explanation,
        phase: 'SCHEDULED',
        impacts
      });
    });
  }

  return generatedEvents;
}

// Note: getReadingWindowForDuration & validateScheduleFeasibility imported from ./server/news_scheduler

// Recalculates news publication offsets dynamically using proportional ratios: t_i = round(D * p_i)
function recalculateNewsScheduleForDuration(newDurationSeconds) {
  if (!Array.isArray(newsEvents) || newsEvents.length === 0) return;
  const oldDuration = gameState.dayDurationSeconds || 1800;
  const readingSec = getReadingWindowForDuration(newDurationSeconds);
  const minSeparationSec = 60;

  const eventsByDay = {};
  newsEvents.forEach((ev) => {
    const d = ev.day || 1;
    if (!eventsByDay[d]) eventsByDay[d] = [];
    eventsByDay[d].push(ev);
  });

  Object.values(eventsByDay).forEach((dayEvents) => {
    dayEvents.sort((a, b) => (a.trigger_second || 0) - (b.trigger_second || 0));
    const maxAllowed = Math.max(15, newDurationSeconds - readingSec - 15);
    const minStart = Math.min(20, Math.floor(maxAllowed * 0.1));
    const adaptiveStep = dayEvents.length > 1
      ? Math.max(5, Math.min(minSeparationSec, Math.floor((maxAllowed - minStart) / (dayEvents.length - 1))))
      : minSeparationSec;
    let lastTrigger = 0;

    dayEvents.forEach((ev, idx) => {
      let p_i = ev.relative_position;
      if (p_i === undefined || p_i === null) {
        p_i = (ev.trigger_second || (idx + 1) * 300) / oldDuration;
        p_i = Math.max(0.10, Math.min(0.90, p_i));
      }
      ev.relative_position = p_i;

      // Proportional ratio formula: t_i = round(D * p_i)
      let targetSec = Math.round(newDurationSeconds * p_i);

      // Enforce separation constraint (adaptive when short duration compresses events)
      if (idx > 0 && targetSec < lastTrigger + adaptiveStep) {
        targetSec = lastTrigger + adaptiveStep;
      }

      // Reserve headroom for trailing events so none collide at maxAllowed
      const remainingEvents = dayEvents.length - 1 - idx;
      const itemCap = Math.max(minStart, maxAllowed - remainingEvents * adaptiveStep);
      if (targetSec > itemCap) {
        targetSec = itemCap;
      }

      ev.trigger_second = targetSec;
      ev.reading_duration_sec = readingSec;
      lastTrigger = targetSec;
    });
  });

  recordAuditEvent('NEWS_SCHEDULE_SCALED', {
    oldDuration,
    newDuration: newDurationSeconds,
    recalculatedEventsCount: newsEvents.length
  });
}

function extendNewsPlanForDay(dayNumber) {
  const pool = companies.filter((c) => c.isEnabled !== false);
  const totalSec = gameState.dayDurationSeconds || 1800;
  let timeFractions = [0.18, 0.40, 0.65, 0.85];
  let readingWindowSec = 25;
  if (totalSec <= 300) { timeFractions = [0.35, 0.70]; readingWindowSec = 12; }
  else if (totalSec <= 600) { timeFractions = [0.25, 0.55, 0.80]; readingWindowSec = 18; }
  else if (totalSec <= 1200) { timeFractions = [0.20, 0.45, 0.70, 0.88]; readingWindowSec = 22; }

  const shuffledDeck = getShuffledNewsTemplates();
  timeFractions.forEach((frac, fIdx) => {
    const triggerSec = Math.round(totalSec * frac);
    const templateIdx = ((dayNumber - 1) * timeFractions.length + fIdx) % shuffledDeck.length;
    const tpl = shuffledDeck[templateIdx];
    const sectorStocks = pool.filter((s) => s.sector && s.sector.toLowerCase().includes(tpl.sector.toLowerCase()));
    const targetStocks = sectorStocks.length > 0 ? sectorStocks : pool.slice(0, Math.min(3, pool.length));
    const rawImpacts = tpl.generator(targetStocks);
    const impacts = {};
    Object.keys(rawImpacts).forEach((ticker) => {
      if (ticker === 'GLOBAL_WEIGHTED' || pool.some((s) => s.ticker === ticker)) {
        impacts[ticker] = rawImpacts[ticker];
      }
    });

    newsEvents.push({
      event_id: `EVT_D${dayNumber}_0${fIdx + 1}`,
      day: dayNumber,
      relative_position: frac,
      trigger_second: triggerSec,
      reading_duration_sec: readingWindowSec,
      type: tpl.type,
      headline: tpl.headline,
      simple_explanation: tpl.simple_explanation,
      phase: 'SCHEDULED',
      impacts
    });
  });
}

function applyNewsImpactsToStocks(eventObj) {
  if (eventObj.impactsApplied) return; // Idempotent: prevent duplicate shock application
  eventObj.impactsApplied = true;

  const impacts = eventObj.impacts || {};
  const oppMult = (gameState && gameState.opportunityMultiplier) || 1.0;
  const headline = eventObj.headline || 'Market Wire Reaction';

  if (impacts.GLOBAL_WEIGHTED) {
    const basePct = impacts.GLOBAL_WEIGHTED.base_pct * oppMult;
    const durationSec = impacts.GLOBAL_WEIGHTED.duration_sec || 45;

    companies.forEach((stock) => {
      if (!stock.isEnabled) return;
      const betaSensitivity = 1 + ((stock.beta || 1.0) - 1) * 0.5;
      const shockPct = +(basePct * betaSensitivity).toFixed(2);
      if (stock.isHalted) {
        if (stock.haltDirection === 'UPPER' && shockPct < 0) releaseCircuitBreaker(stock);
        else if (stock.haltDirection === 'LOWER' && shockPct > 0) releaseCircuitBreaker(stock);
        else return;
      }
      applyStockTransition(stock, shockPct, durationSec, headline);
    });
  } else {
    // 1. Process specific company impacts
    Object.keys(impacts).forEach((ticker) => {
      if (ticker.startsWith('SECTOR_')) return;
      const stock = companies.find((s) => s.ticker === ticker);
      if (!stock || !stock.isEnabled) return;
      const { delta_pct, duration_sec } = impacts[ticker];
      const betaSensitivity = (eventObj.type === 'SECTOR' || eventObj.type === 'MACRO') ? (1 + ((stock.beta || 1.0) - 1) * 0.5) : 1.0;
      const shockPct = +(delta_pct * betaSensitivity * oppMult).toFixed(2);
      if (stock.isHalted) {
        if (stock.haltDirection === 'UPPER' && shockPct < 0) releaseCircuitBreaker(stock);
        else if (stock.haltDirection === 'LOWER' && shockPct > 0) releaseCircuitBreaker(stock);
        else return;
      }
      applyStockTransition(stock, shockPct, duration_sec, headline);
    });

    // 2. Process sector-wide impacts
    Object.keys(impacts).forEach((key) => {
      if (!key.startsWith('SECTOR_')) return;
      const targetSector = key.replace('SECTOR_', '').toLowerCase();
      const { delta_pct, duration_sec } = impacts[key];
      companies.forEach((stock) => {
        if (!stock.isEnabled) return;
        if (stock.sector && stock.sector.toLowerCase().includes(targetSector)) {
          const betaSensitivity = 1 + ((stock.beta || 1.0) - 1) * 0.5;
          const sectorShock = +(delta_pct * betaSensitivity * oppMult).toFixed(2);
          if (stock.isHalted) {
            if (stock.haltDirection === 'UPPER' && sectorShock < 0) releaseCircuitBreaker(stock);
            else if (stock.haltDirection === 'LOWER' && sectorShock > 0) releaseCircuitBreaker(stock);
            else return;
          }
          applyStockTransition(stock, sectorShock, duration_sec, headline);
        }
      });
    });
  }
}

function triggerNewsEvent(eventObj, triggeredBy = 'SCHEDULE') {
  if (eventObj.triggered && eventObj.phase !== 'SCHEDULED') {
    return false; // Idempotent: prevent duplicate news triggers
  }

  // Per-day fired event tracking: prevent same event firing multiple times within same trading day
  const firedKey = `day_${gameState.currentDay}_${eventObj.event_id}`;
  if (firedNewsEventsPerDay.has(firedKey)) {
    return false; // Already fired today
  }
  
  eventObj.triggered = true;
  firedNewsEventsPerDay.set(firedKey, true);
  
  const impacts = eventObj.impacts || {};

  // 5-Phase News Flow: Reading & Discussion Window (No instant price shock!)
  let readingSec = 0;
  if (eventObj.reading_duration_sec !== undefined) {
    readingSec = eventObj.reading_duration_sec;
  } else if (triggeredBy === 'HOST_MANUAL' && eventObj.immediate) {
    readingSec = 0;
  } else if (triggeredBy === 'HOST_CUSTOM' && eventObj.reading_duration_sec === undefined) {
    readingSec = 0; // immediate for custom test/host shocks unless specified
  } else {
    const totalSec = gameState.dayDurationSeconds || 1800;
    if (totalSec <= 300) readingSec = 12;
    else if (totalSec <= 600) readingSec = 18;
    else readingSec = 25;
  }

  eventObj.readingDurationSec = readingSec;
  eventObj.reactionStartSecond = (gameState.elapsedSeconds || 0) + readingSec;

  if (readingSec === 0) {
    eventObj.phase = 'REACTING';
    applyNewsImpactsToStocks(eventObj);
  } else {
    eventObj.phase = 'READING';
  }

  let sentiment = 'NEUTRAL';
  let trafficLightBadge = '📰 BREAKING NEWS • REGULATORY & INDUSTRY NOTICE';
  if (eventObj.type === 'SECTOR') {
    trafficLightBadge = '📰 SECTOR NEWS • INDUSTRY NOTIFICATION';
  } else if (eventObj.type === 'MACRO' || impacts.GLOBAL_WEIGHTED) {
    trafficLightBadge = '📰 MACRO NEWS • MONETARY POLICY UPDATE';
  } else if (eventObj.type && eventObj.type.includes('RUMOR')) {
    trafficLightBadge = '📰 MARKET DESK • UNVERIFIED TRADING SPECULATION';
  } else if (eventObj.type && eventObj.type.includes('FACT_CHECK')) {
    trafficLightBadge = '📰 EXCHANGE FILING • OFFICIAL CORPORATE DISCLOSURE';
  }

  const nowTime = new Date();
  const publishedWallClock = (nowTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + ' IST').toUpperCase();
  eventObj.publishedWallClock = publishedWallClock;
  eventObj.publishedTimestamp = nowTime.toISOString();
  eventObj.publishedEpochMs = nowTime.getTime();

  const readSec = Math.max(0, Number(eventObj.readingDurationSec) || 0);
  const maxImpactDur = Array.isArray(eventObj.impacts) && eventObj.impacts.length > 0
    ? Math.max(...eventObj.impacts.map((imp) => Number(imp.duration_sec) || 0))
    : 0;
  const transitionSec = Math.max(10, Number(eventObj.transitionDurationSec) || maxImpactDur || 45);
  const newsRecord = {
    id: eventObj.event_id,
    event_id: eventObj.event_id,
    day: gameState.currentDay,
    second: gameState.elapsedSeconds,
    type: eventObj.type,
    headline: eventObj.headline,
    simple_explanation: eventObj.simple_explanation,
    sentiment,
    trafficLightBadge,
    phase: eventObj.phase,
    readingDurationSec: readSec,
    reactionStartSecond: eventObj.reactionStartSecond,
    reactionStartEpochMs: nowTime.getTime() + (readSec * 1000),
    reactionEndEpochMs: nowTime.getTime() + ((readSec + transitionSec) * 1000),
    impacts: eventObj.impacts,
    timestamp: nowTime.toISOString(),
    publishedWallClock,
    publishedTimestamp: nowTime.toISOString(),
    publishedEpochMs: nowTime.getTime()
  };

  gameState.activeNewsFlash = newsRecord;
  gameState.newsHistory.unshift(newsRecord);

  recordAuditEvent('NEWS_TRIGGERED', {
    triggered_by: triggeredBy,
    event_id: eventObj.event_id,
    headline: eventObj.headline,
    phase: eventObj.phase,
    reading_seconds: eventObj.readingDurationSec,
    impacts: eventObj.impacts
  });
  logger.news(eventObj.headline, eventObj.type || eventObj.phase || 'MACRO WIRE');

  broadcastAudioCue('heavy_news_boom', 'news', { headline: eventObj.headline, event_id: eventObj.event_id, newsCategory: eventObj.type || eventObj.phase || 'SECTOR' });

  // Confidentiality: Broadcast private impacts only to HOST; authenticated non-host sockets receive neutral text only (suppressed during Blackout)
  const isBlackout = gameState.pauseMode === 'BLACKOUT' || gameState.pauseMode === 'EMERGENCY_HALT';
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN && client.session) {
      if (client.session.role === 'HOST') {
        client.send(JSON.stringify({ type: 'NEWS_FLASH', news: newsRecord }));
      } else if (!isBlackout) {
        const publicNews = { ...newsRecord };
        delete publicNews.impacts;
        client.send(JSON.stringify({ type: 'NEWS_FLASH', news: publicNews }));
      }
    }
  });
  return true;
}

function triggerCircuitBreaker(stock, direction, suppressBroadcast = false) {
  const isTest = (activeScenarioMode === 'test' || process.env.NODE_ENV === 'test');
  stock.isHalted = true;
  stock.haltDirection = direction;
  stock.activeTransitions = [];
  stock.circuitHaltStartedAt = Date.now();
  stock.circuitMinLockUntilEpoch = isTest ? 0 : Date.now() + 10000;
  stock.counterVolumeAccumulated = 0;
  stock.counterVolumeRequired = isTest ? 0 : Math.max(50, Math.round((stock.base_price * 25) / (stock.currentPrice || stock.base_price)));
  stock.breakProgressPct = 0;
  stock.circuitState = 'LOCKED';
  stock.circuitCooldownUntilEpoch = 0;

  const limitFactor = direction === 'UPPER'
    ? (1 + gameState.circuitBreakerPercent / 100)
    : (1 - gameState.circuitBreakerPercent / 100);
  stock.currentPrice = +(stock.dayOpenPrice * limitFactor).toFixed(2);

  recordAuditEvent('CIRCUIT_BREAKER', {
    ticker: stock.ticker,
    direction,
    halted_at_price: stock.currentPrice,
    day_open_price: stock.dayOpenPrice
  });
  logger.circuit(stock.ticker, direction, stock.currentPrice, gameState.circuitBreakerPercent);

  broadcastAudioCue('circuit_alarm', 'alerts', { ticker: stock.ticker, direction, price: stock.currentPrice });

  broadcastAll({
    type: 'CIRCUIT_BREAKER_ALERT',
    ticker: stock.ticker,
    name: stock.name,
    direction,
    price: stock.currentPrice,
    counterVolumeRequired: stock.counterVolumeRequired,
    circuitMinLockUntilEpoch: stock.circuitMinLockUntilEpoch
  });
  recordStockHistoryPoint(stock);
  if (!suppressBroadcast) broadcastTick();
}

function releaseCircuitBreaker(stock) {
  if (!stock.isHalted) return;
  const oldDir = stock.haltDirection;
  stock.isHalted = false;
  stock.haltDirection = null;
  stock.circuitHaltStartedAt = null;
  stock.circuitMinLockUntilEpoch = 0;
  stock.counterVolumeAccumulated = 0;
  stock.counterVolumeRequired = 0;
  stock.breakProgressPct = 0;
  stock.circuitState = 'NORMAL';

  // Release at the actual post-impact price (no instant ±2% teleport windfall);
  // 45-second stabilization cooldown prevents immediate re-halt on the next tick.
  stock.activeTransitions = [];
  stock.circuitCooldownUntilEpoch = Date.now() + 45000;
  recordStockHistoryPoint(stock);

  recordAuditEvent('CIRCUIT_RECOVERY', {
    ticker: stock.ticker,
    previous_direction: oldDir,
    price: stock.currentPrice,
    day_open_price: stock.dayOpenPrice
  });
  logger.circuitRelease(stock.ticker, stock.currentPrice);

  broadcastAudioCue('circuit_release', 'alerts', { ticker: stock.ticker, price: stock.currentPrice });

  broadcastAll({
    type: 'CIRCUIT_RECOVERY_ALERT',
    ticker: stock.ticker,
    name: stock.name,
    previousDirection: oldDir,
    price: stock.currentPrice
  });
  broadcastAll({
    type: 'CIRCUIT_BREAKER_RELEASED',
    ticker: stock.ticker,
    name: stock.name,
    previousDirection: oldDir,
    price: stock.currentPrice
  });
  broadcastTick();
}

// Authoritative Unified Day Conclusion Function (handles both auto-clock expiry and host action)
function concludeCurrentDay(isAutoClose = false) {
  if (gameState.status === 'DAY_COMPLETED' || gameState.isConcluded) {
    return gameState.dailyLeaderboards ? gameState.dailyLeaderboards[`day_${gameState.currentDay}`] : null;
  }

  const day = gameState.currentDay;
  gameState.isAutomaticEnd = !!isAutoClose;
  gameState.concludedReason = isAutoClose ? 'TIMER_EXPIRY' : 'MANUAL_HOST_ACTION';
  const standings = calculateLeaderboard();
  const closingPrices = {};
  companies.forEach((c) => { closingPrices[c.ticker] = c.currentPrice; });

  const prevSnapshot = gameState.dailyLeaderboards && gameState.dailyLeaderboards[`day_${day - 1}`];

  const dailyRankings = standings.map((item) => {
    const t = teams[item.id] || {};
    const startingCash = t.startingCash ?? gameState.startingCash ?? 500000;
    const currentPortfolioValue = item.netWorth;
    const prevSnapshotEntry = prevSnapshot ? prevSnapshot.rankings.find((r) => r.teamId === item.id) : null;
    const prevClosingValue = prevSnapshotEntry?.closingPortfolioValue ?? t.dayOpeningPortfolioValue ?? startingCash;

    const dailyPnl = +(currentPortfolioValue - prevClosingValue).toFixed(2);
    const dailyReturnPct = prevClosingValue > 0 ? +(((currentPortfolioValue - prevClosingValue) / prevClosingValue) * 100).toFixed(2) : 0;
    const cumulativePnl = +(currentPortfolioValue - startingCash).toFixed(2);
    const cumulativeReturnPct = startingCash > 0 ? +(((currentPortfolioValue - startingCash) / startingCash) * 100).toFixed(2) : 0;

    let prevRank = null;
    if (prevSnapshot && prevSnapshot.rankings) {
      const pIdx = prevSnapshot.rankings.findIndex((r) => r.teamId === item.id);
      if (pIdx !== -1) prevRank = pIdx + 1;
    }

    return {
      id: item.id,
      name: item.name,
      teamId: item.id,
      teamName: item.name,
      members: item.members || t.members || '',
      prevRank,
      openingPortfolioValue: prevClosingValue,
      dayOpeningValuation: prevClosingValue,
      closingPortfolioValue: currentPortfolioValue,
      dailyPnl,
      dayPnl: dailyPnl,
      dailyReturnPct,
      dayReturnPercent: dailyReturnPct,
      cumulativePnl,
      cumulativeReturnPct,
      cash: item.cash,
      holdingsValue: item.holdingsValue,
      netWorth: currentPortfolioValue,
      tradeCount: item.tradeCount
    };
  });

  // Sort dailyRankings strictly by that specific day's profit/loss only!
  dailyRankings.sort((a, b) => {
    if (b.dailyPnl !== a.dailyPnl) return b.dailyPnl - a.dailyPnl;
    if (b.dailyReturnPct !== a.dailyReturnPct) return b.dailyReturnPct - a.dailyReturnPct;
    if (b.cash !== a.cash) return b.cash - a.cash;
    if (a.tradeCount !== b.tradeCount) return a.tradeCount - b.tradeCount;
    return (a.id || '').localeCompare(b.id || '');
  });

  // Assign authoritative Day rank and compute daily rank deltas
  dailyRankings.forEach((item, idx) => {
    item.rank = idx + 1;
    item.dayRank = idx + 1;
    item.rankDelta = item.prevRank ? (item.prevRank - (idx + 1)) : 0;
  });

  const daySnapshot = {
    day,
    finalizedAt: new Date().toISOString(),
    closingPrices,
    rankings: dailyRankings,
    dailyRankings,
    cumulativeRankings: standings,
    isAutomaticEnd: isAutoClose
  };

  if (!gameState.dailyLeaderboards) gameState.dailyLeaderboards = {};
  if (!gameState.dailyClosingPrices) gameState.dailyClosingPrices = {};
  gameState.dailyLeaderboards[`day_${day}`] = daySnapshot;
  gameState.dailyClosingPrices[`day_${day}`] = closingPrices;

  // Clear pending transitions and active news flashes on day completion
  companies.forEach((c) => { c.activeTransitions = []; });
  gameState.activeNewsFlash = null;

  // Transition market state explicitly to DAY_COMPLETED (not paused by host)
  gameState.isPaused = false;
  gameState.status = 'DAY_COMPLETED';
  gameState.pauseMode = 'NONE';
  gameState.pauseStartedAt = null;
  clearActiveCountdownTimers();
  gameState.activeCountdown = null;
  syncDerivedStateFlags(gameState);

  const conclusionReason = isAutoClose ? 'TIMER_EXPIRY' : 'MANUAL_HOST_ACTION';
  recordAuditEvent('DAY_CONCLUDED', { day, teamsCount: dailyRankings.length, isAutomaticEnd: isAutoClose, reason: conclusionReason });
  logger.market('DAY CONCLUDED', `Day ${day} concluded (${conclusionReason}). Audited daily snapshots locked.`);
  broadcastAudioCue('bell_close', 'lifecycle', { day });
  broadcastAll({ type: 'BELL_EVENT', bell: 'CLOSE', day });
  broadcastAll({
    type: 'DAY_CONCLUDED',
    day,
    status: gameState.status,
    daySnapshot,
    dailyRankings,
    dailyLeaderboards: gameState.dailyLeaderboards,
    isAutomaticEnd: isAutoClose,
    reason: conclusionReason
  });
  broadcastAll({
    type: 'DAY_FINALIZED',
    day,
    status: gameState.status,
    daySnapshot,
    isAutomaticEnd: isAutoClose,
    reason: conclusionReason
  });

  // CRITICAL: Do NOT auto-finalize championship when final day ends
  // Host must explicitly finalize to review standings and ensure integrity
  // Pre-generate final results for host review, but do not mark as concluded
  if (gameState.currentDay >= gameState.totalDays) {
    const winnerData = getConcludedLeaderboard();
    const snapshot = generateOfficialResultsSnapshot();
    gameState.winnerData = winnerData;
    gameState.finalResultsSnapshot = snapshot;
    // Do NOT set isConcluded here - require explicit HOST_FINALIZE_CHAMPIONSHIP action
    broadcastAll({
      type: 'FINAL_DAY_COMPLETED',
      day: gameState.currentDay,
      winnerData,
      snapshot,
      title: gameState.title,
      requiresExplicitFinalization: true
    });
  }

  broadcastTick();
  broadcastPublicEventStatus();
  return daySnapshot;
}

// ==========================================
// 5. REAL-TIME ENGINE LOOPS
// ==========================================
let lastClockTickMs = Date.now();
setInterval(() => {
  const nowMs = Date.now();
  // Check for Scheduled Event Auto-Start
  if (gameState.status === 'SCHEDULED' && gameState.scheduledStartTime) {
    const targetMs = new Date(gameState.scheduledStartTime).getTime();
    if (!isNaN(targetMs)) {
      if (nowMs >= targetMs) {
        startResumeCountdown('SCHEDULED_TIMER', 3);
      } else {
        // Lightweight schedule tick instead of flooding entire universe history every second
        const snapshot = getCountdownSnapshot(nowMs);
        broadcastAll({
          type: 'SCHEDULE_TICK',
          scheduledStartTime: gameState.scheduledStartTime,
    scheduledDurationSeconds: gameState.scheduledDurationSeconds || null,
          scheduledStartRemainingMs: snapshot.scheduledStartRemainingMs,
          serverTimeMs: nowMs
        });
      }
    }
  }

  if (gameState.isPaused || gameState.isConcluded || gameState.status === 'DAY_COMPLETED' || gameState.status !== 'LIVE') {
    lastClockTickMs = nowMs;
    return;
  }

  // Advance elapsedSeconds using monotonic wall-clock delta (bounded to prevent huge jumps on OS sleep)
  const deltaSec = Math.max(1, Math.min(5, Math.round((nowMs - lastClockTickMs) / 1000)));
  lastClockTickMs = nowMs;

  for (let step = 0; step < deltaSec; step++) {
    if (gameState.status !== 'LIVE' || gameState.isPaused || gameState.isConcluded) break;
    gameState.elapsedSeconds++;

    newsEvents.forEach((ev) => {
      if (!ev.triggered && !ev.cancelled && ev.day === gameState.currentDay && (ev.trigger_second > 0 && ev.trigger_second <= gameState.elapsedSeconds)) {
        triggerNewsEvent(ev, 'AUTO_CLOCK');
      }
      // 5-Phase News Flow: Transition from READING to REACTING when decision deadline expires
      if (ev.triggered && !ev.cancelled && ev.phase === 'READING' && gameState.elapsedSeconds >= (ev.reactionStartSecond || (ev.trigger_second + 25))) {
        ev.phase = 'REACTING';
        if (gameState.activeNewsFlash && gameState.activeNewsFlash.event_id === ev.event_id) {
          gameState.activeNewsFlash.phase = 'REACTING';
        }
        const histItem = Array.isArray(gameState.newsHistory) && gameState.newsHistory.find((h) => h.event_id === ev.event_id || h.id === ev.event_id);
        if (histItem) histItem.phase = 'REACTING';
        applyNewsImpactsToStocks(ev);
        broadcastAudioCue('reaction_start_chime', 'news', { event_id: ev.event_id, headline: ev.headline });
        broadcastAll({
          type: 'NEWS_REACTION_START',
          event_id: ev.event_id,
          headline: ev.headline
        });
      }
    });

    // Automatic Day Clock Expiration
    if (gameState.elapsedSeconds >= gameState.dayDurationSeconds) {
      recordAuditEvent('DAY_CLOSE_CLOCK_EXPIRED', { day: gameState.currentDay, elapsed: gameState.elapsedSeconds });
      concludeCurrentDay(true);
      break;
    }
  }
}, 1000);

function recordStockHistoryPoint(stock) {
  const pt = { time: gameState.elapsedSeconds, day: gameState.currentDay, price: stock.currentPrice };
  stock.history.push(pt);
  if (stock.history.length > 360) stock.history.shift();

  if (!Array.isArray(stock.multiDayHistory)) {
    stock.multiDayHistory = [{ time: 0, cumulativeTime: 0, day: 1, price: stock.base_price || stock.dayOpenPrice }];
  }
  const cumTime = ((gameState.currentDay - 1) * (gameState.dayDurationSeconds || 1800)) + gameState.elapsedSeconds;
  stock.multiDayHistory.push({
    time: gameState.elapsedSeconds,
    cumulativeTime: cumTime,
    day: gameState.currentDay,
    price: stock.currentPrice
  });
  if (stock.multiDayHistory.length > 1080) stock.multiDayHistory.shift();

  // Update 5s OHLCV candle bar (v4.0 Pillar 2)
  updateStockCandleTick(stock);

  // Compute 30s rolling momentum velocityPct30s (v4.0 Pillar 5)
  if (stock.history && stock.history.length > 0) {
    const targetTime = Math.max(0, (gameState.elapsedSeconds || 0) - 30);
    let pt30 = null;
    for (let i = stock.history.length - 1; i >= 0; i--) {
      if (stock.history[i].time <= targetTime) {
        pt30 = stock.history[i];
        break;
      }
    }
    const baseP = (pt30 ? pt30.price : (stock.history[0] ? stock.history[0].price : stock.dayOpenPrice)) || stock.dayOpenPrice;
    stock.velocityPct30s = baseP > 0 ? +(((stock.currentPrice - baseP) / baseP) * 100).toFixed(2) : 0;
  } else {
    stock.velocityPct30s = 0;
  }
}

let lastEquitySampleAtMs = 0;

function restartEngineInterval() {
  if (priceLoopHandle) clearInterval(priceLoopHandle);

  priceLoopHandle = setInterval(() => {
    if (gameState.isPaused || gameState.isConcluded || gameState.status === 'DAY_COMPLETED' || gameState.status !== 'LIVE') return;

    isStateDirty = true;

    // 1. Generate market-wide and sector-level correlated normal shocks for this tick
    const marketShockZ = randomGaussian(0, 1, simulationRng);
    const sectorShocks = {};
    companies.forEach((s) => {
      const sec = s.sector || 'General';
      if (sectorShocks[sec] === undefined) {
        sectorShocks[sec] = randomGaussian(0, 1, simulationRng);
      }
    });

    companies.forEach((stock) => {
      if (!stock.isEnabled) return;

      const upperLimit = +(stock.dayOpenPrice * (1 + gameState.circuitBreakerPercent / 100)).toFixed(2);
      const lowerLimit = +(stock.dayOpenPrice * (1 - gameState.circuitBreakerPercent / 100)).toFixed(2);

      if (stock.isHalted) {
        // Strict boundary clamping during background loop (Item 9):
        // Circuit breakers remain anchored at upper/lower limit until counter-directional order flow,
        // active counter-shock news transition, or explicit Host unhalt releases it.
        if (stock.haltDirection === 'UPPER') {
          stock.currentPrice = upperLimit;
        } else if (stock.haltDirection === 'LOWER') {
          stock.currentPrice = lowerLimit;
        }
        recordStockHistoryPoint(stock);
        return;
      }

      // 2. Process additive active news transitions using incremental smoothstep deltas
      // Delta formula: sum((targetPrice - startPrice) * (sNow - sPrev)) added onto currentPrice
      if (!Array.isArray(stock.activeTransitions)) {
        stock.activeTransitions = stock.activeTransition ? [{ ...stock.activeTransition, lastS: 0 }] : [];
        delete stock.activeTransition;
      }
      if (stock.activeTransitions.length > 0) {
        const nowMs = Date.now();
        let totalDelta = 0;
        const completedTransitions = [];
        const remainingTransitions = [];

        for (const tr of stock.activeTransitions) {
          const elapsedMs = nowMs - tr.startTimeMs;
          const durationMs = tr.durationMs || 45000;
          const u = Math.min(1, Math.max(0, elapsedMs / durationMs));
          const sNow = 3 * u * u - 2 * u * u * u;
          const sPrev = tr.lastS || 0;
          totalDelta += (tr.targetPrice - tr.startPrice) * (sNow - sPrev);
          tr.lastS = sNow;
          if (u >= 1) {
            completedTransitions.push(tr);
          } else {
            remainingTransitions.push(tr);
          }
        }

        stock.activeTransitions = remainingTransitions;
        stock.currentPrice = +Math.max(stock.min_price || 1, Math.min(stock.max_price || 500000, stock.currentPrice + totalDelta)).toFixed(2);

        completedTransitions.forEach((tr) => {
          const endTimeStr = new Date().toLocaleTimeString();
          const startP = tr.startPrice || stock.dayOpenPrice;
          const endP = stock.currentPrice;
          const deltaPct = startP > 0 ? +(((endP - startP) / startP) * 100).toFixed(2) : 0;
          const isUp = deltaPct >= 0;

          const spotlightPayload = {
            ticker: stock.ticker,
            name: stock.name,
            sector: stock.sector || 'Equities',
            headline: tr.headline || 'Market Wire Reaction',
            startPrice: startP,
            startTimeStr: tr.startTimeStr || 'Earlier',
            endPrice: endP,
            endTimeStr,
            deltaPct,
            isUp,
            history: (stock.history || []).slice(-25)
          };

          broadcastAll({
            type: 'NEWS_REACTION_SPOTLIGHT',
            reaction: spotlightPayload
          });
        });

        // Enforce circuit breaker / cooldown clamping BEFORE recording highs, lows & history
        const curPaise = Math.round(stock.currentPrice * 100);
        const isCooldown = stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch;
        if (isCooldown) {
          if (curPaise >= Math.round(upperLimit * 100)) {
            stock.currentPrice = +(upperLimit - 0.10).toFixed(2);
          } else if (curPaise <= Math.round(lowerLimit * 100)) {
            stock.currentPrice = +(lowerLimit + 0.10).toFixed(2);
          }
        } else {
          if (curPaise >= Math.round(upperLimit * 100) && !stock.isHalted) {
            triggerCircuitBreaker(stock, 'UPPER');
          } else if (curPaise <= Math.round(lowerLimit * 100) && !stock.isHalted) {
            triggerCircuitBreaker(stock, 'LOWER');
          }
        }

        // Bounded trajectory tracking: update high/lows and history after clamping
        if (stock.currentPrice > stock.dayHigh) stock.dayHigh = stock.currentPrice;
        if (stock.currentPrice < stock.dayLow) stock.dayLow = stock.currentPrice;
        if (!stock.week52High || isNaN(stock.week52High)) stock.week52High = +(stock.base_price * 1.25).toFixed(2);
        if (!stock.week52Low || isNaN(stock.week52Low)) stock.week52Low = +(stock.base_price * 0.75).toFixed(2);
        if (stock.currentPrice > stock.week52High) {
          stock.week52High = stock.currentPrice;
          if (!stock.fundamentals) stock.fundamentals = {};
          stock.fundamentals.high_52w = stock.currentPrice;
          stock.isNew52WHigh = true;
          stock.isNew52WLow = false;
        } else if (stock.currentPrice < stock.week52Low) {
          stock.week52Low = stock.currentPrice;
          if (!stock.fundamentals) stock.fundamentals = {};
          stock.fundamentals.low_52w = stock.currentPrice;
          stock.isNew52WLow = true;
          stock.isNew52WHigh = false;
        } else {
          stock.isNew52WHigh = false;
          stock.isNew52WLow = false;
        }
        recordStockHistoryPoint(stock);
        return;
      }

      // 3. Multi-factor correlated price evolution
      stock.currentPrice = computeMultiFactorStep(stock, {
        rng: simulationRng,
        elapsedSeconds: gameState.elapsedSeconds,
        marketShockZ,
        sectorShockZ: sectorShocks[stock.sector || 'General'] || 0
      });

      // 4. Exact Integer-Paise Circuit Breaker Check & Boundary Clamping BEFORE highs/lows/history
      const curPaise = Math.round(stock.currentPrice * 100);
      const upperPaise = Math.round(upperLimit * 100);
      const lowerPaise = Math.round(lowerLimit * 100);
      const isCooldown = stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch;
      if (isCooldown) {
        if (curPaise >= upperPaise) {
          stock.currentPrice = +(upperLimit - 0.10).toFixed(2);
        } else if (curPaise <= lowerPaise) {
          stock.currentPrice = +(lowerLimit + 0.10).toFixed(2);
        }
      } else {
        if (curPaise >= upperPaise && !stock.isHalted) {
          triggerCircuitBreaker(stock, 'UPPER');
        } else if (curPaise <= lowerPaise && !stock.isHalted) {
          triggerCircuitBreaker(stock, 'LOWER');
        }
      }

      if (stock.currentPrice > stock.dayHigh) stock.dayHigh = stock.currentPrice;
      if (stock.currentPrice < stock.dayLow) stock.dayLow = stock.currentPrice;

      // 52-Week High / Low Real-Time Breakout Check & Dynamic Update
      if (!stock.week52High || isNaN(stock.week52High)) {
        stock.week52High = parseFloat(stock.fundamentals?.high_52w) || +(stock.base_price * 1.25).toFixed(2);
      }
      if (!stock.week52Low || isNaN(stock.week52Low)) {
        stock.week52Low = parseFloat(stock.fundamentals?.low_52w) || +(stock.base_price * 0.75).toFixed(2);
      }
      if (stock.currentPrice > stock.week52High) {
        stock.week52High = stock.currentPrice;
        if (!stock.fundamentals) stock.fundamentals = {};
        stock.fundamentals.high_52w = stock.currentPrice;
        stock.isNew52WHigh = true;
        stock.isNew52WLow = false;
      } else if (stock.currentPrice < stock.week52Low) {
        stock.week52Low = stock.currentPrice;
        if (!stock.fundamentals) stock.fundamentals = {};
        stock.fundamentals.low_52w = stock.currentPrice;
        stock.isNew52WLow = true;
        stock.isNew52WHigh = false;
      } else {
        stock.isNew52WHigh = false;
        stock.isNew52WLow = false;
      }

      // 5. Track history with O(1) rolling window cap (prevents fs.writeFileSync bloat)
      recordStockHistoryPoint(stock);
    });

    // Sample team equityHistory every 15s (capped at 240 points)
    const tickNowMs = Date.now();
    if (tickNowMs - lastEquitySampleAtMs >= 15000) {
      lastEquitySampleAtMs = tickNowMs;
      Object.values(teams).forEach((t) => {
        if (!Array.isArray(t.equityHistory)) t.equityHistory = [];
        let holdingsVal = 0;
        companies.forEach((c) => {
          holdingsVal += ((t.holdings && t.holdings[c.ticker]) || 0) * c.currentPrice;
        });
        const netWorth = +(t.cash + holdingsVal).toFixed(2);
        t.equityHistory.push({
          time: gameState.elapsedSeconds,
          day: gameState.currentDay,
          netWorth,
          value: netWorth
        });
        if (t.equityHistory.length > 240) {
          t.equityHistory.shift();
        }
      });
    }

    broadcastTick();
    appendSecondLog();
  }, gameState.tickIntervalMs);
}

function appendSecondLog() {
  // Sample snapshot every 5 seconds to optimize memory and disk I/O while preserving fine-grained audit records
  if (gameState.elapsedSeconds % 5 !== 0) return;
  const marketPrices = {};
  companies.forEach((s) => {
    if (s.isEnabled) marketPrices[s.ticker] = s.currentPrice;
  });
  recordAuditEvent('TICK_SNAPSHOT', { market_prices: marketPrices });
}

// ==========================================
// 6. WEBSOCKET & STATE BROADCASTERS
// ==========================================
function calculateLeaderboard() {
  return calculateLeaderboardEngine(teams, companies);
}

function calculateTeamInvestments() {
  return calculateTeamInvestmentsEngine(teams, companies, gameState ? gameState.startingCash : 500000);
}

function getConcludedLeaderboard() {
  const standings = calculateLeaderboard();
  return {
    first: standings[0] || null,
    second: standings[1] || null,
    third: standings[2] || null,
    fullRankings: standings,
    concludedAt: new Date().toLocaleTimeString()
  };
}

function calculateMarketIndices() {
  return calculateMarketIndicesEngine(companies);
}

function calculateTeamSectorAllocations() {
  return calculateTeamSectorAllocationsEngine(teams, companies);
}

function generateAnchorCommentary() {
  const commentary = [];
  const standings = calculateLeaderboard();
  const allocations = calculateTeamSectorAllocations();
  const indices = calculateMarketIndices();

  if (standings.length > 0) {
    const leader = standings[0];
    const leaderAlloc = allocations.find((a) => a.teamId === leader.id);
    const topSec = leaderAlloc && Object.keys(leaderAlloc.sectorPcts)[0];
    commentary.push({
      type: 'LEADER',
      badge: '🏆 LEADER FOCUS',
      text: `${leader.name} commands 1st Place at ₹${leader.netWorth.toLocaleString('en-IN')}${topSec ? ` with heavy ${topSec} weighting (${leaderAlloc.sectorPcts[topSec]}%)` : ''}.`
    });
  }

  // High concentration check
  allocations.forEach((al) => {
    const entries = Object.entries(al.sectorPcts);
    if (entries.length > 0 && entries[0][1] >= 45) {
      commentary.push({
        type: 'CONCENTRATION',
        badge: '🎯 HIGH CONVICTION BET',
        text: `${al.teamName} has allocated ${entries[0][1]}% of their fund directly into ${entries[0][0]}.`
      });
    }
  });

  // High cash reserve check
  allocations.forEach((al) => {
    if (al.cashPct >= 40) {
      commentary.push({
        type: 'CASH',
        badge: '💰 DRY POWDER WATCH',
        text: `${al.teamName} is holding ${al.cashPct}% in pure cash (₹${al.cashAmount.toLocaleString('en-IN')}), poised for market dips.`
      });
    }
  });

  // Macro Index shift
  indices.forEach((idx) => {
    if (Math.abs(idx.changePct) >= 1.5) {
      commentary.push({
        type: 'INDEX',
        badge: idx.changePct > 0 ? '📈 INDEX RALLY' : '📉 INDEX DROP',
        text: `${idx.name} has moved ${idx.changePct > 0 ? '+' : ''}${idx.changePct}% from session open, shifting portfolio valuations.`
      });
    }
  });

  // Multi-Day Rank Movement check if previous day exists
  const prevDaySnapshot = gameState.dailyLeaderboards && gameState.dailyLeaderboards[`day_${gameState.currentDay - 1}`];
  if (prevDaySnapshot && prevDaySnapshot.rankings) {
    standings.slice(0, 5).forEach((curr, idx) => {
      const prevIdx = prevDaySnapshot.rankings.findIndex((r) => r.teamId === curr.id);
      if (prevIdx !== -1) {
        const delta = (prevIdx + 1) - (idx + 1); // positive = moved up
        if (delta >= 2) {
          commentary.push({
            type: 'MOMENTUM',
            badge: '🚀 RANK SURGE',
            text: `${curr.name} jumped ${pluralize(delta, 'place')} to Rank #${idx + 1}!`
          });
        }
      }
    });
  }

  return commentary.slice(0, 6);
}

function getSanitizedPublicState(role, teamId) {
  const isHost = role === 'HOST';
  const isBlackout = !isHost && (gameState.pauseMode === 'BLACKOUT' || gameState.pauseMode === 'EMERGENCY_HALT');
  const enabledStocks = isBlackout ? [] : companies.filter((c) => c.isEnabled !== false);
  const marketIndices = isBlackout ? [] : calculateMarketIndices();
  const teamSectorAllocations = (isBlackout || role === 'TRADER') ? [] : calculateTeamSectorAllocations();

  // Sanitize newsHistory: strip private 'impacts' from non-host screens, redact completely on blackout
  const sanitizedNewsHistory = isBlackout
    ? []
    : gameState.newsHistory.map((n) => {
        if (isHost) return n;
        const clean = { ...n };
        delete clean.impacts;
        return clean;
      });

  const activeNewsFlash = isBlackout
    ? null
    : (gameState.activeNewsFlash && (!gameState.activeNewsFlash.reactionEndEpochMs || Date.now() < gameState.activeNewsFlash.reactionEndEpochMs + 15000))
      ? (isHost ? gameState.activeNewsFlash : (() => { const pub = { ...gameState.activeNewsFlash }; delete pub.impacts; return pub; })())
      : null;

  const payload = {
    type: 'TICK_UPDATE',
    eventId: gameState.eventId,
    stateVersion: gameState.stateVersion,
    scenarioMode: activeScenarioMode,
    serverTimeMs: Date.now(),
    soundConsoleConnected: soundClients.size > 0,
    marketIndices,
    teamSectorAllocations,
    gameState: {
      eventId: gameState.eventId,
      stateVersion: gameState.stateVersion,
      isReset: !!gameState.isReset,
      resetMessage: gameState.resetMessage || null,
      title: gameState.title,
      subtitle: gameState.subtitle || '',
      institution: gameState.institution || '',
      status: gameState.status || (gameState.isPaused ? 'PAUSED' : 'LIVE'),
      configLocked: !!gameState.configLocked,
      startMode: gameState.startMode || 'IMMEDIATE',
      scheduledStartTime: gameState.scheduledStartTime,
    scheduledDurationSeconds: gameState.scheduledDurationSeconds || null,
      pausePolicy: gameState.pausePolicy || 'TRADING_TIME',
      currentDay: gameState.currentDay,
      totalDays: gameState.totalDays,
      dayDurationSeconds: gameState.dayDurationSeconds,
      startingCash: gameState.startingCash,
      elapsedSeconds: gameState.elapsedSeconds,
      isPaused: gameState.isPaused,
      pauseMode: gameState.pauseMode,
      totalShiftOffsetSeconds: gameState.totalShiftOffsetSeconds,
      circuitBreakerPercent: gameState.circuitBreakerPercent,
      transactionFeeBps: gameState.transactionFeeBps,
      newsHistory: sanitizedNewsHistory,
      activeNewsFlash,
      isConcluded: gameState.isConcluded,
      podiumDismissed: !!gameState.podiumDismissed,
      winnerData: isBlackout ? null : gameState.winnerData,
      activeCountdown: gameState.activeCountdown,
      audioSettings: gameState.audioSettings,
      presentationState: gameState.presentationState,
      projectorState: gameState.projectorState,
      dailyLeaderboards: isBlackout ? {} : gameState.dailyLeaderboards,
      marketIndices,
      teamSectorAllocations
    },
    companies: isBlackout
      ? []
      : enabledStocks.map((c) => ({
          ticker: c.ticker,
          name: c.name,
          sector: c.sector,
          exchange: c.exchange || 'NSE',
          currency: c.currency || 'INR',
          base_price: c.base_price,
          currentPrice: c.currentPrice,
          dayOpenPrice: c.dayOpenPrice,
          dayHigh: c.dayHigh,
          dayLow: c.dayLow,
          week52High: c.week52High || (c.fundamentals && parseFloat(c.fundamentals.high_52w)) || +(c.base_price * 1.25).toFixed(2),
          week52Low: c.week52Low || (c.fundamentals && parseFloat(c.fundamentals.low_52w)) || +(c.base_price * 0.75).toFixed(2),
          isNew52WHigh: !!(c.isNew52WHigh || c.currentPrice >= (c.week52High || 999999)),
          isNew52WLow: !!(c.isNew52WLow || c.currentPrice <= (c.week52Low || 0)),
          lot_presets: c.lot_presets,
          ...(isHost ? { beta: c.beta, volatility_factor: c.volatility_factor } : {}),
          isHalted: c.isHalted,
          haltDirection: c.haltDirection,
          circuitState: c.isHalted
            ? ((c.breakProgressPct || 0) > 0 ? 'BREAKING' : 'LOCKED')
            : (c.circuitCooldownUntilEpoch && Date.now() < c.circuitCooldownUntilEpoch ? 'COOLDOWN' : 'NORMAL'),
          circuitHaltStartedAt: c.circuitHaltStartedAt || null,
          circuitMinLockUntilEpoch: c.circuitMinLockUntilEpoch || 0,
          circuitCooldownUntilEpoch: c.circuitCooldownUntilEpoch || 0,
          counterVolumeAccumulated: c.counterVolumeAccumulated || 0,
          counterVolumeRequired: c.counterVolumeRequired || 0,
          breakProgressPct: c.breakProgressPct || 0,
          velocityPct30s: c.velocityPct30s || 0,
          fundamentals: c.fundamentals,
          history: c.history.slice(-180),
          candles: (c.candles || []).slice(-180),
          multiDayHistory: (c.multiDayHistory || c.history || []).slice(-540),
          historyByDay: c.historyByDay || {}
        }))
  };

  if (isBlackout) {
    payload.newsHistory = [];
    payload.activeNewsFlash = null;
    payload.leaderboard = [];
    payload.portfolio = null;
    payload.teamTrades = [];
  }

  if (role === 'TRADER' && teams[teamId]) {
    if (!isBlackout) {
      const t = teams[teamId];
      let holdingsValue = 0;
      let unrealizedPnl = 0;
      companies.forEach((c) => {
        const qty = t.holdings[c.ticker] || 0;
        const cost = t.avgBuyPrice[c.ticker] || 0;
        holdingsValue += qty * c.currentPrice;
        if (qty > 0) {
          unrealizedPnl += qty * (c.currentPrice - cost);
        }
      });
      const startCash = t.startingCash ?? gameState.startingCash ?? 500000;
      const netWorth = +(t.cash + holdingsValue).toFixed(2);
      const pnlPct = startCash > 0 ? +(((netWorth - startCash) / startCash) * 100).toFixed(2) : 0;

      payload.portfolio = {
        ...t,
        totalFeesPaid: +(t.totalFeesPaid || 0).toFixed(2),
        lastTradeTime: t.lastTradeTime || null,
        equityHistory: Array.isArray(t.equityHistory) ? t.equityHistory : [],
        holdingsValue: +holdingsValue.toFixed(2),
        netWorth,
        pnlPct,
        unrealizedPnl: +unrealizedPnl.toFixed(2)
      };
      payload.teamTrades = executedTrades
        .filter((tr) => tr.teamId === teamId)
        .slice(-30)
        .reverse();
    }
  }

  if (role === 'HOST') {
    payload.leaderboard = calculateLeaderboard();
    payload.newsEvents = newsEvents;
    payload.anchorCommentary = generateAnchorCommentary();
    payload.marketIndices = marketIndices;
    payload.teamSectorAllocations = teamSectorAllocations;
    payload.projectorState = gameState.projectorState;
    payload.dailyLeaderboards = gameState.dailyLeaderboards;
    // Host receives all scheduled news with individual publication countdowns and statuses
    payload.allScheduledNews = newsEvents.map((ev) => {
      let status = 'SCHEDULED';
      let appearsInSeconds = 0;
      const evDay = ev.day || 1;
      if (ev.cancelled) {
        status = 'CANCELLED';
      } else if (ev.triggered) {
        status = 'PUBLISHED';
        appearsInSeconds = 0;
      } else if (evDay < gameState.currentDay) {
        status = 'CONCLUDED';
        appearsInSeconds = 0;
      } else if (evDay > gameState.currentDay) {
        status = 'FUTURE_DAY';
        appearsInSeconds = ev.trigger_second || 0;
      } else {
        // Current active competition day
        status = 'SCHEDULED';
        appearsInSeconds = Math.max(0, (ev.trigger_second || 0) - gameState.elapsedSeconds);
      }
      let estimatedWallClock = null;
      if (status === 'SCHEDULED' && appearsInSeconds > 0) {
        estimatedWallClock = (new Date(Date.now() + appearsInSeconds * 1000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + ' IST').toUpperCase();
      }
      return {
        ...ev,
        status,
        appearsInSeconds,
        estimatedWallClock,
        publishedWallClock: ev.publishedWallClock || null
      };
    });
    payload.finalResultsSnapshot = gameState.finalResultsSnapshot;
    payload.soundClientsCount = soundClients.size;
    payload.recentTrades = executedTrades.slice(-25).reverse();
    // Complete share universe for Host Share Universe Manager
    payload.allCompaniesUniverse = companies.map((c) => ({
      ticker: c.ticker,
      name: c.name,
      sector: c.sector,
      base_price: c.base_price,
      currentPrice: c.currentPrice,
      dayOpenPrice: c.dayOpenPrice,
      dayHigh: c.dayHigh,
      dayLow: c.dayLow,
      week52High: c.week52High || (c.fundamentals && parseFloat(c.fundamentals.high_52w)) || +(c.base_price * 1.25).toFixed(2),
      week52Low: c.week52Low || (c.fundamentals && parseFloat(c.fundamentals.low_52w)) || +(c.base_price * 0.75).toFixed(2),
      isNew52WHigh: !!(c.isNew52WHigh || c.currentPrice >= (c.week52High || 999999)),
      isNew52WLow: !!(c.isNew52WLow || c.currentPrice <= (c.week52Low || 0)),
      beta: c.beta,
      volatility_factor: c.volatility_factor,
      lot_presets: c.lot_presets,
      isEnabled: c.isEnabled !== false,
      isHalted: c.isHalted,
      haltDirection: c.haltDirection,
      fundamentals: c.fundamentals
    }));
    payload.allTeamsList = Object.values(teams).map((t) => {
      const u = t.username || t.id.replace('_', '');
      return {
        id: t.id,
        username: u,
        name: t.name,
        members: t.members || '',
        password: USERS[u] ? USERS[u].password : `trade${t.id.replace('team_', '')}00`,
        startingCash: t.startingCash,
        cash: t.cash,
        tradeCount: t.tradeCount
      };
    });
    payload.teamInvestments = calculateTeamInvestments();
  }

  if (role === 'PROJECTOR') {
    if (isBlackout) {
      payload.leaderboard = [];
      payload.cumulativeLeaderboard = [];
      payload.dailyLeaderboard = null;
      payload.dailySnapshots = {};
      payload.marketIndices = [];
      payload.teamSectorAllocations = [];
      payload.teamInvestmentSummaries = [];
      payload.finalResultsSnapshot = null;
    } else {
      payload.leaderboard = calculateLeaderboard(); // Full leaderboard for Projector sceneLeaderboard
      payload.cumulativeLeaderboard = calculateLeaderboard();
      const curDaySnap = gameState.dailyLeaderboards && gameState.dailyLeaderboards[`day_${gameState.currentDay}`];
      payload.dailyLeaderboard = curDaySnap ? (curDaySnap.dailyRankings || curDaySnap.rankings) : null;
      payload.dailySnapshots = gameState.dailyLeaderboards;
      payload.marketIndices = marketIndices;
      payload.teamSectorAllocations = teamSectorAllocations;
      payload.teamInvestmentSummaries = calculateTeamInvestments().map((t) => ({
        id: t.id,
        name: t.name,
        portfolioValue: t.portfolioValue,
        availableCash: t.availableCash,
        investedCost: t.investedCost,
        holdingsMarketValue: t.holdingsMarketValue,
        returnPct: t.returnPct,
        distinctHoldingsCount: t.distinctHoldingsCount
      }));
      payload.finalResultsSnapshot = gameState.finalResultsSnapshot || (gameState.isConcluded ? generateOfficialResultsSnapshot() : null);
    }
    payload.projectorState = gameState.projectorState;
    payload.presentationState = gameState.presentationState;
  }

  if (role === 'WINNER_DISPLAY') {
    payload.finalResultsSnapshot = isBlackout ? null : (gameState.finalResultsSnapshot || (gameState.isConcluded ? generateOfficialResultsSnapshot() : null));
    payload.presentationState = gameState.presentationState;
  }

  if (role === 'SOUND_CONSOLE') {
    payload.audioSettings = gameState.audioSettings;
  }

  return payload;
}

function broadcastAudioCue(cueName, category = 'lifecycle', metadata = {}) {
  const cueId = `CUE_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
  const vol = (gameState.audioSettings && gameState.audioSettings.masterVolume !== undefined)
    ? gameState.audioSettings.masterVolume
    : 85;

  const payload = {
    type: 'AUDIO_CUE',
    cueId,
    cueName,
    category,
    volume: vol,
    serverTimeMs: Date.now(),
    metadata
  };

  if (soundClients.size > 0) {
    soundClients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(payload));
      }
    });
    // Explicit Host self-test cues also dispatch to HOST sockets for immediate feedback
    if (metadata && metadata.isTest) {
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN && client.session && client.session.role === 'HOST') {
          client.send(JSON.stringify(payload));
        }
      });
    }
  } else {
    // Fallback: If no dedicated sound console is attached, dispatch only to HOST terminals
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN && client.session && client.session.role === 'HOST') {
        client.send(JSON.stringify(payload));
      }
    });
  }

  recordAuditEvent('AUDIO_CUE_DISPATCHED', { cueId, cueName, category });
  return cueId;
}

function startResumeCountdown(triggeredBy = 'HOST', requestedSeconds = 3) {
  if (!gameState.configLocked || gameState.status === 'SETUP' || gameState.status === 'RESET') {
    return { ok: false, reason: 'Cannot start or resume trading: Event configuration is incomplete. Complete and lock event setup first.' };
  }
  if (gameState.activeCountdown) {
    return { ok: false, reason: 'A countdown is already in progress.' };
  }
  if (gameState.status === 'DAY_COMPLETED') {
    const dayMsg = gameState.currentDay >= gameState.totalDays
      ? `All ${pluralize(gameState.totalDays, 'trading day')} have ended. Finalize the championship or add an extra day.`
      : `Day ${gameState.currentDay} of ${gameState.totalDays} has ended. Trading cannot be resumed. Review the results and advance to Day ${gameState.currentDay + 1}.`;
    return { ok: false, reason: dayMsg };
  }
  if (gameState.isConcluded) {
    return { ok: false, reason: 'Cannot resume: The championship is already concluded.' };
  }
  if (!gameState.isPaused && gameState.status !== 'STANDBY' && gameState.status !== 'SCHEDULED') {
    return { ok: false, reason: 'Trading is already active. Market is running live.' };
  }

  const durationSec = Math.max(1, Math.min(3600, parseInt(requestedSeconds, 10) || 3));
  const now = Date.now();
  const durationMs = durationSec * 1000;
  const targetServerTimeMs = now + durationMs;
  const countdownId = `CD_${now}`;

  // CRITICAL: Capture pauseStartedAt BEFORE syncDerivedStateFlags wipes it!
  const capturedPauseStartedAt = gameState.pauseStartedAt || null;
  const pausedDurationSec = capturedPauseStartedAt
    ? Math.max(0, Math.round((now - capturedPauseStartedAt) / 1000))
    : 0;
  const pausedMs = capturedPauseStartedAt
    ? Math.max(0, now - capturedPauseStartedAt)
    : 0;

  if (gameState.pausePolicy !== 'ELAPSED_TIME') {
    gameState.totalShiftOffsetSeconds += pausedDurationSec;
  }

  gameState.activeCountdown = {
    id: countdownId,
    type: 'RESUME',
    seconds: durationSec,
    startServerTimeMs: now,
    targetServerTimeMs,
    totalDurationMs: durationMs
  };
  gameState.status = 'COUNTDOWN';
  syncDerivedStateFlags(gameState);

  broadcastAudioCue('countdown_tick', 'lifecycle', { countdownId, second: durationSec });

  broadcastAll({
    type: 'COUNTDOWN_START',
    countdownId,
    seconds: durationSec,
    startServerTimeMs: now,
    targetServerTimeMs,
    serverTimeMs: now
  });
  broadcastTick();
  broadcastPublicEventStatus();

  clearActiveCountdownTimers();

  activeCountdownInterval = setInterval(() => {
    const curNow = Date.now();
    const remainingSec = Math.max(0, Math.ceil((targetServerTimeMs - curNow) / 1000));
    if (remainingSec > 0) {
      if (remainingSec <= 5) {
        broadcastAudioCue('countdown_tick', 'lifecycle', { countdownId, second: remainingSec });
      }
      broadcastAll({
        type: 'COUNTDOWN_TICK',
        countdownId,
        second: remainingSec,
        remainingSeconds: remainingSec,
        serverTimeMs: curNow
      });
    }
  }, 1000);

  activeCountdownTimer = setTimeout(() => {
    clearActiveCountdownTimers();
    if (gameState.status === 'DAY_COMPLETED' || gameState.isConcluded) {
      return;
    }
    if (pausedMs > 0) {
      const resumeNowMs = Date.now();
      companies.forEach((c) => {
        if (Array.isArray(c.activeTransitions)) {
          c.activeTransitions.forEach((tr) => {
            if (tr && tr.startTimeMs) {
              tr.startTimeMs = Math.min(resumeNowMs, tr.startTimeMs + pausedMs);
            }
          });
        }
      });
    }

    gameState.activeCountdown = null;
    gameState.scheduledStartTime = null;
    gameState.scheduledDurationSeconds = null;
    gameState.status = 'LIVE';
    lastClockTickMs = Date.now();
    gameState.pauseMode = 'NONE';
    gameState.pauseStartedAt = null;
    syncDerivedStateFlags(gameState);

    recordAuditEvent('MARKET_RESUMED', {
      triggered_by: triggeredBy,
      countdown_id: countdownId,
      shift_offset_applied_seconds: pausedDurationSec,
      cumulative_shift_offset_seconds: gameState.totalShiftOffsetSeconds
    });

    if (gameState.elapsedSeconds === 0) {
      broadcastAudioCue('bell_open', 'lifecycle', { day: gameState.currentDay });
      broadcastAll({ type: 'BELL_EVENT', bell: 'OPEN', day: gameState.currentDay });
    }

    broadcastAll({
      type: 'COUNTDOWN_FINISH',
      countdownId,
      serverTimeMs: Date.now()
    });
    broadcastAll({ type: 'MARKET_RESUMED' });
    broadcastTick();
    broadcastPublicEventStatus();
    saveLiveGameState(true);
  }, durationMs);

  return { ok: true, countdownId, targetServerTimeMs };
}

function generateOfficialResultsSnapshot() {
  const standings = calculateLeaderboard();
  const snapshotId = `SNAP_${Date.now()}`;
  const closingPrices = {};
  companies.forEach((c) => {
    closingPrices[c.ticker] = c.currentPrice;
  });

  const teamAnalysis = standings.map((item, idx) => {
    const t = teams[item.id] || {};
    const startingCash = t.startingCash ?? gameState.startingCash ?? 500000;
    const finalCash = item.cash;
    const holdingsBreakdown = [];

    companies.forEach((c) => {
      const qty = (t.holdings && t.holdings[c.ticker]) || 0;
      const cost = (t.avgBuyPrice && t.avgBuyPrice[c.ticker]) || 0;
      const val = +(qty * c.currentPrice).toFixed(2);
      if (qty > 0) {
        const uPnl = +(qty * (c.currentPrice - cost)).toFixed(2);
        holdingsBreakdown.push({
          ticker: c.ticker,
          name: c.name,
          quantity: qty,
          avgBuyPrice: +cost.toFixed(2),
          closingPrice: c.currentPrice,
          marketValue: val,
          unrealizedPnl: uPnl
        });
      }
    });

    const holdingsValue = item.holdingsValue;
    const finalPortfolioValue = item.netWorth;
    const netProfitOrLoss = item.totalPnl;
    const returnPct = item.pnlPct;

    const teamTrades = executedTrades.filter((tr) => tr.teamId === item.id);
    const buys = teamTrades.filter((tr) => tr.type === 'BUY');
    const sells = teamTrades.filter((tr) => tr.type === 'SELL');
    let totalInvested = 0;
    let totalSalesValue = 0;
    let totalFees = 0;
    buys.forEach((b) => { totalInvested += b.grossValue || 0; totalFees += b.fee || 0; });
    sells.forEach((s) => { totalSalesValue += s.grossValue || 0; totalFees += s.fee || 0; });

    let summaryText = '';
    if (returnPct > 15) {
      summaryText = `Strong performance with a +${returnPct}% return, driven by well-timed trades.`;
    } else if (returnPct > 0) {
      summaryText = `Profitable finish with a gain of ₹${netProfitOrLoss.toLocaleString('en-IN')} (+${returnPct}%).`;
    } else if (returnPct === 0) {
      summaryText = 'Finished even at starting capital with no net gain or loss.';
    } else {
      summaryText = `Finished down ${Math.abs(returnPct)}% from starting capital.`;
    }

    return {
      rank: idx + 1,
      teamId: item.id,
      teamName: item.name,
      members: item.members,
      startingCash,
      finalCash,
      holdingsValue,
      finalPortfolioValue,
      netProfitOrLoss,
      returnPct,
      tradeCount: teamTrades.length,
      buyCount: buys.length,
      sellCount: sells.length,
      totalInvested: +totalInvested.toFixed(2),
      totalSalesValue: +totalSalesValue.toFixed(2),
      totalFees: +totalFees.toFixed(2),
      realizedPnl: item.realizedPnl,
      unrealizedPnl: item.unrealizedPnl,
      holdingsBreakdown,
      summaryText
    };
  });

  const snapshot = {
    snapshotId,
    generatedAt: new Date().toISOString(),
    eventTitle: gameState.title,
    closingDay: gameState.currentDay,
    totalTeams: teamAnalysis.length,
    closingPrices,
    champion: teamAnalysis[0] || null,
    runnerUp: teamAnalysis[1] || null,
    thirdPlace: teamAnalysis[2] || null,
    rankings: teamAnalysis,
    teams: teamAnalysis
  };

  gameState.finalResultsSnapshot = snapshot;
  return snapshot;
}

function broadcastTick() {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN && client.session) {
      const data = getSanitizedPublicState(client.session.role, client.session.id);
      client.send(JSON.stringify(data));
    }
  });
}

function broadcastAuthenticated(obj, allowedRoles = null) {
  const msg = JSON.stringify(obj);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN && client.session) {
      if (!allowedRoles || allowedRoles.includes(client.session.role)) {
        client.send(msg);
      }
    }
  });
}

function broadcastAll(obj) {
  broadcastAuthenticated(obj, null);
}

function broadcastPublicNotice(publicObj) {
  const msg = JSON.stringify(publicObj);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN && !client.session) {
      try { client.send(msg); } catch (e) {}
    }
  });
}

function buildPublicEventStatusPayload() {
  const publicLocked = !!gameState.configLocked;
  const snapshot = getCountdownSnapshot();
  return JSON.stringify({
    type: 'PUBLIC_EVENT_STATUS',
    eventId: gameState.eventId,
    stateVersion: gameState.stateVersion,
    isReset: !!gameState.isReset,
    resetMessage: gameState.resetMessage || null,
    status: gameState.status,
    configLocked: publicLocked,
    startMode: gameState.startMode || 'IMMEDIATE',
    scheduledStartTime: gameState.scheduledStartTime || null,
    scheduledDurationSeconds: gameState.scheduledDurationSeconds || null,
    pauseMode: gameState.pauseMode || 'NONE',
    serverTimeMs: snapshot.serverTimeMs,
    scheduledStartRemainingMs: snapshot.scheduledStartRemainingMs,
    activeCountdown: snapshot.activeCountdown,
    title: gameState.title,
    subtitle: gameState.subtitle,
    institution: gameState.institution,
    currentDay: gameState.currentDay,
    totalDays: gameState.totalDays,
    elapsedSeconds: gameState.elapsedSeconds,
    isPaused: !!gameState.isPaused,
    isConcluded: !!gameState.isConcluded
  });
}

function broadcastPublicEventStatus() {
  const payload = buildPublicEventStatusPayload();
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      try { client.send(payload); } catch (e) {}
    }
  });
}

// ==========================================
// 7. WEBSOCKET MESSAGE ROUTER
// ==========================================
wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws._msgWindowStart = Date.now();
  ws._msgCount = 0;
  ws.on('pong', () => {
    ws.isAlive = true;
  });

  // Push authoritative public event access status immediately upon socket connection
  try {
    ws.send(buildPublicEventStatusPayload());
  } catch (e) {}

  ws.on('message', async (rawMessage) => {
    // Per-socket WebSocket rate limit (25 msgs/sec cap)
    const nowRateMs = Date.now();
    if (!ws._msgWindowStart || nowRateMs - ws._msgWindowStart >= 1000) {
      ws._msgWindowStart = nowRateMs;
      ws._msgCount = 1;
    } else {
      ws._msgCount++;
      if (ws._msgCount > 25) {
        try {
          ws.send(JSON.stringify({ type: 'RATE_LIMITED', reason: 'WebSocket message rate limit exceeded (max 25 msgs/sec).' }));
        } catch (e) {}
        return;
      }
    }

    let data;
    try {
      data = JSON.parse(rawMessage);
    } catch (e) {
      return;
    }

    // --- 1. LOGIN ---
    if (data.action === 'LOGIN') {
      const clientIp = (ws._socket && ws._socket.remoteAddress) || '127.0.0.1';
      const rateCheck = checkLoginRateLimit(clientIp);
      if (!rateCheck.allowed) {
        ws.send(JSON.stringify({ type: 'LOGIN_ERROR', message: rateCheck.message }));
        return;
      }

      const usernameKey = (data.username || '').trim().toLowerCase();
      const userRecord = USERS[usernameKey];

      const pwMatches = userRecord && (
        safeCompareStrings(String(data.password || ''), String(userRecord.password || '')) ||
        (userRecord.altPassword && safeCompareStrings(String(data.password || ''), String(userRecord.altPassword || '')))
      );

      if (!userRecord || !pwMatches) {
        recordFailedLoginAttempt(clientIp);
        ws.send(JSON.stringify({ type: 'LOGIN_ERROR', message: 'Invalid terminal credentials.' }));
        return;
      }

      clearLoginAttempts(clientIp);

      // TRADER login gating: Teams cannot log in until host completes and locks event setup
      if (userRecord.role === 'TRADER' && !gameState.configLocked) {
        ws.send(JSON.stringify({
          type: 'LOGIN_ERROR',
          message: 'The host is preparing the event. Team login will open once setup is complete.'
        }));
        return;
      }

      const token = crypto.randomBytes(16).toString('hex');
      const sessionObj = {
        token,
        role: userRecord.role,
        id: userRecord.id,
        name: userRecord.name,
        username: userRecord.username,
        members: userRecord.members || '',
        lastOrderAt: 0
      };

      sessions.set(token, sessionObj);
      ws.session = sessionObj;

      if (sessionObj.role === 'TRADER') {
        const prevSocket = activeSocketByTeamId.get(sessionObj.id);
        activeSocketByTeamId.set(sessionObj.id, ws);
        if (teams[sessionObj.id]) teams[sessionObj.id].connected = true;
        if (prevSocket && prevSocket !== ws) {
          if (prevSocket.session && prevSocket.session.token) {
            sessions.delete(prevSocket.session.token);
          }
          prevSocket.session = null;
          if (prevSocket.readyState === WebSocket.OPEN || prevSocket.readyState === WebSocket.CONNECTING) {
            try { prevSocket.close(4001, 'Logged in from another terminal'); } catch (e) {}
          }
        }
      }

      if (sessionObj.role === 'SOUND_CONSOLE') {
        soundClients.add(ws);
        recordAuditEvent('SOUND_CONSOLE_ATTACHED', { id: sessionObj.id });
      }

      recordAuditEvent('CLIENT_LOGIN', { role: sessionObj.role, id: sessionObj.id });
      logger.login(sessionObj.role, sessionObj.name || sessionObj.id);

      ws.send(JSON.stringify({
        type: 'LOGIN_SUCCESS',
        session_token: token,
        role: sessionObj.role,
        id: sessionObj.id,
        name: sessionObj.name,
        members: sessionObj.members,
        initialState: getSanitizedPublicState(sessionObj.role, sessionObj.id)
      }));
      return;
    }

    // --- 2. RESUME SESSION ---
    if (data.action === 'RESUME_SESSION') {
      const existing = sessions.get(data.session_token);
      if (!existing) {
        ws.send(JSON.stringify({ type: 'SESSION_EXPIRED' }));
        return;
      }

      // TRADER session gating: Reject resumed sessions if host has reset or unlocked setup
      if (existing.role === 'TRADER' && !gameState.configLocked) {
        sessions.delete(data.session_token);
        ws.send(JSON.stringify({
          type: 'LOGIN_ERROR',
          message: 'The host is preparing the event. Team login will open once setup is complete.'
        }));
        return;
      }

      ws.session = existing;
      if (existing.role === 'TRADER') {
        activeSocketByTeamId.set(existing.id, ws);
        if (teams[existing.id]) teams[existing.id].connected = true;
      }
      if (existing.role === 'SOUND_CONSOLE') {
        soundClients.add(ws);
      }
      logger.login(existing.role, existing.name || existing.id);
      ws.send(JSON.stringify({
        type: 'LOGIN_SUCCESS',
        session_token: existing.token,
        role: existing.role,
        id: existing.id,
        name: existing.name,
        members: existing.members || '',
        initialState: getSanitizedPublicState(existing.role, existing.id)
      }));
      return;
    }

    // --- 3. LOGOUT ---
    if (data.action === 'LOGOUT') {
      if (ws.session) {
        if (ws.session.role === 'SOUND_CONSOLE') {
          soundClients.delete(ws);
        }
        if (ws.session.role === 'TRADER' && activeSocketByTeamId.get(ws.session.id) === ws) {
          activeSocketByTeamId.delete(ws.session.id);
          if (teams[ws.session.id]) teams[ws.session.id].connected = false;
        }
        sessions.delete(ws.session.token);
        recordAuditEvent('CLIENT_LOGOUT', { role: ws.session.role, id: ws.session.id });
        ws.session = null;
      }
      ws.send(JSON.stringify({ type: 'LOGOUT_SUCCESS' }));
      return;
    }

    if (data.action === 'SECURITY_TAMPER_EVENT') {
      const tamperSession = sessions.get(data.session_token) || ws.session;
      if (!tamperSession) return;
      const tamperType = String(data.tamperType || data.eventType || data.reason || 'Tamper detected').slice(0, 120);
      const details = data.details ? String(data.details).slice(0, 300) : '';
      recordAuditEvent('SECURITY_TAMPER_EVENT', {
        teamId: tamperSession.id,
        teamName: tamperSession.name,
        role: tamperSession.role,
        tamperType,
        details
      });
      broadcastAuthenticated({
        type: 'SECURITY_TAMPER_ALERT',
        teamId: tamperSession.id,
        teamName: tamperSession.name,
        role: tamperSession.role,
        tamperType,
        details,
        timestamp: new Date().toISOString()
      }, ['HOST']);
      return;
    }

    const session = sessions.get(data.session_token);
    if (!session) {
      ws.send(JSON.stringify({
        type: 'SESSION_EXPIRED',
        action: data.action,
        reason: 'Unauthorized or expired session: Your trading session has expired. Please log in again.'
      }));
      return;
    }

    if (data.action === 'GET_STATE' || data.action === 'REQUEST_STATE' || data.action === 'HOST_GET_STATE') {
      const state = getSanitizedPublicState(session.role, session.id);
      ws.send(JSON.stringify(state));
      return;
    }

    if (['ORDER', 'ORDER_BUY', 'ORDER_SELL'].includes(data.action) && session.role === 'TRADER') {
      if (!canExecuteTrades(gameState)) {
        let reason;
        if (gameState.status === 'DAY_COMPLETED') {
          reason = gameState.currentDay >= gameState.totalDays
            ? `All ${pluralize(gameState.totalDays, 'trading day')} have ended. Waiting for the Host to announce final results.`
            : `Day ${gameState.currentDay} of ${gameState.totalDays} has ended. Trading is locked until Day ${gameState.currentDay + 1} opens.`;
        } else if (gameState.isConcluded) {
          reason = 'Championship trading has concluded. All portfolios and standings are finalized.';
        } else if (gameState.status === 'STANDBY' || gameState.status === 'SCHEDULED') {
          reason = 'Trading has not started yet. Please wait for the Host to open the market.';
        } else if (gameState.status === 'COUNTDOWN') {
          reason = 'The market is opening in a few seconds. Get ready!';
        } else {
          reason = 'Trading is paused by the Host. Please wait for the market to resume.';
        }
        ws.send(JSON.stringify({
          type: 'ORDER_REJECTED',
          reason
        }));
        return;
      }

      const team = teams[session.id];
      if (!team) {
        ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: `⚠️ Team account error: Profile '${session.id}' was not found in the active team database.` }));
        return;
      }

      // Authoritative Team-Level + Session-Level 200ms Anti-Spam Debounce (Blocks Multi-Tab Circumvention)
      const nowMs = Date.now();
      session.lastOrderAtByTicker = session.lastOrderAtByTicker || {};
      team.lastOrderAtByTicker = team.lastOrderAtByTicker || {};
      const tickerKey = (data.ticker || 'GLOBAL').toUpperCase().trim();
      const lastSessionTickerOrder = session.lastOrderAtByTicker[tickerKey] || 0;
      const lastTeamTickerOrder = team.lastOrderAtByTicker[tickerKey] || 0;

      if (nowMs - lastSessionTickerOrder < 200 || nowMs - lastTeamTickerOrder < 200) {
        ws.send(JSON.stringify({
          type: 'ORDER_REJECTED',
          reason: 'Please wait a moment before placing another order.'
        }));
        return;
      }

      const stock = companies.find((c) => c.ticker === tickerKey);

      if (!stock) {
        ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: `Stock '${data.ticker}' was not found in this event.` }));
        return;
      }

      const rawQty = Number(data.quantity);
      if (!Number.isInteger(rawQty) || rawQty <= 0) {
        ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: 'Please enter a whole number of shares (at least 1).' }));
        return;
      }
      const qty = rawQty;

      if (qty > 1000000) {
        ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: `Order exceeds maximum limit of 10,00,000 shares (you entered ${qty.toLocaleString('en-IN')}).` }));
        return;
      }

      // Check if stock is enabled in universe
      if (stock.isEnabled === false) {
        ws.send(JSON.stringify({
          type: 'ORDER_REJECTED',
          reason: `${stock.ticker} is not available for trading in this event.`
        }));
        return;
      }

      const orderSide = (data.type || data.orderType || data.side || (data.action === 'ORDER_BUY' ? 'BUY' : data.action === 'ORDER_SELL' ? 'SELL' : '')).toUpperCase();
      const upperLimit = +(stock.dayOpenPrice * (1 + gameState.circuitBreakerPercent / 100)).toFixed(2);
      const lowerLimit = +(stock.dayOpenPrice * (1 - gameState.circuitBreakerPercent / 100)).toFixed(2);

      if (stock.isHalted) {
        if (stock.haltDirection === 'UPPER' && orderSide === 'BUY') {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: `Upper circuit ceiling reached (₹${stock.currentPrice.toFixed(2)}). Buying is restricted under market rules. Selling is permitted.`
          }));
          return;
        }
        if (stock.haltDirection === 'LOWER' && orderSide === 'SELL') {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: `Lower circuit floor reached (₹${stock.currentPrice.toFixed(2)}). Selling is restricted under market rules. Buying is permitted.`
          }));
          return;
        }
        if (stock.haltDirection !== 'UPPER' && stock.haltDirection !== 'LOWER') {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: `Trading in ${stock.ticker} is currently halted under circuit breaker / regulatory restrictions.`
          }));
          return;
        }
      }

      const execPrice = stock.currentPrice;
      const grossValue = +(execPrice * qty).toFixed(2);
      const feeBps = gameState.transactionFeeBps || 0;
      const feeAmount = +((grossValue * feeBps) / 10000).toFixed(2);
      const cashBefore = +team.cash.toFixed(2);

      if (orderSide === 'BUY') {
        const totalDeduction = +(grossValue + feeAmount).toFixed(2);
        if (team.cash < totalDeduction) {
          const shortfall = +(totalDeduction - team.cash).toFixed(2);
          const costPerUnit = execPrice * (1 + feeBps / 10000);
          const maxAffordable = Math.max(0, Math.floor(team.cash / costPerUnit));
          const feeNote = feeAmount > 0 ? ` (incl. ₹${feeAmount} fee)` : '';
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: `Insufficient cash. Needed ₹${totalDeduction.toLocaleString('en-IN')}${feeNote}, available ₹${team.cash.toLocaleString('en-IN')}. Shortfall: ₹${shortfall.toLocaleString('en-IN')}. Maximum shares you can afford: ${maxAffordable}.`
          }));
          return;
        }

        session.lastOrderAtByTicker[tickerKey] = nowMs;
        session.lastOrderAt = nowMs;
        team.lastOrderAtByTicker[tickerKey] = nowMs;
        team.lastOrderAt = nowMs;

        const prevQty = team.holdings[stock.ticker] || 0;
        const prevCost = prevQty * (team.avgBuyPrice[stock.ticker] || 0);
        const tradeTimeStr = new Date().toLocaleTimeString();
        team.cash = +(team.cash - totalDeduction).toFixed(2);
        team.holdings[stock.ticker] = prevQty + qty;
        team.avgBuyPrice[stock.ticker] = +((prevCost + grossValue) / (prevQty + qty)).toFixed(6);
        team.realizedPnl = +((team.realizedPnl || 0) - feeAmount).toFixed(2);
        team.tradeCount++;
        team.totalFeesPaid = +((team.totalFeesPaid || 0) + feeAmount).toFixed(2);
        team.lastTradeTime = tradeTimeStr;

        // Dynamic market impact (unified order-flow buying pressure)
        const buyImpact = calculateOrderFlowImpact(stock, qty, 'BUY');
        const candidatePrice = +(stock.currentPrice + buyImpact).toFixed(2);
        const isCooldown = stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch;
        if (Math.round(candidatePrice * 100) >= Math.round(upperLimit * 100)) {
          if (isCooldown) {
            stock.currentPrice = +(upperLimit - 0.05).toFixed(2);
          } else {
            stock.currentPrice = upperLimit;
            if (!stock.isHalted) {
              triggerCircuitBreaker(stock, 'UPPER');
            }
          }
        } else {
          stock.currentPrice = Math.min(stock.max_price || 500000, candidatePrice);
        }
        if (stock.currentPrice > stock.dayHigh) stock.dayHigh = stock.currentPrice;
        if (stock.currentPrice > stock.week52High) {
          stock.week52High = stock.currentPrice;
          if (!stock.fundamentals) stock.fundamentals = {};
          stock.fundamentals.high_52w = stock.currentPrice;
          stock.isNew52WHigh = true;
          stock.isNew52WLow = false;
        }

        // Authoritative 5s OHLCV Candlestick trade accumulation (v4.0 Pillar 2)
        updateStockCandleTrade(stock, qty, execPrice, 'BUY');

        // Circuit Recovery: Directional counter-liquidity absorption (v4.0 Pillar 1)
        if (stock.isHalted && stock.haltDirection === 'LOWER') {
          stock.counterVolumeAccumulated = (stock.counterVolumeAccumulated || 0) + qty;
          const req = stock.counterVolumeRequired || 0;
          stock.breakProgressPct = req > 0 ? Math.min(100, Math.round((stock.counterVolumeAccumulated / req) * 100)) : 100;
          const minLockExpired = !stock.circuitMinLockUntilEpoch || Date.now() >= stock.circuitMinLockUntilEpoch;
          const volumeSatisfied = stock.counterVolumeAccumulated >= req;
          if (minLockExpired && volumeSatisfied && Math.round(stock.currentPrice * 100) > Math.round(lowerLimit * 100)) {
            releaseCircuitBreaker(stock);
          } else if (stock.counterVolumeAccumulated > 0) {
            stock.circuitState = 'BREAKING';
          }
        }

        tradeSeqCounter++;
        const tradeRecord = {
          tradeId: crypto.randomUUID(),
          seq: tradeSeqCounter,
          timestamp: new Date().toLocaleTimeString(),
          exactIso: new Date().toISOString(),
          day: gameState.currentDay,
          second: gameState.elapsedSeconds,
          teamId: team.id,
          teamName: team.name,
          type: 'BUY',
          ticker: stock.ticker,
          quantity: qty,
          price: execPrice,
          grossValue,
          fee: feeAmount,
          totalImpact: totalDeduction,
          cashBefore,
          cashAfter: team.cash
        };
        executedTrades.push(tradeRecord);

        recordAuditEvent('ORDER_EXECUTE', { team_id: team.id, trade_record: tradeRecord });
        logger.trade(tradeRecord);

        ws.send(JSON.stringify({
          type: 'ORDER_FILLED',
          orderType: 'BUY',
          ticker: stock.ticker,
          quantity: qty,
          price: execPrice,
          grossValue,
          fee: feeAmount,
          totalImpact: totalDeduction,
          cashAfter: team.cash,
          holdings: team.holdings[stock.ticker]
        }));

        broadcastTick();
        return;
      } else if (orderSide === 'SELL') {
        const currentHolding = team.holdings[stock.ticker] || 0;
        if (currentHolding < qty) {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: `Not enough shares. You own ${currentHolding} of ${stock.ticker}, so you cannot sell ${qty}.`
          }));
          return;
        }

        session.lastOrderAtByTicker[tickerKey] = nowMs;
        session.lastOrderAt = nowMs;
        team.lastOrderAtByTicker[tickerKey] = nowMs;
        team.lastOrderAt = nowMs;

        const avgCost = team.avgBuyPrice[stock.ticker] || 0;
        const profitOnSold = +(qty * (execPrice - avgCost)).toFixed(2);
        const netCredit = +(grossValue - feeAmount).toFixed(2);
        const tradeTimeStr = new Date().toLocaleTimeString();

        team.cash = +(team.cash + netCredit).toFixed(2);
        team.holdings[stock.ticker] = currentHolding - qty;
        team.realizedPnl = +(team.realizedPnl + profitOnSold - feeAmount).toFixed(2);
        if (team.holdings[stock.ticker] === 0) team.avgBuyPrice[stock.ticker] = 0;
        team.tradeCount++;
        team.totalFeesPaid = +((team.totalFeesPaid || 0) + feeAmount).toFixed(2);
        team.lastTradeTime = tradeTimeStr;

        // Dynamic market impact (unified order-flow selling pressure)
        const sellImpact = Math.abs(calculateOrderFlowImpact(stock, qty, 'SELL'));
        const candidatePrice = +(stock.currentPrice - sellImpact).toFixed(2);
        const isCooldown = stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch;
        if (Math.round(candidatePrice * 100) <= Math.round(lowerLimit * 100)) {
          if (isCooldown) {
            stock.currentPrice = +(lowerLimit + 0.05).toFixed(2);
          } else {
            stock.currentPrice = lowerLimit;
            if (!stock.isHalted) {
              triggerCircuitBreaker(stock, 'LOWER', true);
            }
          }
        } else {
          stock.currentPrice = Math.max(stock.min_price || 1, candidatePrice);
        }
        if (stock.currentPrice < stock.dayLow) stock.dayLow = stock.currentPrice;
        if (stock.currentPrice < stock.week52Low) {
          stock.week52Low = stock.currentPrice;
          if (!stock.fundamentals) stock.fundamentals = {};
          stock.fundamentals.low_52w = stock.currentPrice;
          stock.isNew52WLow = true;
          stock.isNew52WHigh = false;
        }

        // Authoritative 5s OHLCV Candlestick trade accumulation (v4.0 Pillar 2)
        updateStockCandleTrade(stock, qty, execPrice, 'SELL');

        // Circuit Recovery: Directional counter-liquidity absorption (v4.0 Pillar 1)
        if (stock.isHalted && stock.haltDirection === 'UPPER') {
          stock.counterVolumeAccumulated = (stock.counterVolumeAccumulated || 0) + qty;
          const req = stock.counterVolumeRequired || 0;
          stock.breakProgressPct = req > 0 ? Math.min(100, Math.round((stock.counterVolumeAccumulated / req) * 100)) : 100;
          const minLockExpired = !stock.circuitMinLockUntilEpoch || Date.now() >= stock.circuitMinLockUntilEpoch;
          const volumeSatisfied = stock.counterVolumeAccumulated >= req;
          if (minLockExpired && volumeSatisfied && Math.round(stock.currentPrice * 100) < Math.round(upperLimit * 100)) {
            releaseCircuitBreaker(stock);
          } else if (stock.counterVolumeAccumulated > 0) {
            stock.circuitState = 'BREAKING';
          }
        }

        tradeSeqCounter++;
        const tradeRecord = {
          tradeId: crypto.randomUUID(),
          seq: tradeSeqCounter,
          timestamp: new Date().toLocaleTimeString(),
          exactIso: new Date().toISOString(),
          day: gameState.currentDay,
          second: gameState.elapsedSeconds,
          teamId: team.id,
          teamName: team.name,
          type: 'SELL',
          ticker: stock.ticker,
          quantity: qty,
          price: execPrice,
          grossValue,
          fee: feeAmount,
          totalImpact: netCredit,
          cashBefore,
          cashAfter: team.cash
        };
        executedTrades.push(tradeRecord);

        recordAuditEvent('ORDER_EXECUTE', { team_id: team.id, trade_record: tradeRecord });
        logger.trade(tradeRecord);

        ws.send(JSON.stringify({
          type: 'ORDER_FILLED',
          orderType: 'SELL',
          ticker: stock.ticker,
          quantity: qty,
          price: execPrice,
          grossValue,
          fee: feeAmount,
          totalImpact: netCredit,
          cashAfter: team.cash,
          holdings: team.holdings[stock.ticker]
        }));

        broadcastTick();
        return;
      } else {
        ws.send(JSON.stringify({
          type: 'ORDER_REJECTED',
          reason: 'Invalid order side. Must be BUY or SELL.'
        }));
        return;
      }
    }

    // --- 4.1 TRADER LIQUIDATE ENTIRE PORTFOLIO (SELL ALL HELD SHARES) ---
    if (data.action === 'LIQUIDATE_ALL' && session.role === 'TRADER') {
      if (!canExecuteTrades(gameState)) {
        let reason;
        if (gameState.status === 'DAY_COMPLETED') {
          reason = gameState.currentDay >= gameState.totalDays
            ? `All ${pluralize(gameState.totalDays, 'trading day')} have ended. Waiting for the Host to announce final results.`
            : `Day ${gameState.currentDay} of ${gameState.totalDays} has ended. Trading is locked until Day ${gameState.currentDay + 1} opens.`;
        } else if (gameState.isConcluded) {
          reason = 'Championship trading has concluded. All portfolios and standings are finalized.';
        } else if (gameState.status === 'STANDBY' || gameState.status === 'SCHEDULED') {
          reason = 'Trading has not started yet. Please wait for the Host to open the market.';
        } else if (gameState.status === 'COUNTDOWN') {
          reason = 'The market is opening in a few seconds. Get ready!';
        } else {
          reason = 'Trading is paused by the Host. Please wait for the market to resume.';
        }
        ws.send(JSON.stringify({
          type: 'ORDER_REJECTED',
          reason
        }));
        return;
      }

      const team = teams[session.id];
      if (!team) {
        ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: `Team profile '${session.id}' was not found.` }));
        return;
      }

      const nowMs = Date.now();
      if (nowMs - (session.lastOrderAt || 0) < 200 || nowMs - (team.lastOrderAt || 0) < 200) {
        ws.send(JSON.stringify({
          type: 'ORDER_REJECTED',
          reason: 'Please wait a moment before placing another order.'
        }));
        return;
      }

      // Identify all held shares with qty > 0
      const activeHoldings = Object.entries(team.holdings || {}).filter(([ticker, q]) => q > 0);
      if (activeHoldings.length === 0) {
        ws.send(JSON.stringify({
          type: 'ORDER_REJECTED',
          reason: `You have no shares to sell. Your entire balance (₹${team.cash.toLocaleString('en-IN')}) is already in cash.`
        }));
        return;
      }

      const feeBps = gameState.transactionFeeBps || 0;
      const liquidatedTrades = [];
      const skippedHalted = [];
      let totalNetCredit = 0;
      let totalFeesCharged = 0;

      for (const [ticker, qty] of activeHoldings) {
        const stock = companies.find((c) => c.ticker === ticker);
        if (!stock) continue;
        if (stock.isEnabled === false) {
          skippedHalted.push({
            ticker: stock.ticker,
            name: stock.name,
            qty,
            reason: 'Stock is disabled in the active event universe'
          });
          continue;
        }

        // Respect directional circuit breakers: Upper circuit (+20%) permits SELL; Lower circuit (-20%) blocks SELL!
        if (stock.isHalted && stock.haltDirection !== 'UPPER') {
          skippedHalted.push({
            ticker: stock.ticker,
            name: stock.name,
            qty,
            reason: `Circuit Breaker Halted (${stock.haltDirection || 'LOWER'}) - Selling restricted under circuit floor`
          });
          continue;
        }

        const upperLimit = +(stock.dayOpenPrice * (1 + gameState.circuitBreakerPercent / 100)).toFixed(2);
        const lowerLimit = +(stock.dayOpenPrice * (1 - gameState.circuitBreakerPercent / 100)).toFixed(2);

        const execPrice = stock.currentPrice;
        const grossValue = +(execPrice * qty).toFixed(2);
        const feeAmount = +((grossValue * feeBps) / 10000).toFixed(2);
        const netCredit = +(grossValue - feeAmount).toFixed(2);
        const avgCost = team.avgBuyPrice[stock.ticker] || 0;
        const profitOnSold = +(qty * (execPrice - avgCost)).toFixed(2);
        const cashBefore = +team.cash.toFixed(2);

        const tradeTimeStr = new Date().toLocaleTimeString();
        team.cash = +(team.cash + netCredit).toFixed(2);
        team.holdings[stock.ticker] = 0;
        team.avgBuyPrice[stock.ticker] = 0;
        team.realizedPnl = +(team.realizedPnl + profitOnSold - feeAmount).toFixed(2);
        team.tradeCount++;
        team.totalFeesPaid = +((team.totalFeesPaid || 0) + feeAmount).toFixed(2);
        team.lastTradeTime = tradeTimeStr;

        totalNetCredit += netCredit;
        totalFeesCharged += feeAmount;

        // Dynamic market impact with full Circuit Breaker clamping & Upper Circuit recovery
        const sellImpact = Math.abs(calculateOrderFlowImpact(stock, qty, 'SELL'));
        const candidatePrice = +(stock.currentPrice - sellImpact).toFixed(2);
        const isCooldown = stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch;
        if (Math.round(candidatePrice * 100) <= Math.round(lowerLimit * 100)) {
          if (isCooldown) {
            stock.currentPrice = +(lowerLimit + 0.05).toFixed(2);
          } else {
            stock.currentPrice = lowerLimit;
            if (!stock.isHalted) {
              triggerCircuitBreaker(stock, 'LOWER', true);
            }
          }
        } else {
          stock.currentPrice = Math.max(stock.min_price || 1, candidatePrice);
        }
        if (stock.currentPrice < stock.dayLow) stock.dayLow = stock.currentPrice;
        if (stock.week52Low && stock.currentPrice < stock.week52Low) {
          stock.week52Low = stock.currentPrice;
          if (!stock.fundamentals) stock.fundamentals = {};
          stock.fundamentals.low_52w = stock.currentPrice;
          stock.isNew52WLow = true;
          stock.isNew52WHigh = false;
        }

        // Authoritative 5s OHLCV Candlestick trade accumulation (v4.0 Pillar 2)
        updateStockCandleTrade(stock, qty, execPrice, 'SELL');

        // Circuit Recovery: Directional counter-liquidity absorption (v4.0 Pillar 1)
        if (stock.isHalted && stock.haltDirection === 'UPPER') {
          stock.counterVolumeAccumulated = (stock.counterVolumeAccumulated || 0) + qty;
          const req = stock.counterVolumeRequired || 0;
          stock.breakProgressPct = req > 0 ? Math.min(100, Math.round((stock.counterVolumeAccumulated / req) * 100)) : 100;
          const minLockExpired = !stock.circuitMinLockUntilEpoch || Date.now() >= stock.circuitMinLockUntilEpoch;
          const volumeSatisfied = stock.counterVolumeAccumulated >= req;
          if (minLockExpired && volumeSatisfied && Math.round(stock.currentPrice * 100) < Math.round(upperLimit * 100)) {
            releaseCircuitBreaker(stock);
          } else if (stock.counterVolumeAccumulated > 0) {
            stock.circuitState = 'BREAKING';
          }
        }

        tradeSeqCounter++;
        const tradeRecord = {
          tradeId: crypto.randomUUID(),
          seq: tradeSeqCounter,
          timestamp: new Date().toLocaleTimeString(),
          exactIso: new Date().toISOString(),
          day: gameState.currentDay,
          second: gameState.elapsedSeconds,
          teamId: team.id,
          teamName: team.name,
          type: 'SELL',
          ticker: stock.ticker,
          quantity: qty,
          price: execPrice,
          grossValue,
          fee: feeAmount,
          totalImpact: netCredit,
          cashBefore,
          cashAfter: team.cash,
          isLiquidation: true
        };
        executedTrades.push(tradeRecord);
        liquidatedTrades.push({
          ticker: stock.ticker,
          name: stock.name,
          quantity: qty,
          price: execPrice,
          grossValue,
          fee: feeAmount,
          netCredit,
          profitOnSold
        });

        recordAuditEvent('ORDER_EXECUTE', { team_id: team.id, trade_record: tradeRecord });
      }

      if (liquidatedTrades.length > 0) {
        session.lastOrderAt = nowMs;
        team.lastOrderAt = nowMs;
      }

      totalNetCredit = +totalNetCredit.toFixed(2);
      totalFeesCharged = +totalFeesCharged.toFixed(2);

      ws.send(JSON.stringify({
        type: 'PORTFOLIO_LIQUIDATED',
        teamId: team.id,
        tradesCount: liquidatedTrades.length,
        totalNetCredit,
        totalFeesCharged,
        cashAfter: team.cash,
        liquidatedTrades,
        skippedHalted
      }));

      broadcastTick();
      return;
    }

    // --- 5. HOST MATRIX & ADVANCED SHARE MANAGEMENT ---
    if (session.role === 'HOST') {
      const isConfigLocked = !!gameState.configLocked;

      // Enforce configuration lock: prevent modifying shares while tournament is active
      if (gameState.configLocked) {
        if (['HOST_ADD_SHARE', 'HOST_REMOVE_SHARE', 'HOST_DELETE_SHARE', 'HOST_EDIT_SHARE', 'HOST_DUPLICATE_SHARE', 'HOST_APPLY_MARKET_TEMPLATE', 'HOST_RESET_UNIVERSE_BASELINE'].includes(data.action)) {
          ws.send(JSON.stringify({
            type: 'EVENT_CONFIG_LOCKED',
            reason: 'Event settings are locked. You cannot add, edit, or remove stocks after setup is locked.'
          }));
          return;
        }
        if (data.action === 'HOST_UPDATE_EVENT_CONFIG') {
          const cashChanged = data.startingCash !== undefined && !isNaN(data.startingCash) && parseFloat(data.startingCash) !== gameState.startingCash;
          const daysChanged = data.totalDays !== undefined && !isNaN(data.totalDays) && parseInt(data.totalDays, 10) !== gameState.totalDays;
          if (cashChanged || daysChanged) {
            ws.send(JSON.stringify({
              type: 'EVENT_CONFIG_LOCKED',
              reason: 'Starting cash and total days cannot be changed after setup is locked. Your other allowed changes were saved.'
            }));
            delete data.startingCash;
            delete data.totalDays;
          }
        }
      }

      // 5.0 Explicit Host Event Lock (Pre-Event Setup Freeze & Team Credential Activation)
      if (data.action === 'HOST_SET_EVENT_LOCK' || data.action === 'HOST_LOCK_EVENT') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: elig.reason
          }));
          return;
        }

        const valRes = validateEventConfigPayload(data, companies, teams);
        if (!valRes.valid) {
          ws.send(JSON.stringify({
            type: 'SETUP_VALIDATION_ERROR',
            errors: valRes.errors,
            message: 'Setup validation failed: ' + valRes.errors.join(' ')
          }));
          return;
        }

        const selectedTickers = Array.isArray(data.selectedTickers)
          ? data.selectedTickers.map((t) => String(t || '').toUpperCase().trim())
          : companies.filter((c) => c.isEnabled !== false).map((c) => c.ticker);

        // Apply Event Parameters
        if (data.eventTitle) gameState.title = data.eventTitle.trim();
        if (data.institution) {
          gameState.institution = data.institution.trim();
          if (data.subtitle) {
            gameState.subtitle = data.subtitle.trim();
          } else if (gameState.institution) {
            gameState.subtitle = `${gameState.institution} • Trading Championship`;
          }
        } else if (data.subtitle) {
          gameState.subtitle = data.subtitle.trim();
        }
        if (data.startingCash !== undefined && !isNaN(data.startingCash)) {
          gameState.startingCash = Math.max(1000, Math.min(100000000, parseFloat(data.startingCash)));
        }
        if (data.totalDays !== undefined && !isNaN(data.totalDays)) {
          gameState.totalDays = Math.max(1, Math.min(10, parseInt(data.totalDays, 10)));
        }
        if (data.dayDurationSeconds !== undefined && !isNaN(data.dayDurationSeconds)) {
          gameState.dayDurationSeconds = Math.max(60, Math.min(14400, parseInt(data.dayDurationSeconds, 10)));
        }
        if (data.transactionFeeBps !== undefined && !isNaN(data.transactionFeeBps)) {
          gameState.transactionFeeBps = Math.max(0, Math.min(200, parseInt(data.transactionFeeBps, 10)));
        }
        if (data.circuitBreakerPercent !== undefined && !isNaN(data.circuitBreakerPercent)) {
          gameState.circuitBreakerPercent = Math.max(5, Math.min(50, parseFloat(data.circuitBreakerPercent)));
        }

        // Apply Simulation Risk Profile
        if (data.riskProfile) {
          gameState.riskProfile = ['CONSERVATIVE', 'BALANCED', 'HIGH_OPPORTUNITY', 'CUSTOM'].includes(data.riskProfile) ? data.riskProfile : 'BALANCED';
        }
        if (gameState.riskProfile === 'HIGH_OPPORTUNITY') {
          gameState.opportunityMultiplier = 1.45;
        } else if (gameState.riskProfile === 'CONSERVATIVE') {
          gameState.opportunityMultiplier = 0.75;
        } else {
          gameState.opportunityMultiplier = 1.0;
        }

        // Apply Stock Selection
        if (Array.isArray(selectedTickers)) {
          companies.forEach((c) => {
            c.isEnabled = selectedTickers.includes(c.ticker);
            if (c.isEnabled) {
              const base = c.base_price || c.currentPrice || 1000;
              c.currentPrice = base;
              c.dayOpenPrice = base;
              c.dayHigh = base;
              c.dayLow = base;
              c.isHalted = false;
              c.activeTransitions = [];
              Object.assign(c, createInitialStockHistory(base, 1));
            }
          });
          saveUniverseToDisk();
        }

        // Apply Dynamic Teams Roster & Credentials (supports any count >= 1)
        if (Array.isArray(data.teams) && data.teams.length >= 1) {
          Object.keys(USERS).forEach((k) => {
            if (USERS[k].role === 'TRADER') delete USERS[k];
          });
          teams = {};

          data.teams.forEach((tData, idx) => {
            const i = idx + 1;
            const teamId = tData.id || `team_${i}`;
            const username = (tData.username || `team${i}`).trim().toLowerCase();
            const password = (tData.password || `trade${i}00`).trim();
            const name = (tData.name || `Team ${i}`).trim();
            const members = (tData.members || `Trader ${i}A, Trader ${i}B`).trim();

            USERS[username] = {
              username,
              password,
              role: 'TRADER',
              id: teamId,
              name,
              members
            };

            const holdings = {};
            const avgBuyPrice = {};
            companies.forEach((c) => {
              holdings[c.ticker] = 0;
              avgBuyPrice[c.ticker] = 0;
            });

            teams[teamId] = {
              id: teamId,
              username,
              name,
              members,
              cash: gameState.startingCash,
              startingCash: gameState.startingCash,
              dayOpeningPortfolioValue: gameState.startingCash,
              holdings,
              avgBuyPrice,
              realizedPnl: 0,
              tradeCount: 0,
              totalFeesPaid: 0,
              lastTradeTime: null,
              equityHistory: [],
              connected: false
            };
          });
        }

        // Auto-generate Multi-Day News Plan from the selected enabled stocks
        const enabledTickers = companies.filter((c) => c.isEnabled !== false).map((c) => c.ticker);
        newsEvents = generateAutoNewsPlan(enabledTickers, gameState.totalDays, gameState.dayDurationSeconds);

        // Permanently lock event setup for competition integrity
        gameState.configLocked = true;
        gameState.status = 'STANDBY';
        gameState.isPaused = true;
        gameState.isReset = false;
        gameState.resetMessage = null;
        gameState.elapsedSeconds = 0;
        gameState.currentDay = 1;
        gameState.isConcluded = false;

        syncDerivedStateFlags(gameState);
        saveLiveGameState(true);
        recordAuditEvent('EVENT_CONFIG_LOCKED', {
          triggered_by: 'HOST',
          title: gameState.title,
          teamsCount: Object.keys(teams).length,
          stocksCount: enabledTickers.length
        });

        broadcastAll({
          type: 'EVENT_CONFIG_LOCKED',
          message: 'Event setup is complete. Team logins are now open.',
          gameState
        });
        broadcastPublicNotice({
          type: 'EVENT_CONFIG_LOCKED',
          eventId: gameState.eventId,
          stateVersion: gameState.stateVersion,
          configLocked: true,
          status: gameState.status,
          title: gameState.title,
          message: 'Event setup is complete. Team logins are now open.'
        });

        const activeTeamCount = Object.keys(teams).length;
        const hostState = getSanitizedPublicState('HOST');
        ws.send(JSON.stringify({
          type: 'EVENT_CONFIG_LOCKED_ACK',
          ok: true,
          message: `Event setup confirmed and locked. All ${activeTeamCount} team credentials are now active!`,
          teamsCount: activeTeamCount,
          gameState,
          companies: hostState.companies,
          allCompaniesUniverse: hostState.allCompaniesUniverse,
          scenarioMode: activeScenarioMode
        }));

        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      // 5.0b Bulk Stock Selection Update (Allowed only before lock)
      if (data.action === 'HOST_SET_SELECTED_STOCKS') {
        if (gameState.configLocked) {
          ws.send(JSON.stringify({
            type: 'EVENT_CONFIG_LOCKED',
            reason: 'Configuration is permanently frozen for competition integrity. Stock selection cannot be changed after setup is locked.'
          }));
          return;
        }
        if (Array.isArray(data.selectedTickers)) {
          companies.forEach((c) => {
            c.isEnabled = data.selectedTickers.includes(c.ticker);
          });
          saveUniverseToDisk();
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'Invalid or missing selectedTickers list.'
          }));
        }
        return;
      }

      // 5.0b Host Unlock Event Configuration (Allowed ONLY before competition starts)
      if (data.action === 'HOST_UNLOCK_EVENT_CONFIG' || data.action === 'HOST_UNLOCK_EVENT') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: elig.reason
          }));
          return;
        }
        gameState.configLocked = false;
        gameState.status = 'SETUP';
        syncDerivedStateFlags(gameState);
        saveLiveGameState(true);

        // Invalidate all active TRADER sessions when unlocking configuration for editing
        activeSocketByTeamId.clear();
        for (const [tkn, sess] of sessions.entries()) {
          if (sess.role === 'TRADER') {
            sessions.delete(tkn);
          }
        }
        Object.values(teams).forEach((t) => {
          t.connected = false;
        });
        wss.clients.forEach((client) => {
          if (client.session && client.session.role === 'TRADER') {
            client.session = null;
            try {
              client.send(JSON.stringify({
                type: 'SESSION_EXPIRED',
                reason: 'Host unlocked event configuration for editing.'
              }));
            } catch (e) {}
          }
        });

        recordAuditEvent('EVENT_CONFIG_UNLOCKED', { triggered_by: 'HOST', title: gameState.title });
        broadcastAll({
          type: 'EVENT_CONFIG_UNLOCKED',
          message: 'Event settings are now unlocked for editing. Lock setup again when you finish making changes.',
          gameState
        });
        broadcastPublicNotice({
          type: 'EVENT_CONFIG_UNLOCKED',
          eventId: gameState.eventId,
          stateVersion: gameState.stateVersion,
          configLocked: false,
          status: gameState.status,
          title: gameState.title,
          message: 'Event settings are now unlocked for editing. Lock setup again when you finish making changes.'
        });
        ws.send(JSON.stringify({
          type: 'EVENT_CONFIG_UNLOCKED_ACK',
          ok: true,
          message: 'Event settings unlocked successfully.'
        }));
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      // 5.0c Automatic News Plan Generation from Selected Companies
      if (data.action === 'HOST_GENERATE_AUTO_NEWS_PLAN') {
        if (gameState.configLocked || gameState.status === 'LIVE') {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'Event settings are locked. Cannot regenerate news plan.'
          }));
          return;
        }
        const selected = Array.isArray(data.selectedTickers) ? data.selectedTickers : null;
        const days = parseInt(data.totalDays, 10) || gameState.totalDays || 3;
        const dur = parseInt(data.dayDurationSeconds, 10) || gameState.dayDurationSeconds || 1800;
        newsEvents = generateAutoNewsPlan(selected, days, dur);
        recordAuditEvent('AUTO_NEWS_PLAN_GENERATED', { count: newsEvents.length, totalDays: days });
        ws.send(JSON.stringify({
          type: 'AUTO_NEWS_PLAN_GENERATED_ACK',
          ok: true,
          newsEvents
        }));
        broadcastTick();
        return;
      }

      // 5.1 Market Pause (Supports Soft Freeze 'VISIBLE_FROZEN' and Blind 'BLACKOUT')
      if (data.action === 'HOST_PAUSE' || data.action === 'HOST_SET_PAUSE_MODE') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: elig.reason
          }));
          return;
        }

        const requestedMode = data.pauseMode === 'BLACKOUT' ? 'BLACKOUT' : 'VISIBLE_FROZEN';

        // If already paused (and not in countdown), allow clean mode toggle between VISIBLE_FROZEN and BLACKOUT!
        if (gameState.isPaused && gameState.status === 'PAUSED' && !activeCountdownTimer) {
          if (data.action === 'HOST_SET_PAUSE_MODE' || (data.allowModeSwitch && gameState.pauseMode !== requestedMode) || (gameState.pauseMode !== requestedMode)) {
            gameState.pauseMode = requestedMode;
            recordAuditEvent('PAUSE_MODE_SWITCHED', { triggered_by: 'HOST', pauseMode: requestedMode });
            broadcastAll({ type: 'MARKET_PAUSED', pauseMode: requestedMode });
            broadcastTick();
            broadcastPublicEventStatus();
            return;
          }
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: 'Trading is already paused. Resume trading when you are ready.'
          }));
          return;
        }
        const mode = requestedMode;
          clearActiveCountdownTimers();
        const cancelledCountdownId = gameState.activeCountdown ? gameState.activeCountdown.id : null;
        gameState.activeCountdown = null;
        gameState.isPaused = true;
        gameState.pauseMode = mode;
        gameState.status = 'PAUSED'; // Always canonical PAUSED; pauseMode distinguishes BLACKOUT vs VISIBLE_FROZEN
        gameState.pauseStartedAt = Date.now();
        syncDerivedStateFlags(gameState);
        recordAuditEvent('EMERGENCY_PAUSE', { triggered_by: 'HOST', pauseMode: mode, shift_offset_applied_seconds: gameState.totalShiftOffsetSeconds });
        if (cancelledCountdownId) {
          broadcastAll({ type: 'COUNTDOWN_CANCELLED', countdownId: cancelledCountdownId });
        }
        broadcastAll({ type: 'MARKET_PAUSED', pauseMode: mode });
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      // 5.2 Market Resume with Authoritative Server Countdown
      if (data.action === 'HOST_RESUME_COUNTDOWN' || data.action === 'HOST_START_DAY1_NOW' || data.action === 'RESUME_MARKET') {
        const reqSec = data.seconds || data.durationSeconds || data.countdownSeconds || 3;
        const res = startResumeCountdown('HOST', reqSec);
        if (!res.ok) {
          ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: res.reason }));
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', reason: res.reason }));
        }
        return;
      }

      // 5.2b Schedule Event for future date/time
      if (data.action === 'HOST_SCHEDULE_EVENT') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: elig.reason }));
          return;
        }

        const rawDelaySec = data.delaySeconds ?? data.seconds ?? data.durationSeconds ?? data.countdownSeconds
          ?? (Number.isFinite(Number(data.delayMinutes ?? data.minutes)) ? Number(data.delayMinutes ?? data.minutes) * 60 : NaN);
        let scheduledTargetMs = NaN;
        let scheduledDurationSec = null;
        if (Number.isFinite(Number(rawDelaySec)) && Number(rawDelaySec) > 0) {
          scheduledDurationSec = Math.min(86400, Math.round(Number(rawDelaySec)));
          scheduledTargetMs = Date.now() + scheduledDurationSec * 1000;
        } else if (data.scheduledStartTime) {
          scheduledTargetMs = Date.parse(data.scheduledStartTime);
          if (Number.isFinite(scheduledTargetMs)) {
            scheduledDurationSec = Math.max(1, Math.round((scheduledTargetMs - Date.now()) / 1000));
          }
        }

        if (!Number.isFinite(scheduledTargetMs) || scheduledTargetMs <= Date.now() + 1000) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: 'Invalid scheduled start time or delay. Please choose a future duration.' }));
          return;
        }

        clearActiveCountdownTimers();
        gameState.startMode = 'SCHEDULED';
        gameState.scheduledStartTime = new Date(scheduledTargetMs).toISOString();
        gameState.scheduledDurationSeconds = scheduledDurationSec;
        gameState.pausePolicy = data.pausePolicy === 'ELAPSED_TIME' ? 'ELAPSED_TIME' : 'TRADING_TIME';
        gameState.status = 'SCHEDULED';
        gameState.configLocked = true;
        gameState.isPaused = true;
        gameState.isConcluded = false;
        gameState.podiumDismissed = false;
        gameState.winnerData = null;
        gameState.elapsedSeconds = 0;
        if (data.durationSec || data.dayDurationSeconds) {
          gameState.dayDurationSeconds = Math.max(60, Math.min(14400, parseInt(data.durationSec || data.dayDurationSeconds, 10) || 1800));
        }
        if (data.eventTitle) gameState.title = data.eventTitle;
        if (data.institution) {
          gameState.institution = data.institution;
          if (data.subtitle) {
            gameState.subtitle = data.subtitle;
          } else {
            gameState.subtitle = `${gameState.institution} • Trading Championship`;
          }
        }
        syncDerivedStateFlags(gameState);
        saveLiveGameState(true);
        recordAuditEvent('EVENT_SCHEDULED', { scheduledStartTime: gameState.scheduledStartTime, pausePolicy: gameState.pausePolicy, title: gameState.title });
        broadcastAll({ type: 'EVENT_SCHEDULED', scheduledStartTime: gameState.scheduledStartTime, scheduledDurationSeconds: gameState.scheduledDurationSeconds, pausePolicy: gameState.pausePolicy, gameState });
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      // 5.2b2 Cancel Scheduled Countdown
      if (data.action === 'HOST_CANCEL_SCHEDULE') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', reason: elig.reason }));
          return;
        }
        clearActiveCountdownTimers();
        gameState.status = 'STANDBY';
        gameState.scheduledStartTime = null;
        gameState.startMode = 'MANUAL';
        gameState.isPaused = true;
        syncDerivedStateFlags(gameState);
        saveLiveGameState(true);
        recordAuditEvent('EVENT_SCHEDULE_CANCELLED', {});
        broadcastAll({ type: 'EVENT_SCHEDULE_CANCELLED' });
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      // 5.2c Start Event Now (Immediate Launch)
      if (data.action === 'HOST_START_EVENT_NOW' || data.action === 'HOST_START_MARKET') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: elig.reason
          }));
          return;
        }

        clearActiveCountdownTimers();
        gameState.activeCountdown = null;

        const wasPreOpen = ['SETUP', 'STANDBY', 'SCHEDULED'].includes(gameState.status);
        if (wasPreOpen) {
          gameState.elapsedSeconds = 0;
        }
        const pausedMs = gameState.pauseStartedAt ? (Date.now() - gameState.pauseStartedAt) : 0;
        if (pausedMs > 0) {
          const nowMs = Date.now();
          companies.forEach((c) => {
            if (Array.isArray(c.activeTransitions)) {
              c.activeTransitions.forEach((tr) => {
                if (tr && tr.startTimeMs) {
                  tr.startTimeMs = Math.min(nowMs, tr.startTimeMs + pausedMs);
                }
              });
            }
          });
        }

        gameState.startMode = 'IMMEDIATE';
        gameState.status = 'LIVE';
        lastClockTickMs = Date.now();
        gameState.scheduledStartTime = null;
        gameState.scheduledDurationSeconds = null;
        gameState.pauseMode = 'NONE';
        gameState.pauseStartedAt = null;
        if (data.durationSec || data.dayDurationSeconds) {
          gameState.dayDurationSeconds = Math.max(60, Math.min(14400, parseInt(data.durationSec || data.dayDurationSeconds, 10) || 1800));
        }
        if (data.eventTitle) gameState.title = data.eventTitle;
        if (data.institution) {
          gameState.institution = data.institution;
          if (data.subtitle) {
            gameState.subtitle = data.subtitle;
          } else {
            gameState.subtitle = `${gameState.institution} • Trading Championship`;
          }
        }
        syncDerivedStateFlags(gameState);

        recordAuditEvent('EVENT_STARTED_NOW', { triggered_by: 'HOST', title: gameState.title });
        if (wasPreOpen) {
          broadcastAudioCue('bell_open', 'lifecycle', { day: gameState.currentDay });
          broadcastAll({ type: 'BELL_EVENT', bell: 'OPEN', day: gameState.currentDay });
        }
        broadcastAll({ type: 'MARKET_RESUMED' });
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      // 5.2d News Control Center: Publish Now, Cancel, Edit, Duplicate
      if (data.action === 'HOST_PUBLISH_NEWS_NOW') {
        const eligibility = validateActionEligibility(gameState, data.action);
        if (!eligibility.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: eligibility.reason }));
          ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: eligibility.reason }));
          return;
        }
        const ev = newsEvents.find((e) => e.event_id === data.event_id);
        if (ev) {
          if (ev.triggered) {
            ws.send(JSON.stringify({
              type: 'ORDER_REJECTED',
              reason: `"${ev.headline}" has already been published for today. Each news event can only be published once.`
            }));
            return;
          }
          triggerNewsEvent(ev, 'HOST_MANUAL');
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'News event not found.'
          }));
        }
        return;
      }

      if (data.action === 'HOST_CANCEL_NEWS') {
        if (gameState.configLocked) {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: 'Schedule is locked. News items cannot be cancelled during active competition.'
          }));
          return;
        }
        const ev = newsEvents.find((e) => e.event_id === data.event_id);
        if (ev) {
          ev.cancelled = true;
          recordAuditEvent('NEWS_CANCELLED', { event_id: ev.event_id });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'News event not found.'
          }));
        }
        return;
      }

      if (data.action === 'HOST_EDIT_NEWS') {
        if (gameState.configLocked) {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: 'Schedule is locked. News items cannot be edited during active competition.'
          }));
          return;
        }
        const ev = newsEvents.find((e) => e.event_id === data.event_id);
        if (ev) {
          if (data.headline) ev.headline = data.headline.trim();
          if (data.explanation) ev.simple_explanation = data.explanation.trim();
          if (data.trigger_second !== undefined) ev.trigger_second = parseInt(data.trigger_second, 10);
          if (data.impacts) ev.impacts = data.impacts;
          recordAuditEvent('NEWS_EDITED', { event_id: ev.event_id });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'News event not found.'
          }));
        }
        return;
      }

      if (data.action === 'HOST_DUPLICATE_NEWS') {
        if (gameState.configLocked) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'Schedule is locked. New events cannot be added to a locked schedule.'
          }));
          return;
        }
        const ev = newsEvents.find((e) => e.event_id === data.event_id);
        if (ev) {
          const clone = {
            ...ev,
            event_id: `NEWS_COPY_${Date.now().toString().slice(-4)}`,
            headline: `${ev.headline} (Follow-Up)`,
            triggered: false,
            cancelled: false,
            trigger_second: Math.min((gameState.dayDurationSeconds || 1800) - 60, gameState.elapsedSeconds + 60)
          };
          newsEvents.push(clone);
          recordAuditEvent('NEWS_DUPLICATED', { original: ev.event_id, clone: clone.event_id });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'News event not found.'
          }));
        }
        return;
      }

      // 5.2d2 Recalculate News Schedule when duration changes before lock
      if (data.action === 'HOST_RECALCULATE_SCHEDULE') {
        if (gameState.configLocked) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: 'Configuration is permanently locked. Schedule cannot be modified.'
          }));
          return;
        }
        const newDur = parseInt(data.dayDurationSeconds, 10) || gameState.dayDurationSeconds || 1800;
        recalculateNewsScheduleForDuration(newDur);
        gameState.dayDurationSeconds = newDur;
        const feasibility = validateScheduleFeasibility(newsEvents, newDur);
        ws.send(JSON.stringify({
          type: 'SCHEDULE_RECALCULATED_ACK',
          ok: true,
          dayDurationSeconds: newDur,
          feasibility,
          allScheduledNews: newsEvents
        }));
        broadcastTick();
        return;
      }

      // 5.2e Host Audio Controls (Remote Event Hall Audio Console)
      if (data.action === 'HOST_UPDATE_AUDIO_SETTINGS') {
        if (!gameState.audioSettings) {
          gameState.audioSettings = { masterEnabled: true, masterVolume: 85, categories: { lifecycle: true, news: true, alerts: true, presentation: true }, muted: false };
        }
        if (data.masterVolume !== undefined) {
          let vol = Number(data.masterVolume);
          if (vol > 0 && vol <= 1.0) vol = Math.round(vol * 100);
          vol = Math.round(vol);
          if (isNaN(vol)) vol = 85;
          gameState.audioSettings.masterVolume = Math.max(0, Math.min(100, vol));
        }
        if (data.masterEnabled !== undefined) gameState.audioSettings.masterEnabled = !!data.masterEnabled;
        if (data.muted !== undefined) gameState.audioSettings.muted = !!data.muted;
        if (data.categories) gameState.audioSettings.categories = { ...gameState.audioSettings.categories, ...data.categories };

        recordAuditEvent('AUDIO_SETTINGS_UPDATED', { audioSettings: gameState.audioSettings });
        broadcastAll({ type: 'AUDIO_SETTINGS_UPDATED', audioSettings: gameState.audioSettings });
        broadcastTick();
        return;
      }

      if (data.action === 'HOST_TEST_SOUND_CUE' || data.action === 'HOST_TRIGGER_AUDIO_CUE') {
        const cueName = data.cue || data.cueName || 'countdown_tick';
        const category = data.category || (data.action === 'HOST_TRIGGER_AUDIO_CUE' ? 'presentation' : 'lifecycle');
        broadcastAudioCue(cueName, category, { isTest: data.action === 'HOST_TEST_SOUND_CUE' });
        return;
      }

      // 5.2f Host Winner Presentation Stage Controls (Embedded Directly in Projector)
      if (data.action === 'HOST_START_WINNER_PRESENTATION') {
        if (!gameState.isConcluded && (gameState.status !== 'DAY_COMPLETED' || gameState.currentDay < gameState.totalDays)) {
          const msg = gameState.totalDays === 1
            ? 'Please conclude Day 1 before starting the winner presentation.'
            : `Please conclude all ${gameState.totalDays} days before starting the winner presentation.`;
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: msg
          }));
          return;
        }
        const snapshot = generateOfficialResultsSnapshot();
        gameState.isPaused = true;
        gameState.isConcluded = true;
        gameState.status = 'WINNER_ANNOUNCEMENT';
        syncDerivedStateFlags(gameState);
        if (!gameState.projectorState) gameState.projectorState = {};
        gameState.projectorState.isWinnerActive = true;
        gameState.projectorState.winnerScene = 'SCENE_INTRO';
        gameState.presentationState = {
          active: true,
          scene: 'SCENE_INTRO',
          currentTeamIndex: 0,
          revealedRanks: [],
          updatedAt: new Date().toISOString()
        };

        recordAuditEvent('WINNER_PRESENTATION_STARTED', { snapshotId: snapshot.snapshotId });
        broadcastAudioCue('championship_fanfare', 'presentation', { scene: 'SCENE_INTRO' });
        broadcastAll({
          type: 'PRESENTATION_SCENE_UPDATE',
          scene: 'SCENE_INTRO',
          presentationState: gameState.presentationState,
          snapshot
        });
        broadcastAll({
          type: 'PROJECTOR_STATE_UPDATE',
          projectorState: gameState.projectorState
        });
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      if (data.action === 'HOST_EXIT_WINNER_PRESENTATION') {
        if (!gameState.projectorState) gameState.projectorState = {};
        gameState.projectorState.isWinnerActive = false;
        if (gameState.presentationState) gameState.presentationState.active = false;
        if (gameState.status === 'WINNER_ANNOUNCEMENT') {
          gameState.status = 'CHAMPIONSHIP_CONCLUDED';
          syncDerivedStateFlags(gameState);
        }
        recordAuditEvent('WINNER_PRESENTATION_EXITED', {});
        broadcastAll({
          type: 'PROJECTOR_STATE_UPDATE',
          projectorState: gameState.projectorState
        });
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      if (data.action === 'HOST_SET_PRESENTATION_SCENE') {
        const rawScene = data.scene || 'INTRO';
        const sceneKey = rawScene.replace(/^SCENE_/, '');
        const normalizedScene = 'SCENE_' + sceneKey;
        if (!gameState.presentationState) {
          gameState.presentationState = { active: true, scene: normalizedScene, currentScene: normalizedScene, currentTeamIndex: 0, revealedRanks: [] };
        }
        gameState.presentationState.scene = normalizedScene;
        gameState.presentationState.currentScene = normalizedScene;
        gameState.presentationState.rawScene = sceneKey;
        gameState.presentationState.updatedAt = new Date().toISOString();
        if (!gameState.projectorState) gameState.projectorState = {};
        gameState.projectorState.winnerScene = normalizedScene;

        if (sceneKey === 'BRONZE') {
          broadcastAudioCue('presentation_bronze', 'presentation', { rank: 3 });
        } else if (sceneKey === 'SILVER') {
          broadcastAudioCue('presentation_silver', 'presentation', { rank: 2 });
        } else if (sceneKey === 'CHAMPION') {
          broadcastAudioCue('winner_trumpet', 'presentation', { rank: 1 });
        } else if (sceneKey === 'PODIUM') {
          broadcastAudioCue('championship_fanfare', 'presentation');
        }

        recordAuditEvent('PRESENTATION_SCENE_CHANGED', { scene: normalizedScene });
        broadcastAll({
          type: 'PROJECTOR_STATE_UPDATE',
          projectorState: gameState.projectorState
        });
        broadcastAll({
          type: 'PRESENTATION_SCENE_UPDATE',
          scene: rawScene,
          normalizedScene,
          presentationState: gameState.presentationState,
          snapshot: gameState.finalResultsSnapshot || generateOfficialResultsSnapshot()
        });
        broadcastTick();
        return;
      }

      // 5.2g Host Intelligent Projector Cycle Mode & Board Pagination Controls
      if (data.action === 'HOST_UPDATE_PROJECTOR_MODE') {
        if (!gameState.projectorState) {
          gameState.projectorState = { mode: 'AUTO_CYCLE', currentScene: 'SCENE_MARKET_BOARD', sceneDurationSeconds: 12, isWinnerActive: false, boardPage: 1, isBoardPaused: false };
        }
        if (data.mode) gameState.projectorState.mode = data.mode;
        if (data.scene) gameState.projectorState.currentScene = data.scene;
        if (data.sceneDurationSeconds) gameState.projectorState.sceneDurationSeconds = Math.max(3, parseInt(data.sceneDurationSeconds, 10));
        if (data.boardPage) gameState.projectorState.boardPage = Math.max(1, parseInt(data.boardPage, 10));
        if (data.isBoardPaused !== undefined) gameState.projectorState.isBoardPaused = !!data.isBoardPaused;
        gameState.projectorState.updatedAt = new Date().toISOString();

        recordAuditEvent('PROJECTOR_MODE_CHANGED', { projectorState: gameState.projectorState });
        broadcastAll({ type: 'PROJECTOR_STATE_UPDATE', projectorState: gameState.projectorState });
        broadcastTick();
        return;
      }

      if (data.action === 'HOST_SET_PROJECTOR_BOARD_PAGE') {
        if (!gameState.projectorState) {
          gameState.projectorState = { mode: 'AUTO_CYCLE', currentScene: 'SCENE_MARKET_BOARD', sceneDurationSeconds: 12, isWinnerActive: false, boardPage: 1, isBoardPaused: false };
        }
        gameState.projectorState.boardPage = Math.max(1, parseInt(data.page, 10) || 1);
        gameState.projectorState.updatedAt = new Date().toISOString();
        broadcastAll({ type: 'PROJECTOR_STATE_UPDATE', projectorState: gameState.projectorState });
        return;
      }

      if (data.action === 'HOST_TOGGLE_PROJECTOR_BOARD_PAUSE') {
        if (!gameState.projectorState) {
          gameState.projectorState = { mode: 'AUTO_CYCLE', currentScene: 'SCENE_MARKET_BOARD', sceneDurationSeconds: 12, isWinnerActive: false, boardPage: 1, isBoardPaused: false };
        }
        gameState.projectorState.isBoardPaused = data.isPaused !== undefined ? !!data.isPaused : !gameState.projectorState.isBoardPaused;
        gameState.projectorState.updatedAt = new Date().toISOString();
        broadcastAll({ type: 'PROJECTOR_STATE_UPDATE', projectorState: gameState.projectorState });
        return;
      }

      // 5.2h Host Conclude / Finalize Current Day Results
      if (data.action === 'HOST_FINALIZE_DAY' || data.action === 'HOST_CONCLUDE_DAY') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: elig.reason
          }));
          return;
        }
        concludeCurrentDay(false);
        return;
      }

      // 5.2i Start Next Day (Requires Current Day to be Completed)
      if (data.action === 'HOST_NEXT_DAY' || data.action === 'HOST_START_NEXT_DAY') {
        // Validate that current day has been properly concluded
        if (gameState.status !== 'DAY_COMPLETED') {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: 'Cannot advance to next day. Current day must be concluded first.'
          }));
          return;
        }

        if (gameState.currentDay < gameState.totalDays) {
          const oldDay = gameState.currentDay;
          gameState.currentDay++;
          gameState.elapsedSeconds = 0;
          gameState.isPaused = true;
          gameState.status = 'STANDBY';
          gameState.pauseMode = 'NONE';
          gameState.pauseStartedAt = null;
          gameState.activeCountdown = null;
          syncDerivedStateFlags(gameState);

          // Clear fired news events for new day
          firedNewsEventsPerDay.clear();

          // Reset news events triggered status for new day
          newsEvents.forEach((ev) => {
            if (ev.day === gameState.currentDay) {
              ev.triggered = false;
              ev.phase = 'SCHEDULED';
              ev.impactsApplied = false;
            }
          });

          companies.forEach((stock) => {
            if (!stock.historyByDay) stock.historyByDay = {};
            // Archive completed day's intraday curve and 5s candles before starting the new day
            stock.historyByDay[`day_${oldDay}`] = {
              day: oldDay,
              openPrice: stock.dayOpenPrice,
              closePrice: stock.currentPrice,
              highPrice: stock.dayHigh,
              lowPrice: stock.dayLow,
              history: (stock.history || []).slice(-360),
              candles: (stock.candles || []).slice(-720)
            };

            stock.previousClosePrice = stock.currentPrice;
            stock.dayOpenPrice = stock.currentPrice;
            stock.dayHigh = stock.currentPrice;
            stock.dayLow = stock.currentPrice;
            stock.isHalted = false;
            stock.haltDirection = null;
            stock.activeTransitions = [];
            stock.circuitHaltStartedAt = null;
            stock.circuitMinLockUntilEpoch = 0;
            stock.circuitCooldownUntilEpoch = 0;
            stock.counterVolumeAccumulated = 0;
            stock.counterVolumeRequired = 0;
            stock.breakProgressPct = 0;
            stock.circuitState = 'NORMAL';
            stock.velocityPct30s = 0;
            stock.history = [{ time: 0, day: gameState.currentDay, price: stock.currentPrice }];
            stock.candles = [{
              time: 0,
              day: gameState.currentDay,
              open: stock.currentPrice,
              high: stock.currentPrice,
              low: stock.currentPrice,
              close: stock.currentPrice,
              volume: 0,
              buyVolume: 0,
              sellVolume: 0,
              tradeCount: 0,
              isHalted: false
            }];

            if (!Array.isArray(stock.multiDayHistory)) stock.multiDayHistory = [];
            const cumStart = (gameState.currentDay - 1) * (gameState.dayDurationSeconds || 1800);
            stock.multiDayHistory.push({
              time: 0,
              cumulativeTime: cumStart,
              day: gameState.currentDay,
              price: stock.currentPrice,
              isDayBoundary: true
            });
          });

          initializeStockStochastics(companies, simulationRng);
          syncDerivedStateFlags(gameState);

          // Establish authoritative baseline opening portfolio value for the new day
          Object.values(teams).forEach((t) => {
            let holdingsVal = 0;
            companies.forEach((c) => {
              holdingsVal += (t.holdings[c.ticker] || 0) * c.currentPrice;
            });
            t.dayOpeningPortfolioValue = +(t.cash + holdingsVal).toFixed(2);
          });

          recordAuditEvent('ADVANCE_DAY', { old_day: oldDay, new_day: gameState.currentDay, total_days: gameState.totalDays });
          broadcastAll({
            type: 'DAY_TRANSITION',
            oldDay,
            newDay: gameState.currentDay,
            currentDay: gameState.currentDay,
            totalDays: gameState.totalDays
          });
          broadcastAll({
            type: 'DAY_ADVANCED',
            oldDay,
            newDay: gameState.currentDay,
            currentDay: gameState.currentDay,
            totalDays: gameState.totalDays
          });
          broadcastTick();
          broadcastPublicEventStatus();
        } else {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: `Cannot advance: Day ${gameState.currentDay} is the final planned day. Use 'Finish Championship' or 'Add Next Day'.`
          }));
        }
        return;
      }

      // 5.2j Add Extra Day to Championship
      if (data.action === 'HOST_ADD_DAY') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: elig.reason
          }));
          return;
        }
        if (gameState.totalDays >= 10) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: 'Cannot add a day: Maximum tournament limit is 10 days.'
          }));
          return;
        }
        const oldTotal = gameState.totalDays;
        gameState.totalDays++;
        extendNewsPlanForDay(gameState.totalDays);
        syncDerivedStateFlags(gameState);

        recordAuditEvent('DAY_ADDED', { oldTotalDays: oldTotal, newTotalDays: gameState.totalDays });
        broadcastAll({
          type: 'DAY_ADDED',
          totalDays: gameState.totalDays
        });
        broadcastAll({
          type: 'EVENT_DAYS_UPDATED',
          totalDays: gameState.totalDays
        });
        broadcastTick();
        return;
      }

      // 5.2k Finish Event (Enter Final Results Review)
      if (data.action === 'HOST_FINISH_EVENT') {
        if (!gameState.isConcluded && (gameState.status !== 'DAY_COMPLETED' || gameState.currentDay < gameState.totalDays)) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: `Finishing the event requires final Day ${gameState.totalDays} to be completed. Current: Day ${gameState.currentDay}/${gameState.totalDays}, Status: ${gameState.status}`
          }));
          return;
        }
        const winnerData = getConcludedLeaderboard();
        const snapshot = generateOfficialResultsSnapshot();
        gameState.isPaused = true;
        gameState.isConcluded = true;
        gameState.podiumDismissed = false;
        gameState.status = 'CHAMPIONSHIP_CONCLUDED';
        gameState.winnerData = winnerData;
        gameState.finalResultsSnapshot = snapshot;
        syncDerivedStateFlags(gameState);

        recordAuditEvent('CHAMPIONSHIP_FINISHED', { totalDays: gameState.totalDays, winners: winnerData });
        broadcastAll({
          type: 'CHAMPIONSHIP_CONCLUDED',
          winnerData,
          snapshot,
          title: gameState.title
        });
        broadcastTick();
        return;
      }

      // 5.2l Emergency Stop (Full Event Emergency Freeze)
      if (data.action === 'HOST_EMERGENCY_STOP') {
        const elig = validateActionEligibility(gameState, data.action);
        if (!elig.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: elig.reason
          }));
          return;
        }
        const hadCountdown = !!activeCountdownTimer || !!gameState.activeCountdown;
        const cancelledCountdownId = gameState.activeCountdown ? gameState.activeCountdown.id : null;
          clearActiveCountdownTimers();
        gameState.activeCountdown = null;
        gameState.status = 'PAUSED';
        gameState.pauseMode = 'EMERGENCY_HALT';
        gameState.pauseStartedAt = Date.now();
        syncDerivedStateFlags(gameState);

        companies.forEach((c) => {
          c.activeTransitions = [];
        });

        recordAuditEvent('EMERGENCY_STOP', { reason: data.reason || 'Host initiated emergency market freeze.' });
        if (hadCountdown) {
          broadcastAll({ type: 'COUNTDOWN_CANCELLED', countdownId: cancelledCountdownId, reason: 'Emergency Stop' });
        }
        broadcastAudioCue('circuit_alarm', 'alerts', { type: 'EMERGENCY_STOP' });
        broadcastAll({
          type: 'EMERGENCY_STOP',
          reason: data.reason || 'Host initiated emergency market freeze across all trading terminals.'
        });
        broadcastAll({
          type: 'EMERGENCY_STOP_TRIGGERED',
          reason: data.reason || 'Host initiated emergency market freeze across all trading terminals.'
        });
        broadcastTick();
        return;
      }

      // 5.4 Trigger Existing Scheduled News
      if (data.action === 'HOST_TRIGGER_NEWS') {
        const eligibility = validateActionEligibility(gameState, data.action);
        if (!eligibility.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', reason: eligibility.reason }));
          ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: eligibility.reason }));
          return;
        }
        const ev = newsEvents.find((e) => e.event_id === data.event_id);
        if (!ev) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', reason: 'News event not found' }));
          return;
        }
        if (ev.triggered) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', reason: `This news item ("${ev.headline}") has already been published.` }));
          return;
        }
        const ok = triggerNewsEvent(ev, 'HOST_MANUAL');
        if (!ok) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', reason: `This news item ("${ev.headline}") has already been published.` }));
          return;
        }
        broadcastTick();
        return;
      }

      // 5.5 Create Custom Breaking News
      if (data.action === 'HOST_CREATE_CUSTOM_NEWS') {
        const eligibility = validateActionEligibility(gameState, data.action);
        if (!eligibility.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: eligibility.reason }));
          ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: eligibility.reason }));
          return;
        }
        const headline = (data.headline || '').trim();
        const explanation = (data.explanation || '').trim();
        const type = (data.type || 'SPECIAL SHOCK').toUpperCase().trim();
        const ticker = (data.ticker || '').trim().toUpperCase();
        const durationSec = data.durationSec !== undefined ? parseInt(data.durationSec, 10) : 45;
        const deltaPct = parseFloat(data.deltaPct);

        let impacts = data.impacts || null;
        if (!impacts && ticker && !isNaN(deltaPct)) {
          impacts = {};
          if (ticker === 'ALL' || ticker === 'GLOBAL') {
            impacts.GLOBAL_WEIGHTED = { base_pct: deltaPct, duration_sec: durationSec };
          } else {
            impacts[ticker] = { delta_pct: deltaPct, duration_sec: durationSec };
          }
        }

        if (headline && impacts && Object.keys(impacts).length > 0) {
          const invalidTargets = Object.keys(impacts).filter((k) => {
            if (k === 'GLOBAL_WEIGHTED' || k.startsWith('SECTOR_')) return false;
            const found = companies.find((c) => c.ticker === k);
            return !found || found.isEnabled === false;
          });
          if (invalidTargets.length > 0) {
            ws.send(JSON.stringify({
              type: 'ACTION_REJECTED',
              action: data.action,
              reason: `Invalid or disabled target stock(s): ${invalidTargets.join(', ')}.`
            }));
            return;
          }

          const customId = `CUSTOM_${Date.now().toString().slice(-4)}`;
          const customEventObj = {
            event_id: customId,
            day: gameState.currentDay,
            trigger_second: gameState.elapsedSeconds,
            type,
            headline,
            simple_explanation: explanation || `Market impact: ${Object.keys(impacts).join(', ')}`,
            impacts
          };

          newsEvents.unshift(customEventObj);
          triggerNewsEvent(customEventObj, 'HOST_CUSTOM');
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'Headline and at least one valid impact target are required.'
          }));
        }
        return;
      }

      // 5.6 Unhalt Stock / Release Circuit Breaker
      if (data.action === 'HOST_UNHALT_STOCK' || data.action === 'HOST_RELEASE_CIRCUIT_BREAKER') {
        const eligibility = validateActionEligibility(gameState, data.action);
        if (!eligibility.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: eligibility.reason }));
          ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: eligibility.reason }));
          return;
        }
        const stock = companies.find((c) => c.ticker === data.ticker);
        if (stock) {
          releaseCircuitBreaker(stock);
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: `Stock '${data.ticker || ''}' not found.`
          }));
        }
        return;
      }

      // 5.6b Direct Circuit Breaker Trigger / Halt Simulation
      if (data.action === 'HOST_TRIGGER_CIRCUIT_BREAKER' || data.action === 'HOST_HALT_STOCK') {
        const eligibility = validateActionEligibility(gameState, data.action);
        if (!eligibility.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: eligibility.reason }));
          ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: eligibility.reason }));
          return;
        }
        const stock = companies.find((c) => c.ticker === data.ticker);
        const direction = (data.direction || 'UPPER').toUpperCase();
        if (stock) {
          triggerCircuitBreaker(stock, direction);
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: `Stock '${data.ticker || ''}' not found.`
          }));
        }
        return;
      }

      // 5.7 Switch Scenario / Reset Universe
      if (data.action === 'HOST_SWITCH_SCENARIO') {
        if ((gameState.configLocked || gameState.status === 'LIVE') && !data.force && activeScenarioMode !== 'test' && process.env.NODE_ENV !== 'test') {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'Cannot switch scenario while championship configuration is locked or market is LIVE.'
          }));
          return;
        }
        const targetMode = data.mode === 'test' ? 'test' : 'live';
        loadScenario(targetMode, data.resetToBaseline || false);
        broadcastTick();
        return;
      }

      // ==========================================
      // ADVANCED SHARE UNIVERSE MANAGEMENT ACTIONS
      // ==========================================
      // 5.8 Add Brand New Share
      if (data.action === 'HOST_ADD_SHARE') {
        const ticker = (data.ticker || '').toUpperCase().trim();
        if (!/^[A-Z0-9&._-]{1,15}$/.test(ticker)) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: 'Invalid ticker format. Use 1-15 alphanumeric characters (A-Z, 0-9, &, ., _, -).' }));
          return;
        }
        const name = (data.name || ticker).trim();
        const sector = (data.sector || 'General').trim();
        const base_price = parseFloat(data.base_price);
        const beta = parseFloat(data.beta) || 1.0;
        const volatility_factor = parseFloat(data.volatility_factor) || 0.004;
        const summary = (data.summary || '').trim();

        if (ticker && !isNaN(base_price) && base_price > 0) {
          const existing = companies.find((c) => c.ticker === ticker);
          if (existing) {
            ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: `A stock with ticker ${ticker} already exists.` }));
            return;
          }

          const newStock = {
            ticker,
            name,
            sector,
            base_price,
            currentPrice: base_price,
            dayOpenPrice: base_price,
            previousClosePrice: base_price,
            dayHigh: base_price,
            dayLow: base_price,
            lot_presets: [1, 5, 10, 50, 100],
            beta,
            volatility_factor,
            min_price: 1,
            max_price: base_price * 10,
            isEnabled: true,
            isHalted: false,
            haltDirection: null,
            activeTransitions: [],
            week52High: +(base_price * 1.25).toFixed(2),
            week52Low: +(base_price * 0.75).toFixed(2),
            isNew52WHigh: false,
            isNew52WLow: false,
            trendPhase: simulationRng() * Math.PI * 2,
            trendFreq: 0.010 + simulationRng() * 0.025,
            sentimentBias: 0,
            ...createInitialStockHistory(base_price, gameState.currentDay || 1),
            fundamentals: {
              summary,
              high_52w: +(base_price * 1.25).toFixed(2),
              low_52w: +(base_price * 0.75).toFixed(2)
            }
          };

          companies.push(newStock);

          // Update existing team holding registries
          Object.values(teams).forEach((t) => {
            t.holdings[ticker] = 0;
            t.avgBuyPrice[ticker] = 0;
          });

          saveUniverseToDisk();
          recordAuditEvent('SHARE_ADDED', { ticker, name, sector, base_price });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'Valid stock ticker and positive base price are required.'
          }));
        }
        return;
      }

      // 5.9 Edit Existing Share
      if (data.action === 'HOST_EDIT_SHARE') {
        const stock = companies.find((c) => c.ticker === data.ticker);
        if (stock) {
          if (data.name) stock.name = data.name.trim();
          if (data.sector) stock.sector = data.sector.trim();
          if (data.beta !== undefined && !isNaN(data.beta)) {
            const b = parseFloat(data.beta);
            if (b >= 0.1 && b <= 3.0) stock.beta = b;
          }
          if (data.volatility_factor !== undefined && !isNaN(data.volatility_factor)) {
            const v = parseFloat(data.volatility_factor);
            if (v >= 0.0005 && v <= 0.05) stock.volatility_factor = v;
          }
          if (data.summary && stock.fundamentals) stock.fundamentals.summary = data.summary.trim();
          if (data.base_price !== undefined && !isNaN(data.base_price) && parseFloat(data.base_price) > 0) {
            stock.base_price = parseFloat(data.base_price);
            if (gameState.elapsedSeconds === 0 && gameState.currentDay === 1) {
              stock.currentPrice = stock.base_price;
              stock.dayOpenPrice = stock.base_price;
              stock.previousClosePrice = stock.base_price;
              stock.dayHigh = stock.base_price;
              stock.dayLow = stock.base_price;
              Object.assign(stock, createInitialStockHistory(stock.base_price, 1));
            }
          }

          saveUniverseToDisk();
          recordAuditEvent('SHARE_EDITED', { ticker: stock.ticker, updates: data });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: `Stock '${data.ticker || ''}' not found.`
          }));
        }
        return;
      }

      // 5.10 Toggle Share Active / Disabled Status
      if (data.action === 'HOST_TOGGLE_SHARE') {
        const stock = companies.find((c) => c.ticker === data.ticker);
        if (stock) {
          stock.isEnabled = !stock.isEnabled;
          saveUniverseToDisk();
          recordAuditEvent('SHARE_TOGGLED', { ticker: stock.ticker, isEnabled: stock.isEnabled });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: `Stock '${data.ticker || ''}' not found.`
          }));
        }
        return;
      }

      // 5.11 Duplicate Existing Share Template
      if (data.action === 'HOST_DUPLICATE_SHARE') {
        const source = companies.find((c) => c.ticker === data.ticker);
        if (source) {
          let copyNum = 2;
          let newTicker = `${source.ticker}_${copyNum}`;
          while (companies.some((c) => c.ticker === newTicker)) {
            copyNum++;
            newTicker = `${source.ticker}_${copyNum}`;
          }

          const dupStock = {
            ...source,
            ticker: newTicker,
            name: `${source.name} (Series ${copyNum})`,
            activeTransitions: [],
            trendPhase: simulationRng() * Math.PI * 2,
            trendFreq: 0.010 + simulationRng() * 0.025,
            sentimentBias: 0,
            ...createInitialStockHistory(source.currentPrice, gameState.currentDay || 1)
          };

          companies.push(dupStock);
          Object.values(teams).forEach((t) => {
            t.holdings[newTicker] = 0;
            t.avgBuyPrice[newTicker] = 0;
          });

          saveUniverseToDisk();
          recordAuditEvent('SHARE_DUPLICATED', { source: source.ticker, newTicker });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: `Source stock '${data.ticker || ''}' not found.`
          }));
        }
        return;
      }

      // 5.12 Delete Share from Universe
      if (data.action === 'HOST_DELETE_SHARE') {
        const idx = companies.findIndex((c) => c.ticker === data.ticker);
        if (idx !== -1) {
          if (companies.length <= 2) {
            ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: 'At least 2 shares are required in the universe.' }));
            return;
          }
          const removed = companies.splice(idx, 1)[0];
          Object.values(teams).forEach((t) => {
            delete t.holdings[removed.ticker];
            delete t.avgBuyPrice[removed.ticker];
          });

          saveUniverseToDisk();
          recordAuditEvent('SHARE_DELETED', { ticker: removed.ticker });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: `Stock '${data.ticker || ''}' not found.`
          }));
        }
        return;
      }

      // 5.13 Sector-Wide Halt / Unhalt
      if (data.action === 'HOST_SECTOR_HALT') {
        const eligibility = validateActionEligibility(gameState, data.action);
        if (!eligibility.allowed) {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', reason: eligibility.reason }));
          ws.send(JSON.stringify({ type: 'ORDER_REJECTED', reason: eligibility.reason }));
          return;
        }
        const targetSector = data.sector;
        const haltAction = data.isHalted !== false;

        companies.forEach((c) => {
          if (c.sector === targetSector && c.isEnabled) {
            c.isHalted = haltAction;
            c.haltDirection = haltAction ? 'MANUAL' : null;
            // CRITICAL: Do NOT reset dayOpenPrice when unhalting sector
          }
        });

        recordAuditEvent('SECTOR_HALT_CHANGED', { sector: targetSector, isHalted: haltAction });
        broadcastTick();
        return;
      }

      // 5.14 Randomize Eligible Starting Prices (±5% or ±10%)
      if (data.action === 'HOST_RANDOMIZE_PRICES') {
        if (gameState.configLocked || gameState.status === 'LIVE' || gameState.elapsedSeconds > 0) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: 'Cannot randomize stock prices while event setup is locked or trading is active.'
          }));
          return;
        }
        const variance = Math.max(1, Math.min(25, parseFloat(data.variancePct) || 5));
        companies.forEach((stock) => {
          if (!stock.isEnabled) return;
          const factor = 1 + (Math.random() * 2 - 1) * (variance / 100);
          stock.base_price = +(stock.base_price * factor).toFixed(2);
          stock.currentPrice = stock.base_price;
          // ONLY reset dayOpenPrice if we're in SETUP mode, not during live trading
          if (gameState.status === 'SETUP' || gameState.elapsedSeconds === 0) {
            stock.dayOpenPrice = stock.base_price;
          }
          stock.dayHigh = stock.base_price;
          stock.dayLow = stock.base_price;
          Object.assign(stock, createInitialStockHistory(stock.base_price, gameState.currentDay || 1));
        });

        saveUniverseToDisk();
        recordAuditEvent('PRICES_RANDOMIZED', { variancePct: variance });
        broadcastTick();
        return;
      }

      // 5.15 Apply Predefined Market Universe Template
      if (data.action === 'HOST_APPLY_MARKET_TEMPLATE') {
        if (gameState.configLocked || gameState.status === 'LIVE' || gameState.elapsedSeconds > 0) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: 'Cannot apply market universe templates while event setup is locked or trading is active.'
          }));
          return;
        }
        const template = data.templateId; // 'all', 'all_active', 'balanced', 'tech_auto', 'tech_auto_focus', 'high_vol', 'high_volatility', 'defensive', 'banking_defensive'

        if (template === 'all' || template === 'all_active') {
          companies.forEach((c) => (c.isEnabled = true));
        } else if (template === 'balanced') {
          const balancedTickers = new Set(['RELIANCE', 'TATAMOTORS', 'TCS', 'INFY', 'HDFCBANK', 'ICICIBANK', 'LT', 'ITC']);
          let matched = 0;
          companies.forEach((c) => {
            c.isEnabled = balancedTickers.has(c.ticker);
            if (c.isEnabled) matched++;
          });
          if (matched < 4) {
            companies.forEach((c, idx) => {
              if (idx < 8) c.isEnabled = true;
            });
          }
        } else if (template === 'tech_auto' || template === 'tech_auto_focus') {
          companies.forEach((c) => {
            c.isEnabled = (c.sector || '').includes('Tech') || (c.sector || '').includes('Auto');
          });
        } else if (template === 'high_vol' || template === 'high_volatility') {
          companies.forEach((c) => {
            c.isEnabled = true;
            c.volatility_factor = 0.008;
            c.beta = 1.6;
          });
        } else if (template === 'defensive' || template === 'banking_defensive') {
          companies.forEach((c) => {
            c.isEnabled = (c.sector || '').includes('Bank') || (c.sector || '').includes('Pharma');
            c.volatility_factor = 0.003;
          });
        }

        saveUniverseToDisk();
        recordAuditEvent('TEMPLATE_APPLIED', { templateId: template });
        broadcastTick();
        return;
      }

      // 5.16 Reset Universe to Clean Factory Baseline
      if (data.action === 'HOST_RESET_UNIVERSE_BASELINE') {
        if (gameState.configLocked || gameState.status === 'LIVE' || gameState.elapsedSeconds > 0) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: 'Cannot reset universe baseline while event setup is locked or trading is active.'
          }));
          return;
        }
        if (activeScenarioMode !== 'test' && process.env.NODE_ENV !== 'test' && fs.existsSync(ACTIVE_UNIVERSE_FILE)) {
          fs.unlinkSync(ACTIVE_UNIVERSE_FILE);
        }
        loadScenario('live', true);
        broadcastTick();
        return;
      }

      // 5.17 Update Event Title & Global Tournament Settings
      if (data.action === 'HOST_UPDATE_EVENT_CONFIG') {
        if (data.title && typeof data.title === 'string') gameState.title = data.title.trim();
        if (data.dayDurationSeconds && !isNaN(data.dayDurationSeconds)) {
          const newDur = Math.min(14400, parseInt(data.dayDurationSeconds, 10));
          const oldDur = gameState.dayDurationSeconds || 1800;
          if (newDur >= 60 && newDur !== oldDur) {
            if (!gameState.configLocked) {
              recalculateNewsScheduleForDuration(newDur);
              gameState.dayDurationSeconds = newDur;
            } else {
              gameState.dayDurationSeconds = newDur;
              const readingSec = getReadingWindowForDuration(newDur);
              const minWindow = (gameState.elapsedSeconds || 0) + 15;
              const maxWindow = Math.max(minWindow, newDur - readingSec - 10);
              newsEvents.forEach((ev) => {
                if (!ev.triggered && (ev.day || 1) >= gameState.currentDay) {
                  const lowBound = (ev.day || 1) === gameState.currentDay ? minWindow : 15;
                  const highBound = Math.max(lowBound, maxWindow);
                  const ratio = oldDur > 0 ? (ev.trigger_second || 0) / oldDur : 0.5;
                  const scaled = Math.round(newDur * ratio);
                  ev.trigger_second = Math.max(lowBound, Math.min(highBound, scaled));
                  ev.reading_duration_sec = readingSec;
                }
              });
            }
          }
        }
        if (data.totalDays !== undefined && !isNaN(data.totalDays)) {
          gameState.totalDays = Math.max(1, Math.min(10, parseInt(data.totalDays, 10)));
        }
        if (data.circuitBreakerPercent !== undefined && !isNaN(data.circuitBreakerPercent)) {
          gameState.circuitBreakerPercent = Math.max(5, Math.min(50, parseFloat(data.circuitBreakerPercent)));
        }
        if (data.startingCash !== undefined && !isNaN(data.startingCash)) {
          gameState.startingCash = Math.max(1000, parseFloat(data.startingCash));
        }
        if (data.transactionFeeBps !== undefined && !isNaN(data.transactionFeeBps)) {
          gameState.transactionFeeBps = Math.max(0, Math.min(200, parseInt(data.transactionFeeBps, 10)));
        }

        syncDerivedStateFlags(gameState);
        recordAuditEvent('EVENT_CONFIG_UPDATED', { gameState });
        broadcastAll({ type: 'EVENT_CONFIG_CHANGED', title: gameState.title, gameState });
        broadcastTick();
        return;
      }

      // 5.18 Custom Team Roster Setup
      if (data.action === 'HOST_CONFIGURE_TEAMS') {
        if (gameState.configLocked) {
          ws.send(JSON.stringify({
            type: 'EVENT_CONFIG_LOCKED',
            reason: 'Team roster and credentials cannot be modified while tournament setup is locked.'
          }));
          return;
        }

        if (Array.isArray(data.teams) && data.teams.length > 0) {
          Object.keys(USERS).forEach((key) => {
            if (USERS[key].role === 'TRADER') delete USERS[key];
          });

          const newTeams = {};
          data.teams.forEach((t, idx) => {
            const teamNum = idx + 1;
            const teamId = `team_${teamNum}`;
            const username = (t.username || `team${teamNum}`).toLowerCase().trim();
            const password = t.password || `trade${teamNum}00`;
            const name = (t.name || `Team ${teamNum}`).trim();
            const members = (t.members || '').trim();
            const startingCash = (t.startingCash && !isNaN(t.startingCash))
              ? parseFloat(t.startingCash)
              : gameState.startingCash;

            USERS[username] = { username, password, role: 'TRADER', id: teamId, name, members };

            const existing = teams[teamId];
            const holdings = {};
            const avgBuyPrice = {};
            companies.forEach((c) => {
              holdings[c.ticker] = existing && !data.resetBalances ? (existing.holdings[c.ticker] || 0) : 0;
              avgBuyPrice[c.ticker] = existing && !data.resetBalances ? (existing.avgBuyPrice[c.ticker] || 0) : 0;
            });

            newTeams[teamId] = {
              id: teamId,
              username,
              name,
              members,
              cash: existing && !data.resetBalances ? existing.cash : startingCash,
              startingCash,
              dayOpeningPortfolioValue: existing && !data.resetBalances && existing.dayOpeningPortfolioValue !== undefined
                ? existing.dayOpeningPortfolioValue
                : startingCash,
              holdings,
              avgBuyPrice,
              realizedPnl: existing && !data.resetBalances ? (existing.realizedPnl || 0) : 0,
              tradeCount: existing && !data.resetBalances ? existing.tradeCount : 0,
              totalFeesPaid: existing && !data.resetBalances ? (existing.totalFeesPaid || 0) : 0,
              lastTradeTime: existing && !data.resetBalances ? (existing.lastTradeTime || null) : null,
              equityHistory: existing && !data.resetBalances && Array.isArray(existing.equityHistory) ? existing.equityHistory : [],
              connected: existing ? !!existing.connected : false
            };
          });

          teams = newTeams;
          recordAuditEvent('TEAMS_CONFIGURED', { count: data.teams.length });
          broadcastTick();
        } else {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: 'At least one team configuration is required.'
          }));
        }
        return;
      }

      // 5.19 Finalize Championship Explicitly (Separate from Day Completion)
      if (data.action === 'HOST_CONCLUDE_CHAMPIONSHIP' || data.action === 'HOST_FINALIZE_CHAMPIONSHIP') {
        // Require final day to be completed first
        if (gameState.status !== 'DAY_COMPLETED' || gameState.currentDay !== gameState.totalDays) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            reason: `Championship finalization requires the final day (Day ${gameState.totalDays}) to be completed. Current: Day ${gameState.currentDay}/${gameState.totalDays}, Status: ${gameState.status}`
          }));
          return;
        }

        // Generate official final results
        const winnerData = getConcludedLeaderboard();
        const snapshot = generateOfficialResultsSnapshot();
        
        gameState.isPaused = true;
        gameState.isConcluded = true;
        gameState.podiumDismissed = false;
        gameState.status = 'CHAMPIONSHIP_CONCLUDED';
        gameState.winnerData = winnerData;
        gameState.finalResultsSnapshot = snapshot;
        syncDerivedStateFlags(gameState);

        recordAuditEvent('CHAMPIONSHIP_FINALIZED', { winners: winnerData, totalDays: gameState.currentDay });
        
        // Broadcast official final results to all terminals and projector screens
        broadcastAll({
          type: 'CHAMPIONSHIP_CONCLUDED',
          winnerData,
          snapshot,
          title: gameState.title,
          finalDay: gameState.currentDay
        });
        broadcastTick();
        broadcastPublicEventStatus();
        saveLiveGameState(true);
        return;
      }

      // 5.20 Dismiss Podium
      if (data.action === 'HOST_DISMISS_PODIUM') {
        if (!gameState.projectorState) gameState.projectorState = {};
        gameState.projectorState.isWinnerActive = false;
        if (gameState.presentationState) gameState.presentationState.active = false;
        if (gameState.status === 'WINNER_ANNOUNCEMENT') {
          gameState.status = 'CHAMPIONSHIP_CONCLUDED';
        }
        gameState.podiumDismissed = true;
        syncDerivedStateFlags(gameState);
        recordAuditEvent('PODIUM_DISMISSED', {});
        broadcastAll({ type: 'PODIUM_DISMISSED' });
        broadcastAll({ type: 'PROJECTOR_STATE_UPDATE', projectorState: gameState.projectorState });
        broadcastTick();
        return;
      }

      // 5.21 Host Reset Entire Championship (Dangerous & Secure)
      if (data.action === 'HOST_RESET_ENTIRE_CHAMPIONSHIP') {
        // High-friction verification phrase check
        const confirmVal = (data.confirmation || '').trim().toUpperCase();
        if (confirmVal !== 'RESET' && confirmVal !== 'RESET CHAMPIONSHIP' && confirmVal !== 'RESET THE ENTIRE CHAMPIONSHIP') {
          ws.send(JSON.stringify({ type: 'ACTION_REJECTED', action: data.action, reason: 'Confirmation phrase "RESET" or "RESET CHAMPIONSHIP" required.' }));
          return;
        }

        // 1. Cancel any active countdown timers or scheduled timers
          clearActiveCountdownTimers();

        // 2. Delete persistent live game state so a reboot won't resurrect old game
        if (activeScenarioMode !== 'test' && process.env.NODE_ENV !== 'test' && fs.existsSync(LIVE_STATE_FILE)) {
          try { fs.unlinkSync(LIVE_STATE_FILE); } catch (e) {}
        }

        // 3. Generate a brand-new Authoritative Event Identity and increment stateVersion
        const oldEventId = gameState.eventId;
        gameState.eventId = 'EVT_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8).toUpperCase();
        gameState.stateVersion = (gameState.stateVersion || 1) + 1;
        gameState.isReset = true;
        gameState.resetMessage = 'The host has reset the competition. The previous event has ended. Please wait for the host to set up a new event.';

        // 4. Broadcast authoritative reset message with fresh eventId to all connected clients
        broadcastAll({
          type: 'CHAMPIONSHIP_RESET',
          eventId: gameState.eventId,
          oldEventId,
          stateVersion: gameState.stateVersion,
          message: 'The host has reset the competition. You have been logged out. Please wait for the host to set up a new event.'
        });
        broadcastPublicNotice({
          type: 'CHAMPIONSHIP_RESET',
          eventId: gameState.eventId,
          stateVersion: gameState.stateVersion,
          configLocked: false,
          status: 'RESET',
          message: 'The host has reset the competition. Please wait for the host to set up a new event.'
        });

        // Invalidate active trader sessions so stale orders cannot be placed
        activeSocketByTeamId.clear();
        for (const [tkn, sess] of sessions.entries()) {
          if (sess.role === 'TRADER') {
            sessions.delete(tkn);
          }
        }
        wss.clients.forEach((client) => {
          if (client.session && client.session.role === 'TRADER') {
            client.session = null;
            try {
              client.send(JSON.stringify({
                type: 'SESSION_EXPIRED',
                eventId: gameState.eventId,
                message: 'The championship has been reset by the host. Please wait for the host to complete event setup.'
              }));
            } catch (e) {}
          }
        });

        // 5. Reset Game State to pristine Day 1 Setup
        gameState.status = 'RESET';
        gameState.isPaused = true;
        gameState.pauseMode = 'NONE';
        gameState.pauseStartedAt = null;
        gameState.haltReason = null;
        gameState.elapsedSeconds = 0;
        gameState.currentDay = 1;
        gameState.isConcluded = false;
        gameState.podiumDismissed = false;
        gameState.winnerData = null;
        gameState.activeNewsFlash = null;
        gameState.newsHistory = [];
        gameState.scheduledStartTime = null;
        gameState.activeCountdown = null;
        gameState.configLocked = false;
        gameState.totalShiftOffsetSeconds = 0;
        gameState.pauseStartedAt = null;
        gameState.dailyLeaderboards = {};
        gameState.dailyClosingPrices = {};
        gameState.finalResultsSnapshot = null;
        gameState.projectorState = {
          mode: 'AUTO_CYCLE',
          currentScene: 'SCENE_RESET',
          sceneDurationSeconds: 12,
          isWinnerActive: false,
          winnerScene: 'SCENE_INTRO',
          boardPage: 1,
          isBoardPaused: false,
          updatedAt: new Date().toISOString()
        };
        gameState.presentationState = {
          active: false,
          scene: 'SCENE_INTRO',
          currentTeamIndex: 0,
          revealedRanks: [],
          updatedAt: new Date().toISOString()
        };
        executedTrades.length = 0;
        tradeSeqCounter = 0;

        // 6. Reset all teams back to starting cash and zero holdings
        const startingCash = gameState.startingCash || 500000;
        Object.values(teams).forEach((t) => {
          t.cash = startingCash;
          t.startingCash = startingCash;
          t.dayOpeningPortfolioValue = startingCash;
          t.holdings = {};
          t.avgBuyPrice = {};
          t.realizedPnl = 0;
          t.tradeCount = 0;
          t.totalFeesPaid = 0;
          t.lastTradeTime = null;
          t.equityHistory = [];
          t.connected = false;
          companies.forEach((c) => {
            t.holdings[c.ticker] = 0;
            t.avgBuyPrice[c.ticker] = 0;
          });
        });

        // 7. Reset all companies back to starting base prices
        companies.forEach((c) => {
          const base = c.base_price || c.currentPrice || 1000;
          c.currentPrice = base;
          c.dayOpenPrice = base;
          c.previousClosePrice = base;
          c.dayHigh = base;
          c.dayLow = base;
          c.week52High = c.fundamentals && c.fundamentals.high_52w ? parseFloat(c.fundamentals.high_52w) : +(base * 1.25).toFixed(2);
          c.week52Low = c.fundamentals && c.fundamentals.low_52w ? parseFloat(c.fundamentals.low_52w) : +(base * 0.75).toFixed(2);
          c.isNew52WHigh = false;
          c.isNew52WLow = false;
          c.isHalted = false;
          c.haltDirection = null;
          c.activeTransitions = [];
          c.circuitCooldownUntilEpoch = 0;
          Object.assign(c, createInitialStockHistory(c.currentPrice, 1));
        });

        // 8. Reset all news events and clear per-day fired registry
        newsEvents.forEach((ev) => {
          ev.triggered = false;
          ev.cancelled = false;
          ev.phase = 'SCHEDULED';
          ev.impactsApplied = false;
        });
        firedNewsEventsPerDay.clear();

        serverSimulationSeed = generateCryptoSeed();
        simulationRng = createSeededRng(serverSimulationSeed);
        lastEquitySampleAtMs = 0;
        initializeStockStochastics(companies, simulationRng);
        syncDerivedStateFlags(gameState);

        recordAuditEvent('CHAMPIONSHIP_FULL_RESET', { triggered_by: 'HOST', newEventId: gameState.eventId });

        // 9. Confirm to Host and broadcast clean state tick
        ws.send(JSON.stringify({
          type: 'CHAMPIONSHIP_RESET_ACK',
          eventId: gameState.eventId,
          message: 'Championship reset complete. Ready to set up a new event.'
        }));
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }

      // 5.21b Host Disaster Recovery Checkpoints (Save, List, Restore)
      if (data.action === 'HOST_CREATE_CHECKPOINT') {
        const result = createCheckpoint(data.label || 'manual');
        ws.send(JSON.stringify({
          type: 'CHECKPOINT_CREATED_ACK',
          ok: !!result,
          filename: result ? result.filename : null,
          message: result ? `Checkpoint saved successfully (${result.filename})` : 'Failed to create checkpoint.'
        }));
        return;
      }

      if (data.action === 'HOST_LIST_CHECKPOINTS') {
        const list = listCheckpoints();
        ws.send(JSON.stringify({
          type: 'CHECKPOINTS_LIST_ACK',
          ok: true,
          checkpoints: list
        }));
        return;
      }

      if (data.action === 'HOST_RESTORE_CHECKPOINT') {
        let restored = false;
        let sourceDesc = 'manual';
        if (data.filename) {
          const targetFile = path.join(CHECKPOINTS_DIR, path.basename(data.filename));
          if (fs.existsSync(targetFile)) {
            try {
              const parsed = JSON.parse(fs.readFileSync(targetFile, 'utf-8'));
              restored = restoreFromCheckpointData(parsed, data.filename);
              sourceDesc = data.filename;
            } catch (e) {
              restored = false;
            }
          }
        } else if (data.checkpointData) {
          restored = restoreFromCheckpointData(data.checkpointData, 'uploaded_file');
          sourceDesc = 'uploaded_file';
        }

        if (restored) {
          const resumeHint = (gameState.status === 'PAUSED' || gameState.status === 'STANDBY')
            ? ' Market is paused — press Resume 3-2-1 to continue.'
            : ` Current status: ${formatStatusLabel(gameState.status)}.`;
          broadcastAll({
            type: 'MARKET_RESTORED',
            message: `Competition state restored from checkpoint (${sourceDesc}).${resumeHint}`,
            gameState
          });
          broadcastTick();
          ws.send(JSON.stringify({
            type: 'CHECKPOINT_RESTORED_ACK',
            ok: true,
            message: `Game state restored cleanly!${resumeHint}`,
            gameState
          }));
        } else {
          ws.send(JSON.stringify({
            type: 'ORDER_REJECTED',
            reason: 'Failed to restore checkpoint: Invalid or missing backup data.'
          }));
        }
        return;
      }

      // 5.22 Host Initialize & Launch New Championship from Setup Wizard
      if (data.action === 'HOST_INITIALIZE_NEW_CHAMPIONSHIP') {
        const eligibility = validateActionEligibility(gameState, 'HOST_INITIALIZE_NEW_CHAMPIONSHIP');
        if (!eligibility.allowed) {
          ws.send(JSON.stringify({
            type: 'ACTION_REJECTED',
            action: data.action,
            reason: eligibility.reason
          }));
          return;
        }

        const config = data.config || {};
        const valRes = validateEventConfigPayload(config, companies, teams);
        if (!valRes.valid) {
          ws.send(JSON.stringify({
            type: 'SETUP_VALIDATION_ERROR',
            action: data.action,
            errors: valRes.errors,
            message: 'Setup validation failed: ' + valRes.errors.join(' ')
          }));
          return;
        }

        const title = (config.title || 'The Trading Floor Championship').trim();
        const totalDays = Math.max(1, Math.min(10, parseInt(config.totalDays, 10) || 3));
        const dayDurationSeconds = Math.max(60, Math.min(14400, parseInt(config.dayDurationSeconds, 10) || 1800));
        const startingCash = Math.max(1000, parseFloat(config.startingCash) || 500000);
        const transactionFeeBps = Math.max(0, Math.min(200, parseInt(config.transactionFeeBps, 10) || 0));
        const circuitBreakerPercent = Math.max(5, Math.min(50, parseFloat(config.circuitBreakerPercent) || 20));

        // 1. Configure Game State
        gameState.title = title;
        gameState.status = 'STANDBY';
        gameState.configLocked = true;
        gameState.totalDays = totalDays;
        gameState.dayDurationSeconds = dayDurationSeconds;
        gameState.startingCash = startingCash;
        gameState.transactionFeeBps = transactionFeeBps;
        gameState.circuitBreakerPercent = circuitBreakerPercent;
        gameState.currentDay = 1;
        gameState.elapsedSeconds = 0;
        gameState.isPaused = true;
        gameState.pauseStartedAt = Date.now();
        gameState.totalShiftOffsetSeconds = 0;
        gameState.isConcluded = false;
        gameState.podiumDismissed = false;
        gameState.winnerData = null;
        gameState.activeNewsFlash = null;
        gameState.newsHistory = [];
        gameState.isReset = false;
        gameState.resetMessage = null;
        gameState.dailyLeaderboards = {};
        gameState.dailyClosingPrices = {};
        gameState.finalResultsSnapshot = null;
        gameState.projectorState = {
          mode: 'AUTO_CYCLE',
          currentScene: 'SCENE_READY',
          sceneDurationSeconds: 12,
          isWinnerActive: false,
          winnerScene: 'SCENE_INTRO',
          boardPage: 1,
          isBoardPaused: false,
          updatedAt: new Date().toISOString()
        };
        gameState.presentationState = {
          active: false,
          scene: 'SCENE_INTRO',
          currentTeamIndex: 0,
          revealedRanks: [],
          updatedAt: new Date().toISOString()
        };

        // 2. Clear Executed Trades & Audit
        executedTrades.length = 0;
        tradeSeqCounter = 0;

        // 3. Reset Company Universe
        const selectedTickers = Array.isArray(config.selectedTickers) && config.selectedTickers.length > 0
          ? config.selectedTickers.map((t) => t.toUpperCase())
          : null;

        companies.forEach((c) => {
          if (selectedTickers) {
            c.isEnabled = selectedTickers.includes(c.ticker);
          }
          c.currentPrice = c.base_price;
          c.dayOpenPrice = c.base_price;
          c.previousClosePrice = c.base_price;
          c.dayHigh = c.base_price;
          c.dayLow = c.base_price;
          c.week52High = c.fundamentals && c.fundamentals.high_52w ? parseFloat(c.fundamentals.high_52w) : +(c.base_price * 1.25).toFixed(2);
          c.week52Low = c.fundamentals && c.fundamentals.low_52w ? parseFloat(c.fundamentals.low_52w) : +(c.base_price * 0.75).toFixed(2);
          c.isNew52WHigh = false;
          c.isNew52WLow = false;
          c.isHalted = false;
          c.haltDirection = null;
          c.activeTransitions = [];
          Object.assign(c, createInitialStockHistory(c.currentPrice, 1));
        });

        // 4. Configure Teams & Passwords
        if (Array.isArray(config.teams) && config.teams.length > 0) {
          Object.keys(USERS).forEach((key) => {
            if (USERS[key].role === 'TRADER') delete USERS[key];
          });

          const newTeams = {};
          config.teams.forEach((t, idx) => {
            const teamNum = idx + 1;
            const teamId = `team_${teamNum}`;
            const username = (t.username || `team${teamNum}`).toLowerCase().trim();
            const password = t.password || `trade${teamNum}00`;
            const name = (t.name || `Team ${teamNum}`).trim();
            const members = (t.members || `Trader ${teamNum}A, Trader ${teamNum}B`).trim();
            const teamCash = (t.startingCash && !isNaN(t.startingCash)) ? parseFloat(t.startingCash) : startingCash;

            USERS[username] = { username, password, role: 'TRADER', id: teamId, name, members };

            const holdings = {};
            const avgBuyPrice = {};
            companies.forEach((c) => {
              holdings[c.ticker] = 0;
              avgBuyPrice[c.ticker] = 0;
            });

            newTeams[teamId] = {
              id: teamId,
              username,
              name,
              members,
              cash: teamCash,
              startingCash: teamCash,
              dayOpeningPortfolioValue: teamCash,
              holdings,
              avgBuyPrice,
              realizedPnl: 0,
              tradeCount: 0,
              totalFeesPaid: 0,
              lastTradeTime: null,
              equityHistory: [],
              connected: false
            };
          });
          teams = newTeams;
        } else {
          setupDefaultTeams(DEFAULT_TEAM_COUNT, startingCash);
        }

        // 5. Regenerate fresh news plan for selected stocks and duration
        const enabledTickers = companies.filter((c) => c.isEnabled !== false).map((c) => c.ticker);
        newsEvents = generateAutoNewsPlan(enabledTickers, totalDays, dayDurationSeconds);
        firedNewsEventsPerDay.clear();

        serverSimulationSeed = generateCryptoSeed();
        simulationRng = createSeededRng(serverSimulationSeed);
        lastEquitySampleAtMs = 0;
        initializeStockStochastics(companies, simulationRng);
        syncDerivedStateFlags(gameState);

        // 6. Persist to disk
        saveUniverseToDisk();
        saveLiveGameState(true);

        recordAuditEvent('NEW_CHAMPIONSHIP_INITIALIZED', {
          title,
          teamsCount: Object.keys(teams).length,
          activeSharesCount: companies.filter((c) => c.isEnabled).length
        });

        ws.send(JSON.stringify({
          type: 'CHAMPIONSHIP_INITIALIZED_SUCCESS',
          title: gameState.title,
          message: 'New championship configured and ready for live trading.'
        }));
        broadcastTick();
        broadcastPublicEventStatus();
        return;
      }
    }

    if (data && data.action) {
      ws.send(JSON.stringify({
        type: 'ACTION_REJECTED',
        action: data.action,
        reason: 'Unsupported or unauthorized action.'
      }));
    }
  });

  ws.on('close', () => {
    if (ws.session && ws.session.role === 'TRADER') {
      if (activeSocketByTeamId.get(ws.session.id) === ws) {
        activeSocketByTeamId.delete(ws.session.id);
        if (teams[ws.session.id]) teams[ws.session.id].connected = false;
      }
    }
    if (ws.session && ws.session.role === 'SOUND_CONSOLE') {
      soundClients.delete(ws);
      recordAuditEvent('SOUND_CONSOLE_DETACHED', { id: ws.session.id });
      broadcastTick();
    }
  });
});

// 15-second WebSocket ping heartbeat reaper
const wsHeartbeatInterval = setInterval(() => {
  wss.clients.forEach((client) => {
    if (client.isAlive === false) {
      try { client.terminate(); } catch (e) {}
      return;
    }
    client.isAlive = false;
    try { client.ping(); } catch (e) {}
  });
}, 15000);
if (typeof wsHeartbeatInterval.unref === 'function') wsHeartbeatInterval.unref();
wss.on('close', () => clearInterval(wsHeartbeatInterval));

// ==========================================
// 8. REST ENDPOINTS & CSV/JSON EXPORTS
// ==========================================
function extractSessionToken(req) {
  const headerToken = req.headers['x-session-token'];
  if (headerToken && typeof headerToken === 'string') return headerToken.trim();
  const authHeader = req.headers['authorization'];
  if (authHeader && typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

function requireHostAuth(req, res, next) {
  const token = extractSessionToken(req);
  const session = token ? sessions.get(token) : null;
  if (!session || session.role !== 'HOST') {
    return res.status(403).json({ error: 'Host authorization required.' });
  }
  req.session = session;
  next();
}

function requireRole(allowedRoles) {
  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  return (req, res, next) => {
    const token = extractSessionToken(req);
    const session = token ? sessions.get(token) : null;
    if (!session || !roles.includes(session.role)) {
      return res.status(403).json({ error: 'Authorization required.' });
    }
    req.session = session;
    next();
  };
}

function rejectDuringBlackout(req, res, next) {
  const isBlackout = gameState && (gameState.pauseMode === 'BLACKOUT' || gameState.pauseMode === 'EMERGENCY_HALT');
  if (isBlackout) {
    const token = extractSessionToken(req);
    const session = token ? sessions.get(token) : null;
    if (!session || session.role !== 'HOST') {
      return res.status(423).json({ error: 'Market data is locked during blackout.' });
    }
  }
  next();
}

// 8.1 System Health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    uptime_seconds: Math.floor(process.uptime()),
    active_scenario: activeScenarioMode,
    is_paused: gameState.isPaused,
    configLocked: !!gameState.configLocked,
    status_phase: gameState.status,
    current_day: gameState.currentDay,
    elapsed_seconds: gameState.elapsedSeconds,
    connected_clients: wss.clients.size,
    total_trades_executed: executedTrades.length,
    companies_count: companies.length,
    active_shares_count: companies.filter((c) => c.isEnabled !== false).length
  });
});

// 8.1b Public Event Status (for login screen & external monitors)
app.get('/api/event-status', (req, res) => {
  const snapshot = getCountdownSnapshot();
  res.json({
    eventId: gameState.eventId,
    stateVersion: gameState.stateVersion,
    serverTimeMs: snapshot.serverTimeMs,
    scheduledStartTime: gameState.scheduledStartTime || null,
    scheduledStartRemainingMs: snapshot.scheduledStartRemainingMs,
    activeCountdown: snapshot.activeCountdown,
    startMode: gameState.startMode || 'IMMEDIATE',
    pauseMode: gameState.pauseMode || 'NONE',
    title: gameState.title,
    subtitle: gameState.subtitle,
    institution: gameState.institution,
    status: gameState.status,
    configLocked: !!gameState.configLocked,
    isReset: !!gameState.isReset,
    resetMessage: gameState.resetMessage || null,
    totalDays: gameState.totalDays,
    dayDurationSeconds: gameState.dayDurationSeconds,
    startingCash: gameState.startingCash,
    teamsCount: Object.keys(teams).length,
    activeStocksCount: companies.filter((c) => c.isEnabled !== false).length
  });
});

// 8.1c Team Investment Analytics Endpoint (HOST AUTH REQUIRED)
app.get('/api/team-investments', requireHostAuth, (req, res) => {
  const teams = calculateTeamInvestments();
  res.json({
    success: true,
    day: gameState.currentDay,
    totalDays: gameState.totalDays,
    totalTeams: teams.length,
    teams: teams,
    teamInvestments: teams
  });
});

app.get('/api/team-investments/:teamId', requireHostAuth, (req, res) => {
  const teamId = req.params.teamId;
  const investments = calculateTeamInvestments();
  const teamInv = investments.find((t) => t.id === teamId || t.teamId === teamId || t.username === teamId);
  if (!teamInv) {
    return res.status(404).json({ success: false, error: 'Team not found.' });
  }
  // Attach team trade history - filter by actual team_id field from trades
  const teamTrades = executedTrades.filter((tr) => tr.team_id === teamInv.id || tr.teamId === teamInv.id);
  res.json({
    success: true,
    ...teamInv,
    orderHistory: teamTrades.slice(-50).reverse()
  });
});

// 8.2 JSON Audit Log
app.get('/api/audit-log', requireHostAuth, (req, res) => {
  flushAuditLogToDisk();
  res.setHeader('Content-Disposition', `attachment; filename="${auditFilename}"`);
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(auditLog, null, 2));
});

// 8.3 CSV Final Standings Export
app.get('/api/export/standings', requireHostAuth, (req, res) => {
  const standings = calculateLeaderboard();
  const headers = [
    'Rank', 'Team ID', 'Team Name', 'Members', 'Cash Balance (INR)',
    'Holdings Value (INR)', 'Final Net Worth (INR)', 'Starting Capital (INR)',
    'Absolute P&L (INR)', 'Return Percentage (%)', 'Trades Count'
  ];

  const rows = standings.map((t, idx) => [
    idx + 1,
    sanitizeCsvCell(t.id),
    sanitizeCsvCell(t.name),
    sanitizeCsvCell(t.members),
    t.cash.toFixed(2),
    t.holdingsValue.toFixed(2),
    t.netWorth.toFixed(2),
    t.startingCash ? t.startingCash.toFixed(2) : gameState.startingCash.toFixed(2),
    t.totalPnl.toFixed(2),
    t.pnlPct.toFixed(2) + '%',
    t.tradeCount
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  const dateStr = new Date().toISOString().slice(0, 10);
  res.setHeader('Content-Disposition', `attachment; filename="CHAMPIONSHIP_STANDINGS_${dateStr}.csv"`);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.send('\uFEFF' + csvContent);
});

// 8.4 CSV Trade History Export
app.get('/api/export/trades', requireHostAuth, (req, res) => {
  const headers = [
    'Trade Seq', 'Time', 'Day', 'Second', 'Team ID', 'Team Name',
    'Action', 'Ticker', 'Quantity', 'Price (INR)', 'Gross Value (INR)',
    'Transaction Fee (INR)', 'Net Impact (INR)', 'Cash Before (INR)', 'Cash After (INR)'
  ];

  const rows = executedTrades.map((t) => [
    t.seq,
    sanitizeCsvCell(t.timestamp),
    t.day,
    t.second,
    sanitizeCsvCell(t.teamId),
    sanitizeCsvCell(t.teamName),
    t.type,
    sanitizeCsvCell(t.ticker),
    t.quantity,
    t.price.toFixed(2),
    t.grossValue.toFixed(2),
    t.fee.toFixed(2),
    t.totalImpact.toFixed(2),
    t.cashBefore.toFixed(2),
    t.cashAfter.toFixed(2)
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  const dateStr = new Date().toISOString().slice(0, 10);
  res.setHeader('Content-Disposition', `attachment; filename="EXECUTED_TRADES_${dateStr}.csv"`);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.send('\uFEFF' + csvContent);
});

// 8.5 CSV Audit Timeline Export
app.get('/api/export/audit-csv', requireHostAuth, (req, res) => {
  const headers = ['Seq', 'Exact Timestamp', 'Game Day', 'Game Second', 'Event Type', 'Details'];
  const rows = auditLog.timeline_events.map((ev) => {
    const details = JSON.stringify(ev).replace(/"/g, '""');
    return [
      ev.seq,
      sanitizeCsvCell(ev.exact_timestamp),
      ev.game_day,
      ev.game_second,
      sanitizeCsvCell(ev.type),
      `"${details}"`
    ];
  });

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  const dateStr = new Date().toISOString().slice(0, 10);
  res.setHeader('Content-Disposition', `attachment; filename="AUDIT_TIMELINE_${dateStr}.csv"`);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.send('\uFEFF' + csvContent);
});

// 8.6 Export Share Universe (JSON & CSV)
app.get('/api/export/universe', requireHostAuth, (req, res) => {
  const data = companies.map((c) => ({
    ticker: c.ticker,
    name: c.name,
    sector: c.sector,
    base_price: c.base_price,
    volatility_factor: c.volatility_factor,
    beta: c.beta,
    isEnabled: c.isEnabled !== false,
    lot_presets: c.lot_presets,
    fundamentals: c.fundamentals
  }));
  res.setHeader('Content-Disposition', `attachment; filename="SHARE_UNIVERSE_${new Date().toISOString().slice(0, 10)}.json"`);
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 2));
});

app.get('/api/export/universe-csv', requireHostAuth, (req, res) => {
  const headers = ['Ticker', 'Company Name', 'Sector', 'Starting Price (INR)', 'Volatility Factor', 'Beta Multiplier', 'Active Status'];
  const rows = companies.map((c) => [
    sanitizeCsvCell(c.ticker),
    sanitizeCsvCell(c.name),
    sanitizeCsvCell(c.sector),
    c.base_price.toFixed(2),
    c.volatility_factor,
    c.beta,
    c.isEnabled ? 'ACTIVE' : 'DISABLED'
  ]);
  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  res.setHeader('Content-Disposition', `attachment; filename="SHARE_UNIVERSE_${new Date().toISOString().slice(0, 10)}.csv"`);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.send('\uFEFF' + csvContent);
});

// 8.8 Official Results Snapshot
app.get('/api/results-snapshot', requireHostAuth, (req, res) => {
  const snapshot = gameState.finalResultsSnapshot || generateOfficialResultsSnapshot();
  res.setHeader('Content-Disposition', `attachment; filename="RESULTS_SNAPSHOT_${snapshot.snapshotId}.json"`);
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(snapshot, null, 2));
});

// 8.9 Real-Company Market Indices API
app.get('/api/market-indices', rejectDuringBlackout, (req, res) => {
  const list = calculateMarketIndices();
  const map = {};
  list.forEach((idx) => { map[idx.id] = idx; });
  res.json({
    timestamp: new Date().toISOString(),
    indices: map,
    indicesList: list
  });
});

// 8.10 Team Macro Sector Allocations API (Host / Projector Only, Zero Ticker Leakage)
app.get('/api/sector-allocations', requireRole(['HOST', 'PROJECTOR']), rejectDuringBlackout, (req, res) => {
  res.json({
    timestamp: new Date().toISOString(),
    allocations: calculateTeamSectorAllocations()
  });
});

// 8.11 Event Anchor Commentary Prompts API (Host / Projector Only)
app.get('/api/anchor-commentary', requireRole(['HOST', 'PROJECTOR']), rejectDuringBlackout, (req, res) => {
  res.json({
    timestamp: new Date().toISOString(),
    prompts: generateAnchorCommentary()
  });
});

// 8.12 Projector State API
app.get('/api/projector-state', (req, res) => {
  res.json({
    timestamp: new Date().toISOString(),
    projectorState: gameState.projectorState || {
      mode: 'AUTO_CYCLE',
      currentScene: 'SCENE_MARKET_BOARD',
      sceneDurationSeconds: 12,
      isWinnerActive: false,
      winnerScene: 'SCENE_INTRO'
    }
  });
});

// 8.13 Daily Results & Leaderboard Snapshots API (Host / Projector Only)
app.get('/api/daily-snapshot/:day', requireRole(['HOST', 'PROJECTOR']), rejectDuringBlackout, (req, res) => {
  const day = req.params.day;
  const snapshot = gameState.dailyLeaderboards && gameState.dailyLeaderboards[`day_${day}`];
  if (!snapshot) {
    return res.status(404).json({ error: `Daily snapshot for Day ${day} not finalized yet.` });
  }
  res.json(snapshot);
});

// 8.7 Complete Competition Backup & Restore
app.get('/api/backup', requireHostAuth, (req, res) => {
  const backupData = {
    backup_timestamp: new Date().toISOString(),
    gameState,
    companies,
    newsEvents,
    teams,
    executedTrades,
    traderUsers: Object.fromEntries(Object.entries(USERS).filter(([, u]) => u.role === 'TRADER')),
    activeSessions: Array.from(activeSessions.entries()),
    auditLog
  };
  res.setHeader('Content-Disposition', `attachment; filename="COMPETITION_BACKUP_${new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')}.json"`);
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(backupData, null, 2));
});

app.post('/api/restore', requireHostAuth, (req, res) => {
  try {
    const backup = req.body;
    const ok = restoreFromCheckpointData(backup, 'http_restore');
    if (ok) {
      const resumeHint = (gameState.status === 'PAUSED' || gameState.status === 'STANDBY')
        ? ' Market is paused — press Resume 3-2-1 to continue.'
        : ` Current status: ${formatStatusLabel(gameState.status)}.`;
      broadcastAll({
        type: 'MARKET_RESTORED',
        message: `Competition state restored from backup file.${resumeHint}`,
        gameState
      });
      broadcastTick();
      res.json({ success: true, message: `Championship state restored successfully.${resumeHint}` });
    } else {
      res.status(400).json({ error: 'Invalid competition backup file format.' });
    }
  } catch (err) {
    res.status(500).json({ error: `Restore failed: ${err.message}` });
  }
});

app.get('/api/checkpoints', requireHostAuth, (req, res) => {
  res.json({ checkpoints: listCheckpoints() });
});

// Boot Initial Scenario
const cliMode = (process.argv[2] || '').toLowerCase();
const initialScenario = cliMode === 'test'
  ? 'test'
  : (fs.existsSync(path.join(DATA_DIR, 'scenario_live.json')) ? 'live' : 'test');

if (cliMode === 'test') {
  logger.setSilent(true);
}

let wasRestoredFromCrash = false;
if (cliMode !== 'test' && restoreLiveGameState()) {
  wasRestoredFromCrash = true;
  // Restored from crash recovery cleanly
} else {
  loadScenario(initialScenario);
}

// Print Executive Terminal Dashboard
function printStartupBanner() {
  const nets = os.networkInterfaces();
  const lanIps = [];
  Object.keys(nets).forEach((name) => {
    nets[name].forEach((net) => {
      if (net.family === 'IPv4' && !net.internal && !net.address.startsWith('127.')) {
        lanIps.push({ name, address: net.address });
      }
    });
  });

  const primaryLan = lanIps.length > 0 ? lanIps[0].address : 'localhost';
  const activeCount = companies.filter((c) => c.isEnabled !== false).length;
  const totalCount = companies.length;
  const teamKeys = Object.keys(teams);
  const teamCount = teamKeys.length || 16;
  const firstTeamKey = teamKeys[0];
  const lastTeamKey = teamKeys[teamKeys.length - 1];
  const firstTeam = teams[firstTeamKey]?.username || 'team1';
  const lastTeam = teams[lastTeamKey]?.username || `team${teamCount}`;
  const firstPass = USERS[firstTeam]?.password || 'trade100';
  const lastPass = USERS[lastTeam]?.password || `trade${teamCount}00`;

  let statusLabel = '🛠️  SETUP IN PROGRESS (Awaiting Host Lock)';
  if (gameState.status === 'STANDBY') statusLabel = '⏸️  STANDBY (Configuration Locked — Ready to Launch)';
  else if (gameState.status === 'LIVE') statusLabel = '🟢  LIVE MARKET FLOOR ACTIVE';
  else if (gameState.status === 'MARKET_PAUSED' || gameState.status === 'PAUSED') statusLabel = '⏸️  MARKET PAUSED BY HOST';
  else if (gameState.status === 'DAY_COMPLETED') statusLabel = `🏁  DAY ${gameState.currentDay} CONCLUDED`;
  else if (gameState.status === 'CHAMPIONSHIP_CONCLUDED') statusLabel = '🏆  CHAMPIONSHIP CONCLUDED';

  const recoveryLabel = wasRestoredFromCrash ? '💾 Crash Recovery Checkpoint Restored' : '✨ Clean Fresh Session';
  const formattedCash = Number(gameState.startingCash || 500000).toLocaleString('en-IN');
  const dayMins = Math.round((gameState.dayDurationSeconds || 1800) / 60);

  const c = {
    reset: '\x1b[0m',
    bold: '\x1b[1m',
    dim: '\x1b[2m',
    cyan: '\x1b[36m',
    brightCyan: '\x1b[96m',
    green: '\x1b[32m',
    brightGreen: '\x1b[92m',
    yellow: '\x1b[33m',
    brightYellow: '\x1b[93m',
    white: '\x1b[37m',
    brightWhite: '\x1b[97m',
    gray: '\x1b[90m'
  };

  const lineW = 76;
  const borderTop    = '╭' + '─'.repeat(lineW) + '╮';
  const borderBottom = '╰' + '─'.repeat(lineW) + '╯';
  const divider      = '─'.repeat(lineW);

  console.log('');
  console.log(`  ${c.brightCyan}${borderTop}${c.reset}`);
  console.log(`  ${c.brightCyan}│${c.reset}  ${c.bold}${c.brightWhite}🏛️   THE TRADING FLOOR CHAMPIONSHIP — LIVE EVENT HOSTING ENGINE${c.reset}${' '.repeat(Math.max(0, lineW - 65))}${c.brightCyan}│${c.reset}`);
  console.log(`  ${c.brightCyan}│${c.reset}      ${c.gray}Institutional Stock Exchange Platform • Zero-CDN Campus LAN Edition${c.reset}${' '.repeat(Math.max(0, lineW - 73))}${c.brightCyan}│${c.reset}`);
  console.log(`  ${c.brightCyan}${borderBottom}${c.reset}`);
  console.log('');

  console.log(`  ${c.bold}${c.brightCyan}🌐  ARENA ACCESS & CONNECTION PORTAL${c.reset}`);
  console.log(`  ${c.gray}${divider}${c.reset}`);
  console.log(`  ${c.bold}• 👑 HOST MASTER DESK (This PC) :${c.reset}  ${c.brightCyan}http://localhost:${PORT}/?role=host${c.reset}`);
  console.log(`    ${c.gray}└─ Organizer Cockpit: Setup Wizard, Market Universe, Shocks & Controls${c.reset}`);
  
  if (lanIps.length > 0) {
    console.log(`  ${c.bold}• 💻 STUDENT TRADER ARENA (LAN) :${c.reset}  ${c.bold}${c.brightGreen}http://${primaryLan}:${PORT}/${c.reset}`);
    console.log(`    ${c.gray}└─ Share this link with student traders on venue Wi-Fi / Hotspot${c.reset}`);
    if (lanIps.length > 1) {
      lanIps.slice(1).forEach((net) => {
        console.log(`  ${c.dim}• 💻 Secondary LAN (${net.name})  :${c.reset}  ${c.cyan}http://${net.address}:${PORT}/${c.reset}`);
      });
    }
  } else {
    console.log(`  ${c.bold}• 💻 LOCAL TRADING TERMINAL     :${c.reset}  ${c.brightGreen}http://localhost:${PORT}/${c.reset}`);
    console.log(`    ${c.gray}└─ Connect this laptop to Wi-Fi/Hotspot to enable multi-device LAN trading${c.reset}`);
  }

  console.log(`  ${c.bold}• 📊 MAIN STAGE PROJECTOR (HDMI):${c.reset}  ${c.brightCyan}http://localhost:${PORT}/?role=projector${c.reset}`);
  console.log(`    ${c.gray}└─ Stage screen: High-contrast Stock Board, Breaking News & Scene Rotation${c.reset}`);
  console.log(`  ${c.bold}• 🔊 VENUE PA SOUND CONSOLE     :${c.reset}  ${c.brightCyan}http://localhost:${PORT}/?role=sound${c.reset}`);
  console.log(`    ${c.gray}└─ Venue PA Audio: Opening bell, trade execution chimes, alert sirens${c.reset}`);
  console.log(`  ${c.bold}• 🏆 CEREMONIAL WINNER STAGE    :${c.reset}  ${c.brightCyan}http://localhost:${PORT}/?role=winner${c.reset}`);
  console.log(`    ${c.gray}└─ Grand Finale: 6-stage ceremonial podium reveal & prize presentation${c.reset}`);
  console.log('');

  console.log(`  ${c.bold}${c.brightYellow}📊  TOURNAMENT SPECIFICATIONS & LIVE STATUS${c.reset}`);
  console.log(`  ${c.gray}${divider}${c.reset}`);
  const sectorCount = new Set(companies.filter((comp) => comp.isEnabled !== false).map((comp) => comp.sector).filter(Boolean)).size;
  const tickSec = ((gameState.tickIntervalMs || 1500) / 1000).toFixed(1).replace(/\.0$/, '');
  console.log(`  ${c.dim}• Event Title    :${c.reset}  ${c.bold}${gameState.title || 'The Trading Floor Championship'}${c.reset}`);
  console.log(`  ${c.dim}• Tournament Plan:${c.reset}  ${pluralize(gameState.totalDays || 3, 'Day')} • ${dayMins}m per Day (${gameState.dayDurationSeconds || 1800}s) • ₹${formattedCash} Starting Cash`);
  console.log(`  ${c.dim}• Equities List  :${c.reset}  ${activeCount} Active Listed Equities (${totalCount} in Universe) across ${pluralize(sectorCount, 'Sector')}`);
  console.log(`  ${c.dim}• Floor Controls :${c.reset}  ±${gameState.circuitBreakerPercent || 20}% Dynamic Circuit Breakers • ${((gameState.transactionFeeBps || 0) / 100).toFixed(2)}% Fee • ${tickSec}s High-Frequency Ticks`);
  console.log(`  ${c.dim}• Floor Status   :${c.reset}  ${c.yellow}${statusLabel}${c.reset} ${c.dim}•${c.reset} ${c.green}${recoveryLabel}${c.reset}`);
  console.log('');

  console.log(`  ${c.bold}${c.brightWhite}🔑  REGISTERED CREDENTIALS CHEAT-SHEET${useSecurePins ? ' (EPHEMERAL SECURE PINS)' : ''}${c.reset}`);
  console.log(`  ${c.gray}${divider}${c.reset}`);
  console.log(`  ${c.bold}Role                 Username         Password         Target Screen${c.reset}`);
  console.log(`  ${c.gray}${divider}${c.reset}`);
  console.log(`  ${c.cyan}Host Master Control${c.reset}  host             ${String(BOOT_PINS.host).padEnd(16)} Organizer Laptop Desk`);
  console.log(`  ${c.cyan}Auditorium Projector${c.reset} projector        ${String(BOOT_PINS.projector).padEnd(16)} Main Stage Projector / HDMI`);
  console.log(`  ${c.cyan}Venue Audio Console${c.reset}  sound            ${String(BOOT_PINS.sound).padEnd(16)} Hall Sound System PA Laptop`);
  console.log(`  ${c.cyan}Winner Podium Stage${c.reset}  winner           ${String(BOOT_PINS.winner).padEnd(16)} Ceremony Podium Display`);
  console.log(`  ${c.green}Student Trader Desks${c.reset} ${firstTeam}..${lastTeam}    ${firstPass}..${lastPass}  ${teamCount} Registered Desks (Wi-Fi)`);
  console.log('');

  console.log(`  ${c.bold}${c.brightWhite}📋  EVENT DIRECTOR 3-STEP QUICK-START${c.reset}`);
  console.log(`  ${c.gray}${divider}${c.reset}`);
  console.log(`  ${c.brightCyan}1.${c.reset} Open ${c.bold}http://localhost:${PORT}/?role=host${c.reset} on this laptop -> Review setup -> Click ${c.bold}🔒 Confirm & Lock${c.reset}.`);
  console.log(`  ${c.brightCyan}2.${c.reset} Connect Projector to stage screen and Sound Console to hall audio PA speakers.`);
  console.log(`  ${c.brightCyan}3.${c.reset} Share LAN link ${c.bold}${c.brightGreen}http://${primaryLan}:${PORT}/${c.reset} with students, then hit ${c.bold}${c.brightGreen}▶ Start Day ${gameState.currentDay} of ${gameState.totalDays || 1} (3-2-1)${c.reset}!`);
  console.log('');

  console.log(`  ${c.gray}${divider}${c.reset}`);
  console.log(`  ${c.bold}${c.brightGreen}📡  LIVE EXCHANGE MATCHING STREAM (Orders, Trades, Halts & News Events)${c.reset}`);
  console.log(`  ${c.gray}${divider}${c.reset}`);
  console.log(`  ${c.dim}⚡ To safely pause/stop: Press ${c.reset}${c.bold}Ctrl + C${c.reset}${c.dim} (Session state auto-saved cleanly to disk)${c.reset}`);
  console.log('');
}

server.listen(PORT, '0.0.0.0', () => {
  printStartupBanner();
});
