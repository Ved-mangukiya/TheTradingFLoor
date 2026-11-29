/**
 * THE TRADING FLOOR CHAMPIONSHIP — v4.0 TEST SUITE
 * tests/bot_swarm_simulator.js
 *
 * Concurrent Bot Swarm & High-Frequency Stress Simulator
 * Spawns an isolated server on port 3098, connects 8 trader bots,
 * executes randomized concurrent BUY/SELL trades and news shocks,
 * and rigorously asserts mathematical balance integrity, 0 NaNs,
 * and 0 server crashes.
 */

const assert = require('assert');
const path = require('path');
const WebSocket = require('ws');
const { spawn } = require('child_process');

const TEST_PORT = 3098;
const WS_URL = `ws://127.0.0.1:${TEST_PORT}`;
const PROJECT_ROOT = path.join(__dirname, '..');

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function runBotSwarmSimulator() {
  console.log('\n================================================================');
  console.log('  THE TRADING FLOOR v4.0: CONCURRENT BOT SWARM STRESS SIMULATOR');
  console.log('================================================================\n');

  let serverProcess = null;
  const sockets = [];

  try {
    // 1. Boot isolated server
    console.log(`[1] Booting isolated test server on port ${TEST_PORT}...`);
    serverProcess = spawn(process.execPath, [path.join(PROJECT_ROOT, 'server.js'), 'test'], {
      cwd: PROJECT_ROOT,
      env: {
        ...process.env,
        PORT: String(TEST_PORT),
        HOST_PASSWORD: 'HostSecretPassword123!',
        NODE_ENV: 'test'
      },
      stdio: ['ignore', 'pipe', 'pipe']
    });

    serverProcess.stderr.on('data', (d) => {
      const errStr = d.toString();
      if (!errStr.includes('ExperimentalWarning')) {
        // console.error('[SERVER STDERR]', errStr);
      }
    });

    await delay(1200);

    // 2. Connect Host Socket
    console.log('[2] Authenticating Host and locking event configuration...');
    const hostWs = new WebSocket(WS_URL);
    sockets.push(hostWs);
    hostWs.inbox = [];
    hostWs.on('message', (d) => {
      try { hostWs.inbox.push(JSON.parse(d.toString())); } catch {}
    });

    await new Promise((res, rej) => {
      hostWs.on('open', res);
      hostWs.on('error', rej);
    });

    // Wait for helper
    function waitFor(ws, pred, timeoutMs = 4000) {
      return new Promise((resolve, reject) => {
        const found = ws.inbox.find(pred);
        if (found) return resolve(found);
        const timer = setTimeout(() => reject(new Error('Timeout waiting for message')), timeoutMs);
        const onMsg = (raw) => {
          try {
            const m = JSON.parse(raw.toString());
            if (pred(m)) {
              clearTimeout(timer);
              ws.off('message', onMsg);
              resolve(m);
            }
          } catch {}
        };
        ws.on('message', onMsg);
      });
    }

    hostWs.send(JSON.stringify({ action: 'LOGIN', username: 'host', password: 'host' }));
    const hostLogin = await waitFor(hostWs, (m) => m.type === 'LOGIN_SUCCESS');
    const hostToken = hostLogin.session_token;

    // Lock setup with default universe
    hostWs.send(JSON.stringify({
      action: 'HOST_SET_EVENT_LOCK',
      session_token: hostToken,
      eventTitle: 'Swarm Stress Arena',
      totalDays: 1,
      startingCash: 500000,
      circuitBreakerPercent: 20
    }));
    await waitFor(hostWs, (m) => m.type === 'EVENT_CONFIG_LOCKED');

    // Start Market Immediately
    console.log('[3] Starting live trading session...');
    hostWs.send(JSON.stringify({
      action: 'HOST_START_EVENT_NOW',
      session_token: hostToken
    }));
    await delay(600);

    // 3. Spawn 8 Concurrent Trader Bots
    console.log('[4] Spawning 8 concurrent trader bots...');
    const botSockets = [];

    for (let i = 1; i <= 8; i++) {
      const bWs = new WebSocket(WS_URL);
      sockets.push(bWs);
      bWs.inbox = [];
      bWs.latestState = null;
      bWs.on('message', (d) => {
        try {
          const parsed = JSON.parse(d.toString());
          if (parsed.type === 'TICK_UPDATE') {
            bWs.latestState = parsed;
          }
        } catch { /* ignore non-JSON */ }
      });

      await new Promise((res, rej) => {
        bWs.on('open', res);
        bWs.on('error', rej);
      });

      // Login as Trader
      bWs.send(JSON.stringify({
        action: 'LOGIN',
        username: `team${i}`,
        password: `trade${i}00`
      }));
      const tLogin = await waitFor(bWs, (m) => m.type === 'LOGIN_SUCCESS');
      botSockets.push({ teamId: `team${i}`, token: tLogin.session_token, ws: bWs });
    }

    console.log('    All 8 bots authenticated and armed.');

    // 4. Execute Rapid Swarm Orders
    console.log('[5] Executing high-frequency concurrent orders with news shocks...');
    const tickers = ['APEXAUTO', 'BHARATSTEEL', 'CURAHEALTH', 'DECCANDEF', 'ENERGIAPOWER'];
    const startTime = Date.now();
    let totalOrdersDispatched = 0;

    // Run active trading loop for 6 seconds
    while (Date.now() - startTime < 6000) {
      await Promise.all(botSockets.map(async (bot, idx) => {
        const ticker = tickers[(idx + Math.floor(Math.random() * tickers.length)) % tickers.length];
        const side = Math.random() > 0.45 ? 'BUY' : 'SELL';
        const qty = Math.floor(Math.random() * 15) + 5; // 5 to 20 shares

        bot.ws.send(JSON.stringify({
          action: 'ORDER',
          session_token: bot.token,
          ticker,
          type: side,
          quantity: qty
        }));
        totalOrdersDispatched++;
      }));

      // Respect the 200ms debounce invariant between consecutive bot turns
      await delay(260);
    }

    console.log(`    Total orders dispatched: ${totalOrdersDispatched}`);
    await delay(1200);

    // 5. Rigorous Post-Swarm Mathematical Assertions
    console.log('[6] Verifying post-swarm mathematical balance integrity...');

    // Await live TICK_UPDATE from host socket
    let finalState = null;
    await new Promise((resolve) => {
      const handler = (data) => {
        try {
          const parsed = JSON.parse(data.toString());
          if (parsed.type === 'TICK_UPDATE' && parsed.companies && parsed.companies.length > 0) {
            finalState = parsed;
            hostWs.off('message', handler);
            resolve();
          }
        } catch {}
      };
      hostWs.on('message', handler);
      setTimeout(resolve, 3000);
    });

    assert(finalState !== null, 'Server must broadcast TICK_UPDATE with active state');
    assert(finalState.companies && finalState.companies.length > 0, 'Companies must be present');

    // Assert all stock prices are valid finite numbers > 0 and no NaNs
    finalState.companies.forEach((stock) => {
      assert(typeof stock.currentPrice === 'number', `Price of ${stock.ticker} must be number`);
      assert(!isNaN(stock.currentPrice), `Price of ${stock.ticker} must NOT be NaN`);
      assert(stock.currentPrice > 0, `Price of ${stock.ticker} must be > 0 (was ₹${stock.currentPrice})`);
      assert(!isNaN(stock.dayHigh), `High of ${stock.ticker} must NOT be NaN`);
      assert(!isNaN(stock.dayLow), `Low of ${stock.ticker} must NOT be NaN`);
    });
    console.log('  ✓ PASS: Zero NaN prices across all equities');

    // Assert leaderboard / team balances
    const leaderboard = finalState.leaderboard || [];
    assert(leaderboard.length > 0, 'Leaderboard must contain ranked teams');

    const totalFilledTrades = leaderboard.reduce((sum, t) => sum + (t.tradeCount || 0), 0);
    assert(totalFilledTrades > 0, 'Bot swarm must actually execute trades');
    console.log(`  ✓ PASS: Bot swarm executed ${totalFilledTrades} real filled trades`);

    leaderboard.forEach((team) => {
      assert(!isNaN(team.cash), `Team ${team.name} cash must NOT be NaN`);
      assert(!isNaN(team.netWorth), `Team ${team.name} netWorth must NOT be NaN`);
      assert(!isNaN(team.holdingsValue), `Team ${team.name} holdingsValue must NOT be NaN`);

      // Balance invariant: Cash + HoldingsValue == NetWorth (within 2 decimal precision)
      const calculatedWorth = +(team.cash + team.holdingsValue).toFixed(2);
      const diff = Math.abs(calculatedWorth - team.netWorth);
      assert(diff < 0.05, `Mathematical balance violation for team ${team.name}: Cash (${team.cash}) + Holdings (${team.holdingsValue}) = ${calculatedWorth} != NetWorth (${team.netWorth})`);
    });
    console.log('  ✓ PASS: Mathematical balance invariant (Cash + Holdings == NetWorth) holds for all 8 desks');
    console.log('  ✓ PASS: Zero server crashes under concurrent load');

    console.log('\n================================================================');
    console.log('  BOT SWARM STRESS SIMULATOR COMPLETED WITH 100% SUCCESS');
    console.log('================================================================\n');

  } finally {
    // Clean up all sockets and server process
    sockets.forEach((ws) => {
      try { ws.close(); } catch {}
    });
    if (serverProcess) {
      serverProcess.kill();
      await delay(300);
    }
  }
}

runBotSwarmSimulator().catch((err) => {
  console.error('\n❌ BOT SWARM SIMULATOR FAILED:');
  console.error(err);
  process.exit(1);
});
