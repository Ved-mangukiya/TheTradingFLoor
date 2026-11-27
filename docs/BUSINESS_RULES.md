# BUSINESS RULES & TRADING LOGIC — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. Order Validation & Brokerage Accounting

### 1.1 Integer-Only Quantity & Trading Gate
- **Trading Gate (`canExecuteTrades`)**: Orders (`ORDER`, `LIQUIDATE_ALL`) execute only when `configLocked === true`, `status === 'LIVE'`, `isPaused === false`, `isConcluded === false`, and `!activeCountdown`.
- **Quantity Validation**: `Number.isInteger(rawQty) && rawQty > 0` and `rawQty <= 1_000_000`. Fractional, zero, negative, or non-numeric quantities are rejected with `ORDER_REJECTED`.
- **Anti-Spam Debounce**: 200ms cooldown enforced at both session and team levels (`lastOrderAtByTicker` for `ORDER`, `lastOrderAt` for `LIQUIDATE_ALL`).

### 1.2 Brokerage Fee (`transactionFeeBps`)
- Server validates `transactionFeeBps` within `0..200` bps (`Math.max(0, Math.min(200, ...))`).
- `server.js` initializes `transactionFeeBps = 0` (Zero Commission) with `10` bps (`0.10%` Standard Brokerage) provided as the canonical championship preset in Setup UI (`setupTransactionFee`) and verified across automated tests (`tests/test_unified_master_flow.js`).
- Fee formula per trade:
  $$\text{Gross Value} = Q \times P_{\text{current}}, \qquad \text{Fee} = \operatorname{round}\left(\frac{\text{Gross Value} \times \text{FeeBps}}{10000}, 2\right)$$
- **BUY**: Deducts $\text{Gross Value} + \text{Fee}$ from `cash`; updates weighted-average `avgBuyPrice` using $\text{Gross Value}$.
- **SELL**: Credits $\text{Gross Value} - \text{Fee}$ to `cash`; updates `realizedPnl` by $Q \times (P_{\text{current}} - \bar{P}) - \text{Fee}$; resets `avgBuyPrice` to `0` when holdings reach `0`.
- **LIQUIDATE_ALL**: Iterates all held tickers (`qty > 0`), skips stocks where `isHalted && haltDirection !== 'UPPER'`, executes remaining sales atomically, and emits `PORTFOLIO_LIQUIDATED`.

### 1.3 Order-Flow Market Impact (`calculateOrderFlowImpact`)
Implemented identically for `BUY`, `SELL`, and `LIQUIDATE_ALL` in [`server/market_engine.js`](../server/market_engine.js):
$$\text{rawPct} = \min\left(0.006,\; \max\left(0.0002,\; \text{Gross Value} \times 2 \times 10^{-7} + \frac{Q}{500} \times 0.0005\right)\right)$$
$$\Delta P = \operatorname{round}(P_{\text{current}} \times \text{rawPct}, 2)$$
- Impact is capped at **0.6% (`0.006`) per order** (`+ΔP` on BUY, `-ΔP` on SELL).

---

## 2. Valuation & Deterministic Tie-Breaker Hierarchy

In [`server/accounting.js`](../server/accounting.js) (`calculateLeaderboard`), portfolio valuation sums `cash` plus `qty * currentPrice` across **all** companies (including disabled shares so teams retain value on held stocks):
$$\text{Net Worth} = \operatorname{round}\left(\text{Cash} + \sum_{i} \text{Holdings}_i \times P_{i,\text{current}}, 2\right)$$
$$\text{PnL \%} = \operatorname{round}\left(\frac{\text{Net Worth} - \text{StartingCash}}{\text{StartingCash}} \times 100, 2\right)$$

**Exact 5-Level Tie-Breaker Hierarchy**:
1. `netWorth` (descending)
2. `pnlPct` (descending)
3. `cash` (descending)
4. `tradeCount` (ascending — fewer trades wins)
5. `id` (`teamId` alphabetical `localeCompare` fallback)

---

## 3. Quantitative Price Engine & Incremental Smoothstep

### 3.1 Multi-Factor Log-Return Model (`computeMultiFactorStep`)
Runs every `1500` ms (`tickIntervalMs`) using seeded Mulberry32 PRNG (`simulationRng`) and Box-Muller Gaussian shocks:
$$\sigma_{\text{eff}} = \max(0.0035, \text{baseVol} \times \beta \times 1.5)$$
Where `baseVol = clamp(volatility_factor || 0.004, 0.0005, 0.05)` and `beta = clamp(beta || 1.0, 0.1, 3.5)`:
1. **Market Factor**: $r_{\text{mkt}} = Z_{\text{mkt}} \times \text{baseVol} \times \beta \times 0.18$
2. **Sector Factor**: $r_{\text{sec}} = Z_{\text{sec}} \times \sigma_{\text{eff}} \times 0.22$
3. **Idiosyncratic Shock**: $r_{\text{idio}} = Z_{\text{idio}} \times \sigma_{\text{eff}} \times 0.45$
4. **Unbiased Micro-Drift**: $r_{\text{micro}} = (U - 0.50) \times \sigma_{\text{eff}} \times 0.25$
5. **Cyclical Intraday Wave**: $r_{\text{wave}} = \cos(t \times \omega_i + \phi_i) \times \sigma_{\text{eff}} \times 0.20$
6. **Mean Reversion**: $r_{\text{rev}} = -0.00015 \times \frac{P_t - P_{\text{day\_open}}}{\max(1, P_{\text{day\_open}})}$

$$P_{t+1} = \operatorname{clamp}\left(P_t \times \exp\left(\operatorname{clamp}(r_{\text{total}}, -0.08, 0.08)\right),\; \max(0.05, P_{\min}),\; P_{\max}\right)$$

### 3.2 Incremental Additive Smoothstep (`activeTransitions[]`)
When news shocks react over `durationMs` (default `45000` ms), `applyStockTransition()` appends transitions to `stock.activeTransitions[]` (if `durationSec === 0`, the shock applies immediately). On each tick:
$$u = \operatorname{clamp}\left(\frac{\text{nowMs} - \text{startTimeMs}}{\text{durationMs}}, 0, 1\right), \qquad s(u) = 3u^2 - 2u^3$$
$$\Delta P_{\text{tick}} = \sum_{k} (P_{\text{target},k} - P_{\text{start},k}) \times \left(s(u_k) - s_{\text{prev},k}\right)$$
Each transition stores `lastS = s(u)`, allowing concurrent news waves to compose additively onto `stock.currentPrice` without snapping or overwriting prior shocks.

---

## 4. Directional ±20% Circuit Breakers & 45s Cooldown

Evaluated in **integer paise** (`Math.round(price * 100)`) against immutable `dayOpenPrice` limits (`circuitBreakerPercent` default `20`, range `5..50`):
$$\text{Upper Limit} = \operatorname{round}(P_{\text{day\_open}} \times (1 + \text{Limit}/100), 2), \qquad \text{Lower Limit} = \operatorname{round}(P_{\text{day\_open}} \times (1 - \text{Limit}/100), 2)$$

- **Upper Circuit (`haltDirection = 'UPPER'`)**: Rejects `BUY` orders; permits `SELL` (and `LIQUIDATE_ALL`).
- **Lower Circuit (`haltDirection = 'LOWER'`)**: Rejects `SELL` orders; permits `BUY`.
- **Stock Isolation**: Halted stocks stay clamped at the limit while other equities and the session clock continue.
- **Release Pathways**:
  1. Counter-directional order flow (`SELL` dropping price below `Upper Limit`, or `BUY` lifting price above `Lower Limit`).
  2. Counter-directional news shock in `applyNewsImpactsToStocks()`.
  3. Manual Host release (`HOST_UNHALT_STOCK` / `HOST_RELEASE_CIRCUIT_BREAKER`).
- **45-Second Stabilization Cooldown**: `releaseCircuitBreaker()` sets `stock.circuitCooldownUntilEpoch = Date.now() + 45000`. While active, background ticks clamp prices `₹0.10` inside the circuit band and trade impacts clamp `₹0.05` inside the band, preventing immediate re-halt oscillation.
