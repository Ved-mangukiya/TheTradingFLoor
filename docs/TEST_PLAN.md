# COMPREHENSIVE TEST PLAN & VERIFICATION MATRIX — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. Overview
This test plan defines the automated and manual verification procedures for validating **The Trading Floor Championship v3.0.0**. All 24 core tournament scenarios, all 195 automated assertions across 4 test suites (`npm run test:all`), and DOM ID uniqueness (`npm run lint:ids`) must pass before live collegiate deployment.

---

## 2. Test Execution Matrix (24 Core Scenarios)

| ID | Category | Test Scenario | Expected Outcome | Verification Method |
| :---: | :--- | :--- | :--- | :--- |
| **01** | Setup | Fresh repository installation | `npm install` runs cleanly without native compile errors. | Automated (`npm install`) |
| **02** | Setup | Zero undocumented dependencies | Runs solely with `express` and `ws` listed in `package.json`. | Automated (`node server.js`) |
| **03** | Auth | Host authentication & initialization | `LOGIN` with `host` / `host` grants `HOST` session token. | Automated WebSocket test |
| **04** | Universe | Host adds brand-new share (pre-lock) | Stock is appended, saved to disk, and team holdings initialized to 0. | Automated test (`HOST_ADD_SHARE`) |
| **05** | Universe | Host disables share from market | Stock marked `isEnabled = false`, hidden from teams, orders rejected. | Automated test (`HOST_TOGGLE_SHARE`) |
| **06** | Universe | Host activates market presets | Template (`all`, `balanced`, `tech_auto`, `high_vol`, `defensive`) configures tradeable universe pre-lock. | Automated test (`HOST_APPLY_MARKET_TEMPLATE`) |
| **07** | Network | Team connects over LAN IP | Connects to `http://<LAN_IP>:3000/` and renders login screen. | Manual LAN browser check |
| **08** | Trading | Valid buy order execution | Cash deducted, holdings increased, average buy price recalculated. | Automated WebSocket test |
| **09** | Trading | Valid sell order execution | Holdings deducted, cash credited, realized P&L updated. | Automated WebSocket test |
| **10** | Validation | Insufficient cash rejection | Order rejected with `"Insufficient virtual cash balance."` | Automated WebSocket test |
| **11** | Validation | Insufficient holdings rejection | Order rejected with `"Insufficient share quantity held."` | Automated WebSocket test |
| **12** | Security | Rapid duplicate order spam | Orders submitted <200ms are throttled with rate-limit error; UI action contract lock prevents double frames. | Automated WebSocket & UI test |
| **13** | Market | Halted stock trade attempt | Order rejected with directional circuit halt error (`UPPER` blocks BUY, `LOWER` blocks SELL). | Automated WebSocket test |
| **14** | Shocks | Breaking news 5-stage broadcast | Reading window runs without leaking impacts, then smoothstep transition moves target stocks. | Automated WebSocket test |
| **15** | Circuit | Circuit breaker auto-activation | Price movement $\ge 20\%$ triggers halt, sets `isHalted = true`, alarms chime. | Automated test |
| **16** | Scoring | Portfolio & leaderboard math | Net Worth = Cash + Equity; sorted descending by Net Worth. | Automated math test |
| **17** | Recovery | Disconnection & reconnection | Client reconnects with `RESUME_SESSION` without losing session state. | Automated test |
| **18** | Persistence | Server restart & universe recovery | Restarts with preserved active universe from `universe_active.json`. | Automated file inspection |
| **19** | Export & REST | Auth, Blackout 423 & CSV sanitization | Protected endpoints enforce `X-Session-Token` (`403`), Blackout guard (`423`), and CSV formula injection protection. | Automated HTTP GET test |
| **20** | RBAC | Unauthorized host actions blocked | Trader/Sound session attempting host actions is rejected. | Automated WebSocket test |
| **21** | UI | Destructive action confirmation | Modals require explicit confirmation (`RESET CHAMPIONSHIP`) before resets/halts. | Manual / UI test |
| **22** | Ceremony | Tournament conclusion & podium | Host concludes final day, finalizes championship, and presents 6-scene podium with fanfare. | Automated WebSocket test |
| **23** | Projector | TV Broadsheet & privacy check | `100dvh` projector renders 1–16 team adaptive leaderboard and sector allocations without ticker/credential leakage. | Automated & manual check |
| **24** | Offline | Zero external internet requirement | Disconnect Wi-Fi WAN; entire tournament functions 100% locally. | Manual disconnected test |

---

## 3. Automated Test Suites & Commands

The project maintains 4 self-contained automated test suites totaling **195 passing assertions**, plus a DOM ID integrity linter (`786` unique IDs, `0` duplicates):

### 3.1 Test Suites Overview (195 Verified Passing Assertions)

| Suite | File | Assertions | Port | Purpose & Coverage |
| :--- | :--- | :---: | :---: | :--- |
| **Unified Master Flow Suite** | `tests/test_unified_master_flow.js` | **36** | 3099 | Chronological end-to-end verification across 11 lifecycle phases: auth, pre-lock setup, config immutability, Sound Console cues, 10 bps fees, directional circuit breakers, REST auth/privacy/423 guards, multi-day P&L isolation, CSV/JSON exports, 6-stage winner reveal, and championship reset. |
| **State Machine Guard Suite** | `tests/test_chunk2_state_machine.js` | **5** | 3102 | Monotonic `stateVersion` increments, emergency stop during countdown, clock preservation on mid-session launch, premature presentation rejection, and post-reset login gate. |
| **UI & Overlays Suite** | `tests/test_chunk3_ui_and_overlays.js` | **90** | 3103 | Zero duplicate DOM IDs, Hub 2 setup input parity, role overlay mutual exclusion (Waiting Room, Soft Pause, Blackout, Day Completed), projector 8-card persistent slot reuse, and audio fanfare idempotency. |
| **Action Contracts Suite** | `tests/test_chunk4_action_contracts.js` | **64** | 3104 | Universal button action contract locks (`applyActionContractLock` / `releaseActionContractLock`), in-flight double-click network shields, 5000ms safety timeout fallback, and server `ACTION_REJECTED` catch-all unlocking. |

### 3.2 Exact Execution Commands

```bash
# Run the complete verification suite across all 4 suites (195 assertions)
npm run test:all

# Run the primary unified master flow test suite (36 assertions)
npm test

# Run individual test suites
npm run test:unified
npm run test:chunk2
npm run test:chunk3
npm run test:chunk4

# Verify zero duplicate DOM element IDs in public/index.html
npm run lint:ids
```

### 3.3 Sample Verified Test Output (`npm test`)

```
======================================================================
 🧪 STARTING UNIFIED SINGLE-FLOW MASTER VERIFICATION SUITE (PORT 3099)
======================================================================
  ✓ PASS [1]: Fresh isolated server booted on port 3099
[PHASE 1] Pre-Auth Security, Real Universe Baseline & Login Isolation
  ✓ PASS [2]: Verified real-company baseline universe (20 companies) before mutations
  ✓ PASS [3]: Unauthenticated REST endpoints (/api/team-investments & /api/export/standings) rejected with 403
  ✓ PASS [4]: Fresh public socket received PUBLIC_EVENT_STATUS (SETUP) with zero private tick leakage
[PHASE 2] Host Auth, Pre-Lock Gating, Dynamic Schedule & Custom Share Setup
  ✓ PASS [5]: Invalid host password rejected safely
  ✓ PASS [6]: Trader login strictly blocked before Host locks event configuration
  ✓ PASS [7]: Host authenticated and received private quantitative parameters (beta=1.35, vol=0.0035)
  ✓ PASS [8]: Dynamic schedule scaling verified for 2700s (45m), 600s (10m), and restored to 1800s (30m)
  ✓ PASS [9]: Server rejected invalid setup lock (< 4 stocks and blank title)
  ✓ PASS [10]: Custom share CAMPUSCO added to pre-lock universe
[PHASE 3] Setup Lock, Config Immutability & Role Parameter Isolation
  ✓ PASS [11]: Event setup locked and propagated live to public login screen
  ✓ PASS [12]: All 5 post-lock mutation vectors strictly rejected
  ✓ PASS [13]: Traders, Projector, and Sound Console authenticated with zero leakage
  ✓ PASS [14]: Session token resumption and dedicated Sound Console AUDIO_CUE dispatch verified
...
======================================================================
 🏆 ALL 36 UNIFIED SINGLE-FLOW ASSERTIONS PASSED WITH ZERO OVERLAP!
======================================================================
```
