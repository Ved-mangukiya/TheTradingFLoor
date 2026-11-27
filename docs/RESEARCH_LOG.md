# RESEARCH LOG & TECHNICAL REFERENCES — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This document records the mathematical models, institutional financial standards, and browser engineering references implemented in **The Trading Floor Championship v3.0.0**.

---

## 1. Mathematical & Financial Market Modeling (`server/market_engine.js`)

### 1.1 Multi-Factor Log-Return Engine with Seedable Mulberry32 PRNG
- **PRNG & Variates**: Uses a 32-bit cryptographically seeded **Mulberry32 PRNG** (`createSeededRng`) paired with the **Box-Muller transform** (`randomGaussian`) for reproducible audits or fresh cryptographic entropy per competition run.
- **5-Factor Log-Return Model (`computeMultiFactorStep`)**:
  1. Market-wide systemic influence (18% weight, beta-scaled).
  2. Sector-level correlated influence (22% weight).
  3. Company-specific idiosyncratic Gaussian shock (45% weight) + unbiased micro-drift.
  4. Randomized-phase cyclical intraday wave (`initializeStockStochastics`, 20% weight).
  5. Gentle Ornstein-Uhlenbeck mean-reversion pull toward `dayOpenPrice`.
- **Smoothstep Shock Interpolation (`smoothstep`)**: News shocks interpolate smoothly via $S(u) = 3u^2 - 2u^3$ after the reading window expires.
- **Verification Status**: VERIFIED in `server/market_engine.js` and `tests/test_unified_master_flow.js`.

### 1.2 Directional BSE / NSE Circuit Breaker Standards
- **Reference**: Securities and Exchange Board of India (SEBI) Equity Circuit Filter Guidelines.
- **Implementation**: Intraday reference price check against immutable `dayOpenPrice` triggers at configurable threshold (default `±20%`). Upper circuit restricts BUY while permitting SELL; Lower circuit restricts SELL while permitting BUY; counter-directional order flow injects recovery liquidity.
- **Verification Status**: VERIFIED in `tests/test_unified_master_flow.js` (Phase 7).

---

## 2. Web Technologies, Audio Synthesis & Canvas Rendering (`public/app.js?v=3.0.0`)

### 2.1 Web Audio API Zero-Asset Institutional Synthesizer
- **Reference**: W3C Web Audio API (`AudioContext`, `OscillatorNode`, `BiquadFilterNode`, `GainNode`, `AudioBufferSourceNode`).
- **Implementation**: Programmatic synthesis for the **4-Layer Broadcast News Stinger** (`playBroadcastNewsStinger`: sub-bass drop + bandpass teleprinter burst + category-aware 3-note motif + sonar siren), **Woodblock Countdown Ticks** (`playStudioWoodblockTick`), **Impact Lock-In Gong** (`playImpactLockInGong`), opening/closing bells, circuit klaxons, and multi-octave D-Major winner fanfares (`champion_fanfare_epic`).
- **Verification Status**: VERIFIED across Chrome, Edge, Safari, and Firefox with zero external audio files.

### 2.2 Multi-Type Vanilla Canvas 2D Charting Engine
- **Reference**: Cubic Bezier spline smoothing (`drawSmoothBezierSparkline`) and high-DPI `devicePixelRatio` Canvas 2D rendering.
- **Implementation**: Supports instant 1-click switching in `#fullChartModal` across **Line / Area**, **Japanese Candlestick** (OHLC bodies + shadow wicks), and **OHLC Bar** views across Intraday and Multi-Day timeframes, with interactive snapping crosshair coordinates.
- **Verification Status**: VERIFIED in `public/app.js` with zero external charting dependencies.
