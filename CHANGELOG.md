# CHANGELOG — THE TRADING FLOOR CHAMPIONSHIP

All notable changes to **The Trading Floor Championship** platform are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

**Author & System Architect**: Ved Mangukiya (SSASIT)  
**Repository**: `TheTradingFLoor`  
**Architecture**: Offline-First Zero-CDN Node.js WebSocket Trading Arena Engine

---

## [3.0.0] - 2026-11-27

### Added
- **Modular 8-Engine Backend Architecture (`server/*.js`)**:
  - Extracted core exchange responsibilities from `server.js` into 8 dedicated modules: `state_machine.js`, `market_engine.js`, `accounting.js`, `news_scheduler.js`, `persistence.js`, `real_news_feed.js`, `sanitizer.js`, and `logger.js`.
- **Server-Private Mulberry32 PRNG & Multi-Factor Price Engine (`server/market_engine.js`)**:
  - Replaced `Math.random()` price walks with a cryptographically seeded Mulberry32 PRNG (`generateCryptoSeed()`, `createSeededRng()`) kept strictly private on the server.
  - Added randomized per-run intraday wave phases (`initializeStockStochastics`) and 5-factor log-return evolution (`computeMultiFactorStep`: market systemic, sector correlated, idiosyncratic Gaussian, cyclical wave, and mean reversion).
- **4-Dimensional Authoritative State Machine (`server/state_machine.js`)**:
  - Unified orthogonal state dimensions (`status`, `pauseMode`, `currentDay`/`totalDays`, `presentationState`) through `syncDerivedStateFlags(gs)` with monotonic `stateVersion` increments and centralized `validateActionEligibility` / `canExecuteTrades` gates.
- **Balanced 30-Template News Deck & 5-Stage Studio Broadcast**:
  - Expanded `NEWS_TEMPLATE_LIBRARY` to 30 balanced templates across 4 archetypes: 9 Bullish Catalysts, 9 Bearish Shocks, 6 Mixed/Sector Rotation events, and 6 paired Rumor vs. Fact-Check Twists, shuffled per event using the server-private Mulberry32 PRNG.
  - Built a 5-stage broadcast experience: role-routed `#projNewsBroadcastOverlay` (circular SVG countdown ring, stage transitions, live top-movers split view), non-blocking `#traderNewsWireRibbon` with sector filter shortcut, and a 3-layer Web Audio studio broadcast stinger (`playBroadcastNewsStinger` + `playStudioWoodblockTick`).
- **True Zero-Data Blackout & Client Security Shield (`public/js/security_shield.js`)**:
  - Server `getSanitizedPublicState()` physically strips `companies`, `marketIndices`, `teamSectorAllocations`, `newsHistory`, `activeNewsFlash`, `leaderboard`, `portfolio`, `teamTrades`, `dailyLeaderboards`, `winnerData`, and `finalResultsSnapshot` for non-Host roles whenever `pauseMode` is `BLACKOUT` or `EMERGENCY_HALT`.
  - Added `public/js/security_shield.js` (`purgeSensitiveClientMemoryAndDom`, `startBlackoutTamperGuard`, Kiosk anti-tamper listeners) to wipe RAM/DOM/canvas pixel buffers, mask balances, block DevTools/print/save shortcuts for `TRADER` desks, rebuild tampered `#blackoutOverlay` nodes via `MutationObserver`, and emit `SECURITY_TAMPER_EVENT` alerts to the Host Security Feed.
  - Added [`tools/Launch_Trader_Kiosk.bat`](tools/Launch_Trader_Kiosk.bat) for locked Chrome/Edge lab PC kiosks and `SECURE_PINS=1` / `HOST_PIN` / `PROJECTOR_PIN` / `SOUND_PIN` / `WINNER_PIN` timing-safe boot credentials (`crypto.timingSafeEqual` + per-IP login rate limiter).
- **Real-World Live Financial News Engine & Offline Disk Cache (`server/real_news_feed.js`)**:
  - Integrated Indian Equities RSS fetching (Google News Financial RSS) with 20-ticker keyword matching, bullish/bearish sentiment lexicon, 15-minute background auto-sync, and persistent disk caching in `data/real_news_cache.json` with transparent cache-age reporting.
- **High-Resolution Multi-Type Canvas Charting (`TFCharts`) & Executive Terminal Telemetry**:
  - Added 1-click toggling between Line/Area, Japanese Candlestick, and Classic OHLC Bar charts in `#fullChartModal` with Intraday vs. Multi-Day filtering.
  - Added ANSI executive boot banner, live matching stream (`[BUY FILLED]`, `[SELL FILLED]`, `[CIRCUIT BREAKER]`, `[BREAKING NEWS]`, `[DESK CONNECT]`), and Host Hub 3 All Teams Execution Stream table.

### Changed & Hardened
- **Pure Local LAN Single Canonical Entry Point**:
  - Decommissioned client-side mock sandboxes (`MockEngine`, `isDemoMode`, `MOCK_COMPANIES_BASE`), GitHub Pages deploy workflows, root redirect `index.html`, and demo token bypasses.
- **Zero-Overflow Broadsheet Login & Security Headers**:
  - Added `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: no-referrer`, and offline-compatible CSP headers, plus zero-URL credential handling (`Authorization` / Blob downloads).
  - Purged non-functional weather/rating clutter and enforced 0 duplicate DOM IDs across all 786 unique IDs in `public/index.html`.

### Fixed (13 Verified Bug Fixes)
1. **Smoothstep Pause Buffer (`server.js`)**: Resuming from pause advances active `c.activeTransition.startTimeMs` by `pausedMs`, eliminating instantaneous price snaps.
2. **Derived State Flag & `stateVersion` Parity (`server/state_machine.js`)**: Applied `syncDerivedStateFlags(gameState)` across all lifecycle transitions so `StateGuard` never drops legitimate frames.
3. **Non-Blocking Atomic Disk Persistence (`server.js`)**: Refactored `saveLiveGameState()` to asynchronous `.tmp` write + `fs.promises.rename` under an `isSavingLiveState` mutex, eliminating tick-loop stalls.
4. **Test-Mode Universe Disk Protection (`server.js`)**: Guarded `saveUniverseToDisk()` and baseline resets when `activeScenarioMode === 'test'` or `NODE_ENV === 'test'`.
5. **5-Tier Leaderboard Tie-Breakers & Fee Accounting (`server/accounting.js`)**: Unified `calculateLeaderboard`, `calculateTeamInvestments`, `totalFeesPaid`, and disabled-stock valuation across Host, Trader, and Exports.
6. **Canonical `CHAMPIONSHIP_CONCLUDED` Status (`server.js` / `server/state_machine.js`)**: Normalized `FINAL_ANALYSIS` into canonical `CHAMPIONSHIP_CONCLUDED` with two-step final-day gating.
7. **Safe Numeric Clamping in `HOST_EDIT_SHARE` (`server.js`)**: Added `Number.isFinite()` checks and clamped `beta` (`0.1–3.0`) and `volatility_factor` (`0.0005–0.05`) with pre-start history re-anchoring.
8. **Pre-Competition Price Mutation Guards (`server.js`)**: Locked `HOST_RANDOMIZE_PRICES`, `HOST_APPLY_MARKET_TEMPLATE`, and `HOST_RESET_UNIVERSE_BASELINE` against mid-competition execution.
9. **Circuit Breaker Clamp & Anchor Immutability (`server.js`)**: Anchored `dayOpenPrice` immutably during manual/sector unhalt and prevented halted stocks from drifting past `upperLimit` / `lowerLimit`.
10. **Host Session Re-Binding on Checkpoint Restore (`server.js` / `server/persistence.js`)**: Rebuilds `sessions` and `activeSocketByTeamId` across open WebSockets on disaster recovery restore, preventing host lockout.
11. **Host News `[⏸️ PAUSED]` Desync & Reset Cleanup (`public/app.js`)**: Fixed `renderHostNews` skipping the canonical `market` tab and purged `#hostNewsList` / `#hostNewsNextBanner` on `CHAMPIONSHIP_RESET`.
12. **Emergency Stop & Winner Podium Modal Loops (`public/app.js`)**: Prevented `#emergencyStopModal` from auto-closing on live ticks and stopped the winner podium modal from reopening on every tick after host dismissal.
13. **Zero-URL Credential Leakage & Dead Arm-Floor Trigger (`public/app.js`)**: Removed query-string token/credential leakage and eliminated the dead `#btnArmFloor` control.

---

## [2.7.0] - 2026-11-02

### Added
- **4-Suite Authoritative Regression Test Framework (195 Assertions)**:
  - `tests/test_unified_master_flow.js` (36), `tests/test_chunk2_state_machine.js` (5), `tests/test_chunk3_ui_and_overlays.js` (90), and `tests/test_chunk4_action_contracts.js` (64).
- **Locked Configuration Gates & Ceremony Director Bar**:
  - Single canonical setup review and lock contract via `#btnSubmitLockSetup` (`submitLockEventSetupValidated`) and 6-scene `#hostCeremonyDirectorBar`.
- **News Control Centre Sub-Tabs**:
  - Segmented switching between Scheduled Scenario Wires and Real-World Live Market Feed.

### Changed & Fixed
- Streamlined Hub 2 Setup Workspace (purged redundant `#teamSetupModal`, `#eventSettingsModal`, `#championshipWizardModal`, `#lockSetupConfirmModal`).
- Resolved news timer paused badge desync and added `syncDerivedStateFlags`.

---

## [2.5.0] - 2026-10-17

### Added
- **Multi-Day Championship State Machine**: `SETUP` -> `STANDBY` -> `COUNTDOWN` -> `LIVE` -> `DAY_COMPLETED` -> `CHAMPIONSHIP_CONCLUDED` with daily portfolio carry-over.
- **Directional Circuit Breakers (±20%)**: Upper/lower directional halting with counter-flow liquidity recovery and 0.8% buffer.
- **Universal Action Contracts (`BTN-000`..`BTN-009`)**: In-flight double-click lock with 5000ms fallback and 200ms server order debounce.
- **Classroom 4:3 Projector & Mobile Responsive Suites**: Persistent 8-slot projector card reuse (`#projCardSlot_0`..`#projCardSlot_7`), `1024×768` / `800×600` 4:3 support, and RFC 4122 `crypto.randomUUID()` trade IDs.

### Fixed
- Anchored `dayOpenPrice` immutably against unhalt resets, protected `/api/team-investments` with `requireHostAuth`, and enforced `firedNewsEventsPerDay` idempotency.

---

## [2.0.0] - 2026-10-16

### Added
- Disaster Recovery checkpointing (120s auto-checkpoints in `data/checkpoints/`), Dedicated Sound Console (`/?role=sound`), Portable USB packaging (`Pack_Portable_USB_Zip.bat`), and non-blocking audit log disk flushing.

---

## [1.5.0] - 2026-10-15

### Added
- Synchronized 3-2-1 countdown engine, Auditorium Projector Stage (`/?role=projector`), 20 real NSE equities universe, Web Audio API synthesizer, and 6-stage Winner Reveal presentation.

---

## [1.0.0] - 2026-10-15

### Added
- Initial Node.js + Express + WebSocket market simulator, `TFCharts` sparkline & portfolio equity canvas engine, 4-card beginner trader terminal, and `Launch_The_Trading_Floor.bat`.
