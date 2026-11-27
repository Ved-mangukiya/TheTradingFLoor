# SECURITY & ACCESS CONTROL SPECIFICATION — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. HTTP Security Headers & Offline CSP

`server.js` disables `X-Powered-By` and injects hardened offline-compatible headers on all HTTP responses:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: no-referrer`
- `Content-Security-Policy`:
  `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' ws: wss: http: https:; font-src 'self' data:;`

---

## 2. Authentication, Ephemeral PINs & Desk Locks

### 2.1 Timing-Safe SHA-256 Credential Verification
`safeCompareStrings(inputStr, targetStr)` hashes both strings with SHA-256 and compares the fixed-length 32-byte digests with `crypto.timingSafeEqual`, eliminating length-leak and timing side-channels.

### 2.2 Ephemeral Secure PINs (`SECURE_PINS=1`)
- When launched with `SECURE_PINS=1`, `generateEphemeralPin()` generates 6-character cryptographic PINs (via `crypto.randomInt` over `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`) for `host`, `projector`, `sound`, and `winner` at boot (unless explicitly overridden by `HOST_PIN`, `PROJECTOR_PIN`, `SOUND_PIN`, or `WINNER_PIN`).
- Legacy fallback `altPassword` values (`host2026`, `screen2026`, `sound2026`, `winner2026`) are disabled when `SECURE_PINS=1`.

### 2.3 Per-IP Login Rate Limiting
`loginAttemptsByIp` tracks failed `LOGIN` attempts per client IP. After **12 failed attempts** within a **60-second window**, subsequent `LOGIN` attempts from that IP are rejected with `LOGIN_ERROR` until the window resets. Successful login clears the counter.

### 2.4 Single-Session Trader Desk Lock (`activeSocketByTeamId`)
- `activeSocketByTeamId` maps each `teamId` to its single active WebSocket.
- When a team logs in from a new terminal, the previous session token is deleted from `sessions`, `prevSocket.session` is cleared, and the old socket is terminated with WebSocket close code `4001` (`"Logged in from another terminal"`).
- `TRADER` logins and `RESUME_SESSION` calls are also gated behind `gameState.configLocked === true`.

---

## 3. WebSocket Transport Hardening

- **Frame Size Cap**: `WebSocket.Server` enforces `maxPayload: 64 * 1024` (64 KB) to prevent oversized payload memory exhaustion.
- **Per-Socket Message Rate Limit**: Each socket tracks a rolling 1-second window (`_msgWindowStart`, `_msgCount`). Exceeding **25 messages/sec** returns `{ type: 'RATE_LIMITED' }` and drops the frame.
- **15-Second Heartbeat Reaper**: `wsHeartbeatInterval` runs every `15000` ms, terminates sockets where `isAlive === false`, and sends `ws.ping()` to remaining clients (`pong` resets `isAlive = true`).

---

## 4. Header-Only REST Auth, RBAC & Blackout Lock (`423`)

### 4.1 `X-Session-Token` Header-Only Authentication
`extractSessionToken(req)` reads tokens strictly from HTTP headers:
- `req.headers['x-session-token']` (used by `public/app.js` exports)
- `req.headers['authorization']` (`Bearer <token>`)
Query-string tokens (`?token=...`) are intentionally rejected/ignored to prevent token leakage in browser history and logs.

### 4.2 Role Middleware (`requireHostAuth` & `requireRole`)
- `requireHostAuth`: Requires valid `HOST` session; otherwise returns HTTP `403`. Protects `/api/team-investments`, `/api/team-investments/:teamId`, `/api/audit-log`, `/api/export/*`, `/api/results-snapshot`, `/api/backup`, `/api/restore`, `/api/checkpoints`, and `POST /api/real-news/sync`.
- `requireRole(['HOST', 'PROJECTOR'])`: Protects `/api/sector-allocations`, `/api/anchor-commentary`, `/api/daily-snapshot/:day`, and `/api/real-news` (returning HTTP `403` for unauthorized callers).

### 4.3 HTTP `423 Locked` During Blackout / Emergency Halt
`rejectDuringBlackout` inspects `gameState.pauseMode === 'BLACKOUT' || gameState.pauseMode === 'EMERGENCY_HALT'`. Non-`HOST` callers requesting `/api/market-indices`, `/api/sector-allocations`, `/api/anchor-commentary`, `/api/daily-snapshot/:day`, or `/api/real-news` receive **HTTP `423 Locked`** (`{ error: 'Market data is locked during blackout.' }`).

---

## 5. Data Sanitization & Client Security Shield

### 5.1 Role State Sanitization & CSV Formula Protection
- `getSanitizedPublicState(role, teamId)` omits `beta`, `volatility_factor`, unpublished `newsEvents`, and `impacts` for non-`HOST` roles, and scrubs rival teams' cash/holdings from `TRADER` payloads. During Blackout/Emergency Halt, non-`HOST` clients receive empty arrays/nulls for market data.
- `sanitizeCsvCell()` in [`server/sanitizer.js`](../server/sanitizer.js) prepends `'` to any cell beginning with `=`, `+`, `-`, `@`, `\t`, or `\r` and escapes embedded quotes.

### 5.2 Client Security Shield (`public/js/security_shield.js`)
1. **True Zero-Data Blackout (`purgeSensitiveClientMemoryAndDom`)**: Clears `global.latestState` and `teamEquityHistory`, empties market/position/trade/news/indices DOM containers, clears `#traderView` `<canvas>` buffers, masks balances to `••••••`, and hides trade/chart modals.
2. **MutationObserver Tamper Guard (`startBlackoutTamperGuard`)**: Observes `document.body` during `BLACKOUT` / `EMERGENCY_HALT`; if `#blackoutOverlay` is deleted, hidden, or styled translucent, it re-purges memory/DOM, restores `#blackoutOverlay` at `z-index: 99999`, and emits `SECURITY_TAMPER_EVENT`.
3. **Kiosk Listeners (`TRADER` role)**: Blocks right-click `contextmenu`, `copy` outside `<input>`/`<textarea>`, DevTools/print/save shortcuts (`F12`, `Ctrl/Cmd+Shift+I/J/C/K`, `Ctrl/Cmd+U/S/P`), and tab switches (`visibilitychange`) during Blackout. Violations emit `SECURITY_TAMPER_EVENT`, which the server logs and forwards as `SECURITY_TAMPER_ALERT` to `HOST` sockets.

### 5.3 Lab PC Kiosk Launcher (`tools/Launch_Trader_Kiosk.bat`)
[`tools/Launch_Trader_Kiosk.bat`](../tools/Launch_Trader_Kiosk.bat) prompts for the Host LAN IP (default `localhost`) and opens Chrome (`--kiosk --incognito --disable-dev-tools --noerrdialogs --disable-infobars`) or Microsoft Edge (`--kiosk --inprivate --disable-dev-tools ...`) in locked full-screen mode.
