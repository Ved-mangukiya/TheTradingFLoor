/**
 * THE TRADING FLOOR CHAMPIONSHIP PLATFORM
 * HUMAN-READABLE TERMINAL & DIAGNOSTIC LOGGER (server/logger.js)
 *
 * Formats terminal messages for non-technical college organizers with
 * 12-hour timestamps, clear status labels, and actionable guidance,
 * while routing stack traces and debug details to logs/system_debug.log.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const LOGS_DIR = path.join(__dirname, '..', 'logs');
const DEBUG_LOG_FILE = path.join(LOGS_DIR, 'system_debug.log');

if (!fs.existsSync(LOGS_DIR)) {
  try { fs.mkdirSync(LOGS_DIR, { recursive: true }); } catch (e) {}
}

const ANSI = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[92m',
  cyan: '\x1b[96m',
  yellow: '\x1b[93m',
  red: '\x1b[91m',
  magenta: '\x1b[95m',
  white: '\x1b[97m',
  gray: '\x1b[90m',
  brightGreen: '\x1b[32m',
  brightRed: '\x1b[31m',
  bgBlue: '\x1b[44m',
  bgGreen: '\x1b[42m'
};

let isSilent = false;

function formatTime12H() {
  const now = new Date();
  return now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).toUpperCase();
}

function writeDebugFile(level, event, details, errorObj) {
  try {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      event,
      details: details || {},
      stack: errorObj && errorObj.stack ? errorObj.stack : undefined
    };
    fs.appendFile(DEBUG_LOG_FILE, JSON.stringify(entry) + '\n', () => {});
  } catch (e) {}
}

function logTerminal(severity, badge, whatHappened, actionNeeded = null, debugError = null) {
  if (isSilent && severity !== 'ERROR') return;
  const timeStr = formatTime12H();
  let color = ANSI.cyan;
  if (severity === 'SUCCESS') color = ANSI.green;
  else if (severity === 'WARNING') color = ANSI.yellow;
  else if (severity === 'ERROR') color = ANSI.red;

  const badgePadded = `[${badge}]`.padEnd(18, ' ');
  console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${ANSI.bold}${color}${badgePadded}${ANSI.reset} ${whatHappened}`);
  if (actionNeeded) {
    console.log(`  ${' '.repeat(timeStr.length)}  ${ANSI.dim}└─ Action Needed: ${actionNeeded}${ANSI.reset}`);
  }
  if (debugError || severity === 'ERROR' || severity === 'WARNING') {
    writeDebugFile(severity, badge, { whatHappened, actionNeeded }, debugError);
  }
}

module.exports = {
  setSilent: (val) => { isSilent = !!val; },
  isSilent: () => isSilent,
  info: (badge, whatHappened, actionNeeded = null) => logTerminal('INFO', badge, whatHappened, actionNeeded),
  success: (badge, whatHappened, actionNeeded = null) => logTerminal('SUCCESS', badge, whatHappened, actionNeeded),
  warn: (badge, whatHappened, actionNeeded = null, err = null) => logTerminal('WARNING', badge, whatHappened, actionNeeded, err),
  error: (badge, whatHappened, actionNeeded = null, err = null) => logTerminal('ERROR', badge, whatHappened, actionNeeded, err),
  
  // High-Impact Dynamic Exchange Matching Stream Loggers
  trade: (trade) => {
    if (isSilent) return;
    const timeStr = formatTime12H();
    const isBuy = (trade.orderType || trade.type) === 'BUY';
    const tag = isBuy ? `${ANSI.green}[BUY FILLED]${ANSI.reset}` : `${ANSI.red}[SELL FILLED]${ANSI.reset}`;
    const arrow = isBuy ? `${ANSI.green}▲${ANSI.reset}` : `${ANSI.red}▼${ANSI.reset}`;
    const qty = trade.quantity || trade.qty;
    const ticker = trade.ticker;
    const price = Number(trade.price || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const gross = Number(trade.grossValue || (qty * (trade.price || 0))).toLocaleString('en-IN', { maximumFractionDigits: 0 });
    const fee = Number(trade.fee || 0).toFixed(2);
    const team = trade.teamName || trade.team_id || 'Trader';
    
    console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${tag.padEnd(25, ' ')} ${arrow} ${ANSI.bold}${team}${ANSI.reset} traded ${ANSI.bold}${qty}x ${ticker}${ANSI.reset} @ ₹${price} ${ANSI.dim}(Gross: ₹${gross} • Fee: ₹${fee})${ANSI.reset}`);
  },

  login: (role, name) => {
    if (isSilent) return;
    const timeStr = formatTime12H();
    const icon = role === 'HOST' ? '👑' : role === 'PROJECTOR' ? '📊' : role === 'SOUND_CONSOLE' ? '🔊' : role === 'WINNER_DISPLAY' ? '🏆' : '💻';
    console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${ANSI.bold}${ANSI.cyan}[DESK CONNECT]${ANSI.reset}     ${icon} ${ANSI.bold}${name}${ANSI.reset} connected to arena session ${ANSI.dim}(${role})${ANSI.reset}`);
  },

  news: (headline, type) => {
    if (isSilent) return;
    const timeStr = formatTime12H();
    console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${ANSI.bold}${ANSI.yellow}[BREAKING NEWS]${ANSI.reset}    ⚡ ${ANSI.bold}${headline}${ANSI.reset} ${ANSI.dim}[${type || 'MACRO'}]${ANSI.reset}`);
  },

  circuit: (ticker, direction, price, limitPct) => {
    if (isSilent) return;
    const timeStr = formatTime12H();
    const dirColor = direction === 'UPPER' ? ANSI.green : ANSI.red;
    const sign = direction === 'UPPER' ? '+' : '-';
    console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${ANSI.bold}${ANSI.red}[CIRCUIT BREAKER]${ANSI.reset}  🚨 ${ANSI.bold}${ticker}${ANSI.reset} hit ${dirColor}${direction} LIMIT (${sign}${limitPct}%)${ANSI.reset} @ ₹${price} — Counter-liquidity required`);
  },

  circuitRelease: (ticker, price) => {
    if (isSilent) return;
    const timeStr = formatTime12H();
    console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${ANSI.bold}${ANSI.cyan}[CIRCUIT RELEASE]${ANSI.reset}  🛡️ ${ANSI.bold}${ticker}${ANSI.reset} circuit breaker released — Normal bid/ask trading resumed @ ₹${price}`);
  },

  market: (action, details) => {
    if (isSilent) return;
    const timeStr = formatTime12H();
    console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${ANSI.bold}${ANSI.cyan}[MARKET FLOOR]${ANSI.reset}    📢 ${ANSI.bold}${action}${ANSI.reset} — ${details}`);
  },

  checkpoint: (type, filename) => {
    if (isSilent) return;
    const timeStr = formatTime12H();
    console.log(`  ${ANSI.gray}${timeStr}${ANSI.reset}  ${ANSI.dim}${ANSI.gray}[CHECKPOINT]${ANSI.reset}       💾 ${type} state persisted cleanly (${filename})`);
  },

  writeDebugFile
};
