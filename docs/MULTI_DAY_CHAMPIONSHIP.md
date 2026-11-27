# MULTI-DAY CHAMPIONSHIP LIFECYCLE & PORTFOLIO SCORING MODEL (v3.0.0)

## 1. Overview

**The Trading Floor Championship** supports multi-day tournaments (`totalDays` configurable from `1` to `10`, default `3`) with continuous overnight portfolio carry-over, isolated daily rankings, and cumulative championship standings.

---

## 2. Capital & Holdings Carry-Over (`HOST_START_NEXT_DAY`)

When the Host triggers `HOST_NEXT_DAY` / `HOST_START_NEXT_DAY` (requires `gameState.status === 'DAY_COMPLETED'` and `currentDay < totalDays`):
1. **Day Advancement**: `currentDay` increments, `elapsedSeconds` resets to `0`, `status` transitions to `'STANDBY'` (`isPaused = true`, `pauseMode = 'NONE'`), `firedNewsEventsPerDay` is cleared, and scheduled news for the new day is armed.
2. **Stock Continuity & History Archiving**:
   - Completed day intraday curves are archived into `stock.historyByDay['day_' + oldDay]` (`openPrice`, `closePrice`, `highPrice`, `lowPrice`, `history`).
   - `previousClosePrice`, `dayOpenPrice`, `dayHigh`, and `dayLow` roll forward to `currentPrice`; `isHalted`, `haltDirection`, and `activeTransitions` clear; a day-boundary point (`isDayBoundary: true`) is appended to `multiDayHistory`.
3. **100% Portfolio Carry-Over**: Teams retain their exact `cash`, `holdings`, `avgBuyPrice`, `realizedPnl`, `tradeCount`, `totalFeesPaid`, and `equityHistory`.
4. **Authoritative `dayOpeningPortfolioValue` (Includes Disabled Stocks)**:
   For each team, `server.js` iterates across **all** `companies` (including disabled stocks where `isEnabled === false`) to establish the new day's opening valuation baseline:
   $$\text{dayOpeningPortfolioValue} = \operatorname{round}\left(\text{cash} + \sum_{c \in \text{companies}} (\text{holdings}[c.\text{ticker}] \times c.\text{currentPrice}),\; 2\right)$$
   Similarly, `calculateLeaderboard()` and `concludeCurrentDay()` value all held shares across `companies` so teams are never penalized if a held stock is later disabled.

---

## 3. Dynamic Tournament Extension (`HOST_ADD_DAY`)

When the Host triggers `HOST_ADD_DAY` (permitted while `!gameState.isConcluded` and `totalDays < 10`):
1. Increments `gameState.totalDays`.
2. Calls `extendNewsPlanForDay(gameState.totalDays)` to generate balanced news for the added day.
3. Calls `syncDerivedStateFlags(gameState)`, recomputing `isFinalDayCompleted = (status === 'DAY_COMPLETED' && currentDay >= totalDays)` and bumping `stateVersion` so `HOST_NEXT_DAY` becomes eligible even if the prior final day was already in `DAY_COMPLETED`.
4. Broadcasts `DAY_ADDED`, `EVENT_DAYS_UPDATED`, and an updated tick.

---

## 4. Isolated Daily vs. Cumulative P&L (`concludeCurrentDay`)

On clock expiration (`elapsedSeconds >= dayDurationSeconds`) or manual `HOST_CONCLUDE_DAY` / `HOST_FINALIZE_DAY`:
- **Daily P&L & Ranking (`rankings` / `dailyRankings`)**:
  - `prevClosingValue` comes from `dailyLeaderboards['day_' + (day - 1)].rankings` (`closingPortfolioValue`) or `t.dayOpeningPortfolioValue || startingCash`.
  - $\text{Daily P\&L} = V_{\text{close}} - V_{\text{open}}$, $\text{Daily Return \%} = \frac{V_{\text{close}} - V_{\text{open}}}{V_{\text{open}}} \times 100$.
  - `dailyRankings` is sorted strictly by `dailyPnl` desc -> `dailyReturnPct` desc -> `cash` desc -> `tradeCount` asc, with `rankDelta = prevRank - dayRank`.
- **Cumulative P&L & Ranking (`cumulativeRankings`)**:
  - Calculated by `calculateLeaderboard()` against `t.startingCash` ($\text{Net Worth} - \text{StartingCash}$).
- **Explicit Final-Day Review**: On `currentDay >= totalDays`, `concludeCurrentDay()` sets `status = 'DAY_COMPLETED'` (`isPaused = false`) and emits `FINAL_DAY_COMPLETED` (`requiresExplicitFinalization: true`) without auto-concluding, requiring explicit `HOST_CONCLUDE_CHAMPIONSHIP`.
- **Snapshot Storage**: Locked in `gameState.dailyLeaderboards['day_' + day]` and `gameState.dailyClosingPrices['day_' + day]`, accessible via `GET /api/daily-snapshot/:day` (`HOST` / `PROJECTOR` only).
