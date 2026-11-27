# BACKUP, RESTORE & DATA INTEGRITY MANUAL (v3.0.0)

## 1. Atomic Compact JSON Persistence

All runtime state and checkpoint files are serialized as **compact JSON** (`JSON.stringify(...)` without whitespace indentation) and written via an **atomic `.tmp + rename` pattern** to prevent partial-file corruption during power loss or process termination:

| Asset | File Path | Cadence & Mechanism |
| :--- | :--- | :--- |
| **Live Crash State** | `data/live_game_state.json` | Auto-saved every **4 seconds** when `isStateDirty` is true (or forced on lock/unlock/init/restore) via async `fs.promises.writeFile(tmp)` + `fs.promises.rename(tmp, LIVE_STATE_FILE)`. |
| **Point-in-Time Checkpoints** | `data/checkpoints/checkpoint_Day{D}_{Sec}s_{label}_{ts}.json` | Auto-captured every **120 seconds** (`label: 'auto'`) while `status === 'LIVE' && !isPaused`, and on demand via `HOST_CREATE_CHECKPOINT`. Writes `.tmp` + `fs.renameSync` for both the checkpoint and `live_game_state.json`. |
| **Audit Timeline** | `logs/AUDIT_LOG_<ts>.json` | Flushed every **5 seconds** when `isAuditDirty` via async `fs.writeFile(tmp)` + `fs.rename`. |
| **Active Universe** | `data/universe_active.json` | Written via `saveUniverseToDisk()` when the Host modifies shares before lock in live mode. |

---

## 2. Checkpoint Schema (`version: '3.0.0'`) & `2.0.0` Backward Compatibility

`createCheckpoint()` stamps snapshots with `version: '3.0.0'` and includes `savedAt`, `label`, `activeScenarioMode`, `gameState`, `companies`, `teams`, `executedTrades`, `tradeSeqCounter`, `newsEvents`, `traderUsers`, and `activeSessions` (serialized via [`server/persistence.js`](../server/persistence.js)).

### Backward-Compatible `2.0.0` Restore (`restoreFromCheckpointData`)
When restoring either a `3.0.0` checkpoint or a legacy `2.0.0` backup file:
1. **Transition Migration**: Converts legacy singular `c.activeTransition` objects into `c.activeTransitions = [{ ...c.activeTransition, lastS: 0 }]` and removes `c.activeTransition`.
2. **Schema Backfill**: Backfills missing `gameState.eventId`, `stateVersion`, `isReset`, `resetMessage`, `c.week52High` / `c.week52Low`, `t.totalFeesPaid`, `t.lastTradeTime`, and `t.equityHistory`.
3. **Session Continuity**: Restores `activeSessions` while preserving currently open `wss.clients` sessions in `sessions`, and recomputes `t.connected` from `activeSocketByTeamId`.
4. **News Idempotency Rebuild**: Reconstructs `firedNewsEventsPerDay` for all events where `ev.triggered && ev.day <= gameState.currentDay`.

---

## 3. Safe Recovery Invariant (`isPaused = true` vs. `DAY_COMPLETED`)

`restoreFromCheckpointData()` enforces a deterministic safe recovery invariant:
1. Clears any active `activeCountdownTimer` and resets `gameState.activeCountdown = null`.
2. Checks `legitimateStoppedStates = ['SETUP', 'STANDBY', 'DAY_COMPLETED', 'CHAMPIONSHIP_CONCLUDED', 'FINAL_ANALYSIS', 'EMERGENCY_STOP']`.
3. If `gameState.status` was actively running (e.g., `LIVE` or `COUNTDOWN`), forces `gameState.status = 'PAUSED'`, `gameState.pauseMode = 'RECOVERY'`, and `gameState.pauseStartedAt = Date.now()`.
4. Calls `syncDerivedStateFlags(gameState)`:
   - Restored `LIVE`, `PAUSED`, `SETUP`, `STANDBY`, and `CHAMPIONSHIP_CONCLUDED` sessions have **`isPaused = true`**, waiting safely for Host **`▶ Resume 3-2-1`**.
   - Restored **`DAY_COMPLETED`** sessions preserve `status = 'DAY_COMPLETED'` and `isPaused = false` so terminals display the Day Concluded view rather than an erroneous "Paused by Host" banner.

---

## 4. Programmatic Backup & Restore REST APIs

All backup/restore endpoints require `requireHostAuth` via the **`X-Session-Token`** (or `Authorization: Bearer <token>`) HTTP header:
- `GET /api/backup` — Downloads a JSON snapshot (`gameState`, `companies`, `newsEvents`, `teams`, `executedTrades`, `auditLog`).
- `POST /api/restore` — Restores state via `restoreFromCheckpointData(backup, 'http_restore')`, emits `MARKET_RESTORED`, and broadcasts a tick.
- `GET /api/checkpoints` — Lists available files in `data/checkpoints/` sorted newest first.
