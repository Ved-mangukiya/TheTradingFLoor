# DAILY LEADERBOARD & MULTI-DAY SNAPSHOT MECHANICS (v3.0.0)

## 1. Overview
The Trading Floor Championship operates as a multi-day championship (default 3 days, configurable 1–10 days). At the end of each competition day, trading concludes cleanly, official closing prices are frozen, and an immutable daily snapshot is stored.

---

## 2. Daily Closing & Finalization Protocol

### Step 1: Day Conclusion (`HOST_CONCLUDE_DAY` / `HOST_FINALIZE_DAY` / Auto-Clock Expiry)
- When `elapsedSeconds >= dayDurationSeconds` or the host clicks **🔔 Conclude Day N**, `concludeCurrentDay()` in `server.js` transitions the market to `status = 'DAY_COMPLETED'` (`isPaused = false`, `pauseMode = 'NONE'`).
- Pending orders are rejected because `canExecuteTrades()` requires `status === 'LIVE'`.
- Broadcasts `bell_close` audio cue alongside `DAY_CONCLUDED` and `DAY_FINALIZED` WebSocket frames.

### Step 2: Immutable Snapshot Generation (`gameState.dailyLeaderboards['day_' + day]`)
1. **Closing Price Freeze**: Captures `closingPrices` for all active universe stocks and archives them under `gameState.dailyClosingPrices['day_' + day]`.
2. **Daily & Cumulative Valuation**:
   $$\text{Closing Portfolio Value} = \text{Cash in Hand} + \sum (\text{Holdings}_i \times \text{Closing Price}_i)$$
   $$\text{Daily P\&L} = \text{Closing Portfolio Value} - \text{Day Opening Valuation}$$
   $$\text{Cumulative P\&L} = \text{Closing Portfolio Value} - \text{Starting Capital}$$
3. **Rank & Delta Computations**:
   - Teams are sorted descending by closing portfolio value.
   - Rank delta compares Day $N$ rank against Day $N-1$ rank (`RANK_SURGE` prompts in `generateAnchorCommentary()`).
4. **Persistence & Protected REST Access**:
   - Stored in `gameState.dailyLeaderboards['day_' + day]` and persisted in `data/live_game_state.json` and checkpoints.
   - Accessible via **`GET /api/daily-snapshot/:day`**, protected by `requireRole(['HOST', 'PROJECTOR'])` (`X-Session-Token`, `403 Forbidden` if unauthorized) and `rejectDuringBlackout` (`423 Locked` during `BLACKOUT` / `EMERGENCY_HALT`).

---

## 3. Daily Leaderboard vs. Cumulative Leaderboard

| Feature | Daily Leaderboard | Cumulative Leaderboard |
| :--- | :--- | :--- |
| **Scope** | Performance within a single trading day | Total performance from Day 1 start |
| **Benchmark** | Day Opening Valuation (`dayOpeningValuation`) | Original Starting Capital (default ₹5,00,000) |
| **Access** | `GET /api/daily-snapshot/:day` (Host / Projector) | Live `TICK_UPDATE` leaderboard, `GET /api/export/standings` (Host CSV), `GET /api/results-snapshot` (Host JSON) |
| **Display** | `#traderDayCompletedOverlay`, `#projDayCompletedBanner`, Hub 4 Day Lifecycle | Trader desk, Host Hub 3, Projector `SCENE_LEADERBOARD` (1–16 adaptive) |

---

## 4. Preserving Cumulative Integrity Across Days & Finalization
- **Advancing Day (`HOST_NEXT_DAY` / `HOST_START_NEXT_DAY`)**:
  - Does **NOT** reset cash balances, stock holdings, or historical trade logs.
  - Carries forward cash and holdings at previous day closing prices, clears circuit halts, increments `currentDay`, and opens in `STANDBY` ready for **▶ Resume 3-2-1**.
- **Final Day Gate (`HOST_CONCLUDE_CHAMPIONSHIP` / `HOST_FINALIZE_CHAMPIONSHIP`)**:
  - Concluding the final day (`currentDay >= totalDays`) sets `status = 'DAY_COMPLETED'` and requires explicit host finalization (`CHAMPIONSHIP_CONCLUDED`) before launching the 6-scene winner ceremony (`WINNER_ANNOUNCEMENT`).
