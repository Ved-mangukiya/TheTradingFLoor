# AGENTS.md — PERMANENT INSTRUCTIONS FOR AI DEVELOPMENT (v3.0.0)

> **AUTHORITATIVE REPOSITORY INSTRUCTION**: All AI coding agents working on **The Trading Floor Championship** MUST read this file, [`README.md`](README.md), and [`tasks/CURRENT_STATUS.md`](tasks/CURRENT_STATUS.md) before modifying code.

---

## 1. MANDATORY PROTOCOL BEFORE MODIFYING CODE

1. **Read Core Specifications First**:
   - [`README.md`](README.md) — Architecture, 5 roles, quick start, credentials, and documentation hub.
   - [`docs/PRODUCT_SPEC.md`](docs/PRODUCT_SPEC.md), [`docs/USER_FLOWS.md`](docs/USER_FLOWS.md), [`docs/BUSINESS_RULES.md`](docs/BUSINESS_RULES.md).
   - [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/EVENT_LIFECYCLE.md`](docs/EVENT_LIFECYCLE.md), [`docs/SECURITY.md`](docs/SECURITY.md).
   - [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) & [`docs/SHARE_MANAGEMENT.md`](docs/SHARE_MANAGEMENT.md).
   - [`tasks/CURRENT_STATUS.md`](tasks/CURRENT_STATUS.md) & [`tasks/NEXT_SESSION.md`](tasks/NEXT_SESSION.md).

2. **Inspect Real Working Code Before Editing**:
   - Backend entrypoint: `server.js` + the 8 modular engines in `server/`:
     - `accounting.js`, `logger.js`, `market_engine.js`, `news_scheduler.js`, `persistence.js`, `real_news_feed.js`, `sanitizer.js`, `state_machine.js`.
   - Frontend SPA: `public/index.html`, `public/style.css`, `public/app.js`, `public/js/security_shield.js`, `public/js/state_guard.js`.
   - Data & Tools: `data/` and `tools/`.

---

## 2. NON-NEGOTIABLE ARCHITECTURAL INVARIANTS (v3.0.0)

1. **Offline-First Zero-CDN Invariant**: Zero external `<script>`, `<link>`, Google Fonts, or CDN assets. All styling, SVG icons, `TFCharts` canvases, and Web Audio synthesis run locally from `public/`.
2. **Pure Local LAN & Single Canonical SPA**: All 5 roles (`HOST`, `TRADER`, `PROJECTOR`, `SOUND_CONSOLE`, `WINNER_DISPLAY`) are served from [`public/index.html`](public/index.html) over port `3000`. Legacy mock engines, demo tokens, and GitHub Pages workflows remain permanently decommissioned.
3. **Authoritative Server Math & Private Mulberry32 PRNG**: Prices, orders, 10 bps fees, holdings, ±20% circuit breakers, and 5-tier tie-breaker rankings (`server/accounting.js`) execute strictly on Node.js. The Mulberry32 PRNG (`server/market_engine.js`) is cryptographically seeded and kept server-private (`generateCryptoSeed()`).
4. **4-Dimensional State Machine & Monotonic `stateVersion`**: All lifecycle changes route through `syncDerivedStateFlags(gs)` and `validateActionEligibility` in `server/state_machine.js`. Clients filter stale packets via `public/js/state_guard.js`.
5. **True Zero-Data Blackout & Security Shield**:
   - In `BLACKOUT` or `EMERGENCY_HALT`, `getSanitizedPublicState()` physically strips market prices, indices, news, leaderboard, and portfolio payloads from non-Host sockets.
   - `public/js/security_shield.js` purges client RAM, DOM containers, and canvas pixel buffers, masks balances, blocks DevTools/print/copy/save shortcuts on `TRADER` desks, guards `#blackoutOverlay` with a `MutationObserver`, and reports `SECURITY_TAMPER_EVENT` to the Host.
6. **News Secrecy & Balanced 30-Template Deck**: Private impact percentages remain masked (`[🔒 Private Price Impact Details Hidden]`) until Host reveals (auto-hide after 60s or tab switch) and are never sent to Trader/Projector sockets. Real-world RSS articles fall back cleanly to `data/real_news_cache.json`.
7. **Atomic Persistence & Safe Recovery**: `saveLiveGameState()` uses async `.tmp` write + `fs.promises.rename` under a mutex lock. Restored checkpoints preserve stopped states (`SETUP`, `STANDBY`, `DAY_COMPLETED`, `CHAMPIONSHIP_CONCLUDED`) and pause live sessions (`pauseMode = 'RECOVERY'`). Test mode (`activeScenarioMode === 'test'` or `NODE_ENV === 'test'`) must never mutate `data/universe_active.json` or `data/live_game_state.json`.
8. **Rate Limiting, Action Contracts & CSV Guard**: Enforce 200ms per-session order debounce, `applyActionContractLock` (5000ms safety timeout), `sanitizeCsvCell()` formula injection protection, and RFC 4122 `crypto.randomUUID()` trade IDs.
9. **Timelessness & Minimal Dependencies**: Never hardcode calendar years in UI headers/footers/banners/docs. Keep production dependencies limited to `express` and `ws`.

---

## 3. VERIFICATION GATES & GOTCHAS

- **Mandatory Verification Before Reporting Complete**:
  - `npm run test:all` — All **195 assertions** across the 4 suites (`test_unified_master_flow.js`, `test_chunk2_state_machine.js`, `test_chunk3_ui_and_overlays.js`, `test_chunk4_action_contracts.js`) must pass.
  - `npm run lint:ids` — Must verify **0 duplicate DOM IDs** across `public/index.html` (currently 786 unique IDs).
  - `node -c server.js && node -c public/app.js` — Clean syntax check.
- **Order Debounce in Tests**: Wait `>= 250ms` between consecutive orders from the same session in automated WebSocket tests to respect the 200ms debounce.
- **Projector DOM Stability**: Never rebuild `#projCardSlot_0`..`#projCardSlot_7` DOM nodes on every tick; update values and canvases in place.
- **Documentation Sync**: Keep `docs/`, `tasks/`, `README.md`, and `CHANGELOG.md` synchronized with code changes; document any known boundaries in [`docs/KNOWN_ISSUES.md`](docs/KNOWN_ISSUES.md).
