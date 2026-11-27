# DESIGN SYSTEM & UI TOKENS — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. Visual Direction & Aesthetic Philosophy

**The Trading Floor Championship** (`public/style.css?v=3.0.0`) adheres to a **Master Vintage Broadsheet & Warm Ivory Luxury Financial Terminal** aesthetic.
Unlike generic dark-neon crypto dashboards or plain gray administrative portals, this interface evokes the timeless prestige of an archival financial broadsheet and institutional wealth management desk, combining:
- Warm archival paper and alabaster broadsheet backgrounds (`--paper-base`, `--paper-surface`, `--paper-card`) with subtle inline SVG paper grain (`--grain`).
- Deep archival ink typography (`--ink-black`, `--ink-dark`, `--ink-brown`).
- Bullish forest sage (`--bull-sage`) and bearish crimson (`--bear-crimson`) market deltas paired with champagne gold crest accents (`--gold-crest`).
- Crisp editorial ink borders (`--border-dark`, `--border-aged`) and offset broadsheet card shadows (`--shadow-sm`, `--shadow-md`, `--shadow-paper`).
- Tabular monospace numerals ensuring prices, quantities, and clocks never jitter or shift during live 1.5s ticks.

---

## 2. Color Palette & CSS Variables (`public/style.css?v=3.0.0`)

```css
:root {
  /* Archival Paper Canvas */
  --paper-base:      #f6f1e5;
  --paper-surface:   #faf7f0;
  --paper-panel:     #efe7d5;
  --paper-old:       #e5dac0;
  --paper-tint:      #dcceb0;
  --paper-card:      #fdfbf7;
  --paper-highlight: #fffefb;

  /* Editorial Ink Hierarchy */
  --ink-black:       #18120a;
  --ink-dark:        #2b2216;
  --ink-brown:       #493926;
  --ink-light:       #735f47;
  --ink-muted:       #938069;
  --ink-faint:       #b8a892;

  /* Market Trading Indicators (High-Contrast) */
  --bull-sage:       #2e4d25;
  --bull-sage-soft:  #3f6633;
  --bull-pastel:     #eef5ea;
  --bull-border:     #4e783f;

  --bear-crimson:      #782823;
  --bear-crimson-soft: #963832;
  --bear-pastel:       #faecea;
  --bear-border:       #a84841;

  --sepia-amber:     #7c4617;
  --sepia-pastel:    #fbf2e6;
  --navy-slate:      #1c2a3d;
  --navy-pastel:     #eaf0f7;
  --gold-crest:      #b48b26;
  --gold-pastel:     #faf4de;

  /* Borders & Offset Broadsheet Elevation */
  --border-dark:     #2b2216;
  --border-mid:      #78644e;
  --border-aged:     #b7a48a;
  --border-light:    #d8c9b2;
  --border-faint:    #e9dec9;

  --shadow-sm:       2px 2px 0 var(--border-dark);
  --shadow-md:       4px 4px 0 var(--border-dark);
  --shadow-lg:       7px 7px 0 var(--border-dark);
  --shadow-paper:    0 4px 14px rgba(43, 34, 22, 0.08), 2px 2px 0 var(--border-dark);
  --radius-sm:       4px;
  --radius-md:       6px;
  --radius-lg:       8px;
  --radius-xl:       12px;
}
```

Legacy component aliases (`--bg-ivory`, `--card-white`, `--surface-cream`, `--text-forest`, `--text-charcoal`, `--text-muted`, `--champagne-accent`, `--price-up`, `--price-down`, `--error-red`) map cleanly onto the archival broadsheet tokens. High-contrast obsidian overrides apply to `#blackoutOverlay` and `#countdownOverlay` (`.blackout-card`).

---

## 3. Typography Hierarchy (Zero-CDN Offline Stacks)

To maintain 100% offline autonomy without external CDN font requests:

```css
--font-masthead:   'Playfair Display', Georgia, 'Times New Roman', serif;
--font-headline:   'Old Standard TT', Georgia, 'Times New Roman', serif;
--font-body:       'Crimson Text', Georgia, Garamond, serif;
--font-typewriter: 'Courier Prime', 'Courier New', monospace;
--font-gothic:     'IM Fell English', Georgia, serif;
--font-serif:      var(--font-masthead);
--font-sans:       'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
--font-mono:       var(--font-typewriter);
```

- **Mastheads & Event Headings**: `--font-masthead`, font-weight 800–900, `--ink-black`.
- **Editorial Headlines & News**: `--font-headline` / `--font-serif`.
- **UI Controls & Tables**: `--font-sans` with tabular lining numerals (`font-variant-numeric: tabular-nums`) in `--font-mono`.

---

## 4. Component Standards

### 4.1 Luxury Broadsheet Cards (`.luxury-card`)
- Crisp archival card surface (`--paper-card`), subtle warm border (`--subtle-border`), and paper elevation shadow.
- Used across Host Hubs 1–4, Trader Desk cards, and Sound Console panels.

### 4.2 Interactive Badges (`.badge`)
- Padding `3px 8px`, border-radius `var(--radius-sm)`, uppercase `10px–11px`, font-weight 700.
- State variants: `.badge-active` (`● ACTIVE`), `.badge-paused` (`⏸ PAUSED`), `.badge-halted` (`⛔ HALTED`), `.badge-champagne` (`★ GRAND CHAMPION ★`).

### 4.3 Order Ticket Modal (`#orderModal`)
- Tabbed BUY / SELL switcher updating visual styling and budget shortcuts.
- Stepper controls (`−` / `+`) and quick lot pills (`+1`, `+5`, `+10`, `+25`, `+50`, `+100`).
- Dynamic budget pills: `25%`, `50%`, `75%`, `Max` cash / `All` held shares.
- Real-time affordability recalculation showing gross value, 10 bps transaction fee, and remaining cash before order submission.

### 4.4 High-Resolution Multi-Type Chart Modal (`#fullChartModal`)
- **1-Click Chart View Switcher (`#chartTypeTabs`)**:
  - `📈 Line / Area` (`#btnChartType_AREA`): Smooth gradient area fill with cubic spline curve.
  - `🕯️ Candlestick` (`#btnChartType_CANDLE`): Real bodies (Open, High, Low, Close) with upper/lower shadow wicks.
  - `📊 OHLC Bar` (`#btnChartType_BAR`): Classic financial range bar with open/close ticks.
- **Timeframe Selector (`#chartTimeframeTabs`)**: `Today (Intraday)` (`#btnChartTf_TODAY`) and `All Days (Multi-Day)` (`#btnChartTf_ALL`).
- **Metrics Grid & Crosshair**: Four-column monospace summary (Day Open, Day High, Day Low, Base Price) with interactive snapping crosshair tooltip.

### 4.5 Modular TV Broadsheet Projector (`.tf-projector` / `#projectorView`)
- **Zero-Scroll Viewport Lock**: `height: 100dvh`, `width: 100vw`, `overflow: hidden` — never overflows or shows scrollbars.
- **Universal Aspect-Ratio Responsiveness**:
  - `4:3` (`@media (max-aspect-ratio: 4/3)`): Compact padding, tighter 4×2 grid, hides timeline stepper pills so the narrative headline has full width.
  - `16:10` & `16:9` (`@media (min-aspect-ratio: 16/10)`): Balanced 4×2 card grid and 75px sparklines.
  - `4K` (`@media (min-width: 2560px)`): Scaled typography (`34px` tickers, `40px` prices/clocks, `110px` sparklines).
- **Live Event Narrative & Timeline Bar (`.proj-narrative-bar`)**: 5-stage tournament stepper (`.proj-timeline-step`), live storyline wire with pulsing red dot, and floor sentiment badge (`.sentiment-bullish`, `.sentiment-bearish`, `.sentiment-neutral`).
- **1-to-16 Team Adaptive Leaderboard**: `.proj-solo-spotlight` (1 team), `.proj-teams-showcase` (2–4 teams), `.proj-teams-deck` (5–8 teams), and `.proj-dual-board` (9–16 teams dual-column table).

### 4.6 5-Stage Extra Edition News Broadcast System
- **Trader Non-Blocking Wire Ribbon (`.trader-wire-ribbon` / `#traderNewsWireRibbon`)**: Docked crimson/gold broadsheet alert banner at the top of the Trader Desk with live countdown pill and progress track, leaving order controls unobstructed.
- **Projector Studio Broadcast Overlay (`.proj-broadcast-overlay` / `#projNewsBroadcastOverlay`)**: Crimson & brass masthead slam (`SPECIAL WIRE DISPATCH — EXTRA EDITION`), 60fps SVG ring countdown timer, linear progress strip, and split-screen live mover column (`.proj-broadcast-body.split-active`) that reveals at `T_read = 0`.

### 4.7 Executive Terminal ANSI Design Standards (`server/logger.js`)
- **12-Hour Telemetry Timestamp**: Monospace gray timestamp (`HH:MM:SS AM/PM`).
- **Standardized ANSI Status Badges**: `[BUY FILLED]` (`▲`), `[SELL FILLED]` (`▼`), `[CIRCUIT BREAKER]`, `[CIRCUIT RELEASE]`, `[BREAKING NEWS]` (`⚡`), `[DESK CONNECT]`.
