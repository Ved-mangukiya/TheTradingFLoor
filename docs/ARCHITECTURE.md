# SYSTEM ARCHITECTURE — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. High-Level Architecture Overview

**The Trading Floor Championship** is an authoritative, offline-first, client-server exchange simulation platform engineered for collegiate finance conclaves. It operates over closed campus Wi-Fi or local area networks (LAN) with **zero external internet connection required**.

### Pure Local LAN & Zero-CDN Invariant
- **Single Canonical Entry Point**: All roles (Host Master Control, Student Trader Desks, Stage Projector, Venue Sound Console, Winner Podium) connect to the single SPA served by Express from [`public/index.html`](../public/index.html) on `http://localhost:3000/` or `http://<LAN_IP>:3000/`.
- **Authoritative Server Execution**: All order routing, balance checks, brokerage fees, portfolio valuations, circuit breakers, and leaderboard tie-breakers execute strictly on the Node.js server (`server.js` + `server/*.js`).
- **Offline-First Zero-CDN**: Zero remote scripts, zero Google Fonts, and zero external stylesheets. All styling, SVG iconography, system fonts, Canvas 2D charts (`TFCharts`), and Web Audio API synthesis run locally from disk.

```
                      +---------------------------------------+
                      |           Node.js Server              |
                      |   Express HTTP (Port 3000)            |
                      |   WebSocket Engine (ws, 64KB cap)     |
                      |   Modular Engine (server/*.js)        |
                      +-------------------+-------------------+
                                          |
                     +--------------------+--------------------+
                     |                                         |
     Atomic Persistence (.tmp + rename)              Live In-Memory State
     ├── data/live_game_state.json                   ├── Companies Universe (activeTransitions[])
     ├── data/checkpoints/checkpoint_*.json (v3.0.0) ├── Teams, Cash, Holdings, Fees
     ├── data/universe_active.json                   ├── Executed Trades Ledger (UUID v4)
     ├── data/real_news_cache.json                   ├── Per-Day Fired News Idempotency Map
     └── logs/AUDIT_LOG_*.json & system_debug.log    └── Monotonic eventId & stateVersion
                     |                                         |
         +-----------+---------------------+-------------------+-----------+
         |                                 |                               |
+--------v---------+             +---------v--------+            +---------v--------+
|   Host Matrix    |             |   Trader Desks   |            | Stage Projector  |
|  (Control Hub)   |             |  (security_shield|            | & Sound / Winner |
+------------------+             +------------------+            +------------------+
```

---

## 2. Canonical Module Map

### Server Modules (`server.js` & `server/*.js`)
| Module | Primary Responsibility |
| :--- | :--- |
| [`server.js`](../server.js) | Express HTTP server, REST endpoints, WebSocket message router, 1000ms session/news clock, 1500ms market tick loop, checkpoint/recovery orchestration. |
| [`server/state_machine.js`](../server/state_machine.js) | `LOCKED_STATUSES`, `CANONICAL_STATUSES`, `syncDerivedStateFlags`, `canExecuteTrades`, `validateEventConfigPayload`, `validateActionEligibility`, `canTransitionTo`. |
| [`server/market_engine.js`](../server/market_engine.js) | `generateCryptoSeed`, Mulberry32 `createSeededRng`, `smoothstep`, Box-Muller `randomGaussian`, `clamp`, `initializeStockStochastics`, `computeMultiFactorStep`, `calculateOrderFlowImpact`. |
| [`server/accounting.js`](../server/accounting.js) | `calculateLeaderboard` (5-level tie-breaker), `calculateTeamInvestments`, `calculateMarketIndices` (`NIFTY_TF20` + 6 sectors), `calculateTeamSectorAllocations`. |
| [`server/news_scheduler.js`](../server/news_scheduler.js) | `getReadingWindowForDuration` (12s/18s/22s/25s) and `validateScheduleFeasibility` (>= 60s separation + end-of-day buffer). |
| [`server/persistence.js`](../server/persistence.js) | `DATA_DIR`, `CHECKPOINTS_DIR`, `LIVE_STATE_FILE`, `serializeSessions`, `restoreSessions`. |
| [`server/real_news_feed.js`](../server/real_news_feed.js) | CDATA-safe RSS parser (`parseRssFeed`), 20-equity matcher, sentiment scorer, 15-min `startAutoNewsSync`, `data/real_news_cache.json` fallback. |
| [`server/sanitizer.js`](../server/sanitizer.js) | `sanitizeCsvCell` (spreadsheet formula injection guard) and `sanitizeNewsEventForRole` (strips private `impacts` for non-Host roles). |
| [`server/logger.js`](../server/logger.js) | 12-hour ANSI terminal telemetry (`[BUY FILLED]`, `[SELL FILLED]`, `[CIRCUIT BREAKER]`, `[CIRCUIT RELEASE]`, `[BREAKING NEWS]`, `[DESK CONNECT]`, `[CHECKPOINT]`) + async `logs/system_debug.log`. |

### Client Modules (`public/`)
| Module | Primary Responsibility |
| :--- | :--- |
| [`public/index.html`](../public/index.html) | Single-page application shell for Host, Trader, Projector, Sound Console, and Winner Stage views. |
| [`public/app.js`](../public/app.js) | WebSocket client, role views, `TFCharts` Canvas 2D engine (Line/Area, Candlestick, OHLC Bar), 5-Stage Extra Edition broadcast, Web Audio synthesizer, action contract locks. |
| [`public/style.css`](../public/style.css) | Ivory luxury styling, responsive breakpoints, and 4:3/16:9 projector layouts. |
| [`public/js/state_guard.js`](../public/js/state_guard.js) | `StateGuard.shouldAcceptIncomingState` — enforces monotonic `stateVersion` per `eventId` to drop out-of-order HTTP/WS packets. |
| [`public/js/security_shield.js`](../public/js/security_shield.js) | True Zero-Data Blackout purge (`purgeSensitiveClientMemoryAndDom`), MutationObserver tamper guard (`startBlackoutTamperGuard`), Trader kiosk shortcut blocks, `SECURITY_TAMPER_EVENT` reporting. |

---

## 3. Authoritative Server State Machine

```mermaid
stateDiagram-v2
    [*] --> SETUP: Boot clean scenario
    SETUP --> STANDBY: HOST_SET_EVENT_LOCK / HOST_INITIALIZE_NEW_CHAMPIONSHIP
    STANDBY --> SETUP: HOST_UNLOCK_EVENT_CONFIG (before start)
    STANDBY --> SCHEDULED: HOST_SCHEDULE_EVENT
    SCHEDULED --> STANDBY: HOST_CANCEL_SCHEDULE
    STANDBY --> COUNTDOWN: HOST_RESUME_COUNTDOWN
    SCHEDULED --> COUNTDOWN: Scheduled clock reached
    STANDBY --> LIVE: HOST_START_EVENT_NOW
    SCHEDULED --> LIVE: HOST_START_EVENT_NOW
    COUNTDOWN --> LIVE: 3s countdown completes
    COUNTDOWN --> PAUSED: HOST_PAUSE / HOST_EMERGENCY_STOP
    LIVE --> PAUSED: HOST_PAUSE / HOST_EMERGENCY_STOP
    PAUSED --> COUNTDOWN: HOST_RESUME_COUNTDOWN
    PAUSED --> LIVE: HOST_START_EVENT_NOW
    LIVE --> DAY_COMPLETED: Clock expires or HOST_CONCLUDE_DAY
    PAUSED --> DAY_COMPLETED: HOST_CONCLUDE_DAY
    DAY_COMPLETED --> STANDBY: HOST_START_NEXT_DAY (currentDay < totalDays)
    DAY_COMPLETED --> CHAMPIONSHIP_CONCLUDED: HOST_CONCLUDE_CHAMPIONSHIP (final day)
    CHAMPIONSHIP_CONCLUDED --> WINNER_ANNOUNCEMENT: HOST_START_WINNER_PRESENTATION
    WINNER_ANNOUNCEMENT --> CHAMPIONSHIP_CONCLUDED: HOST_EXIT_WINNER_PRESENTATION / HOST_DISMISS_PODIUM
    SETUP --> RESET: HOST_RESET_ENTIRE_CHAMPIONSHIP
    STANDBY --> RESET: HOST_RESET_ENTIRE_CHAMPIONSHIP
    LIVE --> RESET: HOST_RESET_ENTIRE_CHAMPIONSHIP
    PAUSED --> RESET: HOST_RESET_ENTIRE_CHAMPIONSHIP
    DAY_COMPLETED --> RESET: HOST_RESET_ENTIRE_CHAMPIONSHIP
    CHAMPIONSHIP_CONCLUDED --> RESET: HOST_RESET_ENTIRE_CHAMPIONSHIP
    RESET --> STANDBY: HOST_SET_EVENT_LOCK / HOST_INITIALIZE_NEW_CHAMPIONSHIP
```

---

## 4. Atomic Persistence & Crash Recovery

All critical disk writes use compact JSON (`JSON.stringify(obj)` without pretty-print padding) written to a `.tmp` file and atomically swapped via rename to prevent partial-write corruption on power loss:

1. **Live State (`data/live_game_state.json`)**: `saveLiveGameState()` runs every **4 seconds** when `isStateDirty` is true (and immediately on critical transitions) using async `fs.promises.writeFile(tmpFile, ...)` + `fs.promises.rename(tmpFile, LIVE_STATE_FILE)`.
2. **Checkpoints (`data/checkpoints/checkpoint_*.json`)**: `createCheckpoint()` auto-runs every **120 seconds** while `status === 'LIVE' && !isPaused` (and manually via `HOST_CREATE_CHECKPOINT`). Writes `version: '3.0.0'` snapshots atomically to both the checkpoint `.tmp` and `live_game_state.json.tmp` before `fs.renameSync`.
3. **Audit Timeline (`logs/AUDIT_LOG_<timestamp>.json`)**: `flushAuditLogToDisk()` flushes `isAuditDirty` events every **5 seconds** via async `fs.writeFile(tmpAuditPath, ...)` + `fs.rename`.
4. **Universe (`data/universe_active.json`)**: `saveUniverseToDisk()` persists host-customized share definitions in live mode.
5. **Startup Recovery**: On boot (non-test mode), `restoreLiveGameState()` restores `gameState`, `companies`, `teams`, `executedTrades`, `newsEvents`, `traderUsers`, and `activeSessions`. Active `LIVE` sessions recover safely into `PAUSED` (`pauseMode: 'RECOVERY'`), while `SETUP`, `STANDBY`, `DAY_COMPLETED`, and `CHAMPIONSHIP_CONCLUDED` preserve their stopped state.

---

## 5. Automated Verification (`npm run test:all`)

Four self-contained suites validate the platform (195 assertions total):
1. [`tests/test_unified_master_flow.js`](../tests/test_unified_master_flow.js) (36 assertions) — Pre-auth gating, setup lock, role isolation, countdown, 10 bps fee math, 200ms debounce, directional circuit breakers, multi-day carry-over, finale, and reset.
2. [`tests/test_chunk2_state_machine.js`](../tests/test_chunk2_state_machine.js) (5 assertions) — `StateGuard` monotonicity, countdown emergency stops, clock preservation, post-reset wizard gating.
3. [`tests/test_chunk3_ui_and_overlays.js`](../tests/test_chunk3_ui_and_overlays.js) (90 assertions) — Unique DOM IDs, setup input parity, overlay mutual exclusion, persistent 8-card projector slot reuse, audio idempotency.
4. [`tests/test_chunk4_action_contracts.js`](../tests/test_chunk4_action_contracts.js) (64 assertions) — `applyActionContractLock` / `releaseActionContractLock`, double-click shields, 5000ms safety timeout, `ACTION_REJECTED` unlocking.
