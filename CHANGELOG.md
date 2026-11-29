# CHANGELOG — THE TRADING FLOOR CHAMPIONSHIP

All notable changes to **The Trading Floor Championship** platform are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

**Author & System Architect**: Ved Mangukiya (SSASIT)  
**Repository**: `TheTradingFLoor`  
**Architecture**: Offline-First Zero-CDN Node.js WebSocket Trading Arena Engine

---

## [4.1.0] - 2026-11-28

### Added
- **Pillar 1: Deep Directional Circuit Breakers & Vault-Lock Counter-Volume**:
  - Implemented authoritative directional halts (`NORMAL` ➔ `LOCKED` ➔ `BREAKING` ➔ `COOLDOWN` ➔ `NORMAL`).
  - Added 10-second cooling-off period (`circuitMinLockUntilEpoch`), counter-volume absorption requirement (`counterVolumeRequired`), and live progress bar (`breakProgressPct`).
  - During Upper halt, BUY orders are blocked while SELL counter-orders absorb vault liquidity; during Lower halt, SELL orders are blocked while BUY counter-orders absorb vault liquidity.
- **Pillar 2: TFCharts v2 Classical Candlestick & Analytics Engine**:
  - Built textbook Moneysukh / Encyclopaedia Britannica candlestick rendering in vanilla canvas: centered vertical wicks ($High \to Low$) with sub-pixel alignment (`cx + 0.5`), solid emerald green (`#16A34A`) and crimson red (`#DC2626`) rectangular bodies with 1px borders, dedicated 2.5px horizontal crossbars for Doji candles ($|Close - Open| < 2\text{px}$), and volume sub-panes.
  - Added dynamic technical overlays: EMA 9 (cyan `#0891B2`), SMA 20 (violet `#7C3AED`), Volume Sub-Pane, Team Position entry reference line, and top monospace HUD telemetry header.
  - Server-side 5-second interval OHLCV accumulator (`open, high, low, close, volume, buyVolume, sellVolume, tradeCount, isHalted`) with multi-day historical archival in `stock.historyByDay['day_' + day].candles`.
- **Pillar 3: Smart AI Order Desk & Zero-Holding Protection**:
  - Smart tab prediction in `openTradeModal`: automatically selects BUY if 0 shares are held; smart-suggests SELL if current price is in profit ($>5\%$) or near 52-week high with holding presets.
  - Zero-Holding Protection in `recalculateTradeModal`: forces Gross Order Value, Brokerage Fees, and Net Proceeds strictly to `₹0.00` when on SELL with 0 shares, eliminating hypothetical calculation glitches.
  - Replaced disabled grey buttons with a 1-click interactive switcher: `[ 🛒 Switch to BUY ${stock.ticker} (Afford up to ${maxAffordable}) ]`.
  - Replaced awkward warning text with a clean, high-contrast SVG warning badge.
- **Pillar 4: Projector Auditorium Dynamic Auto-Pagination**:
  - Tuned `getLeaderboardCapacity()` to strictly 8 teams per page (4 per column) for 9+ teams, auto-flipping between Page 1 (Ranks 1–8) and Page 2 (Ranks 9–16) every 7 seconds.
  - Enlarged typography (`clamp(13px, 1.4vmin, 17px)`), bold rank badges (`font-weight: 900`), and generous row padding so every student in the back of the auditorium can clearly read standings without squishing or underlapping.
  - Strict zero-scroll guarantee: `#projectorView` enforced with `overflow: hidden !important; max-height: 100vh !important;`.
- **Pillar 5: Streamlined 3 Core Market Indices**:
  - Streamlined 7 sector indices down to 3 intuitive benchmarks: `NIFTY_TF20` (TTF Market Benchmark, base 25,000), `BANK_TF` (TTF Banking & Finance, base 50,000), and `TECH_GROWTH_TF` (TTF Tech & Growth Equities, base 35,000).
- **Pillar 6: Universal Inline SVG Purge & Typography Contrast**:
  - Replaced over 216 raw operating-system emojis with custom vector SVGs styled via `.tf-icon`. Only vintage broadsheet editorial stamps (`★`) and modal close symbols (`✕`) remain.
  - Darkened `--ink-muted` from `#938069` to `#4A3B2C` ($>7:1$ WCAG AAA contrast ratio on aged linen backgrounds) and `--ink-faint` to `#5C4A38`.
  - Increased base body font-weight to `600` for crisp, non-faint readability on all screens.
- **Pillar 7: Cyber-Institutional Terminal Logger**:
  - Styled server terminal outputs with Bloomberg-style ANSI tags (`[ORDER:BUY_FILL]`, `[ORDER:SELL_FILL]`, `[GUARD:CIRCUIT_LOCK]`, `[GUARD:CIRCUIT_OPEN]`, `[FLOOR:STATE_CYCLE]`, `[AUTH:TERMINAL_UP]`).
- **Pillar 8: 3-Layer Testing & Verification Harness**:
  - Added `tests/test_v4_circuit_and_ohlcv.js` (5 unit assertions).
  - Added `tests/e2e_autonomous_browser.js` (9 viewport & DOM checks across 5 screen resolutions).
  - Added `tests/bot_swarm_simulator.js` (8 concurrent bots, 192 orders, 0 crashes, 100% balance integrity).

### Changed & Hardened
- **Host Setup 6-Stage Gating**: Removed `#btnLockEventSetupTop` from the top of the card; `#btnSubmitLockSetup` is strictly gated to Stage 6 (Review & Lock).
- **"Championship Setup Locked & Active!" Modal**: Replaced `<input type="datetime-local">` calendar with an intuitive duration selector (`2m`, `5m (Recommended)`, `10m`, `15m` or stepper) arming the participant waiting room with an active synchronized countdown clock.
- **DOM ID Integrity**: Verified 821 unique DOM IDs with 0 duplicate occurrences.
- **Regression Suite**: All 195 assertions in `npm run test:all` continue to pass cleanly (209 total assertions passing across the entire project).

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
