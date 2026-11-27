# KNOWN ISSUES & SYSTEM BOUNDARIES — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This document records verified system boundaries, operational limitations, and resolved engineering defects in **v3.0.0**.

---

## 1. Verified System Boundaries

### 1.1 Web Audio Autoplay Gesture Policy
- **Behavior**: On first page load, modern browsers block Web Audio API synthesis until the user performs at least one click or key press (`Spacebar` on the Sound Console unlock overlay).
- **Workaround**: Click anywhere on the dashboard (or press Spacebar on `#soundAutoplayUnlockOverlay`) before starting Day 1, and verify via the Host **🔊 Audio Test** button (`HOST_TEST_SOUND_CUE`).

### 1.2 Campus Wi-Fi Access Point (AP) Client Isolation
- **Behavior**: Certain enterprise campus Wi-Fi networks block peer-to-peer traffic between connected laptops.
- **Workaround**: Operate on a standalone offline router, dedicated access point, or smartphone hotspot on port `3000`. Zero internet access is required.

### 1.3 Recommended Team Concurrency
- **Boundary**: Designed and verified for 1 to 16 teams (`1`, `2`, `4`, `8`, `16`, or custom $N \ge 1$) with adaptive projector layouts for 1–16 teams.
- **Guidance**: Standard dual/quad-core laptops handle 16–24 teams effortlessly; for 32+ teams, allocate 8 GB RAM and a modern multi-core host machine.

### 1.4 Rolling Tick History Bounds
- **Behavior**: Intraday `history` keeps up to `360` points and `multiDayHistory` keeps up to `1080` points per stock (`server.js`) to prevent browser and server memory bloat across multi-day championships.

---

## 2. Defect Tracking & Resolution Status

| Issue ID | Description | Severity | Status | Workaround / Resolution |
| :---: | :--- | :---: | :---: | :--- |
| **SEC-01** | Rapid double-click order duplicate spam | Medium | RESOLVED | 200ms per-session debounce enforced in `server.js`. |
| **SEC-02** | CSV Formula Injection vulnerability | High | RESOLVED | `sanitizeCsvCell()` prepends `'` to dangerous `=+-@` characters. |
| **SEC-03** | Private team investments endpoints publicly accessible | Critical | RESOLVED | `requireHostAuth` middleware applied to `/api/team-investments` and `/api/team-investments/:teamId` returning `403 Forbidden`. |
| **API-01** | Unauthenticated or blackout-leaking analytics REST routes | High | RESOLVED | `/api/sector-allocations`, `/api/anchor-commentary`, `/api/daily-snapshot/:day`, and `/api/real-news` enforce `requireRole(['HOST', 'PROJECTOR'])` (`X-Session-Token`, `403`) and `rejectDuringBlackout` (`423 Locked`). |
| **MKT-01** | Circuit breaker anchor reset on manual or sector unhalt | Critical | RESOLVED | Immutable `dayOpenPrice` enforced in `server.js`; unhalting never modifies reference price. |
| **ENG-01** | News events firing multiple times in same trading day | High | RESOLVED | `firedNewsEventsPerDay` Set registry tracks executed events per day; cleared on day advance. |
| **LFC-01** | Final trading day automatically finalized championship | High | RESOLVED | Explicit two-step process: `concludeCurrentDay` concludes Day $N$; `HOST_CONCLUDE_CHAMPIONSHIP` requires `status === 'DAY_COMPLETED'`. |
| **RES-01** | Checkpoint restoration forced `PAUSED` on stopped states | Medium | RESOLVED | Legitimate stopped states (`SETUP`, `DAY_COMPLETED`, `CHAMPIONSHIP_CONCLUDED`) preserved; `pauseMode = 'RECOVERY'`. |
| **ORD-01** | Sequential trade IDs risk collisions across server restarts | Low | RESOLVED | Migrated to RFC 4122 `crypto.randomUUID()` while retaining sequential `seq` counter for ordering. |
| **ENC-01** | Character encoding corruption in `server.js` | Medium | RESOLVED | Clean UTF-8 encoding verified across server and client assets (`style.css?v=3.0.0`, `app.js?v=3.0.0`). |
| **NET-01** | Sudden LAN drop or browser refresh | Medium | RESOLVED | `RESUME_SESSION` token protocol automatically restores portfolio. |
| **UI-01** | Disabled stocks visible on trader screens | High | RESOLVED | Server filters `companies` payload by `isEnabled !== false`. |
| **DOM-01** | Duplicate element IDs in `public/index.html` | Low | RESOLVED | Setup modals purged; canonical 6-step guided workspace in Hub 2 (`#hostTabContentEvent`). `npm run lint:ids` verified `0` duplicate IDs across all `786` unique elements. |
| **TST-01** | Multi-suite regression test framework coverage | Low | RESOLVED | `195` verified passing assertions across 4 self-contained suites (`npm run test:all`: 36 master + 5 state machine + 90 UI/overlays + 64 action contracts). |
| **PRV-01** | Client-side mock engine and preview site ambiguity | Medium | RESOLVED | Complete decommissioning of preview sandboxes, demo tokens, and static preview workflows. All tournament roles connect exclusively to the authoritative Express server on port `3000` (`public/index.html`). |
| **PROJ-01** | Auditorium projector overflow on 4:3/16:9/4K and 1–16 team scaling | Medium | RESOLVED | Modular TV Broadsheet (`100dvh`, `overflow: hidden`) with `4:3`/`16:10`/`16:9`/`4K` media queries, Live Narrative Timeline bar, 1-to-16 adaptive leaderboard, and 5-Stage Extra Edition News Broadcast. |
| **RNEWS-01** | News availability during offline campus conclaves | Medium | RESOLVED | Real-world Indian Equities news engine (`server/real_news_feed.js`) with 15-minute auto-sync and persistent disk cache (`data/real_news_cache.json`) with cache-age reporting. |
| **EXECTERM-01** | Host visibility into background order fills and circuit halts | Low | RESOLVED | Executive terminal dashboard (`server/logger.js`) streams `[BUY FILLED]`, `[SELL FILLED]`, `[CIRCUIT BREAKER]`, `[BREAKING NEWS]`, `[DESK CONNECT]` alongside Hub 3 Execution Stream table. |
| **CHART-01** | Limited chart types for technical student traders | Low | RESOLVED | High-resolution multi-type chart modal (`#fullChartModal`) with 1-click toggling between Area, Japanese Candlestick, and OHLC Bar views. |
| **ACT-01** | Rapid double-click order and state mutation spam | High | RESOLVED | Universal Action Contract locks (`applyActionContractLock` / `releaseActionContractLock`) with 5000ms timeout fallback across all order and host action buttons. |
