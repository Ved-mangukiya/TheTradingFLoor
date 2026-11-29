/**
 * ============================================================================
 * THE TRADING FLOOR CHAMPIONSHIP — CLIENT SECURITY SHIELD & TRUE BLACKOUT PURGE
 * ============================================================================
 * 1. True Zero-Data Blackout: Physically purges RAM, DOM tables/cards,
 *    canvas pixel buffers, and masks header balances when Blackout activates.
 * 2. Kiosk & Anti-Tamper Lockdown (TRADER role): Blocks right-click context
 *    menu, copy/drag outside inputs, and DevTools/print/save shortcuts.
 * 3. MutationObserver Tamper Guard: Rebuilds #blackoutOverlay if deleted or
 *    altered via Inspect Element and alerts the Host Security Feed over WS.
 * ============================================================================
 */
(function (global) {
  'use strict';

  let blackoutObserver = null;
  let lastTamperReportMs = 0;

  function emitTamperEvent(type, detail) {
    const now = Date.now();
    if (now - lastTamperReportMs < 4000) return; // debounce flood
    lastTamperReportMs = now;
    try {
      if (typeof ws !== 'undefined' && ws && ws.readyState === WebSocket.OPEN && typeof sessionToken !== 'undefined' && sessionToken) {
        ws.send(JSON.stringify({
          action: 'SECURITY_TAMPER_EVENT',
          session_token: sessionToken,
          tamperType: type,
          detail: detail || ''
        }));
      }
    } catch (e) {}
  }

  function purgeSensitiveClientMemoryAndDom() {
    try {
      if (typeof global.clearSensitiveAppState === 'function') global.clearSensitiveAppState();
      if (typeof latestState !== 'undefined') global.latestState = null;
      if (typeof teamEquityHistory !== 'undefined') teamEquityHistory.length = 0;
    } catch (e) {}

    // Clear sensitive DOM containers
    const clearIds = [
      'traderTabContentMarket',
      'traderPositionsTbody',
      'traderTradesTbody',
      'traderNewsList',
      'traderIndicesTickerBar'
    ];
    clearIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = '';
    });

    // Clear all canvas pixel buffers
    try {
      document.querySelectorAll('#traderView canvas').forEach((c) => {
        const ctx = c.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, c.width, c.height);
      });
    } catch (e) {}

    // Mask header financial balances (v4.0 BUG-10)
    const maskIds = [
      'traderCash', 'traderEquity', 'traderNetWorth',
      'heroCashInHand', 'heroMoneyInvested', 'heroTotalTeamWorth', 'heroPerformancePill', 'heroPerformanceSubtext',
      'heroStockHoldings', 'heroTotalNetWorth', 'heroTodayProfit'
    ];
    maskIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = '••••••';
    });

    // Close any open trading/chart/details modals
    ['tradeModal', 'fullChartModal', 'detailsModal', 'liquidateModal'].forEach((id) => {
      const m = document.getElementById(id);
      if (m) m.classList.add('hidden');
    });
  }

  function startBlackoutTamperGuard() {
    if (blackoutObserver) return;
    const overlay = document.getElementById('blackoutOverlay');
    if (!overlay || typeof MutationObserver === 'undefined') return;

    blackoutObserver = new MutationObserver(() => {
      if (typeof currentRole !== 'undefined' && currentRole !== 'TRADER') return;
      const gs = (typeof latestState !== 'undefined' && latestState && latestState.gameState) ? latestState.gameState : null;
      const isBlackoutNow = !!global.__isBlackoutActive || (gs && gs.isPaused && (gs.pauseMode === 'BLACKOUT' || gs.pauseMode === 'EMERGENCY_HALT'));
      if (!isBlackoutNow) return;

      const el = document.getElementById('blackoutOverlay');
      const computed = el ? window.getComputedStyle(el) : null;
      if (!el || el.classList.contains('hidden') || !computed || computed.display === 'none' || Number(computed.opacity) < 0.9) {
        purgeSensitiveClientMemoryAndDom();
        if (el) {
          el.classList.remove('hidden');
          el.style.display = 'flex';
          el.style.opacity = '1';
          el.style.zIndex = '99999';
        } else {
          const curtain = document.createElement('div');
          curtain.id = 'blackoutOverlay';
          curtain.className = 'modal-overlay';
          curtain.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070D16;color:#FFF;display:flex;align-items:center;justify-content:center;font-family:sans-serif;font-size:24px;font-weight:900;';
          curtain.textContent = '🕶️ BLACKOUT ACTIVE — EYES ON THE STAGE';
          document.documentElement.appendChild(curtain);
        }
        emitTamperEvent('BLACKOUT_OVERLAY_TAMPER', 'Blackout overlay modified or removed in DOM');
      }
    });

    blackoutObserver.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['class', 'style']
    });
  }

  function stopBlackoutTamperGuard() {
    if (blackoutObserver) {
      blackoutObserver.disconnect();
      blackoutObserver = null;
    }
  }

  function isTraderActive() {
    return typeof currentRole !== 'undefined' && currentRole === 'TRADER' && typeof isLoggedIn !== 'undefined' && isLoggedIn;
  }

  // Kiosk & Anti-Tamper Event Listeners (TRADER role)
  document.addEventListener('contextmenu', (e) => {
    if (isTraderActive()) e.preventDefault();
  });

  document.addEventListener('copy', (e) => {
    if (!isTraderActive()) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') e.preventDefault();
  });

  document.addEventListener('keydown', (e) => {
    if (!isTraderActive()) return;
    const key = (e.key || '').toUpperCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;
    if (
      key === 'F12' ||
      (ctrlOrCmd && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) ||
      (ctrlOrCmd && ['U', 'S', 'P'].includes(key))
    ) {
      e.preventDefault();
      e.stopPropagation();
      emitTamperEvent('DEVTOOLS_SHORTCUT_ATTEMPT', `Blocked shortcut: ${key}`);
    }
  }, true);

  document.addEventListener('visibilitychange', () => {
    if (!isTraderActive() || !document.hidden) return;
    const gs = (typeof latestState !== 'undefined' && latestState && latestState.gameState) ? latestState.gameState : null;
    if (gs && gs.isPaused && (gs.pauseMode === 'BLACKOUT' || gs.pauseMode === 'EMERGENCY_HALT')) {
      emitTamperEvent('TAB_SWITCH_DURING_BLACKOUT', 'Trader switched tab/window while Blackout active');
    }
  });

  global.purgeSensitiveClientMemoryAndDom = purgeSensitiveClientMemoryAndDom;
  global.startBlackoutTamperGuard = startBlackoutTamperGuard;
  global.stopBlackoutTamperGuard = stopBlackoutTamperGuard;
})(typeof window !== 'undefined' ? window : globalThis);
