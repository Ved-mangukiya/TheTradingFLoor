# SHARE UNIVERSE MANAGEMENT & MARKET BUILDER — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. Overview & Objective
In competitive trading tournaments, organizers require complete control over which equities participate in each round. The **Share Universe Manager / Market Builder** empowers hosts to curate tradeable shares, add custom companies, adjust starting valuations, modify volatility and beta, apply market presets, and randomize prices without editing code or restarting the server.

---

## 2. Share Data Schema & Fields

Each equity in the 20-stock NSE universe (`data/scenario_live.json` / `data/universe_active.json`) is modeled with the following fields:

| Field | Type | Required | Description | Example |
| :--- | :--- | :---: | :--- | :--- |
| `ticker` | String | Yes | Unique uppercase trading symbol | `RELIANCE`, `TCS`, `INFY` |
| `name` | String | Yes | Full corporate enterprise name | `Tata Consultancy Services` |
| `sector` | String | Yes | Industry sector classification | `IT & Tech`, `Banking`, `Automobile` |
| `base_price` | Number | Yes | Baseline reference price (₹) | `4150` |
| `currentPrice` | Number | Auto | Live simulated market price (₹) | `4182.40` |
| `dayOpenPrice` | Number | Auto | Immutable reference price at start of current day | `4150.00` |
| `dayHigh` | Number | Auto | Highest price recorded during current day | `4210.00` |
| `dayLow` | Number | Auto | Lowest price recorded during current day | `4135.00` |
| `volatility_factor` | Number | Yes | Log-return volatility parameter ($\sigma$) | `0.0015` to `0.008` |
| `beta` | Number | Yes | Sensitivity multiplier to market & news shocks ($\beta$) | `0.50` to `1.60` |
| `isEnabled` | Boolean | Yes | Tradeability status (`true` = active, `false` = excluded) | `true` |
| `isHalted` | Boolean | Auto | Directional circuit breaker halt status | `false` |
| `haltDirection` | String | Auto | Direction of halt (`UPPER`, `LOWER`, or `null`) | `null` |
| `lot_presets` | Array | Yes | Quick lot buttons (falls back to `[1, 5, 10, 50, 100]` if omitted) | `[2, 5, 10]` |
| `fundamentals` | Object | Optional | Market cap, P/E, 52W High/Low, ROE, summary | `{ summary: "..." }` |

---

## 3. Host Market Builder Controls & Pre-Lock Immutability

### 3.1 Curated Market Presets (`HOST_APPLY_MARKET_TEMPLATE`)
To protect active tournament integrity, `HOST_APPLY_MARKET_TEMPLATE` and `HOST_ADD_SHARE` are permitted **only before setup lock / live trading begins** (`!gameState.configLocked && status !== 'LIVE' && elapsedSeconds === 0`). Five presets are supported in `server.js`:
1. **Enable All (`all` / `all_active`)**: Enables all 20 registered NSE equities.
2. **Balanced Market (`balanced`)**: Enables an 8-stock diversified core (`RELIANCE`, `TATAMOTORS`, `TCS`, `INFY`, `HDFCBANK`, `ICICIBANK`, `LT`, `ITC`).
3. **Tech & Auto Focus (`tech_auto` / `tech_auto_focus`)**: Enables equities whose `sector` includes `Tech` or `Auto` (`TCS`, `INFY`, `TATAMOTORS`, `MARUTI`, `M&M`).
4. **High Volatility (`high_vol` / `high_volatility`)**: Enables all 20 companies and boosts `volatility_factor = 0.008` and `beta = 1.6`.
5. **Defensive & Value (`defensive` / `banking_defensive`)**: Enables equities whose `sector` includes `Bank` or `Pharma` (`HDFCBANK`, `ICICIBANK`, `SBIN`, `BAJFINANCE`, `SUNPHARMA`) with `volatility_factor = 0.003`.

### 3.2 Price Randomization Engine (`HOST_RANDOMIZE_PRICES`)
- **Use Case**: Prevents participants from memorizing base prices across repeat rounds.
- **Mechanism**: Scales each stock's `base_price` by a bounded random variance (default `±10%`, bounds `1%–25%`) and resets `currentPrice`, `dayOpenPrice`, `dayHigh`, and `dayLow`.

### 3.3 Adding, Editing & Toggling Shares
- **Add Share (`HOST_ADD_SHARE`)**: Pre-lock action appending a new equity and initializing `holdings[ticker] = 0` and `avgBuyPrice[ticker] = 0` across all teams.
- **Edit Share (`HOST_EDIT_SHARE`)**: Modifies corporate metadata, volatility, beta, or starting price.
- **Toggle Active / Excluded (`HOST_TOGGLE_SHARE`)**: Hides disabled shares from Trader and Projector payloads and rejects orders on excluded tickers.
- **Duplicate (`HOST_DUPLICATE_SHARE`)** & **Delete (`HOST_DELETE_SHARE`)**: Clones or removes shares cleanly while keeping team holdings synchronized.
- **Reset Baseline (`HOST_RESET_UNIVERSE_BASELINE`)**: Pre-lock action deleting `data/universe_active.json` and reloading the clean 20-company baseline.

---

## 4. Universe Persistence & Protected Exports
Whenever the share universe changes:
1. `saveUniverseToDisk()` writes `data/universe_active.json`.
2. An audit entry is appended to `logs/AUDIT_LOG_*.json`.
3. `HOST` receives `allCompaniesUniverse`, while `TRADER` and `PROJECTOR` receive only `isEnabled !== false` stocks (`companies`).
4. **Exports (Host Auth Required)**: `GET /api/export/universe` (JSON) and `GET /api/export/universe-csv` (CSV with formula-injection protection).
