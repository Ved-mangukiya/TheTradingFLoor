# VENUE SOUND CONSOLE ARCHITECTURE (v3.0.0)

## 1. Overview & Operational Role
In live college auditorium competitions, venue audio is typically driven by an AV technician or operator stationed at an audio mixing console with a dedicated laptop plugged into venue PA speakers.

The system provides a dedicated **Venue Sound Console** (`#soundConsoleView`) accessible via:
```
http://localhost:3000/?role=sound&pass=sound
```
(or `/?role=SOUND_CONSOLE`, or via LAN `http://<SERVER_IP>:3000/?role=sound&pass=sound`).

---

## 2. Security & Role Isolation Invariant
- **Client Privilege Isolation**: The `SOUND` / `SOUND_CONSOLE` session has strictly read-only display permissions and audio cue consumption privileges.
- **Forbidden Actions**: The Sound Console cannot issue host commands, alter market prices, pause/resume trading, modify team rosters, or submit orders.
- **Server Role Enforcement**: Every WebSocket message sent to the server is authenticated; any attempt to dispatch administrative commands from a `SOUND` session is rejected with `ACTION_REJECTED`.

---

## 3. Web Audio API Institutional Synthesizer (Zero-CDN Offline Invariant)
To operate in zero-connectivity college environments, `public/app.js?v=3.0.0` synthesizes all audio cues locally using the browser's native **Web Audio API** (`AudioContext`, `OscillatorNode`, `BiquadFilterNode`, `GainNode`, `AudioBufferSourceNode`):
- **4-Layer Broadcast News Stinger (`playBroadcastNewsStinger`)**: Triggered on `news_siren` / `heavy_news_boom` breaking news wires:
  - *Layer 1*: Studio sub-bass impact drop (`74 Hz → 28 Hz` sine).
  - *Layer 2*: Authentic newsroom teleprinter burst (10 micro-clicks through a `2600/3100 Hz` bandpass filter over `0.55s`).
  - *Layer 3*: Category-aware 3-note triangle+harmonic motif (`MACRO`, `SECTOR`, `RUMOR`, `FACT_CHECK`, `REAL_WORLD`).
  - *Layer 4*: Integrated sub-bass boom and triple sonar alert (`520 Hz → 980 Hz` sawtooth) from `news_siren` / `heavy_news_boom`.
- **Woodblock Countdown Ticks (`playStudioWoodblockTick` & `countdown_tick`)**: Crisp high-pressure studio ticks on the final 5 seconds of a news reading window (`T_read = 5..1`, escalating to `1046.5 Hz` on `1s`) and during the synchronized 3-2-1 market resume countdown.
- **Impact Lock-In Gong (`playImpactLockInGong`)**: Resonant 3-harmonic (`196 Hz / 392 Hz / 784 Hz`) strike fired on the projector when `T_read = 0` and live stock price movement begins, alongside server-dispatched `reaction_start_chime`.
- **Lifecycle & Alert Cues**: `bell_open`, `bell_close`, `setup_locked`, `circuit_alarm` / `emergency_klaxon`, `circuit_recovery`, `order_fill_buy`, `order_fill_sell`, `portfolio_liquidated`.
- **Winner Ceremony Cues**: `dramatic_tension_riser`, `winner_drumroll_boom`, `presentation_bronze`, `presentation_silver`, `winner_trumpet`, `championship_fanfare`, and `champion_fanfare_epic` (multi-octave D-Major brass fanfare).
- **Zero MP3 / Zero Cloud Audio**: Zero external audio assets are loaded; 100% offline synthesis.

---

## 4. Audio Cue Delivery, Routing & Deduplication Protocol
- **Server Dispatch (`broadcastAudioCue` in `server.js`)**: Assigns each cue a unique `cueId` (`CUE_<timestamp>_<rand>`), `cueName`, `category` (`lifecycle`, `news`, `alerts`, `presentation`), `volume`, and `metadata`.
- **Routing Rule**: When one or more dedicated Sound Consoles (`soundClients`) are connected, cues route to `soundClients` (and also mirror to `HOST` sockets when `metadata.isTest` is true). If no dedicated Sound Console is connected, cues fall back to `HOST` sockets.
- **Client Deduplication (`processedCueIds`)**: `handleIncomingAudioCue()` caches up to 200 recent `cueId` values so duplicate socket deliveries never double-trigger audio. Countdown ticks/open bells also guard against duplicate playback during active local 3-2-1 visual countdowns.
- **Autoplay Gesture Unlock**: `#soundAutoplayUnlockOverlay` (`#btnUnlockAudio`, clickable anywhere or triggered by Spacebar via `unlockAudioSystem()`) unlocks suspended browser `AudioContext` instances and plays a verification chime.

---

## 5. Host Remote Sound Controls & Audio Self-Test
The Host Control Centre (header **🔊 Audio Test** button via `hostAudioSelfTest()`, plus Hub 4 **🔊 Auditorium Sound Console** panel) provides:
1. **Remote Cue Test Action (`HOST_TEST_SOUND_CUE`)**: Dispatches `countdown_tick`, `bell_open`, `heavy_news_boom`, `circuit_alarm`, or `championship_fanfare` with `isTest: true` to both the Sound Console and Host browser.
2. **Presentation Audio Cue Trigger (`HOST_TRIGGER_AUDIO_CUE`)**: Triggers ceremony cues such as `playDrumrollCue()` (`cue: "winner_drumroll_boom"`).
3. **Channel & Gain Controls (`HOST_UPDATE_AUDIO_SETTINGS`)**: Adjusts master volume (`0–100%`), global mute, and per-category channel toggles (`lifecycle`, `news`, `alerts`, `presentation`).
4. **Live Playback Log (`#soundCueTableBody`)**: Displays real-time incoming cue timestamps, IDs, categories, volumes, and status on the Sound Console.
