# PRODUCT SPECIFICATION — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. Executive Summary & Vision
**The Trading Floor Championship** (`package.json` `v3.0.0`) is an institutional-grade, real-time stock market simulation platform engineered specifically for collegiate competitions, business school conclaves, and finance festivals.

Operating on a local area network (LAN) with zero external internet dependencies, it bridges theoretical classroom finance and fast-paced trading floor execution. The system provides an authentic simulation of the Indian stock market (BSE/NSE mechanics), featuring 20 blue-chip Indian equities across major economic sectors, multi-factor log-return pricing (`server/market_engine.js`), directional circuit breaker halts, 5-stage breaking news broadcasts, and audited multi-day rankings.

---

## 2. Target Audience & Roles
The application natively serves four distinct user roles from a single canonical entry point (`public/index.html`, `style.css?v=3.0.0`, `app.js?v=3.0.0`):

### 2.1 Host / Competition Director (`HOST`)
- **Profile**: Faculty coordinators, student competition organizers, and event administrators.
- **Capabilities**:
  - 4-Hub Operations Desk (`Home`, `Event`, `Live Market`, `Stage & Results`).
  - Live start, pause (`VISIBLE_FROZEN`), blackout (`BLACKOUT` with HTTP `423 Locked` REST guard), emergency stop, day conclusion (`HOST_FINALIZE_DAY`), and day rollover (`HOST_NEXT_DAY`).
  - Executive Terminal Dashboard (`server/logger.js`): Real-time ANSI matching engine stream (`[BUY FILLED]`, `[SELL FILLED]`, `[CIRCUIT BREAKER]`, `[BREAKING NEWS]`, `[DESK CONNECT]`).
  - Market Builder & Presets: Apply curated presets (`all`, `balanced`, `tech_auto`, `high_vol`, `defensive`), add/edit/duplicate/toggle shares, randomize starting prices (±10%), and simulate circuit halts pre-lock.
  - News Broadcast & 60s Secrecy: Trigger scheduled or custom shocks while keeping impact percentages hidden by default (`60s` temporary reveal).
  - Real-World Live News Feed (`server/real_news_feed.js`): 15-minute auto-sync when online + offline disk cache (`data/real_news_cache.json`).
  - Protected REST Exports & Analytics: CSV/JSON exports, `/api/team-investments`, `/api/sector-allocations`, `/api/anchor-commentary`, `/api/daily-snapshot/:day`, checkpoints, and backups.
  - Remote Projector & Sound Console controls (`HOST_TEST_SOUND_CUE`, `HOST_TRIGGER_AUDIO_CUE`) plus Grand Finale 6-scene ceremony control.

### 2.2 Trader Teams (`TRADER`)
- **Profile**: Student teams (dynamic capacity: `1`, `2`, `4`, `8`, `16`, or custom $N \ge 1$ teams).
- **Capabilities**:
  - Paper Trading Cards UX with sector pills, day open references, live Bezier sparklines, and unrealized P&L badges.
  - High-Resolution Multi-Type Chart Modal (`#fullChartModal`): 1-click toggling between **Line / Area**, **Japanese Candlestick**, and **Classic OHLC Bar** views across Intraday and Multi-Day timeframes.
  - Advanced Filters: Search, sector chips, multi-metric sorting, and "Holdings Only" toggle.
  - Interactive Trade Modal (`#orderModal`): BUY/SELL switcher, stepper controls, lot pills (`+1`..`+100`), budget presets (`25%`, `50%`, `75%`, `Max` / `All`), and live 10 bps fee affordability preview.
  - Non-Blocking Docked Wire Ribbon (`#traderNewsWireRibbon`) for Extra Edition breaking news without obstructing order submission.

### 2.3 Stage Projector / Spectator (`PROJECTOR`)
- **Profile**: Public auditorium projector screens (`4:3`, `16:10`, `16:9`, and `4K`).
- **Capabilities**:
  - **Modular TV Broadsheet (`100dvh`)**: Zero-scroll viewport lock (`overflow: hidden`) across all standard projector aspect ratios.
  - **Live Narrative & Timeline Bar (`#projNarrativeTimelineBar`)**: 5-stage session progress stepper, live storyline wire, and floor sentiment thermometer.
  - **Zero-Scroll Stock Board (`SCENE_MARKET_BOARD`)**: 8 persistent card slots per page (4×2 grid) auto-rotating every 8s, with persistent Top Gainer / Top Loser / Market Breadth spotlight.
  - **1-to-16 Team Adaptive Leaderboard (`SCENE_LEADERBOARD`)**: Automatically adapts layout across 1 team (Solo Spotlight), 2–4 teams (Showcase), 5–8 teams (4×2 Deck), and 9–16 teams (Dual-Column Broadsheet Table).
  - **5-Stage Extra Edition News Broadcast (`#projNewsBroadcastOverlay`)**: Crimson & brass masthead slam, 60fps SVG ring countdown timer, and split-screen live stock reaction panel at `T_read = 0`.
  - **Indices & Strategy Scenes**: `SCENE_INDICES` (`NIFTY_TF20` + 6 sector indices) and `SCENE_STRATEGY` (privacy-safe macro sector % breakdown with zero ticker leakage).
  - **Embedded 6-Scene Winner Reveal**: `SCENE_INTRO`, `SCENE_BRONZE`, `SCENE_SILVER`, `SCENE_CHAMPION`, `SCENE_PODIUM`, `SCENE_STANDINGS`.

### 2.4 Venue Sound Console (`SOUND` / `SOUND_CONSOLE`)
- **Profile**: Dedicated audio laptop plugged into auditorium PA system.
- **Capabilities**: Real-time Web Audio API synthesis including the **4-Layer Broadcast News Stinger**, **Woodblock Countdown Ticks**, **Impact Lock-In Gong**, bells, klaxons, and multi-octave victory brass fanfares.

---

## 3. Tournament Structure & Mechanics

### 3.1 Event Schedule & Days
- **Standard Format**: 3 Trading Days (configurable `1–10` days).
- **Day Duration**: Default 30 minutes (`1800s`), configurable from `60s` to `14400s`.
- **Tick Interval**: Authoritative price update broadcast every `1500ms` (1.5s).
- **Inter-Day Rollover**: Advancing to the next day (`HOST_NEXT_DAY`) preserves cash and equity holdings, archives closing prices, resets intraday bounds, and clears active halts.

### 3.2 Virtual Capital & Accounting
- **Starting Cash**: Default ₹5,00,000 (configurable ₹1,000 to ₹10,00,00,000).
- **Transaction Brokerage**: Default `10 bps` (`0.10%`), applied to both buy and sell orders.
- **Valuation Formula**:
  $$\text{Net Worth} = \text{Available Cash} + \sum (\text{Holdings}_i \times \text{Current Price}_i)$$
  $$\text{Return \%} = \left(\frac{\text{Net Worth} - \text{Starting Capital}}{\text{Starting Capital}}\right) \times 100$$

---

## 4. Key Quality & Architectural Invariants
1. **100% Offline-First Pure Local LAN (Zero CDN)**: Operates over closed campus Wi-Fi or local router on port `3000` with only `express` and `ws` runtime dependencies.
2. **Authoritative Server Architecture**: All trade math, balances, order validation, directional circuit breakers, and rankings reside strictly on the server.
3. **Protected REST APIs & Blackout Guard**: Privileged endpoints (`/api/sector-allocations`, `/api/anchor-commentary`, `/api/daily-snapshot/:day`, `/api/real-news`) enforce `X-Session-Token` role authorization (`403`) and `rejectDuringBlackout` (`423 Locked`).
4. **Verified Test & DOM Integrity**: `npm run test:all` verifies **195 assertions across 4 test suites**, and `npm run lint:ids` verifies **0 duplicate DOM IDs** across all **786 unique element IDs** in `public/index.html`.
