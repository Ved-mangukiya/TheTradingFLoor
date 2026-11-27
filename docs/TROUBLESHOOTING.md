# TROUBLESHOOTING GUIDE — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This guide provides instant solutions for common operational or technical hurdles before or during a live competition.

---

## 1. Installation & Startup Issues

### 1.1 "node is not recognized as an internal or external command"
- **Cause**: Node.js is not installed, or its directory is not on your system `PATH`.
- **Solution**:
  1. Double-click `Launch_The_Trading_Floor.bat` (auto-detects portable `tools\node.exe` / `bin\node.exe`, or runs `tools\bootstrap.ps1`).
  2. Or install Node.js LTS from `https://nodejs.org/` and restart your terminal.

### 1.2 "Error: listen EADDRINUSE: address already in use :::3000"
- **Cause**: Another server instance or application is already bound to port `3000`.
- **Solution**:
  ```powershell
  # Find process ID on port 3000
  netstat -ano | findstr :3000
  # Kill the process
  taskkill /PID <PID> /F
  ```
  Alternatively, start on a custom port: `$env:PORT=3050; node server.js live` (PowerShell) or `set PORT=3050 && node server.js live` (CMD).

---

## 2. Local Network (LAN) & Connectivity Issues

### 2.1 Student laptops cannot connect to `http://<HOST_IP>:3000/`
- **Cause 1 — Windows Firewall Blocking Port 3000**:
  Run in an elevated PowerShell window:
  ```powershell
  New-NetFirewallRule -DisplayName "TheTradingFloor" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow
  ```
- **Cause 2 — Campus Wi-Fi "AP / Client Isolation"**:
  Enterprise campus Wi-Fi often blocks peer-to-peer traffic between connected devices.
  - **Remedy**: Use a private travel router, dedicated offline access point, or smartphone hotspot (zero internet data is consumed).
- **Cause 3 — Incorrect LAN IP**:
  Check the Host startup banner or run `ipconfig` and use the active IPv4 address.

---

## 3. Market, Sound, Projector & REST API Behavior

### 3.1 "Orders are not executing / Market is paused"
- **Cause**: The tournament is still in `STANDBY`, `PAUSED`, `BLACKOUT`, or `DAY_COMPLETED`.
- **Solution**: On the Host Operations Bar (`📈 3. Live Market`), click **▶ Resume 3-2-1** (`HOST_RESUME_COUNTDOWN`) to begin or resume live trading.

### 3.2 "Stock shows HALTED and BUY/SELL is rejected"
- **Cause**: Directional circuit breaker triggered at `±20%` (`UPPER` blocks BUY while allowing SELL; `LOWER` blocks SELL while allowing BUY).
- **Solution**: Counter-directional trading injects recovery liquidity, or the Host can manually release the halt from **📈 3. Live Market → Stocks** (`HOST_UNHALT_STOCK`).

### 3.3 "REST API returns HTTP 403 or HTTP 423 Locked"
- **HTTP `403 Forbidden`**: Privileged endpoints (`/api/sector-allocations`, `/api/anchor-commentary`, `/api/daily-snapshot/:day`, `/api/real-news`, `/api/team-investments`, `/api/export/*`) require a valid `X-Session-Token` (header or `?token=` query param) for `HOST` or `PROJECTOR` as applicable.
- **HTTP `423 Locked`**: Returned during `BLACKOUT` or `EMERGENCY_HALT` pause mode for non-Host callers to prevent market data leakage. Resume or switch to soft pause to unlock.

### 3.4 "Audio alerts and chimes are silent"
- **Cause**: Browsers block Web Audio API synthesis until the user interacts with the page.
- **Solution**: On the Sound Console (`/?role=sound&pass=sound`), click anywhere on `#soundAutoplayUnlockOverlay` or press **Spacebar** to arm the synthesizer. On Host/Trader/Projector tabs, click anywhere on the window once, then verify with **🔊 Audio Test** (`HOST_TEST_SOUND_CUE`).

### 3.5 "Student closed browser tab accidentally"
- **Solution**: Reopen `http://<HOST_IP>:3000/` in the same browser tab/session; `sessionStorage` stores the session token and automatically sends `RESUME_SESSION`, restoring cash, holdings, and trade history.

---

## 4. Verification & Emergency Factory Reset

### 4.1 Pre-Event Automated Diagnostics
```bash
npm run lint:ids   # Must report 0 duplicate IDs across 786 unique IDs
npm run test:all   # Must pass all 195 assertions across 4 suites
```

### 4.2 Factory Reset
1. Stop the running Node server.
2. Delete `data/universe_active.json` and `data/live_game_state.json` (if resetting cleanly) and archive/clear `logs/`.
3. Run `Launch_The_Trading_Floor.bat` to regenerate fresh factory state from `data/scenario_live.json`.
