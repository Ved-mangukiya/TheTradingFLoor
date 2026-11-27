# REAL MARKET INDICES & BENCHMARKING ENGINE (v3.0.0)

## 1. Overview

In [`server/accounting.js`](../server/accounting.js) (`calculateMarketIndices`), **The Trading Floor Championship** computes **7 real-time market indices** (`NIFTY_TF20` broad benchmark + 6 sector indices) across all enabled equities (`isEnabled !== false`).

---

## 2. Calculated Indices Catalogue

| Index ID | Display Name | Sector Tag | Base Value | Constituent Tickers (Live & Test Universe) |
| :--- | :--- | :--- | :--- | :--- |
| `NIFTY_TF20` | `TTF NIFTY 20 (Benchmark)` | `MARKET BENCHMARK` | `25,000.00` | All currently enabled (`isEnabled !== false`) equities |
| `BANK_TF` | `TTF BANK NIFTY` | `BANKING & FINANCE` | `50,000.00` | `HDFCBANK`, `ICICIBANK`, `SBIN`, `BAJFINANCE`, `CROWNBNK` |
| `IT_TF` | `TTF IT (Tech)` | `INFORMATION TECH` | `35,000.00` | `TCS`, `INFY`, `NEXUSTECH`, `CYBERINF` |
| `AUTO_TF` | `TTF AUTO (Mobility)` | `AUTOMOBILE` | `22,000.00` | `TATAMOTORS`, `MARUTI`, `M&M`, `APEXAUTO`, `VELOCAR` |
| `ENERGY_TF` | `TTF ENERGY & POWER` | `ENERGY & POWER` | `18,000.00` | `RELIANCE`, `NTPC`, `POWERGRID`, `ADANIGREEN` |
| `METALS_TF` | `TTF METALS & INFRA` | `METALS & INFRA` | `12,000.00` | `LT`, `TATASTEEL`, `JSWSTEEL` |
| `CONSUMER_TF` | `TTF CONSUMER & PHARMA` | `CONSUMER & PHARMA` | `16,000.00` | `ITC`, `HINDUNILVR`, `SUNPHARMA`, `TITAN`, `AIRTEL` |

- Any sector index with zero enabled constituents in the active universe is omitted (`filter(Boolean)`).
- `CONSUMER_TF` includes `AIRTEL` alongside `ITC`, `HINDUNILVR`, `SUNPHARMA`, and `TITAN`.

---

## 3. Mathematical Formula

Each index uses an equal-weighted price-relative methodology against each stock's `base_price` (fallback `100`):

$$I_t = I_0 \times \left( \frac{1}{N} \sum_{i=1}^{N} \frac{P_{i,\text{current}}}{P_{i,\text{base}}} \right)$$

$$\text{Change} = \operatorname{round}(I_t - I_0, 2), \qquad \text{Change \%} = \operatorname{round}\left(\frac{I_t - I_0}{I_0} \times 100, 2\right)$$

---

## 4. Endpoints, Blackout Guard & Broadcasts

- **REST Endpoint (`GET /api/market-indices`)**: Protected by `rejectDuringBlackout` in [`server.js`](../server.js). When `gameState.pauseMode` is `'BLACKOUT'` or `'EMERGENCY_HALT'`, non-`HOST` callers receive **HTTP `423 Locked`** (`{ error: 'Market data is locked during blackout.' }`).
- **WebSocket Broadcast**: `marketIndices` is included in `TICK_UPDATE` payloads (scrubbed to `[]` for non-`HOST` roles during Blackout/Emergency Halt).
- **Projector Presentation**: Rendered in the Projector ticker ribbon and `SCENE_INDICES`.
