# Intelligent Projector Presentation Cycle, TV Broadsheet & Winner Reveal (v3.0.0)

## 1. Overview
The stage projector terminal (`/?role=projector&pass=screen` or `/?role=PROJECTOR`) renders the **Modular TV Broadsheet Projector** (`#projectorView` / `.tf-projector`), engineered specifically for zero-scroll auditorium displays across `4:3` (1024×768), `16:10`, `16:9` (1920×1080), and `4K` (2560×1440 / 3840×2160) resolutions. It operates in 100% offline-first mode over WebSockets synchronized with the authoritative Node.js server.

---

## 2. Viewport Lock & Universal Aspect-Ratio Responsiveness
- **Zero-Scroll Lock (`100dvh`)**: `.tf-projector` enforces `height: 100dvh`, `width: 100vw`, and `overflow: hidden` so audience displays never require mouse scrolling.
- **Aspect-Ratio Media Rules (`public/style.css?v=3.0.0`)**:
  - **4:3 Legacy Projectors (`max-aspect-ratio: 4/3`)**: Compresses header/card padding, scales sparklines to `48px`, and hides timeline step pills so the live storyline headline remains completely legible.
  - **16:10 / 16:9 Widescreen HD (`min-aspect-ratio: 16/10`)**: Balanced 4×2 grid (`grid-template-columns: repeat(4, minmax(0, 1fr))`) with `75px` sparkline canvases.
  - **4K Auditorium Displays (`min-width: 2560px`)**: Scales tickers (`34px`), prices/clocks (`40px`), narrative headlines (`22px`), and sparklines (`110px`).

---

## 3. Live Event Narrative & Timeline Bar (`#projNarrativeTimelineBar`)
Positioned permanently beneath the broadsheet masthead header, the narrative bar tells the story of the trading day in real time (`public/app.js`):
1. **5-Stage Tournament Timeline Stepper (`#projTimelineStepper`)**:
   - `1. OPENING BELL` (`#projStep_1`)
   - `2. MID-SESSION` (`#projStep_2`)
   - `3. POWER HOUR` (`#projStep_3`)
   - `4. CLOSING BELL` (`#projStep_4`)
   - `5. SETTLEMENT` (`#projStep_5`)
2. **Live Storyline Wire (`#projNarrativeText`)**: Synthesizes real-time floor narratives (standby status, circuit halts, breaking wires, active leader + top market gainer, blackout/pause notices, or day settlement).
3. **Floor Sentiment Gauge (`#projNarrativeSentiment`)**: Computes aggregate advancing vs. declining momentum across active companies (`sentiment-bullish`, `sentiment-bearish`, `sentiment-neutral`).

---

## 4. Zero-Scroll Automatic Stock Board Pagination (`SCENE_MARKET_BOARD`)
To guarantee 100% visibility across 20 verified NSE equities without scrolling:
1. **8 Cards Per Page (4×2 Grid)**: Uses 8 persistent DOM card slots (`#projCardSlot_0`..`#projCardSlot_7`) — 20 stocks paginate cleanly across 3 pages (1–8, 9–16, 17–20).
2. **Smooth Auto-Rotation**: Flips pages every **8 seconds** and loops back to Page 1.
3. **Stable In-Place Updates**: Incoming WebSocket `TICK_UPDATE` frames update prices, % deltas, and Bezier sparklines in place without destroying canvas contexts or resetting the 8s flip timer.
4. **Manual Controls**: Displays `📄 Page X of Y` alongside `[◀]`, `[⏸]`, and `[▶]` controls.

---

## 5. Persistent Spotlight: Top Percentage Gainer, Loser & Market Breadth
Located permanently above the stock grid (`#projMarketSpotlightBar`):
- **Top Percentage Gainer (`#projTopGainerCard`)**: Evaluates maximum percentage gain vs. `dayOpenPrice`; deterministic alphabetical tie-break (`a.ticker.localeCompare(b.ticker)`).
- **Top Percentage Loser (`#projTopLoserCard`)**: Evaluates minimum (most negative) percentage change across enabled companies.
- **Market Breadth (`#projBreadthCard`)**: Live advancing (`▲`) vs. declining (`▼`) count across all enabled stocks.

---

## 6. 5-Stage Extra Edition Studio News Broadcast Overlay (`#projNewsBroadcastOverlay`)
When breaking news fires during live trading, the projector automatically presents a theatrical broadcast takeover without losing background state:
1. **Stage 1 — Crimson & Brass Masthead Slam**: Displays `SPECIAL WIRE DISPATCH — EXTRA EDITION`, category badge (`MACRO`, `SECTOR`, `RUMOR`, `FACT_CHECK`, `REAL_WORLD`), and official IST wall-clock timestamp, accompanied by the **4-Layer Broadcast News Stinger**.
2. **Stage 2 — Reading & Strategy Window (`T_read > 0`)**: Shows headline, plain-English brief, linear progress strip, and a 60fps SVG circular countdown timer (`timer-gold` → `timer-amber` → `timer-crimson`). Plays **woodblock countdown ticks** (`playStudioWoodblockTick`) on the final 5 seconds.
3. **Stage 3 — Impact Lock-In & Split-Screen Live Reaction (`T_read = 0`)**: Fires the **impact lock-in gong** (`playImpactLockInGong`), transitions `#projBroadcastSplitGrid` to `.split-active`, and reveals `#projBroadcastLiveReactionCol` (`⚡ MARKET REACTING NOW`) showing the top 5 moving equities updating in real time.
4. **Stage 4 — Reaction Window Completion**: Auto-closes cleanly after `reactionEndEpochMs`, returning smoothly to the underlying scene.
5. **Stage 5 — Narrative & Scene Archive**: Persists the story in `SCENE_NEWS` and the Live Event Narrative bar.

---

## 7. Multi-Scene Intelligent Cycle & 1-to-16 Adaptive Leaderboard
The projector cycles every **12 seconds** (configurable 5–60s) across 5 scenes:
1. `SCENE_MARKET_BOARD`: Paginated company cards with persistent Top Gainer/Loser spotlight and Bezier sparklines.
2. `SCENE_INDICES`: Benchmark `NIFTY_TF20` and 6 sector indices with Vanilla Canvas trendlines.
3. `SCENE_STRATEGY`: Audience-friendly macro sector allocations (Banking %, IT %, Auto %, Energy %, Metals %, Cash %) with zero stock ticker leakage.
4. `SCENE_LEADERBOARD`: **1-to-16 Team Adaptive Leaderboard** that automatically selects the optimal layout for the active team count:
   - `0` teams: Trading Desks Standby card.
   - `1` team: `.proj-solo-spotlight` full-width Solo Desk Exhibition Spotlight.
   - `2–4` teams: `.proj-teams-showcase` side-by-side showcase cards.
   - `5–8` teams: `.proj-teams-deck` 4×2 cards deck.
   - `9–16` teams: `.proj-dual-board` split dual-column broadsheet table (Ranks 1–8 left, Ranks 9–16 right).
5. `SCENE_NEWS`: Journalistic breaking wires archive with official timestamps.

---

## 8. Host Remote Controls & Embedded Winner Reveal Stage
- **Host Remote Commands**: `HOST_UPDATE_PROJECTOR_MODE` (`AUTO_CYCLE` / `FIXED_SCREEN` + scene duration), `HOST_SET_PROJECTOR_BOARD_PAGE`, and `HOST_TOGGLE_PROJECTOR_BOARD_PAUSE`.
- **Day Conclusion Banner**: `#projDayCompletedBanner` displays audited daily closing standings when `status === 'DAY_COMPLETED'`.
- **Embedded Winner Reveal Stage (`#projectorWinnerStage`)**: Triggered by `HOST_START_WINNER_PRESENTATION` and navigated via `HOST_SET_PRESENTATION_SCENE` across 6 scenes: `SCENE_INTRO`, `SCENE_BRONZE`, `SCENE_SILVER`, `SCENE_CHAMPION` (with animated trophy & confetti), `SCENE_PODIUM`, and `SCENE_STANDINGS`. Exiting via `HOST_EXIT_WINNER_PRESENTATION` returns cleanly to the market cycle.
