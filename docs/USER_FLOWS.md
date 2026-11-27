# USER FLOWS & JOURNEYS — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This document details the end-to-end user journeys for the Competition Host, Student Trader Teams, Stage Projector, and Venue Sound Console on the canonical offline-first LAN platform (`public/index.html`, `style.css?v=3.0.0`, `app.js?v=3.0.0`).

---

## 1. Host Journey: The 4 Canonical Hubs

The Host operates the competition through four primary functional hubs:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        MASTER HOST CONTROL CENTRE                      │
├───────────────┬────────────────┬───────────────────┬───────────────────┤
│   1. HOME     │   2. EVENT     │  3. LIVE MARKET   │ 4. STAGE & RESULTS│
│ Status, Teams │ Setup Wizard,  │ Single Op Bar,    │ Projector Remote, │
│ & Projector   │ Universe, Auto │ Stock Boards, 60s │ Sound Console,    │
│ Monitor       │ News Plan, Lock│ News Privacy      │ Audited Reports   │
└───────────────┴────────────────┴───────────────────┴───────────────────┘
```

### Flow 1: Pre-Event Setup (`⚙️ 2. Event`)
The Host orchestrates tournament setup using the canonical 6-step guided workspace inside `#hostTabContentEvent`:
1. **Step 1: Details**: Set Tournament Title, Host Institution, Starting Cash (default ₹5,00,000), Transaction Brokerage (default 10 bps / 0.10%), and Directional Circuit Breakers (default ±20%).
2. **Step 2: Teams**: Configure active team count (`1`, `2`, `4`, `8`, `16`, or custom $N \ge 1$), team names, student rosters, and credential slips.
3. **Step 3: Companies**: Select participating companies from the 20 verified NSE equities (`RELIANCE`, `TATAMOTORS`, `TCS`, `HDFCBANK`, etc.) using presets (`All 20 NSE Stocks`, `Top 12 Diverse Mix`, `Top 8 Mega-Caps`) or add custom shares.
4. **Step 4: Schedule**: Configure Total Tournament Days (`1–10`, default `3`) and Day Duration (default `1800s` / 30 min).
5. **Step 5: News Plan**: Generates a balanced, multi-day news schedule strictly for selected companies with configurable reading windows (`12–25s`).
6. **Step 6: Review & Lock**: Validates all parameters and commits `HOST_SET_EVENT_LOCK` via `#btnSubmitLockSetup`. Participant logins open and the floor transitions to **Day 1 Standby**.
7. **Unlock Safeguard**: Host can click **🔓 Unlock Configuration** (`HOST_UNLOCK_EVENT_CONFIG`) anytime before trading begins (`STANDBY` / `SCHEDULED` with `elapsedSeconds === 0` and `currentDay === 1`). Once trading begins, configuration is frozen.

### Flow 2: Live Floor Operations (`📈 3. Live Market`)
1. **Canonical Operations Bar**: Single authoritative control point:
   - `▶ Resume 3-2-1`: Dispatches synchronized 3-second countdown (`HOST_RESUME_COUNTDOWN`) and rings the opening bell.
   - `⏸ Pause`: Soft-freezes trading (`VISIBLE_FROZEN`) while keeping prices visible.
   - `🕶️ Blackout Pause`: Suspends trading (`BLACKOUT`), hides non-host screens behind `#blackoutOverlay`, and locks non-host REST endpoints with HTTP `423 Locked`.
   - `🔔 Conclude Day N`: Freezes day closing prices (`HOST_FINALIZE_DAY`), locks `dailyLeaderboards['day_' + day]`, and transitions to `DAY_COMPLETED`.
   - `⏭️ Prepare Day N+1`: Rolls over portfolios and carries forward cash/holdings (`HOST_NEXT_DAY`).
   - `🛑 Emergency Stop`: Instantly freezes the floor with `EMERGENCY_HALT` blackout and klaxon alerts.
2. **News Secrecy & 60-Second Reveal**:
   - Private impact percentages are masked by default (`[🔒 Private Price Impact Details Hidden]`).
   - Clicking `👁️ Reveal Private News Details` activates a 60-second countdown banner (`⚠️ Private event information is visible. It will hide automatically in 60s.`) and auto-re-masks on expiry or tab exit.
3. **Real-World Live News Integration (`server/real_news_feed.js`)**:
   - Dedicated sub-tab displaying Indian financial news with 15-minute auto-sync when online and offline disk caching (`data/real_news_cache.json`).
4. **Market Builder & Presets**:
   - Curated presets (`all`, `balanced`, `tech_auto`, `high_vol`, `defensive`), price randomization (±10%), and circuit breaker simulator (pre-lock).
5. **Live Execution Stream & Executive Terminal**:
   - Live table of every trade fill plus real-time ANSI telemetry in the host server terminal (`[BUY FILLED]`, `[SELL FILLED]`, `[CIRCUIT BREAKER]`, `[BREAKING NEWS]`, `[DESK CONNECT]`).

### Flow 3: Presentation, Sound & Reset (`🖥️ 4. Stage & Results`)
1. **Auditorium Projector Remote**: Switch between `AUTO_CYCLE` (12s default) and `FIXED_SCREEN` across the 5 projector scenes (`SCENE_MARKET_BOARD`, `SCENE_INDICES`, `SCENE_STRATEGY`, `SCENE_LEADERBOARD`, `SCENE_NEWS`).
2. **Ceremony Director Bar**: Embedded 6-scene winner reveal (`SCENE_INTRO`, `SCENE_BRONZE`, `SCENE_SILVER`, `SCENE_CHAMPION`, `SCENE_PODIUM`, `SCENE_STANDINGS`) plus dramatic `playDrumrollCue()` (`HOST_TRIGGER_AUDIO_CUE`).
3. **Venue Sound Console Controls**: Adjust master volume, mute/unmute, toggle per-category channels, and dispatch test cues (`HOST_TEST_SOUND_CUE`).
4. **Official Reports & Backups**: Download audited Standings CSV, Executed Trades CSV, Audit Timeline CSV, Share Universe JSON/CSV, and Backup JSON, or restore checkpoints.
5. **Safe Championship Reset**: Protected modal requiring exact confirmation phrase `RESET CHAMPIONSHIP`. Disconnects active trader sessions cleanly and re-opens Event Setup.

---

## 2. Trader Team Journey: Registration & Live Execution

```mermaid
graph TD
    A[Student opens http://LAN_IP:3000/] --> B[Enters Team Username & Password]
    B --> C[Server Validates & Returns Session Token]
    C --> D[Trader Desk Displays Paper Trading Stock Cards]
    D --> E[Click Trade Button on Company Card]
    E --> F[Interactive Trade Modal Opens]
    F --> G[Select BUY/SELL, Lot Presets or Budget Pills]
    G --> H[Review Live Affordability & Cash Impact]
    H --> I[Click Execute Order with Action Contract Lock]
    I --> J[Server Engine Validates Cash, Holdings & Circuits]
    J -->|Valid| K[Instant Fill Toast & Cash/Portfolio Update]
    J -->|Halted/Shortfall| L[Educational Rejection Notice]
    D --> M[Click Stock Card to Open Multi-Type Chart Modal]
    M --> N[Toggle Area / Candlestick / OHLC Bar Views]
```

1. **Connection & Login**: Students navigate to `http://<HOST_IP>:3000/` and sign in with their assigned credentials (e.g., `team1` / `trade100`).
2. **Trading Desk**: Displays live prices, sparklines, sector chips, search/sort filters, and position P&L badges.
3. **Interactive Trade Modal (`#orderModal`)**:
   - BUY/SELL switcher, stepper controls (`−` / `+`), lot pills (`+1`..`+100`), and budget presets (`25%`, `50%`, `75%`, `Max` / `All`).
   - Live gross value, 10 bps fee, and post-trade cash preview before submission (`applyActionContractLock`).
4. **High-Resolution Multi-Type Chart Modal (`#fullChartModal`)**:
   - 1-click switching between **Line / Area**, **Japanese Candlestick**, and **Classic OHLC Bar** views, plus Intraday vs. Multi-Day timeframe filtering.
5. **Non-Blocking Docked Wire Ribbon (`#traderNewsWireRibbon`)**: Breaking news docks cleanly at the top of the Trader Desk with live countdown pill and 1-click sector filter, never blocking order buttons.
6. **Day Concluded & Reset Overlays**: Displays `#traderDayCompletedOverlay` with audited daily standings at day close, or logs teams out cleanly with reset instructions on `RESET CHAMPIONSHIP`.

---

## 3. Auditorium Projector & Sound Console Journeys

1. **Projector Launch (`/?role=projector&pass=screen`)**: Renders the `100dvh` Modular TV Broadsheet (`4:3` / `16:10` / `16:9` / `4K` responsive) with zero scrollbars.
2. **Live Narrative Bar & 8-Card Stock Board**: Shows the 5-stage session stepper, plain-English storyline wire, market sentiment badge, Top Gainer/Loser spotlight, and auto-rotating 8-card stock pages.
3. **1-to-16 Team Adaptive Leaderboard**: Automatically adapts `SCENE_LEADERBOARD` from Solo Desk Spotlight (`1` team) to Dual-Column Broadsheet Table (`9–16` teams).
4. **5-Stage Extra Edition Studio Broadcast (`#projNewsBroadcastOverlay`)**: Crimson & brass masthead takeover with 4-layer news stinger, 60fps SVG ring timer, last-5s woodblock ticks, and split-screen live mover column upon impact lock-in gong (`T_read = 0`).
5. **Sound Console (`/?role=sound&pass=sound`)**: Operator clicks anywhere or presses Spacebar to arm the Web Audio API synthesizer (`#soundAutoplayUnlockOverlay`), then monitors real-time cues in `#soundCueTableBody`.
