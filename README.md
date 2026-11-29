# 🏛️ The Trading Floor Championship (v4.1.0)

<div align="center">

**An Offline-First, Server-Authoritative LAN Stock Exchange Simulator for Collegiate Business Conclaves, BBA/MBA Summits, and Finance Competitions.**

[![Version](https://img.shields.io/badge/Version-4.1.0-059669?style=for-the-badge&logo=git&logoColor=white)](CHANGELOG.md)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D%2018.0-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](package.json)
[![Stack](https://img.shields.io/badge/Stack-Express%20%2B%20ws-B45309?style=for-the-badge&logo=javascript&logoColor=white)](package.json)
[![Architecture](https://img.shields.io/badge/Network-Zero--CDN%20Offline%20LAN-165B33?style=for-the-badge)](docs/ARCHITECTURE.md)
[![Tests](https://img.shields.io/badge/Tests-209%2F209%20Passing-2563EB?style=for-the-badge&logo=checkmarx&logoColor=white)](docs/TEST_PLAN.md)
[![DOM IDs](https://img.shields.io/badge/DOM%20IDs-821%20Unique%20(0%20Dupes)-7C3AED?style=for-the-badge)](public/index.html)
[![Affiliation](https://img.shields.io/badge/Affiliation-SSASIT%20%E2%80%A2%20GTU%20(Code%20076)-DC2626?style=for-the-badge)](https://www.ssasit.ac.in)
[![License](https://img.shields.io/badge/License-MIT-475569?style=for-the-badge)](LICENSE)

<br/>

```
╔════════════════════════════════════════════════════════════════════════════════════════════╗
║     T H E   T R A D I N G   F L O O R   C H A M P I O N S H I P   •   V E R S I O N   4.1  ║
║      Authoritative Local Stock Exchange  •  Zero Cloud Trust  •  High-Frequency LAN Engine  ║
╚════════════════════════════════════════════════════════════════════════════════════════════╝
```

</div>

---

## 📌 Executive Overview: Why This Exists

Campus auditoriums, college computer laboratories, and business summits rarely provide reliable external internet connections or tolerate cloud latency during high-stakes trading competitions. **The Trading Floor Championship** transforms a single standard organizer laptop into a full-scale, institutional-grade electronic stock exchange operating entirely over a local Wi-Fi router or Ethernet switch — with **zero external CDNs, zero cloud dependencies, zero remote font requests, and zero client-side price authority**.

Every limit/market order, 10 bps statutory brokerage fee, ±20% directional circuit breaker, multi-day portfolio carry-over, and cryptographically seeded Mulberry32 stochastic price movement is calculated authoritatively in Node.js on the host laptop (`server.js` + 8 modular `server/*.js` engines) and broadcast instantaneously via WebSockets (`ws`) to an aristocratic vintage *Economic Times / Financial Times* styled single-page application ([`public/index.html`](public/index.html)).

---

## 🎯 5 Synchronized Operating Consoles

All 5 event consoles are served dynamically from the single canonical SPA on port `3000`:

| Console | URL Endpoint | Role Description | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **👑 Host Matrix** | `http://localhost:3000/?role=host` | Master Tournament Operations Center | 6-Stage Guided Event Setup, Live Floor Operations Bar, 30-Template Balanced News Deck, Security Tamper Feed, Emergency Stop, System Checkpoints, Audited CSV/JSON Exports |
| **💻 Trader Desk** | `http://<LAN_IP>:3000/` | Student Team Terminals (`Team 1` .. `Team 16+`) | Live corporate equity cards, Smart AI Trade Modal (Buy/Sell auto-routing & holding presets), Area / Candlestick / OHLC charts, Kiosk anti-tamper security shield (`security_shield.js`), Read-only daily ledger |
| **📊 Stage Projector** | `http://<LAN_IP>:3000/?role=projector` | Auditorium Big-Screen Broadsheet | Zero-scroll locked viewport (`100dvh`), flicker-free persistent DOM slots, 8-team dual-column auto-pagination (auto-flipping every 7s for back-of-the-hall visibility), 5-Stage Studio News Broadcast overlay |
| **🔊 Sound Console** | `http://<LAN_IP>:3000/?role=sound` | Venue PA System Audio Engine | Pure offline Web Audio API synthesis: opening/closing exchange bells, 3-layer studio breaking news stinger, woodblock countdown ticks, circuit klaxons, and championship fanfare |
| **🏆 Winner Stage** | `http://<LAN_IP>:3000/?role=winner` | Grand Finale Awards Presentation | 6-stage progressive ceremonial reveal: Intro Curtain, Roll of Honour, Bronze Medalist, Silver Medalist, Tension Drumroll, and Champion Fanfare + Procedural Canvas Confetti |

---

## 🏛️ System Architecture Topology

```mermaid
flowchart TD
  subgraph Clients["5 Synchronized Operational Roles (public/index.html)"]
    R1["👑 Host Matrix Console<br/><code>?role=host</code>"]
    R2["💻 Trader Desks (1..N)<br/><code>/</code> + security_shield.js"]
    R3["📊 Auditorium Stage Projector<br/><code>?role=projector</code> (Zero-Scroll 100dvh)"]
    R4["🔊 Venue Sound Console<br/><code>?role=sound</code> (Web Audio API)"]
    R5["🏆 Grand Finale Podium<br/><code>?role=winner</code> (6-Stage Reveal)"]
  end

  SRV["⚡ Node.js Authoritative Exchange Engine<br/><code>server.js</code> (Port 3000 • RBAC • 200ms Debounce • WS Broadcast)"]

  subgraph Engines["8 Modular Server-Side Engines (server/*.js)"]
    E1["state_machine.js<br/>4D State & Eligibility Guards"]
    E2["market_engine.js<br/>Private Mulberry32 & Smoothstep"]
    E3["accounting.js<br/>Valuation, 3 Indices & Tie-Breakers"]
    E4["news_scheduler.js<br/>Proportional News Timing & Windows"]
    E5["real_news_feed.js<br/>Live RSS Fallback & Disk Cache"]
    E6["sanitizer.js<br/>Role Payload Isolation & CSV Guard"]
    E7["persistence.js<br/>Atomic .tmp+rename & Recovery"]
    E8["logger.js<br/>High-Frequency Cyber ANSI Stream"]
  end

  subgraph Storage["Persistent Atomic Storage (data/)"]
    D1[("data/live_game_state.json")]
    D2[("data/universe_active.json")]
    D3[("data/checkpoints/*.json")]
    D4[("logs/AUDIT_LOG_*.json")]
  end

  R1 <-->|WebSocket + Host REST| SRV
  R2 <-->|WebSocket + StateGuard| SRV
  R3 <-->|WebSocket Broadcast| SRV
  R4 <-->|WebSocket Audio Cues| SRV
  R5 <-->|WebSocket Ceremony Stream| SRV

  SRV <--> E1
  SRV <--> E2
  SRV <--> E3
  SRV <--> E4
  SRV <--> E5
  SRV <--> E6
  SRV <--> E7
  SRV <--> E8

  E7 -->|"Atomic .tmp + rename"| D1
  E7 --> D3
  SRV --> D2
  SRV --> D4
```

---

## 🔄 4-Dimensional Tournament Lifecycle State Machine

All game state transitions pass through `syncDerivedStateFlags(gs)` and `validateActionEligibility()` in `server/state_machine.js`:

```mermaid
stateDiagram-v2
  [*] --> SETUP : Server Boot / Reset
  SETUP --> STANDBY : Host Locks Event Config (Step 6)
  STANDBY --> SCHEDULED : Host Arms Countdown Timer
  STANDBY --> COUNTDOWN : Host Starts Day 1 Now
  SCHEDULED --> COUNTDOWN : Scheduled Timer Hits Zero
  COUNTDOWN --> LIVE : 3-2-1 Synchronized Countdown Finishes
  COUNTDOWN --> PAUSED : Host Pauses / Emergency Stop

  LIVE --> PAUSED : Host Pause (Soft / Blackout / Emergency Halt)
  PAUSED --> COUNTDOWN : Host Resumes Session (3-2-1 Synchronized)
  PAUSED --> LIVE : Direct Quick Resume

  LIVE --> DAY_COMPLETED : Session Timer Expiry / Host Concludes Day
  PAUSED --> DAY_COMPLETED : Host Concludes Day Early
  DAY_COMPLETED --> STANDBY : Host Advances to Next Day (Day < Total)
  DAY_COMPLETED --> CHAMPIONSHIP_CONCLUDED : Host Finalizes Championship (Final Day)

  CHAMPIONSHIP_CONCLUDED --> WINNER_ANNOUNCEMENT : Host Launches Grand Finale Presentation
  WINNER_ANNOUNCEMENT --> CHAMPIONSHIP_CONCLUDED : Host Exits Winner Presentation

  STANDBY --> RESET : Host Resets Tournament
  PAUSED --> RESET : Host Resets Tournament
  DAY_COMPLETED --> RESET : Host Resets Tournament
  CHAMPIONSHIP_CONCLUDED --> RESET : Host Resets Tournament
  WINNER_ANNOUNCEMENT --> RESET : Host Resets Tournament
  RESET --> SETUP : Fresh Event ID & Session Cleanup
```

---

## ⚡ Flagship Engineering Pillars (v4.1.0 Highlights)

### 1. 🛡️ Deep Directional Circuit Breakers & Vault-Lock Counter-Volume
- **Authoritative State Machine**: Stocks hitting ±20% circuit limits transition through `NORMAL` ➔ `LOCKED` ➔ `BREAKING` ➔ `COOLDOWN` ➔ `NORMAL`.
- **Directional Isolation**:
  - **Upper Circuit**: BUY orders are blocked to prevent runaways; SELL orders are accepted and absorb pent-up liquidity (`counterVolumeRequired`).
  - **Lower Circuit**: SELL orders are blocked to prevent panic dumping; BUY orders are accepted for value-seeking counter-liquidity.
- **Cooling-Off Window**: Enforces a strict 10-second minimum lock (`circuitMinLockUntilEpoch`) with dynamic progress bar (`breakProgressPct`) and Web Audio klaxon alerts (`circuit_alarm` / `circuit_release`).

### 2. 🕯️ TFCharts v2 Classical Candlestick & Technical Engine
- **Textbook Anatomy**: Engineered according to classical *Encyclopaedia Britannica* and *Moneysukh* stock market chart specifications.
  - Centered vertical wicks ($High \to Low$) rendered at crisp sub-pixel offsets (`cx + 0.5`).
  - Solid emerald green (`#16A34A` / `#15803D`) rectangular bodies for Up candles and solid crimson (`#DC2626` / `#B91C1C`) for Down candles with 1px perimeter borders.
  - Dedicated 2.5px horizontal crossbars for Doji periods ($|Close - Open| < 2\text{px}$).
  - Volume sub-pane histogram colored in matching sentiment below the price action.
- **Real-Time Indicators**: Dual technical moving averages (EMA 9 in cyan `#0891B2`, SMA 20 in violet `#7C3AED`), team position entry reference lines, and live monospace HUD telemetry (`O: H: L: C:`).

### 3. 🧠 Smart AI Trade Modal & Zero-Holding Protection
- **Smart Predictive Routing**:
  - If a team owns 0 shares of a company, the modal strictly defaults to **BUY** mode.
  - If a team holds shares and the stock is trading at a profit ($>5\%$) or near the 52-week high, the modal automatically opens in **SELL** mode with lot presets for their held shares.
- **Zero-Holding Protection**: In `SELL` mode with 0 shares held, hypothetical calculations are suppressed — Gross Order Value, Brokerage Fee, and Net Proceeds are forced strictly to `₹0.00`.
- **1-Click Interactive Switcher**: Replaces disabled buttons with an actionable button: `[ 🛒 Switch to BUY ${stock.ticker} (Afford up to ${maxAffordable}) ]`.

### 4. 📺 Auditorium Projector Dynamic Auto-Pagination (8 Teams / Page)
- **High-Visibility Broadsheet**: For tournaments with 9 to 16+ teams, `ProjectorPager` divides standings strictly into **8 teams per page** (4 per column) with large, bold typography (`clamp(13px, 1.4vmin, 17px)`).
- **Auto-Cycle Rotation**: Flips between Page 1 (Ranks 1–8: *Top Contenders*) and Page 2 (Ranks 9–16: *Floor Challengers*) every 7 seconds, guaranteeing the last person in a 30-meter auditorium hall can easily read team names, net worths, and returns.
- **Zero-Scroll Guarantee**: `#projectorView` strictly has `overflow: hidden !important; max-height: 100vh !important;`.

### 5. 📈 Streamlined 3 Core Market Benchmarks
To eliminate cognitive overload during live commentary, indices are streamlined to 3 intuitive benchmarks:
1. `NIFTY_TF20`: **TTF Market Benchmark** (Equal-weighted broad market across all active equities, base 25,000).
2. `BANK_TF`: **TTF Banking & Finance** (Banking, Financial Services, and NBFC equities, base 50,000).
3. `TECH_GROWTH_TF`: **TTF Tech & Growth Equities** (IT, Software, High-Growth, and Telecom equities, base 35,000).

### 6. 🎨 Universal Inline SVG Purge & High-Contrast Typography
- **Over 216 raw OS emojis replaced** across [`public/index.html`](public/index.html) with clean, lightweight vector SVGs styled via `.tf-icon`.
- **Aesthetic Integrity**: Only vintage broadsheet editorial stamps (`★`) and modal close symbols (`✕`) remain.
- **High-Contrast Readability**: Darkened `--ink-muted` from `#938069` to `#4A3B2C` (>7:1 WCAG AAA contrast ratio on aged linen backgrounds) and increased body font-weight to `600` for sharp legibility on low-contrast laptop screens.

### 7. 💻 Cyber-Institutional Bloomberg Terminal Output
- Terminal logging in `server/logger.js` formatted with high-frequency trading ANSI stream tags:
  ```text
    10:45:12 AM  [ORDER:BUY_FILL]             ▲ Team 1 » 10x RELIANCE @ ₹2,940.50 [Gross: ₹29,405 | Fee: ₹29.41]
    10:45:14 AM  [GUARD:CIRCUIT_LOCK]         » APEXAUTO hit UPPER LIMIT (+20.00%) @ ₹960.00 | Counter-liquidity required
    10:45:20 AM  [WIRE:DISPATCH]              » RBI Holds Repo Rate Steady at 6.50% [MACRO]
    10:45:24 AM  [FLOOR:STATE_CYCLE]          » SESSION_ACTIVE — Trading Day 1 of 3
  ```

---

## 🚀 30-Second Quick Start

### Method 1: 1-Click Windows Launchers (Recommended for Organizers)
1. **Host Server**: Double-click [`Launch_The_Trading_Floor.bat`](Launch_The_Trading_Floor.bat).
   - Automatically detects Node.js, installs dependencies if missing, starts the server in live mode, and opens the Host Command Center in your default browser.
2. **Trader Kiosk PCs**: Double-click [`tools/Launch_Trader_Kiosk.bat`](tools/Launch_Trader_Kiosk.bat) on lab computers.
   - Prompts for Host LAN IP (printed in the Host server banner) and launches Chrome/Edge in full-screen locked kiosk mode (`--kiosk --incognito --disable-dev-tools`).

### Method 2: Command Line (Cross-Platform macOS / Linux / Windows)
```bash
# 1. Clone repository
git clone https://github.com/vedmangukiya/TheTradingFLoor.git
cd TheTradingFLoor

# 2. Install production dependencies (Express + ws only)
npm install

# 3. Start live trading floor server (Port 3000)
npm start

# Optional: Run in dry-run automated test scenario mode
npm run start:test
```

### Default Credentials & Console Navigation

| Console | URL | Default Username | Default Password | Environment Override |
| :--- | :--- | :--- | :--- | :--- |
| **👑 Host Matrix** | `http://localhost:3000/?role=host` | `host` | `host` | `HOST_PIN` |
| **📊 Stage Projector** | `http://localhost:3000/?role=projector` | `projector` | `screen` | `PROJECTOR_PIN` |
| **🔊 Sound Console** | `http://localhost:3000/?role=sound` | `sound` | `sound` | `SOUND_PIN` |
| **🏆 Winner Stage** | `http://localhost:3000/?role=winner` | `winner` | `winner` | `WINNER_PIN` |
| **💻 Trader Desks** | `http://<LAN_IP>:3000/` | `team1` .. `team16` | `trade100` .. `trade1600` | Configured in Step 2 |

> **Pro Tip**: Set `SECURE_PINS=1` in your environment to auto-generate random 6-character cryptographic PINs at server boot for all administrative consoles!

---

## 🧪 Comprehensive Testing & Verification Suite

The repository includes a 4-tier automated test harness with **209 verified assertions**:

```bash
# Run complete test suite (195 master assertions across 4 ports)
npm run test:all

# Run v4.0 & v4.1 unit, E2E, and bot swarm stress tests
npm run test:v4

# Verify 0 duplicate DOM IDs across public/index.html (821 unique IDs)
npm run lint:ids

# Run bot swarm load test (8 concurrent bots executing 192 rapid orders)
npm run test:swarm

# Run E2E multi-viewport browser verifier (4:3, 1080p, 2K, 4K)
npm run test:e2e
```

### Verification Matrix Summary

| Test Suite File | Coverage Scope | Assertions | Status |
| :--- | :--- | :---: | :---: |
| `tests/test_unified_master_flow.js` | 11 Chronological lifecycle phases on Port 3099 | 36 / 36 | ✅ **PASSED** |
| `tests/test_chunk2_state_machine.js` | Monotonic `stateVersion`, countdown & emergency halts | 5 / 5 | ✅ **PASSED** |
| `tests/test_chunk3_ui_and_overlays.js` | Overlay mutual exclusion, DOM parity & slot persistence | 90 / 90 | ✅ **PASSED** |
| `tests/test_chunk4_action_contracts.js` | Action contract locks, double-click shields & timeouts | 64 / 64 | ✅ **PASSED** |
| `tests/test_v4_circuit_and_ohlcv.js` | Directional circuit state machine, OHLCV candles, badges | 5 / 5 | ✅ **PASSED** |
| `tests/e2e_autonomous_browser.js` | 5 Viewports (4:3, 1080p, 4K), Zero-CDN, 0-Scroll overflow | 9 / 9 | ✅ **PASSED** |
| `tests/bot_swarm_simulator.js` | 8 Concurrent bots, 192 orders, 0 NaNs, 100% balance integrity | 192 Orders | ✅ **PASSED** |
| `tools/find_duplicate_ids.js` | Scans entire DOM tree for ID collisions | 821 IDs | ✅ **0 DUPLICATES** |

---

## 📁 Repository Directory Structure

```text
TheTradingFLoor/
├── server.js                      # Authoritative Express + WebSocket exchange server (port 3000)
├── server/                        # 8 modular server-side engines
│   ├── accounting.js              # Valuation math, 5-tier tie-breakers, 3 indices & sector allocations
│   ├── logger.js                  # Cyber-institutional Bloomberg ANSI telemetry stream
│   ├── market_engine.js           # Server-private Mulberry32 PRNG & multi-factor price steps
│   ├── news_scheduler.js          # Proportional news timing & cognitive reading windows
│   ├── persistence.js             # Atomic .tmp+rename persistence & recovery helpers
│   ├── real_news_feed.js          # Live RSS financial news aggregator & persistent disk cache
│   ├── sanitizer.js               # Role payload isolation & RFC 4180 CSV formula injection guard
│   └── state_machine.js           # 4D state model, syncDerivedStateFlags & eligibility guards
├── public/                        # Zero-CDN offline single-page application
│   ├── index.html                 # Master SPA broadsheet (821 unique DOM IDs, 0 duplicates)
│   ├── style.css                  # Aged linen palette, high-contrast typography & offline animations
│   ├── app.js                     # WS client, TFCharts v2 (Candle/Area/OHLC), Web Audio synthesizer
│   └── js/
│       ├── security_shield.js     # True Zero-Data Blackout DOM/RAM purge & Kiosk anti-tamper guard
│       └── state_guard.js         # Client monotonic stateVersion packet filter
├── data/                          # JSON scenarios, active stock universe & runtime checkpoints
├── docs/                          # Comprehensive technical, architectural & operator documentation (28 guides)
├── tasks/                         # Verified system status (CURRENT_STATUS.md) & development logs
├── tests/                         # 4 master regression suites, v4 unit tests, bot swarm & E2E checks
├── tools/                         # Bootstrapper, Kiosk launcher, DOM ID linter, emoji purger & dossier builder
├── Launch_The_Trading_Floor.bat   # 1-click Windows Host server launcher
└── Pack_Portable_USB_Zip.bat      # Portable USB event distribution packager
```

---

## 📚 Complete Documentation Hub

| Guide | Description |
| :--- | :--- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Technical architecture: Express + WebSocket engine, 8 server modules, and TFCharts |
| [PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) | High-level competition vision, game mechanics, and tournament rules |
| [USER_FLOWS.md](docs/USER_FLOWS.md) | Step-by-step operational workflows for all 5 roles |
| [BUSINESS_RULES.md](docs/BUSINESS_RULES.md) | Order matching, 10 bps fee accounting, ±20% circuit breakers, and tie-breaker hierarchy |
| [EVENT_LIFECYCLE.md](docs/EVENT_LIFECYCLE.md) | 4D state machine, action contract locks, and config immutability |
| [SECURITY.md](docs/SECURITY.md) | Timing-safe auth, RBAC, IP rate limiting, CSV formula protection, and Blackout purge |
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Aged Linen palette (`#F6F1E5`), high-contrast typography tokens, and WCAG compliance |
| [MARKET_INDICES.md](docs/MARKET_INDICES.md) | `NIFTY_TF20` benchmark and sector index calculation methodologies |
| [TEST_PLAN.md](docs/TEST_PLAN.md) | Complete verification matrix, regression suites, and bot swarm stress tests |
| [KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md) | Authoritative ledger of verified architectural boundaries and resolved defects |

---

## 👤 Author & Academic Leadership

* **System Architect & Lead Developer**: **Ved Maheshbhai Mangukiya**
* **Academic Program**: Bachelor of Business Administration (BBA Hons.) — 1st Year (FY BBA, 2026–2030)
* **Role**: Class Coordinator for First-Year BBA (FY BBA)
* **Institution**: Shri Swami Atmanand Saraswati Institute of Technology (SSASIT), Surat (GTU Code: 076)
* **Affiliation**: Gujarat Technological University (GTU), Ahmedabad (NAAC A+ Accredited)
* **Philosophy**: *"Built by a study geek nerd — ultra-clean, aesthetic, zero duplicates, and mathematically uncompromised."*

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
