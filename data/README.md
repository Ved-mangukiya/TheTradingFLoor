# `data/` — JSON Datasets, Persistence & Recovery Schemas (v3.0.0)

This directory stores the static scenarios, active runtime universe, cached real-world financial news, live atomic crash-recovery state, and point-in-time checkpoints for **The Trading Floor Championship**.

---

## 1. Files & Directories Overview

| Path | Mode / Lifecycle | Purpose |
| :--- | :--- | :--- |
| `scenario_live.json` | Read-only baseline | Official production tournament baseline (20 NSE equities, 12 seeded news events, 3 days × 1800s, ₹5,00,000 starting cash). |
| `scenario_test.json` | Read-only test sandbox | Lightweight 8-company, 2-news-event sandbox (1 day × 600s) used exclusively by automated test suites (`server.js test`). |
| `universe_active.json` | Mutable in `live` mode | Persists Host Market Builder edits (custom companies, enabled/disabled flags, lot presets, beta, volatility). Protected from writes when `activeScenarioMode === 'test'` or `NODE_ENV === 'test'`. |
| `real_news_cache.json` | Auto-refreshed cache | Offline disk cache populated by `server/real_news_feed.js` every 15 minutes when online so campus events without WAN still have real headlines and verified cache ages. |
| `live_game_state.json` | Atomic runtime state | Auto-saved every 4s (and on critical transitions) using asynchronous `.tmp` write + `fs.promises.rename`. Enables automatic crash recovery on server restart. |
| `checkpoints/` | Rolling & manual backups | Stores periodic 120s auto-checkpoints and named manual Host checkpoints (`HOST_CREATE_CHECKPOINT`). |

---

## 2. v3.0.0 JSON Schemas

### `scenario_live.json` & `scenario_test.json`
Top-level keys:
- `scenario_metadata`:
  - `title`, `subtitle`, `institution`
  - `total_days` (default `3` live / `1` test)
  - `day_duration_seconds` (default `1800` live / `600` test)
  - `starting_cash` (`500000`)
  - `tick_interval_ms` (`1500`)
  - `circuit_breaker_percent` (`20`)
- `companies`: Array of equity definitions (see `universe_active.json` fields below).
- `news_events`: Array of pre-seeded scheduled wire events (`event_id`, `day`, `trigger_second`, `reading_duration_sec`, `headline`, `simple_explanation`, `type`, `impacts`).

### `universe_active.json`
Top-level JSON array of 20+ company objects. Each record contains:
- **Identity**: `ticker`, `name`, `sector`, `exchange` (`NSE`), `currency` (`INR`)
- **Pricing & Execution**: `base_price`, `lot_presets`, `min_price`, `max_price`, `isEnabled`
- **Host-Private Stochastics**: `beta`, `volatility_factor` (stripped from non-Host WebSocket payloads)
- **Provenance & Fundamentals**: `reference_source`, `reference_timestamp`, `fundamentals` (market cap, P/E, EPS, 52-week high/low, etc.)

### `real_news_cache.json`
Top-level object persisted by `server/real_news_feed.js`:
- `savedAt`: ISO-8601 timestamp when written to disk
- `lastSyncTime`: ISO-8601 timestamp of last successful RSS sync
- `provider`: Feed provider name (e.g., `"Google News Official Financial RSS"`)
- `count`: Number of cached articles
- `articles`: Deduplicated array of articles with `id`, `title`, `source`, `publishedAt`, `link`, `tickers`, `sentiment`, and estimated impact metadata

### `live_game_state.json` & `checkpoints/*.json`
Serialized state snapshot containing:
- `savedAt`, `activeScenarioMode`
- `gameState` (4D state fields: `status`, `pauseMode`, `currentDay`, `totalDays`, `presentationState`, monotonic `stateVersion`, `eventId`, `configLocked`, `dailyLeaderboards`, `winnerData`, `audioSettings`, `projectorState`)
- `companies` (including `currentPrice`, `dayOpenPrice`, `dayHigh`, `dayLow`, `isHalted`, `haltDirection`, `history`, `multiDayHistory`, `historyByDay`)
- `teams`, `executedTrades` (with RFC 4122 UUIDs & `seq`), `tradeSeqCounter`, `newsEvents`, `traderUsers`, and `activeSessions` (`server/persistence.js`).

> **Recovery Invariant**: Restoring from `live_game_state.json` or `checkpoints/` preserves legitimate stopped states (`SETUP`, `STANDBY`, `DAY_COMPLETED`, `CHAMPIONSHIP_CONCLUDED`) and sets `pauseMode = 'RECOVERY'` (`isPaused = true`) if trading was active, waiting for the Host to press `▶ Resume 3-2-1`.
