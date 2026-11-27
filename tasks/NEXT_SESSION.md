# NEXT SESSION TASKS — THE TRADING FLOOR CHAMPIONSHIP

**Current Baseline**: Version 3.0.0 (Production Master • Pure Local LAN Architecture • 195/195 Passing Assertions • 786 Unique DOM IDs / 0 Duplicates)

---

## 1. Verified Operational Baseline & Gates

- `npm run test:all`: **195/195 passing** across `test_unified_master_flow.js` (36), `test_chunk2_state_machine.js` (5), `test_chunk3_ui_and_overlays.js` (90), and `test_chunk4_action_contracts.js` (64).
- `npm run test:phase1`: **5/5 passing** (Mulberry32 determinism, stochastic diversity, boundary clamp, symmetric order-flow, eligibility).
- `npm run lint:ids`: **0 duplicate DOM IDs** across 786 unique elements in `public/index.html`.
- `npm run dossier:split`: Generates split codebase dossiers in `dossier_parts/`.

---

## 2. Invariants to Preserve in Future Work

- **Zero-CDN Offline LAN**: No external scripts, styles, fonts, or media URLs.
- **Server Authority & Private Mulberry32 PRNG**: Keep all price paths, fees, circuit halts, and tie-breakers strictly in `server.js` + `server/*.js`; never expose `beta`, `volatility_factor`, PRNG seeds, or hidden news impacts to non-Host clients.
- **True Zero-Data Blackout & Security Shield**: Preserve server-side blackout redactions in `getSanitizedPublicState()` alongside `public/js/security_shield.js` (DOM/RAM/canvas purge, `MutationObserver` guard, Kiosk shortcut locks, `SECURITY_TAMPER_EVENT`).
- **4-Dimensional State Machine & `StateGuard`**: Route all transitions through `syncDerivedStateFlags(gs)` and `validateActionEligibility(gs, action)`.
- **Atomic Persistence & Test Isolation**: Preserve `.tmp` + `fs.promises.rename` state saves and ensure `test` mode never mutates `data/universe_active.json` or `data/live_game_state.json`.
- **Universal Action Contracts**: Keep `applyActionContractLock` / `releaseActionContractLock` (5000ms fallback) and 200ms per-session order debounce intact.

---

## 3. Priority Backlog (Post-v3.0.0 Candidates)

- [ ] **Automated Security Shield & Blackout Purge E2E Tests**: Add dedicated assertions verifying `BLACKOUT` payload redaction and `SECURITY_TAMPER_EVENT` Host Security Feed delivery.
- [ ] **Offline Multi-Hall Tournament Clustering**: Optional room namespace support for simultaneous multi-hall competitions on one host machine.
- [ ] **Printable Coordinator Scorecards & Participation Certificates**: Offline print-CSS export templates generated from audited `CHAMPIONSHIP_CONCLUDED` snapshots.
- [ ] **Self-Contained Portable Runtime Bundle**: Bundle Node.js LTS binary in `tools/` via `Pack_Portable_USB_Zip.bat` for zero-install auditorium USB deployment.
