# DEVELOPMENT & OPERATIONAL TOOLS — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

This guide covers system requirements, Windows launchers, developer utilities, and NPM scripts for **The Trading Floor Championship v3.0.0**.

---

## 1. System Requirements

### 1.1 Host Server Machine
- **Operating System**: Windows 10/11 (64-bit), macOS (v12+), or Linux (Ubuntu 20.04+, Debian 11+).
- **Runtime**: Node.js LTS (v18.x, v20.x, or v24.x recommended).
- **RAM**: Minimum 2 GB (512 MB dedicated to Node process).
- **Network**: Wi-Fi router, access point, or Ethernet LAN (no internet required).

### 1.2 Participant & Stage Client Devices
- **Hardware**: Any laptop, desktop, Chromebook, or tablet running a modern browser.
- **Supported Browsers**: Google Chrome, Microsoft Edge, Mozilla Firefox, Apple Safari, or Brave.

---

## 2. Launchers, Scripts & Tooling Utilities

### 2.1 Windows Launchers & Packaging
- **`Launch_The_Trading_Floor.bat`**: Master competition launcher in the repository root. Detects system Node.js or portable `tools\node.exe` / `bin\node.exe` (falling back to `tools\bootstrap.ps1`), installs missing `node_modules` if needed, opens `http://localhost:3000/?role=host` in the default browser, and starts `node server.js live`.
- **`tools/Launch_Trader_Kiosk.bat`**: Lab PC kiosk launcher that prompts for the Host LAN IP and opens Chrome (or Edge fallback) in locked `--kiosk` / `--incognito` / `--disable-dev-tools` mode pointing to `http://<SERVER_IP>:3000/`.
- **`Pack_Portable_USB_Zip.bat`**: Packages the self-contained repository into `TheTradingFloor_PORTABLE.zip` in the parent directory for zero-install USB distribution to college lab PCs.
- **`tools/bootstrap.ps1`**: Fresh-PC Windows bootstrapper invoked when Node.js is absent.

### 2.2 Developer & Audit CLI Tools (`tools/`)
- **`tools/find_duplicate_ids.js`**: Scans `public/index.html` to verify zero duplicate DOM element IDs (`786` unique IDs, `0` duplicates).
- **`tools/generate_llm_dossier.js`**: Generates a line-numbered codebase dossier (`CODEBASE_LLM_DOSSIER.md`) with directory inventory and static symbol index; supports `--split` (writes chunked `dossier_parts/`), `--no-tests`, and `--out=FILE`.

### 2.3 NPM Scripts (`package.json` v3.0.0)
```bash
# Start live competition server (default port 3000)
npm start             # or: npm run dev / npm run start:live

# Start dry-run test scenario server
npm run start:test

# Run all 4 automated test suites (195 verified assertions)
npm run test:all

# Run primary Unified Master Flow suite (36 assertions)
npm test              # or: npm run test:unified

# Run individual test suites
npm run test:chunk2   # State Machine Guard Suite (5 assertions)
npm run test:chunk3   # UI & Overlays Suite (90 assertions)
npm run test:chunk4   # Action Contracts Suite (64 assertions)
npm run test:phase1   # Phase 1 Simulation & Sync check

# Verify zero duplicate DOM element IDs in public/index.html
npm run lint:ids      # alias: npm run test:ids

# Generate codebase audit dossier
npm run dossier       # single CODEBASE_LLM_DOSSIER.md
npm run dossier:split # chunked files in dossier_parts/
```

---

## 3. Git Workflow & Version Control
- **Primary Branch**: `main`
- **Standard Commit Convention**: `feat: ...`, `fix: ...`, `docs: ...`, `test: ...`
