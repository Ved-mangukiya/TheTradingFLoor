# DATA MODEL SPECIFICATION — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This document defines the exact runtime schemas used across `server.js`, `server/*.js`, WebSocket payloads, and v3.0.0 checkpoint files.

---

## 1. User & Session Model

```typescript
type UserRole = 'HOST' | 'TRADER' | 'PROJECTOR' | 'SOUND_CONSOLE' | 'WINNER_DISPLAY';

interface UserRecord {
  username: string;       // e.g. "host", "projector", "sound", "winner", "team1"
  password: string;       // Active password or ephemeral PIN (when SECURE_PINS=1)
  altPassword?: string | null;
  role: UserRole;
  id: string;             // "host", "PROJECTOR", "SOUND_CONSOLE", "WINNER_DISPLAY", "team_1"
  name: string;
  members?: string;
}

interface ActiveSession {
  token: string;          // 32-char hex token (crypto.randomBytes(16).toString('hex'))
  role: UserRole;
  id: string;
  name: string;
  username: string;
  members: string;
  lastOrderAt: number;
  lastOrderAtByTicker: Record<string, number>;
}
```

---

## 2. Global Competition State (`gameState`)

```typescript
type CanonicalStatus =
  | 'SETUP'
  | 'RESET'
  | 'STANDBY'
  | 'SCHEDULED'
  | 'COUNTDOWN'
  | 'LIVE'
  | 'PAUSED'
  | 'DAY_COMPLETED'
  | 'CHAMPIONSHIP_CONCLUDED'
  | 'WINNER_ANNOUNCEMENT';

type PauseMode = 'NONE' | 'VISIBLE_FROZEN' | 'BLACKOUT' | 'EMERGENCY_HALT' | 'RECOVERY';

interface GameState {
  eventId: string;                    // "EVT_<timestamp>_<rand>"
  stateVersion: number;               // Monotonic counter incremented by syncDerivedStateFlags()
  isReset: boolean;
  resetMessage: string | null;
  title: string;
  subtitle: string;
  institution: string;
  status: CanonicalStatus;
  configLocked: boolean;
  startMode: 'IMMEDIATE' | 'SCHEDULED' | 'MANUAL';
  scheduledStartTime: string | null;  // ISO string when SCHEDULED
  pausePolicy: 'TRADING_TIME' | 'ELAPSED_TIME';
  currentDay: number;
  totalDays: number;                  // 1..10 (default 3)
  dayDurationSeconds: number;         // 60..14400 (default 1800)
  startingCash: number;               // 1,000..100,000,000 (default 500000)
  elapsedSeconds: number;
  isPaused: boolean;                  // True unless status is LIVE or DAY_COMPLETED
  isTradingOpen?: boolean;            // Derived: LIVE && !isPaused && !isConcluded && !activeCountdown
  isFinalDayCompleted?: boolean;      // Derived: DAY_COMPLETED && currentDay >= totalDays
  pauseMode: PauseMode;
  pauseStartedAt: number | null;      // Epoch ms
  totalShiftOffsetSeconds: number;
  tickIntervalMs: number;             // Default 1500
  circuitBreakerPercent: number;      // 5..50 (default 20)
  transactionFeeBps: number;          // 0..200 (server init 0; Setup UI preset 0/5/10/20 bps)
  riskProfile?: 'CONSERVATIVE' | 'BALANCED' | 'HIGH_OPPORTUNITY' | 'CUSTOM';
  opportunityMultiplier?: number;     // 0.75 | 1.0 | 1.45
  activeNewsFlash: NewsRecord | null;
  newsHistory: NewsRecord[];
  isConcluded: boolean;
  podiumDismissed: boolean;
  isAutomaticEnd?: boolean;
  concludedReason?: 'TIMER_EXPIRY' | 'MANUAL_HOST_ACTION';
  winnerData: Record<string, unknown> | null;
  activeCountdown: {
    id: string;
    type: 'RESUME';
    seconds: number;
    startServerTimeMs: number;
    targetServerTimeMs: number;
    totalDurationMs: number;
  } | null;
  finalResultsSnapshot: Record<string, unknown> | null;
  marketIndices: Array<Record<string, unknown>>;
  dailyLeaderboards: Record<string, unknown>;   // key: "day_1", "day_2", ...
  dailyClosingPrices: Record<string, Record<string, number>>;
  projectorState: {
    mode: string;
    currentScene: string;
    sceneDurationSeconds: number;
    isWinnerActive: boolean;
    winnerScene: string;
    boardPage?: number;
    isBoardPaused?: boolean;
    updatedAt: string;
  };
  presentationState: {
    active: boolean;
    scene: string;
    currentScene?: string;
    rawScene?: string;
    currentTeamIndex: number;
    revealedRanks: number[];
    updatedAt: string;
  };
  audioSettings: {
    masterEnabled: boolean;
    masterVolume: number;
    categories: { lifecycle: boolean; news: boolean; alerts: boolean; presentation: boolean };
    muted: boolean;
  };
}
```

---

## 3. Company & Share Universe Model (`company`)

```typescript
interface ActiveSmoothstepTransition {
  startPrice: number;
  targetPrice: number;
  startTimeMs: number;
  startTimeStr: string;
  durationMs: number;
  lastS: number;                      // Last evaluated smoothstep value in [0, 1]
  shockPct: number;
  headline: string;
  preNewsHistory: Array<{ time: number; day: number; price: number }>;
}

interface CompanyShare {
  ticker: string;
  name: string;
  sector: string;
  exchange?: string;
  currency?: string;
  base_price: number;
  currentPrice: number;
  dayOpenPrice: number;
  previousClosePrice: number;
  dayHigh: number;
  dayLow: number;
  week52High: number;
  week52Low: number;
  isNew52WHigh: boolean;
  isNew52WLow: boolean;
  lot_presets: number[];
  beta: number;                       // Stripped from non-HOST broadcasts
  volatility_factor: number;          // Stripped from non-HOST broadcasts
  min_price: number;
  max_price: number;
  isEnabled: boolean;
  isHalted: boolean;
  haltDirection: 'UPPER' | 'LOWER' | 'MANUAL' | null;
  circuitCooldownUntilEpoch?: number; // 45,000ms stabilization cooldown after release
  trendPhase: number;
  trendFreq: number;
  sentimentBias: number;
  activeTransitions: ActiveSmoothstepTransition[];
  history: Array<{ time: number; day: number; price: number }>; // Capped at 360 points (180 in tick)
  multiDayHistory: Array<{
    time: number;
    cumulativeTime: number;           // ((day - 1) * dayDurationSeconds) + elapsedSeconds
    day: number;
    price: number;
    isDayBoundary?: boolean;
  }>;                                 // Capped at 1080 points (540 in tick)
  historyByDay: Record<string, {
    day: number;
    openPrice: number;
    closePrice: number;
    highPrice: number;
    lowPrice: number;
    history: Array<{ time: number; day: number; price: number }>;
  }>;
  fundamentals?: {
    summary?: string;
    face_value?: number;
    high_52w?: number;
    low_52w?: number;
    pe_ratio?: number;
    debt_to_equity?: number;
    dividend_yield?: string;
    market_cap?: string;
  };
}
```

---

## 4. Team & Portfolio Model (`team`)

```typescript
interface EquityPoint {
  time: number;
  day: number;
  netWorth: number;
  value: number;
}

interface TeamRecord {
  id: string;                         // "team_1"
  username: string;                   // "team1"
  name: string;
  members: string;
  cash: number;
  startingCash: number;
  dayOpeningPortfolioValue: number;   // Includes all held shares (even disabled stocks)
  holdings: Record<string, number>;   // ticker -> integer share quantity
  avgBuyPrice: Record<string, number>;
  realizedPnl: number;
  tradeCount: number;
  totalFeesPaid: number;
  lastTradeTime: string | null;       // Locale time string of last execution
  lastOrderAt?: number;
  lastOrderAtByTicker?: Record<string, number>;
  equityHistory: EquityPoint[];       // Sampled every 15s, capped at 240 points
  connected: boolean;                 // Live WebSocket attachment flag
}
```

---

## 5. Trade Execution Record (`tradeRecord`)

```typescript
interface TradeRecord {
  tradeId: string;        // RFC 4122 v4 UUID via crypto.randomUUID()
  seq: number;            // Monotonic integer trade sequence
  timestamp: string;      // Locale time string
  exactIso: string;       // ISO 8601 timestamp
  day: number;
  second: number;
  teamId: string;
  teamName: string;
  type: 'BUY' | 'SELL';
  ticker: string;
  quantity: number;       // Positive integer (1..1,000,000)
  price: number;
  grossValue: number;     // quantity * price
  fee: number;            // round(grossValue * feeBps / 10000, 2)
  totalImpact: number;    // BUY: grossValue + fee | SELL: grossValue - fee
  cashBefore: number;
  cashAfter: number;
  isLiquidation?: boolean;// True when emitted by LIQUIDATE_ALL
}
```

---

## 6. News Record (`newsRecord`)

```typescript
interface NewsRecord {
  id: string;
  event_id: string;
  day: number;
  second: number;
  type: string;                       // 'SECTOR' | 'MACRO' | 'RUMOR' | 'FACT_CHECK' | 'REAL_WORLD_NEWS' | ...
  headline: string;
  simple_explanation: string;
  sentiment: string;
  trafficLightBadge: string;
  phase: 'SCHEDULED' | 'READING' | 'REACTING' | 'COMPLETED';
  readingDurationSec: number;         // 0 for immediate shocks; 12/18/22/25 for adaptive window
  reactionStartSecond: number;
  reactionStartEpochMs: number;       // publishedEpochMs + readingDurationSec * 1000
  reactionEndEpochMs: number;         // reactionStartEpochMs + transitionSec * 1000
  impacts: Record<string, unknown>;   // Stripped from all non-HOST broadcasts
  timestamp: string;
  publishedWallClock: string;
  publishedTimestamp: string;
  publishedEpochMs: number;
}
```

---

## 7. Checkpoint Snapshot Schema (`checkpoint`)

Written atomically by `createCheckpoint()` in `server.js` to `data/checkpoints/checkpoint_Day{D}_{Sec}s_{label}_{timestamp}.json` and `data/live_game_state.json`:

```typescript
interface CheckpointSnapshot {
  version: '3.0.0';                   // Backward-compatible with 2.0.0 restore
  savedAt: string;                    // ISO 8601
  label: string;                      // 'auto' | 'manual' | custom label
  activeScenarioMode: 'live' | 'test';
  gameState: GameState;
  companies: CompanyShare[];
  teams: Record<string, TeamRecord>;
  executedTrades: TradeRecord[];
  tradeSeqCounter: number;
  newsEvents: Array<Record<string, unknown>>;
  traderUsers: Record<string, UserRecord>;
  activeSessions: ActiveSession[];    // Serialized via server/persistence.js
}
```
