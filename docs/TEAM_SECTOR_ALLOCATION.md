# Team Sector Allocation & Audience Strategy Privacy Model (v3.0.0)

## 1. Vision & Purpose
During a live collegiate competition, the auditorium audience and commentators want to understand each team's overarching market strategy (e.g., *"Team 1 is allocating 48% of their capital to Banking while Team 4 holds 35% in liquid cash"*).

However, revealing specific stock tickers (e.g., *"Team 1 bought 100 shares of TATAMOTORS"*) on the stage screen would compromise competitive secrecy and invite copycat trading.

---

## 2. Strict Privacy, Role & Blackout Invariants
1. **Allowed on Public Projector (`SCENE_STRATEGY`) & Host Analytics**: Macro sector breakdown percentages (`Banking`, `IT & Tech`, `Automobile`, `Energy & Power`, `Metals`, `FMCG`, `Pharma`, etc.), `cashPct`, `cashAmount`, `rank`, and `netWorth`.
2. **Strictly Prohibited on Public Projector & Cross-Team Feeds**: Specific stock tickers (`ticker`), share quantities (`quantity`), entry prices (`avgBuyPrice`), and individual order histories.
3. **Server Enforcement (`server/accounting.js` & `server.js`)**:
   - `calculateTeamSectorAllocations(teams, companies)` aggregates equity holdings strictly by `c.sector || 'General'`, returning only sorted `sectorPcts` and `cashPct`.
   - WebSocket `TICK_UPDATE` payloads strip `teamSectorAllocations` (`[]`) for `TRADER` roles and during `BLACKOUT` / `EMERGENCY_HALT`.
   - REST endpoint **`GET /api/sector-allocations`** is protected by `requireRole(['HOST', 'PROJECTOR'])` (`X-Session-Token`, returning `403 Forbidden` for `TRADER` or unauthenticated calls) AND `rejectDuringBlackout` (returning `423 Locked` during blackout for non-Host callers).

---

## 3. Calculation Mechanics (`calculateTeamSectorAllocations`)
1. **Holding Valuation by Sector**:
   $$\text{SectorValue}(s) = \sum_{c \in \text{Sector}(s)} (\text{holdings}[c.\text{ticker}] \times c.\text{currentPrice})$$
2. **Total Fund Capital**:
   $$\text{TotalPortfolio} = \max\left(1,\; \text{cash} + \sum_{s} \text{SectorValue}(s)\right)$$
3. **Sector Allocation Percentage**:
   $$\text{AllocationPct}(s) = \left( \frac{\text{SectorValue}(s)}{\text{TotalPortfolio}} \right) \times 100$$
4. **Cash Reserve Percentage**:
   $$\text{CashPct} = \left( \frac{\text{cash}}{\text{TotalPortfolio}} \right) \times 100$$

---

## 4. Audience Strategy Badges & Commentary Thresholds
- **High Conviction Bet**: Highlighted when any single sector represents $\ge 45\%$ of a team's total portfolio (`generateAnchorCommentary()`).
- **Dry Powder Watch**: Highlighted when uninvested liquid cash exceeds $\ge 40\%$ of total portfolio.
- **Balanced / Multi-Sector**: Highlighted when holdings are distributed across multiple sectors with moderate cash reserves.
