# NEWS ENGINE & SHOCK BROADCAST SPECIFICATION — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. Balanced 30-Template News Deck (`NEWS_TEMPLATE_LIBRARY`)

`server.js` replaces fixed static scripts with a balanced **30-template deck** categorized across 4 market archetypes:
- **Bullish Catalysts (9)**: Sector and macro tailwinds (`BULL_AUTO_PLI_POLICY`, `BULL_STEEL_IMPORT_DUTY`, `BULL_IT_CLOUD_CONTRACTS`, `BULL_RBI_LIQUIDITY_CUT`, `BULL_ENERGY_GREEN_CORRIDOR`, `BULL_PHARMA_USFDA_CLEAR`, `BULL_INFRA_FREIGHT_CAPEX`, `BULL_TELECOM_ARPU_HIKE`, `BULL_MACRO_GDP_SURGE`).
- **Bearish Shocks (9)**: Supply, regulatory, and macro headwinds (`BEAR_AUTO_CHIP_SHORTAGE`, `BEAR_IT_VISA_FEE_HIKE`, `BEAR_BANKING_NPA_AUDIT`, `BEAR_PHARMA_PRICE_CAP`, `BEAR_METALS_ORE_SPIKE`, `BEAR_ENERGY_CRUDE_SURGE`, `BEAR_FMCG_MONSOON_DEFICIT`, `BEAR_INFRA_PERMIT_FREEZE`, `BEAR_MACRO_RATE_HAWKISH`).
- **Mixed / Sector Rotation (6)**: Intra-sector winners vs. laggards and FX swings (`MIXED_AUTO_EV_VS_ICE`, `MIXED_BANKING_PRIVATE_VS_PSU`, `MIXED_IT_AI_AUTOMATION`, `MIXED_ENERGY_SOLAR_ROTATION`, `MIXED_FMCG_PREMIUM_SHIFT`, `MIXED_FX_RUPEE_SWING`).
- **Rumor vs. Fact-Check Twists (6 / 3 pairs)**: Speculative chatter followed by official exchange clarifications (`RUMOR_MERGER_SPECULATION` / `FACT_CHECK_ALLIANCE_DENIAL`, `RUMOR_TECH_DATA_BREACH` / `FACT_CHECK_TECH_RENEWAL`, `RUMOR_PHARMA_PLANT_HALT` / `FACT_CHECK_PHARMA_NORMAL`).

---

## 2. Seeded PRNG Shuffle & Proportional Scheduling

- **Seeded Shuffle**: `getShuffledNewsTemplates()` performs a Fisher-Yates shuffle driven by the run's Mulberry32 PRNG (`simulationRng`).
- **Adaptive Timing (`generateAutoNewsPlan` & [`server/news_scheduler.js`](../server/news_scheduler.js))**:
  - `D <= 300s`: 2 events/day (`[0.35, 0.70]`), **12s** reading window.
  - `D <= 600s`: 3 events/day (`[0.25, 0.55, 0.80]`), **18s** reading window.
  - `D <= 1200s`: 4 events/day (`[0.20, 0.45, 0.70, 0.88]`), **22s** reading window.
  - `D > 1200s`: 4 events/day (`[0.18, 0.40, 0.65, 0.85]`), **25s** reading window.
- **Proportional Scaling & Feasibility**: `recalculateNewsScheduleForDuration()` computes $t_i = \operatorname{round}(D \times p_i)$ and `validateScheduleFeasibility()` enforces $\ge 60\text{s}$ separation plus a $W_{\text{read}} + 25\text{s}$ end-of-day buffer.
- **Per-Day Idempotency**: `firedNewsEventsPerDay` (`day_${currentDay}_${event_id}`) and `eventObj.impactsApplied` ensure every news event fires at most once per day.

---

## 3. Additive `activeTransitions[]` & `readSec === 0` Handling

### 3.1 Immediate Reaction (`readSec === 0`)
In `triggerNewsEvent()`:
- When `reading_duration_sec === 0` (including `HOST_MANUAL` with `immediate: true`, or `HOST_CUSTOM` with no `reading_duration_sec`), `phase` is immediately set to `'REACTING'` and `applyNewsImpactsToStocks(eventObj)` runs at once (`reactionStartEpochMs = publishedEpochMs`, `transitionSec = Math.max(10, Number(transitionDurationSec) || 45)`).
- Otherwise `phase = 'READING'`, transitioning to `'REACTING'` when `elapsedSeconds >= reactionStartSecond` (emitting `NEWS_REACTION_START`).

### 3.2 Additive Smoothstep Shocks
`applyNewsImpactsToStocks()` scales `delta_pct` / `base_pct` by `opportunityMultiplier` (`0.75` Conservative, `1.0` Balanced, `1.45` High Opportunity) and beta sensitivity (`1 + (beta - 1) * 0.5` for `SECTOR`/`MACRO`/`GLOBAL_WEIGHTED`), pushing transitions onto `stock.activeTransitions[]`. Unhalting occurs automatically if an opposite shock hits a halted stock.

---

## 4. Real-World Live Financial News Engine (`server/real_news_feed.js`)

[`server/real_news_feed.js`](../server/real_news_feed.js) fetches Indian financial headlines (Google News Financial RSS or `NEWS_API_URL`) with a 7s abort timeout and 15-minute `startAutoNewsSync(15)` worker:
- **CDATA-Safe RSS Parser (`parseRssFeed` + `decodeHtmlEntities`)**: Strips `<![CDATA[...]]>` blocks, decodes `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`, `&apos;`, strips embedded HTML tags, and extracts `<title>`, `<pubDate>`, `<source>`, `<link>`, and `<description>`.
- **Ticker Matching & Sentiment**: `matchTickers()` matches 20 Indian equities via boundary-safe regex; `calculateSentiment()` scores bullish/bearish keywords; `deduplicateArticles()` removes duplicate headlines.
- **Offline Disk Cache**: Saves to `data/real_news_cache.json` and falls back cleanly when offline (`status: 'OFFLINE_CACHED'`). Hosts inject stories via `HOST_BROADCAST_REAL_NEWS` (using `createMarketEventFromRealNews`).

---

## 5. 5-Stage Extra Edition Studio Broadcast (`public/app.js` & `public/index.html`)

Upon `NEWS_FLASH`, `openBigBreakingNewsModal(news)` routes by role:
- **`HOST`**: Classic `#newsFlashModal` showing affected tickers (never leaked to traders/projector) and reading countdown.
- **`TRADER`**: Non-blocking docked `#traderNewsWireRibbon` (`★ EXTRA EDITION WIRE ★`) with server-clock-synced `IMPACT IN Xs` / `⚡ PRICES MOVING` / `✓ REACTION SETTLED` pill and 1-click sector filter.
- **`PROJECTOR`**: Launches `#projNewsBroadcastOverlay` + `#projNewsReactionSpotlightOverlay` across 5 synchronized broadcast stages:
  1. **Masthead Slam**: Crimson & brass header (`SPECIAL WIRE DISPATCH — EXTRA EDITION`), category pill, wall-clock timestamp, and `heavy_news_boom` audio cue.
  2. **Reading & Strategy Window**: `READING & STRATEGY WINDOW` with 60fps SVG ring countdown and linear bar transitioning `timer-gold` -> `timer-amber` ($\le 10\text{s}$) -> `timer-crimson` ($\le 5\text{s}$) with `playStudioWoodblockTick()` on seconds 5..1.
  3. **Split-Screen Live Reaction ($T_{\text{read}} = 0$)**: Fires `playImpactLockInGong()`, switches stage to `⚡ MARKET REACTING NOW`, and expands `#projBroadcastLiveReactionCol` showing the top 5 moving equities in real time.
  4. **Post-News Reaction Spotlight**: On `NEWS_REACTION_SPOTLIGHT` (emitted as each transition completes), `#projNewsReactionSpotlightOverlay` renders start vs. end price, percentage surge/plunge badge, and Canvas trajectory curve for 14 seconds.
  5. **Auto-Settlement**: Broadcast overlays dismiss cleanly back to the active projector rotation (`SCENE_MARKET_BOARD` / `SCENE_INDICES` / etc.).
