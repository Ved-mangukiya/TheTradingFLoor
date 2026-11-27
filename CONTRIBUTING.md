# Contributing to The Trading Floor Championship

Thank you for contributing to **The Trading Floor Championship** (v3.0.0). Please follow the setup, commit standards, architectural invariants, and verification gates below before submitting changes.

---

## 1. Quick Development Setup

- **Prerequisites**: Node.js `>= 18.0` (LTS v20+ recommended), Git, and a modern browser.
- **Install & Boot**:
  ```bash
  git clone https://github.com/Ved-mangukiya/TheTradingFLoor.git
  cd TheTradingFLoor
  npm install

  # Live mode (port 3000)
  npm start

  # Dry-run test scenario mode
  npm run start:test
  ```

---

## 2. Commit Message Standard (Conventional Commits)

Use [Conventional Commits](https://www.conventionalcommits.org/) for all commits and pull requests:

```text
<type>(<scope>): <imperative summary>
```

Allowed types:
- `feat`: New feature or capability (e.g., `feat(news): add 30-template balanced deck`)
- `fix`: Bug fix or security hardening (e.g., `fix(blackout): purge canvas pixel buffers on halt`)
- `refactor`: Internal restructuring without behavior change (e.g., `refactor(server): extract accounting engine`)
- `docs`: Documentation updates (e.g., `docs(readme): add v3.0.0 mermaid architecture diagram`)
- `test`: Test additions or fixes (e.g., `test(state): cover emergency stop during countdown`)
- `chore`: Build scripts, tooling, or packaging updates

---

## 3. Mandatory Architectural Invariants

1. **Zero-CDN Offline-First Invariant**: Never add external `<script>`, `<link>`, font, or media URLs. Everything must operate from local disk over an offline campus LAN.
2. **Authoritative Server Math**: All order execution, 10 bps fees, Mulberry32 PRNG price evolution, directional circuit breakers, and rankings run strictly on the Node.js server (`server.js` + `server/*.js`). Never trust client math or expose server PRNG seeds/impacts to non-Host roles.
3. **True Zero-Data Blackout**: Never relax `getSanitizedPublicState()` blackout redactions or `public/js/security_shield.js` DOM/RAM/canvas purges.
4. **One Action = One Entry Point**: Do not duplicate Market Operations Bar controls across hubs.
5. **CSV Formula Injection Shield**: Pass every CSV cell through `sanitizeCsvCell()` in `server/sanitizer.js`.
6. **Timelessness Invariant**: Never hardcode specific calendar years into UI headers, footers, documentation titles, or terminal banners.
7. **2-Dependency Budget**: Keep runtime dependencies restricted to `express` and `ws` unless approved and documented in [`docs/DEPENDENCIES.md`](docs/DEPENDENCIES.md).

---

## 4. Mandatory Pre-Commit Verification Gate

Every PR or commit affecting code or HTML **must pass** both the full 195-assertion regression suite and the DOM ID uniqueness linter, plus syntax checks:

```bash
# 1. Full 4-suite regression gate (195/195 assertions must pass)
npm run test:all

# 2. Zero duplicate DOM ID check (must report 0 duplicates)
npm run lint:ids

# 3. Syntax verification
node -c server.js && node -c public/app.js && node -c public/js/security_shield.js
```

Optional unit check for the price engine:
```bash
npm run test:phase1
```

---

## 5. Documentation Synchronization Rule

Whenever you modify WebSocket actions, state machine transitions, REST endpoints, JSON schemas, UI element IDs, or operational scripts:
1. Update the affected files in `docs/` (`ARCHITECTURE.md`, `EVENT_LIFECYCLE.md`, `DATA_MODEL.md`, `SECURITY.md`, `KNOWN_ISSUES.md`, etc.) and `tasks/` (`CURRENT_STATUS.md`, `NEXT_SESSION.md`).
2. Keep `README.md`, `CHANGELOG.md`, `data/README.md`, and `AGENTS.md` aligned with the live codebase.
3. Regenerate the LLM dossier if major modules changed:
   ```bash
   npm run dossier:split
   ```
