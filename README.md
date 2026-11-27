# The Trading Floor Championship

**An offline-first, server-authoritative LAN stock exchange simulator for collegiate business conclaves and finance competitions.**

[![Version](https://img.shields.io/badge/Version-3.0.0-1A3026?style=for-the-badge)](CHANGELOG.md)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D%2018.0-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](package.json)
[![Stack](https://img.shields.io/badge/Stack-Express%20%2B%20ws-8E6D3B?style=for-the-badge)](package.json)
[![Architecture](https://img.shields.io/badge/Network-Zero--CDN%20Offline%20LAN-1D3A2A?style=for-the-badge)](docs/ARCHITECTURE.md)
[![Tests](https://img.shields.io/badge/Tests-195%2F195%20Passing-16804A?style=for-the-badge)](docs/TEST_PLAN.md)

---

## Why This Exists

Campus auditoriums and computer labs rarely have reliable external internet or tolerance for cloud dependencies during live competitions. **The Trading Floor Championship** turns a single Windows/macOS/Linux laptop into a real-time institutional stock exchange over local Wi-Fi or LAN—with **zero external CDNs, zero remote fonts, and zero client-side price trust**.

Every order, 10 bps transaction fee, ±20% directional circuit breaker, multi-day portfolio carry-over, and Mulberry32 stochastic price path is computed authoritatively on the Node.js server (`server.js` + 8 modular `server/*.js` engines) and streamed over WebSockets (`ws`) to a single canonical SPA ([`public/index.html`](public/index.html)).

### 5 Synchronized Roles

| Role | URL Query | Purpose | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Host Matrix** | `/?role=host` | Organizer command center | 6-step Event Setup, Live Market Operations Bar, 30-template News Deck & Real-World RSS Broadcast, Security Tamper Feed, Checkpoints, Audited CSV/JSON Exports |
| **Trader Desk** | `/` | Competing student teams (`1..N`) | Live equity cards, BUY/SELL/LIQUIDATE_ALL affordability modal, Area/Candlestick/OHLC charts, Kiosk anti-tamper shield (`security_shield.js`), Read-only post-close ledger |
| **Stage Projector** | `/?role=projector` | Auditorium big screen | Flicker-free 8-card slot pagination (`4×2` & 4:3 support), Top Gainer/Loser spotlights, `SCENE_INDICES` & `SCENE_STRATEGY`, 5-stage Extra Edition Studio News Broadcast |
| **Sound Console** | `/?role=sound` | Dedicated venue PA audio desk | Isolated Web Audio API synthesizer (opening/closing bells, 3-layer broadcast news stinger, woodblock countdown ticks, circuit klaxons, ceremony fanfare) |
| **Winner Stage** | `/?role=winner` | Grand Finale podium screen | 6-stage progressive awards reveal (Intro, Roll of Honour, Bronze, Silver, Tension Drumroll, Champion Fanfare + Confetti) |

---

## System Architecture

```mermaid
flowchart LR
  subgraph Roles["5 Synchronized Browser Roles (public/index.html)"]
    R1["Host Matrix<br/>?role=host"]
    R2["Trader Desks (1..N)<br/>/ + security_shield.js"]
    R3["Stage Projector<br/>?role=projector"]
    R4["Sound Console<br/>?role=sound"]
    R5["Winner Stage<br/>?role=winner"]
  end

  SRV["Express + WebSocket Server<br/>server.js (Port 3000, RBAC, 200ms Debounce)"]

  subgraph Engines["8 Modular server/*.js Engines"]
    E1["state_machine.js<br/>4D State & Guards"]
    E2["market_engine.js<br/>Mulberry32 & Smoothstep"]
    E3["accounting.js<br/>Valuation, Indices & Tie-Break"]
    E4["news_scheduler.js<br/>Proportional Timing & Feasibility"]
    E5["real_news_feed.js<br/>RSS Fetch & 15m Cache"]
    E6["sanitizer.js<br/>Role Filter & CSV Shield"]
    E7["persistence.js<br/>Sessions & Checkpoints"]
    E8["logger.js<br/>ANSI Stream & Debug Log"]
  end

  subgraph Disk["Atomic .tmp + rename JSON Persistence"]
    D1["data/live_game_state.json"]
    D2["data/universe_active.json"]
    D3["data/real_news_cache.json"]
    D4["data/checkpoints/*.json"]
    D5["logs/AUDIT_LOG_*.json"]
  end

  R1 <-->|WS + REST| SRV
  R2 <-->|WS + StateGuard| SRV
  R3 <-->|WS + Slot Reuse| SRV
  R4 <-->|WS Audio Cues| SRV
  R5 <-->|WS Ceremony| SRV

  SRV <--> E1
  SRV <--> E2
  SRV <--> E3
  SRV <--> E4
  SRV <--> E5
  SRV <--> E6
  SRV <--> E7
  SRV <--> E8

  E7 -->|"Atomic .tmp + rename"| D1
  E7 --> D4
  SRV --> D2
  E5 --> D3
  SRV --> D5
```

---

## Event Lifecycle State Machine

```mermaid
stateDiagram-v2
  [*] --> SETUP : Boot / Load Scenario
  SETUP --> STANDBY : HOST_SET_EVENT_LOCK
  STANDBY --> SCHEDULED : HOST_SCHEDULE_EVENT
  STANDBY --> COUNTDOWN : HOST_RESUME_COUNTDOWN
  SCHEDULED --> COUNTDOWN : Auto-Timer Reached
  COUNTDOWN --> LIVE : 3-2-1 Complete
  COUNTDOWN --> PAUSED : HOST_PAUSE / Emergency Stop

  LIVE --> PAUSED : HOST_PAUSE (Soft / Blackout / Emergency)
  PAUSED --> COUNTDOWN : HOST_RESUME_COUNTDOWN
  PAUSED --> LIVE : Direct Resume (Internal)

  LIVE --> DAY_COMPLETED : Timer Expiry / HOST_CONCLUDE_DAY
  PAUSED --> DAY_COMPLETED : HOST_CONCLUDE_DAY
  DAY_COMPLETED --> STANDBY : HOST_START_NEXT_DAY (Day < Total)
  DAY_COMPLETED --> CHAMPIONSHIP_CONCLUDED : HOST_CONCLUDE_CHAMPIONSHIP (Final Day)

  CHAMPIONSHIP_CONCLUDED --> WINNER_ANNOUNCEMENT : HOST_START_WINNER_PRESENTATION
  WINNER_ANNOUNCEMENT --> CHAMPIONSHIP_CONCLUDED : HOST_EXIT_WINNER_PRESENTATION

  STANDBY --> RESET : HOST_RESET_ENTIRE_CHAMPIONSHIP
  PAUSED --> RESET : HOST_RESET_ENTIRE_CHAMPIONSHIP
  DAY_COMPLETED --> RESET : HOST_RESET_ENTIRE_CHAMPIONSHIP
  CHAMPIONSHIP_CONCLUDED --> RESET : HOST_RESET_ENTIRE_CHAMPIONSHIP
  WINNER_ANNOUNCEMENT --> RESET : HOST_RESET_ENTIRE_CHAMPIONSHIP
  RESET --> SETUP : Fresh Event ID & Client Logout
```

---

## 30-Second Quick Start

### Option A — 1-Click Windows Launchers (Recommended for Organizers)
1. **Host Server**: Double-click [`Launch_The_Trading_Floor.bat`](Launch_The_Trading_Floor.bat) (auto-detects Node.js or portable `tools\node.exe`, installs dependencies if needed, starts `server.js live`, and opens `http://localhost:3000/?role=host`).
2. **Locked Lab PCs (Trader Kiosk)**: Run [`tools/Launch_Trader_Kiosk.bat`](tools/Launch_Trader_Kiosk.bat) on participant lab computers, enter the Host LAN IP printed in the server banner, and launch Chrome/Edge in `--kiosk --incognito --disable-dev-tools`.

### Option B — Terminal Commands
```bash
# 1. Install dependencies (only express + ws)
npm install

# 2. Start Live Championship Server (port 3000)
npm start

# Optional: Start Dry-Run Test Scenario
npm run start:test
```

### Role URLs & Default Credentials

| Role | URL | Default Username | Default Password | Env Override |
| :--- | :--- | :--- | :--- | :--- |
| **Host Matrix** | `http://localhost:3000/?role=host` | `host` | `host` | `HOST_PIN` |
| **Stage Projector** | `http://localhost:3000/?role=projector` | `projector` | `screen` | `PROJECTOR_PIN` |
| **Sound Console** | `http://localhost:3000/?role=sound` | `sound` | `sound` | `SOUND_PIN` |
| **Winner Stage** | `http://localhost:3000/?role=winner` | `winner` | `winner` | `WINNER_PIN` |
| **Trader Desks** | `http://<LAN_IP>:3000/` | `team1` .. `team16` | `trade100` .. `trade1600` | Configured in Hub 2 |

### Ephemeral & Custom PIN Environment Variables

| Variable | Default | Behavior |
| :--- | :--- | :--- |
| `SECURE_PINS` | Unset (`0`) | Set `SECURE_PINS=1` to auto-generate random 6-character alphanumeric PINs at boot for `host`, `projector`, `sound`, and `winner` (printed once in the server startup cheat-sheet). |
| `HOST_PIN` | `host` (or ephemeral) | Overrides the Host Master Desk password (`altPassword` disabled when `SECURE_PINS=1` or overridden). |
| `PROJECTOR_PIN` | `screen` (or ephemeral) | Overrides the Stage Projector password. |
| `SOUND_PIN` | `sound` (or ephemeral) | Overrides the Venue Sound Console password. |
| `WINNER_PIN` | `winner` (or ephemeral) | Overrides the Winner Podium Stage password. |
| `PORT` | `3000` | Overrides HTTP/WebSocket listening port. |

---

## Repository Structure

```text
TheTradingFLoor/
├── server.js                      # Authoritative Express + WebSocket exchange server (port 3000)
├── server/                        # 8 modular backend engines
│   ├── accounting.js              # Portfolio valuation, 5-tier tie-breakers, indices & allocations
│   ├── logger.js                  # ANSI terminal telemetry & logs/system_debug.log writer
│   ├── market_engine.js           # Server-private Mulberry32 PRNG, multi-factor log returns & smoothstep
│   ├── news_scheduler.js          # Proportional schedule scaling & cognitive reading windows
│   ├── persistence.js             # Session serialization & checkpoint recovery helpers
│   ├── real_news_feed.js          # Indian Equities RSS fetcher, ticker mapper & 15m auto-sync
│   ├── sanitizer.js               # Role payload isolation & RFC 4180 CSV formula injection guard
│   └── state_machine.js           # 4D state model, syncDerivedStateFlags & eligibility guards
├── public/                        # Zero-CDN offline single-page application
│   ├── index.html                 # Canonical SPA (786 unique DOM IDs, 0 duplicates)
│   ├── style.css                  # Warm Ivory institutional broadsheet & 4:3 projector styles
│   ├── app.js                     # WS client, TFCharts (Area/Candlestick/OHLC), Web Audio synthesizer
│   └── js/
│       ├── security_shield.js     # True Zero-Data Blackout DOM/RAM purge & Kiosk anti-tamper guard
│       └── state_guard.js         # Client monotonic stateVersion packet filter
├── data/                          # JSON scenarios, runtime universe, news cache & checkpoints
├── docs/                          # Complete engineering & organizer documentation (28 guides)
├── tasks/                         # Verified system status & backlog tracking
├── tests/                         # 4-suite regression framework (195 assertions) + Phase 1 unit tests
├── tools/                         # Bootstrapper, Kiosk launcher, DOM ID linter & LLM dossier generator
├── Launch_The_Trading_Floor.bat   # 1-click Windows Host launcher
└── Pack_Portable_USB_Zip.bat      # Portable USB event distribution packager
```

---

## Complete Documentation Hub

| Document | Focus |
| :--- | :--- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Express + WebSocket engine, 8 `server/*.js` modules, TFCharts & 4:3 projector layout |
| [PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) | Core vision, simulation mechanics & competition format |
| [USER_FLOWS.md](docs/USER_FLOWS.md) | End-to-end walkthroughs for Host, Traders, Projector, Sound & Winner roles |
| [BUSINESS_RULES.md](docs/BUSINESS_RULES.md) | Order execution, 10 bps fees, valuation math, ±20% circuit breakers & scoring |
| [EVENT_LIFECYCLE.md](docs/EVENT_LIFECYCLE.md) | 4-dimensional state machine, config locking & action contracts |
| [DATA_MODEL.md](docs/DATA_MODEL.md) | JSON schemas for companies, teams, trades, news events & snapshots |
| [SECURITY.md](docs/SECURITY.md) | Timing-safe auth, RBAC, IP rate limiting, CSV formula protection & Blackout purge |
| [NEWS_ENGINE.md](docs/NEWS_ENGINE.md) | 30-template balanced news deck, smoothstep shocks & real-world RSS cache |
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Warm Ivory (`#FBF9F5`) luxury broadsheet palette, typography & contrast rules |
| [MARKET_INDICES.md](docs/MARKET_INDICES.md) | `NIFTY_TF20` composite and 6 sectoral index calculations |
| [MULTI_DAY_CHAMPIONSHIP.md](docs/MULTI_DAY_CHAMPIONSHIP.md) | Multi-day carry-over, daily vs. cumulative P&L & finalization gating |
| [DAILY_LEADERBOARD.md](docs/DAILY_LEADERBOARD.md) | Daily snapshot locking & 5-tier tie-breaker hierarchy |
| [PROJECTOR_CYCLE.md](docs/PROJECTOR_CYCLE.md) | Flicker-free 8-card slot reuse, scene rotation & 6-stage winner reveal |
| [SOUND_CONSOLE.md](docs/SOUND_CONSOLE.md) | Procedural Web Audio API synthesizer & studio broadcast cues |
| [COMMENTARY_INSIGHTS.md](docs/COMMENTARY_INSIGHTS.md) | Live anchor commentary prompts & market breadth insights |
| [TEAM_SECTOR_ALLOCATION.md](docs/TEAM_SECTOR_ALLOCATION.md) | Aggregate floor capital allocation & privacy model |
| [SHARE_MANAGEMENT.md](docs/SHARE_MANAGEMENT.md) | Dynamic share universe builder, templates & pre-lock editing |
| [SHARE_CONFIGURATION_GUIDE.md](docs/SHARE_CONFIGURATION_GUIDE.md) | Organizer guide to tuning beta, volatility & lot presets |
| [REAL_COMPANY_DATA.md](docs/REAL_COMPANY_DATA.md) | 20 Indian NSE blue-chip equities baseline specification |
| [BACKUP_AND_RESTORE.md](docs/BACKUP_AND_RESTORE.md) | Atomic `.tmp + rename` persistence, 120s auto-checkpoints & restore |
| [RESET_AND_RECOVERY.md](docs/RESET_AND_RECOVERY.md) | Safe championship reset (`RESET CHAMPIONSHIP`) & crash recovery |
| [TEST_PLAN.md](docs/TEST_PLAN.md) | 24 verification scenarios & 4-suite automated matrix (195 assertions) |
| [TOOLS.md](docs/TOOLS.md) | `bootstrap.ps1`, `find_duplicate_ids.js`, `generate_llm_dossier.js`, Kiosk launcher |
| [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | LAN firewall, `EADDRINUSE`, audio autoplay & Wi-Fi AP client isolation fixes |
| [DEPENDENCIES.md](docs/DEPENDENCIES.md) | Strict 2-package production dependency policy (`express` & `ws`) |
| [DECISIONS.md](docs/DECISIONS.md) | Architectural Decision Records (ADR-01 through ADR-10) |
| [KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md) | Verified system boundaries & resolved defect ledger |
| [RESEARCH_LOG.md](docs/RESEARCH_LOG.md) | Quantitative finance & UX research references |

---

## Testing, Linting & Dossier Commands

```bash
# Run all 4 automated regression suites (195 verified assertions)
npm run test:all

# Verify zero duplicate DOM element IDs in public/index.html (786 unique IDs)
npm run lint:ids

# Generate LLM-ready split codebase dossier in dossier_parts/
npm run dossier:split
```

Additional focused commands:
- `npm test` — Runs the primary 11-phase Unified Master Flow suite (`36/36` assertions on port `3099`).
- `npm run test:phase1` — Runs Phase 1 Mulberry32 determinism & order-flow unit tests (`tests/test_phase1_simulation_and_sync.js`).
- `node -c server.js && node -c public/app.js` — Fast syntax validation.
