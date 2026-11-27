# RESET, RESTART & RECOVERY PROTOCOLS (v3.0.0)

## 1. Operation Matrix

| Operation | Trigger | State After | Sessions & Data Effect |
| :--- | :--- | :--- | :--- |
| **Reset Event** | `HOST_RESET_ENTIRE_CHAMPIONSHIP` (`"RESET"`) | `RESET` (`configLocked = false`, Day 1) | Deletes `live_game_state.json`, generates new `eventId`, invalidates `TRADER` sessions, resets teams/companies/news/trades. |
| **Initialize New Event** | `HOST_INITIALIZE_NEW_CHAMPIONSHIP` | `STANDBY` (`configLocked = true`, Day 1) | Clears `executedTrades`, resets companies & `activeTransitions[]`, builds new team roster, generates fresh news plan. |
| **Crash Recovery** | Boot with `data/live_game_state.json` | `PAUSED` (`pauseMode: 'RECOVERY'`) or preserved `DAY_COMPLETED` | Restores teams, holdings, prices, trades, news idempotency, and sessions. |
| **Restore Checkpoint** | `HOST_RESTORE_CHECKPOINT` / `POST /api/restore` | `PAUSED` (`pauseMode: 'RECOVERY'`) or preserved `DAY_COMPLETED` | Reverts state atomically, preserves active `wss.clients` sessions, emits `MARKET_RESTORED`. |

---

## 2. Full Championship Reset (`HOST_RESET_ENTIRE_CHAMPIONSHIP`)

1. **Confirmation Guard**: Requires `confirmation` matching `'RESET'`, `'RESET CHAMPIONSHIP'`, or `'RESET THE ENTIRE CHAMPIONSHIP'`.
2. **Timer & File Purge**: Cancels `activeCountdownTimer` and deletes `data/live_game_state.json` so a reboot cannot resurrect the wiped event.
3. **New Event Identity & Session Invalidation**:
   - Generates a fresh `gameState.eventId`, increments `stateVersion`, sets `isReset = true`, `status = 'RESET'`, `configLocked = false`.
   - Clears `activeSocketByTeamId`, deletes all `TRADER` tokens from `sessions`, nulls `client.session` on connected `TRADER` sockets, and sends `SESSION_EXPIRED` alongside `CHAMPIONSHIP_RESET` and `PUBLIC_EVENT_STATUS`.
4. **Deep History & Entity Reset**:
   - **Trades & News**: Clears `executedTrades.length = 0`, `tradeSeqCounter = 0`, `firedNewsEventsPerDay.clear()`, resets all `newsEvents` (`triggered = false`, `cancelled = false`, `phase = 'SCHEDULED'`, `impactsApplied = false`), and clears `newsHistory`, `dailyLeaderboards`, `dailyClosingPrices`, `finalResultsSnapshot`.
   - **Teams**: Resets `cash`, `startingCash`, `dayOpeningPortfolioValue`, `holdings`, `avgBuyPrice`, `realizedPnl`, `tradeCount`, `totalFeesPaid`, `lastTradeTime`, `equityHistory = []`, and `connected = false`.
   - **Companies**: Resets `currentPrice`, `dayOpenPrice`, `previousClosePrice`, `dayHigh`, `dayLow`, `week52High`/`week52Low`, `isNew52WHigh`/`isNew52WLow`, `isHalted`, `haltDirection`, `activeTransitions = []`, `circuitCooldownUntilEpoch = 0`, and `createInitialStockHistory(base, 1)` (`history`, `multiDayHistory`, `historyByDay = {}`).
   - Re-seeds `serverSimulationSeed`, re-initializes stochastics, and runs `syncDerivedStateFlags(gameState)`.

---

## 3. New Championship Initialization (`HOST_INITIALIZE_NEW_CHAMPIONSHIP`)

Guarded by `validateActionEligibility` (blocked if `LIVE`, `COUNTDOWN`, `elapsedSeconds > 0`, or `currentDay > 1`) and `validateEventConfigPayload`:
- Applies tournament parameters, locks setup (`status = 'STANDBY'`, `configLocked = true`), clears `executedTrades`, resets all companies (including `createInitialStockHistory` and `activeTransitions = []`), configures teams (`equityHistory = []`, `totalFeesPaid = 0`, `lastTradeTime = null`, `dayOpeningPortfolioValue = teamCash`), generates a fresh auto news plan (`firedNewsEventsPerDay.clear()`), re-seeds `serverSimulationSeed`, persists via `saveUniverseToDisk()` + `saveLiveGameState(true)`, and replies with `CHAMPIONSHIP_INITIALIZED_SUCCESS`.

---

## 4. Client Handling (`SESSION_EXPIRED`, `CHAMPIONSHIP_RESET`) & Projector Slot Preservation

### 4.1 `SESSION_EXPIRED` & `CHAMPIONSHIP_RESET` in [`public/app.js`](../public/app.js)
- **`SESSION_EXPIRED`**: Releases all action contract locks (`releaseAllActionLocks()`) and invokes `logoutTerminal()`, which removes `ttf_session_token` from `sessionStorage`, resets `sessionToken`, `currentRole`, `isLoggedIn`, and `teamEquityHistory`, hides all overlays/modals, and returns to the login view.
- **`CHAMPIONSHIP_RESET`**: Plays `bell_close`, cancels any countdown, closes all open modals/overlays, clears `ttf_setup_draft`, updates `currentEventId` and `currentEventStateVersion`, and routes by role:
  - `TRADER`: Displays `#clientResetModal` with the reset notice and clears `ttf_session_token` / `tf_session_token` from both `sessionStorage` and `localStorage`.
  - `HOST`: Switches to the Setup Hub (`switchHostTab('event')`, `switchSetupSection('details')`) and re-renders setup sections.
  - `PROJECTOR`: Runs `cleanupProjectorPaginationTimers()`, resets `currentProjectorBoardPage = 1`, clears `companies`/`leaderboard`, and calls `renderProjectorView(latestState)`.

### 4.2 Persistent Projector Slot Preservation
[`public/index.html`](../public/index.html) defines 8 fixed card containers (`#projCardSlot_0`..`#projCardSlot_7` with dedicated `<canvas id="projCanvasSlot_0..7">`) inside `#projSceneMarketBoard`.
- During live ticks, `renderProjectorMarketBoard()` updates the 8 persistent slots **in place** without destroying DOM nodes or Canvas contexts.
- When `eventId` changes (e.g. after a reset and re-initialization) in `handleStateUpdate()`, `public/app.js` resets `currentProjectorBoardPage = 1`, cleans up pagination timers, and hides `#projCardSlot_0`..`#projCardSlot_7` via `.classList.add('hidden')` rather than removing the slot elements—preserving the persistent slot nodes and Canvas elements cleanly for the new event.
