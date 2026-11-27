# ARCHITECTURAL DECISION RECORDS (ADR) — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This document chronicles the fundamental architectural and product design decisions behind **The Trading Floor Championship v3.0.0**.

---

## ADR-01: Pure Node.js & Native WebSockets vs. Heavy Frameworks (Next.js / React)
- **Context**: The software must run reliably on an offline LAN server, frequently hosted on modest laptops with limited resources.
- **Decision**: Build using pure Node.js, Express (`^4.19.2`), and native WebSockets (`ws` `^8.18.0`), paired with a vanilla HTML5/CSS/JS frontend (`public/index.html`, `style.css?v=3.0.0`, `app.js?v=3.0.0`).
- **Rationale**: Eliminates build pipelines, heavy `node_modules`, transpilation bugs, and memory overhead. Cold-starts in under 1 second with sub-5ms tick propagation.

---

## ADR-02: Zero External CDN Policy
- **Context**: College auditoriums, exam halls, and festival venues frequently experience cellular congestion or have zero internet access.
- **Decision**: Ban all remote script tags, Google Fonts, and external CDN stylesheets.
- **Rationale**: Guarantees 100% offline execution when disconnected from WAN. Styling relies on local system font stacks and inline SVG grain textures.

---

## ADR-03: Web Audio API Synthesizer vs. MP3 Audio Files
- **Context**: Playing audio cues (bells, alarms, sirens) often fails when external media files are missing, blocked by browser CORS, or corrupted during file transfers.
- **Decision**: Synthesize all institutional sound cues programmatically using the browser's native `AudioContext`, oscillators, and bandpass filters.
- **Rationale**: Zero external MP3 downloads required; instant low-latency playback across all desktops.

---

## ADR-04: File-Based JSON Persistence vs. SQLite / PostgreSQL
- **Context**: Non-technical faculty coordinators must be able to copy and run the simulator via USB without configuring database engines or migrations.
- **Decision**: Store configurations, checkpoints, and audit trails in structured JSON files (`data/universe_active.json`, `data/live_game_state.json`, `data/checkpoints/`, `logs/AUDIT_LOG_*.json`).
- **Rationale**: Instant portability across USB drives (`Pack_Portable_USB_Zip.bat`) and human-readable backups.

---

## ADR-05: Master Vintage Broadsheet & Warm Ivory Design Direction vs. Dark Neon
- **Context**: Dark neon crypto UIs cause glare in brightly lit auditoriums and lack financial gravitas on stage projectors.
- **Decision**: Establish the **Master Vintage Broadsheet** (`public/style.css?v=3.0.0`) with warm archival paper (`--paper-base: #f6f1e5`), crisp ink (`--ink-black: #18120a`), forest sage (`--bull-sage: #2e4d25`), crimson (`--bear-crimson: #782823`), and champagne gold (`--gold-crest: #b48b26`).
- **Rationale**: Superior contrast under stage lighting and unmistakable institutional editorial authority.

---

## ADR-06: Decommissioning of Preview Sandbox & Single Canonical Entry Point (`public/index.html`)
- **Context**: Previously, a client-side mock simulation sandbox and static preview deployment created code divergence and dual maintenance overhead.
- **Decision**: Permanently decommission all mock engines and static preview workflows, establishing `public/index.html` on the local Express server (port `3000`) as the single canonical entry point.
- **Rationale**: Guarantees 100% server authority across Host, Traders, Projector, and Sound Console.

---

## ADR-07: Executive Terminal Dashboard & Matching Engine Event Stream
- **Context**: Faculty coordinators needed live visibility into trades, circuit halts, news alerts, and desk logins directly in the server console.
- **Decision**: Implemented an ANSI telemetry dashboard (`server/logger.js`) streaming live events to stdout and `logs/system_debug.log`.
- **Rationale**: Immediate operational diagnostics without switching browser tabs.

---

## ADR-08: Dual Real-World Live News Engine with Transparent Disk Caching
- **Context**: Organizers wanted authentic Indian market headlines while preserving the offline-first zero-WAN guarantee.
- **Decision**: Built `server/real_news_feed.js` with 15-minute background sync when online and disk caching (`data/real_news_cache.json`) with cache-age reporting when offline.
- **Rationale**: Authentic live headlines when online, zero fabricated timestamps when offline.

---

## ADR-09: Multi-Type High-Resolution Canvas Charting (Area, Candlestick, OHLC Bar)
- **Context**: Finance students required technical charting (Candlesticks & OHLC Bars) without importing external CDN libraries.
- **Decision**: Engineered a zero-dependency Vanilla Canvas 2D multi-type charting engine in `public/app.js` with Intraday and Multi-Day timeframes.
- **Rationale**: 60 FPS high-DPI rendering with zero external dependencies.

---

## ADR-10: Universal Action Contract Locks (`applyActionContractLock` / `releaseActionContractLock`)
- **Context**: Rapid double-clicks on order or state-transition buttons caused duplicate WebSocket frames.
- **Decision**: Enforced client-side action contract locks with 5000ms safety timeout fallback and `ACTION_REJECTED` catch-all unlocking.
- **Rationale**: Eliminates duplicate UI submissions while ensuring buttons never stay stuck disabled.

---

## ADR-11: Modular TV Broadsheet Projector (`100dvh`, 4:3–4K, 1–16 Team Adaptive Leaderboard)
- **Context**: Auditorium projectors vary from legacy 4:3 classroom beamers to 16:9 HD and 4K LED walls, and competitions range from 1-team demos to 16-team conclaves.
- **Decision**: Locked `#projectorView` (`.tf-projector`) to `100dvh` (`overflow: hidden`) with `4:3`, `16:10`, `16:9`, and `4K` breakpoints, added the Live Event Narrative & Timeline Bar (`#projNarrativeTimelineBar`), and implemented 1-to-16 adaptive leaderboard rendering (Solo Spotlight → Showcase → 4×2 Deck → Dual-Column Broadsheet).
- **Rationale**: Guarantees zero scrollbars and instant 50-foot legibility on every screen and roster size.

---

## ADR-12: 5-Stage Extra Edition News Broadcast & 4-Layer Studio Synthesizer
- **Context**: Sudden full-screen modals interrupted student traders mid-order, while projectors needed high-drama broadcast pacing.
- **Decision**: Routed breaking news by role: Traders receive a non-blocking docked wire ribbon (`#traderNewsWireRibbon`), while Projectors present the 5-stage Extra Edition Studio Broadcast (`#projNewsBroadcastOverlay`) accompanied by a 4-layer synthesized news stinger (`playBroadcastNewsStinger`), last-5s woodblock ticks (`playStudioWoodblockTick`), and an impact lock-in gong (`playImpactLockInGong`).
- **Rationale**: Maximizes auditorium theatre without disrupting trader order execution.

---

## ADR-13: Role-Gated REST Endpoints (`X-Session-Token`) & HTTP 423 Blackout Guard
- **Context**: Public analytics endpoints could leak macro allocations or snapshots during `BLACKOUT` pauses or to unauthorized trader scripts.
- **Decision**: Protected `/api/sector-allocations`, `/api/anchor-commentary`, `/api/daily-snapshot/:day`, and `/api/real-news` with `requireRole(['HOST', 'PROJECTOR'])` (`X-Session-Token`, `403`) and `rejectDuringBlackout` (`423 Locked`).
- **Rationale**: Enforces strict role isolation and blackout secrecy across both WebSocket and REST surfaces.
