# EVENT LIFECYCLE & AUTHORITATIVE SERVER STATE MACHINE (v3.0.0)

## 1. Canonical States & Derived Flag Synchronization

[`server/state_machine.js`](../server/state_machine.js) defines 10 canonical statuses (`CANONICAL_STATUSES`):
`SETUP`, `RESET`, `STANDBY`, `SCHEDULED`, `COUNTDOWN`, `LIVE`, `PAUSED`, `DAY_COMPLETED`, `CHAMPIONSHIP_CONCLUDED`, `WINNER_ANNOUNCEMENT`.

`syncDerivedStateFlags(gs)` normalizes legacy aliases (`BLACKOUT` -> `PAUSED` + `pauseMode: 'BLACKOUT'`, `EMERGENCY_STOP` -> `PAUSED` + `pauseMode: 'EMERGENCY_HALT'`, `FINAL_ANALYSIS` -> `CHAMPIONSHIP_CONCLUDED`) and deterministically derives:
- `configLocked`: `true` for `STANDBY`, `SCHEDULED`, `COUNTDOWN`, `LIVE`, `PAUSED`, `DAY_COMPLETED`, `CHAMPIONSHIP_CONCLUDED`, `WINNER_ANNOUNCEMENT`.
- `isConcluded`: `true` for `CHAMPIONSHIP_CONCLUDED` and `WINNER_ANNOUNCEMENT`.
- `isPaused`: `status !== 'LIVE' && status !== 'DAY_COMPLETED'`.
- `isTradingOpen`: `status === 'LIVE' && !isPaused && !isConcluded && !activeCountdown`.
- `isFinalDayCompleted`: `status === 'DAY_COMPLETED' && currentDay >= totalDays`.
- `stateVersion`: Monotonically incremented on every call.

```
[SETUP] ──(HOST_SET_EVENT_LOCK / HOST_INITIALIZE_NEW_CHAMPIONSHIP)──> [STANDBY]
   ▲                                                                      │
   └──(HOST_UNLOCK_EVENT_CONFIG, before start; invalidates TRADERs)───────┘
                                                                          │
   ┌──(HOST_SCHEDULE_EVENT)──> [SCHEDULED] ──(HOST_CANCEL_SCHEDULE)───────┤
   │                                │                                     │
   │                        (target time reached)                         │
   │                                ▼                                     ▼
   │                           [COUNTDOWN] <──(HOST_RESUME_COUNTDOWN)─────┤
   │                                │                                     │
   │                         (3s finishes)         (HOST_START_EVENT_NOW) │
   │                                ▼                                     │
   │                              [LIVE] <────────────────────────────────┘
   │                                │  ▲
   │       (HOST_PAUSE /            │  │ (HOST_RESUME_COUNTDOWN /
   │        HOST_EMERGENCY_STOP)    ▼  │  HOST_START_EVENT_NOW)
   │                             [PAUSED] (pauseMode: VISIBLE_FROZEN | BLACKOUT | EMERGENCY_HALT | RECOVERY)
   │                                │
   │  (Clock expiry or HOST_CONCLUDE_DAY from LIVE/PAUSED)
   ▼
[DAY_COMPLETED] ──(currentDay < totalDays: HOST_START_NEXT_DAY)──> [STANDBY] (Day N+1)
   │
   └──(currentDay == totalDays: HOST_CONCLUDE_CHAMPIONSHIP)──> [CHAMPIONSHIP_CONCLUDED]
                                                                    │      ▲
                        (HOST_START_WINNER_PRESENTATION) ───────────┘      │
                                ▼                                          │
                       [WINNER_ANNOUNCEMENT] ──(HOST_EXIT_WINNER_PRESENTATION / HOST_DISMISS_PODIUM)

Any state ──(HOST_RESET_ENTIRE_CHAMPIONSHIP)──> [RESET] ──(Lock / Init)──> [STANDBY]
```

---

## 2. Key Lifecycle Control Contracts

### 2.1 Configuration Lock & Pre-Start Unlock (`HOST_UNLOCK_EVENT_CONFIG`)
- Locking via `HOST_SET_EVENT_LOCK` or `HOST_INITIALIZE_NEW_CHAMPIONSHIP` validates parameters (`validateEventConfigPayload`), locks the universe/teams, sets `status = 'STANDBY'`, and opens `TRADER` logins.
- `HOST_UNLOCK_EVENT_CONFIG` (or `HOST_UNLOCK_EVENT`) is permitted **only before trading starts** (`status !== 'LIVE'`, `status !== 'COUNTDOWN'`, `elapsedSeconds === 0`, `currentDay === 1`).
- When unlocked, the server sets `configLocked = false`, `status = 'SETUP'`, clears `activeSocketByTeamId`, deletes **all `TRADER` sessions** from `sessions`, sets `t.connected = false`, clears `client.session` and sends `SESSION_EXPIRED` to connected `TRADER` sockets, and broadcasts `EVENT_CONFIG_UNLOCKED`.

### 2.2 Immediate Launch (`HOST_START_EVENT_NOW` / `HOST_START_MARKET`)
- Validates eligibility via `validateActionEligibility()`.
- **Clears any active countdown**: Calls `clearTimeout(activeCountdownTimer)`, sets `activeCountdownTimer = null`, and clears `gameState.activeCountdown = null`.
- If launching from `SETUP`, `STANDBY`, or `SCHEDULED`, resets `elapsedSeconds = 0` and broadcasts `bell_open` / `BELL_EVENT` (`OPEN`).
- Shifts `activeTransitions[].startTimeMs` by `pausedMs` so mid-shock transitions resume seamlessly without jumping.
- Sets `startMode = 'IMMEDIATE'`, `status = 'LIVE'`, `scheduledStartTime = null`, `pauseMode = 'NONE'`, `pauseStartedAt = null`, and runs `syncDerivedStateFlags(gameState)`.

### 2.3 Centralized Action Eligibility (`validateActionEligibility`)
[`server/state_machine.js`](../server/state_machine.js) rejects invalid lifecycle transitions with `ACTION_REJECTED`, while `public/app.js` protects buttons with `applyActionContractLock` (double-click shield + 5000ms safety timeout).
