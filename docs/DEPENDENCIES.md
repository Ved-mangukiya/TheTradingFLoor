# DEPENDENCIES SPECIFICATION — THE TRADING FLOOR CHAMPIONSHIP (v3.0.0)

## 1. Zero-Bloat Dependency Philosophy

**The Trading Floor Championship** (`package.json` `3.0.0`) is engineered with an intentionally minimal dependency footprint.
By avoiding heavy build frameworks (React, Angular, Webpack, Vite, Babel, Tailwind), the application achieves:
1. **Instant Cold Boot**: Launches in under 1 second without transpilation or build steps.
2. **Absolute Portability**: Can be copied via USB drive (`Pack_Portable_USB_Zip.bat`) to any Windows/Mac/Linux laptop with Node.js installed.
3. **Infinite Longevity**: Zero build-toolchain churn or broken peer dependencies.
4. **Offline Resilience**: Runs completely independent of npm registries, CDNs, or internet access during live events.

---

## 2. Production Runtime Dependencies

The application requires only two lightweight, battle-tested npm packages (`package.json`):

| Package | Version | Purpose | Security & Audit Notes |
| :--- | :---: | :--- | :--- |
| **`express`** | `^4.19.2` | Serves static frontend assets (`public/`), enforces `X-Session-Token` + `rejectDuringBlackout` guards, and handles REST export/analytics endpoints (`/api/*`). | Configured with 10MB JSON body limit for checkpoint uploads. |
| **`ws`** | `^8.18.0` | Manages bi-directional WebSocket streaming for 1.5s market ticks, orders, synchronized countdowns, sound cues, and projector remote control. | Native RFC 6455 compliant; zero native C++ compilation required. |

---

## 3. Node.js Standard Library Modules (Zero-Install)
The server (`server.js`, `server/*.js`) and CLI tools (`tools/find_duplicate_ids.js`, `tools/generate_llm_dossier.js`, `tests/*.js`) rely solely on built-in Node.js modules:
- `http` / `https`: HTTP server instance and optional real-news RSS sync.
- `fs` / `path`: JSON persistence (`data/universe_active.json`, `data/live_game_state.json`, `data/checkpoints/`, `logs/`).
- `crypto`: Cryptographically secure session tokens, RFC 4122 trade UUIDs, and PRNG seed entropy.
- `os` / `child_process`: LAN IP enumeration and isolated test server orchestration.

---

## 4. Frontend Browser Technologies (Zero-CDN)
All client views in `public/index.html` (`style.css?v=3.0.0`, `app.js?v=3.0.0`) use pure standards-compliant web technologies:
- **HTML5**: Semantic single-page multi-role interface (Host, Trader, Projector, Sound Console, Winner Stage).
- **Vanilla CSS3**: Vintage Broadsheet & Warm Ivory design tokens, `100dvh` projector viewport lock, `4:3`/`16:10`/`16:9`/`4K` responsive grid rules.
- **Vanilla JavaScript (ES2020+)**: Native `WebSocket` client API, `sessionStorage`, `AudioContext` 4-layer synthesis, and high-DPI Canvas 2D multi-type charting.

---

## 5. Safe Dependency Installation & Verification

```bash
# Clean install from package.json
npm install

# Production-only install
npm install --production

# Verify DOM IDs & full 195-assertion test suite
npm run lint:ids && npm run test:all
```
