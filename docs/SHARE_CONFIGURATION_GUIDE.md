# ORGANIZER'S GUIDE TO MARKET CONFIGURATION — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This practical guide assists competition directors and faculty coordinators in designing engaging stock market scenarios tailored to participant skill levels.

---

## 1. Selecting the Right Market Preset

The server (`HOST_APPLY_MARKET_TEMPLATE` in `server.js`) and Market Builder support five canonical presets (available pre-lock before `configLocked` or live trading begins):

| Round Type | Preset Button / `templateId` | Companies Enabled | Volatility ($\sigma$) | News Beta ($\beta$) | Tournament Style |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Full Broadsheet** | **Enable All (20)** (`all`) | All 20 NSE Stocks | Baseline (`data/scenario_live.json`) | Baseline (`0.50–1.50`) | Full 10-sector flagship championship across 3 pages on the projector. |
| **Standard Round 1** | **Balanced Market** (`balanced`) | 8 Blue-Chip Stocks (`RELIANCE`, `TATAMOTORS`, `TCS`, `INFY`, `HDFCBANK`, `ICICIBANK`, `LT`, `ITC`) | Baseline | Baseline | Fits on 1 single 4×2 projector page with multi-sector diversification. |
| **Sector Challenge** | **Tech & Auto Focus** (`tech_auto`) | IT & Automobile Stocks (`TCS`, `INFY`, `TATAMOTORS`, `MARUTI`, `M&M`) | Baseline | Baseline | Specialized sector conclave testing rotation between growth tech and mobility. |
| **Advanced Finals** | **High Volatility** (`high_vol`) | All 20 Stocks | High (`0.008`) | Sharp (`1.60`) | Fast-paced finals with dramatic news swings and frequent circuit breaker tests. |
| **Beginner / Trial** | **Defensive & Value** (`defensive`) | Banking & Pharma Stocks | Low (`0.003`) | Baseline | Calmer price action ideal for 1st-year students learning order execution. |

*(In Hub 2 **Event Setup → Step 3: Companies**, organizers can also use quick selection presets: **All 20 NSE Stocks**, **Top 12 Diverse Mix**, **Top 8 Mega-Caps**, or **Deselect All**.)*

---

## 2. Step-by-Step Market Customization

### Step 1: Access Event Setup or Market Builder (Pre-Lock)
1. Log into the Host Operations Desk at `http://localhost:3000/?role=host`.
2. Configure companies in **⚙️ 2. Event → Step 3: Companies**, or open **📈 3. Live Market → 🏛️ Market Builder** before locking configuration.
*(Note: Once the Host locks setup or trading begins, universe templates and share additions are frozen to preserve competition integrity.)*

### Step 2: Apply a Preset or Toggle Individual Shares
- Click one of the 5 curated preset buttons (`Balanced Market`, `High Volatility`, `Tech & Auto Focus`, `Defensive & Value`, `Enable All (20)`).
- Active stocks highlight in green while excluded stocks appear disabled.

### Step 3: Fine-Tune Starting Prices
- Click **🎲 Randomize Prices (±10%)** (`HOST_RANDOMIZE_PRICES`) to introduce fresh starting baselines across rounds.
- Or click **↺ Reset to Baseline** (`HOST_RESET_UNIVERSE_BASELINE`) to restore the clean 20-stock NSE baseline.

### Step 4: Add a Custom Company or College Sponsor
1. Click **+ Add New Company** (`HOST_ADD_SHARE`).
2. Enter **Ticker Symbol** (e.g. `CAMPUSCO`), **Company Full Name**, **Sector**, **Starting Base Price**, **Volatility Factor**, **News Beta**, and **Business Summary**.
3. Save configuration — all team portfolios are automatically initialized with `0` holdings for the new ticker.

### Step 5: Exporting Your Universe
- Click **Export Universe (JSON)** (`GET /api/export/universe`) or **Export Universe (CSV)** (`GET /api/export/universe-csv`) from Hub 3 Market Builder (requires `HOST` session token).
