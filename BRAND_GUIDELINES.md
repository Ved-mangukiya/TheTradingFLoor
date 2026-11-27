# BRAND_GUIDELINES.md — THE TRADING FLOOR BRAND IDENTITY & DESIGN SYSTEM (v3.0.0)

> **AUTHORITATIVE DESIGN SPECIFICATION**: This document establishes the official brand identity, **Master Vintage Broadsheet Design System v3.0** tokens, physical card-stock architecture, interaction patterns, and timeless product standards for **The Trading Floor**. All screens, modals, and future extensions MUST adhere strictly to these principles. See also [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

---

## 1. BRAND ESSENCE & PERSONALITY

- **Product Name**: The Trading Floor
- **Tagline**: Institutional Market Simulation & Championship Arena
- **Brand Personality**: Timeless, aristocratic, mathematically rigorous, ultra-clean, and prestigious.
- **Core Aesthetic**: **Master Vintage Broadsheet Design System v3.0** — Aged Linen (`#f6f1e5`), FT Salmon Peach (`#fbf0e4`), and NYT Heritage Cream (`#faf8f3`) paper surfaces, archival printer's inks (`#18120a`), pastoral sage/crimson financial accents, letterpress financial ledgers, and WCAG AAA auditorium-grade contrast with zero external CDN dependencies.

---

## 2. COLOR PALETTE & SEMANTIC DESIGN TOKENS (v3.0.0)

The color palette is calibrated for high luminance in both brightly lit college trading halls and auditorium projectors (`4:3` to `4K`).

### 2.1 Archival Broadsheet Surfaces (`:root`)
| Token | Hex / Value | Description & Purpose |
|---|---|---|
| `--paper-base` | `#f6f1e5` | Core Aged Linen broadsheet background |
| `--paper-surface` | `#faf7f0` | Elevated editorial surface |
| `--paper-panel` | `#efe7d5` | Secondary textured ledger panel |
| `--paper-old` | `#e5dac0` | Aged archival accent surface |
| `--paper-tint` | `#dcceb0` | Muted border/header tint |
| `--paper-card` | `#fdfbf7` | Top-layer card-stock paper surface |
| `--paper-highlight` | `#fffefb` | Pure highlight & form input surface |

### 2.2 Archival Printer's Inks (WCAG AAA Compliant)
| Token | Hex / Value | Role & Application |
|---|---|---|
| `--ink-black` | `#18120a` | Primary letterpress headlines, figures, metrics |
| `--ink-dark` | `#2b2216` | Primary UI body text and labels |
| `--ink-brown` | `#493926` | Secondary subtitles, table headers, captions |
| `--ink-light` | `#735f47` | Metadata, timestamps, hints |
| `--ink-muted` | `#938069` | Fine security prints and dividers |
| `--ink-faint` | `#b8a892` | Hairline rules and subtle borders |

### 2.3 Financial Semantic & Editorial Accents
| State | Primary Ink | Pastel Fill | Border / Soft |
|---|---|---|---|
| **Profit / Bull / Active** | `--bull-sage`: `#2e4d25` | `--bull-pastel`: `#eef5ea` | `--bull-border`: `#4e783f` |
| **Loss / Bear / Alert** | `--bear-crimson`: `#782823` | `--bear-pastel`: `#faecea` | `--bear-border`: `#a84841` |
| **Warning / Sepia** | `--sepia-amber`: `#7c4617` | `--sepia-pastel`: `#fbf2e6` | `--sepia-amber-soft`: `#a05d21` |
| **Institutional / Navy** | `--navy-slate`: `#1c2a3d` | `--navy-pastel`: `#eaf0f7` | `--navy-slate-soft`: `#2f435f` |

---

## 3. TYPOGRAPHY SYSTEM

Typography relies on offline-safe font stacks to guarantee zero remote CDN dependencies.

```css
--font-serif: 'Newsreader', 'Playfair Display', 'Libre Baskerville', Georgia, serif;
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', 'IBM Plex Mono', Consolas, monospace;
```

### 3.1 Type Hierarchy
1. **Product Wordmark**: Serif, 22–32px, Bold 800, letter-spacing `-0.02em`, color `--text-forest`.
2. **Page & Section Titles**: Serif, 20–28px, Bold 700–800, line-height `1.25`, color `--text-forest`.
3. **Card Headings**: Serif or Semi-bold Sans, 16–22px, Bold 700, color `--ink`.
4. **Body Text**: Sans-serif, 13–15px, Regular 400 or Medium 500, line-height `1.55`, color `--ink-2`.
5. **Ledger & Financial Values**: Monospace, 13–28px, Bold 700–900, tabular figures, color `--ink`.
6. **Badges & Meta**: Sans-serif / Monospace, 9–11px, Bold 800, uppercase, letter-spacing `0.06em`.

---

## 4. THE PHYSICAL CARD-STOCK SYSTEM

All primary interface containers follow the physical card architecture established in `card.html`:

1. **Card Base (`.luxury-card-stock`)**:
   - Background: Pure ivory paper (`#FFFDF9`) with subtle warm edge borders.
   - Border radius: `20px` (or `16px` for compact widgets).
   - Border: `1.5px solid rgba(48, 34, 10, 0.22)`.
   - Shadow: Layered ambient depth `0 20px 48px -10px rgba(10, 18, 30, 0.18)`.
2. **Metallic Crest (`.crest-gold`)**:
   - `42px` × `42px` rounded gold medallion with dark navy core and high-contrast `TF` monogram.
3. **Gold Foil Badge (`.badge-gold-foil`)**:
   - Scalloped 64-point metallic seal with crisp uppercase serif typography.
4. **Official Security Ribbon (`.official-security-ribbon`)**:
   - Anchored at card bottom: displays cryptographic fair-play indicators (`✦ Official Event Cryptographic Ledger ✦`) preventing intelligence leaks.
5. **Hero Action Box (`.hero-action-box`)**:
   - Dotted letterpress frame containing major state announcements (`STANDBY`, `PAUSED`, `CONCLUDED`).

---

## 5. BUTTON & ACTION CONTRACT SYSTEM

Every button that triggers an authoritative state transition or API action MUST follow the **Universal Action Contract**:

```javascript
applyActionContractLock(buttonElement, 'Processing...');
// ... dispatch WebSocket frame ...
// Upon ACK or ACTION_REJECTED: releaseActionLockById(...) or releaseAllActionLocks()
```

- **5,000ms Safety Timeout**: If the network drops, the button automatically unlocks and restores its original label.
- **Zero Double-Click**: Rapid duplicate clicks in-flight are instantly discarded.
- **Button Variants**:
  - `.btn-sage`: British racing green primary action button.
  - `.btn-champagne`: Warm gold highlight action button.
  - `.btn-outline`: Subtle bordered ivory button for non-destructive actions.
  - `.btn-danger`: Crimson alert button for emergency stop and reset.

---

## 6. MODAL & OVERLAY LIFECYCLE RULES

To permanently prevent stuck overlays and invisible blocking layers:
1. **Body Scroll Lock Coordination**:
   - Adding `body.modal-open` locks page scroll while a modal is active.
   - Closing ANY modal MUST invoke `document.body.classList.remove('modal-open')` immediately.
2. **Backdrop & ESC Key Dismissal**:
   - All modals MUST dismiss when clicking the backdrop: `onclick="if (event.target === this) dismissModal();"`.
   - Pressing the `Escape` key MUST close active modals cleanly.
3. **State Guard**:
   - User dismissals must set explicit flags (e.g. `podiumDismissedByUser = true`) so subsequent background ticks do NOT forcibly re-open the dialog.

---

## 7. MOTION, HOVER & PROJECTOR AUTO-HOVER

- **Trader & Host Desks**:
  - Hover tilt is bounded strictly to the card’s bounding box plus a **45px outer buffer**.
  - Small, organic, smooth tilt (`max ±2.2°`, gentle depth) using `perspective(1200px)` ("just feel").
  - When the cursor exits the 45px buffer, the card smoothly glides back to rest (`targetRx = 0, targetRy = 0`).
- **Auditorium Projector View**:
  - Operates autonomously with continuous ambient orbital floating (`Math.sin` / `Math.cos`).
  - **Zero Cursor**: Projector screens enforce `cursor: none !important;` so mouse cursors are never visible during live presentations.

---

## 8. NEWS MANAGEMENT & INTERACTIVE DISPATCHES

1. **Confidentiality Guard**:
   - Quantitative percentage impacts (`impacts: { RELIANCE: 12% }`) are broadcast **ONLY to the Host**.
   - Traders and Projectors receive neutral journalistic narratives and simple explanations without private numbers.
2. **Interactive Dispatch Reader (`#fullNewsModal`)**:
   - Clicking any sidebar item opens the full story in a luxury financial wire reader modal.
   - Displays headline, time, simple explanation, and affected sector tags in plain English.
3. **Duplicate Shock Prevention**:
   - Server enforces idempotent firing per event ID and per day (`firedNewsEventsPerDay`). Duplicate trigger requests are safely rejected.

---

## 9. TIMELESSNESS RULES (THE ZERO-HARDCODING POLICY)

1. **Permanent Product Brand**:
   - Always refer to the platform canonically as **The Trading Floor**.
   - NEVER hardcode a specific year (e.g. "Championship Edition") into static logos, headings, or core templates.
2. **Dynamic Event Titles**:
   - The active event title is dynamic: `gameState.title || 'The Trading Floor Championship'`.
   - Host event configuration in Step 1 allows hosts to name their tournament for any academic year or edition.
3. **Dynamic Dates & Timers**:
   - Daily clocks and schedules calculate dynamically from `gameState.scheduledStartTime` and `gameState.elapsedSeconds`.
4. **Dynamic Copyright**:
   - All footers use `<span class="current-year"></span>` initialized via `new Date().getFullYear()`.

---

## 10. PRODUCT VOICE & COPYWRITING STANDARDS

- **Plain English**: Use easy, conversational language that beginner business students and professors understand instantly.
- **Consistent Terminology**:
  - Use `Start Trading` (not "Begin Session" or "Go Live").
  - Use `Pause Market` (not "Halt Trading Floor").
  - Use `Conclude Day` (not "Finish Round").
  - Use `Conclude Championship` (not "End Tournament").
- **Clear State Messaging**:
  - Waiting Room: *"Tournament Waiting Room • Desk Connected & Armed"*
  - Soft Pause: *"Trading Session Paused by Host • Order Book Frozen"*
  - Day Concluded: *"Day Completed • Audited Daily Settlement Snapshot"*
  - Championship Concluded: *"Championship Concluded • Audited Standings Finalized"*

---

## 11. INSTITUTIONAL CHARTING & TERMINAL STREAM AESTHETICS

### 11.1 High-Resolution Multi-Type Charting Modal (`#fullChartModal`)
- **Aesthetic**: Deep ivory backdrop with high-contrast institutional grid lines and Fritsch-Carlson monotone cubic smoothing.
- **Color Discipline**:
  - Bullish price action: `--price-up` (`#0F683C` / `#218653`).
  - Bearish price action: `--price-down` (`#B42318` / `#C64B4B`).
  - Baseline guide: Dashed muted gold line (`var(--champagne-accent)`).
- **Chart Style Switcher**: Minimalist pill switcher (`Line / Area`, `Candlestick`, `OHLC Bar`) positioned beside the timeframe toggles (`Today`, `All Days`).
- **Candlestick bodies**: Real rectangles with crisp solid borders; shadow wicks extending to High and Low extremes with 1.5px stroke width.
- **OHLC Bars**: Central vertical spine with perpendicular 4px horizontal tick marks (Open on left, Close on right).

### 11.2 Executive Terminal Matching Stream (`server/logger.js`)
- Formatted strictly with ANSI escape sequences for readability on high-resolution Linux/macOS/Windows PowerShell terminals.
- High-visibility 12-hour timestamps in dim gray (`HH:MM:SS AM/PM`).
- High-contrast square status badges (`[BUY FILLED]`, `[SELL FILLED]`, `[CIRCUIT BREAKER]`, `[BREAKING NEWS]`, `[DESK CONNECT]`) ensuring event directors can monitor the trading floor at a glance from across the room.

