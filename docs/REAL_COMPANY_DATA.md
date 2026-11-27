# Real Indian Publicly Listed Companies Universe Specification (v3.0.0)

## 1. Overview
The Trading Floor Championship operates using **20 verified Indian publicly listed companies** on the National Stock Exchange (NSE) and Bombay Stock Exchange (BSE), defined authoritatively in `data/scenario_live.json`. Fictional company names are permanently decommissioned.

---

## 2. Company Registry (20 Official Real Companies — `data/scenario_live.json`)

| Ticker | Company Name | Sector | Base Price (₹) | Beta | Volatility Factor | Lot Presets |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **RELIANCE** | Reliance Industries | Energy & Conglomerate | 2,950.00 | 1.05 | 0.0022 | `[1, 5, 10]` |
| **TATAMOTORS** | Tata Motors Passenger & Commercial | Automobile | 980.00 | 1.40 | 0.0035 | `[5, 15, 30]` |
| **MARUTI** | Maruti Suzuki India | Automobile | 12,400.00 | 0.85 | 0.0018 | `[1, 2, 5]` |
| **M&M** | Mahindra & Mahindra | Automobile | 2,850.00 | 1.15 | 0.0028 | `[2, 5, 10]` |
| **TCS** | Tata Consultancy Services | IT & Tech | 4,150.00 | 0.65 | 0.0015 | `[2, 5, 10]` |
| **INFY** | Infosys | IT & Tech | 1,880.00 | 1.10 | 0.0026 | `[5, 10, 25]` |
| **HDFCBANK** | HDFC Bank | Banking | 1,680.00 | 0.95 | 0.0020 | `[5, 10, 20]` |
| **ICICIBANK** | ICICI Bank | Banking | 1,240.00 | 1.10 | 0.0024 | `[5, 15, 30]` |
| **SBIN** | State Bank of India | Banking | 820.00 | 1.25 | 0.0030 | `[10, 25, 50]` |
| **BAJFINANCE** | Bajaj Finance | Banking | 7,200.00 | 1.50 | 0.0038 | `[1, 3, 5]` |
| **LT** | Larsen & Toubro | Infrastructure | 3,600.00 | 1.05 | 0.0025 | `[2, 5, 10]` |
| **AIRTEL** | Bharti Airtel | Telecom | 1,550.00 | 0.80 | 0.0020 | `[5, 10, 20]` |
| **ITC** | ITC Limited | FMCG | 490.00 | 0.60 | 0.0016 | `[10, 25, 50]` |
| **HINDUNILVR** | Hindustan Unilever | FMCG | 2,750.00 | 0.55 | 0.0015 | `[2, 5, 10]` |
| **SUNPHARMA** | Sun Pharmaceutical Industries | Pharma | 1,720.00 | 0.50 | 0.0020 | `[5, 10, 20]` |
| **NTPC** | NTPC Limited | Energy & Power | 410.00 | 0.95 | 0.0022 | `[10, 25, 50]` |
| **POWERGRID** | Power Grid Corporation | Energy & Power | 340.00 | 0.70 | 0.0017 | `[10, 30, 60]` |
| **TATASTEEL** | Tata Steel | Metals | 165.00 | 1.45 | 0.0036 | `[25, 50, 100]` |
| **JSWSTEEL** | JSW Steel | Metals | 980.00 | 1.30 | 0.0032 | `[5, 15, 30]` |
| **TITAN** | Titan Company | Consumer & Retail | 3,450.00 | 0.90 | 0.0022 | `[2, 5, 10]` |

---

## 3. Real Prices vs. Simulation Prices
1. **Reference Baseline**: Starting prices (`base_price`) are anchored to NSE EOD reference benchmarks (`reference_timestamp: 2025-10-15T15:30:00Z`).
2. **Simulation Price**: Once trading begins, prices evolve dynamically via the 5-factor log-return engine (`server/market_engine.js`), order-flow impact, smoothstep news shocks, and directional circuit breakers.
3. **Disclosure Rule**: User interfaces label live prices as simulated competition prices derived from NSE reference benchmarks, never misrepresenting live external exchange quotes.
