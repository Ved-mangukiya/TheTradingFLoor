# Live Event Anchor & Host Commentary Prompts Engine (v3.0.0)

## 1. Overview
The Event Anchor Commentary Engine (`generateAnchorCommentary()` in `server.js`) generates dynamic, data-driven talking points for the master of ceremonies (emcee), faculty host, or student commentators during the competition.

---

## 2. Core Principles & Security Guardrails
1. **100% Real Data**: Prompts are derived solely from audited server math (rank deltas, cash reserves, index momentum, sector concentration), capped at the top 6 most relevant highlights.
2. **Strict Trading Neutrality**: Prompts never provide investment advice, buy/sell recommendations, or future price predictions.
3. **No Information Leakage**: Commentaries discuss macro sector shifts and public standings, never revealing private unreleased news or individual stock ticker bets.
4. **Protected Endpoint & Blackout Guard**:
   - Endpoint: `GET /api/anchor-commentary`
   - Protected by `requireRole(['HOST', 'PROJECTOR'])` — requires a valid `X-Session-Token` (header or query parameter), returning `403 Forbidden` for Trader or unauthenticated calls.
   - Protected by `rejectDuringBlackout` — returns `423 Locked` (`"Market data is locked during blackout."`) to non-Host callers during `BLACKOUT` or `EMERGENCY_HALT`.

---

## 3. Categories of Generated Prompts

| Category (`type`) | Trigger Condition | Example Anchor Talking Point |
| :--- | :--- | :--- |
| `LEADER` | 1st Place Desk (`standings[0]`) | *"Team 1 commands 1st Place at ₹5,38,200 with heavy Banking weighting (48%)."* |
| `CONCENTRATION` | Sector Allocation $\ge 45\%$ | *"Team 3 has allocated 52% of their fund directly into Automobile."* |
| `CASH` | Uninvested Cash $\ge 40\%$ | *"Beta Bulls is holding 44% in pure cash (₹2,20,000), poised for market dips."* |
| `INDEX` | Benchmark Shift $\ge \pm 1.5\%$ | *"TTF NIFTY 20 (Benchmark) has moved +2.1% from session open, shifting portfolio valuations."* |
| `MOMENTUM` | Rank Surge $\ge +2$ spots vs. prior day | *"Alpha Kings has surged +3 spots on the leaderboard today into Rank #2!"* |

---

## 4. Host Integration
- Available in **🖥️ 4. Stage & Results → 🎙️ Anchor Commentary Prompts**.
- Features 1-click **📋 Copy** buttons to copy prompts directly to clipboard for live stage delivery.
- Also streamed in Host/Projector `TICK_UPDATE` payloads (when not in `BLACKOUT`).
