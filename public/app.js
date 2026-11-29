// ==========================================
// BACKWARD COMPATIBILITY DOM ID ALIASES (FLOW-002)
// ==========================================
const STATUS_LABELS = {
  SETUP: 'Setup Mode',
  RESET: 'Ready for New Event',
  STANDBY: 'On Standby',
  SCHEDULED: 'Scheduled',
  COUNTDOWN: 'Opening Soon',
  LIVE: 'Market Open',
  PAUSED: 'Paused by Host',
  DAY_COMPLETED: 'Day Ended',
  CHAMPIONSHIP_CONCLUDED: 'Championship Ended',
  WINNER_ANNOUNCEMENT: 'Winner Ceremony'
};

function formatStatusLabel(status) {
  return STATUS_LABELS[status] || status;
}

function pluralize(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

// ==========================================
// PROFESSIONAL ZERO-CDN OFFLINE SVG ICON SYSTEM
// ==========================================
const TF_ICONS = {
  newspaper: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',
  trendingUp: '<svg class="tf-icon tf-icon-stroke tf-icon-up" viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  trendingDown: '<svg class="tf-icon tf-icon-stroke tf-icon-down" viewBox="0 0 24 24"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',
  chart: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  briefcase: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  bell: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  trophy: '<svg class="tf-icon tf-icon-stroke tf-icon-gold tf-icon-bounce" viewBox="0 0 24 24"><path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2"/><path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2"/><path d="M4 5h16v4a7 7 0 0 1-14 0V5Z"/><path d="M12 16v3"/><path d="M8 21h8"/></svg>',
  medalSilver: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24" style="color:#8C9CAE;"><circle cx="12" cy="14" r="6"/><path d="M7 2h10l-2 7H9L7 2Z"/></svg>',
  medalBronze: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24" style="color:#A06840;"><circle cx="12" cy="14" r="6"/><path d="M7 2h10l-2 7H9L7 2Z"/></svg>',
  play: '<svg class="tf-icon" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  pause: '<svg class="tf-icon" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  stop: '<svg class="tf-icon" viewBox="0 0 24 24" fill="currentColor" style="color:#DC2626;"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/></svg>',
  lock: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  unlock: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  calendar: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  clock: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  refresh: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
  search: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  settings: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
  shield: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  check: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  close: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  alert: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  lightning: '<svg class="tf-icon tf-icon-pulse" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  speaker: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  display: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  users: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  institution: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 3l9 7H3l9-7z"/></svg>',
  plus: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  download: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  edit: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
  book: '<svg class="tf-icon tf-icon-stroke" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
};

function renderSvgIcon(name, extraClass = '', size = null) {
  const icon = TF_ICONS[name] || '';
  if (!icon) return '';
  let res = icon;
  if (extraClass) {
    res = res.replace('class="tf-icon', `class="tf-icon ${extraClass}`);
  }
  if (size) {
    res = res.replace('<svg', `<svg style="width:${size}; height:${size};"`);
  }
  return res;
}
if (typeof window !== 'undefined') {
  window.TF_ICONS = TF_ICONS;
  window.renderSvgIcon = renderSvgIcon;
}

const LEGACY_SETUP_ID_MAP = {
  'hostTabSetup_EventTitle': 'setupEventTitle',
  'hostTabSetup_Institution': 'setupInstitution',
  'hostTabSetup_StartingCash': 'setupStartingCash',
  'hostTabSetup_TotalDays': 'setupTotalDays',
  'hostTabSetup_DayDuration': 'setupDayDuration',
  'hostTabSetup_TransactionFee': 'setupTransactionFee',
  'hostTabSetup_CircuitBreaker': 'setupCircuitBreaker',
  'hostTabSetup_RiskProfile': 'setupRiskProfile',
  'hostStartWinnerPresentation': 'btnLaunchPresentationAnalysis',
  'btnHostAddDay': 'btnConfirmAddDay'
};
if (typeof document !== 'undefined' && document.getElementById) {
  const _origGetElementById = document.getElementById.bind(document);
  document.getElementById = function (id) {
    if (LEGACY_SETUP_ID_MAP[id]) {
      return _origGetElementById(LEGACY_SETUP_ID_MAP[id]) || _origGetElementById(id);
    }
    return _origGetElementById(id);
  };
}

/*!
 * Trading Floor Championship Platform: Vanilla charting engine
 * Zero dependencies. Canvas 2D, HiDPI-aware, monotone cubic Bezier splines.
 *
 * Public API (attached to window and window.TFCharts):
 *   drawSmoothMiniSparkline(canvasId, history, dayOpenPrice, isUp) -> { update(history, dayOpen, isUp), destroy() }
 *   drawInteractiveMainChart(canvasId, stock, containerElement)    -> { update(stock), destroy() }
 *   drawPortfolioEquityCurve(canvasId, equityHistory, opts?)       -> { update(equityHistory), destroy() }
 *
 * Call a function again with the same canvas on every WebSocket tick; it updates in place
 * (no re-registration, no leaks). A single shared requestAnimationFrame loop drives all charts
 * and stops automatically when no chart is connected to the DOM.
 */
(function (global) {
  'use strict';

  /* ------------------------------ Design tokens ------------------------------ */
  var C = {
    bg: '#FBF9F5', cream: '#F4EFE6', white: '#FFFFFF',
    grid: '#E6DEC9', ref: '#BDAF8F', text: '#1A3026', muted: '#7A8579', gold: '#8E6D3B',
    up: '#218653', upGlow: 'rgba(33,134,83,0.12)',
    down: '#C64B4B', downGlow: 'rgba(198,75,75,0.12)'
  };
  var MONO = "'Courier New', Consolas, monospace";

  /* -------------------------------- Formatters ------------------------------- */
  function fmtRupee(v, d) {
    d = d == null ? 2 : d;
    var neg = v < 0;
    var s = Math.abs(v).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (neg ? '-' : '') + '\u20B9' + s;
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtSigned(v, d) { return (v >= 0 ? '+' : '-') + fmtRupee(Math.abs(v), d); }

  /* -------------------------- Shared animation loop -------------------------- */
  var registry = new Map(), raf = 0;
  function loop(t) {
    registry.forEach(function (entry, canvas) {
      if (!canvas.isConnected) { if (entry.cleanup) entry.cleanup(); registry.delete(canvas); return; }
      try { entry.draw(t); } catch (e) { console.error('[TFCharts]', e); }
    });
    raf = registry.size ? requestAnimationFrame(loop) : 0;
  }
  function register(canvas, entry) {
    registry.set(canvas, entry);
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function unregister(canvas) {
    var e = registry.get(canvas);
    if (e && e.cleanup) e.cleanup();
    registry.delete(canvas);
  }

  /* --------------------------------- Canvas ---------------------------------- */
  function getCanvas(id) {
    var c = typeof id === 'string' ? document.getElementById(id) : id;
    if (!c) { return null; }
    return c;
  }
  function initialSize(canvas, dw, dh) {
    var w = canvas.clientWidth || parseInt(canvas.getAttribute('width'), 10) || dw;
    var h = canvas.clientHeight || parseInt(canvas.getAttribute('height'), 10) || dh;
    return { w: w, h: h };
  }
  /** Sizes the backing store for devicePixelRatio and returns a ctx scaled to CSS pixels. */
  function prepare(canvas, st) {
    var dpr = global.devicePixelRatio || 1;
    var pw = Math.round(st.w * dpr), ph = Math.round(st.h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw; canvas.height = ph;
      canvas.style.width = st.w + 'px'; canvas.style.height = st.h + 'px';
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, st.w, st.h);
    return ctx;
  }

  /* --------------------------- Drawing primitives ---------------------------- */
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  /** Monotone cubic (Fritsch-Carlson) tangents: smooth, never overshoots the data. */
  function tangents(pts) {
    var n = pts.length, d = [], m = [], i;
    for (i = 0; i < n - 1; i++) d[i] = (pts[i + 1].y - pts[i].y) / ((pts[i + 1].x - pts[i].x) || 1e-9);
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
      var a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { var k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
    }
    return m;
  }
  /** Adds the spline through pts to the current path (caller does beginPath/moveTo handling). */
  function splinePath(ctx, pts, continueFromCurrent) {
    if (!pts.length) return;
    if (continueFromCurrent) ctx.lineTo(pts[0].x, pts[0].y); else ctx.moveTo(pts[0].x, pts[0].y);
    if (pts.length === 1) return;
    if (pts.length === 2) { ctx.lineTo(pts[1].x, pts[1].y); return; }
    var m = tangents(pts);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i], p1 = pts[i + 1], dx = (p1.x - p0.x) / 3;
      ctx.bezierCurveTo(p0.x + dx, p0.y + m[i] * dx, p1.x - dx, p1.y - m[i + 1] * dx, p1.x, p1.y);
    }
  }
  function badge(ctx, text, x, y, align, bg, fg, size) {
    ctx.save();
    ctx.font = 'bold ' + (size || 11) + 'px ' + MONO;
    var tw = ctx.measureText(text).width, w = tw + 12, h = (size || 11) + 8;
    var bx = align === 'left' ? x : align === 'center' ? x - w / 2 : x - w;
    ctx.fillStyle = bg; rr(ctx, bx, y - h / 2, w, h, 4); ctx.fill();
    ctx.fillStyle = fg; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + 6, y + 0.5);
    ctx.restore();
    return { x: bx, w: w, h: h };
  }
  function pulseHead(ctx, x, y, color, t, r) {
    var ph = (t % 1500) / 1500;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.45; ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, r + ph * r * 3.2, 0, 6.2832); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.shadowColor = color; ctx.shadowBlur = 8;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.shadowBlur = 0; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(x, y, r * 0.38, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  function tooltip(ctx, x, y, lines, w, h) {
    ctx.save();
    ctx.font = 'bold 11px ' + MONO;
    var tw = 0; lines.forEach(function (l) { tw = Math.max(tw, ctx.measureText(l.t).width); });
    tw += 20; var th = lines.length * 16 + 10;
    var bx = x + 14; if (bx + tw > w - 4) bx = x - 14 - tw; if (bx < 4) bx = 4;
    var by = Math.min(Math.max(y - th / 2, 4), h - th - 4);
    ctx.shadowColor = 'rgba(26,48,38,0.18)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3;
    ctx.fillStyle = C.white; rr(ctx, bx, by, tw, th, 6); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1; rr(ctx, bx + 0.5, by + 0.5, tw - 1, th - 1, 6); ctx.stroke();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    lines.forEach(function (l, i) { ctx.fillStyle = l.c || C.text; ctx.fillText(l.t, bx + 10, by + 5 + 8 + i * 16); });
    ctx.restore();
  }

  /** Pointer hover with eased fade in/out. Returns unbind function. */
  function bindHover(canvas, st) {
    st.mx = null; st.ha = 0; st.lastMx = 0;
    function move(e) {
      var r = canvas.getBoundingClientRect();
      st.mx = (e.clientX - r.left) * (st.w / r.width);
      st.lastMx = st.mx;
    }
    function leave() { st.mx = null; }
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', move);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);
    return function () {
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointercancel', leave);
    };
  }
  function stepHover(st) { st.ha += ((st.mx == null ? 0 : 1) - st.ha) * 0.22; if (st.ha < 0.01) st.ha = 0; }
  function nearest(pts, x) {
    var lo = 0, hi = pts.length - 1;
    while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (pts[mid].x < x) lo = mid; else hi = mid; }
    return Math.abs(pts[lo].x - x) <= Math.abs(pts[hi].x - x) ? lo : hi;
  }
  function thin(arr, max) {
    if (arr.length <= max) return arr;
    var step = Math.ceil(arr.length / max), out = [];
    for (var i = 0; i < arr.length; i += step) out.push(arr[i]);
    if (out[out.length - 1] !== arr[arr.length - 1]) out.push(arr[arr.length - 1]);
    return out;
  }
  function rangeOf(vals, padFrac) {
    var lo = Infinity, hi = -Infinity;
    vals.forEach(function (v) { if (isFinite(v)) { if (v < lo) lo = v; if (v > hi) hi = v; } });
    if (!isFinite(lo)) { lo = 0; hi = 1; }
    if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    var p = (hi - lo) * padFrac;
    return { lo: lo - p, hi: hi + p };
  }

  /* ========================================================================== *
   * 1. MINI SPARKLINE
   * ========================================================================== */
  function drawSmoothMiniSparkline(canvasId, history, dayOpenPrice, isUp) {
    var canvas = getCanvas(canvasId); if (!canvas) return null;
    var e = registry.get(canvas), st;
    if (!e) {
      var sz = initialSize(canvas, 220, 60);
      st = { w: sz.w, h: sz.h, hist: [], open: 0, up: true };
      register(canvas, { draw: function (t) { renderSpark(canvas, st, t); } });
      e = registry.get(canvas); e.st = st;
    }
    st = e.st;
    st.hist = history || []; st.open = dayOpenPrice;
    st.up = isUp == null ? (st.hist.length ? st.hist[st.hist.length - 1].price >= dayOpenPrice : true) : !!isUp;
    return {
      update: function (h, o, u) { drawSmoothMiniSparkline(canvas, h, o, u); },
      destroy: function () { unregister(canvas); }
    };
  }
  function renderSpark(canvas, st, t) {
    if (canvas && canvas.clientWidth > 0 && canvas.clientHeight > 0) {
      st.w = canvas.clientWidth;
      st.h = canvas.clientHeight;
    }
    var ctx = prepare(canvas, st), W = st.w, H = st.h;
    var data = thin(st.hist, 240);
    if (data.length < 2) return;
    var padX = 5, padT = 7, padB = 7, iw = W - padX * 2, ih = H - padT - padB;
    var r = rangeOf(data.map(function (d) { return d.price; }).concat([st.open]), 0.08);
    var t0 = data[0].time, t1 = data[data.length - 1].time || 1; if (t1 === t0) t1 = t0 + 1;
    function X(tm) { return padX + (tm - t0) / (t1 - t0) * iw; }
    function Y(p) { return padT + (r.hi - p) / (r.hi - r.lo) * ih; }
    var col = st.up ? C.up : C.down;
    var pts = data.map(function (d) { return { x: X(d.time), y: Y(d.price) }; });
    var last = pts[pts.length - 1];

    // Day Open dashed baseline
    var oy = Y(st.open);
    ctx.save(); ctx.strokeStyle = C.ref; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(padX, oy + 0.5); ctx.lineTo(W - padX, oy + 0.5); ctx.stroke(); ctx.restore();

    // Gradient fill
    var g = ctx.createLinearGradient(0, padT, 0, H);
    g.addColorStop(0, st.up ? 'rgba(33,134,83,0.22)' : 'rgba(198,75,75,0.22)');
    g.addColorStop(1, st.up ? 'rgba(33,134,83,0)' : 'rgba(198,75,75,0)');
    ctx.beginPath(); splinePath(ctx, pts); ctx.lineTo(last.x, H); ctx.lineTo(pts[0].x, H); ctx.closePath();
    ctx.fillStyle = g; ctx.fill();

    // Line
    ctx.beginPath(); splinePath(ctx, pts);
    ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();

    pulseHead(ctx, last.x, last.y, col, t, 2.8);
  }

  /* ========================================================================== *
   * 2. INTERACTIVE MAIN CHART (v4.0 TFCharts v2 Candlestick & Analytics Engine)
   * ========================================================================== */
  function drawInteractiveMainChart(canvasId, stock, containerElement) {
    var canvas = getCanvas(canvasId); if (!canvas) return null;
    var e = registry.get(canvas), st;
    if (!e) {
      var cont = containerElement || canvas.parentElement;
      var sz = initialSize(canvas, 800, 320);
      var w = (cont && cont.clientWidth) || sz.w;
      var h = (cont && cont.clientHeight && cont.clientHeight > 150) ? cont.clientHeight : 320;
      st = { w: w, h: h, stock: stock };
      canvas.classList.add('tf-chart-canvas', 'tf-chart-canvas--main');
      var unbind = bindHover(canvas, st), ro = null;
      if (cont && global.ResizeObserver) {
        ro = new ResizeObserver(function () {
          var nw = cont.clientWidth;
          var nh = cont.clientHeight;
          if (nw > 0) st.w = nw;
          if (nh > 150) st.h = nh;
        });
        ro.observe(cont);
      }
      register(canvas, {
        draw: function (t) { renderMain(canvas, st, t); },
        cleanup: function () { unbind(); if (ro) ro.disconnect(); }
      });
      e = registry.get(canvas); e.st = st;
    }
    var contCurrent = containerElement || canvas.parentElement;
    if (contCurrent) {
      if (contCurrent.clientWidth > 0) e.st.w = contCurrent.clientWidth;
      if (contCurrent.clientHeight > 150) e.st.h = contCurrent.clientHeight;
    }
    e.st.stock = stock;
    return {
      update: function (s) { drawInteractiveMainChart(canvas, s, containerElement); },
      destroy: function () { unregister(canvas); }
    };
  }

  function renderMain(canvas, st, t) {
    var ctx = prepare(canvas, st), W = st.w, H = st.h, s = st.stock;
    stepHover(st);
    var hist = (s && s.history) || [];
    ctx.fillStyle = C.white; rr(ctx, 0, 0, W, H, 10); ctx.fill();
    if (hist.length < 2) {
      ctx.fillStyle = C.muted; ctx.font = '13px ' + MONO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Waiting for market data\u2026', W / 2, H / 2); return;
    }

    var cbPct = (latestState && latestState.gameState && latestState.gameState.circuitBreakerPercent) || 20;
    var open = s.dayOpenPrice || hist[0].price, hi = s.dayHigh || open, lo = s.dayLow || open;
    var upperLimit = +(open * (1 + cbPct / 100)).toFixed(2);
    var lowerLimit = +(open * (1 - cbPct / 100)).toFixed(2);

    var pl = 14, pr = 86, pt = 26, pb = 28, iw = W - pl - pr, ih = H - pt - pb;
    var hasVolPane = ih > 180;
    var mainIh = hasVolPane ? Math.round(ih * 0.76) : ih;
    var volTop = hasVolPane ? pt + mainIh + 8 : 0;
    var volIh = hasVolPane ? ih - mainIh - 8 : 0;

    var allPrices = hist.map(function (d) { return d.price; }).concat([open, hi, lo]);
    var r = rangeOf(allPrices, 0.08);
    // Ensure circuit limits don't explode the range unless price is close
    r.hi = Math.max(r.hi, Math.min(upperLimit, hi * 1.02));
    r.lo = Math.min(r.lo, Math.max(lowerLimit, lo * 0.98));

    var t0 = hist[0].time, t1 = hist[hist.length - 1].time; if (t1 === t0) t1 = t0 + 1;
    function X(tm) { return pl + (tm - t0) / (t1 - t0) * iw; }
    function Y(p) { return pt + (r.hi - p) / (r.hi - r.lo) * mainIh; }

    var cur = hist[hist.length - 1].price, up = cur >= open, col = up ? C.up : C.down;
    var pts = hist.map(function (d) { return { x: X(d.time), y: Y(d.price) }; });
    var head = pts[pts.length - 1];

    // Grid + Y labels (Price Pane)
    ctx.font = '11px ' + MONO; ctx.textBaseline = 'middle';
    for (var i = 0; i <= 4; i++) {
      var gp = r.lo + (r.hi - r.lo) * i / 4, gy = Math.round(Y(gp)) + 0.5;
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pl, gy); ctx.lineTo(W - pr, gy); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.textAlign = 'left'; ctx.fillText(fmtRupee(gp), W - pr + 8, gy);
    }

    // X axis ticks
    ctx.textBaseline = 'top';
    for (var k = 0; k <= 5; k++) {
      var tm = t0 + (t1 - t0) * k / 5, tx = X(tm);
      ctx.strokeStyle = C.grid; ctx.beginPath(); ctx.moveTo(Math.round(tx) + 0.5, pt + ih); ctx.lineTo(Math.round(tx) + 0.5, pt + ih + 4); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.textAlign = k === 0 ? 'left' : k === 5 ? 'right' : 'center';
      ctx.fillText(fmtTime(tm), tx, pt + ih + 8);
    }

    // Circuit Rails & Day Guides
    function guide(p, label, color, isDotted) {
      if (!isFinite(p) || p < r.lo || p > r.hi) return;
      var y = Math.round(Y(p)) + 0.5;
      ctx.save(); ctx.strokeStyle = color; ctx.globalAlpha = 0.75; ctx.lineWidth = 1;
      ctx.setLineDash(isDotted ? [2, 4] : [4, 4]); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(pl, y); ctx.lineTo(W - pr, y); ctx.stroke(); ctx.restore();
      ctx.font = 'bold 9px ' + MONO; ctx.fillStyle = color; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      ctx.fillText(label, W - pr - 4, y - 2);
    }

    guide(hi, 'DAY HIGH', C.up, true);
    guide(lo, 'DAY LOW', C.down, true);

    // Dynamic ±20% Circuit Rails (v4.0 Pillar 1)
    guide(upperLimit, 'UPPER CIRCUIT +20% (' + fmtRupee(upperLimit) + ')', '#DC2626', false);
    guide(lowerLimit, 'LOWER CIRCUIT -20% (' + fmtRupee(lowerLimit) + ')', '#DC2626', false);

    // Team Position Entry Line (v4.0 Pillar 2)
    if (latestState && latestState.portfolio && latestState.portfolio.holdings && latestState.portfolio.holdings[s.ticker] > 0) {
      var myCost = (latestState.portfolio.avgBuyPrice && latestState.portfolio.avgBuyPrice[s.ticker]) || 0;
      var myQty = latestState.portfolio.holdings[s.ticker];
      if (myCost > 0) {
        guide(myCost, 'AVG COST: ' + fmtRupee(myCost) + ' (' + myQty + ' SHS)', '#D97706', false);
      }
    }

    // Day Open reference line + right-axis badge
    var oy = Math.round(Y(open)) + 0.5;
    ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 1; ctx.setLineDash([6, 4]); ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.moveTo(pl, oy); ctx.lineTo(W - pr, oy); ctx.stroke(); ctx.restore();
    badge(ctx, 'OPEN ' + fmtRupee(open), W - pr + 4, oy, 'left', C.cream, C.gold, 10);

    // Multi-type chart rendering: AREA (default), CANDLE, BAR
    var chartType = (global.activeChartType || 'AREA').toUpperCase();

    // Technical Moving Averages calculation (EMA 9 & SMA 20)
    var ema9 = [];
    var kEma = 2 / (9 + 1);
    var prevEma = hist[0].price;
    hist.forEach(function (d) {
      prevEma = d.price * kEma + prevEma * (1 - kEma);
      ema9.push({ x: X(d.time), y: Y(prevEma), val: prevEma });
    });

    var sma20 = [];
    hist.forEach(function (d, idx) {
      var wLen = Math.min(20, idx + 1);
      var wSum = 0;
      for (var wi = idx - wLen + 1; wi <= idx; wi++) wSum += hist[wi].price;
      var avg = wSum / wLen;
      sma20.push({ x: X(d.time), y: Y(avg), val: avg });
    });

    if (chartType === 'CANDLE' || chartType === 'BAR') {
      var candles = (s.candles && s.candles.length >= 2) ? s.candles : null;
      if (!candles) {
        // Fallback bucketing if candles not yet accumulated
        var numBuckets = Math.max(12, Math.min(48, Math.floor(iw / 18)));
        var bucketSec = (t1 - t0) / numBuckets;
        if (bucketSec <= 0) bucketSec = 1;
        candles = [];
        var lastKnownClose = open;
        for (var b = 0; b < numBuckets; b++) {
          var bStart = t0 + b * bucketSec;
          var bEnd = bStart + bucketSec;
          var bMid = (bStart + bEnd) / 2;
          var bPrices = [];
          for (var pi = 0; pi < hist.length; pi++) {
            var ptTime = hist[pi].time;
            if (b === numBuckets - 1) {
              if (ptTime >= bStart && ptTime <= bEnd + 0.001) bPrices.push(hist[pi].price);
            } else {
              if (ptTime >= bStart && ptTime < bEnd) bPrices.push(hist[pi].price);
            }
          }
          if (bPrices.length > 0) {
            candles.push({ time: bMid, open: bPrices[0], high: Math.max.apply(null, bPrices), low: Math.min.apply(null, bPrices), close: bPrices[bPrices.length - 1], volume: 10 });
            lastKnownClose = bPrices[bPrices.length - 1];
          } else if (bStart <= t1) {
            candles.push({ time: bMid, open: lastKnownClose, high: lastKnownClose, low: lastKnownClose, close: lastKnownClose, volume: 0 });
          }
        }
      }

      var maxVol = 1;
      candles.forEach(function (c) { if (c.volume > maxVol) maxVol = c.volume; });
      var cWidth = Math.max(6, Math.min(18, (iw / Math.max(8, candles.length)) * 0.76));

      // Draw Candlesticks / Bars & Volume sub-pane (Moneysukh / Britannica Classical Spec)
      candles.forEach(function (c) {
        var cx = Math.round(X(c.time));
        if (cx < pl || cx > W - pr) return;
        var cUp = c.close >= c.open;
        var cCol = cUp ? '#16A34A' : '#DC2626'; // Classical emerald and crimson
        var cBorderCol = cUp ? '#15803D' : '#B91C1C';
        var yHi = Y(c.high);
        var yLo = Y(c.low);
        var yOpen = Y(c.open);
        var yClose = Y(c.close);
        var yTop = Math.min(yOpen, yClose);
        var bHeight = Math.abs(yClose - yOpen);
        var isDoji = bHeight < 2;

        if (chartType === 'CANDLE') {
          // 1. Centered Vertical Wick (High to Low)
          ctx.beginPath();
          ctx.strokeStyle = cCol;
          ctx.lineWidth = 1.5;
          ctx.moveTo(cx + 0.5, Math.round(yHi));
          ctx.lineTo(cx + 0.5, Math.round(yLo));
          ctx.stroke();

          // 2. Real Body or Doji Crossbar
          if (isDoji) {
            ctx.beginPath();
            ctx.strokeStyle = cCol;
            ctx.lineWidth = 2.5;
            ctx.moveTo(Math.round(cx - cWidth / 2), Math.round(yTop) + 0.5);
            ctx.lineTo(Math.round(cx + cWidth / 2), Math.round(yTop) + 0.5);
            ctx.stroke();
          } else {
            ctx.fillStyle = cCol;
            ctx.fillRect(Math.round(cx - cWidth / 2), Math.round(yTop), Math.round(cWidth), Math.round(bHeight));
            ctx.strokeStyle = cBorderCol;
            ctx.lineWidth = 1;
            ctx.strokeRect(Math.round(cx - cWidth / 2) + 0.5, Math.round(yTop) + 0.5, Math.round(cWidth) - 1, Math.max(1, Math.round(bHeight) - 1));
          }
        } else {
          // OHLC Bar
          var barTick = Math.max(3, Math.min(7, cWidth * 0.5));
          ctx.beginPath();
          ctx.strokeStyle = cCol;
          ctx.lineWidth = 1.8;
          ctx.moveTo(cx + 0.5, Math.round(yHi));
          ctx.lineTo(cx + 0.5, Math.round(yLo));
          ctx.moveTo(cx - barTick, Math.round(yOpen) + 0.5);
          ctx.lineTo(cx + 0.5, Math.round(yOpen) + 0.5);
          ctx.moveTo(cx + 0.5, Math.round(yClose) + 0.5);
          ctx.lineTo(cx + barTick, Math.round(yClose) + 0.5);
          ctx.stroke();
        }

        // Volume Bar (Sub-pane)
        if (hasVolPane && c.volume > 0) {
          var vh = Math.max(2, Math.round((c.volume / maxVol) * volIh));
          var vy = volTop + volIh - vh;
          ctx.fillStyle = cUp ? 'rgba(22, 163, 74, 0.42)' : 'rgba(220, 38, 38, 0.42)';
          ctx.fillRect(Math.round(cx - cWidth / 2), vy, Math.round(cWidth), vh);
        }
      });
    } else {
      // Default: AREA (Line / Monotone Cubic Spline Area Fill)
      var g = ctx.createLinearGradient(0, pt, 0, pt + mainIh);
      g.addColorStop(0, up ? 'rgba(33,134,83,0.26)' : 'rgba(198,75,75,0.26)');
      g.addColorStop(1, up ? 'rgba(33,134,83,0.02)' : 'rgba(198,75,75,0.02)');
      ctx.beginPath(); splinePath(ctx, pts); ctx.lineTo(head.x, pt + mainIh); ctx.lineTo(pts[0].x, pt + mainIh); ctx.closePath();
      ctx.fillStyle = g; ctx.fill();
      ctx.save(); ctx.beginPath(); splinePath(ctx, pts);
      ctx.shadowColor = col; ctx.shadowBlur = 8; ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();

      // Volume bars under area spline
      if (hasVolPane && s.candles && s.candles.length > 0) {
        var mVol = 1;
        s.candles.forEach(function (c) { if (c.volume > mVol) mVol = c.volume; });
        var vw = Math.max(2, Math.min(10, (iw / Math.max(10, s.candles.length)) * 0.7));
        s.candles.forEach(function (c) {
          var vx = Math.round(X(c.time));
          if (vx >= pl && vx <= W - pr && c.volume > 0) {
            var vh = Math.max(2, Math.round((c.volume / mVol) * volIh));
            ctx.fillStyle = c.close >= c.open ? 'rgba(33,134,83,0.32)' : 'rgba(198,75,75,0.32)';
            ctx.fillRect(Math.round(vx - vw / 2), volTop + volIh - vh, Math.round(vw), vh);
          }
        });
      }
    }

    // Draw EMA 9 (Cyan) & SMA 20 (Violet) technical overlays
    if (ema9.length > 1) {
      ctx.save(); ctx.strokeStyle = '#0891B2'; ctx.lineWidth = 1.2; ctx.beginPath();
      ema9.forEach(function (p, ix) { if (ix === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.stroke(); ctx.restore();
    }
    if (sma20.length > 1) {
      ctx.save(); ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 1.2; ctx.beginPath();
      sma20.forEach(function (p, ix) { if (ix === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.stroke(); ctx.restore();
    }

    // Top Monospace HUD Telemetry Header
    ctx.save();
    ctx.font = 'bold 11px ' + MONO;
    ctx.fillStyle = C.text;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    var chgPct = open > 0 ? +(((cur - open) / open) * 100).toFixed(2) : 0;
    var hudText = s.ticker + '  O:' + fmtRupee(open) + ' H:' + fmtRupee(hi) + ' L:' + fmtRupee(lo) + ' C:' + fmtRupee(cur) + ' (' + (chgPct >= 0 ? '+' : '') + chgPct + '%)';
    if (ema9.length > 0) hudText += '  EMA9:' + fmtRupee(ema9[ema9.length - 1].val);
    if (sma20.length > 0) hudText += '  SMA20:' + fmtRupee(sma20[sma20.length - 1].val);
    ctx.fillText(hudText, pl, 6);
    ctx.restore();

    // Live price tag on the right axis
    badge(ctx, fmtRupee(cur), W - pr + 4, Y(cur), 'left', col, '#fff', 11);

    // Animated head
    if (!s.isHalted) pulseHead(ctx, head.x, head.y, col, t, 4);
    else badge(ctx, 'TRADING HALTED', pl + 8, pt + 12, 'left', C.down, '#fff', 11);

    // Published news event timeline markers
    var newsList = (s && s.newsMarkers) || [];
    newsList.forEach(function (n) {
      if (n.time >= t0 && n.time <= t1) {
        var nx = Math.round(X(n.time)) + 0.5;
        ctx.save();
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(nx, pt); ctx.lineTo(nx, pt + ih); ctx.stroke();
        ctx.setLineDash([]);
        badge(ctx, '⚡ ' + (n.label || 'NEWS'), nx, pt + 6, 'center', '#FEF3C7', '#92400E', 9);
        ctx.restore();
      }
    });

    // Multi-Day boundary markers (Day 2 Open, Day 3 Open)
    hist.forEach(function (d, ix) {
      if (d.isDayBoundary && ix > 0 && d.time >= t0 && d.time <= t1) {
        var bx = Math.round(X(d.time)) + 0.5;
        ctx.save();
        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(bx, pt); ctx.lineTo(bx, pt + ih); ctx.stroke();
        badge(ctx, 'DAY ' + (d.day || 2) + ' OPEN', bx, pt + 6, 'center', '#EFF6FF', '#1D4ED8', 9);
        ctx.restore();
      }
    });

    // Hover crosshair (fades in/out; returns to live mode on mouseout)
    if (st.ha > 0) {
      var i2 = nearest(pts, Math.min(Math.max(st.lastMx, pl), W - pr)), p = pts[i2], d = hist[i2];
      ctx.save(); ctx.globalAlpha = st.ha;
      ctx.strokeStyle = C.text; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(Math.round(p.x) + 0.5, pt); ctx.lineTo(Math.round(p.x) + 0.5, pt + ih); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pl, Math.round(p.y) + 0.5); ctx.lineTo(W - pr, Math.round(p.y) + 0.5); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = C.white; ctx.strokeStyle = col; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, 6.2832); ctx.fill(); ctx.stroke();
      badge(ctx, fmtRupee(d.price), W - pr + 4, p.y, 'left', C.text, '#fff', 11);
      badge(ctx, fmtTime(d.time), p.x, pt + ih + 14, 'center', C.text, '#fff', 10);
      var chg = (d.price - open) / open * 100;
      tooltip(ctx, p.x, p.y, [
        { t: fmtTime(d.time) + '  ' + fmtRupee(d.price), c: C.text },
        { t: (chg >= 0 ? '\u25B2 +' : '\u25BC ') + chg.toFixed(2) + '% vs open', c: chg >= 0 ? C.up : C.down }
      ], W - pr, H);
      ctx.restore();
    }
  }

  /* ========================================================================== *
   * 3. PORTFOLIO EQUITY CURVE
   * ========================================================================== */
  function drawPortfolioEquityCurve(canvasId, equityHistory, opts) {
    var canvas = getCanvas(canvasId); if (!canvas) return null;
    var e = registry.get(canvas), st;
    if (!e) {
      var sz = initialSize(canvas, 640, 260);
      st = { w: sz.w, h: sz.h, eq: [], base: (opts && opts.startingCash) || 500000 };
      canvas.classList.add('tf-chart-canvas');
      var unbind = bindHover(canvas, st);
      register(canvas, {
        draw: function (t) { renderEquity(canvas, st, t); },
        cleanup: unbind
      });
      e = registry.get(canvas); e.st = st;
    }
    e.st.eq = equityHistory || [];
    if (opts && opts.startingCash) e.st.base = opts.startingCash;
    return {
      update: function (h) { drawPortfolioEquityCurve(canvas, h, opts); },
      destroy: function () { unregister(canvas); }
    };
  }
  function renderEquity(canvas, st, t) {
    var ctx = prepare(canvas, st), W = st.w, H = st.h, base = st.base;
    stepHover(st);
    var eq = thin(st.eq, 400);
    ctx.fillStyle = C.white; rr(ctx, 0, 0, W, H, 10); ctx.fill();
    if (eq.length < 2) {
      ctx.fillStyle = C.muted; ctx.font = '13px ' + MONO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('No equity history yet', W / 2, H / 2); return;
    }
    var pl = 14, pr = 92, pt = 38, pb = 28, iw = W - pl - pr, ih = H - pt - pb;
    var r = rangeOf(eq.map(function (d) { return d.netWorth; }).concat([base]), 0.12);
    var t0 = eq[0].time, t1 = eq[eq.length - 1].time; if (t1 === t0) t1 = t0 + 1;
    function X(tm) { return pl + (tm - t0) / (t1 - t0) * iw; }
    function Y(v) { return pt + (r.hi - v) / (r.hi - r.lo) * ih; }
    var now = eq[eq.length - 1].netWorth, profit = now >= base, pnl = now - base, pct = pnl / base * 100;
    var lineCol = profit ? C.gold : C.down, glow = profit ? C.upGlow : C.downGlow;
    var pts = eq.map(function (d) { return { x: X(d.time), y: Y(d.netWorth) }; });
    var head = pts[pts.length - 1], by = Y(base);

    // Grid + Y labels
    ctx.font = '11px ' + MONO; ctx.textBaseline = 'middle';
    for (var i = 0; i <= 4; i++) {
      var v = r.lo + (r.hi - r.lo) * i / 4, y = Math.round(Y(v)) + 0.5;
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pl, y); ctx.lineTo(W - pr, y); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.textAlign = 'left'; ctx.fillText(fmtRupee(v, 0), W - pr + 8, y);
    }
    ctx.textBaseline = 'top';
    for (var k = 0; k <= 4; k++) {
      var tm = t0 + (t1 - t0) * k / 4;
      ctx.fillStyle = C.muted; ctx.textAlign = k === 0 ? 'left' : k === 4 ? 'right' : 'center';
      ctx.fillText(fmtTime(tm), X(tm), pt + ih + 8);
    }

    // Profit zone (green) above baseline, drawdown zone (red) below baseline
    function area(clipY0, clipY1, color) {
      ctx.save(); ctx.beginPath(); ctx.rect(pl, clipY0, iw + 1, clipY1 - clipY0); ctx.clip();
      ctx.beginPath(); splinePath(ctx, pts); ctx.lineTo(head.x, by); ctx.lineTo(pts[0].x, by); ctx.closePath();
      ctx.fillStyle = color; ctx.fill(); ctx.restore();
    }
    area(pt, by, 'rgba(33,134,83,0.16)');
    area(by, pt + ih, 'rgba(198,75,75,0.16)');

    // Starting-cash baseline
    ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 1; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(pl, Math.round(by) + 0.5); ctx.lineTo(W - pr, Math.round(by) + 0.5); ctx.stroke(); ctx.restore();
    badge(ctx, 'START ' + fmtRupee(base, 0), W - pr + 4, by, 'left', C.cream, C.gold, 10);

    // Equity line
    ctx.save(); ctx.beginPath(); splinePath(ctx, pts);
    ctx.shadowColor = lineCol; ctx.shadowBlur = 8; ctx.strokeStyle = lineCol; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
    badge(ctx, fmtRupee(now, 0), W - pr + 4, Y(now), 'left', profit ? C.up : C.down, '#fff', 11);
    pulseHead(ctx, head.x, head.y, lineCol, t, 4);

    // Headline: status pill + P&L
    badge(ctx, profit ? 'IN PROFIT' : 'DRAWDOWN', pl + 4, 16, 'left', profit ? C.up : C.down, '#fff', 11);
    ctx.font = 'bold 14px ' + MONO; ctx.fillStyle = profit ? C.up : C.down; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(fmtSigned(pnl, 0) + '  (' + (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%)', pl + 104, 16);

    // Hover
    if (st.ha > 0) {
      var j = nearest(pts, Math.min(Math.max(st.lastMx, pl), W - pr)), p = pts[j], d = eq[j], dv = d.netWorth - base;
      ctx.save(); ctx.globalAlpha = st.ha;
      ctx.strokeStyle = C.text; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(Math.round(p.x) + 0.5, pt); ctx.lineTo(Math.round(p.x) + 0.5, pt + ih); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.white; ctx.strokeStyle = dv >= 0 ? C.up : C.down; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, 6.2832); ctx.fill(); ctx.stroke();
      tooltip(ctx, p.x, p.y, [
        { t: fmtTime(d.time) + '  ' + fmtRupee(d.netWorth, 0), c: C.text },
        { t: fmtSigned(dv, 0) + ' vs start', c: dv >= 0 ? C.up : C.down }
      ], W - pr, H);
      ctx.restore();
    }
  }

  /* --------------------------------- Exports --------------------------------- */
  var api = {
    drawSmoothMiniSparkline: drawSmoothMiniSparkline,
    drawInteractiveMainChart: drawInteractiveMainChart,
    drawPortfolioEquityCurve: drawPortfolioEquityCurve,
    destroy: function (canvasId) { var c = getCanvas(canvasId); if (c) unregister(c); },
    formatRupee: fmtRupee, formatTime: fmtTime, colors: C
  };
  global.TFCharts = api;
  global.drawSmoothMiniSparkline = drawSmoothMiniSparkline;
  global.drawInteractiveMainChart = drawInteractiveMainChart;
  global.drawPortfolioEquityCurve = drawPortfolioEquityCurve;
})(typeof window !== 'undefined' ? window : this);

// ==========================================================================
// THE TRADING FLOOR CHAMPIONSHIP — CLIENT ENGINE & INTERFACE CONTROLLER
// Offline-First Institutional Trading Terminal
// ==========================================================================

let ws = null;
let sessionToken = sessionStorage.getItem('ttf_session_token') || null;
let currentRole = null;
let isLoggedIn = false;
let latestState = null;
if (typeof window !== 'undefined') {
  window.clearSensitiveAppState = function () {
    latestState = null;
    if (Array.isArray(teamEquityHistory)) teamEquityHistory.length = 0;
  };
}
let flashTimerHandle = null;
let currentSelectedTickerForChart = null;

// Trader View Filtering & Tab State
let activeTraderTab = 'market';
let activeHostTab = 'stocks';
let traderSearchTerm = '';
let traderSectorFilterVal = 'ALL';
let traderSortFilterVal = 'default';
let traderHoldingsOnlyVal = false;
let dayCompletedDismissed = false;

// Modal Trade State
let currentTradeModalTicker = null;
let currentTradeModalSide = 'BUY';
let teamEquityHistory = [];

// ==========================================================================
// EVENT ISOLATION & STALE-STATE SHIELD (PART 1 & PART 13)
// ==========================================================================
let currentEventId = null;
let currentEventStateVersion = 0;

function getMovementIntensity(pctChange) {
  const num = Number(pctChange);
  if (isNaN(num)) {
    return {
      textClass: 'pct-neutral',
      bgClass: 'bg-neutral',
      badgeStyle: 'background: #F1F5F9; color: #475569; border: 1px solid #CBD5E1;',
      isUp: false,
      isDown: false,
      isNeutral: true,
      color: '#475569'
    };
  }

  const abs = Math.abs(num);
  const isUp = num > 0.0001;
  const isDown = num < -0.0001;
  const isNeutral = !isUp && !isDown;

  if (isNeutral) {
    return {
      textClass: 'pct-neutral',
      bgClass: 'bg-neutral',
      badgeStyle: 'background: #F1F5F9; color: #475569; border: 1px solid #CBD5E1;',
      isUp: false,
      isDown: false,
      isNeutral: true,
      color: '#475569'
    };
  }

  let level = 'sm';
  if (abs >= 5.0) level = 'xl';
  else if (abs >= 2.5) level = 'lg';
  else if (abs >= 1.0) level = 'md';
  else level = 'sm';

  if (isUp) {
    return {
      textClass: `pct-pos-${level}`,
      bgClass: `bg-pos-${level}`,
      badgeStyle: level === 'xl' ? 'background: #15803D; color: #FFFFFF; font-weight: 900;'
        : level === 'lg' ? 'background: #16A34A; color: #FFFFFF; font-weight: 800;'
          : level === 'md' ? 'background: #DCFCE7; color: #166534; font-weight: 800; border: 1px solid #86EFAC;'
            : 'background: #F0FDF4; color: #15803D; font-weight: 700; border: 1px solid #BBF7D0;',
      isUp: true,
      isDown: false,
      isNeutral: false,
      color: level === 'xl' ? '#14532D' : level === 'lg' ? '#15803D' : level === 'md' ? '#16A34A' : '#22C55E'
    };
  } else {
    return {
      textClass: `pct-neg-${level}`,
      bgClass: `bg-neg-${level}`,
      badgeStyle: level === 'xl' ? 'background: #B91C1C; color: #FFFFFF; font-weight: 900;'
        : level === 'lg' ? 'background: #DC2626; color: #FFFFFF; font-weight: 800;'
          : level === 'md' ? 'background: #FEE2E2; color: #991B1B; font-weight: 800; border: 1px solid #FCA5A5;'
            : 'background: #FEF2F2; color: #B91C1C; font-weight: 700; border: 1px solid #FECACA;',
      isUp: false,
      isDown: true,
      isNeutral: false,
      color: level === 'xl' ? '#7F1D1D' : level === 'lg' ? '#B91C1C' : level === 'md' ? '#DC2626' : '#EF4444'
    };
  }
}

function toggleProjectorExitDropdown() {
  const dropdown = document.getElementById('projExitConfirmDropdown');
  if (dropdown) dropdown.classList.toggle('hidden');
}

function cleanupProjectorPaginationTimers() {
  if (typeof projectorBoardAutoFlipInterval !== 'undefined' && projectorBoardAutoFlipInterval) {
    clearInterval(projectorBoardAutoFlipInterval);
    projectorBoardAutoFlipInterval = null;
  }
  if (typeof _resumeAutoRotateTimeout !== 'undefined' && _resumeAutoRotateTimeout) {
    clearTimeout(_resumeAutoRotateTimeout);
    _resumeAutoRotateTimeout = null;
  }
}

function getWinnerStageAdvanceLabel(curScene) {
  const norm = (curScene || 'INTRO').replace(/^SCENE_/, '').toUpperCase();
  switch (norm) {
    case 'INTRO':
      return { text: 'Advance to Bronze #3 ➔', nextScene: 'BRONZE', isComplete: false };
    case 'BRONZE':
      return { text: 'Advance to Silver #2 ➔', nextScene: 'SILVER', isComplete: false };
    case 'SILVER':
      return { text: 'Advance to Champion (Gold #1) ➔', nextScene: 'CHAMPION', isComplete: false };
    case 'CHAMPION':
      return { text: 'Advance to Complete Podium ➔', nextScene: 'PODIUM', isComplete: false };
    case 'PODIUM':
      return { text: 'Advance to Final Standings Table ➔', nextScene: 'LEADERBOARD', isComplete: false };
    case 'LEADERBOARD':
    default:
      return { text: '✓ Ceremony Complete (Final Screen Stable)', nextScene: null, isComplete: true };
  }
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ==========================================
// UNIVERSAL MODAL BACKGROUND SCROLL-LOCK ENGINE
// ==========================================
function syncBodyModalScrollLock() {
  if (typeof document === 'undefined' || !document.body) return;
  const modals = document.querySelectorAll(
    '.modal-overlay, .trade-modal-overlay, [id$="Modal"], [id^="modal"], .dialog-overlay'
  );
  let isOpen = false;
  for (let i = 0; i < modals.length; i++) {
    const el = modals[i];
    if (
      !el.classList.contains('hidden') &&
      el.style.display !== 'none' &&
      !el.classList.contains('soft-pause-card') &&
      !el.classList.contains('blackout-card') &&
      !el.classList.contains('day-transition-card') &&
      (el.offsetWidth > 0 || el.offsetHeight > 0 || (el.getClientRects && el.getClientRects().length > 0))
    ) {
      isOpen = true;
      break;
    }
  }
  if (isOpen) {
    if (!document.body.classList.contains('modal-open')) {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      document.body.dataset.modalSavedScrollY = String(scrollY);
      document.body.style.top = `-${scrollY}px`;
      document.body.classList.add('modal-open');
      if (document.documentElement) document.documentElement.classList.add('modal-open');
    }
  } else {
    if (document.body.classList.contains('modal-open')) {
      const savedY = parseInt(document.body.dataset.modalSavedScrollY || '0', 10);
      document.body.classList.remove('modal-open');
      if (document.documentElement) document.documentElement.classList.remove('modal-open');
      document.body.style.top = '';
      delete document.body.dataset.modalSavedScrollY;
      window.scrollTo(0, savedY);
    }
  }
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('wheel', (e) => {
    if (typeof document !== 'undefined' && document.body && document.body.classList.contains('modal-open')) {
      const openModal = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('.modal-overlay:not(.hidden), .trade-modal-overlay:not(.hidden), [id$="Modal"]:not(.hidden), [id^="modal"]:not(.hidden)')
        : null;
      if (!openModal) {
        e.preventDefault();
        return;
      }
      const scrollable = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('.modal-content, .modal-card, .trade-modal-cockpit, .trade-modal-card, [data-scrollable="true"]')
        : null;
      if (!scrollable || scrollable.scrollHeight <= scrollable.clientHeight) {
        e.preventDefault();
        return;
      }
      const atTop = scrollable.scrollTop <= 0 && e.deltaY < 0;
      const atBottom = (scrollable.scrollHeight - scrollable.scrollTop <= scrollable.clientHeight + 1) && e.deltaY > 0;
      if (atTop || atBottom) {
        e.preventDefault();
      }
    }
  }, { passive: false });

  window.addEventListener('touchmove', (e) => {
    if (typeof document !== 'undefined' && document.body && document.body.classList.contains('modal-open')) {
      const openModal = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('.modal-overlay:not(.hidden), .trade-modal-overlay:not(.hidden), [id$="Modal"]:not(.hidden), [id^="modal"]:not(.hidden)')
        : null;
      if (!openModal) {
        e.preventDefault();
        return;
      }
      const scrollable = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('.modal-content, .modal-card, .trade-modal-cockpit, .trade-modal-card, [data-scrollable="true"]')
        : null;
      if (!scrollable || scrollable.scrollHeight <= scrollable.clientHeight) {
        e.preventDefault();
      }
    }
  }, { passive: false });

  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    const modalObserver = new MutationObserver((mutations) => {
      let shouldCheck = false;
      for (const m of mutations) {
        if (m.type === 'attributes' && (m.attributeName === 'class' || m.attributeName === 'style')) {
          const id = m.target.id || '';
          const cls = m.target.className || '';
          if (id.toLowerCase().includes('modal') || (typeof cls === 'string' && cls.includes('modal'))) {
            shouldCheck = true;
            break;
          }
        }
      }
      if (shouldCheck) syncBodyModalScrollLock();
    });
    if (document.body) {
      modalObserver.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] });
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        if (document.body) modalObserver.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] });
      });
    }
  }
}

// ==========================================
// 1. INSTITUTIONAL AUDIO SYNTHESIZER (OFFLINE-READY)
// ==========================================
// Self-contained Web Audio API synthesizer — works offline without any external MP3s!
let sharedAudioCtx = null;
function getSharedAudioContext() {
  try {
    if (!sharedAudioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        sharedAudioCtx = new AudioContextClass();
      }
    }
    if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => { });
    }
  } catch (e) { }
  return sharedAudioCtx;
}

// User-gesture listener to immediately unlock Web Audio on first interaction
['pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener(evt, () => {
      getSharedAudioContext();
    }, { once: false, passive: true });
  }
});

function playBroadcastNewsStinger(ctx, category = 'SECTOR', volumeScale = 1.0) {
  try {
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(Math.min(1, Math.max(0.05, volumeScale)), now);
    master.connect(ctx.destination);

    // LAYER 1: Studio Sub-Bass Impact Drop (74Hz -> 28Hz)
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(74, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.65);
    subGain.gain.setValueAtTime(0.45, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    sub.connect(subGain);
    subGain.connect(master);
    sub.start(now);
    sub.stop(now + 0.9);

    // LAYER 2: Authentic Newsroom Teleprinter Burst (10 micro-clicks over 0.55s)
    const bufferSize = Math.floor(ctx.sampleRate * 0.018);
    const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    for (let i = 0; i < 10; i++) {
      const t = now + 0.04 + i * 0.052;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2600 + (i % 2) * 500, t);
      bp.Q.setValueAtTime(4.0, t);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.18, t);
      src.connect(bp);
      bp.connect(nGain);
      nGain.connect(master);
      src.start(t);
    }

    // LAYER 3: 3-Note Broadcast Studio Motif (Category-Aware)
    const motifs = {
      MACRO: [466.16, 698.46, 932.33],
      SECTOR: [523.25, 659.25, 783.99],
      RUMOR: [440.00, 622.25, 587.33],
      FACT_CHECK: [587.33, 880.00, 1174.66],
      REAL_WORLD: [493.88, 739.99, 987.77]
    };
    const key = (category || 'SECTOR').toUpperCase();
    const notes = motifs[key] || motifs.SECTOR;
    notes.forEach((freq, idx) => {
      const t = now + 0.22 + idx * 0.14;
      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      harm.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      harm.frequency.setValueAtTime(freq * 2, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(idx === 2 ? 0.28 : 0.20, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + (idx === 2 ? 1.15 : 0.38));
      osc.connect(g);
      harm.connect(g);
      g.connect(master);
      osc.start(t);
      harm.start(t);
      osc.stop(t + 1.2);
      harm.stop(t + 1.2);
    });
  } catch (e) { }
}

function playStudioWoodblockTick(secondLeft) {
  try {
    if (latestState && latestState.gameState && latestState.gameState.audioSettings && latestState.gameState.audioSettings.muted) return;
    const ctx = getSharedAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = secondLeft <= 1 ? 1046.5 : 880;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.06);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch (e) { }
}

function playImpactLockInGong() {
  try {
    if (latestState && latestState.gameState && latestState.gameState.audioSettings && latestState.gameState.audioSettings.muted) return;
    const ctx = getSharedAudioContext();
    const now = ctx.currentTime;
    [196.00, 392.00, 783.99].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(idx === 0 ? 0.25 : 0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.35);
    });
  } catch (e) { }
}

function playInstitutionalSound(cueName) {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (cueName === 'modal_open') {
      // Soft crystalline glassmorphic dual chime
      [1046.50, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        gain.gain.setValueAtTime(0.12, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.22);
      });
    } else if (cueName === 'modal_close') {
      // Subtle warm acoustic tap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(360, now);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (cueName === 'btn_step') {
      playNote(980, now, 0.025, 'triangle', 0.14);
    } else if (cueName === 'btn_primary_action') {
      playNote(523.25, now, 0.06, 'triangle', 0.18);
      playNote(659.25, now + 0.04, 0.08, 'triangle', 0.18);
    } else if (cueName === 'btn_danger_action') {
      playNote(246.94, now, 0.09, 'sawtooth', 0.14);
      playNote(196.00, now + 0.06, 0.12, 'sawtooth', 0.14);
    } else if (cueName === 'btn_done') {
      playNote(587.33, now, 0.06, 'sine', 0.16);
      playNote(880.00, now + 0.05, 0.10, 'sine', 0.18);
    } else if (cueName === 'ui_click' || cueName === 'lot_click' || cueName === 'button_click') {
      // Snappy physical mechanical micro-tick for buttons and lots
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.014);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.02);
    } else if (cueName === 'tab_switch') {
      // Soft haptic UI tab tick
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.025);
    } else if (cueName === 'order_fill_buy') {
      // Bullish upward triple cash register chime
      [880.00, 1174.66, 1760.00].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.22, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.35);
      });
    } else if (cueName === 'order_fill_sell') {
      // Descending golden payout chime
      [1567.98, 1174.66, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.22, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.4);
      });
    } else if (cueName === 'setup_locked') {
      // Majestic 3-tone brass lock chord
      [261.63, 392.00, 523.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx < 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        gain.gain.setValueAtTime(0.28, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 1.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 1.65);
      });
    } else if (cueName === 'circuit_recovery' || cueName === 'circuit_release') {
      // Bright ascending glissando harp cascade (stock circuit limit unhalted)
      [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        gain.gain.setValueAtTime(0.2, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.45);
      });
    } else if (cueName === 'bell_open' || cueName === 'bell_close') {
      // Authentic metallic brass trading floor bell (inharmonic partials + shimmer)
      const baseFreq = cueName === 'bell_open' ? 880 : 659.25;
      const partials = [
        { ratio: 1.0, amp: 0.28, dur: 1.9 },
        { ratio: 2.0, amp: 0.16, dur: 1.5 },
        { ratio: 2.76, amp: 0.11, dur: 1.1 },
        { ratio: 4.07, amp: 0.06, dur: 0.75 },
        { ratio: 5.43, amp: 0.03, dur: 0.5 }
      ];
      partials.forEach((p) => {
        [0, 0.22].forEach((strikeOffset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq * p.ratio, now + strikeOffset);
          gain.gain.setValueAtTime(0.001, now + strikeOffset);
          gain.gain.linearRampToValueAtTime(p.amp, now + strikeOffset + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + strikeOffset + p.dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + strikeOffset);
          osc.stop(now + strikeOffset + p.dur + 0.05);
        });
      });
    } else if (cueName === 'news_open') {
      // Crisp broadsheet paper-turn + soft editorial chime
      [783.99, 1046.50].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        gain.gain.setValueAtTime(0.08, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.24);
      });
    } else if (cueName === 'filter_tick') {
      // Crisp subtle filter chip click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1120, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.018);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.022);
    } else if (cueName === 'news_siren' || cueName === 'heavy_news_boom') {
      // 1. Deep cinematic sub-bass boom
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(90, now);
      subOsc.frequency.exponentialRampToValueAtTime(32, now + 0.9);
      subGain.gain.setValueAtTime(0.4, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
      subOsc.connect(subGain);
      subGain.connect(ctx.destination);
      subOsc.start(now);
      subOsc.stop(now + 1.1);

      // 2. High-tension triple sonar alert
      for (let i = 0; i < 3; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, now + 0.15 + i * 0.32);
        osc.frequency.linearRampToValueAtTime(980, now + 0.15 + i * 0.32 + 0.28);
        gain.gain.setValueAtTime(0.22, now + 0.15 + i * 0.32);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15 + i * 0.32 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + 0.15 + i * 0.32);
        osc.stop(now + 0.15 + i * 0.32 + 0.3);
      }
      playBroadcastNewsStinger(ctx, window.__activeNewsCategory || 'SECTOR', 0.9);
    } else if (cueName === 'circuit_alarm' || cueName === 'emergency_klaxon') {
      // Oscillating urgent 6-burst two-tone klaxon
      for (let i = 0; i < 6; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        const f = i % 2 === 0 ? 820 : 600;
        osc.frequency.setValueAtTime(f, now + i * 0.18);
        gain.gain.setValueAtTime(0.25, now + i * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.18 + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.18);
        osc.stop(now + i * 0.18 + 0.16);
      }
    } else if (cueName === 'order_fill') {
      // Crisp mechanical double-register cash execution click
      [1480, 1960].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.2, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    } else if (cueName === 'countdown_tick') {
      // High-pressure woodblock tick
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920, now);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (cueName === 'championship_fanfare') {
      const notes = [392.00, 523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.18);
        gain.gain.setValueAtTime(0.3, now + idx * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.18 + 1.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.18);
        osc.stop(now + idx * 0.18 + 1.8);
      });
    } else if (cueName === 'order_rejected') {
      // Urgent, low-frequency double descending warning buzz
      [260, 195].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.2, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.16);
      });
    } else if (cueName === 'portfolio_liquidated') {
      // Rapid bright cascade chime for full liquidation to cash
      [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.22, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.5);
      });
    } else if (cueName === 'dramatic_tension_riser') {
      // Intense accelerating sub-bass heartbeat riser with detuned sweeping filters
      const heartbeats = [0, 0.45, 0.85, 1.20, 1.50, 1.75, 1.95, 2.12];
      heartbeats.forEach((tOffset, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(75, now + tOffset);
        osc.frequency.exponentialRampToValueAtTime(36, now + tOffset + 0.15);
        gain.gain.setValueAtTime(0.35 + (i * 0.04), now + tOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + tOffset + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + tOffset);
        osc.stop(now + tOffset + 0.2);
      });

      // Filtered rising tension noise/saw sweep
      const sweepOsc = ctx.createOscillator();
      const sweepFilter = ctx.createBiquadFilter();
      const sweepGain = ctx.createGain();
      sweepOsc.type = 'sawtooth';
      sweepOsc.frequency.setValueAtTime(90, now);
      sweepOsc.frequency.exponentialRampToValueAtTime(420, now + 2.2);

      sweepFilter.type = 'lowpass';
      sweepFilter.frequency.setValueAtTime(180, now);
      sweepFilter.frequency.exponentialRampToValueAtTime(1400, now + 2.2);
      sweepFilter.Q.setValueAtTime(6.0, now);

      sweepGain.gain.setValueAtTime(0.05, now);
      sweepGain.gain.linearRampToValueAtTime(0.32, now + 2.1);
      sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

      sweepOsc.connect(sweepFilter);
      sweepFilter.connect(sweepGain);
      sweepGain.connect(ctx.destination);
      sweepOsc.start(now);
      sweepOsc.stop(now + 2.35);
    } else if (cueName === 'winner_drumroll_boom') {
      // Rapid snare drumroll strikes (20 rapid micro-bursts accelerating)
      for (let i = 0; i < 22; i++) {
        const strikeTime = now + (i * 0.045);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'triangle' : 'square';
        osc.frequency.setValueAtTime(220 + (i * 8), strikeTime);
        gain.gain.setValueAtTime(0.12 + (i * 0.012), strikeTime);
        gain.gain.exponentialRampToValueAtTime(0.001, strikeTime + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(strikeTime);
        osc.stop(strikeTime + 0.045);
      }

      // Massive Seismic Sub-Bass Boom Impact at the end of the roll
      const boomTime = now + 1.0;
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(85, boomTime);
      subOsc.frequency.exponentialRampToValueAtTime(32, boomTime + 1.6);
      subGain.gain.setValueAtTime(0.55, boomTime);
      subGain.gain.exponentialRampToValueAtTime(0.001, boomTime + 1.8);
      subOsc.connect(subGain);
      subGain.connect(ctx.destination);
      subOsc.start(boomTime);
      subOsc.stop(boomTime + 1.85);
    } else if (cueName === 'presentation_bronze') {
    playNote(392.00, now, 0.25, 'triangle', 0.28);
    playNote(493.88, now + 0.14, 0.35, 'triangle', 0.30);
    playNote(587.33, now + 0.28, 0.55, 'triangle', 0.32);
  } else if (cueName === 'presentation_silver') {
    playNote(440.00, now, 0.25, 'triangle', 0.30);
    playNote(554.37, now + 0.14, 0.35, 'triangle', 0.32);
    playNote(659.25, now + 0.28, 0.60, 'triangle', 0.35);
  } else if (cueName === 'champion_fanfare_epic' || cueName === 'winner_trumpet') {
      // Grand D-Major multi-octave victory fanfare (D4, F#4, A4, D5, F#5, A5, D6)
      const brassNotes = [
        { freq: 293.66, time: 0.0, dur: 0.35, vol: 0.35 }, // D4
        { freq: 369.99, time: 0.22, dur: 0.35, vol: 0.35 }, // F#4
        { freq: 440.00, time: 0.44, dur: 0.45, vol: 0.38 }, // A4
        { freq: 587.33, time: 0.70, dur: 0.55, vol: 0.42 }, // D5
        { freq: 739.99, time: 1.10, dur: 0.45, vol: 0.45 }, // F#5
        { freq: 880.00, time: 1.40, dur: 0.50, vol: 0.48 }, // A5
        { freq: 1174.66, time: 1.80, dur: 2.2, vol: 0.55 }  // D6 Grand Finale
      ];
      brassNotes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.freq, now + n.time);
        gain.gain.setValueAtTime(n.vol, now + n.time);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.time + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.time);
        osc.stop(now + n.time + n.dur);
      });
    } else if (cueName === 'reaction_start_chime') {
      // Bright crystalline 4-tone ascending alert chime when price reaction begins
      [783.99, 987.77, 1174.66, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.24, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.65);
      });
    } else if (cueName === 'competition_ready') {
      // Ascending C-Major chord fanfare
      [261.63, 329.63, 392.00, 523.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.28, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 1.2);
      });
    } else if (cueName === 'login_success') {
      [659.25, 987.77].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.2, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.35);
      });
    } else if (cueName === 'login_error') {
      [207.65, 155.56].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.18, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.22);
      });
    }
  } catch (e) {
    console.warn('[AUDIO NOTE]', e);
  }
}

// ==========================================
// 2. WEBSOCKET ROUTING & SPA SESSION MANAGER
// ==========================================
function getAutoCredentials(paramVal, allParams) {
  if (allParams) {
    const customUser = allParams.get('username') || allParams.get('user') || allParams.get('u');
    const customPass = allParams.get('password') || allParams.get('pass') || allParams.get('p');
    if (customUser && customPass) {
      return { u: customUser.trim(), p: customPass.trim() };
    }
  }

  if (!paramVal) return null;
  const lower = paramVal.toLowerCase().trim();
  if (lower === 'host') {
    const pass = (allParams && (allParams.get('password') || allParams.get('pass') || allParams.get('p'))) || 'host';
    return { u: 'host', p: pass };
  }
  if (lower === 'projector') {
    const pass = (allParams && (allParams.get('password') || allParams.get('pass') || allParams.get('p'))) || 'screen';
    return { u: 'projector', p: pass };
  }
  if (lower === 'sound') {
    const pass = (allParams && (allParams.get('password') || allParams.get('pass') || allParams.get('p'))) || 'sound';
    return { u: 'sound', p: pass };
  }
  if (lower === 'winner') {
    const pass = (allParams && (allParams.get('password') || allParams.get('pass') || allParams.get('p'))) || 'winner';
    return { u: 'winner', p: pass };
  }
  const teamMatch = lower.match(/^team(\d+)$/);
  if (teamMatch) {
    const num = teamMatch[1];
    const pass = (allParams && (allParams.get('password') || allParams.get('pass') || allParams.get('p'))) || `trade${num}00`;
    return { u: `team${num}`, p: pass };
  }
  return null;
}

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      if (ws && ws.readyState === WebSocket.OPEN && typeof sessionToken === 'string' && sessionToken) {
        ws.send(JSON.stringify({ action: 'GET_STATE', session_token: sessionToken }));
      }
    }
  });
}

// ============================================================================
// DYNAMIC ACADEMIC PROGRESSION & INDEPENDENT DEVELOPER PROFILE ENGINE
// Architect & Developer: Ved Maheshbhai Mangukiya (Surat, Gujarat, India)
// ============================================================================

const ACADEMIC_PROGRESSION_DATA = {
  degree: "Bachelor of Business Administration (BBA Hons.)",
  institution: "Shri Swami Atmanand Saraswati Institute of Technology (SSASIT), Surat",
  university: "Gujarat Technological University (GTU), Ahmedabad",
  curriculumFramework: "National Education Policy (NEP) 2020 / GTU Academic Regulations (4-Year Honours)",
  totalSemesters: 8,
  enrollmentDate: "2026-07-01",
  stages: [
    {
      semNumber: 1,
      yearName: "First Year",
      semTitle: "Semester 1",
      code: "FY-BBA-S1",
      period: "Jul 2026 – Dec 2026",
      startDate: "2026-07-01",
      endDate: "2026-12-31",
      examStartDate: "2027-01-01",
      examEndDate: "2027-01-16",
      isConfirmed: true,
      examNotice: "Official GTU Semester 1 Final Examinations commence 1 January 2027",
      focus: "Managerial Foundations, Financial Accounting & Quantitative Reasoning",
      subjects: [
        { code: "S1-PPM", name: "Principles and Practices of Management" },
        { code: "S1-FA", name: "Financial Accounting" },
        { code: "S1-BSL", name: "Business Statistics and Logic" },
        { code: "S1-GCE", name: "General Communicative English" },
        { code: "S1-IKS", name: "Indian Knowledge Systems" },
        { code: "S1-FES", name: "Fundamentals of ESG / Environmental Studies" }
      ],
      description: "Rigorous academic grounding across core management paradigms, double-entry financial accounting, probability/descriptive statistics, communicative precision, and sustainability governance."
    },
    {
      semNumber: 2,
      yearName: "First Year",
      semTitle: "Semester 2",
      code: "FY-BBA-S2",
      period: "Jan 2027 – Jun 2027",
      startDate: "2027-01-17",
      endDate: "2027-06-30",
      examStartDate: "2027-06-01",
      examEndDate: "2027-06-25",
      isConfirmed: false,
      examNotice: "Projected GTU Semester 2 Examination Window: June 2027",
      focus: "Cost Accounting, Organizational Behavior & Macroeconomics",
      subjects: [
        { code: "S2-CA", name: "Cost & Management Accounting" },
        { code: "S2-OB", name: "Organizational Behavior & Group Dynamics" },
        { code: "S2-ME", name: "Macroeconomics for Business Decisions" },
        { code: "S2-BC", name: "Advanced Corporate Communications" },
        { code: "S2-BE", name: "Business Ethics & Governance" }
      ],
      description: "Analytical focus on cost accounting structures, variance analysis, aggregate macroeconomic equilibrium, and organizational psychology."
    },
    {
      semNumber: 3,
      yearName: "Second Year",
      semTitle: "Semester 3",
      code: "SY-BBA-S3",
      period: "Jul 2027 – Dec 2027",
      startDate: "2027-07-01",
      endDate: "2027-12-31",
      examStartDate: "2027-12-01",
      examEndDate: "2027-12-24",
      isConfirmed: false,
      examNotice: "Projected GTU Semester 3 Examination Window: December 2027",
      focus: "Corporate Finance, Marketing Strategy & Operations Research",
      subjects: [
        { code: "S3-FM", name: "Financial Management & Capital Budgeting" },
        { code: "S3-MM", name: "Marketing Management & Market Positioning" },
        { code: "S3-OR", name: "Operations Research & Quantitative Modeling" },
        { code: "S3-BL", name: "Business & Mercantile Law" },
        { code: "S3-MIS", name: "Management Information Systems" }
      ],
      description: "Advanced capital structure theory, time value of money, linear programming, contract law, and enterprise database systems."
    },
    {
      semNumber: 4,
      yearName: "Second Year",
      semTitle: "Semester 4",
      code: "SY-BBA-S4",
      period: "Jan 2028 – Jun 2028",
      startDate: "2028-01-01",
      endDate: "2028-06-30",
      examStartDate: "2028-06-01",
      examEndDate: "2028-06-25",
      isConfirmed: false,
      examNotice: "Projected GTU Semester 4 Examination Window: June 2028",
      focus: "Business Analytics, Human Resource Strategy & Taxation",
      subjects: [
        { code: "S4-BA", name: "Business Analytics & Predictive Modeling" },
        { code: "S4-HRM", name: "Strategic Human Resource Management" },
        { code: "S4-TAX", name: "Corporate & Indirect Taxation (GST)" },
        { code: "S4-SFA", name: "Strategic Financial Statement Analysis" },
        { code: "S4-BRM", name: "Business Research Methodology" }
      ],
      description: "Data-driven statistical inference, financial statement forensic auditing, corporate tax optimization, and formal research designs."
    },
    {
      semNumber: 5,
      yearName: "Third Year",
      semTitle: "Semester 5",
      code: "TY-BBA-S5",
      period: "Jul 2028 – Dec 2028",
      startDate: "2028-07-01",
      endDate: "2028-12-31",
      examStartDate: "2028-12-01",
      examEndDate: "2028-12-24",
      isConfirmed: false,
      examNotice: "Projected GTU Semester 5 Examination Window: December 2028",
      focus: "Capital Markets, Securities Regulation & Strategic Policy",
      subjects: [
        { code: "S5-SFM", name: "Strategic Management & Corporate Policy" },
        { code: "S5-SCM", name: "Securities & Capital Market Operations" },
        { code: "S5-IB", name: "International Business & Trade Finance" },
        { code: "S5-BI", name: "Banking Operations & Financial Services" }
      ],
      description: "Equity and fixed income market mechanics, SEBI regulatory compliance, foreign exchange hedging, and commercial banking operations."
    },
    {
      semNumber: 6,
      yearName: "Third Year",
      semTitle: "Semester 6",
      code: "TY-BBA-S6",
      period: "Jan 2029 – Jun 2029",
      startDate: "2029-01-01",
      endDate: "2029-06-30",
      examStartDate: "2029-05-20",
      examEndDate: "2029-06-20",
      isConfirmed: false,
      examNotice: "Projected GTU Semester 6 Examination Window: May/June 2029",
      focus: "Portfolio Management, Venture Creation & Capstone",
      subjects: [
        { code: "S6-SAPM", name: "Security Analysis & Portfolio Management" },
        { code: "S6-ENT", name: "Entrepreneurship & Venture Creation" },
        { code: "S6-CG", name: "Corporate Governance & Board Accountability" },
        { code: "S6-CAP", name: "Comprehensive Industry Capstone Project" }
      ],
      description: "Modern portfolio theory (Markowitz, CAPM), venture capital term sheets, fiduciary stewardship, and real-world industry capstone execution."
    },
    {
      semNumber: 7,
      yearName: "Fourth Year (Honours)",
      semTitle: "Semester 7",
      code: "4Y-BBA-S7",
      period: "Jul 2029 – Dec 2029",
      startDate: "2029-07-01",
      endDate: "2029-12-31",
      examStartDate: "2029-12-01",
      examEndDate: "2029-12-22",
      isConfirmed: false,
      examNotice: "Projected GTU Semester 7 Examination Window: December 2029",
      focus: "Quantitative Finance, Financial Engineering & Risk Modeling",
      subjects: [
        { code: "S7-QF", name: "Quantitative Finance & Algorithmic Trading" },
        { code: "S7-EM", name: "Empirical Econometrics & Time Series Analysis" },
        { code: "S7-FRM", name: "Financial Risk Modeling (Value at Risk & Stress Testing)" }
      ],
      description: "Honours-level research into financial market microstructure, algorithmic order routing, time-series forecasting, and extreme value theory."
    },
    {
      semNumber: 8,
      yearName: "Fourth Year (Honours)",
      semTitle: "Semester 8",
      code: "4Y-BBA-S8",
      period: "Jan 2030 – Jun 2030",
      startDate: "2030-01-01",
      endDate: "2030-06-30",
      examStartDate: "2030-05-15",
      examEndDate: "2030-06-20",
      isConfirmed: false,
      examNotice: "Projected GTU Honours Thesis Defense Window: May/June 2030",
      focus: "Honours Research Thesis & Institutional Residency",
      subjects: [
        { code: "S8-DIS", name: "Honours Research Dissertation & Viva Voce" },
        { code: "S8-IND", name: "Institutional Financial Industry Practicum" },
        { code: "S8-LD", name: "Executive Leadership & Boardroom Strategy" }
      ],
      description: "Formulation and public oral defense of original empirical finance research, executive-level financial leadership, and transition to postgraduate/alumnus standing."
    }
  ],
  graduationMilestone: {
    targetDate: "2030-06-30",
    conferralTitle: "BBA Graduate (Honours) • Class of 2030",
    conferralNotice: "Conferred by Gujarat Technological University (GTU), Ahmedabad"
  }
};

const TECH_RADAR_DATA = {
  matching_engine: {
    title: "Sub-Millisecond Liquidity Matching Engine",
    subtitle: "Authoritative Node.js Server Math & Dual-Buffer Execution",
    badge: "CORE ENGINE",
    description: "The engine runs deterministic financial accounting directly on Node.js without floating-point drift. It executes two-sided market orders, enforces 10 bps brokerage fees (fee = round(gross * 0.001 * 100) / 100), guards trader balances, and enforces directional circuit breakers (±20% thresholds) with counter-liquidity absorption.",
    specs: [
      { label: "Execution Latency", value: "< 0.8ms server-side" },
      { label: "Order Debounce Guard", value: "200ms per-session rate limit" },
      { label: "PRNG Generator", value: "Cryptographically-seeded private Mulberry32" },
      { label: "Tie-Breaker Tiers", value: "5-Tier ranking (Net Worth > Cash > P&L > Trades > Speed)" }
    ]
  },
  offline_lan: {
    title: "Zero-CDN Venue LAN & WebSocket Mesh",
    subtitle: "Pure Localhost / Local Area Network Resilience",
    badge: "NETWORK MESH",
    description: "Zero external <script>, <link>, Google Fonts, or CDN dependencies. The platform is architected to operate flawlessly on venue Wi-Fi routers or isolated LAN cables during intense multi-hundred participant campus events. State changes broadcast over binary-friendly JSON WebSockets with monotonic stateVersion packet filtering.",
    specs: [
      { label: "External Dependencies", value: "0 CDN calls • 100% Offline" },
      { label: "Security Shield", value: "Client-side RAM purge & DevTools lockdown" },
      { label: "Blackout Protocol", value: "Physical payload stripping for non-Host sockets" },
      { label: "State Synchronization", value: "Monotonic stateVersion clock filtering" }
    ]
  },
  tfcharts_dsp: {
    title: "TFCharts v2 Classical Candlestick Engine",
    subtitle: "Pure HTML5 Canvas Financial Visualization",
    badge: "CHARTING",
    description: "Engineered from scratch without Chart.js or external graphing libraries. Renders classical Moneysukh and Encyclopaedia Britannica candlestick charts with centered high/low wicks, solid rectangular up/down bodies, Doji horizontal crossbars, subtle gridlines, dynamic price axis scaling, and synchronized volume histogram sub-panes.",
    specs: [
      { label: "Rendering Architecture", value: "Pure HTML5 2D Canvas Context" },
      { label: "Candle Types", value: "Centering wicks, solid bodies, Doji bars" },
      { label: "Frame Rate", value: "Smooth 60 FPS requestAnimationFrame" },
      { label: "Sub-Panes", value: "Integrated trade volume bar indicators" }
    ]
  },
  audio_dsp: {
    title: "Web Audio API Harmonic DSP Sound Synthesis",
    subtitle: "Mathematical Frequency & Envelope Synthesis",
    badge: "AUDIO DSP",
    description: "Every trading acoustic cue—from opening and closing bells to circuit breaker sirens, 3-2-1 countdown pulses, and victory fanfares—is synthesized mathematically using browser oscillator nodes, biquad filters, and exponential gain ramps without requiring bulky MP3/WAV audio file downloads.",
    specs: [
      { label: "Audio Engine", value: "Web Audio API Oscillator & Gain Nodes" },
      { label: "Synthesized Cues", value: "Opening Bell, Siren, Ticks, Fanfare" },
      { label: "Asset Footprint", value: "0 KB external audio files" },
      { label: "Latency", value: "Near-zero hardware audio trigger" }
    ]
  }
};

let currentViewedSemester = 1;
let currentTechRadarCategory = 'matching_engine';
let devSuratClockInterval = null;
let devMonogramClickCount = 0;
let devMonogramLastClickTime = 0;
let devKeySequence = "";

function calculateAcademicProgression(currentDate) {
  const now = currentDate instanceof Date ? currentDate : new Date();
  const stages = ACADEMIC_PROGRESSION_DATA.stages;
  const sem1ExamDate = new Date("2027-01-01T00:00:00+05:30");
  const diffMs = sem1ExamDate.getTime() - now.getTime();
  const daysToSem1Exam = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  let activeStage = null;
  let isGraduated = false;

  for (let i = 0; i < stages.length; i++) {
    const s = stages[i];
    const start = new Date(s.startDate + "T00:00:00+05:30");
    const examEnd = new Date(s.examEndDate + "T23:59:59+05:30");
    if (now >= start && now <= examEnd) {
      activeStage = s;
      break;
    }
  }

  // If before first semester officially started
  if (!activeStage && now < new Date(stages[0].startDate + "T00:00:00+05:30")) {
    activeStage = stages[0];
  }

  // If past final semester
  const finalExamEnd = new Date(stages[stages.length - 1].examEndDate + "T23:59:59+05:30");
  if (!activeStage && now > finalExamEnd) {
    isGraduated = true;
  }

  let statusTitle = "";
  let progressionYear = "";
  let percentComplete = 0;
  let statusBadgeText = "";
  let statusBadgeClass = "badge-success";
  let examCountdownText = "";

  if (isGraduated) {
    statusTitle = "BBA Completed / Graduate • Class of 2030";
    progressionYear = "BBA Graduate (Honours)";
    percentComplete = 100;
    statusBadgeText = "DEGREE CONFERRED • GTU ALUMNUS";
    statusBadgeClass = "badge-champagne";
    examCountdownText = "Honours Degree Conferred • Gujarat Technological University";
  } else if (activeStage) {
    statusTitle = `BBA ${activeStage.yearName} • ${activeStage.semTitle}`;
    progressionYear = activeStage.yearName;
    percentComplete = Math.round((activeStage.semNumber / 8) * 100);

    if (activeStage.isConfirmed) {
      statusBadgeText = "CONFIRMED GTU SCHEDULE";
      statusBadgeClass = "badge-success";
    } else {
      statusBadgeText = "PROJECTED • GTU CALENDAR";
      statusBadgeClass = "badge-warning";
    }

    if (activeStage.semNumber === 1) {
      if (daysToSem1Exam > 0) {
        examCountdownText = `Sem 1 Final Exams: 1 Jan 2027 (${daysToSem1Exam} ${daysToSem1Exam === 1 ? 'day' : 'days'} remaining)`;
      } else if (daysToSem1Exam >= -16) {
        examCountdownText = "Semester 1 Final Examinations Currently In Progress";
      } else {
        examCountdownText = "Semester 1 Examinations Concluded";
      }
    } else {
      examCountdownText = activeStage.examNotice;
    }
  }

  const stageStates = stages.map(s => {
    const sStart = new Date(s.startDate + "T00:00:00+05:30");
    const sEnd = new Date(s.examEndDate + "T23:59:59+05:30");
    let state = 'future';
    if (isGraduated || now > sEnd) state = 'completed';
    else if (now >= sStart && now <= sEnd) state = 'current';
    return { ...s, state };
  });

  return {
    now,
    activeStage: activeStage || stages[0],
    isGraduated,
    statusTitle,
    progressionYear,
    percentComplete,
    daysToSem1Exam,
    statusBadgeText,
    statusBadgeClass,
    examCountdownText,
    stageStates
  };
}

function updateDeveloperSuratTime() {
  const chip = document.getElementById('devSuratClockChip');
  if (!chip) return;
  try {
    const now = new Date();
    const options = { timeZone: 'Asia/Kolkata', hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const timeStr = now.toLocaleTimeString('en-US', options);
    const hour24 = parseInt(now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit' }), 10);
    let greeting = 'Good Day';
    if (hour24 >= 5 && hour24 < 12) greeting = 'Good Morning';
    else if (hour24 >= 12 && hour24 < 17) greeting = 'Good Afternoon';
    else if (hour24 >= 17 && hour24 < 22) greeting = 'Good Evening';
    else greeting = 'Night Hours';

    chip.innerHTML = `Surat, India • <strong>${timeStr} IST</strong> (${greeting})`;
  } catch (e) {
    chip.innerText = "Surat, Gujarat, India • IST";
  }
}

function renderDeveloperInfoModal(selectedSemNumber) {
  const prog = calculateAcademicProgression();
  if (selectedSemNumber) {
    currentViewedSemester = selectedSemNumber;
  } else if (!currentViewedSemester || currentViewedSemester === 1) {
    currentViewedSemester = prog.activeStage.semNumber;
  }

  // Update Top Academic Card
  const titleEl = document.getElementById('devDynamicYearTitle');
  if (titleEl) titleEl.textContent = prog.statusTitle;

  const badgeEl = document.getElementById('devDynamicProgressionBadge');
  if (badgeEl) {
    badgeEl.textContent = prog.statusBadgeText;
    badgeEl.className = 'badge ' + prog.statusBadgeClass;
  }

  const examPillEl = document.getElementById('devExamCountdownPill');
  if (examPillEl) examPillEl.textContent = prog.examCountdownText;

  const barEl = document.getElementById('devDegreeProgressBar');
  if (barEl) barEl.style.width = `${prog.percentComplete}%`;

  const labelEl = document.getElementById('devDegreeProgressLabel');
  if (labelEl) {
    labelEl.textContent = prog.isGraduated
      ? '8 of 8 Semesters Completed (100% Honours Degree Conferred)'
      : `${prog.activeStage.semNumber} of 8 Semesters Completed • ${prog.percentComplete}% Degree Progress`;
  }

  // Render Timeline Nav Pills
  const navPillsEl = document.getElementById('devTimelineNavPills');
  if (navPillsEl) {
    let pillsHtml = '';
    prog.stageStates.forEach(s => {
      const isSelected = s.semNumber === currentViewedSemester;
      const isCurrentActive = s.state === 'current';
      let stateClass = 'pill-future';
      let icon = '';
      if (s.state === 'completed') {
        stateClass = 'pill-completed';
        icon = '✓ ';
      } else if (s.state === 'current') {
        stateClass = 'pill-current';
        icon = '● ';
      }
      const selectedClass = isSelected ? ' pill-selected' : '';
      pillsHtml += `
        <button type="button" 
          onclick="selectAcademicSemester(${s.semNumber})" 
          class="dev-sem-pill ${stateClass}${selectedClass}" 
          title="${s.semTitle} (${s.yearName})">
          <span class="pill-dot">${icon}</span>
          <span class="pill-title">Sem ${s.semNumber}</span>
          ${isCurrentActive ? '<span class="pill-active-tag">Active</span>' : ''}
        </button>
      `;
    });

    const gradSelected = currentViewedSemester === 9;
    const gradClass = prog.isGraduated ? 'pill-completed' : 'pill-future';
    pillsHtml += `
      <button type="button" 
        onclick="selectAcademicSemester(9)" 
        class="dev-sem-pill dev-grad-pill ${gradClass}${gradSelected ? ' pill-selected' : ''}" 
        title="BBA Honours Graduation">
        <span class="pill-dot">🎓</span>
        <span class="pill-title">Graduation</span>
      </button>
    `;
    navPillsEl.innerHTML = pillsHtml;
  }

  renderSemesterDetailBox(currentViewedSemester, prog);
  renderTechRadarCategory(currentTechRadarCategory);
}

function renderSemesterDetailBox(semNum, prog) {
  const boxEl = document.getElementById('devSemesterDetailBox');
  if (!boxEl) return;

  if (semNum === 9) {
    boxEl.innerHTML = `
      <div class="dev-detail-header" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 8px;">
        <div>
          <span class="badge badge-champagne" style="font-family: var(--font-mono); font-size: 11px; font-weight: 800; letter-spacing: 0.08em;">MILESTONE CONFERRAL</span>
          <h4 style="margin: 4px 0 2px; font-family: var(--font-serif); font-size: 18px; color: var(--text-forest); font-weight: 800;">
            ${ACADEMIC_PROGRESSION_DATA.graduationMilestone.conferralTitle}
          </h4>
          <div style="font-size: 13px; color: #1C1917; font-weight: 700; margin-top: 2px;">
            Target Completion: June 2030 • Conferred by Gujarat Technological University (GTU)
          </div>
        </div>
        <div class="badge" style="background: rgba(212, 175, 55, 0.2); color: #8C6D1F; font-size: 12px; font-weight: 800; border: 1.5px solid rgba(212, 175, 55, 0.4);">
          Class of 2030
        </div>
      </div>
      <p style="font-size: 13.5px; color: #1C1917; line-height: 1.55; font-weight: 600; margin: 8px 0 10px;">
        Completion of the 4-year undergraduate BBA Honours degree under NEP 2020 and GTU academic framework. Marks the official transition from undergraduate student to GTU Alumnus and professional financial software architect.
      </p>
      <div style="font-family: var(--font-mono); font-size: 12px; color: var(--text-forest); font-weight: 800; padding: 10px 14px; background: rgba(212, 175, 55, 0.12); border-radius: 6px; border: 1.5px solid rgba(212, 175, 55, 0.35);">
        🏛️ Degree Awarded: Bachelor of Business Administration (Honours) • SSASIT (GTU Code: 076)
      </div>
    `;
    return;
  }

  const stage = ACADEMIC_PROGRESSION_DATA.stages.find(s => s.semNumber === semNum) || ACADEMIC_PROGRESSION_DATA.stages[0];
  const isCurrent = prog && prog.activeStage && prog.activeStage.semNumber === stage.semNumber;
  const reliabilityBadge = stage.isConfirmed
    ? `<span class="badge" style="background: rgba(16, 185, 129, 0.16); color: #065F46; font-weight: 800; font-size: 11px; border: 1.5px solid rgba(16, 185, 129, 0.35);">CONFIRMED SCHEDULE</span>`
    : `<span class="badge" style="background: rgba(245, 158, 11, 0.16); color: #92400E; font-weight: 800; font-size: 11px; border: 1.5px solid rgba(245, 158, 11, 0.35);">PROJECTED • GTU CALENDAR</span>`;

  boxEl.innerHTML = `
    <div class="dev-detail-header" style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 8px;">
      <div>
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 3px;">
          <span style="font-family: var(--font-mono); font-size: 11.5px; font-weight: 800; text-transform: uppercase; color: var(--champagne-accent); letter-spacing: 0.08em;">
            ${stage.yearName} • ${stage.code}
          </span>
          ${isCurrent ? '<span class="badge badge-success" style="font-size: 10.5px; font-weight: 800; padding: 2px 8px; background: #065F46; color: #FFF;">ACTIVE SEMESTER NOW</span>' : ''}
        </div>
        <h4 style="margin: 0; font-family: var(--font-serif); font-size: 18px; color: var(--text-forest); font-weight: 800; line-height: 1.25;">
          ${stage.semTitle} • Term Period: ${stage.period}
        </h4>
        <div style="font-size: 13px; color: #1C1917; font-weight: 700; margin-top: 3px;">
          Core Focus: ${stage.focus}
        </div>
      </div>
      <div>
        ${reliabilityBadge}
      </div>
    </div>
    
    <div style="font-family: var(--font-mono); font-size: 12px; color: #1C1917; font-weight: 800; padding: 9px 12px; background: rgba(30, 41, 59, 0.06); border-radius: 5px; border-left: 4px solid var(--champagne-accent); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; margin-top: 8px;">
      <span style="display: inline-flex; align-items: center; gap: 6px;">📅 ${stage.examNotice}</span>
      <span style="font-size: 11px; color: #4B5563; font-weight: 700;">${stage.isConfirmed ? 'Official GTU Timetable' : 'Projected Semester Window'}</span>
    </div>
  `;
}

function selectAcademicSemester(semNumber) {
  currentViewedSemester = semNumber;
  renderDeveloperInfoModal(semNumber);
  playInstitutionalSound('tab_switch');
}
window.selectAcademicSemester = selectAcademicSemester;

function selectTechRadarCategory(catKey) {
  if (TECH_RADAR_DATA[catKey]) {
    currentTechRadarCategory = catKey;
    renderTechRadarCategory(catKey);
    playInstitutionalSound('tab_switch');
  }
}
window.selectTechRadarCategory = selectTechRadarCategory;

function renderTechRadarCategory(catKey) {
  const detailEl = document.getElementById('devTechRadarDetail');
  if (!detailEl) return;
  const cat = TECH_RADAR_DATA[catKey] || TECH_RADAR_DATA.matching_engine;

  document.querySelectorAll('.dev-tech-pill').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-cat') === catKey);
  });

  const specsHtml = cat.specs.map(sp => `
    <div class="dev-spec-row">
      <span class="spec-label">${sp.label}:</span>
      <span class="spec-value">${sp.value}</span>
    </div>
  `).join('');

  detailEl.innerHTML = `
    <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 6px;">
      <div>
        <span class="badge badge-champagne" style="font-family: var(--font-mono); font-size: 9.5px; font-weight: 800;">${cat.badge}</span>
        <h4 style="margin: 3px 0 2px; font-family: var(--font-serif); font-size: 15px; color: var(--text-forest); font-weight: 800;">
          ${cat.title}
        </h4>
        <div style="font-size: 11px; color: var(--champagne-accent); font-weight: 600;">
          ${cat.subtitle}
        </div>
      </div>
    </div>
    <p style="font-size: 12px; color: var(--text-charcoal); line-height: 1.5; margin: 6px 0 8px;">
      ${cat.description}
    </p>
    <div class="dev-specs-grid">
      ${specsHtml}
    </div>
  `;
}

function playDeveloperSecretChime() {
  try {
    const ctx = typeof getSharedAudioContext === 'function' ? getSharedAudioContext() : null;
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
      gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.07);
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + idx * 0.07 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.07 + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.07);
      osc.stop(ctx.currentTime + idx * 0.07 + 0.95);
    });
  } catch (e) { }
}

function handleDeveloperMonogramClick() {
  const now = Date.now();
  if (now - devMonogramLastClickTime < 3000) {
    devMonogramClickCount++;
  } else {
    devMonogramClickCount = 1;
  }
  devMonogramLastClickTime = now;

  try {
    const ctx = typeof getSharedAudioContext === 'function' ? getSharedAudioContext() : null;
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440 + devMonogramClickCount * 110, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    }
  } catch (e) { }

  if (devMonogramClickCount >= 5) {
    devMonogramClickCount = 0;
    unlockArchitectHUD("Secret Monogram Code (5 Clicks)");
  }
}
window.handleDeveloperMonogramClick = handleDeveloperMonogramClick;

function unlockArchitectHUD(triggerSource) {
  playDeveloperSecretChime();
  const drawer = document.getElementById('devSecretArchitectDrawer');
  if (drawer) {
    drawer.classList.remove('hidden');
    drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  const statusEl = document.getElementById('devSecretUnlockStatus');
  if (statusEl) {
    const mem = window.performance && window.performance.memory
      ? `${Math.round(window.performance.memory.usedJSHeapSize / (1024 * 1024))} MB Heap`
      : 'Active JS Runtime';
    const domCount = document.getElementsByTagName('*').length;
    statusEl.innerHTML = `
      <div style="font-family: var(--font-mono); font-size: 11px; color: #10B981; font-weight: 800; margin-bottom: 4px;">
        ⚡ ARCHITECT DIAGNOSTIC HUD UNLOCKED VIA ${triggerSource || 'SECRET CHEAT CODE'}
      </div>
      <div style="display: flex; gap: 14px; flex-wrap: wrap; font-size: 11px; color: #CBD5E1; font-family: var(--font-mono);">
        <span>DOM Elements: <strong>${domCount}</strong></span>
        <span>Memory: <strong>${mem}</strong></span>
        <span>WebSocket: <strong>${ws && ws.readyState === 1 ? 'CONNECTED' : 'STANDALONE'}</strong></span>
        <span>Protocol: <strong>TheTradingFloor v4.1</strong></span>
      </div>
    `;
  }
}
window.unlockArchitectHUD = unlockArchitectHUD;

function initDeveloperKeyboardEasterEgg() {
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('developerInfoModal');
    if (!modal || modal.classList.contains('hidden')) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

    if (e.key && e.key.length === 1) {
      devKeySequence = (devKeySequence + e.key.toLowerCase()).slice(-5);
      if (devKeySequence.endsWith('ved') || devKeySequence.endsWith('nerd')) {
        devKeySequence = "";
        unlockArchitectHUD("Keyboard Sequence ('ved')");
      }
    }
  });
}

function openDeveloperInfoModal() {
  const el = document.getElementById('developerInfoModal');
  if (el) el.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
  renderDeveloperInfoModal();
  updateDeveloperSuratTime();
  if (!devSuratClockInterval) {
    devSuratClockInterval = setInterval(updateDeveloperSuratTime, 1000);
  }
}

function closeDeveloperInfoModal() {
  const el = document.getElementById('developerInfoModal');
  if (el) el.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
  if (devSuratClockInterval) {
    clearInterval(devSuratClockInterval);
    devSuratClockInterval = null;
  }
}

window.openDeveloperInfoModal = openDeveloperInfoModal;
window.closeDeveloperInfoModal = closeDeveloperInfoModal;
window.calculateAcademicProgression = calculateAcademicProgression;
initDeveloperKeyboardEasterEgg();


let reconnectTimerHandle = null;

function connectWebSocket() {
  if (reconnectTimerHandle) {
    clearTimeout(reconnectTimerHandle);
    reconnectTimerHandle = null;
  }
  if (ws) {
    try {
      ws.onopen = null;
      ws.onmessage = null;
      ws.onerror = null;
      ws.onclose = null;
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    } catch (e) { }
    ws = null;
  }

  const params = new URLSearchParams(window.location.search);
  const customServer = params.get('server');

  let wsUrl;
  if (customServer) {
    wsUrl = customServer.indexOf('ws') === 0 ? customServer : 'wss://' + customServer;
  } else {
    const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    wsUrl = protocol + '//' + location.host;
  }

  try {
    ws = new WebSocket(wsUrl);
  } catch (err) {
    console.warn('[WS INIT NOTE]', err);
    if (reconnectTimerHandle) clearTimeout(reconnectTimerHandle);
    reconnectTimerHandle = setTimeout(connectWebSocket, 2000);
    return;
  }

  attachWebSocketEvents();
}

function attachWebSocketEvents(onOpenHook) {
  ws.onopen = () => {
    if (onOpenHook) onOpenHook();
    const connDot = document.getElementById('loginServerConnectionDot');
    const connText = document.getElementById('loginServerConnectionText');
    if (connDot) connDot.style.background = '#10B981';
    if (connText) connText.textContent = 'Arena Engine Connected';
    const params = new URLSearchParams(window.location.search);
    // URL-param auto-login removed — all sessions require fresh login via WebSocket
    if (sessionToken) {
      ws.send(JSON.stringify({ action: 'RESUME_SESSION', session_token: sessionToken }));
    }
  };

  ws.onmessage = (event) => {
    let msg;
    try {
      msg = JSON.parse(event.data);
    } catch (e) {
      return;
    }

    if (window.StateGuard && !window.StateGuard.shouldAcceptIncomingState(msg)) {
      return;
    }

    // PHASE 1: IMMEDIATE UNIVERSAL ACTION CONTRACT LOCK RELEASES
    // (Must execute BEFORE any early return statements to prevent false 5000ms timeouts)
    switch (msg.type) {
      case 'LOGIN_SUCCESS':
      case 'LOGIN_ERROR':
        releaseActionLockById('btnLoginSubmit');
        break;
      case 'ORDER_FILLED':
      case 'ORDER_REJECTED':
        releaseActionLockById('btnExecuteTradeOrder');
        releaseActionLockById('btnConfirmLiquidate');
        break;
      case 'PORTFOLIO_LIQUIDATED':
        releaseActionLockById('btnConfirmLiquidate');
        break;
      case 'SETUP_VALIDATION_ERROR':
      case 'EVENT_CONFIG_LOCKED':
      case 'EVENT_CONFIG_LOCKED_ACK':
      case 'EVENT_CONFIG_CHANGED':
        releaseActionLockById('btnLockEventSetup');
        releaseActionLockById('btnSubmitLockSetup');
        break;
      case 'EVENT_CONFIG_UNLOCKED':
        releaseActionLockById('btnUnlockEventConfig');
        break;
      case 'COUNTDOWN_START':
      case 'MARKET_RESUMED':
        releaseActionLockById('btnMarketResume');
        break;
      case 'MARKET_PAUSED':
        releaseActionLockById('btnMarketPauseSoft');
        releaseActionLockById('btnMarketPauseBlackout');
        break;
      case 'DAY_CONCLUDED':
        releaseActionLockById('btnMarketCloseSession');
        releaseActionLockById('btnConfirmConcludeDay');
        break;
      case 'DAY_TRANSITION':
      case 'DAY_STARTED':
        releaseActionLockById('btnExecuteStartNextDay');
        releaseActionLockById('btnExecuteStartNextDayNow');
        break;
      case 'DAY_ADDED':
      case 'EVENT_DAYS_UPDATED':
        releaseActionLockById('btnHostAddDay');
        releaseActionLockById('btnConfirmAddDay');
        break;
      case 'EMERGENCY_STOP':
        releaseActionLockById('btnEmergencyStopTrigger');
        releaseActionLockById('btnConfirmEmergencyStop');
        break;
      case 'CHAMPIONSHIP_RESET':
        releaseActionLockById('btnConfirmResetChampionship');
        break;
      case 'CHECKPOINT_CREATED_ACK':
        releaseActionLockById('btnHostCreateCheckpoint');
        break;
      case 'EVENT_SCHEDULED':
        releaseActionLockById('btnConfirmPostLockSchedule');
        releaseActionLockById('btnFlowScheduleAction');
        break;
      case 'EVENT_SCHEDULE_CANCELLED':
        releaseActionLockById('btnFlowCancelSchedule');
        break;
      case 'CHECKPOINT_RESTORED_ACK':
      case 'MARKET_RESTORED':
      case 'ACTION_REJECTED':
      case 'SESSION_EXPIRED':
        releaseAllActionLocks();
        break;
      case 'PROJECTOR_STATE_UPDATE':
      case 'PODIUM_DISMISSED':
      case 'PODIUM_LAUNCHED':
      case 'PRESENTATION_SCENE_UPDATE':
        releaseActionLockById('btnLaunchPresentationAnalysis');
        releaseActionLockById('btnLaunchPresentationProjector');
        releaseActionLockById('hostDismissPodium');
        break;
    }

    if (msg.type === 'LOGIN_ERROR') {
      const errEl = document.getElementById('loginError');
      if (errEl) {
        errEl.textContent = msg.message;
        errEl.classList.remove('hidden');
      }
      return;
    }

    if (msg.type === 'SESSION_EXPIRED') {
      releaseAllActionLocks();
      logoutTerminal();
      return;
    }

    if (msg.type === 'LOGIN_SUCCESS') {
      releaseActionLockById('btnLoginSubmit');
      sessionToken = msg.session_token;
      currentRole = msg.role;
      isLoggedIn = true;
      sessionStorage.setItem('ttf_session_token', sessionToken);
      if (msg.initialState) {
        latestState = msg.initialState;
      }
      switchSpaView(msg.role);
      handleStateUpdate(msg.initialState);
      return;
    }

    if (msg.type === 'PUBLIC_EVENT_STATUS') {
      if (!latestState) latestState = {};
      if (!latestState.gameState) latestState.gameState = {};
      latestState.gameState.configLocked = !!msg.configLocked;
      latestState.gameState.status = msg.status;
      latestState.gameState.startMode = msg.startMode || latestState.gameState.startMode;
      latestState.gameState.scheduledStartTime = msg.scheduledStartTime || null;
      latestState.gameState.scheduledDurationSeconds = msg.scheduledDurationSeconds || null;
      latestState.gameState.scheduledStartRemainingMs = msg.scheduledStartRemainingMs || null;
      latestState.gameState.pauseMode = msg.pauseMode || 'NONE';
      latestState.gameState.activeCountdown = msg.activeCountdown || null;
      if (msg.serverTimeMs) {
        serverClockOffsetMs = Date.now() - msg.serverTimeMs;
      }
      latestState.gameState.title = msg.title;
      latestState.gameState.subtitle = msg.subtitle;
      latestState.gameState.institution = msg.institution;
      latestState.gameState.currentDay = msg.currentDay;
      latestState.gameState.totalDays = msg.totalDays;
      latestState.gameState.isReset = !!msg.isReset;
      latestState.gameState.resetMessage = msg.resetMessage || null;
      latestState.gameState.elapsedSeconds = msg.elapsedSeconds || 0;
      latestState.gameState.isPaused = msg.isPaused !== undefined ? msg.isPaused : true;
      latestState.gameState.isConcluded = !!msg.isConcluded;
      updateLoginEventStatusBanner(latestState);
      return;
    }

    if (msg.type === 'SCHEDULE_TICK') {
      if (msg.serverTimeMs) {
        serverClockOffsetMs = Date.now() - msg.serverTimeMs;
      }
      if (!latestState) latestState = {};
      if (!latestState.gameState) latestState.gameState = {};
      latestState.gameState.status = 'SCHEDULED';
      if (msg.scheduledStartTime) latestState.gameState.scheduledStartTime = msg.scheduledStartTime;
      if (msg.scheduledDurationSeconds) latestState.gameState.scheduledDurationSeconds = msg.scheduledDurationSeconds;
      latestState.gameState.scheduledStartRemainingMs = msg.remainingMs;

      const remSec = Math.max(0, Math.floor((msg.remainingMs || 0) / 1000));
      const hostClockEl = document.getElementById('hostScheduledCountdownClock');
      if (hostClockEl) hostClockEl.textContent = formatMMSS(remSec);
      const hostBannerEl = document.getElementById('hostScheduledCountdownBanner');
      if (hostBannerEl && currentRole === 'HOST') hostBannerEl.classList.remove('hidden');

      const traderWaitEl = document.getElementById('traderWaitingRoomCountdown');
      if (traderWaitEl) traderWaitEl.textContent = formatMMSS(remSec);

      if (!isLoggedIn) {
        updateLoginEventStatusBanner(latestState);
      }
      return;
    }

    if (msg.type === 'EVENT_SCHEDULE_CANCELLED') {
      if (typeof releaseActionLockById === 'function') {
        releaseActionLockById('btnFlowCancelSchedule');
        releaseActionLockById('btnHostCancelAndEditSetup');
      }
      const hostBannerEl = document.getElementById('hostScheduledCountdownBanner');
      if (hostBannerEl) hostBannerEl.classList.add('hidden');
      if (latestState && latestState.gameState) {
        latestState.gameState.status = 'STANDBY';
        latestState.gameState.scheduledStartTime = null;
        latestState.gameState.scheduledDurationSeconds = null;
        latestState.gameState.scheduledStartRemainingMs = null;
        handleStateUpdate(latestState);
      }
      if (isLoggedIn) {
        showOrderToast('Scheduled countdown cancelled. Market returned to Standby.', true);
      }
      return;
    }

    if (msg.type === 'COUNTDOWN_TICK') {
      const cdNum = document.getElementById('countdownNumber');
      if (cdNum && msg.second !== undefined) {
        cdNum.textContent = String(msg.second);
      }
      return;
    }

    if (msg.type === 'AUDIO_SETTINGS_UPDATED') {
      if (latestState && latestState.gameState && msg.audioSettings) {
        latestState.gameState.audioSettings = msg.audioSettings;
        if (typeof renderHostSoundTab === 'function' && currentRole === 'HOST') {
          renderHostSoundTab(latestState);
        }
      }
      return;
    }

    if (msg.type === 'SECURITY_TAMPER_ALERT') {
      if (currentRole === 'HOST') {
        showOrderToast(`Security Alert: ${msg.teamName || msg.teamId || 'Terminal'} — ${msg.reason || 'Tamper detected'}`, false);
      }
      return;
    }

    if (msg.type === 'RATE_LIMITED') {
      if (typeof releaseAllActionLocks === 'function') releaseAllActionLocks();
      showOrderToast(msg.reason || 'Too many requests. Please slow down.', false);
      return;
    }

    if (msg.type === 'TICK_UPDATE') {
      if (!isLoggedIn || currentRole === null) {
        updateLoginEventStatusBanner(msg);
        return;
      }
      handleStateUpdate(msg);
      return;
    }

    if (msg.type === 'NEWS_FLASH') {
      if (!isLoggedIn || currentRole === null) return;
      const newsObj = msg.news || {};
      window.__activeNewsCategory = newsObj.type || newsObj.phase || 'SECTOR';
      const evId = newsObj.event_id || newsObj.id || newsObj.headline;
      if (evId && window.__lastPlayedNewsCueId !== evId) {
        window.__lastPlayedNewsCueId = evId;
        playInstitutionalSound('heavy_news_boom');
      }
      openBigBreakingNewsModal(newsObj);
      return;
    }

    if (msg.type === 'CIRCUIT_BREAKER_ALERT') {
      if (!isLoggedIn || currentRole === null) return;
      // Suppress any existing or overlapping toast to ensure single authoritative circuit alert
      const existingToast = document.getElementById('orderToast');
      if (existingToast) existingToast.classList.add('hidden');

      playInstitutionalSound('emergency_klaxon');
      document.body.classList.add('circuit-strobe-active');
      setTimeout(() => { document.body.classList.remove('circuit-strobe-active'); }, 5000);
      showCircuitAlertBanner(`${msg.name || msg.ticker} (${msg.ticker}) HALTED at ₹${msg.price.toFixed(2)} due to ${msg.direction || '20%'} circuit limit breach.`, msg);
      return;
    }

    if (msg.type === 'CIRCUIT_RECOVERY_ALERT') {
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound('circuit_recovery');
      dismissCircuitAlertBanner();
      showOrderToast(`🟢 CIRCUIT RELEASED: ${msg.ticker} resumed normal trading at ₹${(msg.price || 0).toFixed(2)}`, true);
      return;
    }

    if (msg.type === 'BELL_EVENT') {
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound(msg.bell === 'OPEN' ? 'bell_open' : 'bell_close');
      return;
    }

    if (msg.type === 'AUDIO_CUE') {
      if (!isLoggedIn || currentRole === null) return;
      handleIncomingAudioCue(msg);
      return;
    }

    if (msg.type === 'PRESENTATION_SCENE_UPDATE') {
      if (!isLoggedIn || currentRole === null) return;
      if (latestState && latestState.gameState) {
        if (!latestState.gameState.presentationState) latestState.gameState.presentationState = {};
        latestState.gameState.presentationState = {
          ...latestState.gameState.presentationState,
          ...(msg.presentationState || {}),
          scene: msg.normalizedScene || msg.scene,
          currentScene: msg.normalizedScene || msg.scene
        };
        latestState.gameState.status = 'WINNER_ANNOUNCEMENT';
        latestState.gameState.isConcluded = true;
        if (msg.snapshot) latestState.gameState.finalResultsSnapshot = msg.snapshot;
      }
      renderPresentationScene(msg.scene, msg.snapshot);
      if (currentRole === 'HOST' && latestState) {
        renderHostView(latestState);
      }
      return;
    }

    if (msg.type === 'COUNTDOWN_START') {
      if (!isLoggedIn || currentRole === null) return;
      syncAuthoritativeCountdown(msg);
      return;
    }

    if (msg.type === 'COUNTDOWN_CANCELLED') {
      if (!isLoggedIn || currentRole === null) return;
      cancelAuthoritativeCountdown();
      return;
    }

    if (msg.type === 'COUNTDOWN_FINISH') {
      if (!isLoggedIn || currentRole === null) return;
      cancelAuthoritativeCountdown();
      return;
    }

    if (msg.type === 'MARKET_PAUSED') {
      if (typeof closeTradeModal === 'function' && typeof currentTradeModalTicker !== 'undefined' && currentTradeModalTicker) {
        closeTradeModal();
      }
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound('emergency_klaxon');
      const pauseMode = msg.pauseMode || 'VISIBLE_FROZEN';
      const isBlackout = pauseMode === 'BLACKOUT' || pauseMode === 'EMERGENCY_HALT';
      const softOverlay = document.getElementById('softPauseOverlay');
      const blackoutEl = document.getElementById('blackoutOverlay');
      if (currentRole !== 'HOST') {
        if (isBlackout) {
          if (blackoutEl) blackoutEl.classList.remove('hidden');
          if (softOverlay) softOverlay.classList.add('hidden');
        } else {
          if (softOverlay) softOverlay.classList.remove('hidden');
          if (blackoutEl) blackoutEl.classList.add('hidden');
        }
      }
      // Update local gameState so syncRoleOverlays stays consistent
      if (latestState && latestState.gameState) {
        latestState.gameState.isPaused = true;
        latestState.gameState.pauseMode = pauseMode;
        latestState.gameState.status = 'PAUSED';
      }
      if (currentRole === 'HOST') {
        if (typeof syncHostSingularActionBar === 'function') syncHostSingularActionBar(latestState);
        if (typeof renderHostNews === 'function' && latestState) renderHostNews(latestState);
        if (typeof updateHostNewsLiveTimers === 'function' && latestState) updateHostNewsLiveTimers(latestState);
      }
      showOrderToast(
        isBlackout
          ? '🕶️ BLACKOUT PAUSE: Host has paused trading and hidden all prices.'
          : '⏸️ MARKET PAUSED: Orders temporarily frozen. Prices still visible.',
        false
      );
      return;
    }

    if (msg.type === 'MARKET_RESUMED') {
      if (!isLoggedIn || currentRole === null) return;
      const softOverlay = document.getElementById('softPauseOverlay');
      const blackoutEl = document.getElementById('blackoutOverlay');
      if (softOverlay) softOverlay.classList.add('hidden');
      if (blackoutEl) blackoutEl.classList.add('hidden');
      const projPauseBanner = document.getElementById('projPauseBanner');
      if (projPauseBanner) projPauseBanner.classList.add('hidden');

      if (latestState && latestState.gameState) {
        latestState.gameState.isPaused = false;
        latestState.gameState.pauseMode = 'NONE';
        latestState.gameState.status = 'LIVE';
        handleStateUpdate(latestState);
        if (currentRole === 'HOST') {
          if (typeof renderHostNews === 'function') renderHostNews(latestState);
          if (typeof updateHostNewsLiveTimers === 'function') updateHostNewsLiveTimers(latestState);
        }
      }
      if (currentRole === 'HOST' && typeof syncHostSingularActionBar === 'function') {
        syncHostSingularActionBar(latestState);
      }

      if (!currentCountdownId && (Date.now() - lastCountdownFinishedTime > 1500)) {
        playInstitutionalSound('bell_open');
      }
      showOrderToast('✅ Trading Resumed: Floor is live and active!', true);
      return;
    }

    if (msg.type === 'DAY_TRANSITION') {
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound('bell_close');
      const dtOverlay = document.getElementById('dayTransitionOverlay');
      if (dtOverlay) {
        const titleEl = document.getElementById('dayTransitionTitle');
        const subEl = document.getElementById('dayTransitionSubtitle');
        if (titleEl) titleEl.textContent = `Day ${msg.oldDay} Concluded`;
        if (subEl) subEl.textContent = `Day ${msg.oldDay} trading finished • Day ${msg.newDay} is now on Standby`;
        dtOverlay.classList.remove('hidden');
        setTimeout(() => {
          dtOverlay.classList.add('hidden');
          showOrderToast(`Day ${msg.newDay} Standby: Waiting for Host to open the floor`, true);
        }, 3000);
      }
      return;
    }

    if (msg.type === 'EVENT_SCHEDULED') {
      closePostLockDay1Modal();
      const schModal = document.getElementById('scheduleEventModal');
      if (schModal) schModal.classList.add('hidden');
      if (latestState && latestState.gameState) {
        latestState.gameState.status = 'SCHEDULED';
        latestState.gameState.startMode = 'SCHEDULED';
        latestState.gameState.scheduledStartTime = msg.scheduledStartTime;
        if (msg.scheduledDurationSeconds) latestState.gameState.scheduledDurationSeconds = msg.scheduledDurationSeconds;
        latestState.gameState.pausePolicy = msg.pausePolicy || latestState.gameState.pausePolicy;
        if (msg.gameState) latestState.gameState = { ...latestState.gameState, ...msg.gameState };
        handleStateUpdate(latestState);
      }
      if (isLoggedIn) {
        playInstitutionalSound('ui_click');
        playInstitutionalSound('competition_ready');
        const timeStr = formatClock12H(msg.scheduledStartTime);
        showOrderToast(`Event scheduled for ${timeStr}. Waiting room countdown armed.`, true);
      }
      return;
    }

    if (msg.type === 'EVENT_CONFIG_LOCKED' || msg.type === 'EVENT_CONFIG_LOCKED_ACK') {
      closeLockSetupConfirmModal();
      try { localStorage.removeItem('ttf_setup_draft'); } catch (e) { }

      if (!latestState) latestState = {};
      if (!latestState.gameState) latestState.gameState = {};
      latestState.gameState.configLocked = true;
      latestState.gameState.status = msg.status || (msg.gameState && msg.gameState.status) || 'STANDBY';
      if (msg.gameState) latestState.gameState = { ...latestState.gameState, ...msg.gameState };
      if (msg.companies) latestState.companies = msg.companies;
      if (msg.allCompaniesUniverse) latestState.allCompaniesUniverse = msg.allCompaniesUniverse;
      if (msg.scenarioMode) latestState.scenarioMode = msg.scenarioMode;

      if (isLoggedIn) {
        playInstitutionalSound('setup_locked');
      }
      updateLoginEventStatusBanner(latestState);

      if (currentRole === 'HOST') {
        const setupEl = document.getElementById('eventSetupView');
        const hostEl = document.getElementById('hostView');
        if (setupEl) setupEl.classList.add('hidden');
        if (hostEl) hostEl.classList.remove('hidden');
        showOrderToast(`🔒 ${msg.message || msg.reason || 'Configuration locked! Live championship active and team logins open.'}`, true);
        if (msg.type === 'EVENT_CONFIG_LOCKED_ACK') {
          openPostLockDay1Modal(msg.teamsCount || 16);
        }
        if (latestState) {
          try {
            renderHostView(latestState);
            if (typeof renderHostNews === 'function') renderHostNews(latestState);
            if (typeof updateHostNewsLiveTimers === 'function') updateHostNewsLiveTimers(latestState);
          } catch (renderErr) {
            console.error('[RENDER HOST VIEW ERROR]', renderErr);
          }
        }
      }
      return;
    }

    if (msg.type === 'NEWS_REACTION_START') {
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound('reaction_start_chime');
      // Update badge inside the Breaking News Modal/Banner (NO green bottom-right order toast!)
      const flashMandate = document.getElementById('flashDeskMandate');
      if (flashMandate) {
        flashMandate.innerHTML = '🔴 <strong>PRICE REACTION ACTIVE NOW:</strong> Institutional order flow is actively moving affected stock prices!';
        flashMandate.style.background = '#FEF2F2';
        flashMandate.style.color = '#991B1B';
        flashMandate.style.borderColor = '#F87171';
      }
      const trafficBadge = document.getElementById('bannerTrafficBadge');
      if (trafficBadge) {
        trafficBadge.textContent = '🔴 LIVE BREAKING NEWS';
        trafficBadge.className = 'badge badge-halted';
      }
      return;
    }

    if (msg.type === 'NEWS_REACTION_SPOTLIGHT') {
      if (!isLoggedIn || currentRole === null) return;
      handleNewsReactionSpotlight(msg.reaction || msg.data);
      return;
    }

    if (msg.type === 'DAY_CONCLUDED') {
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound('bell_close');
      const isAuto = !!msg.isAutomaticEnd || msg.reason === 'TIMER_EXPIRY';
      const toastMsg = isAuto
        ? `🔔 Day ${msg.day} Concluded: The trading timer has ended. Results have been finalized, and trading cannot be resumed for this day.`
        : `🔔 Day ${msg.day} Concluded! Daily portfolios frozen and audited standings generated.`;
      showOrderToast(toastMsg, true);

      // Explicitly hide pause overlays on day conclusion
      const softOverlay = document.getElementById('softPauseOverlay');
      const blackoutOverlay = document.getElementById('blackoutOverlay');
      if (softOverlay) softOverlay.classList.add('hidden');
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');

      if (latestState && latestState.gameState) {
        latestState.gameState.status = 'DAY_COMPLETED';
        latestState.gameState.isPaused = false;
        latestState.gameState.pauseMode = 'NONE';
        latestState.gameState.isAutomaticEnd = isAuto;
        latestState.gameState.concludedReason = msg.reason || (isAuto ? 'TIMER_EXPIRY' : 'MANUAL_HOST_ACTION');
        if (msg.gameState && msg.gameState.isConcluded !== undefined) { latestState.gameState.isConcluded = !!msg.gameState.isConcluded; }
        if (msg.daySnapshot) {
          if (!latestState.gameState.dailyLeaderboards) latestState.gameState.dailyLeaderboards = {};
          latestState.gameState.dailyLeaderboards[`day_${msg.day}`] = msg.daySnapshot;
        }
        handleStateUpdate(latestState);
      }
      return;
    }

    if (msg.type === 'DAY_ADDED') {
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound('competition_ready');
      showOrderToast(`➕ Championship extended! Total days is now ${msg.totalDays}. Balanced news generated for Day ${msg.totalDays}.`, true);
      if (latestState && latestState.gameState) {
        latestState.gameState.totalDays = msg.totalDays;
        handleStateUpdate(latestState);
      }
      return;
    }

    if (msg.type === 'EMERGENCY_STOP') {
      if (typeof closeTradeModal === 'function' && typeof currentTradeModalTicker !== 'undefined' && currentTradeModalTicker) {
        closeTradeModal();
      }
      if (!isLoggedIn || currentRole === null) return;
      playInstitutionalSound('emergency_klaxon');
      document.body.classList.add('circuit-strobe-active');
      setTimeout(() => { document.body.classList.remove('circuit-strobe-active'); }, 5000);
      showOrderToast(`🚨 EMERGENCY HALT: All market trading suspended by Host. Await resume signal.`, false);
      // Show blackout overlay for non-host clients — Emergency halt blinds all screens
      if (currentRole !== 'HOST') {
        const blackoutEl = document.getElementById('blackoutOverlay');
        const softOverlay = document.getElementById('softPauseOverlay');
        if (blackoutEl) blackoutEl.classList.remove('hidden');
        if (softOverlay) softOverlay.classList.add('hidden');
      }
      if (latestState && latestState.gameState) {
        // Use canonical status='PAUSED' with pauseMode='EMERGENCY_HALT' — matches server model
        latestState.gameState.status = 'PAUSED';
        latestState.gameState.isPaused = true;
        latestState.gameState.pauseMode = 'EMERGENCY_HALT';
        handleStateUpdate(latestState);
      }
      return;
    }

    if (msg.type === 'CHAMPIONSHIP_RESET') {
      window.podiumDismissedByUser = false;
      playInstitutionalSound('bell_close');
      cancelAuthoritativeCountdown();
      // Safely close all active dialogs & modals across desks
      ['tradeModal', 'detailsModal', 'fullChartModal', 'liquidateModal', 'newsFlashModal', 'winnerPodiumModal', 'softPauseOverlay', 'blackoutOverlay', 'postLockDay1Modal'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
      const resetMsg = msg.message || 'The host has reset the competition. You have been logged out. Please wait for the host to set up a new event.';
      if (msg.eventId) currentEventId = msg.eventId;
      if (msg.stateVersion !== undefined) currentEventStateVersion = msg.stateVersion;

      if (!latestState) latestState = {};
      if (!latestState.gameState) latestState.gameState = {};
      latestState.gameState.configLocked = false;
      latestState.gameState.status = 'RESET';
      latestState.gameState.isReset = true;
      latestState.gameState.resetMessage = resetMsg;
      latestState.gameState.currentDay = 1;
      latestState.gameState.elapsedSeconds = 0;
      latestState.gameState.isPaused = false;
      latestState.gameState.pauseMode = 'NONE';
      latestState.gameState.pauseStartedAt = null;
      latestState.gameState.isConcluded = false;
      latestState.gameState.winnerData = null;
      latestState.allScheduledNews = [];
      latestState.newsEvents = [];
      setupInitialized = false;
      try { localStorage.removeItem('ttf_setup_draft'); } catch (e) { }
      const hostNewsListReset = document.getElementById('hostNewsList');
      if (hostNewsListReset) {
        hostNewsListReset.innerHTML = '<div style="grid-column: 1 / -1; padding: 24px; text-align: center; color: var(--text-muted); font-style: italic;">No breaking news scheduled for this session. Complete event setup to configure news timeline.</div>';
      }
      const hostNextBannerReset = document.getElementById('hostNewsNextBanner');
      if (hostNextBannerReset) {
        hostNextBannerReset.innerHTML = '🛠️ Event Configuration: News timeline will arm once event setup is locked.';
      }
      const setupNewsListReset = document.getElementById('setupNewsPreviewList');
      if (setupNewsListReset) setupNewsListReset.innerHTML = '';
      const setupSummaryReset = document.getElementById('setupNewsSummaryBar');
      if (setupSummaryReset) setupSummaryReset.innerHTML = '';
      updateLoginEventStatusBanner(latestState);

      if (currentRole === 'TRADER') {
        const modal = document.getElementById('clientResetModal');
        const textEl = document.getElementById('clientResetMessageText');
        if (textEl) textEl.textContent = resetMsg;
        if (modal) modal.classList.remove('hidden');
        sessionToken = null;
        sessionStorage.removeItem('ttf_session_token');
        sessionStorage.removeItem('tf_session_token');
        localStorage.removeItem('ttf_session_token');
        localStorage.removeItem('tf_session_token');
      } else if (currentRole === 'HOST') {
        showOrderToast('🔄 Championship reset complete. Ready to set up a new event.', true);
        switchHostTab('event');
        switchSetupSection('details');
        renderSetupSections(latestState);
        renderHostView(latestState);
      } else if (currentRole === 'PROJECTOR') {
        cleanupProjectorPaginationTimers();
        currentProjectorBoardPage = 1;
        latestState.companies = [];
        latestState.leaderboard = [];
        renderProjectorView(latestState);
      } else {
        showOrderToast(resetMsg, false);
      }
      return;
    }

    if (msg.type === 'CHAMPIONSHIP_RESET_ACK') {
      if (!latestState) latestState = {};
      if (!latestState.gameState) latestState.gameState = {};
      latestState.gameState.configLocked = false;
      latestState.gameState.status = 'RESET';
      latestState.gameState.isReset = true;
      latestState.gameState.currentDay = 1;
      latestState.gameState.elapsedSeconds = 0;
      latestState.gameState.isPaused = false;
      latestState.gameState.pauseMode = 'NONE';
      latestState.gameState.pauseStartedAt = null;
      latestState.allScheduledNews = [];
      latestState.newsEvents = [];
      setupInitialized = false;
      try { localStorage.removeItem('ttf_setup_draft'); } catch (e) { }
      const hostNewsListAck = document.getElementById('hostNewsList');
      if (hostNewsListAck) {
        hostNewsListAck.innerHTML = '<div style="grid-column: 1 / -1; padding: 24px; text-align: center; color: var(--text-muted); font-style: italic;">No breaking news scheduled for this session. Complete event setup to configure news timeline.</div>';
      }
      const hostNextBannerAck = document.getElementById('hostNewsNextBanner');
      if (hostNextBannerAck) {
        hostNextBannerAck.innerHTML = '🛠️ Event Configuration: News timeline will arm once event setup is locked.';
      }
      const setupNewsListAck = document.getElementById('setupNewsPreviewList');
      if (setupNewsListAck) setupNewsListAck.innerHTML = '';
      const setupSummaryAck = document.getElementById('setupNewsSummaryBar');
      if (setupSummaryAck) setupSummaryAck.innerHTML = '';
      updateLoginEventStatusBanner(latestState);
      if (currentRole === 'HOST') {
        showOrderToast('Championship successfully reset. Setup is unlocked and ready for new configuration.', true);
        switchHostTab('event');
        switchSetupSection('details');
        renderSetupSections(latestState);
        renderHostView(latestState);
      }
      return;
    }

    if (msg.type === 'CHAMPIONSHIP_INITIALIZED_SUCCESS') {
      if (currentRole === 'HOST') {
        closeChampionshipWizardModal();
        showOrderToast(msg.message || 'New championship configured! Market is ready.', true);
      }
      return;
    }

    if (msg.type === 'CHAMPIONSHIP_CONCLUDED') {
      window.podiumDismissedByUser = false;
      releaseActionLockById('btnMarketCloseSession');
      releaseActionLockById('btnConfirmFinishEvent');
      playInstitutionalSound('championship_fanfare');
      showWinnerPodium(msg.winnerData, msg.title);
      return;
    }

    if (msg.type === 'PODIUM_DISMISSED') {
      window.podiumDismissedByUser = true;
      const modal = document.getElementById('winnerPodiumModal');
      if (modal) modal.classList.add('hidden');
      return;
    }

    if (msg.type === 'ACTION_REJECTED') {
      releaseAllActionLocks();
      showOrderToast(`⚠️ ${msg.reason || 'Action could not be executed.'}`, false);
      return;
    }

    if (msg.type === 'PORTFOLIO_LIQUIDATED') {
      releaseActionLockById('btnConfirmLiquidate');
      playInstitutionalSound('portfolio_liquidated');
      closeLiquidateModal();
      const skipNote = msg.skippedHalted && msg.skippedHalted.length > 0
        ? ` (${msg.skippedHalted.length} halted stocks preserved)`
        : '';
      showOrderToast(`⚡ ALL SHARES SOLD: Liquidated ${msg.tradesCount} positions for ₹${Number(msg.totalNetCredit).toLocaleString('en-IN')} net cash! Portfolio is now 100% Cash in Hand.${skipNote}`, true);
      return;
    }

    if (msg.type === 'SETUP_VALIDATION_ERROR') {
      releaseActionLockById('btnLockEventSetup');
      releaseActionLockById('btnSubmitLockSetup');
      showOrderToast(`⚠️ ${msg.message || 'Setup validation failed.'}`, false);
      return;
    }

    if (msg.type === 'EVENT_CONFIG_UNLOCKED') {
      releaseActionLockById('btnUnlockEventConfig');
      if (latestState && latestState.gameState) {
        latestState.gameState.configLocked = false;
        latestState.gameState.status = 'SETUP';
      }
      updateLoginEventStatusBanner(latestState);
      if (currentRole === 'HOST') {
        const hostEl = document.getElementById('hostView');
        const setupEl = document.getElementById('eventSetupView');
        if (setupEl) setupEl.classList.add('hidden');
        if (hostEl) hostEl.classList.remove('hidden');
        if (typeof switchHostTab === 'function') switchHostTab('event');
        if (typeof switchSetupSection === 'function') switchSetupSection('details');
        initOrRestoreEventSetup();
      }
      showOrderToast('🔓 Event setup is now unlocked.', true);
      return;
    }

    if (msg.type === 'EVENT_CONFIG_CHANGED') {
      releaseActionLockById('btnLockEventSetup');
      releaseActionLockById('btnSubmitLockSetup');
      showOrderToast(`⚙️ Tournament settings updated: "${msg.title || 'Settings Updated'}"`, true);
      return;
    }

    if (msg.type === 'ORDER_FILLED') {
      releaseActionLockById('btnExecuteTradeOrder');
      if (msg.orderType === 'BUY') {
        playInstitutionalSound('order_fill_buy');
      } else {
        playInstitutionalSound('order_fill_sell');
      }
      showOrderToast(`✓ ${msg.orderType} FILLED: ${msg.quantity} ${msg.ticker} @ ₹${msg.price.toFixed(2)} (Net: ₹${msg.totalImpact.toFixed(2)})`, true);
      closeTradeModal();
      return;
    }

    if (msg.type === 'ORDER_REJECTED') {
      releaseActionLockById('btnExecuteTradeOrder');
      releaseActionLockById('btnConfirmLiquidate');
      playInstitutionalSound('order_rejected');
      showOrderToast(`✗ ${msg.reason}`, false);

      // Display live feedback inside Trade Modal if open
      const noticeEl = document.getElementById('tradeModalValidationNotice');
      if (noticeEl && currentTradeModalTicker) {
        noticeEl.textContent = msg.reason;
        noticeEl.style.backgroundColor = '#FEF2F2';
        noticeEl.style.color = '#B91C1C';
        noticeEl.style.border = '1px solid #FCA5A5';
        noticeEl.classList.remove('hidden');
      }
      return;
    }

    if (msg.type === 'MARKET_RESTORED') {
      releaseAllActionLocks();
      playInstitutionalSound('bell_close');
      const softOverlay = document.getElementById('softPauseOverlay');
      if (softOverlay && currentRole !== 'HOST') softOverlay.classList.remove('hidden');
      showOrderToast(msg.message || 'Championship state restored! Market is paused ready for Host Resume.', true);
      const banner = document.getElementById('hostRestoreStatusBanner');
      const bannerText = document.getElementById('hostRestoreStatusText');
      if (banner && bannerText) {
        bannerText.textContent = msg.message || 'Championship state restored successfully!';
        banner.classList.remove('hidden');
        setTimeout(() => { banner.classList.add('hidden'); }, 8000);
      }
      return;
    }

    if (msg.type === 'CHECKPOINT_CREATED_ACK') {
      releaseActionLockById('btnHostCreateCheckpoint');
      if (msg.ok) {
        showOrderToast(`💾 ${msg.message || 'Checkpoint saved successfully!'}`, true);
        hostRefreshCheckpoints();
      } else {
        showOrderToast(`⚠️ ${msg.message || 'Failed to save checkpoint.'}`, false);
      }
      return;
    }

    if (msg.type === 'CHECKPOINTS_LIST_ACK') {
      renderHostCheckpointsTable(msg.checkpoints || []);
      return;
    }

    if (msg.type === 'CHECKPOINT_RESTORED_ACK') {
      releaseAllActionLocks();
      showOrderToast(`🛡️ ${msg.message || 'Game restored from checkpoint!'}`, true);
      const banner = document.getElementById('hostRestoreStatusBanner');
      const bannerText = document.getElementById('hostRestoreStatusText');
      if (banner && bannerText) {
        bannerText.textContent = msg.message || 'Game restored from checkpoint!';
        banner.classList.remove('hidden');
        setTimeout(() => { banner.classList.add('hidden'); }, 8000);
      }
      hostRefreshCheckpoints();
      return;
    }

    if (msg.type === 'PROJECTOR_STATE_UPDATE') {
      if (latestState && latestState.gameState) {
        latestState.gameState.projectorState = msg.projectorState;
      }
      if (msg.projectorState && msg.projectorState.boardPage) {
        currentProjectorBoardPage = msg.projectorState.boardPage;
      }
      if (msg.projectorState && msg.projectorState.isBoardPaused !== undefined) {
        isProjectorBoardPaused = msg.projectorState.isBoardPaused;
        const btn = document.getElementById('btnProjToggleBoardPause');
        if (btn) btn.textContent = isProjectorBoardPaused ? '▶' : '⏸';
      }
      if (currentRole === 'PROJECTOR' && latestState) {
        renderProjectorView(latestState);
      }
      return;
    }
  };

  ws.onerror = (err) => {
    const connDot = document.getElementById('loginServerConnectionDot');
    const connText = document.getElementById('loginServerConnectionText');
    if (connDot) connDot.style.background = '#EF4444';
    if (connText) connText.textContent = 'Server Offline • Reconnecting...';
    if (reconnectTimerHandle) clearTimeout(reconnectTimerHandle);
    reconnectTimerHandle = setTimeout(connectWebSocket, 2000);
  };

  ws.onclose = () => {
    const connDot = document.getElementById('loginServerConnectionDot');
    const connText = document.getElementById('loginServerConnectionText');
    if (connDot) connDot.style.background = '#EF4444';
    if (connText) connText.textContent = 'Server Offline • Reconnecting...';
    if (reconnectTimerHandle) clearTimeout(reconnectTimerHandle);
    reconnectTimerHandle = setTimeout(connectWebSocket, 2000);
  };
}

function switchSpaView(role) {
  // Set data-role on body for CSS targeting (responsive styles)
  if (role) {
    document.body.setAttribute('data-role', role);
  } else {
    document.body.removeAttribute('data-role');
  }

  ['loginView', 'traderView', 'hostView', 'projectorView', 'soundConsoleView', 'winnerPresentationView', 'eventSetupView'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });

  if (role === 'TRADER') {
    document.getElementById('traderView').classList.remove('hidden');
  } else if (role === 'HOST') {
    const hostEl = document.getElementById('hostView');
    if (hostEl) hostEl.classList.remove('hidden');
    const isLocked = latestState && latestState.gameState && latestState.gameState.configLocked;
    if (!isLocked) {
      switchHostTab('setup');
      initOrRestoreEventSetup();
    }
  } else if (role === 'PROJECTOR') {
    document.getElementById('projectorView').classList.remove('hidden');
  } else if (role === 'SOUND_CONSOLE') {
    document.getElementById('soundConsoleView').classList.remove('hidden');
  } else if (role === 'WINNER_DISPLAY') {
    document.getElementById('winnerPresentationView').classList.remove('hidden');
  } else {
    document.getElementById('loginView').classList.remove('hidden');
    updateLoginEventStatusBanner(latestState);
  }
}

function logoutTerminal() {
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'LOGOUT', session_token: sessionToken }));
  }
  sessionStorage.removeItem('ttf_session_token');
  sessionToken = null;
  currentRole = null;
  isLoggedIn = false;
  teamEquityHistory = [];
  ['softPauseOverlay', 'blackoutOverlay', 'countdownOverlay', 'traderDayCompletedOverlay', 'traderWaitingRoomOverlay', 'waitingRoomOverlay', 'tradeModal', 'detailsModal', 'fullChartModal', 'liquidateModal', 'newsFlashModal', 'winnerPodiumModal', 'circuitBreakerAlertBanner', 'postLockDay1Modal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  document.body.classList.remove('circuit-strobe-active');
  switchSpaView(null);
}

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('btnLoginSubmit');
  if (btn && btn.disabled) return;

  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    const errEl = document.getElementById('loginError');
    if (errEl) {
      errEl.textContent = 'Connecting to simulation engine... Please wait 2 seconds.';
      errEl.classList.remove('hidden');
    }
    return;
  }
  if (btn) {
    applyActionContractLock(btn, 'Connecting...');
  }
  ws.send(JSON.stringify({ action: 'LOGIN', username, password }));
});

// Window keydown shortcuts: Cockpit controls, Trade modal & Projector lock (v4.0 Pillar 3)
window.addEventListener('keydown', (e) => {
  // ESC key handler: Closes any active modal
  if (e.key === 'Escape') {
    const postLockModal = document.getElementById('postLockDay1Modal');
    if (postLockModal && !postLockModal.classList.contains('hidden')) {
      closePostLockDay1Modal();
      return;
    }
    const emergModal = document.getElementById('modalEmergencyStop');
    if (emergModal && !emergModal.classList.contains('hidden')) {
      closeEmergencyStopModal();
      return;
    }
    const chartModal = document.getElementById('fullChartModal');
    if (chartModal && !chartModal.classList.contains('hidden')) {
      closeFullChartModal();
      return;
    }
    const detailsModal = document.getElementById('detailsModal');
    if (detailsModal && !detailsModal.classList.contains('hidden')) {
      closeDetailsModal();
      return;
    }
    const rulesModal = document.getElementById('rulesHelpModal');
    if (rulesModal && !rulesModal.classList.contains('hidden')) {
      closeRulesHelpModal();
      return;
    }
    const podiumModal = document.getElementById('winnerPodiumModal');
    if (podiumModal && !podiumModal.classList.contains('hidden')) {
      dismissPodiumCeremony();
      return;
    }
    if (currentTradeModalTicker) {
      closeTradeModal();
      return;
    }
    return;
  }

  const isTyping = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';

  // '/' Shortcut to jump to search bar
  if (e.key === '/' && !isTyping) {
    const sInput = document.getElementById('traderStockSearch');
    if (sInput && sInput.offsetParent !== null) {
      e.preventDefault();
      sInput.focus();
      sInput.select();
      return;
    }
  }

  // Active Trade Modal Controls
  if (currentTradeModalTicker) {
    const modal = document.getElementById('tradeModal');
    if (modal && !modal.classList.contains('hidden')) {
      if (e.key === 'Enter') {
        const btn = document.getElementById('btnExecuteTradeOrder');
        const isLive = latestState && latestState.gameState && latestState.gameState.status === 'LIVE' && !latestState.gameState.isPaused;
        if (btn && !btn.disabled && isLive) {
          e.preventDefault();
          executeModalTrade();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        stepTradeQuantity(1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        stepTradeQuantity(-1);
      } else if (!isTyping && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        setTradeSide('BUY');
      } else if (!isTyping && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        setTradeSide('SELL');
      }
    }
  } else if (!isTyping && currentRole === 'TRADER' && latestState && latestState.companies && latestState.companies.length > 0) {
    if (e.key === 'c' || e.key === 'C') {
      e.preventDefault();
      openFullChartModal(latestState.companies[0].ticker);
    }
  }
});


// ==========================================
// 3. UTILITY FORMATTERS
// ==========================================
function formatMMSS(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const secs = (totalSeconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function formatClock12H(dateOrIso, includeSeconds = false) {
  if (!dateOrIso) return '—';
  if (typeof dateOrIso === 'string' && (dateOrIso.includes('AM') || dateOrIso.includes('PM')) && !dateOrIso.includes('T')) {
    return dateOrIso;
  }
  const d = dateOrIso instanceof Date ? dateOrIso : new Date(dateOrIso);
  if (isNaN(d.getTime())) return String(dateOrIso);
  const options = {
    hour12: true,
    hour: 'numeric',
    minute: '2-digit'
  };
  if (includeSeconds) {
    options.second = '2-digit';
  }
  return d.toLocaleTimeString('en-US', options);
}

function formatINR(num) {
  return '₹' + Number(num).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatRupee(num) {
  return formatINR(num);
}

function autoCloseLifecycleModalsOnStateTransition(newState) {
  if (!newState || !newState.gameState) return;
  const gs = newState.gameState;
  const status = gs.status;

  const startNextDayModal = document.getElementById('modalStartNextDay');
  if (startNextDayModal && !startNextDayModal.classList.contains('hidden')) {
    if (status === 'LIVE' || status === 'COUNTDOWN' || status === 'STANDBY' || gs.isConcluded || (gs.currentDay >= (gs.totalDays || 3) && status === 'DAY_COMPLETED')) {
      closeLifecycleModal('modalStartNextDay');
    }
  }

  const concludeDayModal = document.getElementById('modalConcludeDay');
  if (concludeDayModal && !concludeDayModal.classList.contains('hidden')) {
    if (status === 'DAY_COMPLETED' || status === 'STANDBY' || gs.isConcluded) {
      closeLifecycleModal('modalConcludeDay');
    }
  }

  const finishEventModal = document.getElementById('modalFinishEvent');
  if (finishEventModal && !finishEventModal.classList.contains('hidden')) {
    if (gs.isConcluded || status === 'WINNER_ANNOUNCEMENT') {
      closeLifecycleModal('modalFinishEvent');
    }
  }

  const emergencyStopModal = document.getElementById('modalEmergencyStop');
  if (emergencyStopModal && !emergencyStopModal.classList.contains('hidden')) {
    // Auto-close only once emergency halt is successfully active, or if event is concluded/reset
    if ((gs.isPaused && gs.pauseMode === 'EMERGENCY_HALT') || gs.isConcluded || status === 'RESET') {
      closeEmergencyStopModal();
    }
  }

  const postLockModal = document.getElementById('postLockDay1Modal');
  if (postLockModal && !postLockModal.classList.contains('hidden')) {
    if (['SCHEDULED', 'COUNTDOWN', 'LIVE', 'DAY_COMPLETED', 'CHAMPIONSHIP_CONCLUDED', 'RESET', 'SETUP'].includes(status)) {
      closePostLockDay1Modal();
    }
  }
}

// ==========================================
// AUTHORITATIVE ROLE & OVERLAY RESOLVER (FLOW-001)
// ==========================================
let lastObservedDay = null;
let lastObservedStatus = null;
let isDayCompletedMinimized = false;

function syncRoleOverlays(role, gameState) {
  if (!gameState) return;
  const status = gameState.status || 'SETUP';
  const pauseMode = gameState.pauseMode || 'VISIBLE_FROZEN';
  const currentDay = gameState.currentDay || 1;

  // Reset dayCompleted minimization when currentDay or status changes
  if (currentDay !== lastObservedDay || status !== lastObservedStatus) {
    dayCompletedDismissed = false;
    isDayCompletedMinimized = false;
    lastObservedDay = currentDay;
    lastObservedStatus = status;
  }

  const countdownOverlay = document.getElementById('countdownOverlay');
  const softPauseOverlay = document.getElementById('softPauseOverlay');
  const blackoutOverlay = document.getElementById('blackoutOverlay');
  const waitingRoomOverlay = document.getElementById('traderWaitingRoomOverlay');
  const dayCompletedOverlay = document.getElementById('traderDayCompletedOverlay');
  const readOnlyBanner = document.getElementById('traderReadOnlyConcludedBanner');

  // COUNTDOWN: 3-2-1 Hero Countdown takes absolute precedence
  if (status === 'COUNTDOWN') {
    if (countdownOverlay) countdownOverlay.classList.remove('hidden');
    if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
    if (blackoutOverlay) blackoutOverlay.classList.add('hidden');
    if (waitingRoomOverlay) waitingRoomOverlay.classList.add('hidden');
    if (dayCompletedOverlay) dayCompletedOverlay.classList.add('hidden');
    if (readOnlyBanner) readOnlyBanner.classList.add('hidden');
    return;
  } else {
    if (countdownOverlay && !gameState.activeCountdown) {
      countdownOverlay.classList.add('hidden');
    }
  }

  // TRADER VIEW OVERLAY RESOLUTION
  if (role === 'TRADER') {
    if (status === 'STANDBY' || status === 'SCHEDULED' || status === 'NOT_STARTED' || status === 'PRE_EVENT_COUNTDOWN') {
      if (waitingRoomOverlay) waitingRoomOverlay.classList.remove('hidden');
      if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');
      if (dayCompletedOverlay) dayCompletedOverlay.classList.add('hidden');
      if (readOnlyBanner) readOnlyBanner.classList.add('hidden');
    } else if (status === 'DAY_COMPLETED' || status === 'CHAMPIONSHIP_CONCLUDED') {
      if (waitingRoomOverlay) waitingRoomOverlay.classList.add('hidden');
      if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');

      if (!dayCompletedDismissed && !isDayCompletedMinimized) {
        if (dayCompletedOverlay) dayCompletedOverlay.classList.remove('hidden');
        if (readOnlyBanner) readOnlyBanner.classList.add('hidden');
      } else {
        if (dayCompletedOverlay) dayCompletedOverlay.classList.add('hidden');
        if (readOnlyBanner) readOnlyBanner.classList.remove('hidden');
      }
    } else if (status === 'PAUSED') {
      if (waitingRoomOverlay) waitingRoomOverlay.classList.add('hidden');
      if (dayCompletedOverlay) dayCompletedOverlay.classList.add('hidden');
      if (readOnlyBanner) readOnlyBanner.classList.add('hidden');
      if (pauseMode === 'BLACKOUT' || pauseMode === 'EMERGENCY_HALT') {
        if (blackoutOverlay) blackoutOverlay.classList.remove('hidden');
        if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
      } else {
        if (softPauseOverlay) softPauseOverlay.classList.remove('hidden');
        if (blackoutOverlay) blackoutOverlay.classList.add('hidden');
      }
    } else if (status === 'LIVE') {
      if (waitingRoomOverlay) waitingRoomOverlay.classList.add('hidden');
      if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');
      if (dayCompletedOverlay) dayCompletedOverlay.classList.add('hidden');
      if (readOnlyBanner) readOnlyBanner.classList.add('hidden');
    } else {
      // SETUP or RESET
      if (waitingRoomOverlay) waitingRoomOverlay.classList.add('hidden');
      if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');
      if (dayCompletedOverlay) dayCompletedOverlay.classList.add('hidden');
      if (readOnlyBanner) readOnlyBanner.classList.add('hidden');
    }
  }

  // PROJECTOR VIEW OVERLAY RESOLUTION
  if (role === 'PROJECTOR') {
    // Show blackout overlay for BLACKOUT or EMERGENCY_HALT pauseModes (includes legacy status='BLACKOUT')
    const isBlackoutMode = (status === 'PAUSED' || status === 'BLACKOUT') &&
      (pauseMode === 'BLACKOUT' || pauseMode === 'EMERGENCY_HALT');
    if (isBlackoutMode) {
      if (blackoutOverlay) blackoutOverlay.classList.remove('hidden');
    } else {
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');
    }
  }
}

let lastHostAutoRoutedStatus = null;
let lastClosingTickSecond = -1;

function handleGuidedHostAutoRouting(gs) {
  if (!gs) return;
  const curStatus = gs.status;

  // Final 10-second closing bell tension ticks during LIVE trading
  if (curStatus === 'LIVE' && !gs.isPaused) {
    const remSec = Math.max(0, (gs.dayDurationSeconds || 1800) - (gs.elapsedSeconds || 0));
    if (remSec <= 10 && remSec > 0 && remSec !== lastClosingTickSecond) {
      lastClosingTickSecond = remSec;
      if (typeof playInstitutionalSound === 'function') {
        playInstitutionalSound('countdown_tick');
      }
    }
  } else {
    lastClosingTickSecond = -1;
  }

  // Only auto-route the Host when gameState.status transitions
  if (currentRole === 'HOST' && curStatus !== lastHostAutoRoutedStatus) {
    const prevStatus = lastHostAutoRoutedStatus;
    lastHostAutoRoutedStatus = curStatus;

    if (prevStatus === 'SETUP' && (curStatus === 'STANDBY' || curStatus === 'LIVE' || curStatus === 'COUNTDOWN')) {
      if (typeof switchHostTab === 'function') switchHostTab('market');
    } else if (curStatus === 'WINNER_ANNOUNCEMENT') {
      if (typeof switchHostTab === 'function') switchHostTab('stage');
      if (typeof switchHostStageSubTab === 'function') switchHostStageSubTab('projector');
    }
  }
}

function handleStateUpdate(state) {
  if (!state) return;

  const gs = state.gameState || {};
  handleGuidedHostAutoRouting(gs);
  if (isLoggedIn && (currentRole === 'TRADER' || currentRole === 'PROJECTOR') && gs.activeNewsFlash && gs.activeNewsFlash.reactionEndEpochMs && Date.now() < gs.activeNewsFlash.reactionEndEpochMs) {
    const activeId = gs.activeNewsFlash.event_id || gs.activeNewsFlash.id || gs.activeNewsFlash.headline;
    const prevId = lastActiveBannerNews ? (lastActiveBannerNews.event_id || lastActiveBannerNews.id || lastActiveBannerNews.headline) : null;
    if (activeId && activeId !== prevId) {
      openBigBreakingNewsModal(gs.activeNewsFlash);
    }
  }
  const incomingEventId = gs.eventId || state.eventId;
  const incomingVersion = gs.stateVersion !== undefined ? gs.stateVersion : (state.stateVersion !== undefined ? state.stateVersion : 0);

  if (incomingEventId) {
    if (currentEventId !== null && incomingEventId !== currentEventId) {
      currentEventId = incomingEventId;
      currentEventStateVersion = incomingVersion;
      currentProjectorBoardPage = 1;
      cleanupProjectorPaginationTimers();
      const projBoard = document.getElementById('projSceneMarketBoard');
      if (projBoard) { for (let i = 0; i < 12; i++) { const sl = document.getElementById('projCardSlot_' + i); if (sl) sl.classList.add('hidden'); } }
    } else if (currentEventId === null) {
      currentEventId = incomingEventId;
      currentEventStateVersion = incomingVersion;
    }
  }

  // Stale update protection: drop late-arriving packets from older state versions
  if (currentEventId && incomingEventId === currentEventId && incomingVersion < currentEventStateVersion) {
    return;
  }
  if (incomingVersion > currentEventStateVersion) {
    currentEventStateVersion = incomingVersion;
  }

  latestState = state;
  autoCloseLifecycleModalsOnStateTransition(state);

  if (state.serverTimeMs) {
    serverClockOffsetMs = Date.now() - state.serverTimeMs;
  }

  // Sync custom Event Title across all views
  if (state.gameState && state.gameState.title) {
    document.title = state.gameState.title;
    const loginTitleEl = document.getElementById('loginEventTitle');
    if (loginTitleEl) loginTitleEl.textContent = state.gameState.title;
    const projTitleEl = document.getElementById('projEventTitleHeader');
    if (projTitleEl) projTitleEl.textContent = state.gameState.title;
    const presTitleEl = document.getElementById('presEventTitle');
    if (presTitleEl) presTitleEl.textContent = state.gameState.title;
  }

  // Synchronize Authoritative Resume Countdown if active on server
  if (state.gameState && state.gameState.activeCountdown) {
    const activeCdId = state.gameState.activeCountdown.countdownId || state.gameState.activeCountdown.id;
    if (!currentCountdownId || currentCountdownId !== activeCdId) {
      syncAuthoritativeCountdown(state.gameState.activeCountdown);
    }
  } else if (currentCountdownId) {
    cancelAuthoritativeCountdown();
  }

  // Deterministic Role Overlay Resolution (FLOW-001)
  syncRoleOverlays(currentRole, state.gameState);

  // Check if championship concluded and show podium (only if not dismissed by user or by server)
  const isPodiumDismissed = !!(window.podiumDismissedByUser || (state.gameState && state.gameState.podiumDismissed));
  if (state.gameState && state.gameState.isConcluded && state.gameState.winnerData && !isPodiumDismissed) {
    showWinnerPodium(state.gameState.winnerData, state.gameState.title);
  }

  // Authoritatively update login readiness banner
  updateLoginEventStatusBanner(state);

  // Authoritatively ensure #hostView is the single master shell (FLOW-002)
  if (currentRole === 'HOST') {
    const hostEl = document.getElementById('hostView');
    if (hostEl && hostEl.classList.contains('hidden')) {
      hostEl.classList.remove('hidden');
    }
    const setupEl = document.getElementById('eventSetupView');
    if (setupEl && !setupEl.classList.contains('hidden')) {
      setupEl.classList.add('hidden');
    }
  }

  if (currentRole === 'TRADER') renderTraderView(state);
  else if (currentRole === 'HOST') renderHostView(state);
  else if (currentRole === 'PROJECTOR') renderProjectorView(state);
  else if (currentRole === 'SOUND_CONSOLE') renderSoundConsoleView(state);
  else if (currentRole === 'WINNER_DISPLAY') renderWinnerPresentationView(state);

  // If full chart modal is open, keep updating it live
  if (currentSelectedTickerForChart && !document.getElementById('fullChartModal').classList.contains('hidden')) {
    updateFullChartModalData(currentSelectedTickerForChart);
  }

  // If trade modal is open, keep updating live prices
  if (currentTradeModalTicker && !document.getElementById('tradeModal').classList.contains('hidden')) {
    recalculateTradeModal();
  }
}

// ==========================================
// 4. STUDENT TRADER DESK RENDERER
// ==========================================
function switchTraderTab(tabName) {
  activeTraderTab = tabName;
  ['market', 'positions', 'trades'].forEach((t) => {
    const btn = document.getElementById(`tabBtn${t.charAt(0).toUpperCase() + t.slice(1)}`);
    const content = document.getElementById(`traderTabContent${t.charAt(0).toUpperCase() + t.slice(1)}`);
    if (btn) btn.className = t === tabName ? 'btn btn-sage' : 'btn btn-outline';
    if (content) {
      if (t === tabName) content.classList.remove('hidden');
      else content.classList.add('hidden');
    }
  });
}

function filterTraderStocks() {
  const searchInput = document.getElementById('traderStockSearch');
  const sectorSelect = document.getElementById('traderSectorFilter');
  const sortSelect = document.getElementById('traderSortFilter');
  const holdingsCheck = document.getElementById('traderHoldingsOnly');

  traderSearchTerm = (searchInput ? searchInput.value : '').toLowerCase().trim();
  traderSectorFilterVal = sectorSelect ? sectorSelect.value : 'ALL';
  traderSortFilterVal = sortSelect ? sortSelect.value : 'default';
  traderHoldingsOnlyVal = holdingsCheck ? holdingsCheck.checked : false;

  renderTraderSectorChips();

  if (latestState && currentRole === 'TRADER') {
    renderTraderView(latestState);
  }
}

function onTraderSectorSelect(sec) {
  traderSectorFilterVal = sec;
  const sectorSelect = document.getElementById('traderSectorFilter');
  if (sectorSelect) sectorSelect.value = sec;
  renderTraderSectorChips();
  if (typeof playInstitutionalSound === 'function') playInstitutionalSound('filter_tick');
  if (latestState && currentRole === 'TRADER') {
    renderTraderView(latestState);
  }
}

function clearTraderFilters() {
  const searchInput = document.getElementById('traderStockSearch');
  const sectorSelect = document.getElementById('traderSectorFilter');
  const sortSelect = document.getElementById('traderSortFilter');
  const holdingsCheck = document.getElementById('traderHoldingsOnly');

  if (searchInput) searchInput.value = '';
  if (sectorSelect) sectorSelect.value = 'ALL';
  if (sortSelect) sortSelect.value = 'default';
  if (holdingsCheck) holdingsCheck.checked = false;

  traderSearchTerm = '';
  traderSectorFilterVal = 'ALL';
  traderSortFilterVal = 'default';
  traderHoldingsOnlyVal = false;

  renderTraderSectorChips();

  if (latestState && currentRole === 'TRADER') {
    renderTraderView(latestState);
  }
}

function renderTraderSectorChips() {
  const container = document.getElementById('traderSectorChips');
  if (!container || !latestState || !latestState.companies) return;

  const activeCompanies = latestState.companies.filter((c) => c.isEnabled !== false);
  const sectors = ['ALL', ...new Set(activeCompanies.map((c) => c.sector).filter(Boolean))];

  // Dynamically populate sector dropdown if changed
  const sectorSelect = document.getElementById('traderSectorFilter');
  if (sectorSelect) {
    const existingOpts = Array.from(sectorSelect.options).map((o) => o.value);
    const isDifferent = existingOpts.length !== sectors.length || !sectors.every((s) => existingOpts.includes(s));
    if (isDifferent) {
      const currentVal = sectorSelect.value || traderSectorFilterVal;
      sectorSelect.innerHTML = `<option value="ALL">All Sectors</option>` +
        sectors.filter((s) => s !== 'ALL').map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
      sectorSelect.value = sectors.includes(currentVal) ? currentVal : 'ALL';
    }
  }

  // Render clickable pills
  container.innerHTML = sectors.map((sec) => {
    const isActive = traderSectorFilterVal === sec;
    const label = sec === 'ALL' ? 'All Stocks' : sec;
    return `
      <button type="button" onclick="onTraderSectorSelect('${escapeHtml(sec)}')" class="trader-chip ${isActive ? 'active' : ''}">
        ${escapeHtml(label)}
      </button>
    `;
  }).join('');
}

function dismissTraderDayCompleted() {
  dayCompletedDismissed = true;
  isDayCompletedMinimized = true;
  const overlay = document.getElementById('traderDayCompletedOverlay');
  if (overlay) overlay.classList.add('hidden');
  const banner = document.getElementById('traderReadOnlyConcludedBanner');
  if (banner) {
    banner.classList.remove('hidden');
    const curDay = latestState?.gameState?.currentDay || 1;
    const bannerTitle = document.getElementById('traderReadOnlyBannerTitle');
    const bannerSub = document.getElementById('traderReadOnlyBannerSub');
    if (bannerTitle) bannerTitle.textContent = `🔒 Day ${curDay} Trading Concluded • Read-Only Mode`;
    if (bannerSub) bannerSub.textContent = 'Portfolios and past order history remain available below. Order execution and liquidation are disabled.';
    const btnReopen = document.getElementById('btnReopenDaySummary');
    if (btnReopen) {
      btnReopen.textContent = '📊 Re-open Day ' + curDay + ' Official Standings';
    }
  }
}

function showTraderDayCompleted() {
  dayCompletedDismissed = false;
  isDayCompletedMinimized = false;
  const overlay = document.getElementById('traderDayCompletedOverlay');
  if (overlay) overlay.classList.remove('hidden');
  const banner = document.getElementById('traderReadOnlyConcludedBanner');
  if (banner) banner.classList.add('hidden');
  if (latestState) {
    renderTraderDayCompletedLeaderboard(latestState);
  }
}

function reopenTraderDayCompleted() {
  showTraderDayCompleted();
}

function renderTraderDayCompletedLeaderboard(state) {
  const container = document.getElementById('traderDayCompletedLeaderboardList');
  if (!container) return;
  const gs = state.gameState;
  const curDay = gs ? gs.currentDay : 1;
  const snapshot = (gs && gs.dailyLeaderboards && gs.dailyLeaderboards[`day_${curDay}`]) || null;
  const rankings = (snapshot && snapshot.rankings && snapshot.rankings.length > 0)
    ? snapshot.rankings
    : (state.leaderboard || []);
  const myTeamId = state.portfolio ? state.portfolio.id : null;

  if (!rankings || rankings.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 13px; padding: 16px;">Auditing Day ${curDay} standings...</div>`;
    return;
  }

  // Individual Student Desk Privacy: Find student team only
  const myIndex = rankings.findIndex((team) => (team.teamId === myTeamId) || (team.id === myTeamId));
  const myTeam = myIndex >= 0 ? rankings[myIndex] : null;
  const rank = myTeam ? (myTeam.rank || (myIndex + 1)) : 1;
  const totalTeams = rankings.length;

  const dayOpenVal = myTeam && myTeam.dayOpeningValuation !== undefined
    ? myTeam.dayOpeningValuation
    : (myTeam && myTeam.dayOpeningPortfolioValue !== undefined ? myTeam.dayOpeningPortfolioValue : (state.portfolio?.startingCash || gs?.startingCash || 500000));
  const closingWorth = myTeam && myTeam.netWorth !== undefined
    ? myTeam.netWorth
    : (myTeam && myTeam.closingPortfolioValue !== undefined ? myTeam.closingPortfolioValue : (state.portfolio?.netWorth || 500000));
  const dayPnl = myTeam && myTeam.dailyPnl !== undefined
    ? myTeam.dailyPnl
    : (myTeam && myTeam.dayPnl !== undefined ? myTeam.dayPnl : (closingWorth - dayOpenVal));
  const retVal = myTeam && myTeam.dailyReturnPct !== undefined
    ? myTeam.dailyReturnPct
    : (myTeam && myTeam.dayReturnPercent !== undefined ? myTeam.dayReturnPercent : (dayOpenVal > 0 ? (dayPnl / dayOpenVal) * 100 : 0));

  const intensity = getMovementIntensity(retVal);
  const pnlFormatted = `${dayPnl >= 0 ? '+' : ''}${formatINR(dayPnl)}`;
  const netWorthFormatted = formatINR(closingWorth);
  const retPct = `${retVal >= 0 ? '+' : ''}${retVal.toFixed(2)}%`;

  const teamNameEl = document.getElementById('traderDeskAuditTeamName');
  if (teamNameEl) teamNameEl.textContent = state.portfolio ? state.portfolio.name : (myTeam?.teamName || myTeam?.name || `Team ${rank}`);

  const rankEl = document.getElementById('traderDayCompletedRank');
  if (rankEl) rankEl.textContent = `#${rank}`;

  const totalTeamsEl = document.getElementById('traderDayCompletedTotalTeams');
  if (totalTeamsEl) totalTeamsEl.textContent = `of ${totalTeams} Teams`;

  const openValEl = document.getElementById('traderDayCompletedOpenVal');
  if (openValEl) openValEl.textContent = formatINR(dayOpenVal);

  const netWorthEl = document.getElementById('traderDayCompletedNetWorth');
  if (netWorthEl) netWorthEl.textContent = netWorthFormatted;

  const pnlEl = document.getElementById('traderDayCompletedPnl');
  if (pnlEl) {
    pnlEl.textContent = pnlFormatted;
    pnlEl.className = intensity.textClass;
  }

  const retEl = document.getElementById('traderDayCompletedReturn');
  if (retEl) {
    retEl.textContent = retPct;
    retEl.className = intensity.textClass;
  }

  if (container) container.innerHTML = '';
}

let traderWaitingRoomTickerHandle = null;
function ensureTraderWaitingRoomTicker() {
  if (traderWaitingRoomTickerHandle) return;
  traderWaitingRoomTickerHandle = setInterval(() => {
    if (!latestState || !latestState.gameState) return;
    const gs = latestState.gameState;
    const isPreEvent = gs.status === 'SCHEDULED' ||
      gs.status === 'PRE_EVENT_COUNTDOWN' ||
      gs.status === 'NOT_STARTED' ||
      (gs.elapsedSeconds === 0 && gs.status !== 'LIVE');
    if (!isPreEvent) {
      clearInterval(traderWaitingRoomTickerHandle);
      traderWaitingRoomTickerHandle = null;
      const wrOverlay = document.getElementById('traderWaitingRoomOverlay');
      if (wrOverlay) wrOverlay.classList.add('hidden');
      return;
    }
    if (!gs.scheduledStartTime) return;
    const targetMs = new Date(gs.scheduledStartTime).getTime();
    if (isNaN(targetMs)) return;
    const remainingMs = Math.max(0, targetMs - (Date.now() - (serverClockOffsetMs || 0)));
    const remSec = Math.floor(remainingMs / 1000);
    const hrs = Math.floor(remSec / 3600);
    const mins = Math.floor((remSec % 3600) / 60);
    const secs = remSec % 60;
    const formatted = hrs > 0
      ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const timerDisplay = document.getElementById('waitingRoomTimerDisplay');
    if (timerDisplay) timerDisplay.textContent = formatted;

    const dualVal = document.getElementById('traderDualTimerValue');
    if (dualVal) dualVal.textContent = formatted;

    const timerNote = document.getElementById('waitingRoomTimerNote');
    if (timerNote) {
      if (remSec <= 5 && remSec > 0) {
        timerNote.innerHTML = `<span style="color: #059669; font-weight: 800; font-size: 15px;">🚀 Stand by! Floor opening bell in ${remSec}s...</span>`;
      } else if (remSec === 0) {
        timerNote.innerHTML = `<span style="color: #059669; font-weight: 800; font-size: 15px;">🔔 Opening bells ringing! Market is launching...</span>`;
      }
    }
  }, 250);
}

function renderTraderView(state) {
  const { gameState, companies, portfolio, teamTrades } = state;
  if (!gameState || !companies) return;

  document.getElementById('traderDayBadge').textContent = `DAY ${gameState.currentDay} / ${gameState.totalDays}`;
  document.getElementById('traderClock').textContent = formatMMSS(gameState.elapsedSeconds);

  const isTournamentComplete = !!(gameState.isConcluded ||
    gameState.status === 'COMPLETED' ||
    gameState.status === 'CHAMPIONSHIP_CONCLUDED' ||
    gameState.status === 'FINAL_ANALYSIS');

  const isWinnerCeremony = (gameState.presentationState && gameState.presentationState.active) ||
    (gameState.projectorState && gameState.projectorState.isWinnerActive);

  const statusEl = document.getElementById('traderMarketStatus');
  if (isWinnerCeremony) {
    statusEl.textContent = '👑 AWARDS CEREMONY LIVE';
    statusEl.className = 'badge badge-champagne';
    statusEl.style.cursor = 'default';
    statusEl.onclick = null;
  } else if (isTournamentComplete) {
    statusEl.textContent = '🏆 ALL SESSIONS COMPLETED';
    statusEl.className = 'badge badge-champagne';
    statusEl.style.cursor = 'pointer';
    statusEl.title = 'Click to view final audited rankings';
    statusEl.onclick = () => {
      dayCompletedDismissed = false;
      const overlay = document.getElementById('traderDayCompletedOverlay');
      if (overlay) overlay.classList.remove('hidden');
    };
  } else if (gameState.status === 'DAY_COMPLETED') {
    statusEl.textContent = `DAY ${gameState.currentDay} COMPLETED`;
    statusEl.className = 'badge badge-champagne';
    statusEl.style.cursor = 'pointer';
    statusEl.title = 'Click to reopen Day Concluded Standings';
    statusEl.onclick = () => {
      dayCompletedDismissed = false;
      const overlay = document.getElementById('traderDayCompletedOverlay');
      if (overlay) overlay.classList.remove('hidden');
    };
  } else if (gameState.status === 'STANDBY') {
    statusEl.textContent = `DAY ${gameState.currentDay} STANDBY`;
    statusEl.className = 'badge badge-champagne';
    statusEl.style.cursor = 'default';
    statusEl.onclick = null;
  } else if (gameState.isPaused) {
    statusEl.textContent = 'MARKET PAUSED';
    statusEl.className = 'badge badge-paused';
    statusEl.style.cursor = 'default';
    statusEl.onclick = null;
  } else {
    statusEl.textContent = 'ACTIVE TRADING';
    statusEl.className = 'badge badge-active';
    statusEl.style.cursor = 'default';
    statusEl.onclick = null;
  }

  // Dual Timer & Waiting Room Logic
  const waitingRoomOverlay = document.getElementById('traderWaitingRoomOverlay');
  const dayCompletedOverlay = document.getElementById('traderDayCompletedOverlay');
  const dualTimerLabel = document.getElementById('traderDualTimerLabel');
  const dualTimerValue = document.getElementById('traderDualTimerValue');
  const dualTimerWrap = document.getElementById('traderDualTimerWrap');
  const softPauseOverlay = document.getElementById('softPauseOverlay');
  const blackoutOverlay = document.getElementById('blackoutOverlay');

  // Handle Dedicated Day Completed Modal for Traders
  if (gameState.status === 'DAY_COMPLETED' && !isTournamentComplete) {
    if (dayCompletedOverlay && !dayCompletedDismissed) {
      dayCompletedOverlay.classList.remove('hidden');
      const badge = document.getElementById('traderDayCompletedBadge');
      const title = document.getElementById('traderDayCompletedTitle');
      const sub = document.getElementById('traderDayCompletedSubtitle');
      const netWorthEl = document.getElementById('traderDayCompletedNetWorth');
      const pnlEl = document.getElementById('traderDayCompletedPnl');
      const rankEl = document.getElementById('traderDayCompletedRank');
      const waitTitle = document.getElementById('traderDayCompletedWaitTitle');
      const waitDesc = document.getElementById('traderDayCompletedWaitDesc');

      if (badge) badge.textContent = gameState.currentDay < gameState.totalDays ? `DAY ${gameState.currentDay} COMPLETED` : 'ALL TRADING DAYS COMPLETED';
      if (title) title.textContent = gameState.currentDay < gameState.totalDays ? `Day ${gameState.currentDay} Concluded` : 'Championship Final Round Concluded';
      if (sub) sub.textContent = gameState.currentDay < gameState.totalDays
        ? `Trading session completed successfully. All student portfolios audited and locked.`
        : `Championship final round completed! Stand by for the official winner presentation on stage.`;

      if (portfolio) {
        if (netWorthEl) netWorthEl.textContent = formatINR(portfolio.netWorth);
        const dayBaseline = portfolio.dayOpeningPortfolioValue ?? portfolio.startingCash ?? gameState.startingCash ?? 500000;
        const dayPnl = portfolio.netWorth - dayBaseline;
        if (pnlEl) {
          pnlEl.textContent = `${dayPnl >= 0 ? '+' : ''}${formatINR(dayPnl)}`;
          pnlEl.className = dayPnl >= 0 ? 'price-up' : 'price-down';
        }
        if (rankEl && latestState.leaderboard) {
          const myIdx = latestState.leaderboard.findIndex((t) => t.id === portfolio.id);
          if (myIdx !== -1) rankEl.textContent = `#${myIdx + 1}`;
        }
      }

      if (waitTitle && waitDesc) {
        if (gameState.currentDay < gameState.totalDays) {
          waitTitle.textContent = 'Waiting for the host';
          waitDesc.textContent = `The next trading day has not started yet. All portfolios and cash carry forward seamlessly to Day ${gameState.currentDay + 1}.`;
        } else {
          waitTitle.textContent = 'Final Results Audited';
          waitDesc.textContent = 'All competition trading days are complete. The host is preparing the final results and stage winner announcement. Please remain on this screen.';
        }
      }

      renderTraderDayCompletedLeaderboard(state);
    }
    if (dualTimerLabel) dualTimerLabel.textContent = gameState.currentDay < gameState.totalDays ? 'SESSION:' : 'CHAMPIONSHIP:';
    if (dualTimerValue) dualTimerValue.textContent = 'COMPLETED';
    if (dualTimerWrap) {
      dualTimerWrap.style.background = 'rgba(180, 154, 112, 0.12)';
      dualTimerWrap.style.borderColor = 'rgba(180, 154, 112, 0.35)';
    }
  } else {
    if (dayCompletedOverlay) dayCompletedOverlay.classList.add('hidden');
    dayCompletedDismissed = false;
  }

  // Pre-event or tournament-complete lobby management
  const isPreEventTrader = !isTournamentComplete && (
    gameState.status === 'SCHEDULED' ||
    gameState.status === 'PRE_EVENT_COUNTDOWN' ||
    gameState.status === 'STANDBY' ||
    gameState.status === 'NOT_STARTED' ||
    (gameState.elapsedSeconds === 0 && gameState.status !== 'LIVE' && gameState.status !== 'COUNTDOWN')
  );

  if (isTournamentComplete) {
    // Show clean spectator lobby for completed tournament
    if (waitingRoomOverlay) {
      waitingRoomOverlay.classList.remove('hidden');
      if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');

      const wrTitle = document.getElementById('waitingRoomTitle');
      const wrSub = document.getElementById('waitingRoomSubtitle');
      const wrTeam = document.getElementById('waitingRoomTeamName');
      const wrCash = document.getElementById('waitingRoomCash');
      const wrRound = document.getElementById('waitingRoomRound');
      const wrStatusText = document.getElementById('waitingRoomStatusText');
      const wrTimeDisplay = document.getElementById('waitingRoomScheduledTimeDisplay');
      const wrTimerDisplay = document.getElementById('waitingRoomTimerDisplay');
      const wrTimerNote = document.getElementById('waitingRoomTimerNote');

      if (wrTitle) wrTitle.textContent = gameState.title || 'The Trading Floor Championship';
      if (wrSub) wrSub.textContent = 'Competition Trading Concluded • Audited Standings Finalized';
      if (wrTeam && portfolio) wrTeam.textContent = portfolio.name;
      if (wrCash) wrCash.textContent = formatINR(portfolio ? (portfolio.cash || gameState.startingCash || 500000) : (gameState.startingCash || 500000));
      if (wrRound) wrRound.textContent = `All ${gameState.totalDays} of ${gameState.totalDays} Days Completed`;

      if (isWinnerCeremony) {
        if (wrStatusText) wrStatusText.textContent = '👑 STAGE CEREMONY IN PROGRESS 👑';
        if (wrTimeDisplay) wrTimeDisplay.textContent = 'Watch the auditorium projector for the official awards reveal!';
        if (wrTimerDisplay) wrTimerDisplay.textContent = 'CEREMONY';
        if (wrTimerNote) wrTimerNote.textContent = 'The host is currently revealing the top performers, bronze, silver, and grand champion live on the stage projector.';
      } else if (gameState.isConcluded && gameState.winnerData) {
        if (wrStatusText) wrStatusText.textContent = '🏆 COMPETITION COMPLETE — WINNERS ANNOUNCED 🏆';
        if (wrTimeDisplay) wrTimeDisplay.textContent = 'Championship awards have been announced on the main stage.';
        if (wrTimerDisplay) wrTimerDisplay.textContent = 'COMPLETED';
        if (wrTimerNote) wrTimerNote.textContent = 'Thank you for competing. Final performance standings, trade audits, and certificates are permanently recorded.';
      } else {
        if (wrStatusText) wrStatusText.textContent = '🏆 FINAL RESULTS — WINNER ANNOUNCEMENT PENDING 🏆';
        if (wrTimeDisplay) wrTimeDisplay.textContent = 'All trading rounds completed. Portfolios and trade ledgers are locked.';
        if (wrTimerDisplay) wrTimerDisplay.textContent = 'AUDITED';
        if (wrTimerNote) wrTimerNote.textContent = 'All trading days are complete. The host is preparing the final results and stage winner announcement. Please remain on this screen.';
      }

      if (dualTimerLabel) dualTimerLabel.textContent = 'CHAMPIONSHIP:';
      if (dualTimerValue) dualTimerValue.textContent = 'CONCLUDED';
      if (dualTimerWrap) {
        dualTimerWrap.style.background = 'rgba(180, 154, 112, 0.12)';
        dualTimerWrap.style.borderColor = 'rgba(180, 154, 112, 0.35)';
      }
    }
  } else if (isPreEventTrader && gameState.status !== 'DAY_COMPLETED') {
    if (waitingRoomOverlay) {
      waitingRoomOverlay.classList.remove('hidden');
      if (softPauseOverlay) softPauseOverlay.classList.add('hidden');
      if (blackoutOverlay) blackoutOverlay.classList.add('hidden');

      const wrTitle = document.getElementById('waitingRoomTitle');
      const wrSub = document.getElementById('waitingRoomSubtitle');
      const wrTeam = document.getElementById('waitingRoomTeamName');
      const wrCash = document.getElementById('waitingRoomCash');
      const wrRound = document.getElementById('waitingRoomRound');
      const wrStatusText = document.getElementById('waitingRoomStatusText');
      const wrTimeDisplay = document.getElementById('waitingRoomScheduledTimeDisplay');
      const wrTimerDisplay = document.getElementById('waitingRoomTimerDisplay');
      const wrTimerNote = document.getElementById('waitingRoomTimerNote');

      if (wrTitle) wrTitle.textContent = gameState.title || 'The Trading Floor Championship';
      if (wrSub) wrSub.textContent = gameState.subtitle || `${gameState.institution || 'Gujarat Technological University'} • Official Trading Terminal`;
      if (wrTeam && portfolio) wrTeam.textContent = portfolio.name;
      if (wrCash) wrCash.textContent = formatINR(portfolio ? (portfolio.cash || gameState.startingCash || 500000) : (gameState.startingCash || 500000));
      if (wrRound) wrRound.textContent = `Day ${gameState.currentDay} of ${gameState.totalDays}`;

      if (gameState.scheduledStartTime) {
        const schDate = new Date(gameState.scheduledStartTime);
        const timeStr = formatClock12H(schDate, true);
        if (wrStatusText) wrStatusText.textContent = '⏳ Official Market Opening Countdown';
        if (wrTimeDisplay) wrTimeDisplay.textContent = `Scheduled Opening: ${timeStr} (Local Time)`;

        const remainingMs = Math.max(0, schDate.getTime() - Date.now());
        const remSec = Math.floor(remainingMs / 1000);
        const hrs = Math.floor(remSec / 3600);
        const mins = Math.floor((remSec % 3600) / 60);
        const secs = remSec % 60;
        const formatted = hrs > 0
          ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
          : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        if (wrTimerDisplay) {
          wrTimerDisplay.textContent = formatted;
        }

        if (wrTimerNote) {
          if (remSec <= 5 && remSec > 0) {
            wrTimerNote.innerHTML = `<span style="color: #059669; font-weight: 800; font-size: 15px;">🚀 Stand by! Floor opening bell in ${remSec}s...</span>`;
          } else if (remSec === 0) {
            wrTimerNote.innerHTML = `<span style="color: #059669; font-weight: 800; font-size: 15px;">🔔 Opening bells ringing! Market is launching now...</span>`;
          } else {
            wrTimerNote.textContent = 'Trading desks and all selected stocks will unlock automatically when timer reaches zero.';
          }
        }

        if (dualTimerLabel) dualTimerLabel.textContent = 'OPENS IN:';
        if (dualTimerValue) dualTimerValue.textContent = formatted;
        if (dualTimerWrap) {
          dualTimerWrap.style.background = 'rgba(217, 119, 6, 0.1)';
          dualTimerWrap.style.borderColor = 'rgba(217, 119, 6, 0.3)';
        }

        ensureTraderWaitingRoomTicker();
      } else {
        const isDayStandby = gameState.currentDay > 1;
        if (wrStatusText) wrStatusText.textContent = isDayStandby ? `★ Day ${gameState.currentDay} Standby Lobby ★` : '★ Pre-Market Lobby & Desk Briefing ★';
        if (wrTimeDisplay) wrTimeDisplay.textContent = isDayStandby ? `Day ${gameState.currentDay} • Waiting for Host to Open Floor` : 'Awaiting Host Event Schedule / Launch Signal';
        if (wrTimerDisplay) wrTimerDisplay.textContent = 'STANDBY';
        if (wrTimerNote) wrTimerNote.textContent = isDayStandby
          ? `Day ${gameState.currentDay - 1} completed! Your portfolio and cash have carried forward. Please stand by, the host will launch Day ${gameState.currentDay} shortly.`
          : 'Your trading terminal is connected and verified. Review your desk parameters and stand by for host launch.';
        if (dualTimerLabel) dualTimerLabel.textContent = 'STATUS:';
        if (dualTimerValue) dualTimerValue.textContent = 'STANDBY';
      }
    }
  } else {
    if (waitingRoomOverlay) waitingRoomOverlay.classList.add('hidden');
    if (dualTimerLabel) dualTimerLabel.textContent = 'CLOSES IN:';
    if (dualTimerValue) {
      const remainingSec = Math.max(0, (gameState.dayDurationSeconds || 1800) - gameState.elapsedSeconds);
      dualTimerValue.textContent = formatMMSS(remainingSec);
    }
    if (dualTimerWrap) {
      dualTimerWrap.style.background = 'rgba(33, 134, 83, 0.08)';
      dualTimerWrap.style.borderColor = 'rgba(33, 134, 83, 0.25)';
    }
  }

  if (portfolio) {
    document.getElementById('traderTeamName').textContent = portfolio.name.toUpperCase();
    const membersDisplay = document.getElementById('traderTeamMembersDisplay');
    if (membersDisplay) {
      membersDisplay.textContent = portfolio.members ? `Members: ${portfolio.members}` : '';
    }

    const deskPill = document.getElementById('traderDeskPill');
    if (deskPill) {
      deskPill.textContent = `💼 TRADING DESK • ${portfolio.name.toUpperCase()}`;
    }

    // Top ribbon values
    document.getElementById('traderCash').textContent = formatINR(portfolio.cash);
    document.getElementById('traderEquity').textContent = formatINR(portfolio.holdingsValue);
    document.getElementById('traderNetWorth').textContent = formatINR(portfolio.netWorth);

    const retEl = document.getElementById('traderReturnPct');
    const isUp = portfolio.pnlPct >= 0;
    retEl.textContent = `${isUp ? '+' : ''}${portfolio.pnlPct.toFixed(2)}%`;
    retEl.className = `metric-value ${isUp ? 'price-up' : 'price-down'}`;

    // 4-Card Beginner-Friendly Hero Summary Cards
    const heroCash = document.getElementById('heroCashInHand');
    if (heroCash) heroCash.textContent = formatINR(portfolio.cash);

    const heroShares = document.getElementById('heroMoneyInvested');
    if (heroShares) heroShares.textContent = formatINR(portfolio.holdingsValue);

    const heroWorth = document.getElementById('heroTotalTeamWorth');
    if (heroWorth) heroWorth.textContent = formatINR(portfolio.netWorth);

    const heroPill = document.getElementById('heroPerformancePill');
    const heroSub = document.getElementById('heroPerformanceSubtext');
    const heroIconBox = document.getElementById('heroProfitLossIconBox');
    const heroCard = document.getElementById('heroProfitLossCard');

    const startCash = gameState.startingCash || 500000;
    const totalPnL = portfolio.netWorth - startCash;
    const isZero = Math.abs(totalPnL) < 1;
    const isProfit = totalPnL > 0;
    const pnlPct = startCash > 0 ? (totalPnL / startCash) * 100 : 0;

    if (heroPill) {
      if (isZero) {
        heroPill.textContent = '₹0.00 (+0.00%)';
        heroPill.className = 'val-neutral';
        if (heroSub) heroSub.textContent = 'Break-even vs starting cash';
        if (heroIconBox) heroIconBox.className = 'hero-icon-box hero-icon-blue';
        if (heroCard) heroCard.style.borderLeft = '4px solid #2563EB';
      } else if (isProfit) {
        heroPill.textContent = `+${formatINR(totalPnL)} (+${pnlPct.toFixed(2)}%)`;
        heroPill.className = 'val-profit';
        if (heroSub) heroSub.textContent = 'Net profit earned today 📈';
        if (heroIconBox) heroIconBox.className = 'hero-icon-box hero-icon-green';
        if (heroCard) heroCard.style.borderLeft = '4px solid #16A34A';
      } else {
        heroPill.textContent = `-${formatINR(Math.abs(totalPnL))} (${pnlPct.toFixed(2)}%)`;
        heroPill.className = 'val-loss';
        if (heroSub) heroSub.textContent = 'Current drawdown (manage risk) 📉';
        if (heroIconBox) heroIconBox.className = 'hero-icon-box hero-icon-red';
        if (heroCard) heroCard.style.borderLeft = '4px solid #DC2626';
      }
    }

    // Render Real-Time Market & Sector Indices Ticker Strip
    const traderIndicesData = state.marketIndices || (state.gameState && state.gameState.marketIndices) || calculateClientIndices(companies);
    renderAllIndicesBars(traderIndicesData);

    // Update team equity timeline history
    if (!teamEquityHistory.length || teamEquityHistory[teamEquityHistory.length - 1].time !== gameState.elapsedSeconds) {
      teamEquityHistory.push({ time: gameState.elapsedSeconds, netWorth: portfolio.netWorth });
      if (teamEquityHistory.length > 400) teamEquityHistory.shift();
    }
    if (window.drawPortfolioEquityCurve && document.getElementById('traderEquityCanvas')) {
      const startCash = gameState.startingCash || 500000;
      drawPortfolioEquityCurve('traderEquityCanvas', teamEquityHistory, { startingCash: startCash });
    }

    // Render Tab 2: Positions Table & Asset Allocation
    const positionsTbody = document.getElementById('traderPositionsTbody');
    const activePositions = companies.filter((c) => (portfolio.holdings[c.ticker] || 0) > 0);

    const cashInHand = portfolio.cash || 0;
    let totalStockValuation = 0;
    activePositions.forEach((s) => {
      totalStockValuation += (portfolio.holdings[s.ticker] || 0) * s.currentPrice;
    });
    const totalPortfolioVal = cashInHand + totalStockValuation;

    const elPosCash = document.getElementById('posCashInHand');
    if (elPosCash) elPosCash.textContent = formatINR(cashInHand);
    const elPosStock = document.getElementById('posStockValuation');
    if (elPosStock) elPosStock.textContent = formatINR(totalStockValuation);
    const elPosTotal = document.getElementById('posTotalNetWorth');
    if (elPosTotal) elPosTotal.textContent = formatINR(totalPortfolioVal);

    const btnLiquidate = document.getElementById('btnLiquidateAll');
    const isTradeActionAllowed = gameState.status === 'LIVE' && !gameState.isPaused && !gameState.isConcluded && gameState.status !== 'DAY_COMPLETED';
    if (btnLiquidate) {
      if (!isTradeActionAllowed) {
        btnLiquidate.disabled = true;
        btnLiquidate.style.opacity = '0.45';
        btnLiquidate.style.cursor = 'not-allowed';
        btnLiquidate.title = gameState.status === 'DAY_COMPLETED' ? 'Trading concluded for today (Read-Only Mode)' : 'Trading is currently closed or paused';
      } else if (activePositions.length === 0) {
        btnLiquidate.disabled = true;
        btnLiquidate.style.opacity = '0.45';
        btnLiquidate.style.cursor = 'not-allowed';
        btnLiquidate.title = 'No active shares held in portfolio to liquidate';
      } else {
        btnLiquidate.disabled = false;
        btnLiquidate.style.opacity = '1';
        btnLiquidate.style.cursor = 'pointer';
        btnLiquidate.title = `Sell all ${activePositions.length} active positions into 100% Cash in Hand`;
      }
    }

    if (activePositions.length === 0) {
      positionsTbody.innerHTML = `<tr><td colspan="7" style="padding: 16px; text-align: center; color: var(--text-muted); font-style: italic;">No shares currently held in portfolio. Use the Market Trading Desk to place buy orders.</td></tr>`;
    } else {
      positionsTbody.innerHTML = activePositions.map((stock) => {
        const qty = portfolio.holdings[stock.ticker] || 0;
        const avgCost = portfolio.avgBuyPrice[stock.ticker] || 0;
        const totalInvested = qty * avgCost;
        const currentVal = qty * stock.currentPrice;
        const pnl = currentVal - totalInvested;
        const pnlPct = totalInvested > 0 ? (pnl / totalInvested) * 100 : 0;
        const isPos = pnl >= 0;

        return `
          <tr style="border-bottom: 1px solid var(--subtle-border);">
            <td style="padding: 10px;">
              <strong style="color: var(--text-forest);">${stock.ticker}</strong>
              <div style="font-size: 11px; color: var(--text-muted);">${stock.name}</div>
            </td>
            <td style="padding: 10px; font-weight: 700;">${qty}</td>
            <td style="padding: 10px;">₹${avgCost.toFixed(2)}</td>
            <td style="padding: 10px; font-weight: 700;">₹${stock.currentPrice.toFixed(2)}</td>
            <td style="padding: 10px; text-align: right; font-weight: 800;">₹${currentVal.toFixed(2)}</td>
            <td style="padding: 10px; text-align: right; font-weight: 700;" class="${isPos ? 'price-up' : 'price-down'}">
              ${isPos ? '+' : ''}₹${pnl.toFixed(2)} (${isPos ? '+' : ''}${pnlPct.toFixed(2)}%)
            </td>
            <td style="padding: 10px; text-align: center;">
              <div style="display: flex; gap: 6px; justify-content: center; align-items: center;">
                <button onclick="openTradeModal('${stock.ticker}')" class="btn btn-outline" style="padding: 4px 10px; font-size: 11px;">
                  Trade
                </button>
                <button onclick="quickSellAllStock('${stock.ticker}', ${qty})" class="btn btn-outline" style="padding: 4px 8px; font-size: 11px; color: #DC2626; border-color: #FCA5A5; background: #FEF2F2; font-weight: 700;" title="Instantly sell all ${qty} shares of ${stock.ticker}">
                  ⚡ Sell All (${qty})
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    // Render Tab 3: Trade Order History Table
    const tradesTbody = document.getElementById('traderTradesTbody');
    if (!teamTrades || teamTrades.length === 0) {
      tradesTbody.innerHTML = `<tr><td colspan="10" style="padding: 16px; text-align: center; color: var(--text-muted); font-style: italic;">No executed trades recorded yet.</td></tr>`;
    } else {
      tradesTbody.innerHTML = teamTrades.map((tr) => `
        <tr style="border-bottom: 1px solid var(--subtle-border);">
          <td style="padding: 8px;">#${tr.seq}</td>
          <td style="padding: 8px;">${tr.timestamp}</td>
          <td style="padding: 8px;">Day ${tr.day}</td>
          <td style="padding: 8px;">
            <span class="badge ${tr.type === 'BUY' ? 'badge-active' : 'badge-paused'}" style="font-size: 10px; padding: 2px 6px;">
              ${tr.type}
            </span>
          </td>
          <td style="padding: 8px; font-weight: 700;">${tr.ticker}</td>
          <td style="padding: 8px; text-align: right;">${tr.quantity}</td>
          <td style="padding: 8px; text-align: right;">₹${tr.price.toFixed(2)}</td>
          <td style="padding: 8px; text-align: right;">₹${tr.grossValue.toFixed(2)}</td>
          <td style="padding: 8px; text-align: right; color: var(--text-muted);">₹${tr.fee.toFixed(2)}</td>
          <td style="padding: 8px; text-align: right; font-weight: 700;">₹${tr.cashAfter.toFixed(2)}</td>
        </tr>
      `).join('');
    }
  }

  // Ensure sector chips and dropdown stay synced with enabled universe
  renderTraderSectorChips();

  // Filter companies for Tab 1 Grid (Ensure disabled shares are never shown)
  let filteredCompanies = companies.filter((stock) => {
    if (stock.isEnabled === false) return false;
    const matchesSearch = stock.ticker.toLowerCase().includes(traderSearchTerm) ||
      stock.name.toLowerCase().includes(traderSearchTerm);
    const matchesSector = traderSectorFilterVal === 'ALL' || stock.sector === traderSectorFilterVal;
    const heldQty = portfolio ? (portfolio.holdings[stock.ticker] || 0) : 0;
    const matchesHoldings = !traderHoldingsOnlyVal || heldQty > 0;
    return matchesSearch && matchesSector && matchesHoldings;
  });

  // Apply Multi-Metric Sorting
  const chgPctVal = (s) => s.dayOpenPrice > 0 ? ((s.currentPrice - s.dayOpenPrice) / s.dayOpenPrice) * 100 : 0;
  const holdingVal = (s) => (portfolio ? (portfolio.holdings[s.ticker] || 0) : 0) * s.currentPrice;

  if (traderSortFilterVal === 'gainers') {
    filteredCompanies.sort((a, b) => chgPctVal(b) - chgPctVal(a));
  } else if (traderSortFilterVal === 'losers') {
    filteredCompanies.sort((a, b) => chgPctVal(a) - chgPctVal(b));
  } else if (traderSortFilterVal === 'priceHigh') {
    filteredCompanies.sort((a, b) => b.currentPrice - a.currentPrice);
  } else if (traderSortFilterVal === 'priceLow') {
    filteredCompanies.sort((a, b) => a.currentPrice - b.currentPrice);
  } else if (traderSortFilterVal === 'value') {
    filteredCompanies.sort((a, b) => holdingVal(b) - holdingVal(a));
  }

  const grid = document.getElementById('traderTabContentMarket');
  if (filteredCompanies.length === 0) {
    grid.innerHTML = `
      <div class="luxury-card" style="grid-column: 1 / -1; padding: 48px 24px; text-align: center; color: var(--text-muted); border-radius: var(--radius-md);">
        <div style="margin-bottom: 10px;">${renderSvgIcon('search', 'tf-icon-muted', '36px')}</div>
        <h3 style="font-size: 18px; color: var(--text-forest); margin-bottom: 6px; font-weight: 800;">No stocks match your filters</h3>
        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 18px;">Try searching for another company or clear your sector/holdings filter.</p>
        <button onclick="clearTraderFilters()" class="btn btn-outline" style="padding: 7px 18px; font-size: 12px; font-weight: 700;">
          Clear All Filters
        </button>
      </div>
    `;
  } else {

    const currentTickersKey = filteredCompanies.map(c => c.ticker).join(',');
    if (grid.dataset.renderedTickers !== currentTickersKey) {
      grid.dataset.renderedTickers = currentTickersKey;
      grid.innerHTML = filteredCompanies.map((stock) => renderSingleStockCardHTML(stock, portfolio, gameState)).join('');
    } else {
      // In-place DOM update (v4.0 UI-01: zero teardown / 60fps buttery smooth)
      filteredCompanies.forEach((stock) => {
        updateSingleStockCardDOM(grid, stock, portfolio, gameState);
      });
    }

    // Render organic Bezier sparkline curves on each stock card
    filteredCompanies.forEach((stock) => {
      const isUp = stock.currentPrice >= stock.dayOpenPrice;
      if (window.drawSmoothMiniSparkline) {
        drawSmoothMiniSparkline(`traderCanvas_${stock.ticker}`, stock.history, stock.dayOpenPrice, isUp);
      } else {
        drawSmoothBezierSparkline(`traderCanvas_${stock.ticker}`, stock.history, stock.dayOpenPrice, isUp, false);
      }
    });
  }

  // Render Breaking News Feed & Interactive History
  renderTraderNewsHistory(state);
}

// =============================================================================
// IN-PLACE TRADER STOCK CARD DOM PATCHING & CIRCUIT VAULT UX (v4.0 UI-01, UI-02)
// =============================================================================
function renderSingleStockCardHTML(stock, portfolio, gameState) {
  const pctVal = stock.dayOpenPrice > 0 ? ((stock.currentPrice - stock.dayOpenPrice) / stock.dayOpenPrice) * 100 : 0;
  const deltaDiff = stock.currentPrice - stock.dayOpenPrice;
  const pct = pctVal.toFixed(2);
  const isUp = pctVal >= 0;
  const heldQty = portfolio ? (portfolio.holdings[stock.ticker] || 0) : 0;
  const avgPrice = portfolio ? (portfolio.avgBuyPrice[stock.ticker] || 0) : 0;
  const totalCost = heldQty * avgPrice;
  const currentVal = heldQty * stock.currentPrice;
  const pnl = heldQty > 0 ? currentVal - totalCost : 0;
  const pnlPct = totalCost > 0 ? (pnl / totalCost) * 100 : 0;
  const isPnlPos = pnl >= 0;

  const cbPct = (gameState && gameState.circuitBreakerPercent) || 20;
  const refForCB = stock.dayOpenPrice || stock.referencePrice || stock.currentPrice || 1;
  const upperLimit = +(refForCB * (1 + cbPct / 100)).toFixed(2);
  const lowerLimit = +(refForCB * (1 - cbPct / 100)).toFixed(2);
  const f = stock.fundamentals || {};
  const isUpperHalted = stock.isHalted && stock.haltDirection === 'UPPER';
  const isLowerHalted = stock.isHalted && stock.haltDirection === 'LOWER';
  const isGeneralHalted = stock.isHalted && !isUpperHalted && !isLowerHalted;

  let cbCardClass = '';
  if (stock.isHalted) {
    cbCardClass = isUpperHalted ? 'halted-upper' : isLowerHalted ? 'halted-lower' : 'halted';
    if (stock.circuitState === 'BREAKING') cbCardClass += ' cb-breaking';
  } else if (stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch) {
    cbCardClass = 'cb-cooldown';
  }

  const intensity = getMovementIntensity(pctVal);

  const quickLots = (stock.lot_presets || [5, 15, 30]).slice(0, 3).map((lot) => {
    const feeBps = (gameState && gameState.transactionFeeBps) || 0;
    const orderCost = lot * stock.currentPrice * (1 + feeBps / 10000);
    const isMarketPaused = gameState.isPaused || gameState.isConcluded || gameState.status === 'DAY_COMPLETED';
    const canBuy = !isMarketPaused && !isUpperHalted && !isGeneralHalted && portfolio && portfolio.cash >= orderCost;
    const canSell = !isMarketPaused && !isLowerHalted && !isGeneralHalted && heldQty >= lot;

    return `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
        <button onclick="sendOrder('${stock.ticker}', 'BUY', ${lot})"
          ${canBuy ? '' : 'disabled'}
          data-btn-buy="${lot}"
          class="btn btn-buy ${isUpperHalted ? 'order-btn-cb-disabled' : ''}">
          ${isUpperHalted ? '🔒 LOCKED' : `BUY +${lot}`}
        </button>
        <button onclick="sendOrder('${stock.ticker}', 'SELL', ${lot})"
          ${canSell ? '' : 'disabled'}
          data-btn-sell="${lot}"
          class="btn btn-sell ${isLowerHalted ? 'order-btn-cb-disabled' : ''}">
          ${isLowerHalted ? '🔒 LOCKED' : `SELL -${lot}`}
        </button>
      </div>
    `;
  }).join('');

  // Momentum chip (v4.0 Pillar 5)
  let momentumChip = '';
  const vel = stock.velocityPct30s || 0;
  if (vel >= 1.5) {
    momentumChip = `<span class="badge" style="background:#ECFDF5; color:#065F46; font-size:9px; padding:2px 5px; font-weight:800; border:1px solid #A7F3D0;">🚀 RALLY +${vel}%</span>`;
  } else if (vel <= -1.5) {
    momentumChip = `<span class="badge" style="background:#FEF2F2; color:#991B1B; font-size:9px; padding:2px 5px; font-weight:800; border:1px solid #FECACA;">💥 SELLOFF ${vel}%</span>`;
  }

  return `
    <div class="stock-card ${cbCardClass}" data-ticker="${stock.ticker}">
      <div>
        <div class="stock-card-header">
          <div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span class="stock-sector">${escapeHtml(stock.sector || 'Equities')}</span>
              ${momentumChip}
            </div>
            <div class="stock-ticker">${stock.ticker}</div>
            <div class="stock-name" title="${escapeHtml(stock.name)}">${escapeHtml(stock.name)}</div>
          </div>
          <div style="display: flex; gap: 4px;">
            <button onclick="openFullChartModal('${stock.ticker}')" class="btn btn-outline" style="padding: 3px 7px; font-size: 11px;" title="Enlarge Chart">
              📈
            </button>
            <button onclick="openDetailsModal('${stock.ticker}')" class="btn btn-outline" style="padding: 3px 7px; font-size: 11px;" title="Company Profile & 52-Week Range">
              ℹ
            </button>
          </div>
        </div>

        <div class="stock-price-row">
          <span class="stock-current-price ${intensity.textClass}" data-ref="price">
            ₹${stock.currentPrice.toFixed(2)}
          </span>
          <span class="stock-delta ${intensity.textClass}" data-ref="delta">
            ${deltaDiff >= 0 ? '+' : ''}₹${deltaDiff.toFixed(2)} (${isUp ? '+' : ''}${pct}%) ${isUp ? '▲' : '▼'}
          </span>
        </div>

        <!-- Circuit Limit Bands (Floor & Cap) -->
        <div style="display: flex; justify-content: space-between; font-size: 10px; color: var(--text-muted); font-family: var(--font-mono); margin: 3px 0 4px 0; background: #FAF9F6; padding: 2px 6px; border-radius: 4px; border: 1px solid var(--subtle-border);">
          <span title="Lower Circuit Limit (-${cbPct}%)">Floor: ₹${lowerLimit.toFixed(2)}</span>
          <span style="font-weight: 700; color: var(--text-muted);">±${cbPct}% Limit</span>
          <span title="Upper Circuit Limit (+${cbPct}%)">Cap: ₹${upperLimit.toFixed(2)}</span>
        </div>

        <!-- Micro Corporate Fundamentals Bar -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; gap: 4px; font-size: 10px; color: var(--text-muted); font-family: var(--font-sans); margin-bottom: 6px; background: #fff; padding: 3px 4px; border-radius: 4px; border: 1px solid var(--subtle-border);">
          <div><span style="font-size: 9px; color: var(--text-muted); display: block;">MCAP</span><strong style="color: var(--text-forest); font-family: var(--font-mono); font-size: 10px;">${f.market_cap || 'N/A'}</strong></div>
          <div><span style="font-size: 9px; color: var(--text-muted); display: block;">P/E</span><strong style="color: var(--text-forest); font-family: var(--font-mono); font-size: 10px;">${f.pe_ratio !== undefined ? f.pe_ratio : 'N/A'}</strong></div>
          <div><span style="font-size: 9px; color: var(--text-muted); display: block;">LOT</span><strong style="color: var(--text-forest); font-family: var(--font-mono); font-size: 10px;">${stock.lot_presets ? stock.lot_presets[0] : 1} SH</strong></div>
        </div>

        <!-- Mini Canvas Sparkline -->
        <div class="sparkline-wrapper" onclick="openFullChartModal('${stock.ticker}')" title="Click to view interactive full-size chart">
          <canvas id="traderCanvas_${stock.ticker}" width="280" height="60" style="width: 100%; height: 100%;"></canvas>
        </div>

        <!-- Directional Circuit Breaker Banner -->
        <div data-ref="cb-banner">
          ${stock.isHalted ? `
            <div class="badge ${isUpperHalted ? 'cb-halt-banner-upper' : isLowerHalted ? 'cb-halt-banner-lower' : 'badge-halted'}" style="width: 100%; justify-content: center; margin-bottom: 8px; font-size: 10px; font-weight: 800; padding: 4px 6px;">
              ${isUpperHalted
        ? `⛔ UPPER CIRCUIT (₹${stock.currentPrice.toFixed(2)}) • BUY HALTED`
        : isLowerHalted
          ? `⛔ LOWER CIRCUIT (₹${stock.currentPrice.toFixed(2)}) • SELL HALTED`
          : `⛔ TRADING HALTED (₹${stock.currentPrice.toFixed(2)})`}
            </div>
            ${stock.circuitState === 'BREAKING' ? `
              <div style="width: 100%; height: 4px; background: #FEE2E2; border-radius: 2px; margin-bottom: 6px; overflow: hidden;" title="Absorption: ${stock.breakProgressPct || 0}%">
                <div style="width: ${stock.breakProgressPct || 0}%; height: 100%; background: #059669; transition: width 0.3s;"></div>
              </div>
            ` : ''}
          ` : ''}
        </div>

        <!-- Portfolio Position on Card with Live P&L -->
        <div class="stock-holding-row" style="background: #fffbf1; border: 1px solid var(--subtle-border); border-radius: 8px; padding: 8px 10px; margin-bottom: 8px;" data-ref="position-box">
          <div>
            <span style="color: var(--text-muted); display: block; font-size: 10px; text-transform: uppercase; font-weight: 700;">Shares Owned</span>
            <strong style="font-family: var(--font-mono); color: var(--text-forest); font-size: 13px;" data-ref="pos-qty">${heldQty} shares</strong>
          </div>
          <div style="text-align: right;">
            <span style="color: var(--text-muted); display: block; font-size: 10px; text-transform: uppercase; font-weight: 700;">
              ${heldQty > 0 ? 'Avg Buy Price · Profit' : 'Avg Buy Price'}
            </span>
            <strong style="font-family: var(--font-mono); color: var(--text-muted); font-size: 12px;" data-ref="pos-avg">₹${avgPrice.toFixed(2)}</strong>
            <div data-ref="pos-pnl" class="${isPnlPos ? 'stock-card-pnl-pos' : 'stock-card-pnl-neg'}" style="font-family: var(--font-mono); font-size: 11px; margin-top: 1px; ${heldQty > 0 ? '' : 'display:none;'}">
              ${isPnlPos ? '+' : ''}₹${pnl.toFixed(2)} (${isPnlPos ? '+' : ''}${pnlPct.toFixed(1)}%)
            </div>
          </div>
        </div>
      </div>

      <div>
        <!-- Quick Lot Presets -->
        <div style="display: flex; flex-direction: column; gap: 5px; margin-bottom: 8px;" data-ref="quick-lots">
          ${quickLots}
        </div>
        <!-- Custom Quantity Trade Modal Trigger -->
        <button onclick="openTradeModal('${stock.ticker}')" class="btn btn-outline" style="width: 100%; padding: 8px 10px; font-size: 12px; font-weight: 700; color: var(--text-forest); background: #ffffff;">
          Buy / Sell Any Quantity…
        </button>
      </div>
    </div>
  `;
}

function updateSingleStockCardDOM(grid, stock, portfolio, gameState) {
  const card = grid.querySelector(`.stock-card[data-ticker="${stock.ticker}"]`);
  if (!card) return;

  const pctVal = stock.dayOpenPrice > 0 ? ((stock.currentPrice - stock.dayOpenPrice) / stock.dayOpenPrice) * 100 : 0;
  const deltaDiff = stock.currentPrice - stock.dayOpenPrice;
  const pct = pctVal.toFixed(2);
  const isUp = pctVal >= 0;
  const intensity = getMovementIntensity(pctVal);

  const heldQty = portfolio ? (portfolio.holdings[stock.ticker] || 0) : 0;
  const avgPrice = portfolio ? (portfolio.avgBuyPrice[stock.ticker] || 0) : 0;
  const totalCost = heldQty * avgPrice;
  const currentVal = heldQty * stock.currentPrice;
  const pnl = heldQty > 0 ? currentVal - totalCost : 0;
  const pnlPct = totalCost > 0 ? (pnl / totalCost) * 100 : 0;
  const isPnlPos = pnl >= 0;

  const isUpperHalted = stock.isHalted && stock.haltDirection === 'UPPER';
  const isLowerHalted = stock.isHalted && stock.haltDirection === 'LOWER';
  const isGeneralHalted = stock.isHalted && !isUpperHalted && !isLowerHalted;

  let cbCardClass = 'stock-card';
  if (stock.isHalted) {
    cbCardClass += isUpperHalted ? ' halted-upper' : isLowerHalted ? ' halted-lower' : ' halted';
    if (stock.circuitState === 'BREAKING') cbCardClass += ' cb-breaking';
  } else if (stock.circuitCooldownUntilEpoch && Date.now() < stock.circuitCooldownUntilEpoch) {
    cbCardClass += ' cb-cooldown';
  }
  card.className = cbCardClass;

  const priceEl = card.querySelector('[data-ref="price"]');
  const deltaEl = card.querySelector('[data-ref="delta"]');
  if (priceEl) {
    priceEl.className = `stock-current-price ${intensity.textClass}`;
    priceEl.textContent = `₹${stock.currentPrice.toFixed(2)}`;
  }
  if (deltaEl) {
    deltaEl.className = `stock-delta ${intensity.textClass}`;
    deltaEl.textContent = `${deltaDiff >= 0 ? '+' : ''}₹${deltaDiff.toFixed(2)} (${isUp ? '+' : ''}${pct}%) ${isUp ? '▲' : '▼'}`;
  }

  const qtyEl = card.querySelector('[data-ref="pos-qty"]');
  const avgEl = card.querySelector('[data-ref="pos-avg"]');
  const pnlEl = card.querySelector('[data-ref="pos-pnl"]');
  if (qtyEl) qtyEl.textContent = `${heldQty} shares`;
  if (avgEl) avgEl.textContent = `₹${avgPrice.toFixed(2)}`;
  if (pnlEl) {
    if (heldQty > 0) {
      pnlEl.style.display = '';
      pnlEl.className = isPnlPos ? 'stock-card-pnl-pos' : 'stock-card-pnl-neg';
      pnlEl.textContent = `${isPnlPos ? '+' : ''}₹${pnl.toFixed(2)} (${isPnlPos ? '+' : ''}${pnlPct.toFixed(1)}%)`;
    } else {
      pnlEl.style.display = 'none';
    }
  }

  const isMarketPaused = gameState.isPaused || gameState.isConcluded || gameState.status === 'DAY_COMPLETED';
  const feeBps = (gameState && gameState.transactionFeeBps) || 0;
  (stock.lot_presets || [5, 15, 30]).slice(0, 3).forEach((lot) => {
    const orderCost = lot * stock.currentPrice * (1 + feeBps / 10000);
    const canBuy = !isMarketPaused && !isUpperHalted && !isGeneralHalted && portfolio && portfolio.cash >= orderCost;
    const canSell = !isMarketPaused && !isLowerHalted && !isGeneralHalted && heldQty >= lot;

    const bBtn = card.querySelector(`[data-btn-buy="${lot}"]`);
    const sBtn = card.querySelector(`[data-btn-sell="${lot}"]`);
    if (bBtn) {
      bBtn.disabled = !canBuy;
      bBtn.className = `btn btn-buy ${isUpperHalted ? 'order-btn-cb-disabled' : ''}`;
      bBtn.textContent = isUpperHalted ? '🔒 LOCKED' : `BUY +${lot}`;
    }
    if (sBtn) {
      sBtn.disabled = !canSell;
      sBtn.className = `btn btn-sell ${isLowerHalted ? 'order-btn-cb-disabled' : ''}`;
      sBtn.textContent = isLowerHalted ? '🔒 LOCKED' : `SELL -${lot}`;
    }
  });

  const cbBannerWrap = card.querySelector('[data-ref="cb-banner"]');
  if (cbBannerWrap) {
    if (stock.isHalted) {
      cbBannerWrap.innerHTML = `
        <div class="badge ${isUpperHalted ? 'cb-halt-banner-upper' : isLowerHalted ? 'cb-halt-banner-lower' : 'badge-halted'}" style="width: 100%; justify-content: center; margin-bottom: 8px; font-size: 10px; font-weight: 800; padding: 4px 6px;">
          ${isUpperHalted
          ? `⛔ UPPER CIRCUIT (₹${stock.currentPrice.toFixed(2)}) • BUY HALTED`
          : isLowerHalted
            ? `⛔ LOWER CIRCUIT (₹${stock.currentPrice.toFixed(2)}) • SELL HALTED`
            : `⛔ TRADING HALTED (₹${stock.currentPrice.toFixed(2)})`}
        </div>
        ${stock.circuitState === 'BREAKING' ? `
          <div style="width: 100%; height: 4px; background: #FEE2E2; border-radius: 2px; margin-bottom: 6px; overflow: hidden;" title="Absorption: ${stock.breakProgressPct || 0}%">
            <div style="width: ${stock.breakProgressPct || 0}%; height: 100%; background: #059669; transition: width 0.3s;"></div>
          </div>
        ` : ''}
      `;
    } else {
      cbBannerWrap.innerHTML = '';
    }
  }
}

// -----------------------------------------------------------------------------
// Interactive Trader News History & Search Controller
// -----------------------------------------------------------------------------
let currentTraderNewsDayFilter = 'ALL';
let traderNewsSearchTerm = '';

function onTraderNewsSearch(val) {
  traderNewsSearchTerm = (val || '').trim().toLowerCase();
  if (latestState && currentRole === 'TRADER') {
    renderTraderNewsHistory(latestState);
  }
}

function onTraderNewsDaySelect(day) {
  currentTraderNewsDayFilter = day;
  if (typeof playInstitutionalSound === 'function') playInstitutionalSound('filter_tick');
  if (latestState && currentRole === 'TRADER') {
    renderTraderNewsHistory(latestState);
  }
}

function renderTraderNewsHistory(state) {
  const newsList = document.getElementById('traderNewsList');
  if (!newsList) return;
  const gs = (state && state.gameState) || {};
  const rawHistory = Array.isArray(gs.newsHistory) ? gs.newsHistory : [];
  const totalDays = gs.totalDays || 1;

  // Render Day Tabs for Traders
  const dayTabsContainer = document.getElementById('traderNewsDayTabs');
  if (dayTabsContainer) {
    let tabsHtml = `<button type="button" onclick="onTraderNewsDaySelect('ALL')" class="btn ${currentTraderNewsDayFilter === 'ALL' ? 'btn-primary' : 'btn-outline'}" style="padding: 2px 8px; font-size: 10px; border-radius: var(--radius-sm);">All</button>`;
    for (let d = 1; d <= totalDays; d++) {
      const isActive = currentTraderNewsDayFilter === d || currentTraderNewsDayFilter === String(d);
      tabsHtml += `<button type="button" onclick="onTraderNewsDaySelect(${d})" class="btn ${isActive ? 'btn-primary' : 'btn-outline'}" style="padding: 2px 8px; font-size: 10px; border-radius: var(--radius-sm);">Day ${d}</button>`;
    }
    dayTabsContainer.innerHTML = tabsHtml;
  }

  // Filter news
  let filtered = rawHistory.map((item, origIndex) => ({ item, origIndex }));
  if (currentTraderNewsDayFilter !== 'ALL') {
    const targetDay = Number(currentTraderNewsDayFilter);
    filtered = filtered.filter(({ item }) => (item.day || 1) === targetDay);
  }

  if (traderNewsSearchTerm) {
    filtered = filtered.filter(({ item }) => {
      const h = (item.headline || '').toLowerCase();
      const exp = (item.simple_explanation || item.explanation || '').toLowerCase();
      const sec = (item.sector || '').toLowerCase();
      const t = (item.type || '').toLowerCase();
      return h.includes(traderNewsSearchTerm) || exp.includes(traderNewsSearchTerm) || sec.includes(traderNewsSearchTerm) || t.includes(traderNewsSearchTerm);
    });
  }

  if (filtered.length === 0) {
    if (rawHistory.length === 0) {
      newsList.innerHTML = `<p style="font-size: 12px; color: var(--text-muted); font-style: italic; padding: 12px;">No market announcements released yet.</p>`;
    } else {
      newsList.innerHTML = `<p style="font-size: 12px; color: var(--text-muted); font-style: italic; padding: 12px; text-align: center;">No news items match filter criteria.</p>`;
    }
    return;
  }

  // Server unshifts newest first; keep order as-is
  const displayItems = filtered;
  newsList.innerHTML = displayItems.map(({ item: n, origIndex }) => {
    const targetArg = n.event_id || n.id || origIndex;
    const isBull = n.deltaPct > 0 || (n.sentiment === 'POSITIVE');
    const isBear = n.deltaPct < 0 || (n.sentiment === 'NEGATIVE');
    const badgeClass = isBull ? 'badge-news-good' : (isBear ? 'badge-news-bad' : 'badge-champagne');

    return `
      <div class="news-item" style="cursor: pointer;" onclick="openFullNewsModal('${escapeHtml(String(targetArg))}')">
        <div class="news-meta">
          <span>DAY ${n.day || 1} &bull; 🕒 ${getNewsWireTime(n)}</span>
          <span class="badge ${badgeClass}" style="font-size: 9px; padding: 1px 5px;">${escapeHtml(n.type || 'BREAKING NEWS')}</span>
        </div>
        <div class="news-headline">${escapeHtml(n.headline || '')}</div>
        <div class="news-explanation">${escapeHtml(n.simple_explanation || n.explanation || '')}</div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px; padding-top: 4px; border-top: 1px dashed var(--subtle-border);">
          <span style="font-size: 10px; color: var(--text-muted); font-weight: 600;">${renderSvgIcon('newspaper', '', '11px')} Verified Dispatch</span>
          <button type="button" class="btn btn-outline" style="font-size: 10px; padding: 2px 7px; display: inline-flex; align-items: center; gap: 4px;" onclick="event.stopPropagation(); openFullNewsModal('${escapeHtml(String(targetArg))}')">
            ${renderSvgIcon('book', '', '11px')} Full Story
          </button>
        </div>
      </div>
    `;
  }).join('');
}

window.onTraderNewsSearch = onTraderNewsSearch;
window.onTraderNewsDaySelect = onTraderNewsDaySelect;
window.renderTraderNewsHistory = renderTraderNewsHistory;

// Order Submission with Client-Side Anti-Spam Throttle
let lastClientOrderSubmitTime = 0;
function sendOrder(ticker, type, quantity) {
  if (!ws || !sessionToken) return;
  const now = Date.now();
  if (now - lastClientOrderSubmitTime < 180) {
    // 180ms client-side anti-spam throttle prevents accidental double clicks
    return;
  }
  lastClientOrderSubmitTime = now;
  ws.send(JSON.stringify({
    action: 'ORDER',
    session_token: sessionToken,
    ticker,
    type,
    quantity
  }));
}

// Dynamic Preset Tracking for Trade Modal
let activeTradeBudgetPresetPct = null;  // e.g. 100 when "Max Affordable Buy" is active, null when manual
let activeTradeHoldingPresetPct = null; // e.g. 100 when "Sell All Held" is active, null when manual

// Interactive Custom Trade Modal
function openTradeModal(ticker, explicitSide = null, preferredQty = null) {
  currentTradeModalTicker = ticker;
  // Reset dynamic preset tracking on fresh modal open
  activeTradeBudgetPresetPct = null;
  activeTradeHoldingPresetPct = null;

  if (!latestState) return;
  const stock = latestState.companies.find((c) => c.ticker === ticker);
  if (!stock) return;

  const p = latestState.portfolio;
  const currentHeld = (p && p.holdings && p.holdings[ticker]) || 0;

  // Smart AI Tab Selection:
  // 1. If team owns 0 shares, strictly default to BUY
  // 2. If explicit side provided, respect it if valid
  // 3. If team holds shares and price is profitable or near high, smart-suggest SELL
  let side = 'BUY';
  if (explicitSide === 'SELL' && currentHeld > 0) {
    side = 'SELL';
  } else if (explicitSide === 'BUY') {
    side = 'BUY';
  } else if (currentHeld === 0) {
    side = 'BUY';
  } else {
    const avgBuy = (p && p.avgBuyPrice && p.avgBuyPrice[ticker]) || stock.base_price;
    const isProfitable = stock.currentPrice > avgBuy * 1.05;
    const isNearHigh = stock.week52High && stock.currentPrice >= stock.week52High * 0.98;
    if (isProfitable || isNearHigh) {
      side = 'SELL';
    } else {
      side = 'BUY';
    }
  }
  currentTradeModalSide = side;

  document.getElementById('tradeModalTicker').textContent = `${stock.ticker} — ${stock.name}`;
  document.getElementById('tradeModalSector').textContent = stock.sector || 'Equities';

  const defaultQty = preferredQty !== null
    ? preferredQty
    : (side === 'SELL' ? (currentHeld > 0 ? Math.min(currentHeld, (stock.lot_presets && stock.lot_presets[0]) || 10) : 0) : ((stock.lot_presets && stock.lot_presets[0]) ? stock.lot_presets[0] : 10));
  const qInput = document.getElementById('tradeQuantityInput');
  if (qInput) qInput.value = Math.max(side === 'SELL' && currentHeld === 0 ? 0 : 1, defaultQty);

  const notice = document.getElementById('tradeModalValidationNotice');
  if (notice) notice.classList.add('hidden');

  syncTradeModalSide();
  recalculateTradeModal();
  const tradeModalEl = document.getElementById('tradeModal');
  if (tradeModalEl) tradeModalEl.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');

  // Focus and select quantity input for rapid keyboard trading
  setTimeout(() => {
    const input = document.getElementById('tradeQuantityInput');
    if (input) {
      input.focus();
      input.select();
    }
  }, 40);
}

function closeTradeModal() {
  currentTradeModalTicker = null;
  releaseActionLockById('btnExecuteTradeOrder');
  const modal = document.getElementById('tradeModal');
  if (modal) modal.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}

function setTradeSide(side) {
  if (currentTradeModalSide === side) return;
  currentTradeModalSide = side;
  playInstitutionalSound('ui_click');
  syncTradeModalSide();
  recalculateTradeModal();
}

function syncTradeModalSide() {
  const isBuy = currentTradeModalSide === 'BUY';
  const tabBuy = document.getElementById('tabTradeBuy');
  const tabSell = document.getElementById('tabTradeSell');
  if (tabBuy) tabBuy.className = 'trade-side-tab' + (isBuy ? ' on buy' : '');
  if (tabSell) tabSell.className = 'trade-side-tab' + (!isBuy ? ' on sell' : '');

  const presetLabel = document.getElementById('tradePresetLabel');
  const pillsContainer = document.getElementById('tradePresetPillsContainer');

  if (isBuy) {
    if (presetLabel) presetLabel.textContent = 'Budget Shortcuts:';
    if (pillsContainer) {
      pillsContainer.className = 'shortcuts-grid';
      pillsContainer.innerHTML = `
        <button type="button" onclick="setTradeBudgetPreset(25)" class="trade-pill">25% Cash</button>
        <button type="button" onclick="setTradeBudgetPreset(50)" class="trade-pill">50% Cash</button>
        <button type="button" onclick="setTradeBudgetPreset(75)" class="trade-pill">75% Cash</button>
        <button type="button" onclick="setTradeBudgetPreset(100)" class="trade-pill good" title="Use maximum affordable cash">⚡ Max (100%)</button>
      `;
    }
  } else {
    if (presetLabel) presetLabel.textContent = 'Holding Shortcuts:';
    if (pillsContainer) {
      pillsContainer.className = 'shortcuts-grid';
      pillsContainer.innerHTML = `
        <button type="button" onclick="setTradeHoldingPreset(25)" class="trade-pill">25% Held</button>
        <button type="button" onclick="setTradeHoldingPreset(50)" class="trade-pill">50% Held</button>
        <button type="button" onclick="setTradeHoldingPreset(75)" class="trade-pill">75% Held</button>
        <button type="button" onclick="setTradeHoldingPreset(100)" class="trade-pill danger" title="Sell all held shares of this stock">⚡ All (100%)</button>
      `;
    }
  }
}

// Called when user manually types in #tradeQuantityInput
function onManualTradeQuantityInput() {
  activeTradeBudgetPresetPct = null;
  activeTradeHoldingPresetPct = null;
  recalculateTradeModal();
}

function stepTradeQuantity(delta) {
  activeTradeBudgetPresetPct = null;
  activeTradeHoldingPresetPct = null;
  playInstitutionalSound('ui_click');
  const input = document.getElementById('tradeQuantityInput');
  if (!input) return;
  const current = parseInt(input.value, 10) || 0;
  const next = Math.max(1, current + delta);
  input.value = next;
  recalculateTradeModal();
}

function setTradeLotPreset(mode, val) {
  activeTradeBudgetPresetPct = null;
  activeTradeHoldingPresetPct = null;
  playInstitutionalSound('lot_click');
  const input = document.getElementById('tradeQuantityInput');
  if (!input) return;
  const current = parseInt(input.value, 10) || 0;
  if (mode === 'ADD') {
    input.value = Math.max(1, current + val);
  } else if (mode === 'SET') {
    input.value = Math.max(1, val);
  }
  recalculateTradeModal();
}

function setTradeBudgetPreset(pct) {
  activeTradeBudgetPresetPct = pct;
  activeTradeHoldingPresetPct = null;
  playInstitutionalSound('ui_click');
  recalculateTradeModal();
}

function setTradeHoldingPreset(pct) {
  activeTradeBudgetPresetPct = null;
  activeTradeHoldingPresetPct = pct;
  playInstitutionalSound('ui_click');
  recalculateTradeModal();
}

function setTradeLot(qty) {
  if (qty === 'MAX_BUY') setTradeBudgetPreset(100);
  else if (qty === 'SELL_ALL' || qty === 'MAX_SELL') setTradeHoldingPreset(100);
  else if (typeof qty === 'string' && qty.endsWith('%')) {
    const num = parseInt(qty, 10);
    if (currentTradeModalSide === 'BUY') setTradeBudgetPreset(num);
    else setTradeHoldingPreset(num);
  } else {
    setTradeLotPreset('SET', Number(qty) || 1);
  }
}

function recalculateTradeModal() {
  if (!latestState || !currentTradeModalTicker) return;
  const stock = latestState.companies.find((c) => c.ticker === currentTradeModalTicker);
  const p = latestState.portfolio;
  const gs = latestState.gameState;
  if (!stock || !p || !gs) return;

  const price = stock.currentPrice;
  const feeBps = gs.transactionFeeBps || 0;
  const currentHeld = p.holdings[stock.ticker] || 0;
  const costPerUnit = price * (1 + feeBps / 10000);
  const maxAffordable = Math.max(0, Math.floor(p.cash / costPerUnit));

  const input = document.getElementById('tradeQuantityInput');

  // ==========================================================================
  // REAL-TIME DYNAMIC QUANTITY TRACKING:
  // If the trader clicked "Max Affordable Buy" (or 25%/50%/75% Cash),
  // dynamically recompute input.value on EVERY price tick!
  // Example: If maxAffordable was 500, and price rises so maxAffordable is now 499,
  // input.value automatically updates to 499 so the order never fails!
  // ==========================================================================
  if (currentTradeModalSide === 'BUY' && activeTradeBudgetPresetPct !== null && input) {
    const budget = p.cash * (activeTradeBudgetPresetPct / 100);
    const dynamicQty = Math.floor(budget / costPerUnit);
    input.value = Math.max(0, dynamicQty);
  } else if (currentTradeModalSide === 'SELL') {
    if (currentHeld === 0) {
      if (input && activeTradeHoldingPresetPct === null && parseInt(input.value, 10) > 0) {
        input.value = 0;
      }
    } else if (activeTradeHoldingPresetPct !== null && input) {
      const dynamicSellQty = activeTradeHoldingPresetPct === 100
        ? currentHeld
        : Math.floor(currentHeld * (activeTradeHoldingPresetPct / 100));
      input.value = Math.max(0, dynamicSellQty);
    }
  }

  const rawQty = parseInt(input ? input.value : '0', 10) || 0;
  const isSellZeroHeld = currentTradeModalSide === 'SELL' && currentHeld === 0;
  const qty = isSellZeroHeld ? 0 : rawQty;
  const gross = isSellZeroHeld ? 0 : +(qty * price).toFixed(2);
  const fee = isSellZeroHeld ? 0 : +((gross * feeBps) / 10000).toFixed(2);
  const netBuyCost = +(gross + fee).toFixed(2);
  const netSellProceeds = isSellZeroHeld ? 0 : +(gross - fee).toFixed(2);

  // Update header and stat boxes
  const elPrice = document.getElementById('tradeModalPrice');
  const elCash = document.getElementById('tradeModalCash');
  const elHolding = document.getElementById('tradeModalHolding');
  const elGross = document.getElementById('tradeModalGross');
  const elFee = document.getElementById('tradeModalFee');
  const elFeeLabel = document.getElementById('tradeModalFeeLabel');
  const elNet = document.getElementById('tradeModalNet');
  const elNetLabel = document.getElementById('tradeModalNetLabel');
  const elCashAfter = document.getElementById('tradeModalCashAfter');
  const elCashAfterLabel = document.getElementById('tradeModalCashAfterLabel');
  const elHint = document.getElementById('tradeAffordableHint');

  if (elPrice) elPrice.textContent = `₹${price.toFixed(2)}`;
  if (elCash) elCash.textContent = formatINR(p.cash);
  if (elHolding) elHolding.textContent = `${currentHeld} shares`;
  if (elGross) elGross.textContent = `₹${gross.toFixed(2)}`;
  if (elFee) elFee.textContent = `₹${fee.toFixed(2)}`;
  if (elFeeLabel) elFeeLabel.textContent = `Brokerage Fee (${feeBps} bps):`;

  // 52W High / Low & Fundamentals in Trade Modal
  const el52W = document.getElementById('tradeModal52W');
  const elFund = document.getElementById('tradeModalFundSummary');
  if (el52W) {
    const high52 = Number(stock.week52High || (stock.fundamentals && stock.fundamentals.high_52w) || (stock.base_price * 1.25));
    const low52 = Number(stock.week52Low || (stock.fundamentals && stock.fundamentals.low_52w) || (stock.base_price * 0.75));
    const isNew52H = !!(stock.isNew52WHigh || price >= high52);
    const isNew52L = !!(stock.isNew52WLow || price <= low52);
    if (isNew52H) {
      el52W.innerHTML = `<span style="color: #B45309; font-weight: 800;">🔥 NEW 52W HIGH ₹${price.toFixed(2)}</span>`;
    } else if (isNew52L) {
      el52W.innerHTML = `<span style="color: #0369A1; font-weight: 800;">❄️ NEW 52W LOW ₹${price.toFixed(2)}</span>`;
    } else {
      el52W.textContent = `₹${low52.toFixed(2)} − ₹${high52.toFixed(2)}`;
    }
  }
  if (elFund) {
    const f = stock.fundamentals || {};
    elFund.textContent = `${f.market_cap || 'N/A'} • P/E ${f.pe_ratio !== undefined ? f.pe_ratio : 'N/A'}`;
  }

  // Populate Level-2 Liquidity Ladder (v4.0 Pillar 5)
  const asksTbody = document.getElementById('tradeLadderAsksTbody');
  const bidsTbody = document.getElementById('tradeLadderBidsTbody');
  const midEl = document.getElementById('ladderMidPrice');
  if (asksTbody && bidsTbody) {
    if (midEl) midEl.textContent = `₹${price.toFixed(2)}`;
    const baseLot = (stock.lot_presets && stock.lot_presets[0]) || 5;
    const askRows = [
      { orders: 3, qty: baseLot * 6, price: +(price * 1.003).toFixed(2) },
      { orders: 2, qty: baseLot * 4, price: +(price * 1.002).toFixed(2) },
      { orders: 4, qty: baseLot * 2, price: +(price * 1.001).toFixed(2) }
    ];
    const bidRows = [
      { orders: 5, qty: baseLot * 2, price: +(price * 0.999).toFixed(2) },
      { orders: 2, qty: baseLot * 5, price: +(price * 0.998).toFixed(2) },
      { orders: 1, qty: baseLot * 8, price: +(price * 0.997).toFixed(2) }
    ];
    asksTbody.innerHTML = askRows.map((r) => `
      <tr style="color: var(--price-down); cursor: pointer;" onclick="document.getElementById('tradeQuantityInput').value=${r.qty}; recalculateTradeModal();" title="Click to fill ${r.qty} shares">
        <td style="text-align: left; padding: 2px 4px; color: var(--text-muted);">${r.orders}</td>
        <td style="padding: 2px 4px; font-weight: 700;">${r.qty}</td>
        <td style="padding: 2px 4px; font-weight: 800;">₹${r.price.toFixed(2)}</td>
      </tr>
    `).join('');
    bidsTbody.innerHTML = bidRows.map((r) => `
      <tr style="color: var(--price-up); cursor: pointer;" onclick="document.getElementById('tradeQuantityInput').value=${r.qty}; recalculateTradeModal();" title="Click to fill ${r.qty} shares">
        <td style="text-align: left; padding: 2px 4px; color: var(--text-muted);">${r.orders}</td>
        <td style="padding: 2px 4px; font-weight: 700;">${r.qty}</td>
        <td style="padding: 2px 4px; font-weight: 800;">₹${r.price.toFixed(2)}</td>
      </tr>
    `).join('');
  }

  if (elHint) {
    if (currentTradeModalSide === 'BUY') {
      const lockTag = activeTradeBudgetPresetPct !== null
        ? ` • 🔄 Auto-Sync (${activeTradeBudgetPresetPct === 100 ? 'MAX' : activeTradeBudgetPresetPct + '%'})`
        : '';
      elHint.textContent = `Max Affordable: ${maxAffordable}${lockTag}`;
      elHint.style.color = activeTradeBudgetPresetPct !== null
        ? 'var(--price-up)'
        : (qty > maxAffordable ? 'var(--price-down)' : 'var(--text-muted)');
    } else {
      elHint.textContent = `Held: ${currentHeld}`;
      elHint.style.color = qty > currentHeld ? 'var(--price-down)' : 'var(--text-muted)';
    }
  }

  const isBuy = currentTradeModalSide === 'BUY';
  if (elNetLabel) elNetLabel.textContent = isBuy ? 'Total Amount to Pay:' : 'Total Amount You Receive:';
  if (elNet) elNet.textContent = `₹${(isBuy ? netBuyCost : netSellProceeds).toFixed(2)}`;

  const cashAfter = isBuy ? Math.max(0, p.cash - netBuyCost) : p.cash + netSellProceeds;
  if (elCashAfterLabel) elCashAfterLabel.textContent = isBuy ? 'Money Left After Buying:' : 'Total Cash After Selling:';
  if (elCashAfter) elCashAfter.textContent = formatINR(cashAfter);

  const barUsed = document.getElementById('tradeModalBarUsed');
  const barLeft = document.getElementById('tradeModalBarLeft');
  if (barUsed && barLeft) {
    const usedRatio = isBuy
      ? (p.cash > 0 ? Math.min(100, Math.max(0, (netBuyCost / p.cash) * 100)) : 100)
      : (currentHeld > 0 ? Math.min(100, Math.max(0, (qty / currentHeld) * 100)) : 0);
    barUsed.style.width = `${usedRatio.toFixed(1)}%`;
    barLeft.style.width = `${(100 - usedRatio).toFixed(1)}%`;
  }

  const isMarketPaused = gs.isPaused || gs.isConcluded || gs.status === 'DAY_COMPLETED';
  const isUpperHalted = stock.isHalted && stock.haltDirection === 'UPPER';
  const isLowerHalted = stock.isHalted && stock.haltDirection === 'LOWER';
  const isGeneralHalted = stock.isHalted && !isUpperHalted && !isLowerHalted;
  const isBuyHalted = isUpperHalted || isGeneralHalted;
  const isSellHalted = isLowerHalted || isGeneralHalted;

  let isValid = true;
  let validationMessage = '';
  let noticeType = 'INFO';

  if (isMarketPaused) {
    isValid = false;
    noticeType = 'WARN';
    validationMessage = gs.status === 'DAY_COMPLETED'
      ? `<strong>Day ${gs.currentDay} is concluded.</strong> Trading is closed. Please wait for host to start Day ${gs.currentDay + 1}.`
      : `<strong>⏸️ Market is currently paused.</strong> The host has temporarily paused trading.`;
  } else if (stock.isHalted && isGeneralHalted) {
    isValid = false;
    noticeType = 'ERROR';
    validationMessage = `<strong>⛔ Stock Trading Halted (₹${price.toFixed(2)})</strong><br>Trading in ${stock.ticker} is currently frozen under regulatory / circuit limits. Both buying and selling are blocked.`;
  } else if (isBuy && isUpperHalted) {
    isValid = false;
    noticeType = 'ERROR';
    validationMessage = `<strong>⛔ Upper Circuit Ceiling Reached (₹${price.toFixed(2)})</strong><br>Buying this share is restricted under market rules. Selling is permitted to absorb demand.`;
  } else if (!isBuy && isLowerHalted) {
    isValid = false;
    noticeType = 'ERROR';
    validationMessage = `<strong>⛔ Lower Circuit Floor Reached (₹${price.toFixed(2)})</strong><br>Selling this share is restricted under market rules. Buying is permitted for bargain hunting.`;
  } else if (qty <= 0) {
    isValid = false;
    noticeType = 'WARN';
    validationMessage = `Please enter an order quantity of at least 1 share.`;
  } else if (isBuy && p.cash < netBuyCost) {
    isValid = false;
    noticeType = 'ERROR';
    const shortfall = (netBuyCost - p.cash).toFixed(2);
    validationMessage = `<strong>💰 Not Enough Balance:</strong><br>Buying ${qty} shares costs ₹${Number(netBuyCost).toLocaleString('en-IN')}, but your cash is ₹${Number(p.cash).toLocaleString('en-IN')}. Shortfall: ₹${Number(shortfall).toLocaleString('en-IN')}. You can afford up to <strong>${maxAffordable}</strong> shares with your available cash.`;
  } else if (!isBuy && currentHeld <= 0) {
    isValid = false;
    noticeType = 'ERROR';
    validationMessage = `
      <div style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 6px; background: #FEF2F2; border: 1.5px solid #FECACA; color: #991B1B;">
        <svg class="tf-icon" style="width: 20px; height: 20px; flex-shrink: 0;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <div style="font-size: 12px; font-weight: 700; line-height: 1.4;">
          <strong>No Shares in Portfolio:</strong> You currently hold 0 shares of ${stock.ticker}. Switch to BUY to acquire shares first.
        </div>
      </div>
    `;
  } else if (!isBuy && currentHeld < qty) {
    isValid = false;
    noticeType = 'ERROR';
    const shortfall = qty - currentHeld;
    validationMessage = `<strong>Insufficient Shares:</strong><br>You hold <strong>${currentHeld}</strong> shares of ${stock.ticker}, but tried to sell ${qty} shares. Shortfall: <strong>${shortfall}</strong> shares.`;
  } else {
    isValid = true;
    noticeType = 'SUCCESS';
    validationMessage = isBuy
      ? `<strong>✓ Order Ready:</strong> Buying ${qty} shares will cost ₹${netBuyCost.toFixed(2)}. Cash remaining: ₹${(p.cash - netBuyCost).toFixed(2)}.`
      : `<strong>✓ Order Ready:</strong> Selling ${qty} shares will credit ₹${netSellProceeds.toFixed(2)} to your cash balance.`;
  }

  // Update Dynamic Status Notice Box
  const notice = document.getElementById('tradeModalValidationNotice');
  if (notice) {
    notice.innerHTML = validationMessage;
    notice.classList.remove('hidden');
    if (!isBuy && currentHeld <= 0) {
      notice.style.backgroundColor = 'transparent';
      notice.style.padding = '0';
      notice.style.border = 'none';
    } else if (noticeType === 'ERROR') {
      notice.style.backgroundColor = 'var(--price-down-bg)';
      notice.style.color = 'var(--price-down)';
      notice.style.border = '1px solid var(--price-down-border)';
      notice.style.padding = '8px 12px';
    } else if (noticeType === 'WARN') {
      notice.style.backgroundColor = 'var(--warning-bg)';
      notice.style.color = 'var(--warning-amber)';
      notice.style.border = '1px solid var(--warning-border)';
      notice.style.padding = '8px 12px';
    } else if (noticeType === 'SUCCESS') {
      notice.style.backgroundColor = 'var(--price-up-bg)';
      notice.style.color = 'var(--price-up)';
      notice.style.border = '1px solid var(--price-up-border)';
      notice.style.padding = '8px 12px';
    } else {
      notice.style.backgroundColor = 'var(--surface-cream)';
      notice.style.color = 'var(--text-charcoal)';
      notice.style.border = '1px solid var(--subtle-border)';
      notice.style.padding = '8px 12px';
    }
  }

  // Update Single Primary Execution Button
  const btnTrade = document.getElementById('btnExecuteTradeOrder');
  if (btnTrade) {
    if (!isBuy && currentHeld <= 0) {
      btnTrade.disabled = false;
      btnTrade.className = 'btn btn-primary';
      btnTrade.style.backgroundColor = 'var(--price-up)';
      btnTrade.style.borderColor = 'var(--price-up)';
      btnTrade.innerHTML = `🛒 Switch to BUY ${stock.ticker} (Afford up to ${maxAffordable})`;
      btnTrade.onclick = function () { setTradeSide('BUY'); };
    } else {
      btnTrade.onclick = function () { executeModalTrade(); };
      btnTrade.disabled = !isValid;
      if (isBuy) {
        btnTrade.className = 'btn btn-primary';
        btnTrade.style.backgroundColor = isValid ? 'var(--price-up)' : '#9CA3AF';
        btnTrade.style.borderColor = isValid ? 'var(--price-up)' : '#9CA3AF';
        btnTrade.textContent = isValid ? `Confirm BUY ${qty} Shares` : `Cannot BUY (Check Balance)`;
      } else {
        btnTrade.className = 'btn btn-primary';
        btnTrade.style.backgroundColor = isValid ? 'var(--price-down)' : '#9CA3AF';
        btnTrade.style.borderColor = isValid ? 'var(--price-down)' : '#9CA3AF';
        btnTrade.textContent = isValid ? `Confirm SELL ${qty} Shares` : `Cannot SELL (Check Holdings)`;
      }
    }
  }

  // Stepper Button states
  const qMinus = document.getElementById('qMinusBtn');
  if (qMinus) qMinus.disabled = qty <= 1;

  // Hidden proxy buttons for script/test backwards compatibility
  const btnBuy = document.getElementById('btnExecuteBuy');
  const btnSell = document.getElementById('btnExecuteSell');
  if (btnBuy) btnBuy.disabled = !isValid || !isBuy;
  if (btnSell) btnSell.disabled = !isValid || isBuy;
}

function executeModalTrade(explicitSide = null) {
  if (!currentTradeModalTicker) return;
  const btn = document.getElementById('btnExecuteTradeOrder');
  if (btn && btn.disabled) return;

  const gs = latestState?.gameState;
  if (gs && (gs.status !== 'LIVE' || gs.isPaused)) {
    showOrderToast('Trading is currently paused or inactive.', false);
    return;
  }

  const side = explicitSide || currentTradeModalSide;
  const input = document.getElementById('tradeQuantityInput');
  const qty = parseInt(input ? input.value : '0', 10);
  if (!qty || qty <= 0) return;

  if (btn) {
    applyActionContractLock(btn, 'Confirming Order...');
  }

  sendOrder(currentTradeModalTicker, side, qty);
}

// Company Details Modal
function openDetailsModal(ticker) {
  if (!latestState) return;
  const stock = latestState.companies.find((c) => c.ticker === ticker);
  if (!stock) return;
  const f = stock.fundamentals || {};

  const high52 = Number(stock.week52High || f.high_52w || (stock.base_price * 1.25));
  const low52 = Number(stock.week52Low || f.low_52w || (stock.base_price * 0.75));
  const curPrice = Number(stock.currentPrice || stock.base_price);
  const is52H = !!(stock.isNew52WHigh || curPrice >= high52);
  const is52L = !!(stock.isNew52WLow || curPrice <= low52);

  document.getElementById('modalTitle').textContent = `${stock.ticker} — ${stock.name}`;
  document.getElementById('modalSummary').textContent = f.summary || `${stock.name} is a leading corporation in the ${stock.sector} sector.`;
  document.getElementById('modalSector').textContent = stock.sector;
  document.getElementById('modalHigh52').textContent = `₹${high52.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('modalLow52').textContent = `₹${low52.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('modalPE').textContent = f.pe_ratio !== undefined ? f.pe_ratio : 'N/A';
  document.getElementById('modalMarketCap').textContent = f.market_cap || 'N/A';
  document.getElementById('modalDE').textContent = f.debt_to_equity !== undefined ? f.debt_to_equity : 'N/A';

  const elIndustry = document.getElementById('modalIndustry');
  if (elIndustry) elIndustry.textContent = f.industry || stock.sector;
  const elROE = document.getElementById('modalROE');
  if (elROE) elROE.textContent = f.roe || 'N/A';
  const elROCE = document.getElementById('modalROCE');
  if (elROCE) elROCE.textContent = f.roce || 'N/A';
  const elBookValue = document.getElementById('modalBookValue');
  if (elBookValue) elBookValue.textContent = f.book_value || 'N/A';
  const elPromoter = document.getElementById('modalPromoter');
  if (elPromoter) elPromoter.textContent = f.promoter_holding || 'N/A';
  const elDividend = document.getElementById('modalDividend');
  if (elDividend) elDividend.textContent = f.dividend_yield || 'N/A';
  const elFaceValue = document.getElementById('modalFaceValue');
  if (elFaceValue) elFaceValue.textContent = '₹' + (f.face_value !== undefined ? Number(f.face_value).toFixed(2) : '10.00');

  // 52W Breakout alert banner
  const alertEl = document.getElementById('modal52WAlert');
  if (alertEl) {
    if (is52H) {
      alertEl.style.display = 'block';
      alertEl.style.background = '#FEF3C7';
      alertEl.style.color = '#B45309';
      alertEl.style.border = '1px solid #F59E0B';
      alertEl.style.padding = '8px 12px';
      alertEl.style.marginBottom = '12px';
      alertEl.style.borderRadius = '6px';
      alertEl.style.fontSize = '12px';
      alertEl.style.fontWeight = '800';
      alertEl.innerHTML = `🔥 52-WEEK RECORD HIGH BREAKOUT: Current price ₹${curPrice.toFixed(2)} has surged past the 52-week peak!`;
    } else if (is52L) {
      alertEl.style.display = 'block';
      alertEl.style.background = '#E0F2FE';
      alertEl.style.color = '#0369A1';
      alertEl.style.border = '1px solid #38BDF8';
      alertEl.style.padding = '8px 12px';
      alertEl.style.marginBottom = '12px';
      alertEl.style.borderRadius = '6px';
      alertEl.style.fontSize = '12px';
      alertEl.style.fontWeight = '800';
      alertEl.innerHTML = `❄️ 52-WEEK RECORD LOW BREAKDOWN: Current price ₹${curPrice.toFixed(2)} has touched a fresh 52-week low!`;
    } else {
      alertEl.style.display = 'none';
    }
  }

  // 52W Meter Bar
  const elLowText = document.getElementById('modalLow52Text');
  const elHighText = document.getElementById('modalHigh52Text');
  const elCMP = document.getElementById('modalCMP');
  const elBar = document.getElementById('modal52WBar');
  if (elLowText) elLowText.textContent = `₹${low52.toFixed(2)}`;
  if (elHighText) elHighText.textContent = `₹${high52.toFixed(2)}`;
  if (elCMP) elCMP.textContent = `₹${curPrice.toFixed(2)}`;
  if (elBar) {
    const range = high52 - low52;
    const pct = range > 0 ? Math.min(100, Math.max(0, ((curPrice - low52) / range) * 100)) : 50;
    elBar.style.width = `${pct.toFixed(1)}%`;
  }

  document.getElementById('detailsModal').classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}

function closeDetailsModal() {
  document.getElementById('detailsModal').classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}

let activeChartTimeframe = 'TODAY'; // 'TODAY' | 'ALL' | 'day_1' | 'day_2'
let activeChartType = 'AREA'; // 'AREA' | 'CANDLE' | 'BAR'

function setChartType(type) {
  if (type !== 'AREA' && type !== 'CANDLE' && type !== 'BAR') type = 'AREA';
  activeChartType = type;
  if (typeof window !== 'undefined') window.activeChartType = type;
  playInstitutionalSound('ui_click');

  const btnArea = document.getElementById('btnChartType_AREA');
  const btnCandle = document.getElementById('btnChartType_CANDLE');
  const btnBar = document.getElementById('btnChartType_BAR');
  if (btnArea) btnArea.className = type === 'AREA' ? 'btn btn-sage' : 'btn btn-outline';
  if (btnCandle) btnCandle.className = type === 'CANDLE' ? 'btn btn-sage' : 'btn btn-outline';
  if (btnBar) btnBar.className = type === 'BAR' ? 'btn btn-sage' : 'btn btn-outline';

  if (currentSelectedTickerForChart) {
    updateFullChartModalData(currentSelectedTickerForChart);
  }
}
window.setChartType = setChartType;

function setChartTimeframe(tf) {
  activeChartTimeframe = tf;
  playInstitutionalSound('ui_click');
  if (currentSelectedTickerForChart) {
    updateFullChartModalData(currentSelectedTickerForChart);
  }
}

// Full interactive chart modal
function openFullChartModal(ticker) {
  currentSelectedTickerForChart = ticker;
  activeChartTimeframe = 'TODAY';
  const modal = document.getElementById('fullChartModal');
  if (modal) modal.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');

  updateFullChartModalData(ticker);
  if (typeof requestAnimationFrame !== 'undefined') {
    requestAnimationFrame(function () {
      if (currentSelectedTickerForChart === ticker) {
        updateFullChartModalData(ticker);
      }
    });
  }
}

function closeFullChartModal() {
  currentSelectedTickerForChart = null;
  document.getElementById('fullChartModal').classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}

function updateFullChartModalData(ticker) {
  if (!latestState) return;
  const stock = latestState.companies.find((c) => c.ticker === ticker);
  if (!stock) return;

  const curDay = (latestState.gameState && latestState.gameState.currentDay) || 1;
  const basePrice = stock.base_price || stock.dayOpenPrice || stock.currentPrice;

  // Render past day buttons dynamically if historyByDay has entries
  const pastDaysContainer = document.getElementById('chartPastDaysButtons');
  if (pastDaysContainer) {
    let btnsHtml = '';
    if (stock.historyByDay) {
      Object.keys(stock.historyByDay).forEach((dayKey) => {
        const dNum = dayKey.replace('day_', '');
        const isAct = activeChartTimeframe === dayKey;
        btnsHtml += `<button type="button" onclick="setChartTimeframe('${dayKey}')" class="btn ${isAct ? 'btn-sage' : 'btn-outline'}" style="padding: 5px 10px; font-size: 11px; font-weight: 700;">Day ${dNum}</button>`;
      });
    }
    pastDaysContainer.innerHTML = btnsHtml;
  }

  const btnToday = document.getElementById('btnChartTf_TODAY');
  const btnAll = document.getElementById('btnChartTf_ALL');
  if (btnToday) btnToday.className = activeChartTimeframe === 'TODAY' ? 'btn btn-sage' : 'btn btn-outline';
  if (btnAll) btnAll.className = activeChartTimeframe === 'ALL' ? 'btn btn-sage' : 'btn btn-outline';

  const btnArea = document.getElementById('btnChartType_AREA');
  const btnCandle = document.getElementById('btnChartType_CANDLE');
  const btnBar = document.getElementById('btnChartType_BAR');
  if (btnArea) btnArea.className = activeChartType === 'AREA' ? 'btn btn-sage' : 'btn btn-outline';
  if (btnCandle) btnCandle.className = activeChartType === 'CANDLE' ? 'btn btn-sage' : 'btn btn-outline';
  if (btnBar) btnBar.className = activeChartType === 'BAR' ? 'btn btn-sage' : 'btn btn-outline';

  // Select appropriate dataset and reference price based on selected timeframe
  let chartHistory = stock.history || [];
  let refOpenPrice = stock.dayOpenPrice;
  let refHigh = stock.dayHigh;
  let refLow = stock.dayLow;

  if (activeChartTimeframe === 'ALL' && Array.isArray(stock.multiDayHistory) && stock.multiDayHistory.length > 1) {
    chartHistory = stock.multiDayHistory.map((pt) => ({
      time: pt.cumulativeTime !== undefined ? pt.cumulativeTime : pt.time,
      price: pt.price,
      day: pt.day,
      isDayBoundary: pt.isDayBoundary
    }));
    refOpenPrice = basePrice;
    const allPrices = chartHistory.map((p) => p.price);
    refHigh = Math.max(...allPrices);
    refLow = Math.min(...allPrices);
  } else if (activeChartTimeframe.startsWith('day_') && stock.historyByDay && stock.historyByDay[activeChartTimeframe]) {
    const snap = stock.historyByDay[activeChartTimeframe];
    chartHistory = snap.history || [];
    refOpenPrice = snap.openPrice || basePrice;
    refHigh = snap.highPrice || refOpenPrice;
    refLow = snap.lowPrice || refOpenPrice;
  }

  const lastPointPrice = chartHistory.length > 0 ? chartHistory[chartHistory.length - 1].price : stock.currentPrice;
  const pctVal = refOpenPrice > 0 ? ((lastPointPrice - refOpenPrice) / refOpenPrice) * 100 : 0;
  const isUp = pctVal >= 0;

  // Multi-day cumulative delta vs Day 1 Base Price
  const allDaysPctVal = basePrice > 0 ? ((stock.currentPrice - basePrice) / basePrice) * 100 : 0;
  const allDaysEl = document.getElementById('chartModalMultiDayPct');
  if (allDaysEl) {
    allDaysEl.textContent = `Vs Day 1 Base (₹${basePrice.toFixed(0)}): ${allDaysPctVal >= 0 ? '+' : ''}${allDaysPctVal.toFixed(2)}%`;
  }

  document.getElementById('chartModalSector').textContent = stock.sector;
  document.getElementById('chartModalTicker').textContent = stock.ticker;
  document.getElementById('chartModalPrice').textContent = `₹${lastPointPrice.toFixed(2)}`;
  document.getElementById('chartModalPrice').className = isUp ? 'price-up' : 'price-down';
  document.getElementById('chartModalPct').textContent = `${isUp ? '+' : ''}${pctVal.toFixed(2)}% ${isUp ? '▲' : '▼'}`;
  document.getElementById('chartModalPct').className = isUp ? 'price-up' : 'price-down';

  document.getElementById('chartModalOpen').textContent = `₹${refOpenPrice.toFixed(2)}`;
  document.getElementById('chartModalHigh').textContent = `₹${refHigh.toFixed(2)}`;
  document.getElementById('chartModalLow').textContent = `₹${refLow.toFixed(2)}`;
  const chartBaseEl = document.getElementById('chartModalBase');
  if (chartBaseEl) {
    chartBaseEl.textContent = `₹${basePrice.toFixed(2)}`;
  }

  const syntheticStockView = {
    ...stock,
    history: chartHistory,
    dayOpenPrice: refOpenPrice,
    dayHigh: refHigh,
    dayLow: refLow
  };

  if (window.drawInteractiveMainChart) {
    drawInteractiveMainChart('largeChartCanvas', syntheticStockView, document.getElementById('largeChartWrap'));
  } else {
    drawSmoothBezierSparkline('largeChartCanvas', chartHistory, refOpenPrice, isUp, true);
  }
}

// Rules & Help Modal
function openRulesHelpModal() {
  document.getElementById('rulesHelpModal').classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}

function closeRulesHelpModal() {
  document.getElementById('rulesHelpModal').classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}

let orderToastTimeout = null;
function showOrderToast(message, isSuccess) {
  const toast = document.getElementById('orderToast');
  if (!toast) return;

  // Single Authoritative Circuit Alert: Suppress secondary orderToast when Circuit Alert HUD is active
  const cbBanner = document.getElementById('circuitBreakerAlertBanner');
  if (cbBanner && !cbBanner.classList.contains('hidden')) {
    return;
  }

  if (orderToastTimeout) clearTimeout(orderToastTimeout);

  toast.innerHTML = `
    <span style="font-size: 16px; margin-right: 6px;">${isSuccess ? '✓' : '⚠️'}</span>
    <span style="flex: 1; word-break: break-word;">${escapeHtml(message)}</span>
    <button onclick="document.getElementById('orderToast').classList.add('hidden')" style="background: none; border: none; color: inherit; cursor: pointer; padding: 0 4px; font-weight: 700; font-size: 14px; opacity: 0.7;">✕</button>
  `;
  toast.className = `toast-notice ${isSuccess ? 'toast-success' : 'toast-error'}`;
  toast.classList.remove('hidden');

  // Give students 6500ms to read detailed error messages, 3500ms for short success
  const duration = isSuccess ? 3500 : 6500;
  orderToastTimeout = setTimeout(() => toast.classList.add('hidden'), duration);
}

// ==========================================
// LIQUIDATE PORTFOLIO MODAL & QUICK ACTIONS
// ==========================================
function openLiquidateModal() {
  if (!latestState || !latestState.portfolio) return;
  const p = latestState.portfolio;
  const heldStocks = latestState.companies.filter((c) => (p.holdings[c.ticker] || 0) > 0);

  if (heldStocks.length === 0) {
    showOrderToast('💼 Your portfolio is already 100% Cash in Hand! No active shares to sell.', false);
    return;
  }

  const tbody = document.getElementById('liquidateTableBody');
  const feeBps = latestState.gameState.transactionFeeBps || 0;
  let totalEstNet = 0;
  let totalEstFee = 0;

  tbody.innerHTML = heldStocks.map((stock) => {
    const qty = p.holdings[stock.ticker] || 0;
    const isBlocked = stock.isEnabled === false || (stock.isHalted && stock.haltDirection !== 'UPPER');
    const gross = +(qty * stock.currentPrice).toFixed(2);
    const fee = +((gross * feeBps) / 10000).toFixed(2);
    const net = +(gross - fee).toFixed(2);
    if (!isBlocked) {
      totalEstNet = +(totalEstNet + net).toFixed(2);
      totalEstFee = +(totalEstFee + fee).toFixed(2);
    }

    return `
      <tr style="border-bottom: 1px solid var(--subtle-border); ${isBlocked ? 'opacity: 0.6;' : ''}">
        <td style="padding: 6px;">
          <strong>${stock.ticker}</strong>
          ${isBlocked ? `<span class="badge badge-paused" style="font-size: 9px; margin-left: 4px;">SKIPPED (${stock.isEnabled === false ? 'DISABLED' : (stock.haltDirection || 'HALTED')})</span>` : (stock.isHalted ? '<span class="badge badge-active" style="font-size: 9px; margin-left: 4px;">UPPER SELL OK</span>' : '')}
        </td>
        <td style="padding: 6px; font-weight: 700;">${qty}</td>
        <td style="padding: 6px;">₹${stock.currentPrice.toFixed(2)}</td>
        <td style="padding: 6px; text-align: right; font-weight: 700; color: ${isBlocked ? 'var(--text-muted)' : 'var(--price-up)'};">
          ${isBlocked ? 'Skipped' : '₹' + net.toFixed(2)}
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('liquidateTotalEstCash').textContent = `₹${totalEstNet.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('liquidateEstFee').textContent = `₹${totalEstFee.toFixed(2)} (${feeBps} bps)`;
  const cashAfter = (p.cash || 0) + totalEstNet;
  document.getElementById('liquidateEstCashAfter').textContent = `₹${cashAfter.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  document.getElementById('liquidateModal').classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}

function closeLiquidateModal() {
  releaseActionLockById('btnConfirmLiquidate');
  const modal = document.getElementById('liquidateModal');
  if (modal) modal.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}

function executeLiquidateAll() {
  if (!ws || !sessionToken) return;
  const btn = document.getElementById('btnConfirmLiquidate');
  if (btn && btn.disabled) return;
  if (btn) {
    applyActionContractLock(btn, 'Liquidating All Shares...');
  }
  ws.send(JSON.stringify({
    action: 'LIQUIDATE_ALL',
    session_token: sessionToken
  }));
}

function quickSellAllStock(ticker, qty) {
  if (!ws || !sessionToken || !latestState) return;
  const stock = latestState.companies.find((c) => c.ticker === ticker);
  if (!stock) return;

  if (latestState.gameState.isPaused || latestState.gameState.isConcluded) {
    showOrderToast('⏸️ Market is currently paused. Cannot sell right now.', false);
    return;
  }

  if (stock.isHalted && stock.haltDirection !== 'UPPER') {
    showOrderToast(`⚡ Lower Circuit Halt: Selling ${stock.ticker} is currently frozen. Only BUY counter-orders accepted.`, false);
    return;
  }

  // ⚡ Fast 1-Click Execution: Zero blocking browser popups!
  sendOrder(stock.ticker, 'SELL', qty);
}

// ==========================================
// 5. PROJECTOR VIEW RENDERER
// ==========================================
// 5. INTELLIGENT PROJECTOR VIEW & MULTI-SCENE CYCLE ENGINE
// ==========================================
let localProjectorCycleIndex = 0;
let lastProjectorCycleSwitchTime = Date.now();
let lastProjectorPageFlipTime = Date.now();
let currentProjectorBoardPage = 1;
let currentProjectorLeaderboardPage = 1;
let projectorCardsPerPage = 8;
let isProjectorBoardPaused = false;
let projectorBoardAutoFlipInterval = null;
let currentProjectorActiveScene = 'SCENE_MARKET_BOARD';
const PROJECTOR_CYCLE_SCENES = ['SCENE_MARKET_BOARD', 'SCENE_INDICES', 'SCENE_STRATEGY', 'SCENE_LEADERBOARD', 'SCENE_NEWS'];

// Universal Projector Pager Engine (v4.0 Pillar 4)
const ProjectorPager = {
  computeCapacity() {
    const w = (typeof window !== 'undefined' && window.innerWidth) || (document.documentElement && document.documentElement.clientWidth) || 1920;
    const h = (typeof window !== 'undefined' && window.innerHeight) || (document.documentElement && document.documentElement.clientHeight) || 1080;
    const aspect = w / (h || 1);
    if (w >= 3000) {
      return 12; // 4x3 grid on 4K ultra-wide
    } else if (aspect < 1.45 || h < 800) {
      return 6;  // 3x2 grid on 4:3 legacy projectors (1024x768)
    } else {
      return 8;  // 4x2 grid on 16:9 standard 1080p
    }
  },
  getBoardPages(companies) {
    const active = (companies || []).filter(c => c.isEnabled !== false);
    const cap = this.computeCapacity();
    const totalPages = Math.max(1, Math.ceil(active.length / cap));
    return { active, cap, totalPages };
  },
  getLeaderboardCapacity() {
    // 8 teams per page (4 per column) gives optimal auditorium visibility so the last person in the hall can read it clearly
    return 8;
  },
  getLeaderboardPages(teamList) {
    const cap = this.getLeaderboardCapacity();
    const list = teamList || [];
    const totalPages = Math.max(1, Math.ceil(list.length / cap));
    return { cap, totalPages };
  }
};

// ========================================== 
// LIVE AUDIENCE EVENT NARRATIVE & TIMELINE SYNTHESIZER
// ========================================== 
function updateProjectorNarrativeTimeline(state) {
  const { gameState, companies, leaderboard } = state;
  if (!gameState) return;

  const curDay = gameState.currentDay || 1;
  const totDays = gameState.totalDays || 3;
  const elapsed = gameState.elapsedSeconds || 0;
  const duration = gameState.dayDurationSeconds || gameState.dayDuration || 1800;
  const progressRatio = duration > 0 ? elapsed / duration : 0;

  const isScheduled = gameState.status === 'SCHEDULED';
  const isStandby = (gameState.status === 'STANDBY' || (elapsed === 0 && gameState.status !== 'LIVE' && gameState.status !== 'COUNTDOWN')) && !isScheduled;
  const isDayCompleted = gameState.status === 'DAY_COMPLETED' || gameState.status === 'MARKET_CLOSED';
  const isConcluded = gameState.isConcluded || gameState.status === 'COMPLETED' || gameState.status === 'CHAMPIONSHIP_CONCLUDED';
  const isPaused = gameState.isPaused;

  // 1. Determine active step (1 to 5)
  let activeStep = 1;
  if (isConcluded || (isDayCompleted && curDay >= totDays)) {
    activeStep = 5; // SETTLEMENT
  } else if (isDayCompleted) {
    activeStep = 5; // SETTLEMENT
  } else if (isStandby || isScheduled || elapsed === 0) {
    activeStep = 1; // OPENING BELL
  } else if (progressRatio < 0.35) {
    activeStep = 1; // OPENING BELL / MORNING RUSH
  } else if (progressRatio < 0.70) {
    activeStep = 2; // MID-SESSION
  } else if (progressRatio < 0.90) {
    activeStep = 3; // POWER HOUR
  } else {
    activeStep = 4; // CLOSING BELL
  }

  // Update Stepper UI pills
  for (let s = 1; s <= 5; s++) {
    const stepEl = document.getElementById(`projStep_${s}`);
    if (stepEl) {
      if (s === activeStep) {
        stepEl.className = 'proj-timeline-step active';
      } else if (s < activeStep) {
        stepEl.className = 'proj-timeline-step completed';
      } else {
        stepEl.className = 'proj-timeline-step';
      }
    }
  }

  // 2. Generate Audience Storyline Wire Text
  const narrativeTextEl = document.getElementById('projNarrativeText');
  if (narrativeTextEl) {
    let storyText = '';
    const haltedStock = (companies || []).find(c => c.isHalted && c.isEnabled !== false);
    const activeCompanies = (companies || []).filter(c => c.isEnabled !== false);
    let topGainer = null;
    if (activeCompanies.length > 0) {
      const sorted = [...activeCompanies].sort((a, b) => {
        const da = a.dayOpenPrice > 0 ? (a.currentPrice - a.dayOpenPrice) / a.dayOpenPrice : 0;
        const db = b.dayOpenPrice > 0 ? (b.currentPrice - b.dayOpenPrice) / b.dayOpenPrice : 0;
        return db - da;
      });
      topGainer = sorted[0];
    }
    const leaderTeam = (leaderboard && leaderboard.length > 0) ? leaderboard[0] : null;

    if (isConcluded) {
      storyText = `🏆 CHAMPIONSHIP CONCLUDED: All ${curDay} days finalized. Final audit verified. Ready for the Grand Awards Ceremony!`;
    } else if (isDayCompleted) {
      storyText = `🔔 DAY ${curDay} TRADING CONCLUDED: Portfolios locked. All student gains and deductions audited. Stand by for next session.`;
    } else if (isPaused) {
      storyText = gameState.pauseMode === 'BLACKOUT'
        ? '🕶️ BLACKOUT MODE: Desks are trading blind. Market paused safely by host.'
        : '⏸️ MARKET PAUSED: Host has temporarily frozen trading. Portfolios and prices are completely secure.';
    } else if (isStandby) {
      storyText = curDay > 1
        ? `⏳ DAY ${curDay} PRE-MARKET: Desks are preparing orders. Host will launch the live 3-second countdown shortly.`
        : '⏳ PRE-MARKET OPENING: Terminals armed across all trading desks. Opening bell in a moment.';
    } else if (haltedStock) {
      storyText = `⚡ CIRCUIT HALT: ${haltedStock.name || haltedStock.ticker} hit the circuit limit! Trading halted to protect market stability.`;
    } else if (gameState.newsHistory && gameState.newsHistory.length > 0 && (Date.now() - (gameState.newsHistory[0].publishedEpochMs || Date.parse(gameState.newsHistory[0].timestamp) || 0)) < 45000) {
      const n = gameState.newsHistory[0];
      storyText = `📰 BREAKING NEWS: "${(n.headline || '').toUpperCase()}" — ${n.simple_explanation || 'Market digesting price shock.'}`;
    } else if (leaderTeam && topGainer) {
      const gainPct = topGainer.dayOpenPrice > 0 ? ((topGainer.currentPrice - topGainer.dayOpenPrice) / topGainer.dayOpenPrice) * 100 : 0;
      storyText = `📈 LIVE FLOOR: ${leaderTeam.name || 'Leader'} in 1st place with ${formatINR(leaderTeam.netWorth || 500000)} • ${topGainer.ticker} leading market (${gainPct >= 0 ? '+' : ''}${gainPct.toFixed(1)}%)`;
    } else {
      storyText = `🔴 LIVE TRADING: Day ${curDay} • Continuous sub-millisecond order matching • Real-time student portfolio standings`;
    }
    narrativeTextEl.textContent = storyText;
  }

  // 3. Compute Market Sentiment Gauge
  const sentimentEl = document.getElementById('projNarrativeSentiment');
  const sentimentIconEl = document.getElementById('projSentimentIcon');
  const sentimentTextEl = document.getElementById('projSentimentText');
  if (sentimentEl && sentimentIconEl && sentimentTextEl) {
    const activeCompanies = (companies || []).filter(c => c.isEnabled !== false);
    let advancing = 0;
    let declining = 0;
    activeCompanies.forEach(c => {
      const open = c.dayOpenPrice || c.base_price || c.currentPrice;
      if (c.currentPrice > open) advancing++;
      else if (c.currentPrice < open) declining++;
    });
    const tot = activeCompanies.length || 1;
    const advPct = Math.round((advancing / tot) * 100);

    if (advancing > declining) {
      sentimentEl.className = 'proj-narrative-sentiment sentiment-bullish';
      sentimentIconEl.textContent = '🐂';
      sentimentTextEl.textContent = `BULLISH FLOOR (${advPct}% Advancing)`;
    } else if (declining > advancing) {
      sentimentEl.className = 'proj-narrative-sentiment sentiment-bearish';
      sentimentIconEl.textContent = '🐻';
      sentimentTextEl.textContent = `BEARISH FLOOR (${Math.round((declining / tot) * 100)}% Declining)`;
    } else {
      sentimentEl.className = 'proj-narrative-sentiment sentiment-neutral';
      sentimentIconEl.textContent = '⚖️';
      sentimentTextEl.textContent = 'MARKET BALANCED';
    }
  }
}

function renderProjectorView(state) {
  const { gameState, companies, leaderboard, marketIndices, teamSectorAllocations, projectorState } = state;
  if (!gameState || !companies) return;
  updateProjectorNarrativeTimeline(state);

  const dayEl = document.getElementById('projDayText');
  if (dayEl) dayEl.textContent = `DAY ${gameState.currentDay} / ${gameState.totalDays}`;

  const isScheduled = gameState.status === 'SCHEDULED';
  const isDayCompleted = gameState.status === 'DAY_COMPLETED' || gameState.status === 'MARKET_CLOSED';
  const isTournamentFinished = gameState.isConcluded ||
    gameState.status === 'COMPLETED' ||
    gameState.status === 'CHAMPIONSHIP_CONCLUDED' ||
    gameState.status === 'FINAL_ANALYSIS' ||
    gameState.status === 'WINNER_ANNOUNCEMENT' ||
    (gameState.currentDay >= gameState.totalDays && isDayCompleted);

  const isStandby = (gameState.status === 'STANDBY' || (gameState.elapsedSeconds === 0 && gameState.status !== 'LIVE' && gameState.status !== 'COUNTDOWN')) && !isScheduled && !isTournamentFinished && !isDayCompleted;
  const isPaused = gameState.isPaused && !isStandby && !isScheduled && !gameState.isConcluded && !isDayCompleted && !isTournamentFinished;
  const isMarketClosed = isDayCompleted;

  const remMs = (isScheduled && gameState.scheduledStartTime)
    ? Math.max(0, new Date(gameState.scheduledStartTime).getTime() - Date.now())
    : 0;
  const remSec = Math.floor(remMs / 1000);

  // Standby & Scheduled Banner
  const projStandbyBanner = document.getElementById('projStandbyBanner');
  if (projStandbyBanner) {
    if (isScheduled) {
      // Dedicated auditorium hero timer (#projEventOpeningHero) handles scheduled state
      projStandbyBanner.classList.add('hidden');
    } else if (isStandby) {
      projStandbyBanner.classList.remove('hidden');
      const bBadge = document.getElementById('projStandbyDayBadge');
      const bTitle = document.getElementById('projStandbyTitle');
      const bSub = document.getElementById('projStandbySub');
      if (bBadge) bBadge.textContent = `DAY ${gameState.currentDay} STANDBY`;
      if (bTitle) bTitle.textContent = `Day ${gameState.currentDay} Standby • Waiting for Host to Open Floor`;
      if (bSub) bSub.textContent = gameState.currentDay > 1
        ? `Day ${gameState.currentDay - 1} concluded! Stand by for host to launch the opening countdown.`
        : `Market opening shortly. Stand by on your trading terminals for host signal.`;
    } else {
      projStandbyBanner.classList.add('hidden');
    }
  }

  // Pre-calculate isWinnerActive to prevent TDZ crash (v4.0 BUG-01)
  const isWinnerActive = (projectorState && projectorState.isWinnerActive) || (gameState.status === 'WINNER_ANNOUNCEMENT');

  // Day Completed Presentation Banner
  const projDayCompletedBanner = document.getElementById('projDayCompletedBanner');
  if (projDayCompletedBanner) {
    if (isDayCompleted || (isTournamentFinished && !isWinnerActive)) {
      projDayCompletedBanner.classList.remove('hidden');
      const bBadge = document.getElementById('projDayCompletedBadge');
      const bTitle = document.getElementById('projDayCompletedTitle');
      const bSub = document.getElementById('projDayCompletedSub');
      if (gameState.currentDay >= gameState.totalDays) {
        if (bBadge) bBadge.textContent = 'ALL TRADING DAYS COMPLETED';
        if (bTitle) bTitle.textContent = 'Championship Final Round Concluded • Official Session Standings';
        if (bSub) bSub.textContent = 'All competition trading has concluded. All portfolios audited and locked. Ready for awards ceremony.';
      } else {
        if (bBadge) bBadge.textContent = `DAY ${gameState.currentDay} COMPLETED`;
        if (bTitle) bTitle.textContent = `Day ${gameState.currentDay} Concluded • Official Session Standings`;
        if (bSub) bSub.textContent = `Day ${gameState.currentDay} trading has ended. All portfolios audited and locked. Waiting for host to launch Day ${gameState.currentDay + 1}.`;
      }
    } else {
      projDayCompletedBanner.classList.add('hidden');
    }
  }

  // Paused Announcement Banner
  const projPauseBanner = document.getElementById('projPauseBanner');
  if (projPauseBanner) {
    if (isPaused) {
      projPauseBanner.classList.remove('hidden');
      const pTitle = document.getElementById('projPauseTitle');
      const pSub = document.getElementById('projPauseSub');
      if (gameState.pauseMode === 'EMERGENCY_HALT') {
        if (pTitle) pTitle.textContent = 'Emergency Halt — Market Frozen by Host';
        if (pSub) pSub.textContent = 'All trading is suspended. Please wait for the host to resume or conclude the day.';
      } else if (gameState.pauseMode === 'BLACKOUT') {
        if (pTitle) pTitle.textContent = 'Market Under Blind Blackout';
        if (pSub) pSub.textContent = 'Desks are in blind mode. Prices and orders are paused until host resumes with 3-second countdown.';
      } else {
        if (pTitle) pTitle.textContent = 'Market Paused by Host Control';
        if (pSub) pSub.textContent = 'All share prices and portfolio balances are frozen safely. Trading will resume with a 3-second live countdown.';
      }
    } else {
      projPauseBanner.classList.add('hidden');
    }
  }

  const clockEl = document.getElementById('projClockText');
  if (clockEl) {
    if (isScheduled) {
      clockEl.textContent = `OPENS IN: ${formatMMSS(remSec)}`;
      clockEl.style.color = '#D97706';
    } else if (isStandby) {
      clockEl.textContent = `STANDBY • 00:00`;
      clockEl.style.color = '';
    } else if (isDayCompleted) {
      clockEl.textContent = `SESSION CONCLUDED`;
      clockEl.style.color = 'var(--champagne-accent)';
    } else if (isPaused) {
      clockEl.textContent = `PAUSED • ${formatMMSS(gameState.elapsedSeconds)}`;
      clockEl.style.color = 'var(--warning-amber)';
    } else {
      clockEl.textContent = `CLOCK: ${formatMMSS(gameState.elapsedSeconds)}`;
      clockEl.style.color = '';
    }
  }

  const statusEl = document.getElementById('projStatusText');
  if (statusEl) {
    if (isScheduled) {
      statusEl.textContent = `⏳ OPENS IN ${formatMMSS(remSec)}`;
      statusEl.className = 'badge badge-champagne';
    } else if (isStandby) {
      statusEl.textContent = `DAY ${gameState.currentDay} STANDBY`;
      statusEl.className = 'badge badge-champagne';
    } else if (isDayCompleted) {
      statusEl.textContent = `🔔 DAY ${gameState.currentDay} CONCLUDED`;
      statusEl.className = 'badge badge-champagne';
    } else if (isPaused) {
      statusEl.textContent = gameState.pauseMode === 'BLACKOUT' ? '🕶️ BLACKOUT PAUSED' : '⏸️ MARKET PAUSED';
      statusEl.className = 'badge badge-paused';
    } else {
      statusEl.textContent = 'ACTIVE TRADING';
      statusEl.className = 'badge badge-active';
    }
  }

  const tickerEl = document.getElementById('projectorTickerText');
  if (tickerEl) {
    if (isScheduled) {
      tickerEl.textContent = `⏳ PRE-MARKET COUNTDOWN: Day ${gameState.currentDay} opens in ${formatMMSS(remSec)}. All terminals armed. Review your desk strategies!`;
    } else if (isStandby) {
      tickerEl.textContent = `⏳ STANDBY: Day ${gameState.currentDay} will open with a 3-second live countdown when host starts the session. Review your desk strategies.`;
    } else if (isDayCompleted) {
      tickerEl.textContent = `🔔 DAY ${gameState.currentDay} CONCLUDED: Trading has ended. Audited standings and net worth valuations displayed on leaderboard. Please wait for host to start Day ${gameState.currentDay + 1}.`;
    } else if (isPaused) {
      tickerEl.textContent = `⏸️ MARKET PAUSED: All trading is frozen. Market will resume with an authoritative 3-second countdown.`;
    } else if (gameState.newsHistory && gameState.newsHistory.length > 0) {
      const latestNews = gameState.newsHistory[0];
      tickerEl.textContent = `[DAY ${latestNews.day} • ${latestNews.type || 'WIRE'}] "${(latestNews.headline || '').toUpperCase()}" — ${latestNews.simple_explanation || ''}`;
    } else {
      tickerEl.textContent = `🔴 LIVE MARKET • Day ${gameState.currentDay || 1} • Continuous Order Matching • Real-time Net Worth Standings`;
    }
  }

  const mainStage = document.getElementById('projectorMainStage');
  const winnerStage = document.getElementById('projectorWinnerStage');
  const resetSceneEl = document.getElementById('projSceneReset');
  const setupSceneEl = document.getElementById('projSceneSetup');
  const readySceneEl = document.getElementById('projSceneReady');
  const heroEl = document.getElementById('projEventOpeningHero');

  const sceneElements = {
    SCENE_MARKET_BOARD: document.getElementById('projSceneMarketBoardWrapper') || document.getElementById('projSceneMarketBoard'),
    SCENE_INDICES: document.getElementById('projSceneIndices'),
    SCENE_STRATEGY: document.getElementById('projSceneStrategy'),
    SCENE_LEADERBOARD: document.getElementById('projSceneLeaderboard'),
    SCENE_NEWS: document.getElementById('projSceneNews')
  };

  // If winner announcement is triggered by host, show embedded winner stage on projector
  if (isWinnerActive) {
    cleanupProjectorPaginationTimers();
    if (mainStage) mainStage.classList.add('hidden');
    if (winnerStage) winnerStage.classList.remove('hidden');
    const sceneBadge = document.getElementById('projSceneBadge');
    if (sceneBadge) {
      sceneBadge.textContent = '👑 AWARDS CEREMONY: GRAND WINNER REVEAL';
      sceneBadge.className = 'badge badge-champagne';
    }
    renderEmbeddedProjectorWinnerStage(state);
    return;
  }

  // Normal display: show mainStage
  if (winnerStage) winnerStage.classList.add('hidden');
  if (mainStage) mainStage.classList.remove('hidden');

  // SCENE A: TOURNAMENT RESET
  const isResetState = gameState.isReset || gameState.status === 'RESET';
  if (isResetState) {
    cleanupProjectorPaginationTimers();
    if (resetSceneEl) {
      resetSceneEl.classList.remove('hidden');
      const msgEl = document.getElementById('projResetAudienceMessage');
      if (msgEl && gameState.resetMessage) msgEl.textContent = gameState.resetMessage;
    }
    if (setupSceneEl) setupSceneEl.classList.add('hidden');
    if (readySceneEl) readySceneEl.classList.add('hidden');
    if (heroEl) heroEl.classList.add('hidden');
    Object.values(sceneElements).forEach(el => el && el.classList.add('hidden'));
    const sceneBadge = document.getElementById('projSceneBadge');
    if (sceneBadge) {
      sceneBadge.textContent = '🔄 TOURNAMENT RESET';
      sceneBadge.className = 'badge badge-paused';
    }
    return;
  }
  if (resetSceneEl) resetSceneEl.classList.add('hidden');

  // SCENE B: HOST IS SETTING UP EVENT
  const isSetupState = gameState.status === 'SETUP' || (!gameState.configLocked && gameState.status === 'SETUP');
  if (isSetupState) {
    cleanupProjectorPaginationTimers();
    if (setupSceneEl) setupSceneEl.classList.remove('hidden');
    if (readySceneEl) readySceneEl.classList.add('hidden');
    if (heroEl) heroEl.classList.add('hidden');
    Object.values(sceneElements).forEach(el => el && el.classList.add('hidden'));
    const sceneBadge = document.getElementById('projSceneBadge');
    if (sceneBadge) {
      sceneBadge.textContent = '⚙️ SETUP IN PROGRESS';
      sceneBadge.className = 'badge badge-champagne';
    }
    return;
  }
  if (setupSceneEl) setupSceneEl.classList.add('hidden');

  // SCENE C: SETUP COMPLETE, DAY 1 NOT STARTED (PRE-MARKET SHOWCASE)
  const isPreEventDay1 = (gameState.status === 'STANDBY' || !gameState.status) &&
    (gameState.currentDay === 1 || !gameState.currentDay) &&
    (gameState.elapsedSeconds === 0 || !gameState.elapsedSeconds) &&
    !isScheduled &&
    gameState.status !== 'LIVE' &&
    gameState.status !== 'COUNTDOWN';

  if (isPreEventDay1) {
    cleanupProjectorPaginationTimers();
    if (readySceneEl) {
      readySceneEl.classList.remove('hidden');
      const teamsCount = Object.keys(leaderboard || {}).length || (state.roster ? state.roster.length : 16);
      const eqCount = (companies || []).filter(c => c.isEnabled !== false).length;
      const tEl = document.getElementById('projReadyTeamsCount');
      const eqEl = document.getElementById('projReadyEquitiesCount');
      const dEl = document.getElementById('projReadyDaysCount');
      const cEl = document.getElementById('projReadyCircuitCount');
      const titleEl = document.getElementById('projReadyEventTitle');
      const instEl = document.getElementById('projReadyInstitution');
      if (tEl) tEl.textContent = `${teamsCount} Desks Ready`;
      if (eqEl) eqEl.textContent = `${eqCount} Equities Selected`;
      if (dEl) dEl.textContent = `${gameState.totalDays || 3} Days Tournament`;
      if (cEl) cEl.textContent = `±${gameState.circuitBreakerPercent || 20}% Circuit Limit`;
      if (titleEl && gameState.title) titleEl.textContent = gameState.title;
      if (instEl && gameState.institution) instEl.textContent = gameState.institution;
    }
    if (heroEl) heroEl.classList.add('hidden');
    Object.values(sceneElements).forEach(el => el && el.classList.add('hidden'));
    const sceneBadge = document.getElementById('projSceneBadge');
    if (sceneBadge) {
      sceneBadge.textContent = '★ READY TO BEGIN';
      sceneBadge.className = 'badge badge-champagne';
    }
    return;
  }
  if (readySceneEl) readySceneEl.classList.add('hidden');

  // SCENE D: SCHEDULED OR OPENING COUNTDOWN
  if (isScheduled) {
    cleanupProjectorPaginationTimers();
    if (heroEl) {
      heroEl.classList.remove('hidden');
      renderProjectorHeroCountdown(state, remSec);
    }
    const sceneBadge = document.getElementById('projSceneBadge');
    if (sceneBadge) {
      sceneBadge.textContent = `⏳ PRE-MARKET: OPENS IN ${formatMMSS(remSec)}`;
      sceneBadge.className = 'badge badge-champagne';
    }
    Object.values(sceneElements).forEach(el => el && el.classList.add('hidden'));
    return;
  }
  if (heroEl) heroEl.classList.add('hidden');

  // SCENE E & G: LIVE TRADING OR CONCLUDED DAY
  const mode = (projectorState && projectorState.mode) || 'AUTO_CYCLE';
  const durationSec = (projectorState && projectorState.sceneDurationSeconds) || 12;

  let activeScene = 'SCENE_MARKET_BOARD';
  let curSubPage = 1;
  let pageCount = 1;
  let subPageDurationSec = durationSec;

  const now = Date.now();
  if (isDayCompleted || (isStandby && gameState.currentDay > 1)) {
    // Concluded Day: show official Daily Leaderboard with automatic multi-batch pagination
    activeScene = 'SCENE_LEADERBOARD';
    pageCount = ProjectorPager.getLeaderboardPages(leaderboard || state.leaderboard || []).totalPages;
    subPageDurationSec = 8;
    if (pageCount > 1 && now - lastProjectorPageFlipTime >= subPageDurationSec * 1000) {
      lastProjectorPageFlipTime = now;
      currentProjectorLeaderboardPage = (currentProjectorLeaderboardPage % pageCount) + 1;
    }
    curSubPage = currentProjectorLeaderboardPage;
  } else if (mode === 'FIXED_SCREEN') {
    activeScene = (projectorState && projectorState.currentScene) || 'SCENE_MARKET_BOARD';
    subPageDurationSec = 8;
    if (activeScene === 'SCENE_MARKET_BOARD') {
      pageCount = ProjectorPager.getBoardPages(companies).totalPages;
      if (pageCount > 1 && now - lastProjectorPageFlipTime >= subPageDurationSec * 1000) {
        lastProjectorPageFlipTime = now;
        currentProjectorBoardPage = (currentProjectorBoardPage % pageCount) + 1;
      }
      curSubPage = currentProjectorBoardPage;
    } else if (activeScene === 'SCENE_LEADERBOARD') {
      pageCount = ProjectorPager.getLeaderboardPages(leaderboard || state.leaderboard || []).totalPages;
      if (pageCount > 1 && now - lastProjectorPageFlipTime >= subPageDurationSec * 1000) {
        lastProjectorPageFlipTime = now;
        currentProjectorLeaderboardPage = (currentProjectorLeaderboardPage % pageCount) + 1;
      }
      curSubPage = currentProjectorLeaderboardPage;
    }
  } else {
    // AUTO_CYCLE: Page-Aware Scene Auto-Cycling (v4.0 Pillar 4)
    const curSceneName = PROJECTOR_CYCLE_SCENES[localProjectorCycleIndex];

    if (curSceneName === 'SCENE_MARKET_BOARD') {
      pageCount = ProjectorPager.getBoardPages(companies).totalPages;
      curSubPage = currentProjectorBoardPage;
    } else if (curSceneName === 'SCENE_LEADERBOARD') {
      pageCount = ProjectorPager.getLeaderboardPages(leaderboard || state.leaderboard || []).totalPages;
      curSubPage = currentProjectorLeaderboardPage;
    }

    subPageDurationSec = Math.max(6, Math.floor(durationSec / Math.max(1, pageCount)));

    if (now - lastProjectorPageFlipTime >= subPageDurationSec * 1000) {
      lastProjectorPageFlipTime = now;
      if (curSceneName === 'SCENE_MARKET_BOARD' && curSubPage < pageCount) {
        currentProjectorBoardPage++;
        curSubPage = currentProjectorBoardPage;
      } else if (curSceneName === 'SCENE_LEADERBOARD' && curSubPage < pageCount) {
        currentProjectorLeaderboardPage++;
        curSubPage = currentProjectorLeaderboardPage;
      } else {
        // Reset subpage and advance to next scene
        currentProjectorBoardPage = 1;
        currentProjectorLeaderboardPage = 1;
        localProjectorCycleIndex = (localProjectorCycleIndex + 1) % PROJECTOR_CYCLE_SCENES.length;
        lastProjectorCycleSwitchTime = now;
      }
    }
    activeScene = PROJECTOR_CYCLE_SCENES[localProjectorCycleIndex];
  }

  // Update Scene Badge in header
  const sceneBadge = document.getElementById('projSceneBadge');
  if (sceneBadge) {
    const sceneNames = {
      SCENE_MARKET_BOARD: 'ALL-STOCKS BOARD',
      SCENE_INDICES: 'MARKET INDICES',
      SCENE_STRATEGY: 'SECTOR STRATEGY',
      SCENE_LEADERBOARD: isDayCompleted ? `DAY ${gameState.currentDay} RESULTS` : 'LIVE STANDINGS',
      SCENE_NEWS: 'BREAKING NEWS'
    };
    const sName = sceneNames[activeScene] || activeScene;
    if (mode === 'AUTO_CYCLE' && !isDayCompleted) {
      const remainingSec = Math.max(1, Math.ceil((subPageDurationSec * 1000 - (Date.now() - lastProjectorPageFlipTime)) / 1000));
      const pageInfo = pageCount > 1 ? ` • P${curSubPage}/${pageCount}` : '';
      sceneBadge.textContent = `🔄 CYCLE: ${sName}${pageInfo} (${remainingSec}s)`;
      sceneBadge.className = 'badge badge-champagne';
    } else {
      sceneBadge.textContent = `📌 ${sName}`;
      sceneBadge.className = 'badge badge-sage';
    }
  }

  currentProjectorActiveScene = activeScene;

  // Normal scene toggling:
  Object.keys(sceneElements).forEach((sKey) => {
    const el = sceneElements[sKey];
    if (el) {
      if (sKey === activeScene) el.classList.remove('hidden');
      else el.classList.add('hidden');
    }
  });

  // Extract real-time indices list before scene branch to prevent TDZ ReferenceError
  const projIndicesList = marketIndices || (gameState && gameState.marketIndices) || calculateClientIndices(companies);

  // Render scene-specific contents
  if (activeScene === 'SCENE_MARKET_BOARD') {
    renderProjectorMarketBoard((companies || []).filter((c) => c.isEnabled !== false));
  } else if (activeScene === 'SCENE_INDICES') {
    renderProjectorIndices(projIndicesList);
  } else if (activeScene === 'SCENE_STRATEGY') {
    renderProjectorStrategy(teamSectorAllocations || state.teamSectorAllocations || []);
  } else if (activeScene === 'SCENE_LEADERBOARD') {
    renderProjectorLeaderboard(leaderboard || state.leaderboard || [], gameState, state);
  } else if (activeScene === 'SCENE_NEWS') {
    renderProjectorNews(gameState.newsHistory || []);
  }

  // Update indices bars if present
  renderAllIndicesBars(projIndicesList);
}

// ==========================================
// AUDITORIUM PROJECTOR HERO COUNTDOWN ENGINE
// ==========================================
let projectorHeroTickerHandle = null;

function renderProjectorHeroCountdown(state, remSec) {
  const { gameState, companies, leaderboard } = state;
  if (!gameState) return;

  const titleEl = document.getElementById('projHeroEventTitle');
  const instEl = document.getElementById('projHeroInstitution');
  const sessionPill = document.getElementById('projHeroSessionPill');
  const digitsEl = document.getElementById('projHeroTimerDigits');
  const fillEl = document.getElementById('projHeroProgressBarFill');
  const targetTimeEl = document.getElementById('projHeroTargetTimeDisplay');
  const desksEl = document.getElementById('projHeroDesksCount');
  const equitiesEl = document.getElementById('projHeroEquitiesCount');
  const durEl = document.getElementById('projHeroDurationDisplay');
  const circuitEl = document.getElementById('projHeroCircuitDisplay');

  if (titleEl) titleEl.textContent = gameState.title || 'The Trading Floor Championship';
  if (instEl) instEl.textContent = gameState.institution || 'Gujarat Technological University • SSASIT';
  if (sessionPill) sessionPill.textContent = `DAY ${gameState.currentDay || 1} PRE-MARKET`;

  if (desksEl) {
    const count = Object.keys(leaderboard || {}).length || 3;
    desksEl.textContent = `${count} Desks Armed`;
  }
  if (equitiesEl) {
    const compCount = (companies || []).filter(c => c.isEnabled !== false).length || 8;
    equitiesEl.textContent = `${compCount} Real Equities`;
  }
  if (durEl) {
    const mins = Math.round((gameState.dayDurationSeconds || 1800) / 60);
    durEl.textContent = `${mins} Minutes`;
  }
  if (circuitEl) {
    circuitEl.textContent = `±${gameState.circuitBreakerPercent || 20}% Circuit Limit`;
  }

  // Format digits
  const hrs = Math.floor(remSec / 3600);
  const mins = Math.floor((remSec % 3600) / 60);
  const secs = remSec % 60;
  let formatted = '';
  if (hrs > 0) {
    formatted = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  } else {
    formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  if (digitsEl) {
    if (remSec <= 3 && remSec > 0) {
      digitsEl.textContent = `${remSec}`;
      digitsEl.style.transform = 'scale(1.18)';
      digitsEl.style.color = '#F59E0B';
      setTimeout(() => { if (digitsEl) digitsEl.style.transform = 'scale(1)'; }, 150);
    } else if (remSec === 0) {
      digitsEl.textContent = 'OPEN!';
      digitsEl.style.color = 'var(--price-up)';
    } else {
      digitsEl.textContent = formatted;
      digitsEl.style.color = '#FFFFFF';
    }
  }

  if (targetTimeEl && gameState.scheduledStartTime) {
    try {
      const dt = new Date(gameState.scheduledStartTime);
      targetTimeEl.textContent = `Scheduled Floor Opening: ${formatClock12H(dt)} • Synchronized Live Clock`;
    } catch (e) {
      targetTimeEl.textContent = `Opening in ${formatted}`;
    }
  }

  if (fillEl) {
    const maxSec = 300;
    const pct = Math.min(100, Math.max(5, (remSec / maxSec) * 100));
    fillEl.style.width = `${pct}%`;
  }

  ensureProjectorHeroTicker();
}

function ensureProjectorHeroTicker() {
  if (projectorHeroTickerHandle) return;
  projectorHeroTickerHandle = setInterval(() => {
    if (!latestState || !latestState.gameState) return;
    const gs = latestState.gameState;
    if (gs.status !== 'SCHEDULED' || !gs.scheduledStartTime) {
      clearInterval(projectorHeroTickerHandle);
      projectorHeroTickerHandle = null;
      return;
    }
    const remMs = Math.max(0, new Date(gs.scheduledStartTime).getTime() - Date.now());
    const remSec = Math.floor(remMs / 1000);
    const digitsEl = document.getElementById('projHeroTimerDigits');
    const hrs = Math.floor(remSec / 3600);
    const mins = Math.floor((remSec % 3600) / 60);
    const secs = remSec % 60;
    const formatted = hrs > 0
      ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (digitsEl) {
      if (remSec <= 3 && remSec > 0) {
        digitsEl.textContent = `${remSec}`;
        digitsEl.style.transform = 'scale(1.18)';
        digitsEl.style.color = '#F59E0B';
        setTimeout(() => { if (digitsEl) digitsEl.style.transform = 'scale(1)'; }, 150);
      } else if (remSec === 0) {
        digitsEl.textContent = 'OPEN!';
        digitsEl.style.color = 'var(--price-up)';
      } else {
        digitsEl.textContent = formatted;
        digitsEl.style.color = '#FFFFFF';
      }
    }
    const clockEl = document.getElementById('projClockText');
    if (clockEl) clockEl.textContent = `OPENS IN: ${formatted}`;
    const statusEl = document.getElementById('projStatusText');
    if (statusEl) statusEl.textContent = `⏳ OPENS IN ${formatted}`;
    const fillEl = document.getElementById('projHeroProgressBarFill');
    if (fillEl) {
      const maxSec = Math.max(1, (latestState && latestState.gameState && latestState.gameState.scheduledDurationSeconds) || 300);
      const pct = Math.min(100, Math.max(5, (remSec / maxSec) * 100));
      fillEl.style.width = `${pct}%`;
    }
  }, 1000);
}

// Scene 1: All-Stocks High-Visibility Grid with Automatic Zero-Scroll Pagination, Live Rankings & Spotlight
let _resumeAutoRotateTimeout = null;
let _newsReactionDismissTimeout = null;

// ==========================================
// SMOOTH ROLLING NUMBER ANIMATOR (ODOMETER ROLLBACK & ADVANCE)
// ==========================================
function updateRollingPriceElement(el, currentPrice, customClass, prefix = '₹') {
  if (!el) return;
  if (!el.dataset) el.dataset = {};
  const curNum = Number(currentPrice) || 0;
  const formatted = prefix + curNum.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const prevRaw = el.dataset.rawPrice !== undefined ? Number(el.dataset.rawPrice) : null;
  el.dataset.rawPrice = curNum;

  if (customClass !== undefined) {
    el.className = customClass;
  }

  // Set textContent for mock environments and fallback
  el.textContent = formatted;

  // Initial render or unchanged price
  if (prevRaw === null || Math.abs(prevRaw - curNum) < 0.001) {
    el.innerHTML = `<span class="rolling-price-val">${formatted}</span>`;
    return;
  }

  const isDrop = curNum < prevRaw;
  const animClass = isDrop ? 'price-roll-down' : 'price-roll-up';

  el.innerHTML = `<span class="rolling-price-val ${animClass}">${formatted}</span>`;
}

function renderProjectorSpotlight(sortedCompanies) {
  if (!sortedCompanies || sortedCompanies.length === 0) return;

  const topGainer = sortedCompanies[0];
  const topLoser = sortedCompanies[sortedCompanies.length - 1];

  let advCount = 0;
  let decCount = 0;
  sortedCompanies.forEach((stock) => {
    const ref = stock.dayOpenPrice || stock.referencePrice || stock.base_price || stock.currentPrice || 1;
    const cur = Number(stock.currentPrice || 0);
    const pct = ref > 0 ? ((cur - ref) / ref) * 100 : 0;
    if (pct > 0.001) advCount++;
    else if (pct < -0.001) decCount++;
  });

  // Top Percentage Gainer Card Elements
  const tgTicker = document.getElementById('projTopGainerTicker');
  const tgName = document.getElementById('projTopGainerName');
  const tgPrice = document.getElementById('projTopGainerPrice');
  const tgDelta = document.getElementById('projTopGainerDelta');

  if (topGainer) {
    const refG = topGainer.dayOpenPrice || topGainer.referencePrice || topGainer.base_price || topGainer.currentPrice || 1;
    const curG = Number(topGainer.currentPrice || 0);
    const pctG = refG > 0 ? ((curG - refG) / refG) * 100 : 0;
    if (tgTicker) tgTicker.textContent = topGainer.ticker;
    if (tgName) tgName.textContent = topGainer.name || topGainer.ticker;
    if (tgPrice) updateRollingPriceElement(tgPrice, curG, 'projector-price price-up');
    if (tgDelta) {
      tgDelta.textContent = `${pctG >= 0 ? '+' : ''}${pctG.toFixed(2)}% ▲`;
      tgDelta.style.background = '#15803D';
    }
  }

  // Top Percentage Loser Card Elements
  const tlTicker = document.getElementById('projTopLoserTicker');
  const tlName = document.getElementById('projTopLoserName');
  const tlPrice = document.getElementById('projTopLoserPrice');
  const tlDelta = document.getElementById('projTopLoserDelta');

  if (topLoser) {
    const refL = topLoser.dayOpenPrice || topLoser.referencePrice || topLoser.base_price || topLoser.currentPrice || 1;
    const curL = Number(topLoser.currentPrice || 0);
    const pctL = refL > 0 ? ((curL - refL) / refL) * 100 : 0;
    if (tlTicker) tlTicker.textContent = topLoser.ticker;
    if (tlName) tlName.textContent = topLoser.name || topLoser.ticker;
    if (tlPrice) updateRollingPriceElement(tlPrice, curL, 'projector-price price-down');
    if (tlDelta) {
      tlDelta.textContent = `${pctL.toFixed(2)}% ▼`;
      tlDelta.style.background = '#DC2626';
    }
  }

  // Market Breadth Elements
  const advEl = document.getElementById('projAdvancingCount');
  const decEl = document.getElementById('projDecliningCount');
  if (advEl) advEl.textContent = `${advCount} ▲ Advancing`;
  if (decEl) decEl.textContent = `${decCount} ▼ Declining`;
}

function renderProjectorMarketBoard(companies) {
  const grid = document.getElementById('projSceneMarketBoard');
  if (!grid) return;
  const activeCompanies = (companies || []).filter((c) => c.isEnabled !== false);

  // 1. Sort by performance ranking (highest % gainer first, decliners last, deterministic tie-break by ticker)
  const sortedCompanies = [...activeCompanies].sort((a, b) => {
    const refA = a.dayOpenPrice || a.referencePrice || a.base_price || a.currentPrice || 1;
    const refB = b.dayOpenPrice || b.referencePrice || b.base_price || b.currentPrice || 1;
    const pctA = refA > 0 ? ((a.currentPrice - refA) / refA) * 100 : 0;
    const pctB = refB > 0 ? ((b.currentPrice - refB) / refB) * 100 : 0;
    if (Math.abs(pctB - pctA) > 0.0001) return pctB - pctA;
    return (a.ticker || '').localeCompare(b.ticker || '');
  });

  // Assign global ranks
  sortedCompanies.forEach((stock, idx) => {
    stock.globalRank = idx + 1;
  });

  // 2. Permanently update the Spotlight Bar (Top Gainer & Top Loser across ALL active companies)
  renderProjectorSpotlight(sortedCompanies);

  // 3. Dynamic Universal Pagination (v4.0 Pillar 4)
  projectorCardsPerPage = ProjectorPager.computeCapacity();
  const totalCards = sortedCompanies.length;
  if (totalCards === 0) {
    grid.innerHTML = `
      <div class="luxury-card" style="grid-column: 1 / -1; padding: 48px 24px; text-align: center; color: var(--text-muted); border-radius: var(--radius-md); background: #FAF9F6;">
        <div style="font-size: 36px; margin-bottom: 10px;">📊</div>
        <h3 style="font-size: 18px; color: var(--text-forest); margin-bottom: 6px; font-weight: 800;">No active equities in universe</h3>
        <p style="font-size: 13px; color: var(--text-muted);">Stocks will appear here when the host configures and arms the event universe.</p>
      </div>
    `;
    const pageIndicator = document.getElementById('projBoardPageIndicator');
    if (pageIndicator) pageIndicator.textContent = '📄 Page 0 of 0';
    return;
  }

  const totalPages = Math.max(1, Math.ceil(totalCards / projectorCardsPerPage));

  if (currentProjectorBoardPage > totalPages) currentProjectorBoardPage = 1;
  if (currentProjectorBoardPage < 1) currentProjectorBoardPage = 1;

  const startIdx = (currentProjectorBoardPage - 1) * projectorCardsPerPage;
  const pageCompanies = sortedCompanies.slice(startIdx, startIdx + projectorCardsPerPage);

  // Update Page Indicator
  const pageIndicator = document.getElementById('projBoardPageIndicator');
  if (pageIndicator) {
    if (totalPages > 1) {
      pageIndicator.textContent = `📄 Page ${currentProjectorBoardPage} of ${totalPages} (Ranks #${startIdx + 1}–#${Math.min(startIdx + projectorCardsPerPage, totalCards)} of ${totalCards})`;
    } else {
      pageIndicator.textContent = `📄 Page 1 of 1 (All ${totalCards} Stocks Ranked)`;
    }
  }

  // Initialize auto-rotation interval once (Rotates every 8 seconds when market board is active)
  if (!projectorBoardAutoFlipInterval) {
    projectorBoardAutoFlipInterval = setInterval(() => {
      if (isProjectorBoardPaused) return;
      if (currentProjectorActiveScene !== 'SCENE_MARKET_BOARD') return;
      const act = ((latestState && latestState.companies) || []).filter((c) => c.isEnabled !== false);
      const pages = Math.max(1, Math.ceil(act.length / projectorCardsPerPage));
      if (pages > 1) {
        currentProjectorBoardPage = (currentProjectorBoardPage % pages) + 1;
        renderProjectorMarketBoard(act);
      }
    }, 8000);
  }

  // 4. Update persistent slots IN-PLACE without destroying DOM or Canvas (up to 12 slots for 4K / wide displays)
  const hasPersistentSlots = !!document.getElementById('projCardSlot_0');
  if (hasPersistentSlots) {
    for (let i = 0; i < 12; i++) {
      const slotCard = document.getElementById(`projCardSlot_${i}`);
      if (!slotCard) continue;

      if (i < pageCompanies.length) {
        const stock = pageCompanies[i];
        slotCard.classList.remove('hidden');
        slotCard.setAttribute('data-ticker', stock.ticker);

        const ref = stock.dayOpenPrice || stock.referencePrice || stock.currentPrice || 1;
        const curPrice = Number(stock.currentPrice || 0);
        const pctVal = ref > 0 ? ((curPrice - ref) / ref) * 100 : 0;
        const pct = isNaN(pctVal) ? '0.0' : pctVal.toFixed(1);
        const isUp = pctVal >= 0;
        const intensity = getMovementIntensity(pctVal);
        const cbCardClass = stock.isHalted
          ? (stock.haltDirection === 'UPPER' ? 'halted-upper' : stock.haltDirection === 'LOWER' ? 'halted-lower' : 'halted')
          : '';

        slotCard.className = `projector-card ${cbCardClass}`;

        const rankEl = document.getElementById(`projSlotRank_${i}`);
        if (rankEl) rankEl.textContent = `#${stock.globalRank}`;

        const tickerEl = document.getElementById(`projSlotTicker_${i}`);
        if (tickerEl) {
          tickerEl.textContent = stock.ticker;
          tickerEl.title = stock.name || stock.ticker;
        }

        const priceEl = document.getElementById(`projSlotPrice_${i}`);
        if (priceEl) {
          updateRollingPriceElement(priceEl, curPrice, `projector-price ${intensity.textClass}`);
        }

        const deltaEl = document.getElementById(`projSlotDelta_${i}`);
        if (deltaEl) {
          if (stock.isHalted) {
            if (stock.haltDirection === 'UPPER') {
              deltaEl.textContent = `⛔ UPPER CIRCUIT HALT`;
              deltaEl.className = 'badge cb-halt-banner-upper';
            } else if (stock.haltDirection === 'LOWER') {
              deltaEl.textContent = `⛔ LOWER CIRCUIT HALT`;
              deltaEl.className = 'badge cb-halt-banner-lower';
            } else {
              deltaEl.textContent = `⛔ CIRCUIT HALTED`;
              deltaEl.className = 'badge cb-halt-banner';
            }
          } else {
            deltaEl.textContent = `${isUp ? '+' : ''}${pct}% ${isUp ? '▲' : '▼'}`;
            deltaEl.className = `projector-delta ${intensity.textClass}`;
          }
        }

        const sectorEl = document.getElementById(`projSlotSector_${i}`);
        if (sectorEl) sectorEl.textContent = stock.sector || '';

        const w52El = document.getElementById(`projSlot52w_${i}`);
        if (w52El) {
          if (stock.isHalted) {
            w52El.innerHTML = `<span style="color: #DC2626; font-weight: 800;">CIRCUIT LIMIT HIT</span>`;
          } else {
            const high52 = Number(stock.week52High || (stock.fundamentals && stock.fundamentals.high_52w) || (stock.base_price * 1.25));
            const low52 = Number(stock.week52Low || (stock.fundamentals && stock.fundamentals.low_52w) || (stock.base_price * 0.75));
            w52El.textContent = `₹${low52.toFixed(0)} − ₹${high52.toFixed(0)}`;
          }
        }

        // Persistent Canvas Sparkline update (HiDPI Bezier curves in place)
        const canvas = document.getElementById(`projCanvasSlot_${i}`);
        if (canvas) {
          const hist = (stock.history && stock.history.length > 0)
            ? stock.history
            : ((stock.priceHistory && stock.priceHistory.length > 0) ? stock.priceHistory : [curPrice]);
          if (typeof drawSmoothMiniSparkline === 'function') {
            drawSmoothMiniSparkline(canvas.id, hist, ref, isUp);
          } else if (typeof drawSmoothBezierSparkline === 'function') {
            drawSmoothBezierSparkline(canvas.id, hist, ref, isUp, false);
          }
        }
      } else {
        slotCard.classList.add('hidden');
        slotCard.removeAttribute('data-ticker');
      }
    }
  } else {
    // Dynamic fallback if running in minimal test environment without pre-allocated slots
    grid.innerHTML = pageCompanies.map((stock) => {
      const curPrice = Number(stock.currentPrice || 0);
      return `<div id="projCard_${stock.ticker}" data-ticker="${stock.ticker}" class="projector-card">
        <div class="projector-card-header">
          <span class="projector-ticker">${stock.ticker}</span>
          <span class="projector-price">₹${curPrice.toFixed(2)}</span>
        </div>
      </div>`;
    }).join('');
  }
}

function projectorNextBoardPage() {
  const active = ((latestState && latestState.companies) || []).filter((c) => c.isEnabled !== false);
  const totalPages = Math.max(1, Math.ceil(active.length / projectorCardsPerPage));
  currentProjectorBoardPage = (currentProjectorBoardPage % totalPages) + 1;
  renderProjectorMarketBoard(active);

  // Resume auto-rotation automatically after 12s so manual overrides never permanently halt rotation
  if (_resumeAutoRotateTimeout) clearTimeout(_resumeAutoRotateTimeout);
  isProjectorBoardPaused = true;
  _resumeAutoRotateTimeout = setTimeout(() => {
    isProjectorBoardPaused = false;
  }, 12000);
}

function projectorPrevBoardPage() {
  const active = ((latestState && latestState.companies) || []).filter((c) => c.isEnabled !== false);
  const totalPages = Math.max(1, Math.ceil(active.length / projectorCardsPerPage));
  currentProjectorBoardPage = currentProjectorBoardPage <= 1 ? totalPages : currentProjectorBoardPage - 1;
  renderProjectorMarketBoard(active);

  // Resume auto-rotation automatically after 12s
  if (_resumeAutoRotateTimeout) clearTimeout(_resumeAutoRotateTimeout);
  isProjectorBoardPaused = true;
  _resumeAutoRotateTimeout = setTimeout(() => {
    isProjectorBoardPaused = false;
  }, 12000);
}

function projectorToggleBoardPause() {
  isProjectorBoardPaused = !isProjectorBoardPaused;
  const btn = document.getElementById('btnProjToggleBoardPause');
  if (btn) btn.textContent = isProjectorBoardPaused ? '▶' : '⏸';
  showOrderToast(isProjectorBoardPaused ? '⏸ Projector page auto-flip paused' : '▶ Projector page auto-flip resumed', true);
}

// ==========================================
// TV BROADCAST POST-NEWS REACTION SPOTLIGHT
// ==========================================
function handleNewsReactionSpotlight(data) {
  if (!data) return;
  playInstitutionalSound('reaction_start_chime');

  const overlay = document.getElementById('projNewsReactionSpotlightOverlay');
  if (!overlay) return;

  const secEl = document.getElementById('projReactionSector');
  const hEl = document.getElementById('projReactionHeadline');
  const tickerEl = document.getElementById('projReactionTicker');
  const nameEl = document.getElementById('projReactionName') || document.getElementById('projReactionStockName');
  const oldPriceEl = document.getElementById('projReactionStartPrice') || document.getElementById('projReactionOldPrice');
  const startTimeEl = document.getElementById('projReactionStartTime');
  const newPriceEl = document.getElementById('projReactionEndPrice') || document.getElementById('projReactionNewPrice');
  const endTimeEl = document.getElementById('projReactionEndTime');
  const deltaBadgeEl = document.getElementById('projReactionDeltaBadge');

  if (secEl) secEl.textContent = `${data.sector || 'EQUITIES'} • ${data.ticker}`;
  if (hEl) hEl.textContent = `"${data.headline || data.title || ''}"`;
  if (tickerEl) tickerEl.textContent = data.ticker || '—';
  if (nameEl) nameEl.textContent = `${data.name || data.ticker} (${data.ticker})`;
  if (oldPriceEl) oldPriceEl.textContent = `₹${(data.startPrice || data.oldPrice || 0).toFixed(2)}`;
  if (startTimeEl) startTimeEl.textContent = data.startTimeStr || '00:00';
  if (newPriceEl) newPriceEl.textContent = `₹${(data.endPrice || data.newPrice || 0).toFixed(2)}`;
  if (endTimeEl) endTimeEl.textContent = data.endTimeStr || '00:00';

  const isUp = data.isUp !== undefined ? data.isUp : (data.endPrice >= data.startPrice);
  if (deltaBadgeEl) {
    deltaBadgeEl.textContent = `${isUp ? '+' : ''}${(data.deltaPct || 0).toFixed(2)}% ${isUp ? 'SURGE ▲' : 'PLUNGE ▼'}`;
    deltaBadgeEl.style.background = isUp ? 'var(--price-up)' : 'var(--price-down)';
  }

  // Draw smooth trajectory graph on canvas
  drawNewsReactionTrajectory('projReactionChartCanvas', data.history || [data.startPrice, data.endPrice], data.startPrice, data.endPrice, isUp, data.startTimeStr, data.endTimeStr);

  overlay.classList.remove('hidden');

  if (_newsReactionDismissTimeout) clearTimeout(_newsReactionDismissTimeout);
  _newsReactionDismissTimeout = setTimeout(() => {
    overlay.classList.add('hidden');
  }, 14000);
}

function dismissNewsReactionSpotlight() {
  if (_newsReactionDismissTimeout) clearTimeout(_newsReactionDismissTimeout);
  const overlay = document.getElementById('projNewsReactionSpotlightOverlay');
  if (overlay) overlay.classList.add('hidden');
}
window.dismissNewsReactionSpotlight = dismissNewsReactionSpotlight;
window.dismissProjectorReactionSpotlight = dismissNewsReactionSpotlight;

function drawNewsReactionTrajectory(canvasId, history, startPrice, endPrice, isUp, startTimeStr, endTimeStr) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width || 800;
  const h = canvas.height || 150;
  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = '#FDFCF9';
  ctx.fillRect(0, 0, w, h);

  // Gridlines
  ctx.strokeStyle = '#E6DEC9';
  ctx.lineWidth = 1;
  for (let y = 30; y < h - 20; y += 30) {
    ctx.beginPath();
    ctx.moveTo(30, y);
    ctx.lineTo(w - 30, y);
    ctx.stroke();
  }

  const rawPts = (history && history.length >= 2) ? history : [startPrice, (startPrice + endPrice) / 2, endPrice]; const pts = rawPts.map((p) => (typeof p === 'number' ? p : Number(p && p.price))).filter(Number.isFinite); if (pts.length < 2) pts.push(startPrice, endPrice);
  const minP = Math.min(...pts) * 0.995;
  const maxP = Math.max(...pts) * 1.005;
  const range = maxP - minP || 1;

  const paddingLeft = 50;
  const paddingRight = 50;
  const paddingTop = 25;
  const paddingBottom = 35;
  const plotW = w - paddingLeft - paddingRight;
  const plotH = h - paddingTop - paddingBottom;

  const coords = pts.map((p, idx) => {
    const x = paddingLeft + (idx / (pts.length - 1)) * plotW;
    const y = paddingTop + plotH - ((p - minP) / range) * plotH;
    return { x, y, p };
  });

  // Area gradient fill
  const strokeColor = isUp ? '#059669' : '#DC2626';
  const grad = ctx.createLinearGradient(0, paddingTop, 0, h - paddingBottom);
  grad.addColorStop(0, isUp ? 'rgba(5, 150, 105, 0.25)' : 'rgba(220, 38, 38, 0.25)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

  ctx.beginPath();
  ctx.moveTo(coords[0].x, coords[0].y);
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cpX = (prev.x + curr.x) / 2;
    ctx.bezierCurveTo(cpX, prev.y, cpX, curr.y, curr.x, curr.y);
  }
  ctx.lineTo(coords[coords.length - 1].x, h - paddingBottom);
  ctx.lineTo(coords[0].x, h - paddingBottom);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line stroke
  ctx.beginPath();
  ctx.moveTo(coords[0].x, coords[0].y);
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cpX = (prev.x + curr.x) / 2;
    ctx.bezierCurveTo(cpX, prev.y, cpX, curr.y, curr.x, curr.y);
  }
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Highlight Start Point
  const first = coords[0];
  ctx.beginPath();
  ctx.arc(first.x, first.y, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#D97706';
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Start Label
  ctx.fillStyle = '#4B5563';
  ctx.font = 'bold 11px monospace';
  ctx.fillText(`₹${startPrice.toFixed(2)} (${startTimeStr || 'Start'})`, first.x - 10, first.y - 12);

  // Highlight End Point
  const last = coords[coords.length - 1];
  ctx.beginPath();
  ctx.arc(last.x, last.y, 7, 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // End Label
  ctx.fillStyle = strokeColor;
  ctx.font = 'bold 12px monospace';
  ctx.fillText(`₹${endPrice.toFixed(2)} (${endTimeStr || 'Finish'})`, last.x - 70, last.y - 14);
}

// Scene 2: Dedicated Real Market Indices Overview & Dynamic Charts
window.projectorIndexHistory = window.projectorIndexHistory || {};

function recordProjectorIndexHistory(indexId, val) {
  if (!window.projectorIndexHistory[indexId]) {
    window.projectorIndexHistory[indexId] = [];
  }
  const hist = window.projectorIndexHistory[indexId];
  hist.push({ time: Date.now(), val: Number(val) });
  if (hist.length > 30) hist.shift();
}

function drawProjectorIndexChart(canvasId, historyPoints, baseVal, isUp, sectorColor) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 280;
  const h = canvas.clientHeight || 75;
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  ctx.resetTransform();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  let pts = historyPoints;
  if (!pts || pts.length < 2) {
    pts = [
      { val: baseVal },
      { val: isUp ? baseVal * 1.008 : baseVal * 0.992 }
    ];
  }

  const values = pts.map((p) => (p && typeof p.val === 'number' ? p.val : Number(p || baseVal)));
  const minVal = Math.min(...values, baseVal * 0.985);
  const maxVal = Math.max(...values, baseVal * 1.015);
  const range = maxVal - minVal || 1;

  const paddingY = 8;
  const chartHeight = h - paddingY * 2;
  const stepX = (w - 16) / Math.max(1, values.length - 1);

  const coords = values.map((v, i) => ({
    x: 8 + i * stepX,
    y: paddingY + chartHeight - ((v - minVal) / range) * chartHeight
  }));

  // Baseline dashed reference line
  const baseY = paddingY + chartHeight - ((baseVal - minVal) / range) * chartHeight;
  ctx.save();
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.4)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(8, baseY);
  ctx.lineTo(w - 8, baseY);
  ctx.stroke();
  ctx.restore();

  // Gradient area fill
  const mainColor = sectorColor || (isUp ? '#059669' : '#DC2626');
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, isUp ? 'rgba(5, 150, 105, 0.25)' : 'rgba(220, 38, 38, 0.25)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

  ctx.beginPath();
  ctx.moveTo(coords[0].x, h);
  ctx.lineTo(coords[0].x, coords[0].y);
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const midX = (prev.x + curr.x) / 2;
    ctx.bezierCurveTo(midX, prev.y, midX, curr.y, curr.x, curr.y);
  }
  ctx.lineTo(coords[coords.length - 1].x, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Stroke line
  ctx.beginPath();
  ctx.moveTo(coords[0].x, coords[0].y);
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const midX = (prev.x + curr.x) / 2;
    ctx.bezierCurveTo(midX, prev.y, midX, curr.y, curr.x, curr.y);
  }
  ctx.strokeStyle = mainColor;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Highlight dot on last point
  const last = coords[coords.length - 1];
  ctx.beginPath();
  ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
  ctx.fillStyle = mainColor;
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function renderProjectorIndices(indicesObj) {
  const container = document.getElementById('projSceneIndices');
  if (!container || !indicesObj) return;

  const indexList = Array.isArray(indicesObj) ? indicesObj : Object.values(indicesObj);
  if (!indexList.length) return;

  // Identify Flagship Benchmark (NIFTY / Broad Market / First Item)
  const benchmarkIdx = indexList.find((i) => {
    const n = (i.name || i.id || '').toUpperCase();
    return n.includes('NIFTY') || n.includes('BENCHMARK') || n.includes('BROAD');
  }) || indexList[0];

  const sectorList = indexList.filter((i) => i !== benchmarkIdx);

  const bVal = benchmarkIdx.currentValue !== undefined ? benchmarkIdx.currentValue : (benchmarkIdx.value || 0);
  const bPct = benchmarkIdx.changePct !== undefined ? benchmarkIdx.changePct : 0;
  const bPts = benchmarkIdx.change !== undefined ? benchmarkIdx.change : (benchmarkIdx.changePoints || 0);
  const bIsUp = bPct >= 0;
  const bSign = bIsUp ? '+' : '';
  const bIntensity = getMovementIntensity(bPct);
  const bTickers = benchmarkIdx.tickers || benchmarkIdx.constituents || [];
  const bCount = benchmarkIdx.constituentsCount !== undefined ? benchmarkIdx.constituentsCount : bTickers.length;
  const bBase = benchmarkIdx.baseValue || 25000;

  recordProjectorIndexHistory(benchmarkIdx.id || 'NIFTY_TF20', bVal);

  const heroHtml = `
    <div class="luxury-card" style="padding: 20px 24px; border: 2px solid var(--champagne-accent); border-radius: 12px; background: linear-gradient(135deg, #FFFFFF 0%, #FBFBF9 100%); box-shadow: 0 4px 14px rgba(0,0,0,0.04);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 14px; margin-bottom: 12px;">
        <div>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
            <span class="badge badge-champagne" style="font-size: 11px; font-weight: 800; letter-spacing: 0.08em;">★ FLAGSHIP TOURNAMENT BENCHMARK ★</span>
            <span class="badge badge-active" style="font-size: 11px; font-weight: 800;">LIVE MARKET ANCHOR</span>
          </div>
          <h2 style="font-size: 28px; font-weight: 900; color: var(--text-forest); margin: 0; font-family: var(--font-serif); display: flex; align-items: center; gap: 8px;">
            <span>🏛️</span> ${escapeHtml(benchmarkIdx.name || 'TTF NIFTY 20 Benchmark')}
          </h2>
          <div style="font-size: 13px; color: var(--text-muted); font-weight: 600; margin-top: 4px;">
            Official broad-market reference barometer tracking all ${bCount || 20} championship equities.
          </div>
        </div>

        <div style="text-align: right;">
          <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Benchmark Level</div>
          <div style="font-family: var(--font-mono); font-size: 42px; font-weight: 900; color: var(--text-forest); line-height: 1.1; margin: 2px 0;">
            <span class="rolling-price-val">${bVal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          <div style="display: inline-flex; align-items: center; gap: 8px;">
            <span class="badge" style="${bIntensity.badgeStyle}; font-family: var(--font-mono); font-size: 13px; font-weight: 800; padding: 3px 10px;">
              ${bSign}${bPct.toFixed(2)}% ${bIsUp ? '▲' : '▼'}
            </span>
            <span style="font-family: var(--font-mono); font-size: 13px; font-weight: 800;" class="${bIsUp ? 'price-up' : 'price-down'}">
              ${bSign}${bPts.toFixed(2)} pts (Base: ${bBase.toLocaleString('en-IN')})
            </span>
          </div>
        </div>
      </div>

      <!-- Real Dynamic Benchmark Trend Canvas -->
      <div style="background: #FAF8F5; border: 1px solid var(--subtle-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: var(--text-muted); margin-bottom: 4px;">
          <span>📈 INTRADAY BENCHMARK TRENDLINE</span>
          <span>Dotted Line = 25,000 Base Reference</span>
        </div>
        <canvas id="projIndexCanvas_${benchmarkIdx.id || 'NIFTY_TF20'}" style="width: 100%; height: 85px; display: block;"></canvas>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12px; color: var(--text-muted);">
        <div>Basket: <strong>${bCount} Equities</strong> &bull; Weighting: <strong>Equal-Weighted</strong> &bull; Coverage: <strong>100% Floor Active</strong></div>
        <div style="font-family: var(--font-mono); font-size: 11px; color: var(--text-forest); font-weight: 700;">
          ${bTickers.slice(0, 10).join(' • ')}${bTickers.length > 10 ? ` +${bTickers.length - 10} more` : ''}
        </div>
      </div>
    </div>
  `;

  const sectorCardsHtml = sectorList.map((idx) => {
    const val = idx.currentValue !== undefined ? idx.currentValue : (idx.value || 0);
    const pct = idx.changePct !== undefined ? idx.changePct : 0;
    const pts = idx.change !== undefined ? idx.change : (idx.changePoints || 0);
    const isUp = pct >= 0;
    const tickers = idx.tickers || idx.constituents || [];
    const count = idx.constituentsCount !== undefined ? idx.constituentsCount : tickers.length;
    const sectorColor = getProjectorSectorColor(idx.sector || idx.name);
    const baseVal = idx.baseValue || 20000;

    recordProjectorIndexHistory(idx.id, val);

    return `
      <div class="luxury-card" style="padding: 16px 18px; border-radius: 12px; border: 2px solid var(--card-border); background: #FFFFFF; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 2px 8px rgba(0,0,0,0.03);">
        <div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: ${sectorColor};"></div>
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; margin-top: 2px;">
            <div>
              <span class="badge badge-champagne" style="font-size: 10px; font-weight: 800; margin-bottom: 3px;">${escapeHtml(idx.sector || 'SECTOR')}</span>
              <h3 style="font-size: 17px; font-weight: 900; color: var(--text-forest); margin: 0;">${escapeHtml(idx.name || idx.id)}</h3>
            </div>
            <span class="badge ${isUp ? 'badge-active' : 'badge-halted'}" style="font-size: 12px; font-family: var(--font-mono); font-weight: 800;">
              ${isUp ? '+' : ''}${pct.toFixed(2)}% ${isUp ? '▲' : '▼'}
            </span>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: baseline; margin: 6px 0 2px 0;">
            <div style="font-family: var(--font-mono); font-size: 26px; font-weight: 900; color: var(--text-forest);">
              ${val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div style="font-family: var(--font-mono); font-size: 12px; font-weight: 700;" class="${isUp ? 'price-up' : 'price-down'}">
              ${isUp ? '+' : ''}${pts.toFixed(1)} pts
            </div>
          </div>

          <!-- Dynamic Sparkline Trendline -->
          <div style="margin: 8px 0; background: #FAF9F6; border-radius: 6px; padding: 6px 8px; border: 1px solid var(--subtle-border);">
            <canvas id="projIndexCanvas_${idx.id}" style="width: 100%; height: 70px; display: block;"></canvas>
          </div>
        </div>

        <div class="cream-panel" style="padding: 8px 10px; font-size: 11px; border-radius: 6px;">
          <div style="display: flex; justify-content: space-between; color: var(--text-muted); font-size: 10px; margin-bottom: 2px;">
            <span>Constituents: <strong>${count} Equities</strong></span>
            <span>Base: <strong>${baseVal.toLocaleString('en-IN')}</strong></span>
          </div>
          <div style="color: var(--text-forest); font-family: var(--font-mono); font-size: 10px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${tickers.join(', ')}">
            ${tickers.join(' • ')}
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = heroHtml + `<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">${sectorCardsHtml}</div>`;

  // Draw charts in next animation frame
  requestAnimationFrame(() => {
    drawProjectorIndexChart(
      `projIndexCanvas_${benchmarkIdx.id || 'NIFTY_TF20'}`,
      window.projectorIndexHistory[benchmarkIdx.id || 'NIFTY_TF20'],
      bBase,
      bIsUp,
      '#059669'
    );
    sectorList.forEach((idx) => {
      const isUp = (idx.changePct !== undefined ? idx.changePct : 0) >= 0;
      const sectorColor = getProjectorSectorColor(idx.sector || idx.name);
      drawProjectorIndexChart(
        `projIndexCanvas_${idx.id}`,
        window.projectorIndexHistory[idx.id],
        idx.baseValue || 20000,
        isUp,
        sectorColor
      );
    });
  });
}

// Projector Sector Colors & SVG Donut Chart Synthesizer
const PROJECTOR_SECTOR_COLORS = {
  'BANKING & FINANCE': '#6366F1',
  'BANKING': '#6366F1',
  'INFORMATION TECHNOLOGY': '#2563EB',
  'IT': '#2563EB',
  'AUTOMOBILE': '#EF4444',
  'AUTO': '#EF4444',
  'ENERGY & POWER': '#F59E0B',
  'ENERGY': '#F59E0B',
  'PHARMACEUTICALS': '#14B8A6',
  'PHARMA': '#14B8A6',
  'FMCG & CONSUMER': '#8B5CF6',
  'FMCG': '#8B5CF6',
  'METALS & MINING': '#64748B',
  'METALS': '#64748B',
  'CONGLOMERATE': '#EC4899',
  'CASH': '#10B981',
  'UNINVESTED': '#10B981'
};

function getProjectorSectorColor(sectorName) {
  if (!sectorName) return '#0284C7';
  const upper = String(sectorName).toUpperCase();
  for (const [k, color] of Object.entries(PROJECTOR_SECTOR_COLORS)) {
    if (upper.includes(k)) return color;
  }
  return '#0284C7';
}

function getNewsWireTime(item) {
  if (!item) return '';
  if (typeof item === 'string') {
    const d = new Date(item);
    if (!isNaN(d.getTime())) {
      return (d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + ' IST').toUpperCase();
    }
    return item;
  }
  if (item.publishedWallClock) return item.publishedWallClock;
  const ts = item.publishedAtTimestamp || item.publishedTimestamp || item.timestamp;
  if (ts) {
    try {
      const d = new Date(ts);
      if (!isNaN(d.getTime())) {
        return (d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + ' IST').toUpperCase();
      }
    } catch (e) { }
  }
  return (new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + ' IST').toUpperCase();
}

function formatNewsTimestamp(ts) {
  return getNewsWireTime(ts);
}

// Scene 3: Team Strategy & Uninvested Capital Allocation (Child-Friendly & Clear Visuals)
function renderProjectorStrategy(allocations) {
  const container = document.getElementById('projSceneStrategy');
  if (!container) return;

  if (!allocations || allocations.length === 0) {
    container.innerHTML = `
      <div class="luxury-card" style="padding: 36px; text-align: center; color: var(--text-muted); border-radius: 12px;">
        <div style="font-size: 36px; margin-bottom: 8px;">📊</div>
        <div style="font-weight: 800; font-size: 17px; color: var(--text-forest);">Awaiting Trading Desk Positions</div>
        <div style="font-size: 13px; margin-top: 4px;">Teams are currently reviewing market sectors and planning their initial share purchases.</div>
      </div>
    `;
    return;
  }

  // Calculate Market-Wide Capital Deployment & Hottest Sector
  let totalCash = 0;
  let totalNetWorth = 0;
  const sectorTotalValues = {};

  allocations.forEach((team) => {
    const nw = Number(team.netWorth || team.portfolioValue || 500000);
    const cVal = Number(team.cashAmount != null ? team.cashAmount : (team.cashPct ? (nw * team.cashPct / 100) : nw));
    totalCash += cVal;
    totalNetWorth += nw;
    const secList = Object.entries(team.sectorPcts || team.sectorAllocations || {});
    secList.forEach(([sec, pct]) => {
      const sVal = (pct / 100) * nw;
      sectorTotalValues[sec] = (sectorTotalValues[sec] || 0) + sVal;
    });
  });

  const totalInvested = Math.max(0, totalNetWorth - totalCash);
  const roomInvestedPct = totalNetWorth > 0 ? (totalInvested / totalNetWorth) * 100 : 0;
  const roomCashPct = totalNetWorth > 0 ? (totalCash / totalNetWorth) * 100 : 100;

  // Identify Hottest Sector
  let hotSector = 'Equities';
  let hotSectorVal = 0;
  Object.entries(sectorTotalValues).forEach(([sec, val]) => {
    if (val > hotSectorVal) {
      hotSectorVal = val;
      hotSector = sec;
    }
  });

  // Overview Banner Card (Kid-Friendly plain language)
  const overviewHtml = `
    <div class="luxury-card" style="padding: 16px 22px; background: linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%); border-left: 6px solid var(--champagne-accent); border-radius: 12px; margin-bottom: 4px;">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; margin-bottom: 12px;">
        <div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 22px;">💰</span>
            <span style="font-size: 16px; font-weight: 900; color: var(--text-forest); text-transform: uppercase; letter-spacing: 0.05em;">
              Auditorium Capital Board &bull; Cash in Hand vs Stocks Held
            </span>
            <span class="badge badge-champagne" style="font-size: 11px; font-weight: 800;">EASY STRATEGY GUIDE</span>
          </div>
          <div style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">
            Across all ${allocations.length} teams: <strong>${roomCashPct.toFixed(0)}%</strong> is safe in cash (${formatINR(totalCash)}), while <strong>${roomInvestedPct.toFixed(0)}%</strong> is actively working in companies (${formatINR(totalInvested)}).
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 12px; background: #FFFFFF; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--subtle-border);">
          <span style="font-size: 18px;">🔥</span>
          <div style="text-align: right;">
            <div style="font-size: 10px; font-weight: 800; color: var(--text-muted); text-transform: uppercase;">Most Popular Sector</div>
            <div style="font-size: 13px; font-weight: 900; color: var(--text-forest);">${hotSector}</div>
          </div>
        </div>
      </div>

      <!-- Macro Visual Bar -->
      <div style="background: #E2E8F0; height: 18px; border-radius: 9px; overflow: hidden; display: flex; box-shadow: inset 0 1px 3px rgba(0,0,0,0.1);">
        <div style="width: ${roomCashPct}%; background: #10B981; display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-size: 10px; font-weight: 800; font-family: var(--font-mono); transition: width 0.5s ease;" title="Cash: ${roomCashPct.toFixed(1)}%">
          ${roomCashPct >= 15 ? `💵 CASH ${roomCashPct.toFixed(0)}%` : ''}
        </div>
        <div style="width: ${roomInvestedPct}%; background: #2563EB; display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-size: 10px; font-weight: 800; font-family: var(--font-mono); transition: width 0.5s ease;" title="Invested: ${roomInvestedPct.toFixed(1)}%">
          ${roomInvestedPct >= 15 ? `📈 STOCKS ${roomInvestedPct.toFixed(0)}%` : ''}
        </div>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: var(--text-muted); margin-top: 6px;">
        <span style="color: #047857;">🟢 Cash in Hand: Safe from market falls, but earns ₹0 profit</span>
        <span style="color: #1E40AF;">🔵 Invested in Stocks: Grows when companies rise</span>
      </div>
    </div>
  `;

  const teamCardsHtml = allocations.map((team, idx) => {
    const nw = Number(team.netWorth || team.portfolioValue || 500000);
    const cashPct = Math.min(100, Math.max(0, Number(team.cashPct != null ? team.cashPct : 100)));
    const investedPct = Math.max(0, 100 - cashPct);
    const cashAmt = Number(team.cashAmount != null ? team.cashAmount : (nw * cashPct / 100));
    const investedAmt = Math.max(0, nw - cashAmt);
    const secList = Object.entries(team.sectorPcts || team.sectorAllocations || {});
    const startCap = (latestState && latestState.gameState && latestState.gameState.startingCash) || 500000;
    const returnVal = nw - startCap;
    const returnPct = startCap > 0 ? ((returnVal / startCap) * 100) : 0;
    const isUp = returnPct >= 0;

    // Archetype badge & plain language description
    let archetypeBadge = '';
    let explanation = '';
    if (cashPct >= 95) {
      archetypeBadge = '<span class="badge" style="background:#F1F5F9; color:#475569; border:1px solid #CBD5E1; font-weight:800; font-size:11px;">💤 100% IN BANK &bull; SITTING ON SIDELINES</span>';
      explanation = 'Has not purchased any stocks yet. Cash is 100% safe, but missing out on all stock rallies!';
    } else if (cashPct >= 70) {
      archetypeBadge = '<span class="badge" style="background:#FEF3C7; color:#92400E; border:1px solid #FCD34D; font-weight:800; font-size:11px;">🛡️ DEFENSIVE &bull; MOSTLY CASH</span>';
      explanation = `Keeping ${cashPct.toFixed(0)}% cash in the bank for safety and dipping toes into ${secList.length} sector(s).`;
    } else if (cashPct >= 40) {
      archetypeBadge = '<span class="badge" style="background:#EFF6FF; color:#1E40AF; border:1px solid #BFDBFE; font-weight:800; font-size:11px;">⚖️ SMART BALANCED &bull; HALF & HALF</span>';
      explanation = `Smart balanced portfolio: ${investedPct.toFixed(0)}% in equities for growth, ${cashPct.toFixed(0)}% cash ready to buy market dips.`;
    } else if (cashPct >= 15) {
      archetypeBadge = '<span class="badge" style="background:#DCFCE7; color:#166534; border:1px solid #86EFAC; font-weight:800; font-size:11px;">🚀 AGGRESSIVE TRADER &bull; HEAVILY INVESTED</span>';
      explanation = `Putting ${investedPct.toFixed(0)}% of their money to work in companies. High upside potential!`;
    } else {
      archetypeBadge = '<span class="badge" style="background:#FAF5FF; color:#6B21A8; border:1px solid #D8B4FE; font-weight:800; font-size:11px;">⚡ ALL-IN DAREDEVIL &bull; FULL MARKET EXPOSURE</span>';
      explanation = `Almost zero cash left (${cashPct.toFixed(0)}%). All chips on the table!`;
    }

    return `
      <div class="luxury-card" style="padding: 18px; border-radius: 12px; border: 2px solid var(--card-border); background: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.03);">
        <div>
          <!-- Card Header -->
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="badge badge-champagne" style="font-size: 11px; font-weight: 900; padding: 3px 8px;">RANK #${team.rank || idx + 1}</span>
              <h3 style="font-size: 17px; font-weight: 800; color: var(--text-forest); margin: 0;">${escapeHtml(team.teamName)}</h3>
            </div>
            <div style="text-align: right;">
              <div style="font-family: var(--font-mono); font-size: 17px; font-weight: 900; color: var(--text-forest);">${formatINR(nw)}</div>
              <div style="font-size: 11px; font-weight: 700;" class="${isUp ? 'price-up' : 'price-down'}">${isUp ? '+' : ''}${returnPct.toFixed(2)}%</div>
            </div>
          </div>

          <!-- Personality Badge -->
          <div style="margin-bottom: 10px;">
            ${archetypeBadge}
          </div>

          <!-- Plain Language Explainer -->
          <div style="font-size: 12px; color: var(--text-charcoal); line-height: 1.4; background: #F8FAFC; padding: 8px 12px; border-radius: 6px; border-left: 3px solid #94A3B8; margin-bottom: 12px;">
            ${explanation}
          </div>

          <!-- "Piggy Bank vs Market" Visual Scale Bar -->
          <div style="margin-bottom: 6px;">
            <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 800; margin-bottom: 4px;">
              <span style="color: #047857;">💵 Cash in Hand: ${cashPct.toFixed(0)}% (${formatINR(cashAmt)})</span>
              <span style="color: #1E40AF;">📈 Invested in Stocks: ${investedPct.toFixed(0)}% (${formatINR(investedAmt)})</span>
            </div>
            <div style="height: 14px; background: #E2E8F0; border-radius: 7px; overflow: hidden; display: flex;">
              <div style="width: ${cashPct}%; background: #10B981; transition: width 0.4s ease;" title="Cash: ${cashPct.toFixed(1)}%"></div>
              <div style="width: ${investedPct}%; background: #2563EB; transition: width 0.4s ease;" title="Stocks: ${investedPct.toFixed(1)}%"></div>
            </div>
          </div>
        </div>

        <!-- Sector Holdings Chips -->
        <div style="border-top: 1px dashed var(--subtle-border); padding-top: 10px;">
          <div style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px;">Invested Industries Breakdown:</div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${secList.length > 0 ? secList.map(([sec, pct]) => {
      const secColor = getProjectorSectorColor(sec);
      return `
                <span style="display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 4px; background: #F1F5F9; font-size: 11px; font-weight: 700; color: var(--text-forest); border-left: 3px solid ${secColor};">
                  <span>${escapeHtml(sec)}</span>
                  <span style="color: ${secColor}; font-family: var(--font-mono); font-weight: 800;">${Number(pct).toFixed(0)}%</span>
                </span>
              `;
    }).join('') : '<span style="font-size: 11px; color: var(--text-muted); font-style: italic;">No shares bought yet (100% Cash)</span>'}
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = overviewHtml + `<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">${teamCardsHtml}</div>`;
}

// Scene 4: Daily & Championship Leaderboard (Adaptive 1-to-16 Teams Broadsheet)
function renderProjectorLeaderboard(leaderboard, gameState, fullState) {
  const container = document.getElementById('projSceneLeaderboard');
  if (!container) return;

  const curDay = (gameState && gameState.currentDay) || 1;
  const isDayCompleted = gameState && (gameState.status === 'DAY_COMPLETED' || gameState.status === 'MARKET_CLOSED');
  const startCash = (gameState && gameState.startingCash) || 500000;

  // If day is concluded, strictly show DAILY profit/loss results
  const snapshot = (gameState && gameState.dailyLeaderboards && gameState.dailyLeaderboards[`day_${curDay}`]) || null;
  const isDailyView = isDayCompleted || (fullState && fullState.dailyLeaderboard && fullState.dailyLeaderboard.length > 0);

  const displayList = isDailyView
    ? (snapshot && snapshot.rankings && snapshot.rankings.length > 0
      ? snapshot.rankings
      : (fullState && fullState.dailyLeaderboard ? fullState.dailyLeaderboard : leaderboard))
    : leaderboard;

  const teamList = displayList || [];
  const teamCount = teamList.length;

  // Floor Macro Analytics & Uninvested Cash
  const totalFloorCash = teamList.reduce((sum, t) => sum + (Number(t.cash) || 0), 0);
  const totalFloorEquity = teamList.reduce((sum, t) => sum + (Number(t.holdingsValue) || 0), 0);
  const totalFloorNetWorth = totalFloorCash + totalFloorEquity;
  const floorCashPct = totalFloorNetWorth > 0 ? (totalFloorCash / totalFloorNetWorth) * 100 : 0;
  const floorEquityPct = totalFloorNetWorth > 0 ? (totalFloorEquity / totalFloorNetWorth) * 100 : 0;

  // Top Compact Macro Strip
  const floorOverviewHtml = `
    <div class="proj-floor-overview-bar" style="margin-bottom: clamp(6px, 0.8vmin, 10px);">
      <div class="proj-floor-metric-cards" style="margin-bottom: clamp(6px, 0.6vmin, 8px);">
        <div class="proj-floor-stat-box" style="padding: clamp(6px, 0.8vmin, 10px);">
          <div class="proj-floor-stat-header">
            <span>Total Floor Capital</span>
            <span>🏦 ${teamCount} Desks</span>
          </div>
          <div class="proj-floor-stat-val" style="font-size: clamp(16px, 1.8vmin, 22px);">
            ${formatINR(totalFloorNetWorth)}
          </div>
          <div style="font-size: clamp(9px, 0.8vmin, 11px); color: var(--text-muted); font-weight: 600; margin-top: 2px;">
            Audited aggregate student net worth
          </div>
        </div>

        <div class="proj-floor-stat-box" style="border-left: 3px solid #10B981; padding: clamp(6px, 0.8vmin, 10px);">
          <div class="proj-floor-stat-header">
            <span style="color: #059669; font-weight: 800;">💵 Uninvested Liquid Cash</span>
            <span class="badge" style="background: rgba(16, 185, 129, 0.12); color: #059669; font-size: 10px; font-weight: 800;">${floorCashPct.toFixed(1)}% LIQUID</span>
          </div>
          <div class="proj-floor-stat-val" style="color: #059669; font-size: clamp(16px, 1.8vmin, 22px);">
            ${formatINR(totalFloorCash)}
          </div>
          <div style="font-size: clamp(9px, 0.8vmin, 11px); color: var(--text-muted); font-weight: 600; margin-top: 2px;">
            Uninvested reserves ready for trades
          </div>
        </div>

        <div class="proj-floor-stat-box" style="border-left: 3px solid #2563EB; padding: clamp(6px, 0.8vmin, 10px);">
          <div class="proj-floor-stat-header">
            <span style="color: #2563EB; font-weight: 800;">📈 Active Stock Exposure</span>
            <span class="badge" style="background: rgba(37, 99, 235, 0.12); color: #2563EB; font-size: 10px; font-weight: 800;">${floorEquityPct.toFixed(1)}% DEPLOYED</span>
          </div>
          <div class="proj-floor-stat-val" style="color: #2563EB; font-size: clamp(16px, 1.8vmin, 22px);">
            ${formatINR(totalFloorEquity)}
          </div>
          <div style="font-size: clamp(9px, 0.8vmin, 11px); color: var(--text-muted); font-weight: 600; margin-top: 2px;">
            Capital actively committed in equities
          </div>
        </div>
      </div>

      <div class="proj-liquidity-gauge-wrap">
        <div class="proj-liquidity-bar-track" style="height: 8px;" title="Floor Capital Allocation: ${floorCashPct.toFixed(1)}% Cash / ${floorEquityPct.toFixed(1)}% Stocks">
          <div class="proj-liquidity-bar-cash" style="width: ${floorCashPct}%;"></div>
          <div class="proj-liquidity-bar-equity" style="width: ${floorEquityPct}%;"></div>
        </div>
      </div>
    </div>
  `;

  // Header Bar HTML
  const headerBarHtml = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: clamp(6px, 0.8vmin, 10px); border-bottom: 2px solid var(--subtle-border); padding-bottom: clamp(4px, 0.6vmin, 8px);">
      <div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="proj-masthead-stamp">${isDailyView ? '★ OFFICIAL AUDITED DAILY RESULTS ★' : '★ AUDITED FLOOR STANDINGS ★'}</span>
          <span class="badge ${isDailyView ? 'badge-active' : 'badge-champagne'}" style="font-size: 10px; font-weight: 800;">${isDailyView ? 'SESSION LOCKED' : 'LIVE ACCUMULATION'}</span>
        </div>
        <h2 style="font-size: clamp(18px, 2vmin, 24px); font-weight: 900; color: var(--text-forest); margin: 3px 0 1px 0; font-family: var(--font-serif);">
          ${isDailyView ? `DAY ${curDay} — DAILY PROFIT &amp; LOSS` : `Championship Cumulative Standings • Day ${curDay}`}
        </h2>
        <div style="font-size: clamp(10px, 1vmin, 12px); color: var(--text-muted); font-weight: 600;">
          ${isDailyView ? `Ranked by audited daily profit/loss achieved during Day ${curDay} only.` : 'Ranked by total net worth (Liquid Cash + Live Equities Valuation - Brokerage).'}
        </div>
      </div>
      <div class="cream-panel" style="padding: 4px 12px; font-size: 11px; font-weight: 800; color: var(--champagne-accent); border: 1.5px solid var(--champagne-accent); font-family: var(--font-mono);">
        BASE CAPITAL: ${formatINR(startCash)}
      </div>
    </div>
  `;

  // Helper to extract team metrics
  function extractMetrics(item, rank) {
    const dayOpenVal = item.dayOpeningValuation !== undefined ? item.dayOpeningValuation : (item.dayOpeningPortfolioValue !== undefined ? item.dayOpeningPortfolioValue : (item.startingCash || startCash));
    const closingWorth = item.netWorth !== undefined ? item.netWorth : (item.closingPortfolioValue !== undefined ? item.closingPortfolioValue : startCash);
    const dayPnl = item.dailyPnl !== undefined ? item.dailyPnl : (item.dayPnl !== undefined ? item.dayPnl : (closingWorth - dayOpenVal));
    const cumPnl = closingWorth - startCash;
    const pnl = isDailyView ? dayPnl : cumPnl;
    const baseForRet = isDailyView ? dayOpenVal : startCash;
    const retPct = item.dailyReturnPct !== undefined ? item.dailyReturnPct : (baseForRet > 0 ? (pnl / baseForRet) * 100 : 0);
    const cash = Number(item.cash) || 0;
    const eq = Number(item.holdingsValue) || 0;
    const worth = closingWorth;
    const cashPct = worth > 0 ? Math.round((cash / worth) * 100) : 0;
    const eqPct = Math.max(0, 100 - cashPct);
    const isUp = pnl >= 0;
    const intensity = getMovementIntensity(retPct);

    let rankBadge = `<span class="projector-rank-badge" style="font-size: 11px;">#${rank}</span>`;
    if (rank === 1) rankBadge = `<span class="badge badge-champagne" style="font-size: 11px; font-weight: 900;">🥇 #1</span>`;
    else if (rank === 2) rankBadge = `<span class="badge" style="background: #F1F5F9; color: #475569; font-size: 11px; font-weight: 800;">🥈 #2</span>`;
    else if (rank === 3) rankBadge = `<span class="badge" style="background: #FEF3C7; color: #92400E; font-size: 11px; font-weight: 800;">🥉 #3</span>`;

    return { rank, name: item.name || item.teamName || ('Team ' + rank), cash, eq, worth, pnl, retPct, cashPct, eqPct, isUp, intensity, rankBadge, trades: item.tradeCount || item.tradesCount || 0 };
  }

  // CASE 0: Zero Teams Connected
  if (teamCount === 0) {
    container.innerHTML = `
      ${headerBarHtml}
      <div style="background: #FFFFFF; border: 2px dashed var(--border-aged); border-radius: 8px; padding: 48px 24px; text-align: center; margin-top: 20px;">
        <div style="font-size: 48px; margin-bottom: 12px;">🏛️</div>
        <h3 style="font-size: 22px; color: var(--text-forest); margin-bottom: 6px;">Trading Desks Standby</h3>
        <p style="font-size: 14px; color: var(--text-muted); max-width: 480px; margin: 0 auto;">No trading teams are currently active. Desks will appear here automatically when the host establishes the event roster.</p>
      </div>
    `;
    return;
  }

  // CASE 1: Exactly 1 Team (Solo Desk Exhibition & Spotlight)
  if (teamCount === 1) {
    const m = extractMetrics(teamList[0], 1);
    container.innerHTML = `
      ${headerBarHtml}
      ${floorOverviewHtml}
      <div class="proj-solo-spotlight">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1.5px solid var(--border-light); padding-bottom: 12px;">
          <div>
            <span class="badge badge-champagne" style="font-size: 12px; font-weight: 900;">★ SOLO DESK EXHIBITION SPOTLIGHT ★</span>
            <h1 style="font-size: clamp(26px, 3.2vmin, 38px); font-weight: 900; color: var(--text-forest); margin: 6px 0 2px 0; font-family: var(--font-serif);">
              ${escapeHtml(m.name)}
            </h1>
            <div style="font-size: 13px; color: var(--text-muted); font-weight: 600;">
              Audited Floor Performance &bull; Continuous Real-Time Tracking
            </div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Net Valuation</div>
            <div style="font-family: var(--font-mono); font-size: clamp(28px, 3.6vmin, 42px); font-weight: 900; color: var(--text-forest);">
              ${formatINR(m.worth)}
            </div>
            <span class="badge" style="${m.intensity.badgeStyle}; font-family: var(--font-mono); font-size: 14px; font-weight: 800; padding: 3px 12px; margin-top: 4px;">
              ${m.isUp ? '▲ +' : '▼ '}${m.retPct.toFixed(2)}% (${m.isUp ? '+' : ''}${formatINR(m.pnl)})
            </span>
          </div>
        </div>

        <div class="proj-solo-stats-grid">
          <div class="cream-panel" style="padding: 12px 14px; border: 1px solid var(--border-light);">
            <div style="font-size: 10.5px; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Liquid Cash Available</div>
            <div style="font-family: var(--font-mono); font-size: 20px; font-weight: 800; color: #059669; margin-top: 4px;">${formatINR(m.cash)}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${m.cashPct}% of total net worth</div>
          </div>
          <div class="cream-panel" style="padding: 12px 14px; border: 1px solid var(--border-light);">
            <div style="font-size: 10.5px; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Stocks Held Valuation</div>
            <div style="font-family: var(--font-mono); font-size: 20px; font-weight: 800; color: #2563EB; margin-top: 4px;">${formatINR(m.eq)}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${m.eqPct}% committed in equity</div>
          </div>
          <div class="cream-panel" style="padding: 12px 14px; border: 1px solid var(--border-light);">
            <div style="font-size: 10.5px; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Executed Transactions</div>
            <div style="font-family: var(--font-mono); font-size: 20px; font-weight: 800; color: var(--text-forest); margin-top: 4px;">${m.trades} Trades</div>
            <div style="font-size: 11px; color: var(--text-muted);">Continuous matching fills</div>
          </div>
          <div class="cream-panel" style="padding: 12px 14px; border: 1px solid var(--border-light);">
            <div style="font-size: 10.5px; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Starting Capital</div>
            <div style="font-family: var(--font-mono); font-size: 20px; font-weight: 800; color: var(--text-charcoal); margin-top: 4px;">${formatINR(startCash)}</div>
            <div style="font-size: 11px; color: var(--text-muted);">Day 1 allocated cash</div>
          </div>
        </div>

        <div style="margin-top: 14px; background: rgba(0,0,0,0.02); padding: 12px 16px; border-radius: 6px; border: 1px solid var(--border-light);">
          <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 800; font-family: var(--font-mono); margin-bottom: 6px;">
            <span style="color: #059669;">💵 Liquid Cash: ${formatINR(m.cash)} (${m.cashPct}%)</span>
            <span style="color: #2563EB;">📈 Committed Equities: ${formatINR(m.eq)} (${m.eqPct}%)</span>
          </div>
          <div style="height: 12px; background: #E2E8F0; border-radius: 999px; overflow: hidden; display: flex;">
            <div style="background: linear-gradient(90deg, #10B981, #059669); width: ${m.cashPct}%;"></div>
            <div style="background: linear-gradient(90deg, #3B82F6, #1D4ED8); width: ${m.eqPct}%;"></div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // CASE 2: 2 to 4 Teams (Championship Duel & Quad Showcase)
  if (teamCount <= 4) {
    const cardsHtml = teamList.map((item, idx) => {
      const m = extractMetrics(item, idx + 1);
      return `
        <div class="proj-team-card ${idx === 0 ? 'rank-1-highlight' : ''}">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <div style="margin-bottom: 4px;">${m.rankBadge}</div>
              <h3 style="font-size: clamp(18px, 2vmin, 24px); font-weight: 900; color: var(--text-forest); margin: 0; font-family: var(--font-sans); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px;">
                ${escapeHtml(m.name)}
              </h3>
            </div>
            <span class="badge" style="${m.intensity.badgeStyle}; font-family: var(--font-mono); font-size: clamp(11px, 1.2vmin, 13px); font-weight: 800; padding: 3px 10px;">
              ${m.isUp ? '▲ +' : '▼ '}${m.retPct.toFixed(2)}% 
            </span>
          </div>

          <div style="margin: 12px 0;">
            <div style="font-size: 10px; text-transform: uppercase; color: var(--text-muted); font-weight: 700;">Net Valuation</div>
            <div style="font-family: var(--font-mono); font-size: clamp(22px, 2.6vmin, 32px); font-weight: 900; color: var(--text-forest);">
              ${formatINR(m.worth)}
            </div>
            <div style="font-size: 11px; font-weight: 700;" class="${m.intensity.textClass}">
              ${m.isUp ? '+' : ''}${formatINR(m.pnl)} vs base
            </div>
          </div>

          <div class="team-alloc-wrap" style="background: rgba(0,0,0,0.02); padding: 8px 10px; border-radius: 6px; border: 1px solid var(--border-light);">
            <div class="team-alloc-text" style="margin-bottom: 4px;">
              <span class="alloc-cash-lbl">💵 Cash ${m.cashPct}% (${formatINR(m.cash)})</span>
              <span class="alloc-eq-lbl">📈 Eq ${m.eqPct}%</span>
            </div>
            <div class="team-alloc-bar" style="height: 8px;">
              <div class="team-alloc-cash" style="width: ${m.cashPct}%;"></div>
              <div class="team-alloc-eq" style="width: ${m.eqPct}%;"></div>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 10px; color: var(--text-muted); margin-top: 4px;">
              <span>Trades: <strong>${m.trades}</strong></span>
              <span>Audited</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      ${headerBarHtml}
      ${floorOverviewHtml}
      <div class="proj-teams-showcase" style="grid-template-columns: repeat(${teamCount}, minmax(0, 1fr));">
        ${cardsHtml}
      </div>
    `;
    return;
  }

  // CASE 3: 5 to 8 Teams (Conclave 4x2 Cards Deck)
  if (teamCount <= 8) {
    const cardsHtml = teamList.map((item, idx) => {
      const m = extractMetrics(item, idx + 1);
      return `
        <div class="proj-team-card ${idx === 0 ? 'rank-1-highlight' : ''}" style="padding: clamp(8px, 1vmin, 12px);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <div style="display: flex; align-items: center; gap: 6px; min-width: 0;">
              ${m.rankBadge}
              <span style="font-size: clamp(13px, 1.4vmin, 16px); font-weight: 900; color: var(--text-forest); font-family: var(--font-sans); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                ${escapeHtml(m.name)}
              </span>
            </div>
            <span class="badge" style="${m.intensity.badgeStyle}; font-family: var(--font-mono); font-size: clamp(9px, 1vmin, 11px); font-weight: 800; padding: 2px 6px;">
              ${m.isUp ? '+' : ''}${m.retPct.toFixed(1)}%
            </span>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: baseline; margin: 4px 0;">
            <div style="font-family: var(--font-mono); font-size: clamp(16px, 1.8vmin, 22px); font-weight: 900; color: var(--text-forest);">
              ${formatINR(m.worth)}
            </div>
            <div style="font-size: 10.5px; font-weight: 700;" class="${m.intensity.textClass}">
              ${m.isUp ? '+' : ''}${formatINR(m.pnl)}
            </div>
          </div>

          <div class="team-alloc-bar" style="height: 6px; margin-top: 4px;">
            <div class="team-alloc-cash" style="width: ${m.cashPct}%;"></div>
            <div class="team-alloc-eq" style="width: ${m.eqPct}%;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 9.5px; color: var(--text-muted); margin-top: 2px;">
            <span>💵 ${m.cashPct}% Cash</span>
            <span>📈 ${m.eqPct}% Eq</span>
            <span>${m.trades} tr</span>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      ${headerBarHtml}
      ${floorOverviewHtml}
      <div class="proj-teams-deck">
        ${cardsHtml}
      </div>
    `;
    return;
  }

  // CASE 4: 9+ Teams (Dual-Column Broadsheet Grid with Dynamic Zero-Scroll Pagination)
  const lbCap = ProjectorPager.getLeaderboardCapacity();
  const totalLbPages = Math.max(1, Math.ceil(teamCount / lbCap));
  if (currentProjectorLeaderboardPage > totalLbPages) currentProjectorLeaderboardPage = 1;
  if (currentProjectorLeaderboardPage < 1) currentProjectorLeaderboardPage = 1;

  const startTeamIdx = (currentProjectorLeaderboardPage - 1) * lbCap;
  const pagedTeams = teamList.slice(startTeamIdx, startTeamIdx + lbCap);
  const half = Math.ceil(pagedTeams.length / 2);
  const leftColTeams = pagedTeams.slice(0, half);
  const rightColTeams = pagedTeams.slice(half);

  function renderColumnRows(teams, colOffset) {
    return teams.map((item, i) => {
      const rank = startTeamIdx + colOffset + i + 1;
      const m = extractMetrics(item, rank);
      return `
        <div class="proj-compact-row ${rank === 1 ? 'highlight-1' : ''}">
          <div>${m.rankBadge}</div>
          <div style="font-family: var(--font-sans); font-weight: 800; color: var(--text-forest); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            ${escapeHtml(m.name)}
          </div>
          <div style="text-align: right; color: var(--text-forest); font-weight: 800;">
            ${formatINR(m.worth)}
          </div>
          <div style="text-align: right; font-weight: 800;" class="${m.intensity.textClass}">
            <span class="badge" style="${m.intensity.badgeStyle}; font-size: 10px; padding: 1px 5px;">
              ${m.isUp ? '+' : ''}${m.retPct.toFixed(1)}%
            </span>
          </div>
          <div style="text-align: center; color: var(--text-muted); font-size: 10px;">
            ${m.trades} tr
          </div>
        </div>
      `;
    }).join('');
  }

  const paginationFooterHtml = totalLbPages > 1 ? `
    <div style="text-align: center; font-size: 11px; font-weight: 700; color: var(--text-muted); font-family: var(--font-mono); margin-top: 6px;">
      📄 Leaderboard Page ${currentProjectorLeaderboardPage} of ${totalLbPages} • Showing Desks #${startTeamIdx + 1}–#${startTeamIdx + pagedTeams.length} of ${teamCount}
    </div>
  ` : '';

  container.innerHTML = `
    ${headerBarHtml}
    ${floorOverviewHtml}
    <div class="proj-dual-board">
      <div class="proj-column-card">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid var(--border-dark); padding-bottom: 4px; margin-bottom: 4px;">
          <span style="font-size: 11px; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-forest);">★ TOP CONTENDERS (RANKS ${startTeamIdx + 1}–${startTeamIdx + half}) ★</span>
          <span style="font-size: 10px; color: var(--text-muted); font-family: var(--font-mono);">Rank • Team • Net Worth • Return • Trades</span>
        </div>
        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around;">
          ${renderColumnRows(leftColTeams, 0)}
        </div>
      </div>

      <div class="proj-column-card">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid var(--border-dark); padding-bottom: 4px; margin-bottom: 4px;">
          <span style="font-size: 11px; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-muted);">★ FLOOR CHALLENGERS (RANKS ${startTeamIdx + half + 1}–${startTeamIdx + pagedTeams.length}) ★</span>
          <span style="font-size: 10px; color: var(--text-muted); font-family: var(--font-mono);">Rank • Team • Net Worth • Return • Trades</span>
        </div>
        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around;">
          ${renderColumnRows(rightColTeams, half)}
        </div>
      </div>
    </div>
    ${paginationFooterHtml}
  `;
}

// Scene 5: Breaking News Feed
function renderProjectorNews(newsHistory) {
  const container = document.getElementById('projSceneNews');
  if (!container) return;

  if (!newsHistory || newsHistory.length === 0) {
    container.innerHTML = `
      <div style="padding: 36px; text-align: center; color: var(--text-muted);">
        No published breaking news yet. Live market monitoring in progress.
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 2px solid var(--subtle-border); padding-bottom: 12px;">
      <h2 style="font-size: 22px; font-weight: 900; color: var(--text-forest); margin: 0; font-family: var(--font-serif);">
        ⚡ Breaking Financial News &bull; Official Announcement Archive
      </h2>
      <span class="badge badge-champagne" style="font-size: 12px; font-weight: 800;">VERIFIED REUTERS/BLOOMBERG FORMAT</span>
    </div>
    <div style="display: flex; flex-direction: column; gap: 14px;">
      ${newsHistory.map((item) => `
        <div class="cream-panel" style="padding: 16px; border-left: 5px solid var(--champagne-accent); background: #FAF9F6; border-radius: 8px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="badge badge-champagne" style="font-size: 11px; font-weight: 800;">DAY ${item.day || 1}</span>
              <span class="badge badge-outline" style="font-size: 11px; font-weight: 700;">${item.type || 'BREAKING NEWS'}</span>
            </div>
            <span style="font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); font-weight: 700;">
              🕒 Published at: ${getNewsWireTime(item)}
            </span>
          </div>
          <h3 style="font-size: 17px; font-weight: 800; color: var(--text-forest); margin: 0 0 6px 0; line-height: 1.3;">
            ${escapeHtml(item.headline || '')}
          </h3>
          <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5; margin: 0;">
            ${escapeHtml(item.simple_explanation || item.article || '')}
          </p>
        </div>
      `).join('')}
    </div>
  `;
}

// Embedded Winner Presentation Stage Renderer (Natively on Projector Screen)
function renderEmbeddedProjectorWinnerStage(state) {
  const snapshot = state.finalResultsSnapshot || generateClientSnapshotFromLeaderboard(state);
  const rankings = snapshot.rankings || snapshot.teams || [];
  const curScene = (state.projectorState && state.projectorState.winnerScene) ||
    (state.presentationState && state.presentationState.scene) ||
    'SCENE_INTRO';

  const scenes = ['projSceneIntro', 'projSceneBronze', 'projSceneSilver', 'projSceneChampion', 'projScenePodium', 'projSceneStandings'];
  scenes.forEach((s) => {
    const el = document.getElementById(s);
    if (el) el.classList.add('hidden');
  });

  const badge = document.getElementById('projWinnerStageBadge');
  const normalizedScene = curScene.replace('SCENE_', '');

  if (normalizedScene === 'BRONZE') {
    const bronzeTeam = rankings[2] || rankings[rankings.length - 1] || { teamName: '—', totalPortfolioValue: 0, netProfitLoss: 0, returnPct: 0 };
    const elTeam = document.getElementById('projPresBronzeTeam');
    if (elTeam) elTeam.textContent = bronzeTeam.teamName;
    const elMem = document.getElementById('projPresBronzeMembers');
    if (elMem) elMem.textContent = bronzeTeam.members ? `Traders: ${bronzeTeam.members}` : '';
    const elVal = document.getElementById('projPresBronzeVal');
    if (elVal) elVal.textContent = formatINR(bronzeTeam.totalPortfolioValue || bronzeTeam.finalPortfolioValue || 0);

    const pnl = bronzeTeam.netProfitLoss !== undefined ? bronzeTeam.netProfitLoss : (bronzeTeam.netProfitOrLoss || 0);
    const pnlEl = document.getElementById('projPresBronzePnl');
    if (pnlEl) {
      pnlEl.textContent = `${pnl >= 0 ? '+' : ''}${formatINR(pnl)}`;
      pnlEl.className = pnl >= 0 ? 'price-up' : 'price-down';
    }

    const retPct = bronzeTeam.returnPct !== undefined ? bronzeTeam.returnPct : 0;
    const retEl = document.getElementById('projPresBronzeReturn');
    if (retEl) {
      retEl.textContent = `${retPct >= 0 ? '+' : ''}${retPct.toFixed(2)}%`;
      retEl.className = retPct >= 0 ? 'price-up' : 'price-down';
    }

    const sceneEl = document.getElementById('projSceneBronze');
    if (sceneEl) sceneEl.classList.remove('hidden');
    if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 2: 🥉 BRONZE MEDALIST';
  } else if (normalizedScene === 'SILVER') {
    const silverTeam = rankings[1] || rankings[0] || { teamName: '—', totalPortfolioValue: 0, netProfitLoss: 0, returnPct: 0 };
    const elTeam = document.getElementById('projPresSilverTeam');
    if (elTeam) elTeam.textContent = silverTeam.teamName;
    const elMem = document.getElementById('projPresSilverMembers');
    if (elMem) elMem.textContent = silverTeam.members ? `Traders: ${silverTeam.members}` : '';
    const elVal = document.getElementById('projPresSilverVal');
    if (elVal) elVal.textContent = formatINR(silverTeam.totalPortfolioValue || silverTeam.finalPortfolioValue || 0);

    const pnl = silverTeam.netProfitLoss !== undefined ? silverTeam.netProfitLoss : (silverTeam.netProfitOrLoss || 0);
    const pnlEl = document.getElementById('projPresSilverPnl');
    if (pnlEl) {
      pnlEl.textContent = `${pnl >= 0 ? '+' : ''}${formatINR(pnl)}`;
      pnlEl.className = pnl >= 0 ? 'price-up' : 'price-down';
    }

    const retPct = silverTeam.returnPct !== undefined ? silverTeam.returnPct : 0;
    const retEl = document.getElementById('projPresSilverReturn');
    if (retEl) {
      retEl.textContent = `${retPct >= 0 ? '+' : ''}${retPct.toFixed(2)}%`;
      retEl.className = retPct >= 0 ? 'price-up' : 'price-down';
    }

    const sceneEl = document.getElementById('projSceneSilver');
    if (sceneEl) sceneEl.classList.remove('hidden');
    if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 3: 🥈 SILVER RUNNER-UP';
  } else if (normalizedScene === 'CHAMPION') {
    const champ = rankings[0] || { teamName: '—', totalPortfolioValue: 0, netProfitLoss: 0, returnPct: 0 };
    const elTeam = document.getElementById('projPresChampionTeam');
    if (elTeam) elTeam.textContent = champ.teamName;
    const elMem = document.getElementById('projPresChampionMembers');
    if (elMem) elMem.textContent = champ.members ? `Traders: ${champ.members}` : '';
    const elVal = document.getElementById('projPresChampionVal');
    if (elVal) elVal.textContent = formatINR(champ.totalPortfolioValue || champ.finalPortfolioValue || 0);

    const pnl = champ.netProfitLoss !== undefined ? champ.netProfitLoss : (champ.netProfitOrLoss || 0);
    const pnlEl = document.getElementById('projPresChampionPnl');
    if (pnlEl) {
      pnlEl.textContent = `${pnl >= 0 ? '+' : ''}${formatINR(pnl)}`;
      pnlEl.className = pnl >= 0 ? 'price-up' : 'price-down';
    }

    const retPct = champ.returnPct !== undefined ? champ.returnPct : 0;
    const retEl = document.getElementById('projPresChampionReturn');
    if (retEl) {
      retEl.textContent = `${retPct >= 0 ? '+' : ''}${retPct.toFixed(2)}%`;
      retEl.className = retPct >= 0 ? 'price-up' : 'price-down';
    }

    const sceneEl = document.getElementById('projSceneChampion');
    if (sceneEl) sceneEl.classList.remove('hidden');
    if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 4: 🏆 GRAND CHAMPION';
    createPresentationConfetti();
  } else if (normalizedScene === 'PODIUM') {
    const t1 = rankings[0] || { teamName: '—', totalPortfolioValue: 0, returnPct: 0 };
    const t2 = rankings[1] || { teamName: '—', totalPortfolioValue: 0, returnPct: 0 };
    const t3 = rankings[2] || { teamName: '—', totalPortfolioValue: 0, returnPct: 0 };

    const p1Team = document.getElementById('projPodium1Team');
    if (p1Team) p1Team.textContent = t1.teamName;
    const p1Val = document.getElementById('projPodium1Val');
    if (p1Val) p1Val.textContent = formatINR(t1.totalPortfolioValue || t1.finalPortfolioValue || 0);
    const p1Ret = document.getElementById('projPodium1Return');
    if (p1Ret) p1Ret.textContent = `${(t1.returnPct || 0) >= 0 ? '+' : ''}${(t1.returnPct || 0).toFixed(2)}%`;

    const p2Team = document.getElementById('projPodium2Team');
    if (p2Team) p2Team.textContent = t2.teamName;
    const p2Val = document.getElementById('projPodium2Val');
    if (p2Val) p2Val.textContent = formatINR(t2.totalPortfolioValue || t2.finalPortfolioValue || 0);
    const p2Ret = document.getElementById('projPodium2Return');
    if (p2Ret) p2Ret.textContent = `${(t2.returnPct || 0) >= 0 ? '+' : ''}${(t2.returnPct || 0).toFixed(2)}%`;

    const p3Team = document.getElementById('projPodium3Team');
    if (p3Team) p3Team.textContent = t3.teamName;
    const p3Val = document.getElementById('projPodium3Val');
    if (p3Val) p3Val.textContent = formatINR(t3.totalPortfolioValue || t3.finalPortfolioValue || 0);
    const p3Ret = document.getElementById('projPodium3Return');
    if (p3Ret) p3Ret.textContent = `${(t3.returnPct || 0) >= 0 ? '+' : ''}${(t3.returnPct || 0).toFixed(2)}%`;

    const sceneEl = document.getElementById('projScenePodium');
    if (sceneEl) sceneEl.classList.remove('hidden');
    if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 5: 🎖️ GRAND PODIUM';
  } else if (normalizedScene === 'STANDINGS' || normalizedScene === 'LEADERBOARD') {
    const tbody = document.getElementById('projPresLeaderboardTbody');
    if (tbody) {
      tbody.innerHTML = rankings.map((r, idx) => {
        const val = r.totalPortfolioValue || r.finalPortfolioValue || 0;
        const pnl = r.netProfitLoss !== undefined ? r.netProfitLoss : (r.netProfitOrLoss || 0);
        const retPct = r.returnPct !== undefined ? r.returnPct : 0;
        const isUp = pnl >= 0;
        return `
          <tr style="border-bottom: 1px solid var(--subtle-border); ${idx < 3 ? 'background: #FAF9F6;' : ''}">
            <td style="padding: 10px; font-weight: 800;">#${r.rank || (idx + 1)}</td>
            <td style="padding: 10px; font-family: var(--font-sans); font-weight: 800; color: var(--text-forest);">${r.teamName}</td>
            <td style="padding: 10px; text-align: right;">${formatINR(r.cash || 0)}</td>
            <td style="padding: 10px; text-align: right;">${formatINR(r.holdingsValue || 0)}</td>
            <td style="padding: 10px; text-align: right; font-weight: 800;">${formatINR(val)}</td>
            <td style="padding: 10px; text-align: right; font-weight: 800;" class="${isUp ? 'price-up' : 'price-down'}">
              ${isUp ? '+' : ''}${formatINR(pnl)}
            </td>
            <td style="padding: 10px; text-align: right; font-weight: 800;" class="${isUp ? 'price-up' : 'price-down'}">
              ${isUp ? '+' : ''}${retPct.toFixed(2)}%
            </td>
          </tr>
        `;
      }).join('');
    }
    const sceneEl = document.getElementById('projSceneStandings');
    if (sceneEl) sceneEl.classList.remove('hidden');
    if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 6: 📋 FULL OFFICIAL CLASSIFICATION';
  } else {
    // Default: Intro / Settlement
    const sceneEl = document.getElementById('projSceneIntro');
    if (sceneEl) sceneEl.classList.remove('hidden');
    if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 1: ⚖️ FINAL SETTLEMENT AUDIT';
  }
}

// ==========================================
// 6. ORGANIC BEZIER CANVAS CHART ENGINE
// ==========================================
// High-FPS Bezier spline interpolation with luxury ivory & pastel palette styling
function drawSmoothBezierSparkline(canvasId, history, dayOpenPrice, isUp, isLarge = false) {
  const canvas = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
  if (!canvas || !history || history.length < 2) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const prices = history.map((pt) => pt.price);
  const minP = Math.min(...prices, dayOpenPrice) * 0.998;
  const maxP = Math.max(...prices, dayOpenPrice) * 1.002;
  const range = Math.max(0.01, maxP - minP);

  const paddingY = isLarge ? 24 : 8;
  const usableH = h - paddingY * 2;

  // Map to canvas coordinate space
  const points = history.map((pt, idx) => ({
    x: (idx / (history.length - 1)) * w,
    y: h - ((pt.price - minP) / range) * usableH - paddingY
  }));

  const strokeColor = isUp ? '#218653' : '#C64B4B';
  const glowRgba = isUp ? 'rgba(33, 134, 83, 0.12)' : 'rgba(198, 75, 75, 0.12)';

  // Day Open Reference Line (subtle dashed line)
  const openY = h - ((dayOpenPrice - minP) / range) * usableH - paddingY;
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#D5CEBF';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, openY);
  ctx.lineTo(w, openY);
  ctx.stroke();
  ctx.restore();

  // Smooth Spline Curve using Cubic Bezier
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
  }

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = isLarge ? 3.5 : 2.5;
  ctx.stroke();

  // Gradient Area Fill Under Line
  const lastPt = points[points.length - 1];
  ctx.lineTo(lastPt.x, h);
  ctx.lineTo(0, h);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, glowRgba);
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fill();

  // Price-head point
  ctx.beginPath();
  ctx.arc(lastPt.x, lastPt.y, isLarge ? 5 : 3.5, 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();
}

// ==========================================
// 7. REAL-TIME MARKET INDICES & TOURNAMENT FLOW CONTROLLER
// ==========================================
function renderAllIndicesBars(indicesInput) {
  if (!indicesInput) return;
  const list = Array.isArray(indicesInput) ? indicesInput : Object.values(indicesInput);
  if (list.length === 0) return;

  const html = list.map((idx) => {
    const val = idx.currentValue !== undefined ? idx.currentValue : (idx.value || 0);
    const pct = idx.changePct !== undefined ? idx.changePct : 0;
    const pts = idx.change !== undefined ? idx.change : (idx.changePoints || 0);
    const isUp = pct >= 0;
    const sign = isUp ? '+' : '';
    const name = idx.name || idx.id || 'Index';

    let icon = '📊';
    if (name.includes('NIFTY') || name.includes('Benchmark') || name.includes('Broad')) icon = '🏛️';
    else if (name.includes('BANK')) icon = '🏦';
    else if (name.includes('IT') || name.includes('Tech')) icon = '💻';
    else if (name.includes('AUTO') || name.includes('Mobility')) icon = '🚗';
    else if (name.includes('ENERGY') || name.includes('Power')) icon = '⚡';
    else if (name.includes('METALS') || name.includes('Infra')) icon = '🏗️';
    else if (name.includes('CONSUMER') || name.includes('PHARMA') || name.includes('FMCG')) icon = '🛒';

    return `
      <div class="index-chip" title="${escapeHtml(name)}: ${val.toFixed(2)} (${sign}${pct.toFixed(2)}%)">
        <span style="font-size: 13px;">${icon}</span>
        <span class="index-chip-name">${escapeHtml(name.replace('Championship ', '').replace('Index', ''))}</span>
        <span class="index-chip-val">${val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        <span class="index-chip-pct ${isUp ? 'up' : 'down'}">${sign}${pct.toFixed(2)}% ${isUp ? '▲' : '▼'}</span>
      </div>
    `;
  }).join('');

  const traderBar = document.getElementById('traderIndicesTickerBar');
  if (traderBar) traderBar.innerHTML = html;

  const hostBar = document.getElementById('hostIndicesTickerBar');
  if (hostBar) hostBar.innerHTML = html;

  const projBar = document.getElementById('projIndicesTickerBar');
  if (projBar) {
    projBar.innerHTML = list.map((idx) => {
      const val = idx.currentValue !== undefined ? idx.currentValue : (idx.value || 0);
      const pct = idx.changePct !== undefined ? idx.changePct : 0;
      const pts = idx.change !== undefined ? idx.change : (idx.changePoints || 0);
      const isUp = pct >= 0;
      const sign = isUp ? '+' : '';
      const name = idx.name || idx.id || 'Index';
      const isBenchmark = name.includes('NIFTY') || name.includes('Benchmark') || name.includes('Broad');

      let icon = '📊';
      if (isBenchmark) icon = '🏛️';
      else if (name.includes('BANK')) icon = '🏦';
      else if (name.includes('IT') || name.includes('Tech')) icon = '💻';
      else if (name.includes('AUTO') || name.includes('Mobility')) icon = '🚗';
      else if (name.includes('ENERGY') || name.includes('Power')) icon = '⚡';
      else if (name.includes('METALS') || name.includes('Infra')) icon = '🏗️';
      else if (name.includes('CONSUMER') || name.includes('PHARMA') || name.includes('FMCG')) icon = '🛒';

      const shortName = name.replace('Championship ', '').replace('Index', '').trim();
      const valFormatted = val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const ptsFormatted = `${sign}${pts.toFixed(1)} pts`;

      if (isBenchmark) {
        return `
          <div class="proj-index-badge proj-index-benchmark" title="${escapeHtml(name)}: ${valFormatted} (${sign}${pct.toFixed(2)}%)">
            <div class="proj-idx-icon-wrap" style="background: rgba(180, 154, 112, 0.22);">${icon}</div>
            <div class="proj-idx-content">
              <div class="proj-idx-label">
                <span class="proj-idx-title">${escapeHtml(shortName)}</span>
                <span class="proj-benchmark-tag">BENCHMARK</span>
              </div>
              <div class="proj-idx-figures">
                <span class="proj-idx-val"><span class="rolling-price-val">${valFormatted}</span></span>
                <span class="proj-idx-delta ${isUp ? 'up' : 'down'}">${sign}${pct.toFixed(2)}% ${isUp ? '▲' : '▼'}</span>
                <span class="proj-idx-pts ${isUp ? 'up' : 'down'}">${ptsFormatted}</span>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="proj-index-badge" title="${escapeHtml(name)}: ${valFormatted} (${sign}${pct.toFixed(2)}%)">
          <div class="proj-idx-icon-wrap">${icon}</div>
          <div class="proj-idx-content">
            <div class="proj-idx-label">
              <span class="proj-idx-title">${escapeHtml(shortName)}</span>
            </div>
            <div class="proj-idx-figures">
              <span class="proj-idx-val"><span class="rolling-price-val">${valFormatted}</span></span>
              <span class="proj-idx-delta ${isUp ? 'up' : 'down'}">${sign}${pct.toFixed(2)}%</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

function calculateClientIndices(companiesList) {
  if (!companiesList || !companiesList.length) return [];
  const enabled = companiesList.filter((c) => c.isEnabled !== false);
  if (enabled.length === 0) return [];

  const broadBase = 25000;
  const avgRatio = enabled.reduce((acc, c) => acc + (c.currentPrice / (c.base_price || c.dayOpenPrice || 100)), 0) / enabled.length;
  const broadVal = +(broadBase * avgRatio).toFixed(2);
  const broadChg = +(broadVal - broadBase).toFixed(2);
  const broadPct = +(((broadVal - broadBase) / broadBase) * 100).toFixed(2);

  function calcSub(id, name, sectorName, base, tickers) {
    const subs = enabled.filter((c) => tickers.includes(c.ticker));
    if (subs.length === 0) return null;
    const r = subs.reduce((acc, c) => acc + (c.currentPrice / (c.base_price || c.dayOpenPrice || 100)), 0) / subs.length;
    const v = +(base * r).toFixed(2);
    const chg = +(v - base).toFixed(2);
    const chgPct = +(((v - base) / base) * 100).toFixed(2);
    return {
      id,
      name,
      sector: sectorName,
      baseValue: base,
      currentValue: v,
      value: v,
      change: chg,
      changePoints: chg,
      changePct: chgPct,
      constituents: subs.map((s) => s.ticker),
      tickers: subs.map((s) => s.ticker),
      constituentsCount: subs.length,
      weighting: 'Equal-Weighted'
    };
  }

  return [
    {
      id: 'NIFTY_TF20',
      name: `TTF Market Benchmark (${enabled.length} ${enabled.length === 1 ? 'Stock' : 'Stocks'})`,
      sector: 'MARKET BENCHMARK',
      baseValue: broadBase,
      currentValue: broadVal,
      value: broadVal,
      change: broadChg,
      changePoints: broadChg,
      changePct: broadPct,
      constituents: enabled.map((s) => s.ticker),
      tickers: enabled.map((s) => s.ticker),
      constituentsCount: enabled.length,
      weighting: 'Equal-Weighted'
    },
    calcSub('BANK_TF', 'TTF Banking & Finance', 'BANKING & FINANCE', 50000, ['HDFCBANK', 'ICICIBANK', 'SBIN', 'BAJFINANCE', 'CROWNBNK', 'BAJAJFIN']),
    calcSub('TECH_GROWTH_TF', 'TTF Tech & Growth Equities', 'TECH & GROWTH', 35000, ['TCS', 'INFY', 'NEXUSTECH', 'CYBERINF', 'AIRTEL', 'TITAN', 'RELIANCE'])
  ].filter(Boolean);
}

function updateHostTournamentFlow(state) {
  const gs = state.gameState;
  if (!gs) return;

  const day = gs.currentDay || 1;
  const total = gs.totalDays || 3;
  const isConcluded = gs.isConcluded || (day >= total && gs.elapsedSeconds >= gs.dayDurationSeconds);
  const isWinnerActive = (gs.presentationState && gs.presentationState.active) || (gs.projectorState && gs.projectorState.isWinnerActive);
  const isScheduled = gs.status === 'SCHEDULED';
  const isPre = day === 1 && (isScheduled || gs.status === 'PRE_EVENT_COUNTDOWN' || (gs.elapsedSeconds === 0 && gs.status !== 'LIVE'));
  const isStandby = (gs.status === 'STANDBY' || (gs.elapsedSeconds === 0 && gs.status !== 'LIVE' && !isPre)) && !isScheduled;
  const isSetupIncomplete = !gs.configLocked || gs.status === 'SETUP' || gs.status === 'RESET' || gs.isReset;
  const remSec = Math.max(0, (gs.dayDurationSeconds || 1800) - gs.elapsedSeconds);

  // Update dynamic step pills
  const dynamicStepsContainer = document.getElementById('hostDynamicFlowSteps');
  if (dynamicStepsContainer) {
    let html = '';
    html += `<span class="flow-step-pill ${isPre ? 'active' : 'completed'}">Pre-Event</span>`;
    html += `<span style="color: var(--text-muted); font-size: 11px;">➔</span>`;
    for (let i = 1; i <= total; i++) {
      let cls = 'flow-step-pill';
      if (i < day) cls += ' completed';
      else if (i === day) {
        if (gs.status === 'DAY_COMPLETED' || isConcluded) cls += ' completed';
        else cls += ' active';
      }
      html += `<span class="${cls}">Day ${i}</span>`;
      html += `<span style="color: var(--text-muted); font-size: 11px;">➔</span>`;
    }
    html += `<span class="flow-step-pill ${isWinnerActive || isConcluded ? 'active' : ''}">🏆 Winner Reveal</span>`;
    dynamicStepsContainer.innerHTML = html;
  }

  // Update legacy step pills if present
  const pPre = document.getElementById('flowStepPre');
  const pD1 = document.getElementById('flowStepDay1');
  const pD2 = document.getElementById('flowStepDay2');
  const pD3 = document.getElementById('flowStepDay3');
  const pRev = document.getElementById('flowStepReveal');

  if (pPre) pPre.className = `flow-step-pill ${isPre ? 'active' : 'completed'}`;
  if (pD1) {
    if (day === 1 && !isConcluded && !isPre) pD1.className = 'flow-step-pill active';
    else if (day > 1 || isConcluded) pD1.className = 'flow-step-pill completed';
    else pD1.className = 'flow-step-pill';
  }
  if (pD2) {
    if (day === 2 && !isConcluded) pD2.className = 'flow-step-pill active';
    else if (day > 2 || isConcluded) pD2.className = 'flow-step-pill completed';
    else pD2.className = 'flow-step-pill';
  }
  if (pD3) {
    if (day >= 3 && !isConcluded) pD3.className = 'flow-step-pill active';
    else if (isConcluded) pD3.className = 'flow-step-pill completed';
    else pD3.className = 'flow-step-pill';
  }
  if (pRev) {
    if (isConcluded || isWinnerActive) pRev.className = 'flow-step-pill active';
    else pRev.className = 'flow-step-pill';
  }

  // Update title & subtitle
  const titleEl = document.getElementById('flowStageTitle');
  const subEl = document.getElementById('flowStageSub');
  const btnEl = document.getElementById('btnFlowPrimaryAction');
  const btnPauseSoft = document.getElementById('btnHostPauseSoft');
  const btnPauseBlackout = document.getElementById('btnHostPauseBlackout');
  const btnSchedule = document.getElementById('btnFlowScheduleAction');
  const btnCancelSchedule = document.getElementById('btnFlowCancelSchedule');

  function disablePauseButtons(reason) {
    if (btnPauseSoft) {
      btnPauseSoft.disabled = true;
      btnPauseSoft.style.opacity = '0.45';
      btnPauseSoft.style.cursor = 'not-allowed';
      btnPauseSoft.title = reason;
    }
    if (btnPauseBlackout) {
      btnPauseBlackout.disabled = true;
      btnPauseBlackout.style.opacity = '0.45';
      btnPauseBlackout.style.cursor = 'not-allowed';
      btnPauseBlackout.title = reason;
    }
  }

  function enablePauseButtons() {
    if (btnPauseSoft) {
      btnPauseSoft.disabled = false;
      btnPauseSoft.style.opacity = '1';
      btnPauseSoft.style.cursor = 'pointer';
      btnPauseSoft.title = 'Freeze trading orders while keeping prices visible';
    }
    if (btnPauseBlackout) {
      btnPauseBlackout.disabled = false;
      btnPauseBlackout.style.opacity = '1';
      btnPauseBlackout.style.cursor = 'pointer';
      btnPauseBlackout.title = 'Blackout Blind';
    }
  }

  if (isWinnerActive) {
    const curScene = (gs.presentationState?.scene || 'INTRO').replace('SCENE_', '');
    const stageInfo = getWinnerStageAdvanceLabel(curScene);
    if (titleEl) titleEl.textContent = '👑 Winner Presentation Active';
    if (subEl) subEl.textContent = `Current: ${curScene} • Synchronized with Projector`;
    if (btnEl) {
      btnEl.textContent = stageInfo.text;
      btnEl.className = stageInfo.isComplete ? 'btn btn-outline' : 'btn btn-champagne';
      btnEl.disabled = stageInfo.isComplete;
      btnEl.style.backgroundColor = '';
      btnEl.style.borderColor = '';
    }
    if (btnSchedule) btnSchedule.classList.add('hidden');
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    disablePauseButtons('Awards ceremony is active');
  } else if (isConcluded) {
    if (titleEl) titleEl.textContent = `🏆 All ${total} Days Completed!`;
    if (subEl) subEl.textContent = 'Books finalized • Ready for Stage Winner Presentation';
    if (btnEl) {
      btnEl.textContent = '👑 Launch Winner Reveal ➔';
      btnEl.className = 'btn btn-champagne';
      btnEl.style.backgroundColor = '';
      btnEl.style.borderColor = '';
    }
    if (btnSchedule) btnSchedule.classList.add('hidden');
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    disablePauseButtons('Championship is completed');
  } else if (isSetupIncomplete) {
    if (titleEl) titleEl.textContent = '⚙️ Event Setup In Progress';
    if (subEl) subEl.textContent = 'Configure tournament settings, starting capital, and stock universe in Hub 2 to open team terminals';
    if (btnEl) {
      btnEl.textContent = '⚙️ Configure Event (Hub 2) ➔';
      btnEl.className = 'btn btn-primary';
      btnEl.style.backgroundColor = '#3f6292';
      btnEl.style.borderColor = '#3f6292';
      btnEl.disabled = false;
      btnEl.onclick = () => switchHostTab('event');
    }
    if (btnSchedule) btnSchedule.classList.add('hidden');
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    disablePauseButtons('Configuration must be locked before market operations can begin');
  } else if (isScheduled) {
    const remMs = gs.scheduledStartTime ? Math.max(0, new Date(gs.scheduledStartTime).getTime() - Date.now()) : 0;
    const schSec = Math.floor(remMs / 1000);
    if (titleEl) titleEl.textContent = `⏱️ Day ${day} Scheduled`;
    if (subEl) subEl.textContent = `Opens in ${formatMMSS(schSec)} • Terminals armed with live countdown`;
    if (btnEl) {
      btnEl.textContent = `▶ Start Day ${day} Now (Override Timer)`;
      btnEl.className = 'btn btn-primary';
      btnEl.style.backgroundColor = 'var(--price-up)';
      btnEl.style.borderColor = 'var(--price-up)';
    }
    if (btnSchedule) btnSchedule.classList.add('hidden');
    if (btnCancelSchedule) btnCancelSchedule.classList.remove('hidden');
    disablePauseButtons('Market is currently in scheduled countdown mode');
  } else if (isPre) {
    if (titleEl) titleEl.textContent = '⏱️ Pre-Event Setup & Waiting Room';
    if (subEl) subEl.textContent = 'Tournament Draft Ready • Press Start (3-2-1) or Schedule Timer';
    if (btnEl) {
      btnEl.textContent = '▶ Start Market (3-2-1)';
      btnEl.className = 'btn btn-primary';
      btnEl.style.backgroundColor = 'var(--price-up)';
      btnEl.style.borderColor = 'var(--price-up)';
    }
    if (btnSchedule) {
      btnSchedule.classList.remove('hidden');
      btnSchedule.textContent = '⏱️ Schedule Event Timer';
    }
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    disablePauseButtons('Cannot pause before market has opened');
  } else if (isStandby || gs.status === 'STANDBY') {
    if (titleEl) titleEl.textContent = `⏳ Day ${day} on Standby`;
    if (subEl) subEl.textContent = day > 1
      ? `Day ${day - 1} concluded • Standings ready • Press Start (3-2-1) or Schedule Day ${day}`
      : `Floor Ready • Press Start (3-2-1) or Schedule Day ${day}`;
    if (btnEl) {
      btnEl.textContent = `▶ Start Day ${day} (3-2-1)`;
      btnEl.className = 'btn btn-primary';
      btnEl.style.backgroundColor = 'var(--price-up)';
      btnEl.style.borderColor = 'var(--price-up)';
    }
    if (btnSchedule) {
      btnSchedule.classList.remove('hidden');
      btnSchedule.textContent = `⏱️ Schedule Day ${day} Timer`;
    }
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    disablePauseButtons('Cannot pause while session is in standby');
  } else if (gs.status === 'DAY_COMPLETED') {
    if (titleEl) titleEl.textContent = `🔔 Day ${day} Concluded`;
    const isAutoEnd = !!(gs.isAutomaticEnd || gs.concludedReason === 'TIMER_EXPIRY');
    if (subEl) {
      subEl.textContent = isAutoEnd
        ? 'The trading timer has ended. Results have been finalized, and trading cannot be resumed for this day.'
        : (day < total
          ? `Daily standings saved • Ready to advance to Day ${day + 1} or extend tournament`
          : `All planned days completed • Ready for Championship Finalization`);
    }
    if (btnEl) {
      if (day < total) {
        btnEl.textContent = `▶ Start Day ${day + 1} (3-2-1)`;
        btnEl.className = 'btn btn-primary';
        btnEl.style.backgroundColor = 'var(--price-up)';
        btnEl.style.borderColor = 'var(--price-up)';
      } else {
        btnEl.textContent = `🏆 Finalize Championship & Reveal Winner`;
        btnEl.className = 'btn btn-champagne';
        btnEl.style.backgroundColor = '';
        btnEl.style.borderColor = '';
      }
    }
    if (btnSchedule) btnSchedule.classList.add('hidden');
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    disablePauseButtons('Day has concluded');
  } else if (gs.isPaused) {
    const isEmergencyHalt = gs.pauseMode === 'EMERGENCY_HALT';
    const isBlackout = gs.pauseMode === 'BLACKOUT';
    if (isEmergencyHalt) {
      if (titleEl) titleEl.textContent = `🚨 Day ${day} — EMERGENCY HALT`;
      if (subEl) subEl.textContent = `All trading frozen at ${formatMMSS(gs.elapsedSeconds)} • Resolve situation, then Resume to continue`;
    } else {
      if (titleEl) titleEl.textContent = `⏸️ Day ${day} Paused (${isBlackout ? 'Blind Blackout' : 'Soft Freeze'})`;
      if (subEl) subEl.textContent = `${formatMMSS(gs.elapsedSeconds)} elapsed • Press Resume to continue trading`;
    }
    if (btnEl) {
      btnEl.textContent = isEmergencyHalt ? '▶ Resume from Emergency Halt (3-2-1)' : '▶ Resume Trading (3-2-1)';
      btnEl.className = 'btn btn-primary';
      btnEl.style.backgroundColor = 'var(--price-up)';
      btnEl.style.borderColor = 'var(--price-up)';
    }
    if (btnSchedule) btnSchedule.classList.add('hidden');
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    disablePauseButtons('Market is already paused');
  } else {
    // Active Day Live Trading
    if (titleEl) titleEl.textContent = `🟢 Day ${day} of ${total} Live`;
    if (subEl) subEl.textContent = `${formatMMSS(remSec)} remaining in session • Market Active`;
    if (btnEl) {
      if (day < total) {
        btnEl.textContent = `🔔 Conclude Day ${day} (${formatMMSS(remSec)} rem)`;
        btnEl.className = 'btn btn-sage';
        btnEl.style.backgroundColor = '';
        btnEl.style.borderColor = '';
      } else {
        btnEl.textContent = `🔔 Conclude Day ${day} ➔ Finalize Champion`;
        btnEl.className = 'btn btn-champagne';
        btnEl.style.backgroundColor = '';
        btnEl.style.borderColor = '';
      }
    }
    if (btnSchedule) btnSchedule.classList.add('hidden');
    if (btnCancelSchedule) btnCancelSchedule.classList.add('hidden');
    enablePauseButtons();
  }

  // Gate Winner Presentation Launch Buttons (DEF-009 UI Fix)
  const canLaunchPresentation = gs.status === 'CHAMPIONSHIP_CONCLUDED' || gs.isConcluded || (gs.status === 'DAY_COMPLETED' && gs.currentDay >= gs.totalDays);
  ['btnLaunchPresentationAnalysis', 'btnLaunchPresentationProjector'].forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.disabled = !canLaunchPresentation;
      if (!canLaunchPresentation) {
        btn.title = '🔒 Available after Final Day Conclusion & Championship Audit';
        btn.style.opacity = '0.45';
        btn.style.cursor = 'not-allowed';
      } else {
        btn.title = 'Launch Stage Winner Presentation';
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
      }
    }
  });

  // Authoritative Single Cockpit Bar & Progressive Disclosure Engine
  syncHostProgressiveDisclosure(gs);

  // Update Next Step Hero Card in Hub 1 Overview
  const nextIcon = document.getElementById('nextStepIcon');
  const nextTitle = document.getElementById('nextStepTitle');
  const nextDesc = document.getElementById('nextStepDesc');
  const nextBadgePhase = document.getElementById('nextStepBadgePhase');
  const nextBtn = document.getElementById('btnNextStepAction');
  const nextHint = document.getElementById('nextStepSecondaryHint');

  // Update Readiness Checklist Tiles
  const chkTeams = document.getElementById('chkTextTeams');
  const chkUniv = document.getElementById('chkTextUniverse');
  const chkSched = document.getElementById('chkTextSchedule');
  const chkNews = document.getElementById('chkTextNews');
  const chkLock = document.getElementById('chkTextLock');
  const chkLockIcon = document.getElementById('chkIconLock');

  if (chkTeams) {
    const teamCount = (state.allTeamsList && state.allTeamsList.length) || (state.teams && Object.keys(state.teams).length) || 16;
    chkTeams.textContent = `${teamCount} Teams Configured & Ready`;
  }
  if (chkUniv) {
    const totalUniv = (state.allCompaniesUniverse && state.allCompaniesUniverse.length) || (state.companies && state.companies.length) || 20;
    const activeUniv = (state.allCompaniesUniverse || state.companies || []).filter((c) => c.isEnabled !== false).length;
    chkUniv.textContent = `${activeUniv} / ${totalUniv} Companies Active`;
  }
  if (chkSched) {
    chkSched.textContent = `Day ${day}/${total} • ${formatMMSS(gs.dayDurationSeconds || 1800)} Duration`;
  }
  if (chkNews) {
    const newsCount = (state.newsEvents && state.newsEvents.length) || 12;
    chkNews.textContent = `${newsCount} Stories Scheduled & Ready`;
  }
  if (chkLock && chkLockIcon) {
    if (gs.configLocked) {
      chkLock.textContent = 'Configuration Locked (Frozen)';
      chkLockIcon.textContent = '🔒';
    } else {
      chkLock.textContent = 'Draft Setup Mode (Unlocked)';
      chkLockIcon.textContent = '🔓';
    }
  }

  // Update Next Step card content based on authoritative state:
  if (isWinnerActive) {
    const curScene = (gs.presentationState?.scene || 'INTRO').replace('SCENE_', '');
    const stageInfo = getWinnerStageAdvanceLabel(curScene);
    if (nextIcon) nextIcon.textContent = '👑';
    if (nextBadgePhase) nextBadgePhase.textContent = 'CEREMONY MODE';
    if (nextTitle) nextTitle.textContent = 'Winner Presentation Active on Stage';
    if (nextDesc) nextDesc.textContent = `Currently projecting ${curScene}. Click below to advance ceremony stage on auditorium projector.`;
    if (nextBtn) {
      nextBtn.textContent = stageInfo.text;
      nextBtn.className = stageInfo.isComplete ? 'btn btn-outline' : 'btn btn-champagne';
      nextBtn.disabled = stageInfo.isComplete;
    }
    if (nextHint) nextHint.textContent = stageInfo.isComplete ? 'Presentation final screen stable' : `Next stage: ${stageInfo.nextScene}`;
  } else if (isConcluded) {
    if (nextIcon) nextIcon.textContent = '🏆';
    if (nextBadgePhase) nextBadgePhase.textContent = 'TOURNAMENT COMPLETE';
    if (nextTitle) nextTitle.textContent = `All ${total} Competition Days Completed!`;
    if (nextDesc) nextDesc.textContent = 'All student trades and closing prices have been finalized. The audited standings are ready for the ceremonial reveal.';
    if (nextBtn) {
      nextBtn.textContent = '👑 Launch Winner Presentation ➔';
      nextBtn.className = 'btn btn-champagne';
    }
    if (nextHint) nextHint.textContent = 'State: CONCLUDED';
  } else if (isScheduled) {
    const remMs = gs.scheduledStartTime ? Math.max(0, new Date(gs.scheduledStartTime).getTime() - Date.now()) : 0;
    const schSec = Math.floor(remMs / 1000);
    if (nextIcon) nextIcon.textContent = '⏱️';
    if (nextBadgePhase) nextBadgePhase.textContent = 'ARMED COUNTDOWN';
    if (nextTitle) nextTitle.textContent = `Market Scheduled to Open in ${formatMMSS(schSec)}`;
    if (nextDesc) nextDesc.textContent = `Session will automatically launch at ${formatClock12H(gs.scheduledStartTime)}. Trading desks are displaying the synchronized countdown.`;
    if (nextBtn) {
      nextBtn.textContent = `▶ Open Floor Immediately ➔`;
      nextBtn.className = 'btn btn-primary';
    }
    if (nextHint) nextHint.textContent = `Scheduled target: ${formatClock12H(gs.scheduledStartTime)}`;
  } else if (isSetupIncomplete) {
    if (nextIcon) nextIcon.textContent = '⚙️';
    if (nextBadgePhase) nextBadgePhase.textContent = 'SETUP REQUIRED';
    if (nextTitle) nextTitle.textContent = 'Configure & Lock Tournament Setup';
    if (nextDesc) nextDesc.textContent = 'Tournament parameters, starting capital, and stock universe are awaiting host configuration. Set up and lock the championship in Hub 2 to open team terminals.';
    if (nextBtn) {
      nextBtn.textContent = '⚙️ Configure Event (Hub 2) ➔';
      nextBtn.className = 'btn btn-primary';
    }
    if (nextHint) nextHint.textContent = 'Configuration is currently editable';
  } else if (gs.status === 'DAY_COMPLETED') {
    if (nextIcon) nextIcon.textContent = '🔔';
    if (nextBadgePhase) nextBadgePhase.textContent = day < total ? `DAY ${day} CONCLUDED` : 'ALL SESSIONS COMPLETED';
    if (nextTitle) nextTitle.textContent = day < total ? `Day ${day} Results Audited & Standings Saved` : `All ${total} Days Completed — Standings Finalized`;
    if (nextDesc) nextDesc.textContent = day < total
      ? `Day ${day} trading session is officially concluded. Daily student portfolios are locked. Review audited standings or launch Day ${day + 1} with synchronized countdown.`
      : 'All tournament trading sessions have concluded. All portfolios are locked for ceremonial winner announcement.';
    if (nextBtn) {
      nextBtn.textContent = day < total ? `▶ Start Day ${day + 1} (3-2-1) ➔` : '🏆 Finalize Champion & Reveal Winner ➔';
      nextBtn.className = day < total ? 'btn btn-primary' : 'btn btn-champagne';
    }
    if (nextHint) nextHint.textContent = day < total ? `Awaiting Host command to start Day ${day + 1}` : 'Championship ready for ceremonial reveal';
  } else if (gs.isPaused) {
    const pmHalt = gs.pauseMode === 'EMERGENCY_HALT';
    const pmBlackout = gs.pauseMode === 'BLACKOUT';
    if (nextIcon) nextIcon.textContent = pmHalt ? '🚨' : '⏸️';
    if (nextBadgePhase) nextBadgePhase.textContent = pmHalt ? 'EMERGENCY HALT' : pmBlackout ? 'BLACKOUT PAUSE' : 'SOFT FREEZE';
    if (nextTitle) nextTitle.textContent = pmHalt ? 'Emergency Halt Active' : `Market Paused (${pmBlackout ? 'Blind Blackout' : 'Prices Visible'})`;
    if (nextDesc) nextDesc.textContent = pmHalt
      ? 'Emergency halt is active. All screens are blinded. Resolve the situation, then Resume to restart with a 3-2-1 countdown across all desks.'
      : 'Trading orders are frozen on all student desks. When ready to resume, click below to trigger a synchronized 3-2-1 countdown across all screens.';
    if (nextBtn) {
      nextBtn.textContent = pmHalt ? '▶ Resume from Emergency Halt (3-2-1) ➔' : '▶ Resume Market (3-2-1 Countdown) ➔';
      nextBtn.className = 'btn btn-primary';
    }
    if (nextHint) nextHint.textContent = `${pmHalt ? 'Emergency halt' : 'Paused'} at ${formatMMSS(gs.elapsedSeconds)}`;
  } else if (gs.status === 'LIVE') {
    if (nextIcon) nextIcon.textContent = '🟢';
    if (nextBadgePhase) nextBadgePhase.textContent = 'LIVE FLOOR';
    if (nextTitle) nextTitle.textContent = `Day ${day} Active Trading Session`;
    if (nextDesc) nextDesc.textContent = `${formatMMSS(remSec)} remaining in session. Orders are executing dynamically. Monitor halts and news shocks on the Live Floor.`;
    if (nextBtn) {
      nextBtn.textContent = '📈 Go to Live Floor ➔';
      nextBtn.className = 'btn btn-sage';
    }
    if (nextHint) nextHint.textContent = `Clock: ${formatMMSS(gs.elapsedSeconds)} / ${formatMMSS(gs.dayDurationSeconds || 1800)}`;
  } else if (isStandby) {
    if (nextIcon) nextIcon.textContent = '▶';
    if (nextBadgePhase) nextBadgePhase.textContent = `DAY ${day} STANDBY`;
    if (nextTitle) nextTitle.textContent = `Day ${day} Floor Ready to Launch`;
    if (nextDesc) nextDesc.textContent = day > 1
      ? `Day ${day - 1} results finalized. Ready to launch Day ${day} trading session with synchronized 3-2-1 countdown.`
      : 'Configuration locked. All trading terminals are armed. Click to start market with synchronized 3-2-1 countdown.';
    if (nextBtn) {
      nextBtn.textContent = `▶ Start Day ${day} (3-2-1) ➔`;
      nextBtn.className = 'btn btn-primary';
    }
    if (nextHint) nextHint.textContent = 'Standby mode: awaiting start command';
  }
}

// ==========================================
// DISTINCT LIFECYCLE MODAL CONTROLLERS
// ==========================================
function openConcludeDayModal() {
  const gs = latestState?.gameState;
  const day = gs?.currentDay || 1;
  const el = document.getElementById('concludeDayConfirmText');
  if (el) el.textContent = `Are you sure you want to conclude Day ${day}? This will stop active trading, freeze positions, and save audited Day ${day} leaderboard records.`;
  const m = document.getElementById('modalConcludeDay');
  if (m) m.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}
function closeConcludeDayModal() {
  const m = document.getElementById('modalConcludeDay');
  if (m) m.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}
let lastConcludeDayActionTime = 0;
function executeConcludeDay() {
  closeConcludeDayModal();
  if (Date.now() - lastConcludeDayActionTime < 500) return;
  lastConcludeDayActionTime = Date.now();
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'HOST_CONCLUDE_DAY', session_token: sessionToken }));
  }
}

let isExecutingLifecycleAction = false;

function openStartNextDayModal() {
  const gs = latestState?.gameState;
  const currentDay = gs?.currentDay || 1;
  const totalDays = gs?.totalDays || 3;
  if (currentDay >= totalDays) {
    showOrderToast('All scheduled trading sessions have ended! Review final standings and launch winner presentation below.', true);
    openFinishEventModal();
    return;
  }
  const nextDay = currentDay + 1;
  const titleEl = document.getElementById('modalStartNextDayTitle');
  if (titleEl) titleEl.textContent = `Start Day ${nextDay} of ${totalDays}`;
  const subEl = document.getElementById('modalStartNextDaySub');
  if (subEl) subEl.textContent = `Advance competition round to Day ${nextDay}`;
  const el = document.getElementById('startNextDayConfirmText');
  if (el) el.textContent = `Ready to begin Day ${nextDay}? Cash and holdings from Day ${currentDay} carry over seamlessly, and Day ${nextDay} news events will be loaded.`;
  const m = document.getElementById('modalStartNextDay');
  if (m) m.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}
function closeStartNextDayModal() {
  const m = document.getElementById('modalStartNextDay');
  if (m) m.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}

function executeStartNextDayNow() {
  if (isExecutingLifecycleAction) return;
  const gs = latestState?.gameState;
  if (gs && gs.currentDay >= (gs.totalDays || 3)) {
    closeStartNextDayModal();
    openFinishEventModal();
    return;
  }
  const btn = document.getElementById('btnExecuteStartNextDayNow');
  if (btn && btn.disabled) return;
  if (btn) applyActionContractLock(btn, 'Launching Day...');
  isExecutingLifecycleAction = true;
  closeStartNextDayModal();
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'HOST_START_NEXT_DAY', session_token: sessionToken }));
    setTimeout(() => {
      if (ws && sessionToken) {
        ws.send(JSON.stringify({ action: 'HOST_RESUME_COUNTDOWN', session_token: sessionToken }));
      }
      isExecutingLifecycleAction = false;
    }, 350);
  } else {
    isExecutingLifecycleAction = false;
  }
}
window.executeStartNextDayNow = executeStartNextDayNow;

function executeStartNextDay() {
  if (isExecutingLifecycleAction) return;
  const gs = latestState?.gameState;
  if (gs && gs.currentDay >= (gs.totalDays || 3)) {
    closeStartNextDayModal();
    openFinishEventModal();
    return;
  }
  const btn = document.getElementById('btnExecuteStartNextDay');
  if (btn && btn.disabled) return;
  if (btn) applyActionContractLock(btn, 'Advancing Day...');
  isExecutingLifecycleAction = true;
  closeStartNextDayModal();
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'HOST_START_NEXT_DAY', session_token: sessionToken }));
  }
  setTimeout(() => { isExecutingLifecycleAction = false; }, 800);
}

function executeStartNextDayAndSchedule() {
  if (isExecutingLifecycleAction) return;
  const gs = latestState?.gameState;
  if (gs && gs.currentDay >= (gs.totalDays || 3)) {
    closeStartNextDayModal();
    openFinishEventModal();
    return;
  }
  isExecutingLifecycleAction = true;
  closeStartNextDayModal();
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'HOST_START_NEXT_DAY', session_token: sessionToken }));
  }
  setTimeout(() => {
    openScheduleEventModal();
    isExecutingLifecycleAction = false;
  }, 400);
}

function openAddDayModal() {
  const gs = latestState?.gameState;
  const total = gs?.totalDays || 3;
  const newTotal = total + 1;
  const el = document.getElementById('addDayConfirmText');
  if (el) el.textContent = `Extend tournament from ${total} days to ${newTotal} days? All previous day snapshots, portfolios, and historical records are strictly preserved, and new balanced news stories will be scheduled for Day ${newTotal}.`;
  const m = document.getElementById('modalAddDay');
  if (m) m.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}
function closeAddDayModal() {
  const m = document.getElementById('modalAddDay');
  if (m) m.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}
function executeAddDay() {
  if (isExecutingLifecycleAction) return;
  const btn = document.getElementById('btnConfirmAddDay');
  if (btn && btn.disabled) return;
  if (btn) applyActionContractLock(btn, 'Adding Day...');
  isExecutingLifecycleAction = true;
  closeAddDayModal();
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'HOST_ADD_DAY', session_token: sessionToken }));
  }
  setTimeout(() => { isExecutingLifecycleAction = false; }, 800);
}

function openFinishEventModal() {
  const m = document.getElementById('modalFinishEvent');
  if (m) m.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}
function closeFinishEventModal() {
  const m = document.getElementById('modalFinishEvent');
  if (m) m.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}
function executeFinishEvent() {
  if (isExecutingLifecycleAction) return;
  isExecutingLifecycleAction = true;
  closeFinishEventModal();
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'HOST_FINISH_EVENT', session_token: sessionToken }));
  }
  setTimeout(() => { isExecutingLifecycleAction = false; }, 800);
}

function openEmergencyStopModal() {
  const gs = latestState && latestState.gameState;
  // Already in emergency halt — no need to re-trigger
  if (gs && gs.isPaused && gs.pauseMode === 'EMERGENCY_HALT') {
    showOrderToast('🛑 Emergency halt already active. Use "Resume" to restart or "Conclude Day" to end the session.', false);
    return;
  }
  const m = document.getElementById('modalEmergencyStop');
  if (m) m.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}
function closeEmergencyStopModal() {
  const m = document.getElementById('modalEmergencyStop');
  if (m) m.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}
function closeLifecycleModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}
function executeEmergencyStop() {
  const btn = document.getElementById('btnConfirmEmergencyStop');
  if (btn && btn.disabled) return;
  if (btn) applyActionContractLock(btn, 'Halting...');
  closeEmergencyStopModal();
  if (ws && sessionToken) {
    ws.send(JSON.stringify({ action: 'HOST_EMERGENCY_STOP', session_token: sessionToken }));
  }
}

function openCircuitHaltTestModal() {
  const m = document.getElementById('modalCircuitTest');
  const sel = document.getElementById('circuitTestStockSelect');
  if (sel && latestState && latestState.companies) {
    const active = latestState.companies.filter((c) => c.isEnabled !== false);
    sel.innerHTML = active.map((c) => {
      const cur = Number(c.currentPrice || 0);
      const haltNote = c.isHalted ? ` [HALTED: ${c.haltDirection || 'CIRCUIT'}]` : '';
      return `<option value="${c.ticker}">${c.ticker} — ${c.name || c.ticker} (₹${cur.toFixed(2)})${haltNote}</option>`;
    }).join('');
  }
  if (m) m.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}

function closeCircuitTestModal() {
  const m = document.getElementById('modalCircuitTest');
  if (m) m.classList.add('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_close');
}

function triggerCircuitTest(direction) {
  const sel = document.getElementById('circuitTestStockSelect');
  if (!sel || !sel.value) {
    showOrderToast('Please select a stock first.', false);
    return;
  }
  const ticker = sel.value;
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    showOrderToast('WebSocket connection is offline.', false);
    return;
  }

  if (direction === 'RELEASE') {
    ws.send(JSON.stringify({
      action: 'HOST_UNHALT_STOCK',
      ticker,
      session_token: sessionToken
    }));
    showOrderToast(`🔓 Released circuit halt for ${ticker}. Normal trading resumed.`, true);
  } else {
    ws.send(JSON.stringify({
      action: 'HOST_TRIGGER_CIRCUIT_BREAKER',
      ticker,
      direction,
      session_token: sessionToken
    }));
    showOrderToast(`⚡ Circuit Breaker triggered on ${ticker} (${direction} Limit).`, true);
  }
  closeCircuitTestModal();
}

// Inline confirm action — no blocking browser dialogs
let pendingFlowAction = null;
let pendingFlowActionTimeout = null;

function handleFlowPrimaryAction() {
  if (!latestState || !latestState.gameState) return;
  const gs = latestState.gameState;
  const day = gs.currentDay || 1;
  const total = gs.totalDays || 3;
  const isConcluded = gs.isConcluded || (day >= total && gs.elapsedSeconds >= gs.dayDurationSeconds);
  const isWinnerActive = (gs.presentationState && gs.presentationState.active) || (gs.projectorState && gs.projectorState.isWinnerActive);

  if (isWinnerActive) {
    presNextScene();
    return;
  }

  if (isConcluded) {
    hostStartWinnerPresentation();
    return;
  }

  const isSetupIncomplete = !gs.configLocked || gs.status === 'SETUP' || gs.status === 'RESET' || gs.isReset;
  if (isSetupIncomplete) {
    switchHostTab('event');
    showOrderToast('Please configure event parameters and lock setup before starting trading.', false);
    return;
  }

  if (gs.status === 'SCHEDULED' || gs.status === 'PRE_EVENT_COUNTDOWN' || gs.status === 'STANDBY' || (gs.elapsedSeconds === 0 && gs.status !== 'LIVE')) {
    hostResumeMarket();
    return;
  }

  if (gs.status === 'DAY_COMPLETED') {
    if (day < total) {
      openStartNextDayModal();
    } else {
      hostStartWinnerPresentation();
    }
    return;
  }

  if (gs.isPaused) {
    hostResumeMarket();
    return;
  }

  // Active trading
  if (day < total) {
    openConcludeDayModal();
  } else {
    openFinishEventModal();
  }
}

// Conclude the current day: finalize snapshot + advance to next day
function hostConcludeAndAdvanceDay() {
  if (!ws || !sessionToken) return;
  // Step 1: Finalize current day's official results snapshot
  ws.send(JSON.stringify({ action: 'HOST_FINALIZE_DAY', session_token: sessionToken }));
  // Step 2: Advance to next day after a short delay to let finalization broadcast first
  setTimeout(() => {
    ws.send(JSON.stringify({ action: 'HOST_NEXT_DAY', session_token: sessionToken }));
    showOrderToast(`✓ Day finalized and advanced. Day ${(latestState?.gameState?.currentDay || 1) + 1} standby mode active.`, true);
  }, 600);
}

// Toast-based inline confirmation (no browser dialogs)
let _inlineConfirmTimeout = null;
function showInlineConfirmToast(message, onConfirm, confirmLabel = 'Confirm', cancelLabel = 'Cancel') {
  if (_inlineConfirmTimeout) clearTimeout(_inlineConfirmTimeout);
  const toast = document.getElementById('orderToast');
  if (!toast) { onConfirm(); return; }

  if (orderToastTimeout) clearTimeout(orderToastTimeout);

  toast.innerHTML = `
    <span style="flex: 1; word-break: break-word;">${escapeHtml(message)}</span>
    <button onclick="_resolveInlineConfirm(true)" style="background: var(--price-up); border: none; color: white; cursor: pointer; padding: 4px 12px; border-radius: 4px; font-weight: 800; font-size: 12px; margin-left: 8px; flex-shrink: 0;">${confirmLabel}</button>
    <button onclick="_resolveInlineConfirm(false)" style="background: none; border: 1px solid rgba(255,255,255,0.4); color: inherit; cursor: pointer; padding: 4px 10px; border-radius: 4px; font-size: 12px; margin-left: 6px; flex-shrink: 0;">${cancelLabel}</button>
  `;
  toast.className = 'toast-notice toast-error'; // amber-ish
  toast.style.background = '#92400E';
  toast.style.color = '#FEF3C7';
  toast.classList.remove('hidden');

  window._pendingInlineConfirmCallback = onConfirm;
  _inlineConfirmTimeout = setTimeout(() => { _resolveInlineConfirm(false); }, 12000);
}

function _resolveInlineConfirm(confirmed) {
  if (_inlineConfirmTimeout) clearTimeout(_inlineConfirmTimeout);
  const toast = document.getElementById('orderToast');
  if (toast) toast.classList.add('hidden');
  toast.style.background = '';
  toast.style.color = '';
  if (confirmed && typeof window._pendingInlineConfirmCallback === 'function') {
    window._pendingInlineConfirmCallback();
  }
  window._pendingInlineConfirmCallback = null;
}

// ==========================================
// 8. HOST MATRIX CONTROLLER RENDERER & ACTIONS
// ==========================================
const HOST_PRIMARY_HUBS = ['home', 'event', 'market', 'stage'];
const HOST_TAB_ALIASES = {
  'home': 'home',
  'overview': 'home',
  'event': 'event',
  'setup': 'event',
  'universe': 'event',
  'companies': 'event',
  'launcher': 'event',
  'market': 'market',
  'floor': 'market',
  'stocks': 'market',
  'news': 'market',
  'leaderboard': 'market',
  'trades': 'market',
  'stage': 'stage',
  'results': 'stage',
  'reports': 'stage',
  'projector': 'stage',
  'sound': 'stage',
  'commentary': 'stage',
  'analysis': 'stage',
  'day': 'stage',
  'exports': 'stage'
};

// ==========================================
// SUB-NAVIGATION CONTROLLERS (FLOW-003)
// ==========================================
let activeHostMarketSubTab = 'all';
function switchHostMarketSubTab(subTab) {
  activeHostMarketSubTab = subTab || 'all';
  const pills = ['all', 'stocks', 'news', 'leaderboard', 'analysis', 'trades'];
  pills.forEach((p) => {
    const btn = document.getElementById(`hostMarketSubNav_${p}`);
    if (btn) {
      if (p === activeHostMarketSubTab) {
        btn.className = 'btn btn-primary';
        btn.style.fontWeight = '800';
      } else {
        btn.className = 'btn btn-outline';
        btn.style.fontWeight = '600';
      }
    }
  });

  const contentPanels = {
    'stocks': document.getElementById('hostTabContentStocks'),
    'news': document.getElementById('hostTabContentNews'),
    'leaderboard': document.getElementById('hostTabContentLeaderboard'),
    'analysis': document.getElementById('hostTabContentAnalysis'),
    'trades': document.getElementById('hostTabContentTrades')
  };

  if (activeHostMarketSubTab === 'all') {
    // Show composite floor: stocks, news, leaderboard, trades
    ['stocks', 'news', 'leaderboard', 'trades'].forEach((key) => {
      if (contentPanels[key]) contentPanels[key].classList.remove('hidden');
    });
    if (contentPanels['analysis']) contentPanels['analysis'].classList.add('hidden');
  } else {
    Object.keys(contentPanels).forEach((key) => {
      if (!contentPanels[key]) return;
      if (key === activeHostMarketSubTab) {
        contentPanels[key].classList.remove('hidden');
      } else {
        contentPanels[key].classList.add('hidden');
      }
    });
  }

  if (latestState && typeof renderHostView === 'function') {
    renderHostView(latestState);
  }
  if (latestState && (activeHostMarketSubTab === 'all' || activeHostMarketSubTab === 'news')) {
    renderHostNews(latestState);
    updateHostNewsLiveTimers(latestState);
  }
}

let activeHostStageSubTab = 'projector';
function switchHostStageSubTab(subTab) {
  activeHostStageSubTab = subTab || 'projector';
  const pills = ['projector', 'day', 'sound', 'commentary', 'launcher', 'exports'];
  pills.forEach((p) => {
    const btn = document.getElementById(`hostStageSubNav_${p}`);
    if (btn) {
      if (p === activeHostStageSubTab) {
        btn.className = 'btn btn-primary';
        btn.style.fontWeight = '800';
      } else {
        btn.className = 'btn btn-outline';
        btn.style.fontWeight = '600';
      }
    }
  });

  const contentPanels = {
    'projector': document.getElementById('hostTabContentProjector'),
    'day': document.getElementById('hostTabContentDay'),
    'sound': document.getElementById('hostTabContentSound'),
    'commentary': document.getElementById('hostTabContentCommentary'),
    'launcher': document.getElementById('hostTabContentLauncher'),
    'exports': document.getElementById('hostTabContentExports')
  };

  Object.keys(contentPanels).forEach((key) => {
    if (!contentPanels[key]) return;
    if (key === activeHostStageSubTab) {
      contentPanels[key].classList.remove('hidden');
    } else {
      contentPanels[key].classList.add('hidden');
    }
  });

  if (activeHostStageSubTab === 'exports' && currentRole === 'HOST') {
    hostRefreshCheckpoints();
  }
}

window.switchHostMarketSubTab = switchHostMarketSubTab;
window.switchHostStageSubTab = switchHostStageSubTab;

function switchHostTab(tabName) {
  const targetHub = HOST_TAB_ALIASES[tabName] || tabName;

  // Progressive Disclosure Guard: When event configuration is in draft/setup mode,
  // do not allow navigation to Live Market or Stage & Results until event is confirmed & locked.
  const gs = (latestState && latestState.gameState) || {};
  const isLocked = !!gs.configLocked && gs.status !== 'SETUP' && gs.status !== 'RESET' && !gs.isReset;
  if (!isLocked && (targetHub === 'market' || targetHub === 'stage')) {
    playInstitutionalSound('order_rejected');
    showOrderToast('⚠️ Please configure and lock the tournament event first before accessing Live Market or Stage.', false);
    return;
  }

  activeHostTab = tabName;
  playInstitutionalSound('tab_switch');

  // Confidentiality safeguard: always re-hide private news impacts when leaving market view
  if (targetHub !== 'market') {
    hidePrivateNewsDetailsNow();
  }

  HOST_PRIMARY_HUBS.forEach((hub) => {
    const btn = document.getElementById(`hostTabBtn${hub.charAt(0).toUpperCase() + hub.slice(1)}`);
    const content = document.getElementById(`hostTabContent${hub.charAt(0).toUpperCase() + hub.slice(1)}`);
    if (btn) btn.className = hub === targetHub ? 'btn btn-sage' : 'btn btn-outline';
    if (content) {
      if (hub === targetHub) content.classList.remove('hidden');
      else content.classList.add('hidden');
    }
  });

  // Backward compatibility alias button styles & panels:
  const legacyMap = {
    'home': ['overview'],
    'event': ['setup', 'universe', 'launcher'],
    'market': ['floor', 'stocks', 'news', 'leaderboard', 'trades'],
    'stage': ['reports', 'projector', 'sound', 'commentary', 'day', 'analysis', 'exports']
  };

  Object.keys(legacyMap).forEach((hub) => {
    legacyMap[hub].forEach((sub) => {
      const subBtn = document.getElementById(`hostTabBtn${sub.charAt(0).toUpperCase() + sub.slice(1)}`);
      const subContent = document.getElementById(`hostTabContent${sub.charAt(0).toUpperCase() + sub.slice(1)}`);
      if (subBtn) {
        subBtn.className = (sub === tabName || hub === targetHub) ? 'btn btn-sage' : 'btn btn-outline';
      }
      if (subContent) {
        if (hub === targetHub) {
          subContent.classList.remove('hidden');
        } else {
          subContent.classList.add('hidden');
        }
      }
    });
  });

  // If a specific setup section was requested
  if (targetHub === 'event') {
    if (tabName === 'universe' || tabName === 'companies') switchSetupSection('universe');
    else if (tabName === 'launcher') switchSetupSection('teams');
  }

  if (targetHub === 'market') {
    switchHostMarketSubTab(activeHostMarketSubTab || 'all');
  } else if (targetHub === 'stage') {
    switchHostStageSubTab(activeHostStageSubTab || 'projector');
  }

  if (targetHub === 'stage' && currentRole === 'HOST') {
    hostRefreshCheckpoints();
  }

  if (latestState) {
    renderHostView(latestState);
  }
}

// ==========================================
// GUIDED EVENT SETUP CONTROLLER (#eventSetupView)
// ==========================================

const DEFAULT_CATALOGUE_COMPANIES = [
  { ticker: 'RELIANCE', name: 'Reliance Industries', sector: 'Energy & Conglomerate', base_price: 2950, beta: 1.05, exchange: 'NSE' },
  { ticker: 'TATAMOTORS', name: 'Tata Motors Passenger & Commercial', sector: 'Automobile', base_price: 980, beta: 1.40, exchange: 'NSE' },
  { ticker: 'MARUTI', name: 'Maruti Suzuki India', sector: 'Automobile', base_price: 12400, beta: 0.85, exchange: 'NSE' },
  { ticker: 'M&M', name: 'Mahindra & Mahindra', sector: 'Automobile', base_price: 2850, beta: 1.15, exchange: 'NSE' },
  { ticker: 'TCS', name: 'Tata Consultancy Services', sector: 'Information Technology', base_price: 4150, beta: 0.75, exchange: 'NSE' },
  { ticker: 'INFY', name: 'Infosys', sector: 'Information Technology', base_price: 1880, beta: 1.10, exchange: 'NSE' },
  { ticker: 'HDFCBANK', name: 'HDFC Bank', sector: 'Banking', base_price: 1680, beta: 0.95, exchange: 'NSE' },
  { ticker: 'ICICIBANK', name: 'ICICI Bank', sector: 'Banking', base_price: 1240, beta: 1.05, exchange: 'NSE' },
  { ticker: 'SBIN', name: 'State Bank of India', sector: 'Banking', base_price: 820, beta: 1.30, exchange: 'NSE' },
  { ticker: 'BAJFINANCE', name: 'Bajaj Finance', sector: 'Banking', base_price: 7200, beta: 1.25, exchange: 'NSE' },
  { ticker: 'LT', name: 'Larsen & Toubro', sector: 'Conglomerate', base_price: 3600, beta: 1.10, exchange: 'NSE' },
  { ticker: 'AIRTEL', name: 'Bharti Airtel', sector: 'Conglomerate', base_price: 1550, beta: 0.80, exchange: 'NSE' },
  { ticker: 'ITC', name: 'ITC Limited', sector: 'Consumer', base_price: 490, beta: 0.65, exchange: 'NSE' },
  { ticker: 'HINDUNILVR', name: 'Hindustan Unilever', sector: 'Consumer', base_price: 2750, beta: 0.60, exchange: 'NSE' },
  { ticker: 'SUNPHARMA', name: 'Sun Pharmaceutical Industries', sector: 'Pharma', base_price: 1720, beta: 0.70, exchange: 'NSE' },
  { ticker: 'NTPC', name: 'NTPC Limited', sector: 'Energy', base_price: 410, beta: 0.90, exchange: 'NSE' },
  { ticker: 'POWERGRID', name: 'Power Grid Corporation', sector: 'Energy', base_price: 340, beta: 0.70, exchange: 'NSE' },
  { ticker: 'TATASTEEL', name: 'Tata Steel', sector: 'Metals', base_price: 165, beta: 1.35, exchange: 'NSE' },
  { ticker: 'JSWSTEEL', name: 'JSW Steel', sector: 'Metals', base_price: 980, beta: 1.25, exchange: 'NSE' },
  { ticker: 'TITAN', name: 'Titan Company', sector: 'Consumer', base_price: 3450, beta: 1.05, exchange: 'NSE' }
];

let setupSelectedTickers = new Set(DEFAULT_CATALOGUE_COMPANIES.map((c) => c.ticker));
let setupCatalogueSearchTerm = '';
let setupCatalogueSectorFilter = 'ALL';
let setupInitialized = false;
let activeSetupSection = 'details';
let setupCurrentTeamsList = [];

function updateLoginEventStatusBanner(state) {
  const banner = document.getElementById('loginEventStatusBanner');
  if (!banner) return;
  const iconEl = document.getElementById('loginEventStatusIcon');
  const titleEl = document.getElementById('loginEventStatusTitle');
  const descEl = document.getElementById('loginEventStatusDesc');

  // Update server connection badge
  const connDot = document.getElementById('loginServerConnectionDot');
  const connText = document.getElementById('loginServerConnectionText');
  if (connDot && connText) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      connDot.style.background = '#10B981';
      connText.textContent = 'Arena Engine Connected';
    } else if (ws && ws.readyState === WebSocket.CONNECTING) {
      connDot.style.background = '#F59E0B';
      connText.textContent = 'Connecting to Engine...';
    } else {
      connDot.style.background = '#EF4444';
      connText.textContent = 'Server Offline • Reconnecting...';
    }
  }

  const gs = (state && state.gameState) ? state.gameState : (state && state.configLocked !== undefined ? state : {});
  const isLocked = !!gs.configLocked;
  const status = gs.status || 'SETUP';
  const currentDay = gs.currentDay || 1;
  const totalDays = gs.totalDays || 3;
  const isAllDaysCompleted = (currentDay >= totalDays) && (status === 'DAY_COMPLETED' || status === 'FINAL_ANALYSIS' || status === 'WINNER_ANNOUNCEMENT' || gs.isConcluded || status === 'COMPLETED');

  // Hierarchy of authoritative competition states:
  if (gs.isReset || status === 'RESET') {
    if (iconEl) iconEl.textContent = '⏳';
    if (titleEl) {
      titleEl.textContent = 'WAITING FOR HOST TO CONFIGURE EVENT';
      titleEl.style.color = '#B45309';
    }
    if (descEl) {
      descEl.textContent = gs.resetMessage || 'The championship has been reset. Host must initialize event parameters before student desks can connect.';
    }
    banner.style.borderColor = '#FDE68A';
    banner.style.background = '#FFFBEB';
  } else if (!isLocked || status === 'SETUP') {
    if (iconEl) iconEl.textContent = '⏳';
    if (titleEl) {
      titleEl.textContent = 'WAITING FOR HOST TO CONFIGURE EVENT';
      titleEl.style.color = '#B45309';
    }
    if (descEl) {
      descEl.textContent = 'The host is configuring tournament parameters and team rosters in Hub 2. Desk logins will unlock once configuration is locked.';
    }
    banner.style.borderColor = '#FDE68A';
    banner.style.background = '#FFFBEB';
  } else if (status === 'COMPLETED' || (gs.isConcluded && gs.winnerData)) {
    if (iconEl) iconEl.textContent = '🏆';
    if (titleEl) {
      titleEl.textContent = 'COMPETITION COMPLETE • WINNERS ANNOUNCED';
      titleEl.style.color = '#B45309';
    }
    if (descEl) {
      descEl.textContent = 'All competition days have finished. Final rankings, portfolio audits, and awards are permanently recorded.';
    }
    banner.style.borderColor = '#FDE68A';
    banner.style.background = '#FFFBEB';
  } else if (isAllDaysCompleted) {
    if (iconEl) iconEl.textContent = '🏆';
    if (titleEl) {
      titleEl.textContent = 'ALL TRADING DAYS COMPLETE • FINAL RESULTS PENDING';
      titleEl.style.color = '#B45309';
    }
    if (descEl) {
      descEl.textContent = `All ${totalDays} trading days are complete. The host is preparing the final results and stage winner announcement. Please remain on this screen.`;
    }
    banner.style.borderColor = '#FDE68A';
    banner.style.background = '#FFFBEB';
  } else if (status === 'SCHEDULED') {
    const remMs = gs.scheduledStartTime ? Math.max(0, new Date(gs.scheduledStartTime).getTime() - Date.now()) : 0;
    const schSec = Math.floor(remMs / 1000);
    if (iconEl) iconEl.textContent = '⏱️';
    if (titleEl) {
      titleEl.textContent = `DAY ${currentDay} SCHEDULED • OPENS IN ${formatMMSS(schSec)}`;
      titleEl.style.color = '#1D4ED8';
    }
    if (descEl) {
      descEl.textContent = `Trading session opens automatically at ${formatClock12H(gs.scheduledStartTime)}. Desks may log in to enter waiting room.`;
    }
    banner.style.borderColor = '#BFDBFE';
    banner.style.background = '#EFF6FF';
  } else if (status === 'LIVE' && !gs.isPaused) {
    if (iconEl) iconEl.textContent = '🟢';
    if (titleEl) {
      titleEl.textContent = `FLOOR LIVE • DAY ${currentDay} IN PROGRESS`;
      titleEl.style.color = 'var(--price-up)';
    }
    if (descEl) {
      descEl.textContent = 'Trading session is currently active. Configured team terminals may connect and execute orders.';
    }
    banner.style.borderColor = 'var(--price-up)';
    banner.style.background = '#F0FDF4';
  } else if (status === 'LIVE' && gs.isPaused) {
    if (iconEl) iconEl.textContent = '⏸️';
    if (titleEl) {
      titleEl.textContent = `MARKET PAUSED • DAY ${currentDay}`;
      titleEl.style.color = '#B45309';
    }
    if (descEl) {
      descEl.textContent = 'Trading orders are temporarily frozen by the host. Desks remain connected awaiting resume.';
    }
    banner.style.borderColor = '#FDE68A';
    banner.style.background = '#FFFBEB';
  } else if (status === 'DAY_COMPLETED') {
    if (iconEl) iconEl.textContent = '🔔';
    if (titleEl) {
      titleEl.textContent = `DAY ${currentDay} CONCLUDED • LOGINS ACTIVE`;
      titleEl.style.color = '#1D4ED8';
    }
    if (descEl) {
      descEl.textContent = `Day ${currentDay} trading has ended. The host will prepare Day ${currentDay + 1} shortly. Teams may log in to review daily portfolio standings.`;
    }
    banner.style.borderColor = '#BFDBFE';
    banner.style.background = '#EFF6FF';
  } else if (status === 'STANDBY' && isLocked) {
    if (iconEl) iconEl.textContent = '🔵';
    if (titleEl) {
      titleEl.textContent = currentDay > 1 ? `DAY ${currentDay} READY • AWAITING HOST LAUNCH` : 'EVENT CONFIGURED • WAITING FOR DAY 1 LAUNCH';
      titleEl.style.color = '#1D4ED8';
    }
    if (descEl) {
      descEl.textContent = currentDay > 1
        ? `Day ${currentDay - 1} completed! Cash and stock holdings have carried forward. Trading will begin when host opens floor.`
        : 'Tournament setup is locked and confirmed. Team terminals may log in. Floor opens when host starts session.';
    }
    banner.style.borderColor = '#BFDBFE';
    banner.style.background = '#EFF6FF';
  } else {
    // Safe fallback: ALWAYS Amber, NEVER false green
    if (iconEl) iconEl.textContent = '⏳';
    if (titleEl) {
      titleEl.textContent = 'EVENT ON STANDBY • AWAITING HOST';
      titleEl.style.color = '#B45309';
    }
    if (descEl) {
      descEl.textContent = 'Awaiting championship configuration from host. Team logins will unlock once configuration is locked.';
    }
    banner.style.borderColor = '#FDE68A';
    banner.style.background = '#FFFBEB';
  }
}

function initOrRestoreEventSetup() {
  let draft = null;
  try {
    const raw = localStorage.getItem('ttf_setup_draft');
    if (raw) draft = JSON.parse(raw);
  } catch (e) { }

  const gs = (latestState && latestState.gameState) || {};

  // Step 1: Details
  const titleEl = document.getElementById('setupEventTitle');
  const instEl = document.getElementById('setupInstitution');
  const cashEl = document.getElementById('setupStartingCash');
  const daysEl = document.getElementById('setupTotalDays');
  const durEl = document.getElementById('setupDayDuration');
  const feeEl = document.getElementById('setupTransactionFee');
  const cbEl = document.getElementById('setupCircuitBreaker');
  const riskEl = document.getElementById('setupRiskProfile');

  if (titleEl) titleEl.value = (draft && draft.title) || gs.title || 'The Trading Floor Championship';
  if (instEl) instEl.value = (draft && draft.institution) || gs.institution || 'Gujarat Technological University';
  if (cashEl) cashEl.value = String((draft && draft.startingCash) || gs.startingCash || 500000);
  if (daysEl) daysEl.value = String((draft && draft.totalDays) || gs.totalDays || 3);
  if (durEl) durEl.value = String((draft && draft.dayDurationSeconds) || gs.dayDurationSeconds || 1800);
  if (feeEl) feeEl.value = String((draft && draft.transactionFeeBps !== undefined) ? draft.transactionFeeBps : (gs.transactionFeeBps !== undefined ? gs.transactionFeeBps : 0));
  if (cbEl) cbEl.value = String((draft && draft.circuitBreakerPercent) || gs.circuitBreakerPercent || 20);
  if (riskEl) riskEl.value = (draft && draft.riskProfile) || gs.riskProfile || 'BALANCED';

  // Step 2: Dynamic Teams Roster (supports any N >= 1)
  let teamsData = (draft && Array.isArray(draft.teams) && draft.teams.length >= 1) ? draft.teams : null;
  if (!teamsData && latestState && Array.isArray(latestState.allTeamsList) && latestState.allTeamsList.length >= 1) {
    teamsData = latestState.allTeamsList.map((t, idx) => ({
      slot: idx + 1,
      id: t.id || `team_${idx + 1}`,
      name: t.name || `Team ${idx + 1}`,
      username: t.username || `team${idx + 1}`,
      password: t.password || `trade${idx + 1}00`,
      members: t.members || `Trader ${idx + 1}A, Trader ${idx + 1}B`
    }));
  }
  if (!teamsData) {
    teamsData = [];
    for (let i = 1; i <= 16; i++) {
      teamsData.push({
        slot: i,
        id: `team_${i}`,
        name: `Team ${i}`,
        username: `team${i}`,
        password: `trade${i}00`,
        members: `Trader ${i}A, Trader ${i}B`
      });
    }
  }
  renderSetupTeamsRoster(teamsData);

  // Step 3: Stock Selection Catalogue
  if (draft && Array.isArray(draft.selectedTickers) && draft.selectedTickers.length >= 4) {
    setupSelectedTickers = new Set(draft.selectedTickers);
  } else if (latestState && latestState.allCompaniesUniverse && latestState.allCompaniesUniverse.length > 0) {
    const enabled = latestState.allCompaniesUniverse.filter((c) => c.isEnabled !== false).map((c) => c.ticker);
    setupSelectedTickers = new Set(enabled.length >= 4 ? enabled : latestState.allCompaniesUniverse.map((c) => c.ticker));
  } else {
    setupSelectedTickers = new Set(DEFAULT_CATALOGUE_COMPANIES.map((c) => c.ticker));
  }
  renderStockCatalogueGrid();

  // Step 4 & 5
  updateNewsPreviewFromSelection();
  updateReviewStats();
  setupInitialized = true;
}

function saveSetupDraft() {
  const teams = getSetupTeamsArray();
  const draft = {
    title: (document.getElementById('setupEventTitle')?.value || '').trim(),
    institution: (document.getElementById('setupInstitution')?.value || '').trim(),
    startingCash: parseFloat(document.getElementById('setupStartingCash')?.value) || 500000,
    totalDays: parseInt(document.getElementById('setupTotalDays')?.value, 10) || 3,
    dayDurationSeconds: parseInt(document.getElementById('setupDayDuration')?.value, 10) || 1800,
    transactionFeeBps: parseInt(document.getElementById('setupTransactionFee')?.value, 10) || 0,
    circuitBreakerPercent: parseFloat(document.getElementById('setupCircuitBreaker')?.value) || 20,
    riskProfile: document.getElementById('setupRiskProfile')?.value || 'BALANCED',
    pausePolicy: document.querySelector('input[name="setupPausePolicy"]:checked')?.value || 'TRADING_TIME',
    selectedTickers: Array.from(setupSelectedTickers),
    teams
  };

  try {
    localStorage.setItem('ttf_setup_draft', JSON.stringify(draft));
  } catch (e) { }

  const indicator = document.getElementById('setupAutoSaveIndicator');
  if (indicator) {
    indicator.textContent = '💾 Draft Auto-Saved';
    indicator.style.opacity = '1';
    clearTimeout(indicator._fadeTimer);
    indicator._fadeTimer = setTimeout(() => {
      indicator.style.opacity = '0.7';
    }, 1500);
  }

  updateReviewStats();

  if (ws && ws.readyState === WebSocket.OPEN && sessionToken && currentRole === 'HOST' && latestState && latestState.gameState && !latestState.gameState.configLocked) {
    ws.send(JSON.stringify({
      action: 'HOST_RECALCULATE_SCHEDULE',
      session_token: sessionToken,
      dayDurationSeconds: draft.dayDurationSeconds
    }));
  }
}

function switchSetupSection(sec) {
  activeSetupSection = sec;
  const sections = ['details', 'teams', 'universe', 'schedule', 'news', 'review'];
  sections.forEach((s) => {
    const btn = document.getElementById(`setupNavBtn${s.charAt(0).toUpperCase() + s.slice(1)}`);
    const content = document.getElementById(`setupSection${s.charAt(0).toUpperCase() + s.slice(1)}`);
    if (btn) {
      if (s === sec) btn.classList.add('active');
      else btn.classList.remove('active');
    }
    if (content) {
      if (s === sec) content.classList.remove('hidden');
      else content.classList.add('hidden');
    }
  });

  const stepLabels = {
    'details': 'Step 1 of 6: Details & Rules',
    'teams': 'Step 2 of 6: Teams Roster',
    'universe': 'Step 3 of 6: Stock Universe',
    'schedule': 'Step 4 of 6: Schedule & Timing',
    'news': 'Step 5 of 6: News Timeline',
    'review': 'Step 6 of 6: Review & Lock'
  };
  const pill = document.getElementById('setupStepProgressPill');
  if (pill) pill.textContent = stepLabels[sec] || `Step: ${sec}`;

  const btnLockTop = document.getElementById('btnLockEventSetupTop');
  if (btnLockTop) {
    const isLocked = latestState && latestState.gameState && (latestState.gameState.configLocked || latestState.gameState.isEventLocked);
    if (sec === 'review' && !isLocked) {
      btnLockTop.classList.remove('hidden');
    } else {
      btnLockTop.classList.add('hidden');
    }
  }

  if (sec === 'teams') {
    if (!setupInitialized) initOrRestoreEventSetup();
  } else if (sec === 'universe') {
    renderStockCatalogueGrid();
    if (latestState) renderHostUniverseView(latestState.allCompaniesUniverse || latestState.companies || []);
  } else if (sec === 'schedule') {
    const durSec = parseInt(document.getElementById('setupDayDuration')?.value, 10) || 1800;
    const durEl = document.getElementById('setupScheduleDurationSummary');
    if (durEl) durEl.textContent = `${Math.round(durSec / 60)} Minutes per Day`;
  } else if (sec === 'news') {
    updateNewsPreviewFromSelection();
  } else if (sec === 'review') {
    updateReviewStats();
  }
}

function renderSetupTeamsRoster(teamsList) {
  setupCurrentTeamsList = Array.isArray(teamsList) && teamsList.length > 0 ? teamsList : [];
  if (setupCurrentTeamsList.length === 0) {
    for (let i = 1; i <= 16; i++) {
      setupCurrentTeamsList.push({
        slot: i,
        id: `team_${i}`,
        username: `team${i}`,
        name: `Team ${i}`,
        password: `trade${i}00`,
        members: `Trader ${i}A, Trader ${i}B`
      });
    }
  }

  const tbody = document.getElementById('setupTeamsRosterTbody');
  if (!tbody) return;

  const headerCount = document.getElementById('setupTeamsCountHeader');
  if (headerCount) headerCount.textContent = setupCurrentTeamsList.length;

  tbody.innerHTML = setupCurrentTeamsList.map((t, idx) => {
    const i = idx + 1;
    const name = escapeHtml(t.name || `Team ${i}`);
    const username = `team${i}`;
    const password = escapeHtml(t.password || `trade${i}00`);
    const members = escapeHtml(t.members || '');

    return `
      <tr style="border-bottom: 1px solid var(--subtle-border); transition: background 0.15s ease;">
        <td style="padding: 10px 12px; font-weight: 800; color: var(--champagne-accent);">
          <span class="badge badge-champagne" style="font-size: 11px;">#${i}</span>
        </td>
        <td style="padding: 6px 12px;">
          <input type="text" id="setupTeamName_${i}" class="form-input" style="padding: 6px 10px; font-size: 12px; font-weight: 700; color: var(--text-forest);" value="${name}" oninput="saveSetupDraft()" placeholder="Team ${i}" />
        </td>
        <td style="padding: 10px 12px; font-weight: 800; color: #1E40AF; font-size: 12px;">
          ${username}
        </td>
        <td style="padding: 6px 12px;">
          <input type="text" id="setupTeamPass_${i}" class="form-input" style="padding: 6px 10px; font-size: 12px; font-family: var(--font-mono); color: var(--text-charcoal); background: #FAF9F6;" value="${password}" oninput="saveSetupDraft()" placeholder="Password" />
        </td>
        <td style="padding: 6px 12px;">
          <input type="text" id="setupTeamMembers_${i}" class="form-input" style="padding: 6px 10px; font-size: 12px;" value="${members}" oninput="saveSetupDraft()" placeholder="Trader ${i}A, Trader ${i}B" />
        </td>
        <td style="padding: 6px 12px; text-align: center;">
          <button type="button" onclick="removeSetupTeamRow(${idx})" class="btn btn-outline" style="padding: 4px 8px; font-size: 11px; color: var(--error-red); border-color: rgba(198,75,75,0.3);" title="Delete Team Desk">✕</button>
        </td>
      </tr>
    `;
  }).join('');
}

function getSetupTeamsArray() {
  const currentTeams = [];
  const tbody = document.getElementById('setupTeamsRosterTbody');
  const rowCount = tbody ? tbody.children.length : setupCurrentTeamsList.length;
  const count = Math.max(1, rowCount || setupCurrentTeamsList.length);

  for (let i = 1; i <= count; i++) {
    const nameInput = document.getElementById(`setupTeamName_${i}`);
    const passInput = document.getElementById(`setupTeamPass_${i}`);
    const membersInput = document.getElementById(`setupTeamMembers_${i}`);
    if (nameInput || passInput) {
      currentTeams.push({
        slot: i,
        id: `team_${i}`,
        username: `team${i}`,
        name: (nameInput ? nameInput.value : `Team ${i}`).trim() || `Team ${i}`,
        password: (passInput ? passInput.value : `trade${i}00`).trim() || `trade${i}00`,
        members: (membersInput ? membersInput.value : '').trim()
      });
    } else if (setupCurrentTeamsList[i - 1]) {
      currentTeams.push(setupCurrentTeamsList[i - 1]);
    }
  }
  return currentTeams.length > 0 ? currentTeams : setupCurrentTeamsList;
}

function applyTeamCountPreset(targetCount) {
  const current = getSetupTeamsArray();
  const nextTeams = [];
  for (let i = 1; i <= targetCount; i++) {
    if (current[i - 1]) {
      nextTeams.push({
        ...current[i - 1],
        slot: i,
        id: `team_${i}`,
        username: `team${i}`
      });
    } else {
      nextTeams.push({
        slot: i,
        id: `team_${i}`,
        username: `team${i}`,
        name: `Team ${i}`,
        password: `trade${i}00`,
        members: `Trader ${i}A, Trader ${i}B`
      });
    }
  }
  setupCurrentTeamsList = nextTeams;
  renderSetupTeamsRoster(nextTeams);
  saveSetupDraft();
  updateReviewStats();
  showOrderToast(`✓ Updated team roster to ${targetCount} participant desk${targetCount > 1 ? 's' : ''}.`, true);
}

function addSetupTeamRow() {
  const current = getSetupTeamsArray();
  const nextIndex = current.length + 1;
  current.push({
    slot: nextIndex,
    id: `team_${nextIndex}`,
    username: `team${nextIndex}`,
    name: `Team ${nextIndex}`,
    password: `trade${nextIndex}00`,
    members: `Trader ${nextIndex}A, Trader ${nextIndex}B`
  });
  setupCurrentTeamsList = current;
  renderSetupTeamsRoster(current);
  saveSetupDraft();
  updateReviewStats();
  showOrderToast(`✓ Added Desk #${nextIndex} (${current.length} total desks).`, true);
}

function removeSetupTeamRow(idx) {
  const current = getSetupTeamsArray();
  if (current.length <= 1) {
    showOrderToast('⚠️ Minimum 1 team required for the championship.', false);
    return;
  }
  current.splice(idx, 1);
  const reindexed = current.map((t, i) => ({
    ...t,
    slot: i + 1,
    id: `team_${i + 1}`,
    username: `team${i + 1}`
  }));
  setupCurrentTeamsList = reindexed;
  renderSetupTeamsRoster(reindexed);
  saveSetupDraft();
  updateReviewStats();
  showOrderToast(`✓ Removed team desk. ${reindexed.length} desks remaining.`, true);
}

function generateRandomTeamPins() {
  const current = getSetupTeamsArray();
  for (let i = 1; i <= current.length; i++) {
    const passInput = document.getElementById(`setupTeamPass_${i}`);
    if (passInput) {
      const pin = Math.floor(100000 + Math.random() * 900000).toString();
      passInput.value = pin;
    }
  }
  saveSetupDraft();
  showOrderToast(`🎲 Generated random 6-digit PINs for all ${current.length} teams!`, true);
}

function resetDefaultTeamCredentials() {
  const current = getSetupTeamsArray();
  for (let i = 1; i <= current.length; i++) {
    const nameInput = document.getElementById(`setupTeamName_${i}`);
    const passInput = document.getElementById(`setupTeamPass_${i}`);
    if (nameInput) nameInput.value = `Team ${i}`;
    if (passInput) passInput.value = `trade${i}00`;
  }
  saveSetupDraft();
  showOrderToast(`🔄 Reset all ${current.length} teams to standard credentials (trade100..trade${current.length}00).`, true);
}

function copySetupCredentialsToClipboard() {
  const teams = getSetupTeamsArray();
  const origin = window.location.origin;
  const lines = [
    `THE TRADING FLOOR CHAMPIONSHIP — ${teams.length} TEAMS CREDENTIALS`,
    '============================================================',
    ''
  ];
  teams.forEach((t) => {
    lines.push(`Desk #${t.slot}: ${t.name}`);
    lines.push(`   Username: ${t.username}`);
    lines.push(`   Password: ${t.password}`);
    lines.push('');
  });

  const fullText = lines.join('\n');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(fullText)
      .then(() => showOrderToast(`📋 All ${teams.length} team credentials copied to clipboard!`, true))
      .catch(() => fallbackCopy(fullText));
  } else {
    fallbackCopy(fullText);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showOrderToast('📋 Team credentials copied to clipboard!', true);
  } catch (e) {
    showOrderToast('⚠️ Could not copy to clipboard. Please copy manually.', false);
  }
  document.body.removeChild(ta);
}

function downloadSetupCredentialsCsv() {
  const teams = getSetupTeamsArray();
  const origin = window.location.origin;
  const rows = [
    ['Desk Slot', 'Team Name', 'Username', 'Password']
  ];
  teams.forEach((t) => {
    const safeName = /^[=+\-@]/.test(t.name) ? `'${t.name}` : t.name;
    const safePass = /^[=+\-@]/.test(t.password) ? `'${t.password}` : t.password;
    rows.push([t.slot, `"${safeName.replace(/"/g, '""')}"`, t.username, `"${safePass.replace(/"/g, '""')}"`]);
  });
  const csvContent = rows.map((r) => r.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `TheTradingFloor_${teams.length}_Team_Credentials.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showOrderToast(`📥 Downloaded TheTradingFloor_${teams.length}_Team_Credentials.csv`, true);
}

function getAvailableStocks() {
  if (latestState && latestState.allCompaniesUniverse && latestState.allCompaniesUniverse.length > 0) {
    return latestState.allCompaniesUniverse;
  }
  return DEFAULT_CATALOGUE_COMPANIES;
}

function renderStockCatalogueGrid() {
  const grid = document.getElementById('stockCatalogueGrid');
  if (!grid) return;

  const allStocks = getAvailableStocks();
  const search = setupCatalogueSearchTerm.toLowerCase();
  const sector = setupCatalogueSectorFilter;

  const filtered = allStocks.filter((s) => {
    const matchesSearch = !search ||
      s.ticker.toLowerCase().includes(search) ||
      s.name.toLowerCase().includes(search) ||
      (s.sector && s.sector.toLowerCase().includes(search));
    const matchesSector = sector === 'ALL' ||
      (s.sector && s.sector.toLowerCase().includes(sector.toLowerCase()));
    return matchesSearch && matchesSector;
  });

  const selectedCountEl = document.getElementById('catalogueSelectedCount');
  if (selectedCountEl) selectedCountEl.textContent = setupSelectedTickers.size;
  const badgeEl = document.getElementById('catalogueSelectedCountBadge');
  if (badgeEl) {
    if (setupSelectedTickers.size < 4) {
      badgeEl.className = 'badge badge-paused';
      badgeEl.innerHTML = `⚠️ <span id="catalogueSelectedCount">${setupSelectedTickers.size}</span> / ${allStocks.length} Stocks (Min 4 Required)`;
    } else {
      badgeEl.className = 'badge badge-active';
      badgeEl.innerHTML = `✓ <span id="catalogueSelectedCount">${setupSelectedTickers.size}</span> / ${allStocks.length} Stocks Selected`;
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 32px; text-align: center; color: var(--text-muted); background: var(--surface-cream); border-radius: var(--radius-sm); border: 1px dashed var(--subtle-border);">
        No corporate equities found matching "${escapeHtml(search)}". Try a different query.
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((s) => {
    const isSelected = setupSelectedTickers.has(s.ticker);
    const basePrice = s.base_price !== undefined ? s.base_price : (s.currentPrice || 1000);

    return `
      <div onclick="toggleStockSelection('${s.ticker}')" class="stock-catalogue-card" style="padding: 14px 16px; border-radius: var(--radius-sm); cursor: pointer; transition: all 0.18s ease; user-select: none; background: #FFFFFF; ${isSelected ? 'border: 2px solid var(--price-up); box-shadow: 0 4px 12px rgba(33,134,83,0.12);' : 'border: 1px solid var(--subtle-border); opacity: 0.65;'}">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
          <div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="font-weight: 900; font-size: 15px; color: var(--text-forest); font-family: var(--font-mono);">${s.ticker}</span>
              <span class="badge" style="font-size: 9px; padding: 2px 5px; background: #EEF2F6; color: #475569;">NSE</span>
            </div>
            <div style="font-size: 12px; font-weight: 600; color: var(--text-charcoal); margin-top: 2px; line-height: 1.3;">${escapeHtml(s.name)}</div>
          </div>
          <div style="text-align: right;">
            <input type="checkbox" ${isSelected ? 'checked' : ''} style="width: 18px; height: 18px; accent-color: var(--price-up); cursor: pointer;" onclick="event.stopPropagation(); toggleStockSelection('${s.ticker}')" />
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; padding-top: 8px; border-top: 1px solid var(--subtle-border); font-size: 11px;">
          <span class="badge" style="font-size: 10px; background: var(--surface-cream); color: var(--text-muted);">${escapeHtml(s.sector || 'Equities')}</span>
          <div style="text-align: right;">
            <span style="color: var(--text-muted); font-size: 10px;">Ref Price:</span>
            <span style="font-weight: 800; color: var(--text-forest); font-family: var(--font-mono); margin-left: 2px;">₹${basePrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterStockCatalogue() {
  const searchInput = document.getElementById('stockCatalogueSearch');
  setupCatalogueSearchTerm = (searchInput ? searchInput.value : '').trim();
  renderStockCatalogueGrid();
}

function filterCatalogueBySector(sector) {
  setupCatalogueSectorFilter = sector;
  const pills = document.querySelectorAll('#catalogueSectorPills button');
  pills.forEach((p) => {
    if (p.getAttribute('data-sector') === sector) p.classList.add('active');
    else p.classList.remove('active');
  });
  renderStockCatalogueGrid();
}

function toggleStockSelection(ticker) {
  if (setupSelectedTickers.has(ticker)) {
    if (setupSelectedTickers.size <= 4) {
      showOrderToast('⚠️ Minimum 4 stocks required to preserve market index diversity.', false);
      return;
    }
    setupSelectedTickers.delete(ticker);
  } else {
    setupSelectedTickers.add(ticker);
  }
  renderStockCatalogueGrid();
  updateNewsPreviewFromSelection();
  saveSetupDraft();
  updateReviewStats();
}

function selectStockPreset(preset) {
  const allStocks = getAvailableStocks();
  if (preset === 'all') {
    setupSelectedTickers = new Set(allStocks.map((c) => c.ticker));
    showOrderToast(`✓ Selected all ${setupSelectedTickers.size} NSE corporate equities.`, true);
  } else if (preset === 'top12') {
    const top12 = ['RELIANCE', 'TCS', 'HDFCBANK', 'TATAMOTORS', 'LT', 'INFY', 'ICICIBANK', 'ITC', 'BAJFINANCE', 'AIRTEL', 'SUNPHARMA', 'TITAN'];
    const valid = top12.filter((t) => allStocks.some((c) => c.ticker === t));
    setupSelectedTickers = new Set(valid);
    showOrderToast(`✓ Selected top 12 diversified market leaders across all sectors.`, true);
  } else if (preset === 'top8') {
    const top8 = ['RELIANCE', 'TCS', 'HDFCBANK', 'TATAMOTORS', 'LT', 'INFY', 'ICICIBANK', 'ITC'];
    const valid = top8.filter((t) => allStocks.some((c) => c.ticker === t));
    setupSelectedTickers = new Set(valid);
    showOrderToast(`✓ Selected top 8 mega-cap equities.`, true);
  } else if (preset === 'clear') {
    const min4 = ['RELIANCE', 'TCS', 'HDFCBANK', 'TATAMOTORS'].filter((t) => allStocks.some((c) => c.ticker === t));
    setupSelectedTickers = new Set(min4.length >= 4 ? min4 : allStocks.slice(0, 4).map((c) => c.ticker));
    showOrderToast('⚠️ Deselected all non-essential stocks (retained minimum 4 required).', false);
  }
  renderStockCatalogueGrid();
  updateNewsPreviewFromSelection();
  saveSetupDraft();
  updateReviewStats();
}

function getClientReadingWindow(durationSec) {
  if (durationSec <= 300) return 12;
  if (durationSec <= 600) return 18;
  if (durationSec <= 1200) return 22;
  return 25;
}

function getClientTimeFractions(durationSec) {
  if (durationSec <= 300) return [0.35, 0.70];
  if (durationSec <= 600) return [0.25, 0.55, 0.80];
  if (durationSec <= 1200) return [0.20, 0.45, 0.70, 0.88];
  return [0.18, 0.40, 0.65, 0.85];
}

function generateClientNewsPreview(selectedTickers, totalDays, dayDurationSeconds) {
  const templates = [
    { title: 'Strong Institutional Q3 Earnings Growth', pct: 4.5, exp: 'Quarterly financial filings exceed consensus forecasts; institutional liquidity accelerates.' },
    { title: 'Supply Chain Friction and Cost Escalations', pct: -3.8, exp: 'Input cost pressures and logistics delays weigh slightly on near-term operating margins.' },
    { title: 'Mega Infrastructure Expansion Contract Secured', pct: 6.2, exp: 'Major capital project allotment awarded, bolstering long-term revenue order books.' },
    { title: 'Sectoral Regulatory Audit & Compliance Review', pct: -2.5, exp: 'Exchange regulatory body initiates routine compliance inspection across leading participants.' },
    { title: 'Strategic Green Energy & Technology Initiative', pct: 5.0, exp: 'Enterprise announces capital expenditure drive into next-generation sustainable technology.' },
    { title: 'Monetary Policy Committee Neutral Stance Update', pct: 2.0, exp: 'Central bank benchmark rate decision maintains favorable institutional liquidity environment.' }
  ];

  const news = [];
  const tickers = selectedTickers.length > 0 ? selectedTickers : ['RELIANCE', 'TCS', 'HDFCBANK', 'TATAMOTORS'];
  let eventIdx = 0;
  const timeFractions = getClientTimeFractions(dayDurationSeconds);
  const readingSec = getClientReadingWindow(dayDurationSeconds);
  const minSeparationSec = 60;

  for (let day = 1; day <= totalDays; day++) {
    let lastTrigger = 0;
    timeFractions.forEach((frac, fIdx) => {
      let triggerSec = Math.round(dayDurationSeconds * frac);
      if (fIdx > 0 && triggerSec < lastTrigger + minSeparationSec) {
        triggerSec = lastTrigger + minSeparationSec;
      }
      const maxAllowed = Math.max(minSeparationSec, dayDurationSeconds - readingSec - 25);
      if (triggerSec > maxAllowed) triggerSec = maxAllowed;
      lastTrigger = triggerSec;

      const t = tickers[eventIdx % tickers.length];
      const tmpl = templates[eventIdx % templates.length];
      eventIdx++;

      news.push({
        day,
        trigger_second: triggerSec,
        reading_duration_sec: readingSec,
        relative_position: frac,
        headline: `${t}: ${tmpl.title}`,
        simple_explanation: tmpl.exp,
        ticker: t,
        impact_pct: tmpl.pct
      });
    });
  }
  return news;
}

function updateNewsPreviewFromSelection() {
  const container = document.getElementById('setupNewsPreviewList');
  const summaryContainer = document.getElementById('setupNewsSummaryBar');
  if (!container) return;

  const totalDays = parseInt(document.getElementById('setupTotalDays')?.value, 10) || 3;
  const dayDuration = parseInt(document.getElementById('setupDayDuration')?.value, 10) || 1800;
  const tickers = Array.from(setupSelectedTickers);

  const previewEvents = generateClientNewsPreview(tickers, totalDays, dayDuration);
  const readingSec = getClientReadingWindow(dayDuration);
  const durationMins = Math.round(dayDuration / 60);

  const schedTimeVal = document.getElementById('setupScheduledStartTime')?.value || (latestState && latestState.gameState && latestState.gameState.scheduledStartTime);
  const schedDate = schedTimeVal ? new Date(schedTimeVal) : null;

  const summaryHtml = `
    <div class="cream-panel" style="padding: 16px 20px; border-left: 4px solid var(--champagne-accent, #B88728); background: #FAF9F6; border-radius: 12px; box-shadow: 0 2px 8px rgba(10, 18, 30, 0.04); margin-bottom: 8px;">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <strong style="color: var(--text-forest); font-size: 14px;">⏱️ Dynamic Tournament Schedule: ${durationMins} Minutes per Day (${dayDuration.toLocaleString()}s)</strong>
            <span class="badge badge-active" style="font-size: 10.5px; font-weight: 800;">✓ Schedule Feasible</span>
          </div>
          <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">
            ${previewEvents.length} total news stories across ${totalDays} days &bull; ${readingSec}s reading window before each reaction &bull; Min separation: 60s
          </div>
        </div>
      </div>
    </div>
  `;

  if (summaryContainer) {
    summaryContainer.innerHTML = summaryHtml;
  }

  // Group events by day for clear, intuitive chronological review
  const eventsByDay = {};
  for (let d = 1; d <= totalDays; d++) {
    eventsByDay[d] = [];
  }
  previewEvents.forEach(ev => {
    const d = ev.day || 1;
    if (!eventsByDay[d]) eventsByDay[d] = [];
    eventsByDay[d].push(ev);
  });

  let daysHtml = '';
  for (let d = 1; d <= totalDays; d++) {
    const dayEvs = eventsByDay[d] || [];
    const dayCards = dayEvs.map(ev => {
      const isUp = ev.impact_pct >= 0;
      const offsetMin = Math.floor(ev.trigger_second / 60);
      const offsetSec = ev.trigger_second % 60;
      const pctOfSession = Math.round((ev.relative_position || (ev.trigger_second / dayDuration)) * 100);

      let clockTimeHtml = '';
      if (schedDate && !isNaN(schedDate.getTime())) {
        const targetTime = new Date(schedDate.getTime() + (ev.trigger_second * 1000));
        clockTimeHtml = ` &bull; 🕒 Estimated: ${formatClock12H(targetTime)}`;
      }

      return `
        <div class="cream-panel" style="padding: 16px; border: 1.5px solid var(--subtle-border); border-radius: 12px; background: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 2px 8px rgba(10, 18, 30, 0.04); min-width: 0; overflow: hidden;">
          <div>
            <!-- Clean Header: Left side timestamp badge, right side stock pill (never overlaps) -->
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
              <span class="badge badge-champagne" style="font-size: 10.5px; font-weight: 800; white-space: nowrap;">
                DAY ${ev.day} &bull; @ ${formatMMSS(ev.trigger_second)}
              </span>
              <span class="badge ${isUp ? 'badge-active' : 'badge-paused'}" style="font-size: 10.5px; font-weight: 800; white-space: nowrap; flex-shrink: 0;">
                ${ev.ticker} ${isUp ? '+' : ''}${ev.impact_pct}%
              </span>
            </div>

            <div style="font-size: 10.5px; color: var(--text-muted); font-family: var(--font-mono); margin-bottom: 8px; line-height: 1.3;">
              ⏱️ ${offsetMin}m ${offsetSec}s into round (${pctOfSession}% of session)${clockTimeHtml}
            </div>

            <h4 style="font-weight: 800; font-size: 13.5px; color: var(--text-forest); margin: 0 0 6px 0; line-height: 1.35; word-break: break-word;">
              ${escapeHtml(ev.headline)}
            </h4>
            <p style="font-size: 11.5px; color: var(--text-muted); line-height: 1.45; margin: 0 0 10px 0; word-break: break-word;">
              ${escapeHtml(ev.simple_explanation)}
            </p>
          </div>

          <div style="padding-top: 8px; border-top: 1px dashed var(--subtle-border); margin-top: auto;">
            <div style="font-size: 10.5px; color: var(--gold-dark, #78530D); font-weight: 700; background: rgba(184, 135, 40, 0.08); padding: 5px 8px; border-radius: 6px; display: inline-flex; align-items: center; gap: 4px;">
              📖 ${ev.reading_duration_sec}s reading &amp; discussion window
            </div>
          </div>
        </div>
      `;
    }).join('');

    daysHtml += `
      <div class="setup-day-timeline-group" style="margin-bottom: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 2px solid var(--champagne-light, #F1ECE1);">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="badge badge-champagne" style="font-size: 11px; font-weight: 900; letter-spacing: 0.05em; padding: 4px 10px;">
              DAY ${d} TIMELINE
            </span>
            <span style="font-size: 12px; font-weight: 700; color: var(--text-forest);">
              ${dayEvs.length} Automated News Dispatch${dayEvs.length === 1 ? '' : 'es'}
            </span>
          </div>
          <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono); font-weight: 600;">
            Evenly spaced across session
          </span>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 14px;">
          ${dayCards}
        </div>
      </div>
    `;
  }

  container.innerHTML = (summaryContainer ? '' : summaryHtml) + daysHtml;
}

function regenerateNewsTimeline() {
  updateNewsPreviewFromSelection();
  showOrderToast('🔄 News timeline regenerated dynamically from selected stocks.', true);
}

function updateReviewStats() {
  const cash = parseFloat(document.getElementById('setupStartingCash')?.value) || 500000;
  const totalDays = parseInt(document.getElementById('setupTotalDays')?.value, 10) || 3;
  const dayDuration = parseInt(document.getElementById('setupDayDuration')?.value, 10) || 1800;
  const cb = parseFloat(document.getElementById('setupCircuitBreaker')?.value) || 20;
  const teams = getSetupTeamsArray();

  const statTeams = document.getElementById('reviewStatTeams');
  const statStocks = document.getElementById('reviewStatStocks');
  const statCash = document.getElementById('reviewStatCash');
  const statSchedule = document.getElementById('reviewStatSchedule');

  if (statTeams) statTeams.textContent = `${teams.length} Team${teams.length > 1 ? 's' : ''} Configured`;
  if (statStocks) statStocks.textContent = `${setupSelectedTickers.size} Stocks Active`;
  if (statCash) statCash.textContent = `₹${cash.toLocaleString('en-IN')} / Team`;
  if (statSchedule) statSchedule.textContent = `${totalDays} Days • ${Math.round(dayDuration / 60)}m / Day (±${cb}%)`;
}

function submitLockEventSetupValidated() {
  const title = (document.getElementById('setupEventTitle')?.value || '').trim();
  if (!title) {
    showOrderToast('⚠️ Event title cannot be empty. Please enter an event title in Step 1.', false);
    switchSetupSection('details');
    return;
  }

  if (setupSelectedTickers.size < 4) {
    showOrderToast('⚠️ Please select at least 4 stocks in Step 3 before locking setup.', false);
    switchSetupSection('universe');
    return;
  }

  const teams = getSetupTeamsArray();
  if (teams.length < 1) {
    showOrderToast('⚠️ At least 1 participating team is required in Step 2.', false);
    switchSetupSection('teams');
    return;
  }

  const names = new Set();
  for (let i = 0; i < teams.length; i++) {
    if (!teams[i].name) {
      showOrderToast(`⚠️ Team #${teams[i].slot} name cannot be empty.`, false);
      switchSetupSection('teams');
      return;
    }
    if (!teams[i].password) {
      showOrderToast(`⚠️ Team #${teams[i].slot} password cannot be empty.`, false);
      switchSetupSection('teams');
      return;
    }
    const lowerName = teams[i].name.toLowerCase();
    if (names.has(lowerName)) {
      showOrderToast(`⚠️ Duplicate team name "${teams[i].name}" detected. Each team must have a unique name.`, false);
      switchSetupSection('teams');
      return;
    }
    names.add(lowerName);
  }

  // Authoritative direct lock submission (no redundant double-confirmation modal stack)
  submitLockEventSetup();
}

const openLockSetupConfirmModal = submitLockEventSetupValidated;

function closeLockSetupConfirmModal() {
  const modal = document.getElementById('lockSetupConfirmModal');
  if (modal) modal.classList.add('hidden');
  const btn = document.getElementById('btnSubmitLockSetup');
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Yes, Lock Event & Open Logins';
  }
  const btnReview = document.getElementById('btnReviewSubmitLock');
  if (btnReview) {
    btnReview.disabled = false;
    btnReview.textContent = '🔒 Confirm & Lock Event Setup (Open Team Logins)';
  }
}

function submitLockEventSetup() {
  closeLockSetupConfirmModal();
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    showOrderToast('⚠️ Server connection not open. Please reconnect.', false);
    return;
  }

  const btnReview = document.getElementById('btnReviewSubmitLock');
  if (btnReview) {
    btnReview.disabled = true;
    btnReview.textContent = '🔒 Locking Setup & Activating Logins...';
  }

  const btn = document.getElementById('btnSubmitLockSetup');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Submitting & Locking...';
  }

  const title = (document.getElementById('setupEventTitle')?.value || '').trim();
  const institution = (document.getElementById('setupInstitution')?.value || '').trim();
  const startingCash = parseFloat(document.getElementById('setupStartingCash')?.value) || 500000;
  const totalDays = parseInt(document.getElementById('setupTotalDays')?.value, 10) || 3;
  const dayDurationSeconds = parseInt(document.getElementById('setupDayDuration')?.value, 10) || 1800;
  const transactionFeeBps = parseInt(document.getElementById('setupTransactionFee')?.value, 10) || 0;
  const circuitBreakerPercent = parseFloat(document.getElementById('setupCircuitBreaker')?.value) || 20;
  const riskProfile = document.getElementById('setupRiskProfile')?.value || 'BALANCED';
  const pausePolicyRadio = document.querySelector('input[name="setupPausePolicy"]:checked');
  const pausePolicy = pausePolicyRadio ? pausePolicyRadio.value : 'TRADING_TIME';
  const teams = getSetupTeamsArray();
  let selectedTickers = Array.from(setupSelectedTickers || []);
  if (!selectedTickers || selectedTickers.length < 4) {
    const fallbackTickers = (latestState && latestState.allCompaniesUniverse && latestState.allCompaniesUniverse.length >= 4)
      ? latestState.allCompaniesUniverse.map((c) => c.ticker)
      : DEFAULT_CATALOGUE_COMPANIES.map((c) => c.ticker);
    selectedTickers = Array.from(new Set([...(selectedTickers || []), ...fallbackTickers]));
  }

  ws.send(JSON.stringify({
    action: 'HOST_SET_EVENT_LOCK',
    session_token: sessionToken,
    eventTitle: title,
    institution,
    startingCash,
    totalDays,
    dayDurationSeconds,
    transactionFeeBps,
    circuitBreakerPercent,
    riskProfile,
    teams,
    selectedTickers
  }));

  showOrderToast(`🔒 Submitting tournament setup & activating ${teams.length} team credentials...`, true);
}

// Post-Lock Day 1 Launch Modal Controllers
let postLockCountdownMinutes = 5;

function syncPostLockCountdownUI() {
  postLockCountdownMinutes = Math.max(1, Math.min(60, parseInt(postLockCountdownMinutes, 10) || 5));
  const disp = document.getElementById('postLockCountdownMinutesDisplay');
  if (disp) {
    disp.textContent = `${postLockCountdownMinutes} ${postLockCountdownMinutes === 1 ? 'Min' : 'Mins'}`;
  }
  const btn = document.getElementById('btnConfirmPostLockSchedule');
  if (btn) {
    btn.disabled = false;
    btn.innerHTML = `<svg class="tf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> Start ${postLockCountdownMinutes}-Minute Countdown <svg class="tf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
  }

  document.querySelectorAll('#postLockScheduleSection [data-mins]').forEach(b => {
    const m = parseInt(b.getAttribute('data-mins'), 10);
    if (m === postLockCountdownMinutes) {
      b.className = 'btn btn-sage';
      b.style.fontWeight = '800';
    } else {
      b.className = 'btn btn-outline';
      b.style.fontWeight = '700';
    }
  });

  const dtInput = document.getElementById('postLockScheduledTimeInput');
  if (dtInput) {
    dtInput.value = new Date(Date.now() + postLockCountdownMinutes * 60000).toISOString();
  }
}

function openPostLockDay1Modal(teamsCount) {
  const modal = document.getElementById('postLockDay1Modal');
  if (!modal) return;
  const span = document.getElementById('postLockTeamsCountSpan');
  if (span) span.textContent = `${teamsCount || 'configured'}`;
  postLockCountdownMinutes = 5;
  syncPostLockCountdownUI();
  modal.querySelectorAll('button').forEach(b => { b.disabled = false; });
  modal.classList.remove('hidden');
  syncBodyModalScrollLock();
  playInstitutionalSound('modal_open');
}

function closePostLockDay1Modal() {
  const modal = document.getElementById('postLockDay1Modal');
  if (modal) modal.classList.add('hidden');
  if (typeof releaseActionLockById === 'function') {
    releaseActionLockById('btnConfirmPostLockSchedule');
  }
  syncBodyModalScrollLock();
}

function executePostLockStartNow() {
  closePostLockDay1Modal();
  if (!ws || ws.readyState !== WebSocket.OPEN || !sessionToken) return;
  ws.send(JSON.stringify({
    action: 'HOST_RESUME_COUNTDOWN',
    session_token: sessionToken,
    seconds: 3
  }));
  switchSpaView('HOST');
  switchHostTab('market');
  if (latestState) renderHostView(latestState);
  showOrderToast('Launching Day 1! 3-2-1 Synchronized Countdown initiated.', true);
}

function setPostLockQuickScheduleMinutes(mins) {
  postLockCountdownMinutes = Math.max(1, Math.min(60, parseInt(mins, 10) || 5));
  syncPostLockCountdownUI();
  playInstitutionalSound('ui_click');
}

function stepPostLockCountdown(delta) {
  postLockCountdownMinutes = Math.max(1, Math.min(60, postLockCountdownMinutes + Number(delta || 0)));
  syncPostLockCountdownUI();
  playInstitutionalSound('ui_click');
}

function togglePostLockScheduleSection() {
  const sec = document.getElementById('postLockScheduleSection');
  if (!sec) return;
  const isNowHidden = sec.classList.toggle('hidden');
  const toggleBtn = document.getElementById('btnTogglePostLockSchedule');
  if (toggleBtn) {
    toggleBtn.textContent = isNowHidden ? 'Configure ▾' : 'Hide ▴';
  }
  syncPostLockCountdownUI();
  playInstitutionalSound('ui_click');
}

function confirmPostLockCountdown() {
  if (!ws || ws.readyState !== WebSocket.OPEN || !sessionToken) {
    showOrderToast('Connection unavailable. Please wait for reconnection.', false);
    return;
  }
  const btn = document.getElementById('btnConfirmPostLockSchedule');
  if (btn && typeof applyActionContractLock === 'function') {
    if (!applyActionContractLock(btn, 'Arming Countdown...')) return;
  }
  playInstitutionalSound('ui_click');
  ws.send(JSON.stringify({
    action: 'HOST_SCHEDULE_EVENT',
    session_token: sessionToken,
    delaySeconds: postLockCountdownMinutes * 60,
    pausePolicy: (document.querySelector('input[name="setupPausePolicy"]:checked') || {}).value || 'TRADING_TIME'
  }));
}

function confirmPostLockSchedule() {
  confirmPostLockCountdown();
}

function executePostLockStartLater() {
  closePostLockDay1Modal();
  switchSpaView('HOST');
  switchHostTab('market');
  if (latestState) renderHostView(latestState);
  showOrderToast('Market is on Standby. Launch anytime from the Operations Bar.', true);
}

window.openPostLockDay1Modal = openPostLockDay1Modal;
window.closePostLockDay1Modal = closePostLockDay1Modal;
window.togglePostLockScheduleSection = togglePostLockScheduleSection;
window.stepPostLockCountdown = stepPostLockCountdown;
window.setPostLockQuickScheduleMinutes = setPostLockQuickScheduleMinutes;
window.confirmPostLockCountdown = confirmPostLockCountdown;
window.confirmPostLockSchedule = confirmPostLockSchedule;
window.executePostLockStartNow = executePostLockStartNow;
window.executePostLockStartLater = executePostLockStartLater;

function saveEventDetailsFromSetup() {
  if (!ws || !sessionToken || currentRole !== 'HOST') return;
  const title = (document.getElementById('setupEventTitle').value || '').trim();
  const startingCash = parseFloat(document.getElementById('setupStartingCash').value) || 500000;
  const totalDays = parseInt(document.getElementById('setupTotalDays').value, 10) || 3;
  const dayDurationSeconds = parseInt(document.getElementById('setupDayDuration').value, 10) || 1800;
  const transactionFeeBps = parseInt(document.getElementById('setupTransactionFee').value, 10) || 0;
  const circuitBreakerPercent = parseFloat(document.getElementById('setupCircuitBreaker').value) || 20;

  ws.send(JSON.stringify({
    action: 'HOST_UPDATE_EVENT_CONFIG',
    session_token: sessionToken,
    title,
    startingCash,
    totalDays,
    dayDurationSeconds,
    transactionFeeBps,
    circuitBreakerPercent
  }));

  showOrderToast('✓ Tournament details saved successfully!', true);
}

function hostLockEventSetup() {
  if (!ws || !sessionToken || currentRole !== 'HOST') return;
  showInlineConfirmToast(
    'Confirm & Lock Event? This permanently freezes starting capital, team rosters, tradeable stock selection, and news timeline. This ensures a fair, audit-grade tournament.',
    () => {
      ws.send(JSON.stringify({
        action: 'HOST_SET_EVENT_LOCK',
        session_token: sessionToken
      }));
      showOrderToast('🔒 Tournament configuration permanently locked!', true);
    },
    'Confirm & Lock',
    'Cancel'
  );
}

function hostUnlockEventSetup() {
  if (!ws || !sessionToken || currentRole !== 'HOST') return;
  const gs = latestState?.gameState;
  if (gs && (gs.status === 'LIVE' || gs.elapsedSeconds > 0 || gs.currentDay > 1)) {
    showOrderToast('Cannot unlock settings: The competition has already started. Event settings are permanently frozen during live trading.', false);
    return;
  }
  showInlineConfirmToast(
    'Unlock Event Configuration? This will allow editing tournament parameters and stock selections. Settings will re-lock automatically when complete.',
    () => {
      ws.send(JSON.stringify({
        action: 'HOST_UNLOCK_EVENT_CONFIG',
        session_token: sessionToken
      }));
      showOrderToast('🔓 Event configuration unlocked for editing.', true);
    },
    'Unlock Settings',
    'Keep Locked'
  );
}

// 60-Second Reveal Timer for Host News Private Impacts
let hostPrivateNewsRevealed = false;
let hostRevealCountdownTimer = null;
let hostRevealSecondsLeft = 60;

function togglePrivateNewsDetails() {
  if (hostPrivateNewsRevealed) {
    hidePrivateNewsDetailsNow();
  } else {
    revealPrivateNewsDetails();
  }
}

function revealPrivateNewsDetails() {
  hostPrivateNewsRevealed = true;
  hostRevealSecondsLeft = 60;
  const banner = document.getElementById('privateNewsRevealBanner');
  const countEl = document.getElementById('revealCountdownSec');
  const btn = document.getElementById('btnRevealPrivateNews');
  if (banner) banner.classList.remove('hidden');
  if (countEl) countEl.textContent = '60';
  if (btn) {
    btn.textContent = '🔒 Hide Private Details';
    btn.className = 'btn btn-sage';
  }

  if (hostRevealCountdownTimer) clearInterval(hostRevealCountdownTimer);
  hostRevealCountdownTimer = setInterval(() => {
    hostRevealSecondsLeft--;
    const cEl = document.getElementById('revealCountdownSec');
    if (cEl) cEl.textContent = hostRevealSecondsLeft;
    if (hostRevealSecondsLeft <= 0) {
      hidePrivateNewsDetailsNow();
    }
  }, 1000);

  if (latestState) renderHostNews(latestState);
}

function hidePrivateNewsDetailsNow() {
  hostPrivateNewsRevealed = false;
  if (hostRevealCountdownTimer) {
    clearInterval(hostRevealCountdownTimer);
    hostRevealCountdownTimer = null;
  }
  const banner = document.getElementById('privateNewsRevealBanner');
  const btn = document.getElementById('btnRevealPrivateNews');
  if (banner) banner.classList.add('hidden');
  if (btn) {
    btn.textContent = '👁️ Reveal Private News Details';
    btn.className = 'btn btn-outline';
  }
  if (latestState) renderHostNews(latestState);
}

function acknowledgeClientResetAndLogout() {
  const modal = document.getElementById('clientResetModal');
  if (modal) modal.classList.add('hidden');
  sessionToken = null;
  sessionStorage.removeItem('ttf_session_token');
  sessionStorage.removeItem('tf_session_token');
  localStorage.removeItem('ttf_session_token');
  localStorage.removeItem('tf_session_token');
  localStorage.removeItem('tf_current_role');
  localStorage.removeItem('tf_current_username');
  window.location.hash = '#loginView';
  showLoginView();
  showOrderToast('You have been logged out following competition reset.', false);
}

function handleNextStepAction() {
  if (!latestState || !latestState.gameState) return;
  const gs = latestState.gameState;
  const isConcluded = gs.isConcluded || (gs.currentDay >= gs.totalDays && gs.elapsedSeconds >= gs.dayDurationSeconds);
  const isWinnerActive = (gs.presentationState && gs.presentationState.active) || (gs.projectorState && gs.projectorState.isWinnerActive);

  if (isWinnerActive) {
    presNextScene();
  } else if (isConcluded) {
    hostStartWinnerPresentation();
  } else if (gs.status === 'SCHEDULED') {
    confirmScheduleOrStartEvent();
  } else if (!gs.configLocked || gs.status === 'SETUP' || gs.status === 'RESET' || gs.isReset) {
    switchHostTab('event');
    switchSetupSection('details');
  } else if (gs.isPaused) {
    hostResumeMarket();
  } else if (gs.status === 'LIVE') {
    switchHostTab('floor');
  } else {
    handleFlowPrimaryAction();
  }
}

function hostAudioSelfTest() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.36);
    }
  } catch (e) { }

  if (ws && sessionToken && currentRole === 'HOST') {
    ws.send(JSON.stringify({
      action: 'HOST_TEST_SOUND_CUE',
      session_token: sessionToken,
      cueName: 'countdown_tick',
      category: 'lifecycle'
    }));
  }
  showOrderToast('🔔 Audio self-test dispatched (Local tone + remote venue cue confirmed)', true);
}

function renderSetupSections(state) {
  if (!state) return;
  const { gameState, allCompaniesUniverse, companies, newsEvents } = state;
  const gs = gameState || {};

  // Update Section 1 Details Inputs if not actively typing
  const titleInput = document.getElementById('setupEventTitle');
  const instInput = document.getElementById('setupInstitution');
  const cashInput = document.getElementById('setupStartingCash');
  const daysInput = document.getElementById('setupTotalDays');
  const durInput = document.getElementById('setupDayDuration');
  const feeInput = document.getElementById('setupTransactionFee');
  const cbInput = document.getElementById('setupCircuitBreaker');

  if (titleInput && document.activeElement !== titleInput && gs.title) titleInput.value = gs.title;
  if (instInput && document.activeElement !== instInput && gs.institution) instInput.value = gs.institution;
  if (cashInput && document.activeElement !== cashInput && gs.startingCash) cashInput.value = gs.startingCash;
  if (daysInput && document.activeElement !== daysInput && gs.totalDays) daysInput.value = gs.totalDays;
  if (durInput && document.activeElement !== durInput && gs.dayDurationSeconds) durInput.value = gs.dayDurationSeconds;
  if (feeInput && document.activeElement !== feeInput && gs.transactionFeeBps !== undefined) feeInput.value = gs.transactionFeeBps;
  if (cbInput && document.activeElement !== cbInput && gs.circuitBreakerPercent) cbInput.value = gs.circuitBreakerPercent;

  const isSetupLocked = !!gs.configLocked;
  [titleInput, instInput, cashInput, daysInput, durInput, feeInput, cbInput].forEach((inp) => {
    if (inp) {
      inp.disabled = isSetupLocked;
      if (isSetupLocked) {
        inp.style.backgroundColor = '#F8FAFC';
        inp.style.cursor = 'not-allowed';
        inp.title = 'Configuration is locked for competition integrity';
      } else {
        inp.style.backgroundColor = '';
        inp.style.cursor = '';
        inp.title = '';
      }
    }
  });

  // Update Section 2 Teams Roster in Setup
  const setupTeamsTbody = document.getElementById('setupTeamsTbody');
  if (setupTeamsTbody) {
    const teamsList = state.allTeamsList || state.teams || [];
    const maxTeams = Math.max(16, teamsList.length);
    const origin = window.location.origin;
    const rows = [];
    for (let i = 1; i <= maxTeams; i++) {
      const username = `team${i}`;
      const password = `trade${i}00`;
      const foundTeam = teamsList.find((t) => t.id === username || t.id === `team_${i}` || t.name === `Team ${i}` || t.name === `TEAM ${i}`) || {};
      const teamName = foundTeam.name || `Team ${i}`;
      const members = foundTeam.members || '—';
      rows.push(`
        <tr style="border-bottom: 1px solid var(--subtle-border);">
          <td style="padding: 8px; font-weight: 700; color: var(--champagne-accent);">Desk #${i}</td>
          <td style="padding: 8px; font-weight: 700; color: var(--text-forest);">${escapeHtml(teamName)}</td>
          <td style="padding: 8px; font-family: var(--font-sans); color: var(--text-muted); font-size: 11px;">${escapeHtml(members)}</td>
          <td style="padding: 8px; font-weight: 800; color: #1E40AF;">${username}</td>
          <td style="padding: 8px; color: var(--text-charcoal); background-color: var(--surface-cream); border-radius: 4px;">${password}</td>
        </tr>
      `);
    }
    setupTeamsTbody.innerHTML = rows.join('');
  }

  // Update Section 3 Stock Universe in Setup
  const setupUniverseTbody = document.getElementById('setupUniverseTbody');
  const lockedNotice = document.getElementById('setupUniverseLockedNotice');
  const controlsWrap = document.getElementById('setupUniverseControlsWrap');

  if (gs.configLocked) {
    if (lockedNotice) lockedNotice.classList.remove('hidden');
    if (controlsWrap) controlsWrap.style.display = 'none';
  } else {
    if (lockedNotice) lockedNotice.classList.add('hidden');
    if (controlsWrap) controlsWrap.style.display = 'flex';
  }

  const universe = allCompaniesUniverse || companies || [];
  if (setupUniverseTbody && universe.length > 0) {
    setupUniverseTbody.innerHTML = universe.map((c) => {
      const isEnabled = c.isEnabled !== false;
      const basePrice = c.base_price !== undefined ? c.base_price : c.currentPrice;
      const curPrice = c.currentPrice !== undefined ? c.currentPrice : basePrice;
      return `
        <tr style="border-bottom: 1px solid var(--subtle-border); ${!isEnabled ? 'opacity: 0.5;' : ''}">
          <td style="padding: 8px; font-weight: 800; color: var(--text-forest);">${c.ticker}</td>
          <td style="padding: 8px;">
            <div style="font-weight: 600;">${c.name}</div>
            <div style="font-size: 11px; color: var(--text-muted);">Verified Real NSE Listed Company &bull; Exchange: ${c.exchange || 'NSE'}</div>
          </td>
          <td style="padding: 8px;"><span class="badge" style="font-size: 10px;">${c.sector}</span></td>
          <td style="padding: 8px; text-align: right; font-weight: 600;">₹${basePrice.toFixed(2)}</td>
          <td style="padding: 8px; text-align: right; font-weight: 700;">₹${curPrice.toFixed(2)}</td>
          <td style="padding: 8px; text-align: center;">
            ${gs.configLocked ? `
              <span class="badge ${isEnabled ? 'badge-active' : 'badge-paused'}" style="font-size: 10px;">
                ${isEnabled ? '● Active' : '○ Disabled'}
              </span>
            ` : `
              <button onclick="toggleShareActive('${c.ticker}')" class="badge ${isEnabled ? 'badge-active' : 'badge-paused'}" style="cursor: pointer; border: none; font-size: 11px; padding: 4px 8px;">
                ${isEnabled ? '● Active' : '○ Disabled'}
              </button>
            `}
          </td>
        </tr>
      `;
    }).join('');
  }

  // Update Section 5 News Plan Preview in Setup
  const setupNewsList = document.getElementById('setupNewsPreviewList');
  const summaryContainer = document.getElementById('setupNewsSummaryBar');
  if (setupNewsList && newsEvents && newsEvents.length > 0) {
    if (!gs.configLocked) {
      // In unlocked draft setup, keep the dynamic live preview in sync with selection
      updateNewsPreviewFromSelection();
    } else {
      // In locked configuration, render the locked authoritative schedule cleanly grouped by day
      const durationMins = Math.round((gs.dayDurationSeconds || 1800) / 60);
      const totalDays = gs.totalDays || 3;
      if (summaryContainer) {
        summaryContainer.innerHTML = `
          <div class="cream-panel" style="padding: 16px 20px; border-left: 4px solid var(--champagne-accent, #B88728); background: #FAF9F6; border-radius: 12px; box-shadow: 0 2px 8px rgba(10, 18, 30, 0.04); margin-bottom: 8px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <strong style="color: var(--text-forest); font-size: 14px;">⏱️ Locked Championship Schedule: ${durationMins} Minutes per Day (${(gs.dayDurationSeconds || 1800).toLocaleString()}s)</strong>
                  <span class="badge badge-active" style="font-size: 10.5px; font-weight: 800;">🔒 Event Schedule Locked</span>
                </div>
                <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">
                  ${newsEvents.length} authoritative scheduled stories across ${totalDays} days &bull; Min separation: 60s
                </div>
              </div>
            </div>
          </div>
        `;
      }

      const eventsByDay = {};
      for (let d = 1; d <= totalDays; d++) {
        eventsByDay[d] = [];
      }
      newsEvents.forEach(ev => {
        const d = ev.day || 1;
        if (!eventsByDay[d]) eventsByDay[d] = [];
        eventsByDay[d].push(ev);
      });

      let daysHtml = '';
      for (let d = 1; d <= totalDays; d++) {
        const dayEvs = eventsByDay[d] || [];
        const dayCards = dayEvs.map(ev => {
          const impacts = ev.impacts || {};
          const impactPills = Object.entries(impacts).map(([ticker, val]) => {
            const delta = val.delta_pct || val.base_pct || 0;
            const isUp = delta >= 0;
            return `<span class="badge ${isUp ? 'badge-active' : 'badge-paused'}" style="font-size: 10.5px; font-weight: 800; white-space: nowrap; flex-shrink: 0;">${ticker} ${isUp ? '+' : ''}${delta}%</span>`;
          }).join(' ');

          const isTriggered = ev.triggered || ev.status === 'PUBLISHED';
          const triggerSec = ev.trigger_second || 0;

          return `
            <div class="cream-panel" style="padding: 16px; border: 1.5px solid var(--subtle-border); border-radius: 12px; background: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 2px 8px rgba(10, 18, 30, 0.04); min-width: 0; overflow: hidden;">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <span class="badge badge-champagne" style="font-size: 10.5px; font-weight: 800; white-space: nowrap;">
                    DAY ${ev.day || d} &bull; @ ${formatMMSS(triggerSec)}
                  </span>
                  <div style="display: flex; gap: 4px; flex-wrap: wrap;">${impactPills}</div>
                </div>

                <h4 style="font-weight: 800; font-size: 13.5px; color: var(--text-forest); margin: 0 0 6px 0; line-height: 1.35; word-break: break-word;">
                  ${escapeHtml(ev.headline)}
                </h4>
                <p style="font-size: 11.5px; color: var(--text-muted); line-height: 1.45; margin: 0 0 10px 0; word-break: break-word;">
                  ${escapeHtml(ev.simple_explanation || '')}
                </p>
              </div>

              <div style="padding-top: 8px; border-top: 1px dashed var(--subtle-border); margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 10.5px; color: var(--text-muted); font-weight: 700;">
                  ${isTriggered ? '🟢 Published' : '⏱️ Pre-Scheduled Story'}
                </span>
                <span style="font-size: 10.5px; color: var(--gold-dark, #78530D); font-weight: 700;">
                  🔒 Locked
                </span>
              </div>
            </div>
          `;
        }).join('');

        daysHtml += `
          <div class="setup-day-timeline-group" style="margin-bottom: 16px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 2px solid var(--champagne-light, #F1ECE1);">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="badge badge-champagne" style="font-size: 11px; font-weight: 900; letter-spacing: 0.05em; padding: 4px 10px;">
                  DAY ${d} TIMELINE
                </span>
                <span style="font-size: 12px; font-weight: 700; color: var(--text-forest);">
                  ${dayEvs.length} Automated News Dispatch${dayEvs.length === 1 ? '' : 'es'}
                </span>
              </div>
              <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono); font-weight: 600;">
                Evenly spaced across session
              </span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 14px;">
              ${dayCards}
            </div>
          </div>
        `;
      }
      setupNewsList.innerHTML = daysHtml;
    }
  }

  // Update Section 6 Review Stats
  const revTeams = document.getElementById('reviewStatTeams');
  const revStocks = document.getElementById('reviewStatStocks');
  const revCash = document.getElementById('reviewStatCash');
  const revNews = document.getElementById('reviewStatNews');
  const revLock = document.getElementById('reviewStatLock');

  if (revTeams) revTeams.textContent = `${(state.allTeamsList && state.allTeamsList.length) || 16} Teams`;
  if (revStocks) revStocks.textContent = `${universe.filter((c) => c.isEnabled !== false).length} / ${universe.length} Verified (NSE)`;
  if (revCash) revCash.textContent = `₹${(gs.startingCash || 500000).toLocaleString('en-IN')} / Team`;
  if (revNews) revNews.textContent = `${newsEvents ? newsEvents.length : 12} Pre-Scheduled Stories`;
  if (revLock) {
    if (gs.configLocked) {
      revLock.textContent = '🔒 CONFIG LOCKED';
      revLock.style.color = '#059669';
    } else {
      revLock.textContent = '🔓 UNLOCKED (DRAFT)';
      revLock.style.color = '#2563EB';
    }
  }

  // Update Unlock vs Lock buttons visibility across Setup and Banner
  const canUnlock = !!(gs.configLocked && gs.status === 'STANDBY' && (gs.elapsedSeconds === 0 || !gs.elapsedSeconds) && (gs.currentDay === 1 || !gs.currentDay));
  const btnUnlockTop = document.getElementById('btnUnlockEventConfig');
  const btnUnlockRev = document.getElementById('btnUnlockEventReview');
  const btnLockTop = document.getElementById('btnLockEventSetupTop');
  const btnLockMain = document.getElementById('btnLockEventSetup');

  if (btnUnlockTop) {
    if (canUnlock) btnUnlockTop.classList.remove('hidden');
    else btnUnlockTop.classList.add('hidden');
  }
  if (btnUnlockRev) {
    if (canUnlock) btnUnlockRev.classList.remove('hidden');
    else btnUnlockRev.classList.add('hidden');
  }
  if (btnLockTop) {
    if (gs.configLocked) btnLockTop.classList.add('hidden');
    else btnLockTop.classList.remove('hidden');
  }
  if (btnLockMain) {
    if (gs.configLocked) {
      btnLockMain.textContent = '🔒 Configuration Locked';
      btnLockMain.disabled = true;
      btnLockMain.style.opacity = '0.6';
    } else {
      btnLockMain.textContent = '🔒 Confirm & Lock Event Now';
      btnLockMain.disabled = false;
      btnLockMain.style.opacity = '1';
    }
  }
}

function renderHostActivityFeed(state) {
  const tbody = document.getElementById('hostLiveActivityFeed');
  if (!tbody) return;

  const events = [];
  if (state.recentTrades && state.recentTrades.length > 0) {
    state.recentTrades.slice(0, 8).forEach((tr) => {
      events.push({
        time: tr.timestamp,
        type: tr.type === 'BUY' ? 'TRADE_BUY' : 'TRADE_SELL',
        desc: `${tr.teamName} ${tr.type} ${tr.quantity} shares of ${tr.ticker} @ ₹${tr.price.toFixed(2)} (Cash after: ₹${tr.cashAfter.toFixed(2)})`
      });
    });
  }

  if (state.newsEvents && state.newsEvents.length > 0) {
    state.newsEvents.filter((e) => e.triggered).forEach((ne) => {
      events.push({
        time: formatMMSS(ne.trigger_second || 0),
        type: 'NEWS_WIRE',
        desc: `Published breaking wire: "${ne.headline}"`
      });
    });
  }

  // Only add a pause entry if the market is currently paused (not after resume)
  if (state.gameState && state.gameState.isPaused && state.gameState.status === 'PAUSED') {
    const pm = state.gameState.pauseMode || 'VISIBLE_FROZEN';
    const pauseLabel = pm === 'EMERGENCY_HALT' ? 'EMERGENCY_HALT' : pm === 'BLACKOUT' ? 'BLACKOUT' : 'SOFT_FREEZE';
    const pauseDesc = pm === 'EMERGENCY_HALT'
      ? `🚨 Emergency halt active — all terminals frozen. Resume when ready.`
      : pm === 'BLACKOUT'
        ? `🕶️ Blackout mode — prices hidden on all desks. Resume with 3-2-1 countdown.`
        : `⏸️ Soft freeze — prices visible, orders blocked. Resume with 3-2-1 countdown.`;
    events.unshift({
      time: formatMMSS(state.gameState.elapsedSeconds || 0),
      type: pauseLabel,
      desc: pauseDesc
    });
  }

  if (events.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td style="padding: 8px 10px; color: var(--text-muted); font-size: 11px;">${formatClock12H(new Date(), true)}</td>
        <td style="padding: 8px 10px;"><span class="badge badge-champagne" style="font-size: 9px;">SYSTEM_ONLINE</span></td>
        <td style="padding: 8px 10px; font-family: var(--font-sans); color: var(--text-forest);">Tournament floor ready. Awaiting market start command.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = events.slice(0, 10).map((ev) => `
    <tr style="border-bottom: 1px solid var(--subtle-border);">
      <td style="padding: 6px 10px; color: var(--text-muted); font-size: 11px;">${ev.time}</td>
      <td style="padding: 6px 10px;"><span class="badge ${ev.type.includes('BUY') ? 'badge-active' : (ev.type.includes('SELL') ? 'badge-paused' : 'badge-champagne')}" style="font-size: 9px;">${ev.type}</span></td>
      <td style="padding: 6px 10px; font-family: var(--font-sans); color: var(--text-forest);">${escapeHtml(ev.desc)}</td>
    </tr>
  `).join('');
}

function renderHostView(state) {
  const { gameState, companies, leaderboard, newsEvents, recentTrades, allCompaniesUniverse } = state;
  if (!gameState) return;

  // Render Real-Time Market Indices Bar & Tournament Flow Stepper
  renderAllIndicesBars(state.marketIndices || (state.gameState && state.gameState.marketIndices) || calculateClientIndices(companies));
  updateHostTournamentFlow(state);
  renderSetupSections(state);
  renderHostActivityFeed(state);

  let hostStatusText = 'LIVE';
  if (gameState.status === 'SCHEDULED') {
    const remMs = gameState.scheduledStartTime ? Math.max(0, new Date(gameState.scheduledStartTime).getTime() - Date.now()) : 0;
    const schTime = gameState.scheduledStartTime ? formatClock12H(gameState.scheduledStartTime) : '';
    hostStatusText = `SCHEDULED(Opens at ${ schTime } • in ${ formatMMSS(Math.floor(remMs / 1000))
    })`;
  } else if (gameState.status === 'COUNTDOWN') {
    hostStatusText = 'COUNTDOWN (3-2-1)';
  } else if (gameState.status === 'STANDBY') {
    hostStatusText = 'STANDBY';
  } else if (gameState.status === 'SETUP' || gameState.status === 'RESET') {
    hostStatusText = 'SETUP DRAFT';
  } else if (gameState.status === 'DAY_COMPLETED') {
    hostStatusText = 'DAY CONCLUDED';
  } else if (gameState.status === 'CHAMPIONSHIP_CONCLUDED' || gameState.status === 'WINNER_ANNOUNCEMENT') {
    hostStatusText = 'CHAMPIONSHIP CONCLUDED';
  } else if (gameState.status === 'PAUSED') {
    if (gameState.pauseMode === 'EMERGENCY_HALT') {
      hostStatusText = 'EMERGENCY HALT';
    } else if (gameState.pauseMode === 'BLACKOUT') {
      hostStatusText = 'BLACKOUT PAUSED';
    } else {
      hostStatusText = 'PAUSED';
    }
  }

  const modeBadge = document.getElementById('hostScenarioModeBadge');
  if (modeBadge) {
    modeBadge.textContent = `${ (state.scenarioMode || (latestState && latestState.scenarioMode) || 'live').toUpperCase() } MODE`;
  }
  const clockInfo = document.getElementById('hostClockInfo');
  if (clockInfo) {
    clockInfo.textContent =
      `Day ${ gameState.currentDay } / ${gameState.totalDays} • Clock: ${formatMMSS(gameState.elapsedSeconds)} / ${ formatMMSS(gameState.dayDurationSeconds) } • Status: ${ hostStatusText } • Shift Offset: ${ gameState.totalShiftOffsetSeconds || 0 } s • Fee: ${ gameState.transactionFeeBps || 0 } bps`;
  }

  // Render Configuration Lock Status Banner
  const lockBanner = document.getElementById('hostConfigLockBanner');
  const lockIcon = document.getElementById('hostConfigLockIcon');
  const lockTitle = document.getElementById('hostConfigLockTitle');
  const lockDesc = document.getElementById('hostConfigLockDesc');
  const lockBadge = document.getElementById('hostConfigLockBadge');

  if (gameState.configLocked) {
    if (lockBanner) lockBanner.classList.add('hidden');
  } else {
    if (lockBanner) lockBanner.classList.remove('hidden');
    if (lockIcon) lockIcon.textContent = '🔓';
    if (lockTitle) lockTitle.textContent = 'CONFIGURATION UNLOCKED (DRAFT SETUP MODE)';
    if (lockDesc) lockDesc.textContent = 'Tournament parameters, starting capital, and share universe are currently editable. Launching or scheduling will lock them.';
    if (lockBadge) {
      lockBadge.textContent = 'DRAFT MODE';
      lockBadge.style.background = '#E2E8F0';
      lockBadge.style.color = '#334155';
    }
  }

  // Streamline Host Controls: lock/dim controls not useful after game has begun
  const isGameActive = gameState.status === 'LIVE' || gameState.status === 'PAUSED' || gameState.status === 'COUNTDOWN' || gameState.configLocked;
  const btnTeamSetup = document.getElementById('btnHostTeamSetup');
  const btnSettings = document.getElementById('btnHostSettings');
  const btnLoadTest = document.getElementById('btnHostLoadTest');
  const btnLoadLive = document.getElementById('btnHostLoadLive');

  if (btnTeamSetup) {
    btnTeamSetup.style.opacity = isGameActive ? '0.5' : '1';
    btnTeamSetup.title = isGameActive ? 'Team rosters are locked during active championship' : 'Configure Teams & Logins';
  }
  if (btnSettings) {
    btnSettings.style.opacity = isGameActive ? '0.5' : '1';
    btnSettings.title = isGameActive ? 'Event settings are locked during active championship' : 'Configure Tournament Settings';
  }
  if (btnLoadTest) {
    btnLoadTest.style.display = isGameActive ? 'none' : 'inline-flex';
  }
  if (btnLoadLive) {
    btnLoadLive.style.display = isGameActive ? 'none' : 'inline-flex';
  }

  // 1. Render Stocks Table (Only selected/enabled universe stocks are visible on the live floor; disabled shares are hidden)
  const allUniverse = (allCompaniesUniverse && allCompaniesUniverse.length > 0) ? allCompaniesUniverse : (companies || []);
  const stockList = allUniverse.filter((stock) => stock.isEnabled !== false);
  const stocksTbody = document.getElementById('hostStocksTbody');
  if (stocksTbody && stockList && stockList.length > 0) {
    stocksTbody.innerHTML = stockList.map((stock) => {
      const openPrice = stock.dayOpenPrice !== undefined ? stock.dayOpenPrice : (stock.base_price || stock.currentPrice || 100);
      const curPrice = stock.currentPrice !== undefined ? stock.currentPrice : (stock.base_price || openPrice);
      const pctVal = openPrice > 0 ? ((curPrice - openPrice) / openPrice) * 100 : 0;
      const isUp = pctVal >= 0;
      const isEnabled = stock.isEnabled !== false;
      return `
        <tr style="border-bottom: 1px solid var(--subtle-border); ${!isEnabled ? 'opacity: 0.6; background-color: rgba(0,0,0,0.02);' : ''}">
          <td style="padding: 8px; font-weight: 800; color: var(--text-forest);">${stock.ticker}</td>
          <td style="padding: 8px;">${escapeHtml(stock.name || stock.ticker)}</td>
          <td style="padding: 8px; color: var(--text-muted); font-size: 11px;">${escapeHtml(stock.sector || 'Equities')}</td>
          <td style="padding: 8px; text-align: right; font-weight: 700;">₹${curPrice.toFixed(2)}</td>
          <td style="padding: 8px; text-align: right;">₹${openPrice.toFixed(2)}</td>
          <td style="padding: 8px; text-align: right; font-weight: 700;" class="${isUp ? 'price-up' : 'price-down'}">
            ${isUp ? '+' : ''}${pctVal.toFixed(2)}%
          </td>
          <td style="padding: 8px; text-align: center;">
            <span class="badge ${stock.isHalted ? 'badge-halted' : (isEnabled ? 'badge-active' : 'badge-paused')}" style="font-size: 10px; padding: 2px 6px;">
              ${stock.isHalted ? `HALTED (${stock.haltDirection || 'CIRCUIT'})` : (isEnabled ? 'ACTIVE' : 'DISABLED')}
            </span>
          </td>
          <td style="padding: 8px; text-align: center;">
            ${stock.isHalted ? `
              <button onclick="hostUnhaltStock('${stock.ticker}')" class="btn btn-primary" style="padding: 3px 8px; font-size: 11px;">
                Release Halt
              </button>
            ` : `
              <button onclick="toggleShareActive('${stock.ticker}')" class="btn btn-outline" style="padding: 2px 6px; font-size: 10px;">
                ${isEnabled ? 'Disable' : 'Enable'}
              </button>
            `}
          </td>
        </tr>
      `;
    }).join('');
  }

  // 2. High-performance selective tab rendering (only updates active tab to prevent DOM lag)
  if (activeHostTab === 'universe' || activeHostTab === 'setup') {
    renderHostUniverseView(allCompaniesUniverse || companies || []);
    renderHostLauncherTab(state);
  }
  if (activeHostTab === 'launcher') {
    renderHostLauncherTab(state);
  } else if (activeHostTab === 'projector' || activeHostTab === 'stage') {
    renderHostProjectorTab(state);
    renderHostCommentaryTab(state);
    renderHostSoundTab(state);
  } else if (activeHostTab === 'commentary') {
    renderHostCommentaryTab(state);
  } else if (activeHostTab === 'day' || activeHostTab === 'reports') {
    renderHostDayTab(state);
    renderHostAnalysis(state);
  } else if (activeHostTab === 'analysis') {
    renderHostAnalysis(state);
  } else if (activeHostTab === 'sound') {
    renderHostSoundTab(state);
  } else if (activeHostTab === 'news' || activeHostTab === 'floor' || activeHostTab === 'market' || activeHostTab === 'stocks' || HOST_TAB_ALIASES[activeHostTab] === 'market') {
    renderHostNews(state);
  }
  if (typeof updateHostNewsLiveTimers === 'function') {
    updateHostNewsLiveTimers(state);
  }

  // 3. Render Leaderboard Table (Live Championship Rankings)
  try {
    const lbTbody = document.getElementById('hostLeaderboardTbody');
    if (lbTbody) {
      let effectiveLeaderboard = (leaderboard && Array.isArray(leaderboard) && leaderboard.length > 0) ? leaderboard : [];
      if (effectiveLeaderboard.length === 0) {
        const teamsRoster = state.allTeamsList || Object.values(state.teams || {}) || [];
        if (teamsRoster.length > 0) {
          const startCash = Number((state.gameState && state.gameState.startingCash) || 500000);
          effectiveLeaderboard = teamsRoster.map((t, idx) => ({
            id: t.id || `team_${ idx + 1 } `,
            name: t.name || `Team ${ idx + 1 } `,
            members: t.members || '—',
            cash: Number(t.cash !== undefined ? t.cash : startCash),
            holdingsValue: Number(t.holdingsValue || 0),
            netWorth: Number(t.netWorth !== undefined ? t.netWorth : (t.cash !== undefined ? t.cash : startCash)),
            pnlPct: Number(t.pnlPct || 0),
            tradeCount: Number(t.tradeCount || 0)
          }));
        }
      }

      if (effectiveLeaderboard && effectiveLeaderboard.length > 0) {
        lbTbody.innerHTML = effectiveLeaderboard.map((t, idx) => {
          const isUp = (t.pnlPct || 0) >= 0;
          return `
            <tr style="border-bottom: 1px solid var(--subtle-border);">
              <td style="padding: 10px 8px; font-weight: 800; color: var(--champagne-accent);">#${idx + 1}</td>
              <td style="padding: 10px 8px; font-weight: 700; color: var(--text-forest);">${escapeHtml(t.name)}</td>
              <td style="padding: 10px 8px; color: var(--text-muted); font-size: 11px;">${escapeHtml(t.members || '—')}</td>
              <td style="padding: 10px 8px; text-align: right;">${formatINR(t.cash)}</td>
              <td style="padding: 10px 8px; text-align: right;">${formatINR(t.holdingsValue)}</td>
              <td style="padding: 10px 8px; text-align: right; font-weight: 800; color: var(--text-forest);">${formatINR(t.netWorth)}</td>
              <td style="padding: 10px 8px; text-align: right; font-weight: 700;" class="${isUp ? 'price-up' : 'price-down'}">
                ${isUp ? '+' : ''}${(t.pnlPct || 0).toFixed(2)}%
              </td>
              <td style="padding: 10px 8px; text-align: center; font-weight: 700;">${t.tradeCount || 0}</td>
            </tr>
          `;
        }).join('');
      } else {
        lbTbody.innerHTML = `
          <tr>
            <td colspan="8" style="padding: 24px; text-align: center; color: var(--text-muted);">
              <div style="font-size: 24px; margin-bottom: 4px;">🏆</div>
              <div style="font-weight: 700; font-size: 13px; color: var(--text-forest);">No teams loaded on the championship roster yet.</div>
              <div style="font-size: 11px; margin-top: 2px;">Configure teams in Event Setup to populate rankings.</div>
            </td>
          </tr>
        `;
      }
    }
  } catch (err) {
    console.error('[HOST LEADERBOARD RENDER ERROR]', err);
  }

  // 4. Render Trade Stream Table (always render when element exists)
  try {
    const tradesTbody = document.getElementById('hostRecentTradesTbody');
    if (tradesTbody) {
      if (recentTrades && recentTrades.length > 0) {
        tradesTbody.innerHTML = recentTrades.map((tr) => `
          <tr style="border-bottom: 1px solid var(--subtle-border);">
            <td style="padding: 8px;">#${tr.seq}</td>
            <td style="padding: 8px; color: var(--text-muted); font-size: 11px;">${tr.timestamp}</td>
            <td style="padding: 8px; font-weight: 700; color: var(--text-forest);">${escapeHtml(tr.teamName)}</td>
            <td style="padding: 8px;"><span class="badge ${tr.type === 'BUY' ? 'badge-active' : 'badge-paused'}" style="font-size: 9px; padding: 2px 6px;">${tr.type}</span></td>
            <td style="padding: 8px; font-weight: 800; color: var(--champagne-accent);">${tr.ticker}</td>
            <td style="padding: 8px; text-align: right; font-weight: 700;">${tr.quantity}</td>
            <td style="padding: 8px; text-align: right;">₹${tr.price.toFixed(2)}</td>
            <td style="padding: 8px; text-align: right; font-weight: 700;">₹${tr.grossValue.toFixed(2)}</td>
            <td style="padding: 8px; text-align: right; color: var(--text-muted);">₹${tr.fee.toFixed(2)}</td>
            <td style="padding: 8px; text-align: right; font-weight: 800;">₹${tr.cashAfter.toFixed(2)}</td>
          </tr>
        `).join('');
      } else {
        tradesTbody.innerHTML = `
          <tr>
            <td colspan="10" style="padding: 24px; text-align: center; color: var(--text-muted);">
              <div style="font-size: 24px; margin-bottom: 4px;">⚡</div>
              <div style="font-weight: 700; font-size: 13px; color: var(--text-forest);">Awaiting first market order execution.</div>
              <div style="font-size: 11px; margin-top: 2px;">Orders submitted by trading desks will stream here in real-time.</div>
            </td>
          </tr>
        `;
      }
    }
  } catch (err) {
    console.error('[HOST RECENT TRADES RENDER ERROR]', err);
  }
}

// Host Matrix Actions & Singular Air Traffic Control (ATC) Operations
let hostSelectedPauseMode = 'VISIBLE_FROZEN';
let lastPauseActionTime = 0;

function hostSelectOrSwitchPauseMode(mode = 'VISIBLE_FROZEN') {
  hostSelectedPauseMode = mode;
  const btnSoft = document.getElementById('btnModeSelectSoft');
  const btnBlackout = document.getElementById('btnMarketPauseBlackout');

  if (btnSoft && btnBlackout) {
    if (mode === 'BLACKOUT') {
      btnSoft.classList.remove('active-soft');
      btnBlackout.classList.add('active-blackout');
    } else {
      btnSoft.classList.add('active-soft');
      btnBlackout.classList.remove('active-blackout');
    }
  }

  // Update button text if currently visible in LIVE mode
  const btnPause = document.getElementById('btnMarketPauseSoft');
  if (btnPause && !btnPause.classList.contains('hidden')) {
    btnPause.textContent = mode === 'BLACKOUT' ? '🕶️ Pause Market (Blackout)' : '⏸ Pause Market (Visible)';
  }

  // If already paused, switch pause mode live in real-time on server and client!
  const gs = latestState?.gameState;
  if (gs && gs.isPaused) {
    hostPauseMarket(mode);
  }
}

function hostExecuteSingularPause() {
  hostPauseMarket(hostSelectedPauseMode || 'VISIBLE_FROZEN');
}

function hostPauseMarket(mode = 'VISIBLE_FROZEN') {
  if (!ws || !sessionToken) return;
  const gs = latestState?.gameState;
  if (gs && (gs.status === 'DAY_COMPLETED' || gs.isConcluded)) {
    showOrderToast(`Cannot pause: Day ${ gs.currentDay || 1 } has already concluded.`, false);
    return;
  }
  if (gs && gs.isPaused) {
    // If the requested mode is different from current pauseMode, allow switching live!
    if (mode && mode !== gs.pauseMode) {
      ws.send(JSON.stringify({ action: 'HOST_SET_PAUSE_MODE', session_token: sessionToken, pauseMode: mode }));
      if (latestState && latestState.gameState) {
        latestState.gameState.pauseMode = mode;
        if (typeof syncHostSingularActionBar === 'function') syncHostSingularActionBar(latestState);
        if (typeof syncRoleOverlays === 'function') syncRoleOverlays(currentRole, latestState.gameState);
      }
      showOrderToast(mode === 'BLACKOUT' ? '🕶️ Switched to Blackout Pause (screens hidden)' : '❄️ Switched to Soft Pause (prices visible)', true);
      return;
    }
    showOrderToast('Trading is already paused. Resume trading when you are ready.', false);
    return;
  }
  const btn = mode === 'BLACKOUT' ? document.getElementById('btnMarketPauseBlackout') : document.getElementById('btnMarketPauseSoft');
  if (btn && btn.disabled) return;
  if (Date.now() - lastPauseActionTime < 400) return;
  lastPauseActionTime = Date.now();
  if (btn) applyActionContractLock(btn, mode === 'BLACKOUT' ? 'Blackout...' : 'Pausing...');
  ws.send(JSON.stringify({ action: 'HOST_PAUSE', session_token: sessionToken, pauseMode: mode }));
}

let lastResumeActionTime = 0;
function hostResumeMarket() {
  if (!ws || !sessionToken) return;
  const gs = latestState?.gameState;
  if (gs && (gs.status === 'DAY_COMPLETED' || gs.isConcluded)) {
    showOrderToast(`Day ${ gs.currentDay || 1 } has ended.Trading cannot be resumed.Review the results and prepare the next day.`, false);
    return;
  }
  if (gs && !gs.isPaused && gs.status === 'LIVE') {
    showOrderToast('Trading is already active. Market is running live.', false);
    return;
  }
  const btn = document.getElementById('btnMarketResume');
  if (btn && btn.disabled) return;
  if (Date.now() - lastResumeActionTime < 400) return;
  lastResumeActionTime = Date.now();
  if (btn) applyActionContractLock(btn, 'Resuming (3-2-1)...');
  ws.send(JSON.stringify({ action: 'HOST_RESUME_COUNTDOWN', session_token: sessionToken }));
}

function syncHostSingularActionBar(state) {
  const gs = (state && state.gameState) || latestState?.gameState;
  if (!gs) return;
  syncHostProgressiveDisclosure(gs);
}


function renderHostDynamicFlowStepper(gs) {
  if (!gs) return;
  const day = gs.currentDay || 1;
  const total = gs.totalDays || 3;
  const isConcluded = !!(gs.isConcluded || (day >= total && gs.elapsedSeconds >= (gs.dayDurationSeconds || 1800)));
  const isWinnerActive = !!(gs.presentationState?.active || gs.projectorState?.isWinnerActive || gs.status === 'WINNER_ANNOUNCEMENT');
  const isScheduled = gs.status === 'SCHEDULED';
  const isPre = day === 1 && (isScheduled || gs.status === 'PRE_EVENT_COUNTDOWN' || (gs.elapsedSeconds === 0 && gs.status !== 'LIVE'));

  const dynamicStepsContainer = document.getElementById('hostDynamicFlowSteps');
  if (dynamicStepsContainer) {
    let html = '';
    html += `<span class="flow-step-pill ${isPre ? 'active' : 'completed'}">Pre-Event</span>`;
    html += `<span style="color: var(--text-muted); font-size: 11px;">➔</span>`;
    for (let i = 1; i <= total; i++) {
      let cls = 'flow-step-pill';
      if (i < day) cls += ' completed';
      else if (i === day) {
        if (gs.status === 'DAY_COMPLETED' || isConcluded) cls += ' completed';
        else if (isPre) cls = 'flow-step-pill';
        else cls += ' active';
      }
      html += `<span class="${cls}">Day ${i}</span>`;
      html += `<span style="color: var(--text-muted); font-size: 11px;">➔</span>`;
    }
    html += `<span class="flow-step-pill ${isWinnerActive || isConcluded ? 'active' : ''}">🏆 Winner Reveal</span>`;
    dynamicStepsContainer.innerHTML = html;
  }

  const pPre = document.getElementById('flowStepPre');
  const pD1 = document.getElementById('flowStepDay1');
  const pD2 = document.getElementById('flowStepDay2');
  const pD3 = document.getElementById('flowStepDay3');
  const pRev = document.getElementById('flowStepReveal');

  if (pPre) pPre.className = `flow-step-pill ${isPre ? 'active' : 'completed'}`;
  if (pD1) {
    if (day === 1 && !isConcluded && !isPre) pD1.className = 'flow-step-pill active';
    else if (day > 1 || isConcluded) pD1.className = 'flow-step-pill completed';
    else pD1.className = 'flow-step-pill';
  }
  if (pD2) {
    if (day === 2 && !isConcluded) pD2.className = 'flow-step-pill active';
    else if (day > 2 || isConcluded) pD2.className = 'flow-step-pill completed';
    else pD2.className = 'flow-step-pill';
  }
  if (pD3) {
    if (day >= 3 && !isConcluded) pD3.className = 'flow-step-pill active';
    else if (isConcluded) pD3.className = 'flow-step-pill completed';
    else pD3.className = 'flow-step-pill';
  }
  if (pRev) {
    if (isConcluded || isWinnerActive) pRev.className = 'flow-step-pill active';
    else pRev.className = 'flow-step-pill';
  }
}
window.renderHostDynamicFlowStepper = renderHostDynamicFlowStepper;
window.openFullResetModal = openResetChampionshipModal;

function syncHostProgressiveDisclosure(gs) {
  if (!gs) return;

  const isLocked = !!(gs.configLocked || gs.isEventLocked);
  const day = gs.currentDay || 1;
  const total = gs.totalDays || 3;
  const elapsed = gs.elapsedSeconds || 0;
  const dur = gs.dayDurationSeconds || 1800;
  const remSec = Math.max(0, dur - elapsed);

  // Update Dynamic Flow Stepper Steps
  try {
    if (typeof renderHostDynamicFlowStepper === 'function') {
      renderHostDynamicFlowStepper(gs);
    }
  } catch (errStepper) {
    console.warn('[FLOW STEPPER WARN]', errStepper);
  }

  // Update Telemetry Header Labels
  const badge = document.getElementById('marketOpsLiveBadge');
  const dayText = document.getElementById('atcDayText');
  const timerLabel = document.getElementById('atcTimerLabel');
  const timerVal = document.getElementById('atcTimerValue');
  const modeText = document.getElementById('atcFloorModeText');
  const stageTitle = document.getElementById('flowStageTitle');
  const stageSub = document.getElementById('flowStageSub');

  if (dayText) dayText.textContent = `DAY ${ day } / ${total}`;
    if (timerLabel) {
      timerLabel.textContent = gs.status === 'LIVE' ? 'TIME REMAINING' : (gs.status === 'PAUSED' ? 'FROZEN CLOCK' : 'SESSION CLOCK');
    }
    if (timerVal) timerVal.textContent = formatMMSS(remSec);
    if (modeText) {
      modeText.textContent = gs.status === 'PAUSED'
        ? (gs.pauseMode === 'BLACKOUT' ? 'BLACKOUT' : gs.pauseMode === 'EMERGENCY_HALT' ? 'EMERGENCY' : 'SOFT FREEZE')
        : (gs.status === 'LIVE' ? 'LIVE FLOOR' : gs.status);
    }

    const btnResume = document.getElementById('btnMarketResume');
    const btnPause = document.getElementById('btnMarketPauseSoft');
    const modeSelector = document.getElementById('atcPauseModeSelector');
    const btnModeSoft = document.getElementById('btnModeSelectSoft');
    const btnModeBlackout = document.getElementById('btnMarketPauseBlackout');
    const btnSchedule = document.getElementById('btnFlowScheduleAction');
    const btnCancelSched = document.getElementById('btnFlowCancelSchedule');
    const btnConclude = document.getElementById('btnMarketCloseSession');
    const btnAddDay = document.getElementById('btnAtcAddDay');
    const btnEmergency = document.getElementById('btnEmergencyStopTrigger');
    // btnAtcDraftJump removed — element deleted from DOM
    const ceremonyBar = document.getElementById('hostCeremonyDirectorBar');


    // Update Smart Autopilot Directive Banner
    const guideDirective = document.getElementById('hostGuidedFlowDirective');
    if (guideDirective) {
      if (!isLocked) {
        guideDirective.innerHTML = '👉 <span><strong>STEP 1:</strong> Review Event Setup in Hub 2 below. Click <strong>"Confirm & Lock Event Setup"</strong> to arm the floor.</span>';
        guideDirective.style.background = '#EFF6FF'; guideDirective.style.borderColor = '#BFDBFE'; guideDirective.style.color = '#1E40AF';
      } else if (gs.status === 'STANDBY') {
        guideDirective.innerHTML = '👉 <span><strong>STEP 2:</strong> Floor is armed & ready! When participants are ready, click <strong>"▶ Start Day ' + day + ' (3-2-1)"</strong>.</span>';
        guideDirective.style.background = '#FEF3C7'; guideDirective.style.borderColor = '#FDE68A'; guideDirective.style.color = '#92400E';
      } else if (gs.status === 'SCHEDULED') {
        guideDirective.innerHTML = '⏱️ <span><strong>EVENT SCHEDULED:</strong> Countdown timer armed. Floor opens automatically at scheduled start time (or click <strong>"▶ Start Now"</strong>).</span>';
        guideDirective.style.background = '#EFF6FF'; guideDirective.style.borderColor = '#BFDBFE'; guideDirective.style.color = '#1E40AF';
      } else if (gs.isConcluded || gs.status === 'CHAMPIONSHIP_CONCLUDED' || gs.status === 'WINNER_ANNOUNCEMENT') {
        guideDirective.innerHTML = '🏆 <span><strong>CHAMPIONSHIP CONCLUDED:</strong> Final results locked! Use <strong>"Stage Winner Presentation"</strong> or export audited reports.</span>';
        guideDirective.style.background = '#FEF3C7'; guideDirective.style.borderColor = '#FDE68A'; guideDirective.style.color = '#92400E';
      } else if (gs.status === 'COUNTDOWN') {
        guideDirective.innerHTML = '🔔 <span>Resuming in 3-2-1... Market opening bell is sounding!</span>';
        guideDirective.style.background = '#ECFDF5'; guideDirective.style.borderColor = '#A7F3D0'; guideDirective.style.color = '#065F46';
      } else if (gs.status === 'LIVE' && !gs.isPaused) {
        guideDirective.innerHTML = '🟢 <span><strong>FLOOR IS LIVE:</strong> Trading active. Click <strong>"Pause"</strong> to broadcast breaking news, or <strong>"Conclude Day"</strong> when timer expires.</span>';
        guideDirective.style.background = '#F0FDF4'; guideDirective.style.borderColor = '#BBF7D0'; guideDirective.style.color = '#15803D';
      } else if (gs.status === 'PAUSED' || gs.isPaused) {
        guideDirective.innerHTML = '⏸️ <span><strong>MARKET PAUSED:</strong> Trading is frozen. When ready to resume, click <strong>"▶ Resume Market (3-2-1)"</strong>.</span>';
        guideDirective.style.background = '#FEF2F2'; guideDirective.style.borderColor = '#FECACA'; guideDirective.style.color = '#B91C1C';
      } else if (gs.status === 'DAY_COMPLETED') {
        if (day < total) {
          guideDirective.innerHTML = '🔔 <span><strong>DAY ' + day + ' CONCLUDED:</strong> Standings verified. Click <strong>"⏭️ Prepare Day ' + (day + 1) + '"</strong> to roll over portfolios.</span>';
          guideDirective.style.background = '#EFF6FF'; guideDirective.style.borderColor = '#BFDBFE'; guideDirective.style.color = '#1E40AF';
        } else {
          guideDirective.innerHTML = '🏆 <span><strong>CHAMPIONSHIP CONCLUDED:</strong> Final results locked! Click <strong>"Stage Winner Presentation"</strong> to reveal winners on stage.</span>';
          guideDirective.style.background = '#FEF3C7'; guideDirective.style.borderColor = '#FDE68A'; guideDirective.style.color = '#92400E';
        }
      }
    }

    // Helper to hide all optional buttons first, then show ONLY what is needed for the current step
    [btnResume, btnPause, btnModeBlackout, modeSelector, btnSchedule, btnCancelSched, btnConclude, btnAddDay, btnEmergency].forEach((el) => {
      if (el) el.classList.add('hidden');
    });

    // Ceremony Director Bar visibility
    if (ceremonyBar) {
      if (gs.status === 'WINNER_ANNOUNCEMENT') {
        ceremonyBar.classList.remove('hidden');
        const curScene = (gs.presentationState && (gs.presentationState.scene || gs.presentationState.currentScene)) || 'SCENE_INTRO';
        const sceneBtns = ceremonyBar.querySelectorAll('[data-ceremony-scene]');
        sceneBtns.forEach((b) => {
          if (b.getAttribute('data-ceremony-scene') === curScene) {
            b.style.background = '#F59E0B';
            b.style.color = '#000000';
            b.style.fontWeight = '900';
          } else {
            b.style.background = 'transparent';
            b.style.color = '#F5E3A6';
            b.style.fontWeight = '700';
          }
        });
      } else {
        ceremonyBar.classList.add('hidden');
      }
    }

    if (!isLocked) {
      // STEP 1: Setup not locked yet -> Show direct jump to Hub 2
      if (badge) { badge.textContent = '⚙️ DRAFT SETUP'; badge.className = 'badge badge-paused'; }
      if (stageTitle) stageTitle.textContent = 'Event Setup in Progress';
      if (stageSub) stageSub.textContent = 'Complete configuration in Hub 2 to arm market';
    } else if (gs.status === 'STANDBY') {
      // STEP 2: Locked & Standby -> Show [▶ Start Day N (3-2-1)] and [⏱️ Schedule Timer]
      if (badge) { badge.textContent = `⏳ DAY ${day} STANDBY`; badge.className = 'badge badge-champagne'; }
      if (btnResume) {
        btnResume.classList.remove('hidden');
        btnResume.disabled = false;
        btnResume.textContent = `▶ Start Day ${day} (3-2-1)`;
        btnResume.className = 'btn btn-primary';
        btnResume.onclick = () => hostResumeMarket();
      }
      if (btnSchedule) btnSchedule.classList.remove('hidden');
      if (stageTitle) stageTitle.textContent = `Day ${day} Armed & Ready`;
      if (stageSub) stageSub.textContent = 'Awaiting Host Start Command';
    } else if (gs.status === 'SCHEDULED') {
      // STEP 2B: Scheduled Countdown -> Show [▶ Start Now] and [✕ Cancel Schedule]
      if (badge) { badge.textContent = `⏱️ SCHEDULED`; badge.className = 'badge badge-champagne'; }
      if (btnResume) {
        btnResume.classList.remove('hidden');
        btnResume.disabled = false;
        btnResume.textContent = `▶ Start Day ${day} Now`;
        btnResume.className = 'btn btn-primary';
        btnResume.onclick = () => hostResumeMarket();
      }
      if (btnCancelSched) btnCancelSched.classList.remove('hidden');
      if (stageTitle) stageTitle.textContent = 'Opening Bell Scheduled';
      if (stageSub) stageSub.textContent = 'Automatic countdown active';
    } else if (gs.status === 'COUNTDOWN') {
      // STEP 2C: Resuming Countdown Active (3-2-1)
      if (badge) { badge.textContent = '🔔 STARTING (3-2-1)...'; badge.className = 'badge badge-active'; }
      if (btnResume) {
        btnResume.classList.remove('hidden');
        btnResume.disabled = true;
        btnResume.textContent = '🔔 Resuming in 3-2-1...';
        btnResume.className = 'btn btn-primary';
      }
      if (btnEmergency) btnEmergency.classList.remove('hidden');
      if (stageTitle) stageTitle.textContent = 'Floor Opening Imminent';
      if (stageSub) stageSub.textContent = 'Synchronizing client terminals';
    } else if (gs.status === 'LIVE' && !gs.isPaused) {
      // STEP 3: LIVE TRADING -> Direct Choice Pause Actions (Zero Duplication)
      if (badge) { badge.textContent = `🟢 LIVE • DAY ${day}/${total}`; badge.className = 'badge badge-active'; }
      if (btnPause) {
        btnPause.classList.remove('hidden');
        btnPause.disabled = false;
        btnPause.textContent = '⏸ Pause (Soft Freeze)';
        btnPause.onclick = () => hostPauseMarket('VISIBLE_FROZEN');
      }
      if (btnModeBlackout) {
        btnModeBlackout.classList.remove('hidden');
        btnModeBlackout.disabled = false;
        btnModeBlackout.textContent = '🕶️ Blackout Pause';
        btnModeBlackout.onclick = () => hostPauseMarket('BLACKOUT');
      }
      if (btnConclude) {
        btnConclude.classList.remove('hidden');
        btnConclude.disabled = false;
        btnConclude.textContent = `🔔 Conclude Day ${day}`;
        btnConclude.className = 'btn btn-outline';
        btnConclude.style.borderColor = '#14352B';
        btnConclude.style.color = '#14352B';
        btnConclude.onclick = () => openConcludeDayModal();
      }
      if (btnEmergency) btnEmergency.classList.remove('hidden');
      if (stageTitle) stageTitle.textContent = `Day ${day} Live Trading`;
      if (stageSub) stageSub.textContent = 'Floor open & active';
    } else if (gs.status === 'PAUSED' || (gs.isPaused && isLocked && gs.status !== 'STANDBY' && gs.status !== 'SCHEDULED' && gs.status !== 'DAY_COMPLETED' && !gs.isConcluded)) {
      // STEP 4: PAUSED -> Show [▶ Resume Market (3-2-1)] + Direct 1-Click Mode Switcher
      const isBlk = gs.pauseMode === 'BLACKOUT' || gs.pauseMode === 'EMERGENCY_HALT';
      if (badge) {
        badge.textContent = isBlk ? '🕶️ PAUSED (BLACKOUT)' : '⏸️ PAUSED (SOFT FREEZE)';
        badge.className = 'badge badge-paused';
      }
      if (btnResume) {
        btnResume.classList.remove('hidden');
        btnResume.disabled = false;
        btnResume.textContent = '▶ Resume Market (3-2-1)';
        btnResume.className = 'btn btn-primary';
        btnResume.onclick = () => hostResumeMarket();
      }
      if (isBlk) {
        if (btnPause) {
          btnPause.classList.remove('hidden');
          btnPause.disabled = false;
          btnPause.textContent = 'Switch to ❄️ Soft Freeze';
          btnPause.onclick = () => hostSelectOrSwitchPauseMode('VISIBLE_FROZEN');
        }
      } else {
        if (btnModeBlackout) {
          btnModeBlackout.classList.remove('hidden');
          btnModeBlackout.disabled = false;
          btnModeBlackout.textContent = 'Switch to 🕶️ Blackout';
          btnModeBlackout.onclick = () => hostSelectOrSwitchPauseMode('BLACKOUT');
        }
      }
      if (btnConclude) {
        btnConclude.classList.remove('hidden');
        btnConclude.disabled = false;
        btnConclude.textContent = `🔔 Conclude Day ${day}`;
        btnConclude.className = 'btn btn-outline';
        btnConclude.style.borderColor = '#14352B';
        btnConclude.style.color = '#14352B';
        btnConclude.onclick = () => openConcludeDayModal();
      }
      if (stageTitle) stageTitle.textContent = isBlk ? 'Market Blackout Paused' : 'Market Soft Frozen';
      if (stageSub) stageSub.textContent = 'Hit Resume (3-2-1) to continue';
    } else if (gs.status === 'DAY_COMPLETED') {
      // STEP 5: DAY CONCLUDED -> Show [⏭️ Prepare Day X+1 (Roll Over Portfolios)] (or [🏆 1. Finalize Official Championship Audit])
      if (badge) { badge.textContent = `🔔 DAY ${day} COMPLETED`; badge.className = 'badge badge-champagne'; }
      if (btnConclude) {
        btnConclude.classList.remove('hidden');
        btnConclude.disabled = false;
        if (day < total) {
          btnConclude.textContent = `⏭️ Prepare Day ${day + 1} (Roll Over Portfolios) ➔`;
          btnConclude.className = 'btn btn-primary';
          btnConclude.style.background = 'var(--price-up)';
          btnConclude.style.borderColor = 'var(--price-up)';
          btnConclude.style.color = '#FFFFFF';
          btnConclude.onclick = () => openStartNextDayModal();
        } else {
          btnConclude.textContent = '🏆 1. Finalize Official Championship Audit ➔';
          btnConclude.className = 'btn btn-champagne';
          btnConclude.style.background = '';
          btnConclude.style.borderColor = '';
          btnConclude.style.color = '';
          btnConclude.onclick = () => openFinishEventModal();
        }
      }
      if (btnAddDay) btnAddDay.classList.remove('hidden');
      if (stageTitle) stageTitle.textContent = `Day ${day} Audited & Concluded`;
      if (stageSub) stageSub.textContent = day < total ? `Ready to rollover into Day ${day + 1}` : 'Ready for final championship audit';
    } else if (gs.isConcluded || gs.status === 'CHAMPIONSHIP_CONCLUDED' || gs.status === 'WINNER_ANNOUNCEMENT') {
      // STEP 6: GRAND FINALE CEREMONY
      if (badge) { badge.textContent = '👑 GRAND FINALE'; badge.className = 'badge badge-champagne'; }
      if (btnConclude) {
        btnConclude.classList.remove('hidden');
        btnConclude.disabled = false;
        if (gs.status === 'WINNER_ANNOUNCEMENT') {
          btnConclude.textContent = '👑 Winner Ceremony in Progress on Projector ➔';
          btnConclude.className = 'btn btn-champagne';
          btnConclude.onclick = () => switchHostTab('stage');
        } else {
          btnConclude.textContent = '👑 2. Launch Auditorium Winner Ceremony on Projector ➔';
          btnConclude.className = 'btn btn-champagne';
          btnConclude.style.background = '';
          btnConclude.style.borderColor = '';
          btnConclude.onclick = () => hostStartWinnerPresentation();
        }
      }
      if (stageTitle) stageTitle.textContent = 'Championship Finalized';
      if (stageSub) stageSub.textContent = 'Auditorium Ceremony Active';
    }
  }

  function hostCancelSchedule() {
    if (!ws || !sessionToken || currentRole !== 'HOST') return;
    showInlineConfirmToast(
      'Cancel the scheduled countdown and return to Standby?',
      () => {
        ws.send(JSON.stringify({ action: 'HOST_CANCEL_SCHEDULE', session_token: sessionToken }));
        showOrderToast('Scheduled timer cancelled. Event returned to Standby.', true);
      },
      'Cancel Schedule',
      'Keep'
    );
  }

  function hostCancelScheduleAndEditSetup() {
    if (!ws || ws.readyState !== WebSocket.OPEN || !sessionToken || currentRole !== 'HOST') return;
    const btn = document.getElementById('btnHostCancelAndEditSetup');
    if (btn && typeof applyActionContractLock === 'function') {
      applyActionContractLock(btn, 'Cancelling...');
    }
    playInstitutionalSound('btn_danger_action');
    ws.send(JSON.stringify({ action: 'HOST_CANCEL_SCHEDULE', session_token: sessionToken }));
    const gs = latestState && latestState.gameState;
    if (!gs || ((gs.currentDay || 1) === 1 && (gs.elapsedSeconds || 0) === 0)) {
      setTimeout(() => {
        if (ws && ws.readyState === WebSocket.OPEN && sessionToken) {
          ws.send(JSON.stringify({ action: 'HOST_UNLOCK_EVENT_CONFIG', session_token: sessionToken }));
        }
        switchHostTab('setup');
        showOrderToast('Timer cancelled & setup unlocked. You can now edit event settings.', true);
      }, 150);
    } else {
      switchHostTab('setup');
      showOrderToast('Scheduled timer cancelled. Returned to Standby.', true);
    }
  }
  window.hostCancelScheduleAndEditSetup = hostCancelScheduleAndEditSetup;

  function hostNextDay() {
    if (!ws || !sessionToken) return;
    // Used for direct calls; handleFlowPrimaryAction uses hostConcludeAndAdvanceDay
    ws.send(JSON.stringify({ action: 'HOST_NEXT_DAY', session_token: sessionToken }));
  }

  function hostTriggerNews(event_id) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({ action: 'HOST_TRIGGER_NEWS', session_token: sessionToken, event_id }));
  }

  function hostUnhaltStock(ticker) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({ action: 'HOST_UNHALT_STOCK', session_token: sessionToken, ticker }));
  }

  function hostSwitchScenario(mode) {
    if (!ws || !sessionToken) return;
    showInlineConfirmToast(
      `Switch scenario mode to ${mode.toUpperCase()}? This resets the market engine.`,
      () => ws.send(JSON.stringify({ action: 'HOST_SWITCH_SCENARIO', session_token: sessionToken, mode })),
      'Switch',
      'Cancel'
    );
  }

  function hostConcludeChampionship() {
    if (!ws || !sessionToken) return;
    // Finalize last day first, then pause the market as concluded
    ws.send(JSON.stringify({ action: 'HOST_FINALIZE_DAY', session_token: sessionToken }));
    setTimeout(() => {
      ws.send(JSON.stringify({ action: 'HOST_CONCLUDE_CHAMPIONSHIP', session_token: sessionToken }));
      showOrderToast('🏆 Championship concluded! Launching winner ceremony...', true);
      setTimeout(() => hostStartWinnerPresentation(), 800);
    }, 600);
  }

  // ==========================================
  // 8. SHARE UNIVERSE MANAGEMENT CONTROLLERS
  // ==========================================
  function renderHostUniverseView(universe) {
    if (!universe) return;
    const total = universe.length;
    const activeCount = universe.filter((c) => c.isEnabled !== false).length;
    const disabledCount = total - activeCount;
    const sectorsSet = new Set(universe.map((c) => c.sector));

    const statTotal = document.getElementById('universeStatTotal');
    const statActive = document.getElementById('universeStatActive');
    const statDisabled = document.getElementById('universeStatDisabled');
    const statSectors = document.getElementById('universeStatSectors');

    if (statTotal) statTotal.textContent = total;
    if (statActive) statActive.textContent = activeCount;
    if (statDisabled) statDisabled.textContent = disabledCount;
    if (statSectors) statSectors.textContent = sectorsSet.size;

    const tbody = document.getElementById('hostUniverseTbody');
    if (!tbody) return;

    tbody.innerHTML = universe.map((c) => {
      const isEnabled = c.isEnabled !== false;
      const currentPrice = c.currentPrice !== undefined ? c.currentPrice : c.base_price;
      const basePrice = c.base_price !== undefined ? c.base_price : currentPrice;
      const vol = c.volatility_factor || 0.004;
      const beta = c.beta || 1.0;

      return `
      <tr style="border-bottom: 1px solid var(--subtle-border); ${!isEnabled ? 'opacity: 0.6; background-color: rgba(0,0,0,0.02);' : ''}">
        <td style="padding: 8px; font-weight: 800; color: var(--text-forest);">${c.ticker}</td>
        <td style="padding: 8px;">
          <div style="font-weight: 600;">${c.name}</div>
          ${c.fundamentals && c.fundamentals.summary ? `<div style="font-size: 11px; color: var(--text-muted); max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${c.fundamentals.summary}</div>` : ''}
        </td>
        <td style="padding: 8px;">
          <span class="badge" style="background-color: var(--surface-cream); border: 1px solid var(--subtle-border); font-size: 10px;">${c.sector}</span>
        </td>
        <td style="padding: 8px; text-align: right; font-weight: 600;">₹${basePrice.toFixed(2)}</td>
        <td style="padding: 8px; text-align: right; font-weight: 700;">₹${currentPrice.toFixed(2)}</td>
        <td style="padding: 8px; text-align: center;">
          <button onclick="toggleShareActive('${c.ticker}')" class="badge ${isEnabled ? 'badge-active' : 'badge-paused'}" style="cursor: pointer; border: none; font-size: 11px; padding: 4px 8px;" title="Click to ${isEnabled ? 'disable and exclude' : 'enable and include'}">
            ${isEnabled ? '● Active in Market' : '○ Disabled'}
          </button>
        </td>
        <td style="padding: 8px; text-align: center;">
          <div style="display: flex; gap: 4px; justify-content: center;">
            <button onclick="openShareEditorModal('${c.ticker}')" class="btn btn-outline" style="padding: 2px 6px; font-size: 10px;" title="Edit share details">✏️</button>
            <button onclick="duplicateShare('${c.ticker}')" class="btn btn-outline" style="padding: 2px 6px; font-size: 10px;" title="Duplicate as template">📋</button>
            <button onclick="deleteShare('${c.ticker}')" class="btn btn-outline" style="padding: 2px 6px; font-size: 10px; color: var(--error-red); border-color: var(--error-border);" title="Delete share">🗑️</button>
          </div>
        </td>
      </tr>
    `;
    }).join('');
  }

  function toggleShareActive(ticker) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({ action: 'HOST_TOGGLE_SHARE', session_token: sessionToken, ticker }));
  }

  // Terminal Launcher & Logins Manager (v4.0 BUG-11 dynamic teams)
  function renderHostLauncherTab(state) {
    const tbody = document.getElementById('hostLauncherTbody');
    if (!tbody) return;

    const teamsList = (Array.isArray(state.allTeamsList) && state.allTeamsList.length > 0)
      ? state.allTeamsList
      : (Array.isArray(state.teams) ? state.teams : Object.values(state.teams || {}));

    const rows = teamsList.map((t, idx) => {
      const slot = idx + 1;
      const username = t.username || `team${slot}`;
      const password = t.password || `trade${slot}00`;
      const teamName = t.name || `Team ${slot}`;
      const members = t.members || '—';

      return `
      <tr style="border-bottom: 1px solid var(--subtle-border);">
        <td style="padding: 8px; font-weight: 700; color: var(--champagne-accent);">Desk #${slot}</td>
        <td style="padding: 8px; font-weight: 700; color: var(--text-forest);">${escapeHtml(teamName)}</td>
        <td style="padding: 8px; font-family: var(--font-sans); color: var(--text-muted); font-size: 11px;">${escapeHtml(members)}</td>
        <td style="padding: 8px; font-weight: 800; color: #1E40AF;">${escapeHtml(username)}</td>
        <td style="padding: 8px; color: var(--text-charcoal); background-color: var(--surface-cream); border-radius: 4px;">${escapeHtml(password)}</td>
      </tr>
    `;
    });

    tbody.innerHTML = rows.join('');
  }

  function openTerminalTab(path) {
    // Always open the base URL — new tab requires fresh login
    window.open('/', '_blank');
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showOrderToast('✓ Copied to clipboard!', true);
      }).catch(() => {
        prompt('Copy this link:', text);
      });
    } else {
      prompt('Copy this link:', text);
    }
  }

  function copyAllCredentialsToClipboard() {
    const origin = window.location.origin;
    const state = latestState || {};
    const teamsList = (Array.isArray(state.allTeamsList) && state.allTeamsList.length > 0)
      ? state.allTeamsList
      : (Array.isArray(state.teams) ? state.teams : Object.values(state.teams || {}));

    let text = `==========================================================\n`;
    text += `THE TRADING FLOOR CHAMPIONSHIP — TERMINAL CREDENTIALS\n`;
    text += `==========================================================\n\n`;
    text += `[HOST MASTER CONTROL]\nURL: ${origin}/\nUsername: host\nPassword: host\n\n`;
    text += `[AUDITORIUM STAGE PROJECTOR]\nURL: ${origin}/\nUsername: projector\nPassword: screen\n\n`;
    text += `[TRADER TERMINALS (${teamsList.length} TEAMS)]\n`;
    teamsList.forEach((t, idx) => {
      const slot = idx + 1;
      const u = t.username || `team${slot}`;
      const p = t.password || `trade${slot}00`;
      text += `${t.name || ('Team ' + slot)}: Username: ${u} | Password: ${p}\n`;
    });
    text += `\nAll terminals: Navigate to ${origin}/ and log in with the credentials above.\n`;

    copyToClipboard(text);
  }

  // ==========================================
  // INTELLIGENT PROJECTOR, COMMENTARY & DAY LIFECYCLE CONTROLLERS
  // ==========================================
  function renderHostProjectorTab(state) {
    const pState = state.projectorState || { mode: 'AUTO_CYCLE', currentScene: 'SCENE_MARKET_BOARD', sceneDurationSeconds: 12 };
    const modeAutoBtn = document.getElementById('btnProjModeAuto');
    const modeFixedBtn = document.getElementById('btnProjModeFixed');
    if (modeAutoBtn && modeFixedBtn) {
      if (pState.mode === 'FIXED_SCREEN') {
        modeAutoBtn.className = 'btn btn-outline';
        modeFixedBtn.className = 'btn btn-sage';
      } else {
        modeAutoBtn.className = 'btn btn-sage';
        modeFixedBtn.className = 'btn btn-outline';
      }
    }

    const durationInput = document.getElementById('hostProjDurationInput');
    if (durationInput && !durationInput.matches(':focus')) {
      durationInput.value = pState.sceneDurationSeconds || 12;
    }

    const sceneBtns = {
      'SCENE_MARKET_BOARD': document.getElementById('btnSceneMarketBoard'),
      'SCENE_INDICES': document.getElementById('btnSceneIndices'),
      'SCENE_STRATEGY': document.getElementById('btnSceneStrategy'),
      'SCENE_LEADERBOARD': document.getElementById('btnSceneLeaderboard'),
      'SCENE_NEWS': document.getElementById('btnSceneNews')
    };

    const active = pState.currentScene || 'SCENE_MARKET_BOARD';
    Object.keys(sceneBtns).forEach((sKey) => {
      const btn = sceneBtns[sKey];
      if (btn) {
        if (sKey === active) {
          btn.style.borderColor = 'var(--champagne-accent)';
          btn.style.background = '#FEF3C7';
          btn.style.fontWeight = '800';
        } else {
          btn.style.borderColor = '';
          btn.style.background = '';
          btn.style.fontWeight = 'normal';
        }
      }
    });
  }

  function renderHostCommentaryTab(state) {
    const listEl = document.getElementById('hostAnchorCommentaryList');
    if (!listEl) return;

    const prompts = state.anchorCommentary || [];
    if (prompts.length === 0) {
      listEl.innerHTML = `
      <div class="cream-panel" style="padding: 24px; text-align: center; color: var(--text-muted);">
        Awaiting live market orders to formulate strategic anchor commentary observations...
      </div>
    `;
      return;
    }

    listEl.innerHTML = prompts.map((item) => {
      let catColor = '#2563EB';
      let catBg = '#EFF6FF';
      if (item.category === 'CONCENTRATION') {
        catColor = '#DC2626';
        catBg = '#FEF2F2';
      } else if (item.category === 'CASH_POSITION') {
        catColor = '#059669';
        catBg = '#ECFDF5';
      } else if (item.category === 'INDEX_MOMENTUM') {
        catColor = '#7C3AED';
        catBg = '#F5F3FF';
      } else if (item.category === 'RANK_MOVEMENT') {
        catColor = '#D97706';
        catBg = '#FFFBEB';
      }

      return `
      <div class="cream-panel" style="padding: 16px; border-left: 4px solid ${catColor}; display: flex; justify-content: space-between; align-items: center; gap: 16px;">
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
            <span class="badge" style="background: ${catBg}; color: ${catColor}; font-size: 10px; font-weight: 800;">
              ${item.category}
            </span>
            <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono);">
              ${item.timestamp ? formatClock12H(item.timestamp, true) : ''}
            </span>
          </div>
          <p style="font-size: 14px; color: var(--text-forest); font-weight: 600; margin: 0; line-height: 1.5;">
            "${item.prompt}"
          </p>
        </div>
        <button onclick="copyToClipboard('${item.prompt.replace(/'/g, "\\'")}')" class="btn btn-outline" style="padding: 6px 12px; font-size: 11px; flex-shrink: 0;" title="Copy for Host/Anchor Speech">
          📋 Copy
        </button>
      </div>
    `;
    }).join('');
  }

  function renderHostDayTab(state) {
    const container = document.getElementById('hostDaySnapshotsContainer');
    if (!container) return;

    const curDay = (state.gameState && state.gameState.currentDay) || 1;
    const totalDays = (state.gameState && state.gameState.totalDays) || 3;
    const snapshots = (state.gameState && state.gameState.dailyLeaderboards) || {};

    let html = `
    <div style="margin-bottom: 20px;">
      <div class="cream-panel" style="padding: 14px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <span style="font-size: 16px; font-weight: 900; color: var(--text-forest);">ACTIVE TOURNAMENT DAY ${curDay} OF ${totalDays}</span>
          <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
            Click 'Finalize Current Day Standings' at the end of each session to freeze the official daily closing snapshot.
          </div>
        </div>
        <span class="badge badge-champagne" style="font-size: 13px; font-weight: 800;">PORTFOLIO MODEL: CONTINUOUS OVERNIGHT</span>
      </div>
    </div>
  `;

    const snapshotKeys = Object.keys(snapshots);
    if (snapshotKeys.length === 0) {
      const activeDay = (latestState && latestState.gameState && latestState.gameState.currentDay) || 1;
      html += `
      <div style="padding: 32px; text-align: center; color: var(--text-muted); border: 2px dashed var(--subtle-border); border-radius: var(--radius-md);">
        No completed daily snapshots finalized yet. Day ${activeDay} is currently in progress.
      </div>
    `;
    } else {
      html += snapshotKeys.map((key) => {
        const snap = snapshots[key];
        return `
        <div class="luxury-card" style="margin-bottom: 20px; padding: 18px; border: 2px solid var(--card-border);">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--subtle-border); padding-bottom: 10px; margin-bottom: 12px;">
            <div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--text-forest); margin: 0;">
                📅 Official Finalized Standings &bull; Day ${snap.day}
              </h3>
              <span style="font-size: 11px; color: var(--text-muted);">Finalized at ${formatClock12H(snap.finalizedAt, true)}</span>
            </div>
            <span class="badge badge-sage" style="font-size: 11px; font-weight: 800;">VERIFIED SNAPSHOT</span>
          </div>
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 12px; text-align: left;">
              <thead>
                <tr style="border-bottom: 1px solid var(--subtle-border); color: var(--text-muted); font-size: 11px; text-transform: uppercase;">
                  <th style="padding: 6px;">Rank</th>
                  <th style="padding: 6px;">Desk Name</th>
                  <th style="padding: 6px; text-align: center;">Rank Delta</th>
                  <th style="padding: 6px; text-align: right;">Day Open Value</th>
                  <th style="padding: 6px; text-align: right;">Day Close Value</th>
                  <th style="padding: 6px; text-align: right;">Daily P&amp;L</th>
                  <th style="padding: 6px; text-align: right;">Daily Return %</th>
                  <th style="padding: 6px; text-align: right;">Cumulative Return %</th>
                </tr>
              </thead>
              <tbody style="font-family: var(--font-mono);">
                ${(snap.rankings || []).map((r) => {
          let deltaBadge = '<span style="color: var(--text-muted);">• 0</span>';
          if (r.rankDelta > 0) deltaBadge = `<span style="color: var(--price-up); font-weight: 800;">▲ +${r.rankDelta}</span>`;
          else if (r.rankDelta < 0) deltaBadge = `<span style="color: var(--price-down); font-weight: 800;">▼ ${r.rankDelta}</span>`;

          const isDailyUp = r.dailyPnl >= 0;
          const isCumUp = r.cumulativeReturnPct >= 0;

          return `
                    <tr style="border-bottom: 1px solid var(--subtle-border);">
                      <td style="padding: 6px; font-weight: 800;">#${r.rank}</td>
                      <td style="padding: 6px; font-family: var(--font-sans); font-weight: 700; color: var(--text-forest);">${r.teamName}</td>
                      <td style="padding: 6px; text-align: center;">${deltaBadge}</td>
                      <td style="padding: 6px; text-align: right;">${formatINR(r.openingPortfolioValue)}</td>
                      <td style="padding: 6px; text-align: right; font-weight: 800;">${formatINR(r.closingPortfolioValue)}</td>
                      <td style="padding: 6px; text-align: right; font-weight: 700;" class="${isDailyUp ? 'price-up' : 'price-down'}">
                        ${isDailyUp ? '+' : ''}${formatINR(r.dailyPnl)}
                      </td>
                      <td style="padding: 6px; text-align: right; font-weight: 700;" class="${isDailyUp ? 'price-up' : 'price-down'}">
                        ${isDailyUp ? '+' : ''}${r.dailyReturnPct.toFixed(2)}%
                      </td>
                      <td style="padding: 6px; text-align: right; font-weight: 800;" class="${isCumUp ? 'price-up' : 'price-down'}">
                        ${isCumUp ? '+' : ''}${r.cumulativeReturnPct.toFixed(2)}%
                      </td>
                    </tr>
                  `;
        }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      }).join('');
    }
    container.innerHTML = html;
  }

  function hostSetProjectorMode(mode) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({
      action: 'HOST_UPDATE_PROJECTOR_MODE',
      session_token: sessionToken,
      mode: mode
    }));
  }

  function hostSetProjectorScene(scene) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({
      action: 'HOST_UPDATE_PROJECTOR_MODE',
      session_token: sessionToken,
      mode: 'FIXED_SCREEN',
      scene: scene
    }));
  }

  function hostSaveProjectorDuration() {
    if (!ws || !sessionToken) return;
    const input = document.getElementById('hostProjDurationInput');
    const dur = input ? parseInt(input.value, 10) : 12;
    ws.send(JSON.stringify({
      action: 'HOST_UPDATE_PROJECTOR_MODE',
      session_token: sessionToken,
      sceneDurationSeconds: dur
    }));
    showOrderToast(`✓ Projector scene duration set to ${dur}s`, true);
  }

  function hostFinalizeDay() {
    if (!ws || !sessionToken) return;
    const day = latestState ? latestState.gameState.currentDay : '';
    showInlineConfirmToast(
      `Finalize Day ${day} standings? This records official closing prices and locks the daily snapshot.`,
      () => {
        ws.send(JSON.stringify({ action: 'HOST_FINALIZE_DAY', session_token: sessionToken }));
        showOrderToast(`✓ Day ${day} finalized! Official snapshot locked.`, true);
      },
      'Finalize Day',
      'Cancel'
    );
  }

  function playDrumrollCue() {
    playInstitutionalSound('winner_drumroll_boom');
    if (ws && ws.readyState === WebSocket.OPEN && sessionToken) {
      ws.send(JSON.stringify({
        action: 'HOST_TRIGGER_AUDIO_CUE',
        session_token: sessionToken,
        cue: 'winner_drumroll_boom'
      }));
    }
    showOrderToast('🥁 Dramatic drumroll cue broadcast to Hall PA Audio Console.', true);
  }
  window.playDrumrollCue = playDrumrollCue;

  function hostExitWinnerPresentation() {
    if (!ws || !sessionToken) return;
    const btn = document.getElementById('hostDismissPodium');
    if (btn && btn.disabled) return;
    if (btn) applyActionContractLock(btn, 'Closing Ceremony...');
    ws.send(JSON.stringify({
      action: 'HOST_EXIT_WINNER_PRESENTATION',
      session_token: sessionToken
    }));
    showOrderToast('✓ Exited winner presentation mode. Restored live market cycle.', true);
  }

  function openShareEditorModal(ticker) {
    const modal = document.getElementById('shareEditorModal');
    if (!modal) return;

    const originalInput = document.getElementById('shareEditOriginalTicker');
    const tickerInput = document.getElementById('shareEditTicker');
    const nameInput = document.getElementById('shareEditName');
    const sectorInput = document.getElementById('shareEditSector');
    const basePriceInput = document.getElementById('shareEditBasePrice');
    const volInput = document.getElementById('shareEditVol');
    const betaInput = document.getElementById('shareEditBeta');
    const descInput = document.getElementById('shareEditDescription');
    const enabledInput = document.getElementById('shareEditEnabled');
    const title = document.getElementById('shareEditorModalTitle');

    if (ticker && latestState) {
      const list = latestState.allCompaniesUniverse || latestState.companies || [];
      const stock = list.find((c) => c.ticker === ticker);
      if (stock) {
        originalInput.value = stock.ticker;
        tickerInput.value = stock.ticker;
        tickerInput.disabled = true;
        nameInput.value = stock.name;
        sectorInput.value = stock.sector;
        basePriceInput.value = stock.base_price || stock.currentPrice;
        volInput.value = stock.volatility_factor || 0.004;
        betaInput.value = stock.beta || 1.0;
        descInput.value = (stock.fundamentals && stock.fundamentals.summary) || '';
        enabledInput.checked = stock.isEnabled !== false;
        title.textContent = `Edit Company Share — ${stock.ticker}`;
        modal.classList.remove('hidden');
        return;
      }
    }

    // Adding new share
    originalInput.value = '';
    tickerInput.value = '';
    tickerInput.disabled = false;
    nameInput.value = '';
    sectorInput.value = '';
    basePriceInput.value = '100.00';
    volInput.value = '0.004';
    betaInput.value = '1.0';
    descInput.value = '';
    enabledInput.checked = true;
    title.textContent = 'Add New Company to Market Universe';
    modal.classList.remove('hidden');
  }

  function closeShareEditorModal() {
    const modal = document.getElementById('shareEditorModal');
    if (modal) modal.classList.add('hidden');
  }

  function saveShareEditorForm(e) {
    if (e) e.preventDefault();
    if (!ws || !sessionToken) return;

    const originalTicker = document.getElementById('shareEditOriginalTicker').value;
    const ticker = document.getElementById('shareEditTicker').value.trim().toUpperCase();
    const name = document.getElementById('shareEditName').value.trim();
    const sector = document.getElementById('shareEditSector').value.trim();
    const base_price = parseFloat(document.getElementById('shareEditBasePrice').value);
    const volatility_factor = parseFloat(document.getElementById('shareEditVol').value) || 0.004;
    const beta = parseFloat(document.getElementById('shareEditBeta').value) || 1.0;
    const summary = document.getElementById('shareEditDescription').value.trim();
    const isEnabled = document.getElementById('shareEditEnabled').checked;

    if (!ticker || isNaN(base_price) || base_price <= 0) {
      alert('Please enter a valid ticker symbol and positive starting base price.');
      return;
    }

    if (originalTicker) {
      ws.send(JSON.stringify({
        action: 'HOST_EDIT_SHARE',
        session_token: sessionToken,
        ticker: originalTicker,
        name,
        sector,
        base_price,
        volatility_factor,
        beta,
        summary
      }));
    } else {
      ws.send(JSON.stringify({
        action: 'HOST_ADD_SHARE',
        session_token: sessionToken,
        ticker,
        name,
        sector,
        base_price,
        volatility_factor,
        beta,
        summary
      }));
    }

    closeShareEditorModal();
  }

  function duplicateShare(ticker) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({ action: 'HOST_DUPLICATE_SHARE', session_token: sessionToken, ticker }));
  }

  function deleteShare(ticker) {
    if (!ws || !sessionToken) return;
    if (confirm(`Permanently remove ${ticker} from the market universe? Existing team holdings in this stock will be cleared.`)) {
      ws.send(JSON.stringify({ action: 'HOST_DELETE_SHARE', session_token: sessionToken, ticker }));
    }
  }

  function applyMarketTemplate(templateId) {
    if (!ws || !sessionToken) return;
    const map = {
      'balanced': 'all_active',
      'all': 'all_active',
      'tech_auto': 'tech_auto_focus',
      'high_vol': 'high_volatility',
      'defensive': 'banking_defensive'
    };
    const targetId = map[templateId] || templateId;
    ws.send(JSON.stringify({ action: 'HOST_APPLY_MARKET_TEMPLATE', session_token: sessionToken, templateId: targetId }));
  }

  function hostRandomizePrices(variancePct = 10) {
    if (!ws || !sessionToken) return;
    if (confirm(`Randomize active share base prices by up to ±${variancePct}%? This establishes new baseline prices for tournament rounds.`)) {
      ws.send(JSON.stringify({ action: 'HOST_RANDOMIZE_PRICES', session_token: sessionToken, variancePct }));
    }
  }

  function hostResetUniverseBaseline() {
    if (!ws || !sessionToken) return;
    if (confirm('Reset the entire stock universe back to the official 12 blue-chip baseline? This discards custom shares.')) {
      ws.send(JSON.stringify({ action: 'HOST_RESET_UNIVERSE_BASELINE', session_token: sessionToken }));
    }
  }

  function downloadUniverseExport(format = 'json') {
    const url = format === 'csv' ? '/api/export/universe-csv' : '/api/export/universe';
    window.open(url, '_blank');
  }

  function dismissPodiumCeremony() {
    window.podiumDismissedByUser = true;
    const modal = document.getElementById('winnerPodiumModal');
    if (modal) modal.classList.add('hidden');
    if (currentRole === 'HOST' && ws && sessionToken) {
      ws.send(JSON.stringify({ action: 'HOST_DISMISS_PODIUM', session_token: sessionToken }));
    }
  }
  window.dismissPodiumCeremony = dismissPodiumCeremony;

  function openWinnerPodium() {
    window.podiumDismissedByUser = false;
    if (latestState && latestState.gameState && latestState.gameState.winnerData) {
      showWinnerPodium(latestState.gameState.winnerData, latestState.gameState.title);
    }
  }
  window.openWinnerPodium = openWinnerPodium;

  async function downloadReport(type) {
    if (!sessionToken) return;
    let endpoint = '';
    let filename = 'report.csv';
    if (type === 'standings') { endpoint = '/api/export/standings'; filename = 'championship_standings.csv'; }
    else if (type === 'trades') { endpoint = '/api/export/trades'; filename = 'championship_trades.csv'; }
    else if (type === 'audit-csv') { endpoint = '/api/export/audit-csv'; filename = 'championship_audit.csv'; }
    else if (type === 'audit-json') { endpoint = '/api/audit-log'; filename = 'championship_audit.json'; }

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          headers: { 'x-session-token': sessionToken }
        });
        if (!res.ok) {
          showOrderToast('Failed to download report', false);
          return;
        }
        const blob = await res.blob();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
        showOrderToast(`📥 Downloaded ${filename}`, true);
      } catch (e) {
        showOrderToast('Download error', false);
      }
    }
  }

  // Custom News Modal
  function openCustomNewsModal() {
    if (!latestState) return;
    const select = document.getElementById('newsTickerInput');
    select.innerHTML = `<option value="ALL">ALL COMPANIES (GLOBAL MACRO)</option>` +
      latestState.companies.map((c) => `<option value="${c.ticker}">${c.ticker} — ${c.name}</option>`).join('');
    document.getElementById('customNewsModal').classList.remove('hidden');
    syncBodyModalScrollLock();
    playInstitutionalSound('modal_open');
  }

  function closeCustomNewsModal() {
    document.getElementById('customNewsModal').classList.add('hidden');
    syncBodyModalScrollLock();
    playInstitutionalSound('modal_close');
  }

  document.getElementById('customNewsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!ws || !sessionToken) return;

    const headline = document.getElementById('newsHeadlineInput').value;
    const explanation = document.getElementById('newsExplanationInput').value;
    const ticker = document.getElementById('newsTickerInput').value;
    const deltaPct = document.getElementById('newsDeltaInput').value;
    const durationSec = document.getElementById('newsDurationInput').value;

    ws.send(JSON.stringify({
      action: 'HOST_CREATE_CUSTOM_NEWS',
      session_token: sessionToken,
      headline,
      explanation,
      ticker,
      deltaPct,
      durationSec
    }));

    closeCustomNewsModal();
  });

  // Event Settings Modal
  function openEventSettingsModal() {
    switchHostTab('event');
    switchSetupSection('details');
  }

  function closeEventSettingsModal() {
    const modal = document.getElementById('eventSettingsModal');
    if (modal) modal.classList.add('hidden');
    syncBodyModalScrollLock();
  }

  const eventSettingsForm = document.getElementById('eventSettingsForm');
  if (eventSettingsForm) {
    eventSettingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!ws || !sessionToken) return;

      const title = (document.getElementById('settingEventTitle')?.value || '').trim();
      const dayDurationSeconds = parseInt(document.getElementById('settingDayDuration')?.value || '1800', 10);
      const totalDays = parseInt(document.getElementById('settingTotalDays')?.value || '3', 10);
      const circuitBreakerPercent = parseFloat(document.getElementById('settingCircuitPercent')?.value || '20');
      const startingCash = parseFloat(document.getElementById('settingStartingCash')?.value || '500000');
      const transactionFeeBps = parseInt(document.getElementById('settingFeeBps')?.value || '0', 10) || 0;

      ws.send(JSON.stringify({
        action: 'HOST_UPDATE_EVENT_CONFIG',
        session_token: sessionToken,
        title,
        dayDurationSeconds,
        totalDays,
        circuitBreakerPercent,
        startingCash,
        transactionFeeBps
      }));

      closeEventSettingsModal();
    });
  }

  // Teams Setup Manager & CSV
  let localTeamsRoster = [];

  function openTeamSetupModal() {
    switchHostTab('event');
    switchSetupSection('teams');
  }

  function closeTeamSetupModal() {
    const modal = document.getElementById('teamSetupModal');
    if (modal) modal.classList.add('hidden');
    syncBodyModalScrollLock();
  }

  function generateTeamRows(count) {
    const defaultNames = [
      'Dalal Street Titans', 'Bullish Bears', 'Alpha Hedge', 'Quantum Traders',
      'Apex Capital', 'Vanguard Vipers', 'Sterling Bulls', 'Maverick Fund',
      'Zenith Asset Mgmt', 'Phoenix Wealth', 'Starlight Equity', 'Omega Syndicate',
      'Matrix Capital', 'Falcon Traders', 'Centurion Wealth', 'Ironclad Asset'
    ];

    localTeamsRoster = [];
    for (let i = 1; i <= count; i++) {
      localTeamsRoster.push({
        id: `team_${i}`,
        username: `team${i}`,
        name: defaultNames[i - 1] || `Team ${i}`,
        members: `Trader ${i}A, Trader ${i}B`,
        password: `trade${i}00`,
        startingCash: latestState?.gameState?.startingCash || 500000
      });
    }
    renderTeamsSetupTable();
    document.getElementById('teamSetupModal').classList.remove('hidden');
  }

  function addNewTeamRow() {
    const newNum = localTeamsRoster.length + 1;
    localTeamsRoster.push({
      id: `team_${newNum}`,
      username: `team${newNum}`,
      name: `Team ${newNum}`,
      members: '',
      password: `trade${newNum}00`,
      startingCash: latestState?.gameState?.startingCash || 500000
    });
    renderTeamsSetupTable();
  }

  function deleteTeamRow(index) {
    if (localTeamsRoster.length <= 2) {
      alert('At least 2 teams are required for a championship competition.');
      return;
    }
    localTeamsRoster.splice(index, 1);
    localTeamsRoster.forEach((t, idx) => {
      t.id = `team_${idx + 1}`;
      t.username = `team${idx + 1}`;
    });
    renderTeamsSetupTable();
  }

  function renderTeamsSetupTable() {
    const tbody = document.getElementById('teamsSetupTbody');
    tbody.innerHTML = localTeamsRoster.map((t, idx) => `
    <tr style="border-bottom: 1px solid var(--subtle-border);">
      <td style="padding: 8px; font-family: var(--font-mono); font-weight: 700; color: var(--text-forest);">${t.username}</td>
      <td style="padding: 8px;">
        <input type="text" value="${t.name}" onchange="localTeamsRoster[${idx}].name = this.value"
          class="form-input" style="padding: 4px 8px; font-size: 12px;" />
      </td>
      <td style="padding: 8px;">
        <input type="text" value="${t.members || ''}" onchange="localTeamsRoster[${idx}].members = this.value"
          class="form-input" style="padding: 4px 8px; font-size: 12px;" placeholder="Trader names..." />
      </td>
      <td style="padding: 8px;">
        <input type="text" value="${t.password || `trade${idx + 1}00`}" onchange="localTeamsRoster[${idx}].password = this.value"
          class="form-input" style="padding: 4px 8px; font-size: 12px; font-family: var(--font-mono); width: 110px;" />
      </td>
      <td style="padding: 8px; text-align: center;">
        <button onclick="deleteTeamRow(${idx})" class="modal-close-btn" style="color: var(--error-red);">✕</button>
      </td>
    </tr>
  `).join('');
  }

  function exportTeamsCsv() {
    const headers = ['Username', 'Team Name', 'Members', 'Password'];
    const rows = localTeamsRoster.map((t) => [
      `"${t.username}"`,
      `"${t.name.replace(/"/g, '""')}"`,
      `"${(t.members || '').replace(/"/g, '""')}"`,
      `"${t.password}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TEAM_ROSTER_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function saveTeamsConfiguration() {
    if (!ws || !sessionToken) return;
    const resetBalances = document.getElementById('resetBalancesCheckbox').checked;

    if (confirm(`Apply and save roster of ${localTeamsRoster.length} teams? ${resetBalances ? 'All portfolios will be reset to Starting Cash.' : ''}`)) {
      ws.send(JSON.stringify({
        action: 'HOST_CONFIGURE_TEAMS',
        session_token: sessionToken,
        teams: localTeamsRoster,
        resetBalances
      }));
      closeTeamSetupModal();
    }
  }

  // ==========================================
  // 8. WINNER PODIUM CEREMONY RENDERER
  // ==========================================
  function showWinnerPodium(winnerData, title) {
    if (!winnerData) return;
    const modal = document.getElementById('winnerPodiumModal');
    document.getElementById('podiumEventTitle').textContent = title || 'Championship Grand Finale';

    // 1st Place Gold
    const gold = winnerData.first;
    if (gold) {
      document.getElementById('goldTeamName').textContent = gold.name;
      document.getElementById('goldTeamMembers').textContent = gold.members ? `Members: ${gold.members}` : '';
      document.getElementById('goldNetWorth').textContent = formatINR(gold.netWorth);
      document.getElementById('goldPnl').textContent = `${gold.pnlPct >= 0 ? '+' : ''}${gold.pnlPct}% Profit Return`;
    }

    // 2nd Place Silver
    const silver = winnerData.second;
    if (silver) {
      document.getElementById('silverTeamName').textContent = silver.name;
      document.getElementById('silverTeamMembers').textContent = silver.members ? `Members: ${silver.members}` : '';
      document.getElementById('silverNetWorth').textContent = formatINR(silver.netWorth);
      document.getElementById('silverPnl').textContent = `${silver.pnlPct >= 0 ? '+' : ''}${silver.pnlPct}% Return`;
    }

    // 3rd Place Bronze
    const bronze = winnerData.third;
    if (bronze) {
      document.getElementById('bronzeTeamName').textContent = bronze.name;
      document.getElementById('bronzeTeamMembers').textContent = bronze.members ? `Members: ${bronze.members}` : '';
      document.getElementById('bronzeNetWorth').textContent = formatINR(bronze.netWorth);
      document.getElementById('bronzePnl').textContent = `${bronze.pnlPct >= 0 ? '+' : ''}${bronze.pnlPct}% Return`;
    }

    // Complete Rankings Table
    const tbody = document.getElementById('podiumRankingsTbody');
    if (winnerData.fullRankings) {
      tbody.innerHTML = winnerData.fullRankings.map((t, idx) => {
        const isUp = t.pnlPct >= 0;
        let badge = `${idx + 1}`;
        if (idx === 0) badge = '🥇 1st';
        else if (idx === 1) badge = '🥈 2nd';
        else if (idx === 2) badge = '🥉 3rd';

        return `
        <tr style="border-bottom: 1px solid var(--subtle-border); ${idx < 3 ? 'font-weight: 700; background-color: var(--surface-cream);' : ''}">
          <td style="padding: 8px; color: var(--champagne-accent);">${badge}</td>
          <td style="padding: 8px; color: var(--text-forest);">${t.name}</td>
          <td style="padding: 8px; font-family: var(--font-sans); font-size: 11px; color: var(--text-muted);">${t.members || '—'}</td>
          <td style="padding: 8px; text-align: right; color: var(--text-muted);">${formatINR(t.cash)}</td>
          <td style="padding: 8px; text-align: right; font-weight: 800; color: var(--text-charcoal);">${formatINR(t.netWorth)}</td>
          <td style="padding: 8px; text-align: right;" class="${isUp ? 'price-up' : 'price-down'}">
            ${isUp ? '+' : ''}${t.pnlPct}%
          </td>
        </tr>
      `;
      }).join('');
    }

    modal.classList.remove('hidden');
    createConfettiBurst();
  }

  function createConfettiBurst() {
    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
    const colors = ['#B49A70', '#218653', '#D4AF37', '#8C9CAE', '#263D35', '#E3EBE3'];

    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${Math.random() * 6 + 6}px`;
      piece.style.height = `${Math.random() * 10 + 10}px`;
      piece.style.animationDuration = `${Math.random() * 2.5 + 2.5}s`;
      piece.style.animationDelay = `${Math.random() * 1.5}s`;
      container.appendChild(piece);
    }
  }

  // ==========================================
  // 9. GLOBAL OVERLAYS (NEWS & 3-2-1 RESUME)
  // ==========================================
  let breakingNewsToastTimer = null;
  let currentBreakingNewsObj = null;

  function showBreakingNewsToast(news) {
    if (!news) return;
    currentBreakingNewsObj = news;

    const banner = document.getElementById('breakingNewsToastBanner');
    if (!banner) {
      showNewsFlashModal(news);
      return;
    }

    // Populate Banner Elements
    const eventTypeEl = document.getElementById('bannerEventType');
    const headlineEl = document.getElementById('bannerHeadline');
    const expEl = document.getElementById('bannerExplanation');
    const trafficBadge = document.getElementById('bannerTrafficBadge');
    const progressBar = document.getElementById('bannerProgressBar');

    if (eventTypeEl) eventTypeEl.textContent = `DAY ${news.day || 1} • ${news.type || 'BREAKING NEWS'} • 🕒 ${getNewsWireTime(news)}`;
    if (headlineEl) headlineEl.textContent = news.headline;
    if (expEl) expEl.textContent = news.simple_explanation || news.explanation || '';

    if (trafficBadge) {
      const isGood = (news.sentiment === 'POSITIVE') || (news.trafficLightBadge && news.trafficLightBadge.includes('GOOD')) || (news.deltaPct > 0);
      const isBad = (news.sentiment === 'NEGATIVE') || (news.trafficLightBadge && news.trafficLightBadge.includes('BAD')) || (news.deltaPct < 0);
      if (isGood) {
        trafficBadge.textContent = '🟢 POSITIVE IMPACT';
        trafficBadge.className = 'badge-news-good';
      } else if (isBad) {
        trafficBadge.textContent = '🔴 NEGATIVE IMPACT';
        trafficBadge.className = 'badge-news-bad';
      } else {
        trafficBadge.textContent = '🔵 NEUTRAL NOTICE';
        trafficBadge.className = 'badge-news-neutral';
      }
    }

    // Also prepare full modal in case user wants to expand
    prepareFullNewsModal(news);

    // Animate progress bar across 15 seconds
    if (progressBar) {
      progressBar.style.transition = 'none';
      progressBar.style.width = '100%';
      setTimeout(() => {
        if (progressBar) {
          progressBar.style.transition = 'width 15s linear';
          progressBar.style.width = '0%';
        }
      }, 60);
    }

    // Non-blocking presentation: trader continues placing orders without interruption
    banner.classList.remove('hidden', 'banner-exit');

    // Add notification pill to Trader News Tab button if available
    const newsTabBtn = document.querySelector('[data-trader-tab="news"]');
    if (newsTabBtn) {
      let badge = newsTabBtn.querySelector('.news-tab-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'news-tab-badge';
        badge.textContent = '● NEW';
        newsTabBtn.appendChild(badge);
      }
    }

    // Auto-dismiss after 15 seconds with smooth slide-up
    if (breakingNewsToastTimer) clearTimeout(breakingNewsToastTimer);
    breakingNewsToastTimer = setTimeout(() => {
      dismissBreakingNewsBanner();
    }, 15000);
  }

  function dismissBreakingNewsBanner() {
    if (breakingNewsToastTimer) clearTimeout(breakingNewsToastTimer);
    const banner = document.getElementById('breakingNewsToastBanner');
    if (banner) {
      banner.classList.add('banner-exit');
      setTimeout(() => {
        banner.classList.add('hidden');
        banner.classList.remove('banner-exit');
      }, 400);
    }
  }

  function openFullNewsModalFromBanner() {
    dismissBreakingNewsBanner();
    openFullNewsModal(currentBreakingNewsObj || lastActiveBannerNews);
  }

  function prepareFullNewsModal(news) {
    const modal = document.getElementById('newsFlashModal');
    if (!modal) return;
    const evtEl = document.getElementById('flashEventType');
    const headEl = document.getElementById('flashHeadline');
    const expEl = document.getElementById('flashExplanation');
    const trafficBadge = document.getElementById('flashTrafficBadge');
    const tickersEl = document.getElementById('flashAffectedTickers');
    const mandateEl = document.getElementById('flashDeskMandate');
    const barEl = document.getElementById('flashCountdownBar');

    if (evtEl) evtEl.textContent = `DAY ${news.day || 1} • ${news.type || 'BREAKING NEWS'} • 🕒 ${getNewsWireTime(news)}`;
    if (headEl) headEl.textContent = news.headline;
    if (expEl) expEl.textContent = news.simple_explanation || news.explanation || '';

    const isGood = (news.sentiment === 'POSITIVE') || (news.trafficLightBadge && news.trafficLightBadge.includes('GOOD')) || (news.deltaPct > 0);
    const isBad = (news.sentiment === 'NEGATIVE') || (news.trafficLightBadge && news.trafficLightBadge.includes('BAD')) || (news.deltaPct < 0);

    if (trafficBadge) {
      if (isGood) {
        trafficBadge.textContent = '🟢 BULLISH RALLY (BUY SURGE)';
        trafficBadge.className = 'badge-news-good';
      } else if (isBad) {
        trafficBadge.textContent = '🔴 PANIC SELLOFF (HIGH RISK)';
        trafficBadge.className = 'badge-news-bad';
      } else {
        trafficBadge.textContent = '⚡ HIGH VOLATILITY SHOCK';
        trafficBadge.className = 'badge-news-neutral';
      }
    }

    if (tickersEl) {
      if (news.ticker) {
        tickersEl.textContent = `TARGET: ${news.ticker}`;
        tickersEl.style.display = 'inline-block';
      } else if (news.sector) {
        tickersEl.textContent = `SECTOR: ${news.sector.toUpperCase()}`;
        tickersEl.style.display = 'inline-block';
      } else {
        tickersEl.textContent = 'BROAD MARKET IMPACT';
        tickersEl.style.display = 'inline-block';
      }
    }

    if (mandateEl) {
      if (isGood) {
        mandateEl.innerHTML = '🚀 <strong>DESK MANDATE:</strong> Bullish momentum incoming. Monitor ask prices and protect against premature profit-taking.';
        mandateEl.style.borderColor = '#86EFAC';
        mandateEl.style.background = '#F0FDF4';
        mandateEl.style.color = '#166534';
      } else if (isBad) {
        mandateEl.innerHTML = '⚠️ <strong>DESK MANDATE:</strong> Extreme downside pressure expected. Re-evaluate open positions and limit orders immediately!';
        mandateEl.style.borderColor = '#FCA5A5';
        mandateEl.style.background = '#FEF2F2';
        mandateEl.style.color = '#991B1B';
      } else {
        mandateEl.innerHTML = '⚡ <strong>DESK MANDATE:</strong> Macro realignment across all sectors. High spread expected on matching order books.';
        mandateEl.style.borderColor = '#FCD34D';
        mandateEl.style.background = '#FEF3C7';
        mandateEl.style.color = '#92400E';
      }
    }

    if (barEl) {
      barEl.style.width = '100%';
    }
  }

  let bigNewsFlashInterval = null;
  let newsBroadcastRafHandle = null;
  let lastActiveBannerNews = null;
  let lastNewsTickSecond = null;
  let newsImpactGongPlayedForId = null;

  function openBigBreakingNewsModal(news) {
    if (!news) return;
    lastActiveBannerNews = news;
    lastNewsTickSecond = null;
    newsImpactGongPlayedForId = null;

    const smallBanner = document.getElementById('breakingNewsToastBanner');
    if (smallBanner) smallBanner.classList.add('hidden');

    // Route by Role: PROJECTOR -> 5-Stage Extra Edition Studio Broadcast; TRADER -> Non-Blocking Top Wire Ribbon; HOST -> Classic Modal
    if (currentRole === 'PROJECTOR') {
      startProjectorBroadcastOverlay(news);
      return;
    }
    if (currentRole === 'TRADER') {
      startTraderWireRibbon(news);
      return;
    }

    // HOST / Fallback Modal
    const modal = document.getElementById('newsFlashModal');
    if (!modal) return;
    const badgeEl = document.getElementById('flashTrafficBadge');
    const typeEl = document.getElementById('flashEventType');
    const tickersEl = document.getElementById('flashAffectedTickers');
    const headlineEl = document.getElementById('flashHeadline');
    const explainEl = document.getElementById('flashExplanation');
    const mandateEl = document.getElementById('flashDeskMandate');
    const cdBadge = document.getElementById('flashCountdownBadge');
    const cdBar = document.getElementById('flashCountdownBar');

    if (badgeEl) { badgeEl.textContent = news.trafficLightBadge || '🔴 BREAKING NEWS'; badgeEl.className = 'badge badge-halted'; }
    if (typeEl) typeEl.textContent = `DAY ${news.day || 1} • ${news.type || 'MARKET SHOCK'} • 🕒 ${getNewsWireTime(news)}`;
    if (tickersEl) {
      if (news.impacts && typeof news.impacts === 'object') {
        const keys = Object.keys(news.impacts).filter((k) => k !== 'GLOBAL_WEIGHTED');
        tickersEl.textContent = keys.length > 0 ? `IMPACTS: ${keys.join(', ')}` : 'BROAD MARKET IMPACT';
      } else {
        tickersEl.textContent = `${news.type || 'SECTOR'} CATALYST`;
      }
    }
    if (headlineEl) headlineEl.textContent = news.headline || 'Breaking Market Announcement';
    if (explainEl) explainEl.textContent = news.simple_explanation || news.explanation || 'Institutional desks are repricing sector equities.';
    const readSec = news.readingDurationSec && news.readingDurationSec > 0 ? news.readingDurationSec : 15;
    if (mandateEl) {
      mandateEl.innerHTML = `⏱️ <strong>${readSec}s READING WINDOW:</strong> Analyze sector impact before the smoothstep price wave begins!`;
    }
    modal.classList.remove('hidden');
    syncBodyModalScrollLock();

    if (bigNewsFlashInterval) clearInterval(bigNewsFlashInterval);
    if (flashTimerHandle) clearInterval(flashTimerHandle);
    let rem = readSec;
    if (cdBadge) cdBadge.textContent = `Auto-closing in ${rem}s`;
    if (cdBar) cdBar.style.width = '100%';
    bigNewsFlashInterval = setInterval(() => {
      rem--;
      if (cdBadge) cdBadge.textContent = `Auto-closing in ${Math.max(0, rem)}s`;
      if (cdBar) cdBar.style.width = `${Math.max(0, (rem / readSec) * 100)}%`;
      if (rem <= 0) { clearInterval(bigNewsFlashInterval); bigNewsFlashInterval = null; dismissNewsFlash(); }
    }, 1000);
  }

  function startTraderWireRibbon(news) {
    const ribbon = document.getElementById('traderNewsWireRibbon');
    if (!ribbon) return;
    const catEl = document.getElementById('traderWireCategory');
    const headlineEl = document.getElementById('traderWireHeadline');
    const briefEl = document.getElementById('traderWireBrief');
    const pillEl = document.getElementById('traderWireCountdownPill');
    const barEl = document.getElementById('traderWireProgressBar');

    if (catEl) catEl.textContent = (news.type || news.phase || 'SECTOR').toUpperCase();
    if (headlineEl) headlineEl.textContent = news.headline || 'Breaking Wire Dispatch';
    if (briefEl) briefEl.textContent = news.simple_explanation || news.explanation || 'Review affected sectors before prices adjust.';
    ribbon.classList.remove('hidden', 'wire-reacting');

    const readSec = news.readingDurationSec > 0 ? news.readingDurationSec : 15;
    const targetMs = news.reactionStartEpochMs || (Date.now() + readSec * 1000);
    const endReactionMs = news.reactionEndEpochMs || (targetMs + 10000);

    if (newsBroadcastRafHandle) cancelAnimationFrame(newsBroadcastRafHandle);
    function stepTraderWire() {
      const nowServer = Date.now() - (typeof serverClockOffsetMs === 'number' ? serverClockOffsetMs : 0);
      const remMs = targetMs - nowServer;
      const remSec = Math.max(0, remMs / 1000);
      if (remMs > 0) {
        if (pillEl) {
          pillEl.textContent = `IMPACT IN ${remSec.toFixed(1)}s`;
          pillEl.className = remSec <= 5 ? 'trader-wire-countdown-pill urgent' : 'trader-wire-countdown-pill';
        }
        if (barEl) barEl.style.width = `${Math.min(100, (remSec / readSec) * 100)}%`;
        newsBroadcastRafHandle = requestAnimationFrame(stepTraderWire);
      } else if (nowServer < endReactionMs) {
        ribbon.classList.add('wire-reacting');
        if (pillEl) {
          pillEl.textContent = '⚡ PRICES MOVING';
          pillEl.className = 'trader-wire-countdown-pill reacting';
        }
        if (barEl) barEl.style.width = '100%';
        newsBroadcastRafHandle = requestAnimationFrame(stepTraderWire);
      } else {
        ribbon.classList.remove('wire-reacting');
        if (pillEl) {
          pillEl.textContent = '✓ REACTION SETTLED';
          pillEl.className = 'trader-wire-countdown-pill';
        }
      }
    }
    newsBroadcastRafHandle = requestAnimationFrame(stepTraderWire);
  }

  function dismissTraderWireRibbon() {
    if (newsBroadcastRafHandle) { cancelAnimationFrame(newsBroadcastRafHandle); newsBroadcastRafHandle = null; }
    const ribbon = document.getElementById('traderNewsWireRibbon');
    if (ribbon) ribbon.classList.add('hidden');
  }

  function openFullNewsModalFromWire() {
    openFullNewsModal(lastActiveBannerNews || currentBreakingNewsObj);
  }

  function filterTraderByNewsSector() {
    const searchInput = document.getElementById('traderStockSearch');
    if (!lastActiveBannerNews) return;
    const text = `${lastActiveBannerNews.headline || ''} ${lastActiveBannerNews.simple_explanation || ''}`.toLowerCase();
    let matchedSector = '';
    if (latestState && Array.isArray(latestState.companies)) {
      for (const c of latestState.companies) {
        if (c.sector && text.includes(c.sector.toLowerCase())) { matchedSector = c.sector; break; }
        if (c.ticker && text.includes(c.ticker.toLowerCase())) { matchedSector = c.sector || c.ticker; break; }
      }
    }
    if (searchInput) {
      searchInput.value = matchedSector;
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      showOrderToast(matchedSector ? `🔍 Filtered desk to: ${matchedSector}` : 'Showing all active market equities', true);
    }
  }

  function startProjectorBroadcastOverlay(news) {
    const overlay = document.getElementById('projNewsBroadcastOverlay');
    if (!overlay) return;
    const catBadge = document.getElementById('projBroadcastCategoryBadge');
    const stageBadge = document.getElementById('projBroadcastStageBadge');
    const wallTime = document.getElementById('projBroadcastWallTime');
    const headlineEl = document.getElementById('projBroadcastHeadline');
    const briefEl = document.getElementById('projBroadcastBrief');
    const timerWrap = document.getElementById('projBroadcastTimerWrap');
    const ringFg = document.getElementById('projBroadcastRingFg');
    const timerDigits = document.getElementById('projBroadcastTimerDigits');
    const timerLabel = document.getElementById('projBroadcastTimerLabel');
    const linearBar = document.getElementById('projBroadcastLinearBar');
    const splitGrid = document.getElementById('projBroadcastSplitGrid');
    const reactionCol = document.getElementById('projBroadcastLiveReactionCol');

    if (catBadge) catBadge.textContent = (news.type || news.phase || 'SECTOR').toUpperCase();
    if (wallTime) wallTime.textContent = getNewsWireTime(news);
    if (headlineEl) headlineEl.textContent = news.headline || 'Special Wire Dispatch';
    if (briefEl) briefEl.textContent = news.simple_explanation || news.explanation || 'Market desks evaluating incoming disclosure.';
    if (splitGrid) splitGrid.classList.remove('split-active');
    if (reactionCol) reactionCol.classList.add('hidden');
    overlay.classList.remove('hidden');

    const readSec = news.readingDurationSec > 0 ? news.readingDurationSec : 15;
    const targetMs = news.reactionStartEpochMs || (Date.now() + readSec * 1000);
    const endReactionMs = news.reactionEndEpochMs || (targetMs + 10000);
    const evId = news.event_id || news.id || news.headline;
    const CIRCUMFERENCE = 213.6;

    if (newsBroadcastRafHandle) cancelAnimationFrame(newsBroadcastRafHandle);
    function stepBroadcast() {
      const nowServer = Date.now() - (typeof serverClockOffsetMs === 'number' ? serverClockOffsetMs : 0);
      const remMs = targetMs - nowServer;
      const remSec = Math.max(0, remMs / 1000);
      const ceilSec = Math.ceil(remSec);

      if (remMs > 0) {
        if (stageBadge) stageBadge.textContent = 'READING & STRATEGY WINDOW';
        if (timerDigits) timerDigits.textContent = `${ceilSec}s`;
        if (timerLabel) timerLabel.textContent = 'IMPACT IN';
        const frac = Math.min(1, remSec / readSec);
        if (ringFg) ringFg.setAttribute('stroke-dashoffset', String(CIRCUMFERENCE * (1 - frac)));
        if (linearBar) linearBar.style.width = `${frac * 100}%`;

        const colorClass = remSec <= 5 ? 'timer-crimson' : (remSec <= 10 ? 'timer-amber' : 'timer-gold');
        if (timerWrap) timerWrap.className = `proj-broadcast-ring-wrap ${colorClass}`;
        if (linearBar) linearBar.className = `proj-broadcast-linear-fill ${colorClass}`;

        if (ceilSec >= 1 && ceilSec <= 5 && lastNewsTickSecond !== ceilSec) {
          lastNewsTickSecond = ceilSec;
          playStudioWoodblockTick(ceilSec);
        }
        newsBroadcastRafHandle = requestAnimationFrame(stepBroadcast);
      } else if (nowServer < endReactionMs) {
        if (newsImpactGongPlayedForId !== evId) {
          newsImpactGongPlayedForId = evId;
          playImpactLockInGong();
        }
        if (stageBadge) stageBadge.textContent = '⚡ MARKET REACTING NOW';
        if (timerDigits) timerDigits.textContent = 'LIVE';
        if (timerLabel) timerLabel.textContent = 'MOVING';
        if (ringFg) ringFg.setAttribute('stroke-dashoffset', '0');
        if (timerWrap) timerWrap.className = 'proj-broadcast-ring-wrap timer-reacting';
        if (linearBar) { linearBar.className = 'proj-broadcast-linear-fill timer-reacting'; linearBar.style.width = '100%'; }
        if (splitGrid) splitGrid.classList.add('split-active');
        if (reactionCol) reactionCol.classList.remove('hidden');
        renderProjectorBroadcastLiveStocks();
        newsBroadcastRafHandle = requestAnimationFrame(stepBroadcast);
      } else {
        overlay.classList.add('hidden');
        newsBroadcastRafHandle = null;
      }
    }
    newsBroadcastRafHandle = requestAnimationFrame(stepBroadcast);
  }

  function renderProjectorBroadcastLiveStocks() {
    const listEl = document.getElementById('projBroadcastLiveStocksList');
    if (!listEl || !latestState || !Array.isArray(latestState.companies)) return;
    const movers = [...latestState.companies]
      .filter((c) => c.isEnabled !== false)
      .sort((a, b) => {
        const da = a.dayOpenPrice > 0 ? Math.abs((a.currentPrice - a.dayOpenPrice) / a.dayOpenPrice) : 0;
        const db = b.dayOpenPrice > 0 ? Math.abs((b.currentPrice - b.dayOpenPrice) / b.dayOpenPrice) : 0;
        return db - da;
      })
      .slice(0, 5);
    listEl.innerHTML = movers.map((c) => {
      const pct = c.dayOpenPrice > 0 ? ((c.currentPrice - c.dayOpenPrice) / c.dayOpenPrice) * 100 : 0;
      const isUp = pct >= 0;
      return `<div class="proj-broadcast-stock-row"><div><strong style="color:#18120A;">${escapeHtml(c.ticker)}</strong> <span style="font-size:10px;color:#735F47;">${escapeHtml(c.sector || '')}</span></div><div style="text-align:right;"><strong style="color:${isUp ? '#15803D' : '#DC2626'};">₹${Number(c.currentPrice).toFixed(2)}</strong> <span style="font-size:11px;font-weight:800;color:${isUp ? '#15803D' : '#DC2626'};">${isUp ? '▲ +' : '▼ '}${pct.toFixed(2)}%</span></div></div>`;
    }).join('');
  }

  function dismissNewsFlash() {
    if (bigNewsFlashInterval) { clearInterval(bigNewsFlashInterval); bigNewsFlashInterval = null; }
    if (flashTimerHandle) { clearInterval(flashTimerHandle); flashTimerHandle = null; }
    if (newsBroadcastRafHandle) { cancelAnimationFrame(newsBroadcastRafHandle); newsBroadcastRafHandle = null; }
    const modal = document.getElementById('newsFlashModal');
    if (modal) modal.classList.add('hidden');
    const projOverlay = document.getElementById('projNewsBroadcastOverlay');
    if (projOverlay) projOverlay.classList.add('hidden');
    syncBodyModalScrollLock();
  }

  function showNewsFlashModal(news) {
    openBigBreakingNewsModal(news);
  }

  // ==========================================
  // AUTHORITATIVE SYNCHRONIZED RESUME COUNTDOWN ENGINE
  // ==========================================
  let currentCountdownId = null;
  let countdownAnimFrameHandle = null;
  let lastAnnouncedSecond = null;
  let lastCountdownFinishedTime = 0;
  let serverClockOffsetMs = 0; // localTime - serverTime

  function playCountdownTone(count) {
    try {
      const ctx = getSharedAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freq = count === 3 ? 660 : (count === 2 ? 880 : 1100);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch (e) { }
  }

  function syncAuthoritativeCountdown(countdownData) {
    if (!countdownData) return;
    if (!isLoggedIn || currentRole === null) return;
    if (latestState && latestState.gameState && (latestState.gameState.status === 'DAY_COMPLETED' || latestState.gameState.isConcluded)) return;

    const countdownId = countdownData.countdownId || countdownData.id;
    const targetServerTimeMs = countdownData.targetServerTimeMs;
    const serverTimeMs = countdownData.serverTimeMs;
    if (serverTimeMs) {
      serverClockOffsetMs = Date.now() - serverTimeMs;
    }

    currentCountdownId = countdownId;
    const overlay = document.getElementById('countdownOverlay');
    const numEl = document.getElementById('countdownNumber');
    const titleEl = document.getElementById('countdownTitle');
    const subEl = document.getElementById('countdownSubtitle');
    if (!overlay || !numEl) return;

    const isResuming = latestState && latestState.gameState && latestState.gameState.isPaused && latestState.gameState.status !== 'STANDBY' && latestState.gameState.status !== 'SCHEDULED';
    if (titleEl) titleEl.textContent = isResuming ? 'MARKET RESUMING IN' : 'MARKET STARTING IN';
    if (subEl) subEl.textContent = 'GET READY ON YOUR TERMINALS!';

    overlay.classList.remove('hidden');

    if (countdownAnimFrameHandle) {
      cancelAnimationFrame(countdownAnimFrameHandle);
      countdownAnimFrameHandle = null;
    }

    lastAnnouncedSecond = null;

    function updateCountdownTick() {
      const estimatedServerNow = Date.now() - serverClockOffsetMs;
      const remainingMs = targetServerTimeMs - estimatedServerNow;

      if (remainingMs > 2000) {
        if (lastAnnouncedSecond !== 3) {
          lastAnnouncedSecond = 3;
          numEl.textContent = '3';
          numEl.style.transform = 'scale(1.25)';
          numEl.style.color = '#FFFFFF';
          setTimeout(() => { if (numEl) numEl.style.transform = 'scale(1)'; }, 140);
          playCountdownTone(3);
        }
      } else if (remainingMs > 1000) {
        if (lastAnnouncedSecond !== 2) {
          lastAnnouncedSecond = 2;
          numEl.textContent = '2';
          numEl.style.transform = 'scale(1.25)';
          numEl.style.color = '#FFFFFF';
          setTimeout(() => { if (numEl) numEl.style.transform = 'scale(1)'; }, 140);
          playCountdownTone(2);
        }
      } else if (remainingMs > 0) {
        if (lastAnnouncedSecond !== 1) {
          lastAnnouncedSecond = 1;
          numEl.textContent = '1';
          numEl.style.transform = 'scale(1.25)';
          numEl.style.color = '#FFFFFF';
          setTimeout(() => { if (numEl) numEl.style.transform = 'scale(1)'; }, 140);
          playCountdownTone(1);
        }
      } else if (remainingMs > -900) {
        if (lastAnnouncedSecond !== 'GO') {
          lastAnnouncedSecond = 'GO';
          lastCountdownFinishedTime = Date.now();
          numEl.textContent = 'GO!';
          numEl.style.transform = 'scale(1.4)';
          numEl.style.color = 'var(--price-up)';
          if (titleEl) titleEl.textContent = 'MARKET IS OPEN!';
          if (subEl) subEl.textContent = 'START TRADING NOW!';
          playInstitutionalSound('bell_open');
        }
      } else {
        cancelAuthoritativeCountdown();
        return;
      }

      countdownAnimFrameHandle = requestAnimationFrame(updateCountdownTick);
    }

    countdownAnimFrameHandle = requestAnimationFrame(updateCountdownTick);
  }

  function cancelAuthoritativeCountdown() {
    if (countdownAnimFrameHandle) {
      cancelAnimationFrame(countdownAnimFrameHandle);
      countdownAnimFrameHandle = null;
    }
    currentCountdownId = null;
    lastAnnouncedSecond = null;
    const overlay = document.getElementById('countdownOverlay');
    const numEl = document.getElementById('countdownNumber');
    const titleEl = document.getElementById('countdownTitle');
    const subEl = document.getElementById('countdownSubtitle');
    if (overlay) overlay.classList.add('hidden');
    if (numEl) {
      numEl.style.transform = 'scale(1)';
      numEl.style.color = '';
    }
    if (titleEl) titleEl.textContent = 'MARKET STARTING IN';
    if (subEl) subEl.textContent = 'GET READY ON YOUR TERMINALS!';
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && latestState && latestState.gameState) {
      if (latestState.gameState.activeCountdown) {
        syncAuthoritativeCountdown(latestState.gameState.activeCountdown);
      }
      if (currentRole === 'HOST') {
        if (typeof renderHostNews === 'function') renderHostNews(latestState);
        if (typeof updateHostNewsLiveTimers === 'function') updateHostNewsLiveTimers(latestState);
      }
    }
  });

  // ==========================================
  // NEWS CONTROL CENTRE (HOST CONTROLLERS)
  // ==========================================

  let currentHostNewsDayFilter = 'ALL';
  let hostNewsLiveTickerHandle = null;

  function filterHostNewsDay(day) {
    currentHostNewsDayFilter = day;
    const totalDays = (latestState && latestState.gameState && latestState.gameState.totalDays) || 3;
    const allDays = ['ALL'];
    for (let d = 1; d <= Math.max(3, totalDays); d++) allDays.push(d);
    allDays.forEach((d) => {
      const btn = document.getElementById(`newsDayFilter_${d}`);
      if (btn) {
        if (String(d) === String(day)) {
          btn.className = 'btn btn-sage';
        } else {
          btn.className = 'btn btn-outline';
        }
      }
    });
    if (latestState) {
      renderHostNews(latestState);
    }
  }

  function ensureHostNewsTicker() {
    if (hostNewsLiveTickerHandle) return;
    hostNewsLiveTickerHandle = setInterval(() => {
      const isMarketHub = activeHostTab === 'market' || activeHostTab === 'news' || activeHostTab === 'floor' || activeHostTab === 'stocks' || (typeof HOST_TAB_ALIASES !== 'undefined' && HOST_TAB_ALIASES[activeHostTab] === 'market');
      const newsContainer = document.getElementById('hostNewsList');
      if ((isMarketHub || (newsContainer && newsContainer.children.length > 0)) && latestState) {
        updateHostNewsLiveTimers(latestState);
      }
    }, 1000);
  }

  function formatNewsImpactsHtml(ev) {
    // Fairness protection: hide private impacts by default unless explicitly revealed by host
    if (!hostPrivateNewsRevealed) {
      return `
      <div style="margin-bottom: 12px; background: #F8FAFC; border: 1px dashed #CBD5E1; padding: 8px 12px; border-radius: 4px; font-size: 11px; color: #64748B; display: flex; align-items: center; justify-content: space-between;">
        <span>🔒 Private Price Impact Details Hidden</span>
        <span style="font-size: 10px; color: #94A3B8; font-weight: 700;">Fairness Safeguard</span>
      </div>
    `;
    }

    if (ev.impacts && typeof ev.impacts === 'object') {
      const keys = Object.keys(ev.impacts);
      if (keys.length > 0) {
        if (ev.impacts.GLOBAL_WEIGHTED) {
          const basePct = ev.impacts.GLOBAL_WEIGHTED.base_pct || 0;
          const isUp = basePct >= 0;
          return `
          <div style="margin-bottom: 12px;">
            <span style="color: var(--text-muted); display: block; font-size: 10px; text-transform: uppercase; font-weight: 700; margin-bottom: 4px;">Broad Market Impact</span>
            <span class="badge ${isUp ? 'badge-news-good' : 'badge-news-bad'}" style="font-size: 11px; font-weight: 800;">
              🌐 ALL STOCKS (Beta-Weighted): ${isUp ? '+' : ''}${basePct.toFixed(1)}%
            </span>
          </div>
        `;
        }

        const pills = keys.map((ticker) => {
          const item = ev.impacts[ticker];
          const delta = item && item.delta_pct !== undefined ? item.delta_pct : 0;
          const isUp = delta >= 0;
          const displayName = ticker.startsWith('SECTOR_') ? `${ticker.replace('SECTOR_', '')} SECTOR` : ticker;
          return `
          <span style="display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 4px; font-family: var(--font-mono); font-size: 11px; font-weight: 800; background: ${isUp ? 'rgba(33, 134, 83, 0.1)' : 'rgba(220, 38, 38, 0.1)'}; color: ${isUp ? 'var(--price-up)' : 'var(--price-down)'}; border: 1px solid ${isUp ? 'rgba(33, 134, 83, 0.25)' : 'rgba(220, 38, 38, 0.25)'};">
            ${displayName} ${isUp ? '+' : ''}${delta.toFixed(1)}%
          </span>
        `;
        }).join(' ');

        return `
        <div style="margin-bottom: 12px;">
          <span style="color: var(--text-muted); display: block; font-size: 10px; text-transform: uppercase; font-weight: 700; margin-bottom: 4px;">Target Companies &amp; Price Impact</span>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">${pills}</div>
        </div>
      `;
      }
    }

    const impactVal = ev.deltaPct !== undefined ? ev.deltaPct : (ev.targetPriceMultiplier ? (ev.targetPriceMultiplier - 1) * 100 : 0);
    const isUp = impactVal >= 0;
    return `
    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; font-size: 11px; margin-bottom: 14px;">
      <div class="cream-panel" style="padding: 6px 10px;">
        <span style="color: var(--text-muted); display: block; font-size: 9px; text-transform: uppercase;">Affected Target</span>
        <strong style="color: var(--text-forest);">${ev.ticker || ev.scope || 'Broad Market'}</strong>
      </div>
      <div class="cream-panel" style="padding: 6px 10px;">
        <span style="color: var(--text-muted); display: block; font-size: 9px; text-transform: uppercase;">Engine Price Shock</span>
        <strong class="${isUp ? 'price-up' : 'price-down'}">${isUp ? '+' : ''}${Number(impactVal).toFixed(1)}%</strong>
      </div>
    </div>
  `;
  }

  function updateHostNewsLiveTimers(state) {
    if (!state || !state.gameState) return;
    const gs = state.gameState;
    const currentDay = gs.currentDay || 1;
    const elapsed = gs.elapsedSeconds || 0;
    const allNews = state.allScheduledNews || state.newsEvents || [];

    // Update Next Scheduled Wire Banner
    const bannerEl = document.getElementById('hostNewsNextBanner');
    if (bannerEl) {
      const upcoming = allNews.find((ev) => {
        const isTrig = ev.triggered || ev.status === 'PUBLISHED';
        const isCanc = ev.cancelled || ev.status === 'CANCELLED';
        const evDay = ev.day || 1;
        return !isTrig && !isCanc && evDay === currentDay && (ev.trigger_second || 0) >= elapsed;
      });

      if (upcoming) {
        const rem = Math.max(0, (upcoming.trigger_second || 0) - elapsed);
        const isLive = (gs.status === 'LIVE' || gs.status === 'RUNNING') && !gs.isPaused && gs.status !== 'STANDBY' && gs.status !== 'SETUP' && gs.status !== 'RESET';
        const isCountdown = gs.status === 'COUNTDOWN' || !!(gs.activeCountdown && (gs.activeCountdown.type === 'RESUME' || gs.activeCountdown.seconds > 0));
        const isActuallyPaused = !isLive && !isCountdown && (gs.status === 'PAUSED' || gs.isPaused === true) && gs.status !== 'STANDBY' && gs.status !== 'SCHEDULED' && gs.status !== 'SETUP' && gs.status !== 'RESET' && gs.status !== 'DAY_COMPLETED' && !gs.isConcluded;

        if (isActuallyPaused) {
          bannerEl.innerHTML = `<span style="color:#B45309;">⏸️ Market Paused:</span> <span style="color:var(--text-forest); font-weight:700;">${escapeHtml(upcoming.headline.slice(0, 50))}...</span> (<strong style="color:var(--text-forest);">${formatMMSS(rem)}</strong> remaining after resume)`;
        } else if (isCountdown) {
          bannerEl.innerHTML = `<span style="color:var(--price-up);">🔔 Market Starting:</span> <span style="color:var(--text-forest); font-weight:700;">${escapeHtml(upcoming.headline.slice(0, 50))}...</span> triggers at <strong>${formatMMSS(upcoming.trigger_second || 0)}</strong>`;
        } else if (gs.status === 'STANDBY') {
          bannerEl.innerHTML = `<span style="color:var(--text-forest);">⏳ Day ${currentDay} Standby:</span> First news wire <span style="color:var(--price-up); font-weight:700;">⚡ ${escapeHtml(upcoming.headline.slice(0, 50))}...</span> scheduled at <strong>${formatMMSS(upcoming.trigger_second || 0)}</strong> (starts on market open)`;
        } else if (gs.status === 'RESET' || gs.status === 'SETUP') {
          bannerEl.innerHTML = `🛠️ Event Configuration: News timeline will arm once event setup is locked.`;
        } else {
          bannerEl.innerHTML = `<span style="color:var(--price-up);">⚡ ${escapeHtml(upcoming.headline.slice(0, 50))}...</span> in <strong style="color:var(--text-forest);">${formatMMSS(rem)}</strong> (Day ${upcoming.day || 1} @ ${formatMMSS(upcoming.trigger_second || 0)})`;
        }
      } else {
        const futureWire = allNews.find((ev) => {
          const isTrig = ev.triggered || ev.status === 'PUBLISHED';
          const isCanc = ev.cancelled || ev.status === 'CANCELLED';
          const evDay = ev.day || 1;
          return !isTrig && !isCanc && evDay > currentDay;
        });
        if (futureWire) {
          bannerEl.innerHTML = `All Day ${currentDay} news triggered. Next news scheduled for <strong>Day ${futureWire.day || (currentDay + 1)}</strong>.`;
        } else {
          bannerEl.innerHTML = `✅ All championship scheduled breaking news concluded.`;
        }
      }
    }

    // Update each card timer badge
    allNews.forEach((ev) => {
      const badgeEl = document.getElementById(`newsTimerBadge_${ev.event_id || ev.id}`);
      if (!badgeEl) return;

      const isTriggered = ev.triggered || ev.status === 'PUBLISHED';
      const isCancelled = ev.cancelled || ev.status === 'CANCELLED';
      const evDay = ev.day || 1;

      if (isCancelled) {
        badgeEl.innerHTML = `<span class="badge" style="background:#FEE2E2; color:#991B1B;">❌ CANCELLED</span>`;
      } else if (isTriggered) {
        badgeEl.innerHTML = `<span class="badge badge-active">🟢 PUBLISHED • ACTIVE IMPACT</span>`;
      } else if (evDay < currentDay) {
        badgeEl.innerHTML = `<span class="badge" style="background:#F3F4F6; color:#6B7280;">⚪ DAY ${evDay} CONCLUDED</span>`;
      } else if (evDay > currentDay) {
        badgeEl.innerHTML = `<span class="badge" style="background:#EFF6FF; color:#1E40AF; border:1px solid #BFDBFE;">📅 DAY ${evDay} @ ${formatMMSS(ev.trigger_second || 0)}</span>`;
      } else {
        const remSec = Math.max(0, (ev.trigger_second || 0) - elapsed);
        const isLive = (gs.status === 'LIVE' || gs.status === 'RUNNING') && !gs.isPaused && gs.status !== 'STANDBY' && gs.status !== 'SETUP' && gs.status !== 'RESET';
        const isCountdown = gs.status === 'COUNTDOWN' || !!(gs.activeCountdown && (gs.activeCountdown.type === 'RESUME' || gs.activeCountdown.seconds > 0));
        const isActuallyPaused = !isLive && !isCountdown && (gs.status === 'PAUSED' || gs.isPaused === true) && gs.status !== 'STANDBY' && gs.status !== 'SCHEDULED' && gs.status !== 'SETUP' && gs.status !== 'RESET' && gs.status !== 'DAY_COMPLETED' && !gs.isConcluded;

        if (isLive) {
          if (remSec === 0) {
            badgeEl.innerHTML = `<span class="badge" style="background:#DCFCE7; color:#166534; font-weight:800;">⚡ TRIGGERING NOW...</span>`;
          } else if (remSec <= 60) {
            badgeEl.innerHTML = `<span class="badge news-imminent-pulse" style="background:#FEF3C7; color:#92400E; border:1px solid #F59E0B; font-weight:800;">⚠️ IMMINENT: IN ${remSec}s</span>`;
          } else {
            badgeEl.innerHTML = `<span class="badge" style="background:#EFF6FF; color:#1E40AF; border:1px solid #BFDBFE;">⏱️ Triggers in ${formatMMSS(remSec)}</span>`;
          }
        } else if (isCountdown) {
          badgeEl.innerHTML = `<span class="badge badge-active" style="background:#DCFCE7; color:#166534; border:1px solid #86EFAC; font-weight:800; animation: pulse 1s infinite;">🔔 STARTING (3-2-1)...</span>`;
        } else if (isActuallyPaused) {
          badgeEl.innerHTML = `<span class="badge badge-paused">⏸️ PAUSED (${formatMMSS(remSec)} rem)</span>`;
        } else if (gs.status === 'STANDBY') {
          badgeEl.innerHTML = `<span class="badge badge-champagne" style="font-weight:700;">⏳ AT ${formatMMSS(ev.trigger_second || 0)} (Day ${evDay})</span>`;
        } else {
          badgeEl.innerHTML = `<span class="badge badge-champagne">⏳ AT ${formatMMSS(ev.trigger_second || 0)}</span>`;
        }
      }
    });
  }

  function renderHostNews(state) {
    ensureHostNewsTicker();
    const newsContainer = document.getElementById('hostNewsList');
    if (!newsContainer) return;

    let newsItems = state.allScheduledNews || state.newsEvents || [];
    if (newsItems.length === 0) {
      newsContainer.innerHTML = `<div style="grid-column: 1 / -1; padding: 24px; text-align: center; color: var(--text-muted); font-style: italic;">No breaking news scheduled for this session.</div>`;
      return;
    }

    // Filter by day if selected
    if (currentHostNewsDayFilter !== 'ALL') {
      const targetDay = Number(currentHostNewsDayFilter);
      newsItems = newsItems.filter((ev) => (ev.day || 1) === targetDay);
    }

    const currentDay = (state.gameState && state.gameState.currentDay) || 1;
    const elapsedSec = (state.gameState && state.gameState.elapsedSeconds) || 0;
    const isLocked = state.gameState && (state.gameState.isEventLocked || state.gameState.configLocked);

    newsContainer.innerHTML = newsItems.map((ev) => {
      const isTriggered = ev.triggered || ev.status === 'PUBLISHED';
      const isCancelled = ev.cancelled || ev.status === 'CANCELLED';
      const evDay = ev.day || 1;
      const triggerSec = ev.trigger_second || 0;
      const remSec = !isTriggered && !isCancelled && evDay === currentDay ? Math.max(0, triggerSec - elapsedSec) : 0;

      let initialBadge = '';
      if (isCancelled) {
        initialBadge = '<span class="badge" style="background:#FEE2E2; color:#991B1B;">❌ CANCELLED</span>';
      } else if (isTriggered) {
        initialBadge = `<span class="badge badge-active">🟢 PUBLISHED AT ${getNewsWireTime(ev)}</span>`;
      } else if (evDay < currentDay) {
        initialBadge = `<span class="badge" style="background:#F3F4F6; color:#6B7280;">⚪ DAY ${evDay} CONCLUDED</span>`;
      } else if (evDay > currentDay) {
        initialBadge = `<span class="badge" style="background:#EFF6FF; color:#1E40AF; border:1px solid #BFDBFE;">📅 DAY ${evDay} @ ${formatMMSS(triggerSec)}</span>`;
      } else {
        const gs = state.gameState || {};
        const gsStatus = gs.status || 'STANDBY';
        const isLive = (gsStatus === 'LIVE' || gsStatus === 'RUNNING') && !gs.isPaused && gsStatus !== 'STANDBY' && gsStatus !== 'SETUP' && gsStatus !== 'RESET';
        const isCountdown = gsStatus === 'COUNTDOWN' || !!(gs.activeCountdown && (gs.activeCountdown.type === 'RESUME' || gs.activeCountdown.seconds > 0));
        const isActuallyPaused = !isLive && !isCountdown && (gsStatus === 'PAUSED' || gs.isPaused === true) && gsStatus !== 'STANDBY' && gsStatus !== 'SCHEDULED' && gsStatus !== 'SETUP' && gsStatus !== 'RESET' && gsStatus !== 'DAY_COMPLETED' && !gs.isConcluded;

        if (isLive) {
          const estTimeStr = ev.estimatedWallClock || (remSec > 0 ? new Date(Date.now() + remSec * 1000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }) + ' IST' : '');
          if (remSec === 0) {
            initialBadge = `<span class="badge" style="background:#DCFCE7; color:#166534; font-weight:800;">⚡ TRIGGERING NOW...</span>`;
          } else if (remSec <= 60 && remSec > 0) {
            initialBadge = `<span class="badge news-imminent-pulse" style="background:#FEF3C7; color:#92400E; border:1px solid #F59E0B; font-weight:800;">⚠️ IMMINENT: IN ${remSec}s (~${estTimeStr})</span>`;
          } else {
            initialBadge = `<span class="badge" style="background:#EFF6FF; color:#1E40AF; border:1px solid #BFDBFE;">⏱️ Triggers in ${formatMMSS(remSec)}</span>`;
          }
        } else if (isCountdown) {
          initialBadge = `<span class="badge badge-active" style="background:#DCFCE7; color:#166534; border:1px solid #86EFAC; font-weight:800; animation: pulse 1s infinite;">🔔 STARTING (3-2-1)...</span>`;
        } else if (isActuallyPaused) {
          initialBadge = `<span class="badge badge-paused">⏸️ PAUSED (${formatMMSS(remSec)} rem)</span>`;
        } else if (gsStatus === 'STANDBY') {
          initialBadge = `<span class="badge badge-champagne" style="font-weight:700;">⏳ AT ${formatMMSS(triggerSec)} (Day ${evDay})</span>`;
        } else {
          initialBadge = `<span class="badge badge-champagne">⏳ AT ${formatMMSS(triggerSec)}</span>`;
        }
      }

      return `
      <div class="cream-panel" style="padding: 16px; border: 1px solid ${isTriggered ? 'var(--subtle-border)' : 'var(--champagne-accent)'}; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span class="badge badge-champagne" style="font-size: 10px; font-weight: 800;">DAY ${evDay}</span>
              <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); font-weight: 700;">${ev.event_id || ev.id}</span>
              <span style="font-size: 10px; color: var(--text-muted);">${isTriggered ? `🕒 ${getNewsWireTime(ev)}` : `@ ${formatMMSS(triggerSec)}`}</span>
            </div>
            <div id="newsTimerBadge_${ev.event_id || ev.id}">${initialBadge}</div>
          </div>

          <h4 style="font-size: 15px; font-weight: 800; color: var(--text-forest); margin: 0 0 6px 0; line-height: 1.35;">${escapeHtml(ev.headline)}</h4>
          <p style="font-size: 12px; color: var(--text-muted); line-height: 1.45; margin-bottom: 12px;">${escapeHtml(ev.simple_explanation || ev.explanation || '')}</p>

          ${formatNewsImpactsHtml(ev)}
        </div>

        <div>
          ${isLocked ? `
            <div style="font-size: 10px; color: var(--text-muted); margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
              <span>🔒 Automated Event Schedule Locked</span>
            </div>
          ` : ''}

          <div style="margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--subtle-border); display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--text-muted); font-weight: 700;">
            <span style="display: inline-flex; align-items: center; gap: 5px;">
              <span class="dot-pulse-green"></span> 🔒 Rigid Schedule Automated
            </span>
            <button type="button" class="btn btn-outline" style="font-size: 10.5px; padding: 2px 7px; display: inline-flex; align-items: center; gap: 4px;" onclick="openFullNewsModal('${ev.event_id || ev.id}')">
              ${renderSvgIcon('book', '', '11px')} Full Story
            </button>
          </div>
        </div>
      </div>
    `;
    }).join('');

    updateHostNewsLiveTimers(state);
  }

  function hostPublishNewsNow(eventId) {
    if (!ws || !sessionToken) return;
    // Server expects 'event_id' field name
    ws.send(JSON.stringify({ action: 'HOST_PUBLISH_NEWS_NOW', session_token: sessionToken, event_id: eventId }));
    showOrderToast('⚡ Breaking news published! Price shock transmitted to all desks.', true);
  }

  function hostCancelNews(eventId) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({ action: 'HOST_CANCEL_NEWS', session_token: sessionToken, event_id: eventId }));
    showOrderToast('News item cancelled and removed from the schedule.', true);
  }

  function hostDuplicateNews(eventId) {
    if (!ws || !sessionToken) return;
    ws.send(JSON.stringify({ action: 'HOST_DUPLICATE_NEWS', session_token: sessionToken, event_id: eventId }));
    showOrderToast('📋 News item duplicated. Edit the copy in the news centre.', true);
  }

  // ==========================================
  // FINANCIAL ANALYSIS & TEAM INVESTMENT CONTROLLERS
  // ==========================================
  let currentInvestSort = 'rank_asc';
  let currentInvestFilter = '';

  function filterTeamInvestments() {
    const searchInput = document.getElementById('hostInvestSearch');
    const sortSelect = document.getElementById('hostInvestSort');
    if (searchInput) currentInvestFilter = (searchInput.value || '').trim().toLowerCase();
    if (sortSelect) currentInvestSort = sortSelect.value || 'rank_asc';
    if (latestState) renderHostAnalysis(latestState);
  }

  function renderHostAnalysis(state) {
    const tbody = document.getElementById('hostFinancialAnalysisTbody');
    if (!tbody) return;

    let rawList = state.teamInvestments;
    if (!rawList || rawList.length === 0) {
      if (state.finalResultsSnapshot && state.finalResultsSnapshot.rankings) {
        rawList = state.finalResultsSnapshot.rankings.map(r => ({
          rank: r.rank,
          teamId: r.teamId || `team_${r.rank}`,
          teamName: r.teamName,
          members: r.members || '',
          startingCash: r.startingCash || 1000000,
          availableCash: r.cash,
          investedCost: (r.startingCash || 1000000) - r.cash,
          holdingsMarketValue: r.holdingsValue,
          portfolioValue: r.totalPortfolioValue,
          netPnl: r.netProfitLoss,
          returnPct: r.returnPct,
          tradeCount: r.tradeCount,
          distinctHoldings: r.holdingsCount || 0,
          brokerageFees: r.brokerageFees || 0
        }));
      } else if (state.teams) {
        rawList = Object.keys(state.teams).map((tId, idx) => {
          const t = state.teams[tId];
          return {
            rank: idx + 1,
            teamId: tId,
            teamName: t.name || tId,
            members: t.members || '',
            startingCash: t.startingCash || 1000000,
            availableCash: t.cash || 0,
            investedCost: 0,
            holdingsMarketValue: (t.totalValue || t.cash || 0) - (t.cash || 0),
            portfolioValue: t.totalValue || t.cash || 0,
            netPnl: (t.totalValue || t.cash || 0) - (t.startingCash || 1000000),
            returnPct: ((t.totalValue || t.cash || 0) - (t.startingCash || 1000000)) / (t.startingCash || 1000000) * 100,
            tradeCount: (t.tradeHistory || []).length,
            distinctHoldings: Object.keys(t.holdings || {}).filter(k => (t.holdings[k] || 0) > 0).length,
            brokerageFees: 0
          };
        });
      } else {
        rawList = [];
      }
    }

    // Filter
    let filtered = rawList;
    if (currentInvestFilter) {
      filtered = rawList.filter(t =>
        (t.teamName || '').toLowerCase().includes(currentInvestFilter) ||
        (t.members || '').toLowerCase().includes(currentInvestFilter) ||
        (t.teamId || '').toLowerCase().includes(currentInvestFilter)
      );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (currentInvestSort) {
        case 'rank_desc': return (b.rank || 0) - (a.rank || 0);
        case 'val_desc': case 'portfolio': return (b.portfolioValue || 0) - (a.portfolioValue || 0);
        case 'pnl_desc': case 'pnl': return (b.netPnl || 0) - (a.netPnl || 0);
        case 'cash_desc': case 'cash': return (b.availableCash || 0) - (a.availableCash || 0);
        case 'cost_desc': case 'cost': return (b.investedCost || 0) - (a.investedCost || 0);
        case 'mkt_desc': case 'holdings': return (b.holdingsMarketValue || 0) - (a.holdingsMarketValue || 0);
        case 'return_desc': case 'return': return (b.returnPct || 0) - (a.returnPct || 0);
        case 'name_asc': case 'name': return (a.teamName || '').localeCompare(b.teamName || '');
        case 'rank_asc':
        default:
          return (a.rank || 0) - (b.rank || 0);
      }
    });

    if (sorted.length === 0) {
      tbody.innerHTML = `<tr><td colspan="13" style="padding: 24px; text-align: center; color: var(--text-muted); font-style: italic;">No matching team portfolios found.</td></tr>`;
      return;
    }

    tbody.innerHTML = sorted.map((team) => {
      const isProfit = (team.netPnl !== undefined ? team.netPnl : 0) >= 0;
      const pnlVal = team.netPnl !== undefined ? team.netPnl : 0;
      const retVal = team.returnPct !== undefined ? team.returnPct : 0;
      const availCash = team.availableCash !== undefined ? team.availableCash : 0;
      const invCost = team.investedCost !== undefined ? team.investedCost : 0;
      const mktVal = team.holdingsMarketValue !== undefined ? team.holdingsMarketValue : 0;
      const portVal = team.portfolioValue !== undefined ? team.portfolioValue : 0;
      const distinctHoldings = team.distinctHoldings !== undefined ? team.distinctHoldings : (team.holdingsDetail ? team.holdingsDetail.length : '—');

      return `
      <tr style="border-bottom: 1px solid var(--subtle-border);">
        <td style="padding: 10px; font-weight: 800; color: ${team.rank === 1 ? 'var(--champagne-accent)' : 'inherit'};">#${team.rank}</td>
        <td style="padding: 10px; font-weight: 700; color: var(--text-forest);">${escapeHtml(team.teamName)}</td>
        <td style="padding: 10px; color: var(--text-muted); font-size: 11px;">${escapeHtml(team.members || '—')}</td>
        <td style="padding: 10px; text-align: right;">${formatINR(team.startingCash || 1000000)}</td>
        <td style="padding: 10px; text-align: right; color: #1E293B; font-weight: 600;">${formatINR(availCash)}</td>
        <td style="padding: 10px; text-align: right; color: var(--text-muted);">${formatINR(invCost)}</td>
        <td style="padding: 10px; text-align: right; font-weight: 600;">${formatINR(mktVal)}</td>
        <td style="padding: 10px; text-align: right; font-weight: 800; color: var(--text-forest);">${formatINR(portVal)}</td>
        <td style="padding: 10px; text-align: right; font-weight: 800;" class="${isProfit ? 'price-up' : 'price-down'}">
          ${isProfit ? '+' : ''}${formatINR(pnlVal)}
        </td>
        <td style="padding: 10px; text-align: right; font-weight: 800;" class="${isProfit ? 'price-up' : 'price-down'}">
          ${isProfit ? '+' : ''}${retVal.toFixed(2)}%
        </td>
        <td style="padding: 10px; text-align: center;">${distinctHoldings}</td>
        <td style="padding: 10px; text-align: center;">${team.tradeCount || 0}</td>
        <td style="padding: 10px; text-align: center;">
          <button type="button" class="btn btn-outline" style="font-size: 11px; padding: 3px 8px;" onclick="openTeamInvestmentDetail('${team.teamId}')">🔍 View Details</button>
        </td>
      </tr>
    `;
    }).join('');
  }

  function openTeamInvestmentDetail(teamId) {
    if (!latestState) return;
    const list = latestState.teamInvestments || [];
    let team = list.find(t => t.teamId === teamId);
    if (!team && latestState.teams && latestState.teams[teamId]) {
      const tData = latestState.teams[teamId];
      team = {
        teamId,
        teamName: tData.name || teamId,
        members: tData.members || '',
        availableCash: tData.cash || 0,
        startingCash: tData.startingCash || 1000000,
        portfolioValue: tData.totalValue || tData.cash || 0,
        investedCost: 0,
        holdingsMarketValue: (tData.totalValue || tData.cash || 0) - (tData.cash || 0),
        netPnl: (tData.totalValue || tData.cash || 0) - (tData.startingCash || 1000000),
        returnPct: ((tData.totalValue || tData.cash || 0) - (tData.startingCash || 1000000)) / (tData.startingCash || 1000000) * 100,
        tradeCount: (tData.tradeHistory || []).length,
        holdingsDetail: [],
        orders: tData.tradeHistory || []
      };
    }
    if (!team) return;

    const isProfit = (team.netPnl || 0) >= 0;
    const nameEl = document.getElementById('invModalTeamName');
    const memEl = document.getElementById('invModalMembers') || document.getElementById('invModalTeamMembers');
    const cashEl = document.getElementById('invModalCash');
    const costEl = document.getElementById('invModalCost');
    const mktEl = document.getElementById('invModalMarketVal') || document.getElementById('invModalMktVal');
    const totEl = document.getElementById('invModalPortfolioVal') || document.getElementById('invModalTotalVal');
    const pnlEl = document.getElementById('invModalNetPnl');
    const retEl = document.getElementById('invModalReturnPct');
    const tradesEl = document.getElementById('invModalTrades');

    if (nameEl) nameEl.textContent = team.teamName;
    if (memEl) memEl.textContent = `Members: ${team.members || 'Unassigned'} • Team ID: ${team.teamId}`;
    if (cashEl) cashEl.textContent = formatINR(team.availableCash || 0);
    if (costEl) costEl.textContent = formatINR(team.investedCost || 0);
    if (mktEl) mktEl.textContent = formatINR(team.holdingsMarketValue || 0);
    if (totEl) totEl.textContent = formatINR(team.portfolioValue || 0);

    if (pnlEl) {
      pnlEl.textContent = `${isProfit ? '+' : ''}${formatINR(team.netPnl || 0)}`;
      pnlEl.className = isProfit ? 'price-up' : 'price-down';
    }

    if (retEl) {
      retEl.textContent = `${isProfit ? '+' : ''}${(team.returnPct || 0).toFixed(2)}%`;
      retEl.className = isProfit ? 'price-up' : 'price-down';
    }

    if (tradesEl) tradesEl.textContent = `${team.tradeCount || 0} trades`;

    // Render Horizontal Segmented Allocation Bar
    const allocBar = document.getElementById('invModalAllocBar');
    if (allocBar) {
      const totalVal = Math.max(1, team.portfolioValue || 1);
      const cashPct = Math.max(0, Math.min(100, ((team.availableCash || 0) / totalVal) * 100));
      const holdings = team.holdingsDetail || [];

      const palette = ['#3F6292', '#059669', '#8E6D3B', '#7C3AED', '#DB2777', '#0891B2', '#D97706', '#4B5563'];
      let segsHtml = '';
      segsHtml += `<div class="team-alloc-seg" style="width: ${cashPct.toFixed(1)}%; background: #D97706;" title="Available Cash: ${cashPct.toFixed(1)}% (₹${Math.round(team.availableCash || 0).toLocaleString('en-IN')})">Cash: ${cashPct.toFixed(0)}%</div>`;

      holdings.forEach((h, idx) => {
        const segPct = Math.max(0, Math.min(100, (h.marketValue / totalVal) * 100));
        if (segPct > 0.5) {
          const color = palette[idx % palette.length];
          segsHtml += `<div class="team-alloc-seg" style="width: ${segPct.toFixed(1)}%; background: ${color};" title="${h.ticker}: ${segPct.toFixed(1)}% (₹${Math.round(h.marketValue).toLocaleString('en-IN')})">${h.ticker}: ${segPct.toFixed(0)}%</div>`;
        }
      });
      allocBar.innerHTML = segsHtml;
    }

    // Render Holdings Table
    const hTbody = document.getElementById('invModalHoldingsTbody');
    if (hTbody) {
      const holdings = team.holdingsDetail || [];
      if (holdings.length === 0) {
        hTbody.innerHTML = `<tr><td colspan="10" style="padding: 20px; text-align: center; color: var(--text-muted); font-style: italic;">No equity positions held. Portfolio is 100% Liquid Cash.</td></tr>`;
      } else {
        hTbody.innerHTML = holdings.map(h => {
          const hUp = (h.unrealizedPnl || 0) >= 0;
          return `
          <tr style="border-bottom: 1px solid var(--subtle-border);">
            <td style="padding: 8px; font-weight: 800; color: var(--text-forest);">${escapeHtml(h.ticker)} <span style="font-size: 11px; font-weight: normal; color: var(--text-muted);">${escapeHtml(h.name || '')}</span></td>
            <td style="padding: 8px; font-size: 11px; color: var(--text-muted);">${escapeHtml(h.sector || '')}</td>
            <td style="padding: 8px; text-align: center; font-weight: 700;">${h.quantity !== undefined ? h.quantity : (h.qty !== undefined ? h.qty : 0)}</td>
            <td style="padding: 8px; text-align: right;">₹${(h.avgBuyPrice || 0).toFixed(2)}</td>
            <td style="padding: 8px; text-align: right;">${formatINR(h.investedCost || 0)}</td>
            <td style="padding: 8px; text-align: right;">₹${(h.currentPrice || 0).toFixed(2)}</td>
            <td style="padding: 8px; text-align: right; font-weight: 700;">${formatINR(h.marketValue || 0)}</td>
            <td style="padding: 8px; text-align: right; font-weight: 700;" class="${hUp ? 'price-up' : 'price-down'}">
              ${hUp ? '+' : ''}${formatINR(h.unrealizedPnl || 0)}
            </td>
            <td style="padding: 8px; text-align: right; font-weight: 700;" class="${hUp ? 'price-up' : 'price-down'}">
              ${hUp ? '+' : ''}${(h.returnPct || 0).toFixed(2)}%
            </td>
            <td style="padding: 8px; text-align: right; font-weight: 700; color: var(--text-muted);">${(h.allocPct || 0).toFixed(1)}%</td>
          </tr>
        `;
        }).join('');
      }
    }

    // Render Orders Log
    const oTbody = document.getElementById('invModalOrdersTbody');
    if (oTbody) {
      const orders = team.orders || [];
      if (orders.length === 0) {
        oTbody.innerHTML = `<tr><td colspan="7" style="padding: 16px; text-align: center; color: var(--text-muted); font-style: italic;">No orders executed yet.</td></tr>`;
      } else {
        oTbody.innerHTML = orders.slice(-15).reverse().map(o => `
        <tr style="border-bottom: 1px solid var(--subtle-border);">
          <td style="padding: 6px; font-size: 11px; color: var(--text-muted);">${formatClock12H(o.timestamp, true)}</td>
          <td style="padding: 6px; font-weight: 800; color: ${o.orderType === 'BUY' ? 'var(--price-up)' : 'var(--price-down)'};">${o.orderType}</td>
          <td style="padding: 6px; font-weight: 700;">${escapeHtml(o.ticker)}</td>
          <td style="padding: 6px; text-align: center;">${o.quantity}</td>
          <td style="padding: 6px; text-align: right;">₹${(o.price || 0).toFixed(2)}</td>
          <td style="padding: 6px; text-align: right; font-weight: 700;">${formatINR(o.totalImpact || (o.quantity * o.price))}</td>
          <td style="padding: 6px; text-align: center;"><span class="badge badge-active" style="font-size: 9px; padding: 1px 6px;">FILLED</span></td>
        </tr>
      `).join('');
      }
    }

    const modal = document.getElementById('teamInvestmentDetailModal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeTeamInvestmentDetail() {
    const modal = document.getElementById('teamInvestmentDetailModal');
    if (modal) modal.classList.add('hidden');
  }

  function downloadResultsSnapshotJSON() {
    if (!latestState) return;
    const snapshot = latestState.finalResultsSnapshot || generateClientSnapshotFromLeaderboard(latestState);
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(snapshot, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute('download', `Championship_Final_Financial_Analysis_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // ==========================================
  // DEDICATED SOUND SYSTEM & AUDIO CONTROLLERS
  // ==========================================
  function renderSoundConsoleView(state) {
    if (!state || !state.gameState) return;
    const audioSettings = state.gameState.audioSettings || {};
    const volDisplay = document.getElementById('soundConsoleVolumeDisplay');
    if (volDisplay) {
      const rawVol = audioSettings.masterVolume !== undefined ? audioSettings.masterVolume : 85;
      const volPct = Math.round(rawVol > 1 ? rawVol : rawVol * 100);
      volDisplay.textContent = `${volPct}%${audioSettings.muted ? ' (Muted)' : ''}`;
    }

    // Check Web Audio Autoplay Policy status (DEF-032 / FLOW-005)
    const overlay = document.getElementById('soundAutoplayUnlockOverlay');
    if (overlay) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioEngineContext && AudioCtx) {
        try {
          audioEngineContext = (typeof getSharedAudioContext === 'function' ? getSharedAudioContext() : null) || new AudioCtx();
        } catch (e) { }
      }
      if (!audioEngineContext || audioEngineContext.state !== 'running') {
        overlay.classList.remove('hidden');
      } else {
        overlay.classList.add('hidden');
      }
    }
  }

  function renderHostSoundTab(state) {
    if (!state || !state.gameState) return;
    const audio = state.gameState.audioSettings || { masterVolume: 85, muted: false, categories: {} };
    const rawVol = audio.masterVolume !== undefined ? audio.masterVolume : 85;
    const volVal = Math.round(rawVol > 1 ? rawVol : rawVol * 100);

    const slider = document.getElementById('hostSoundMasterVolSlider');
    const valDisplay = document.getElementById('hostSoundMasterVolVal');
    if (slider && document.activeElement !== slider) {
      slider.value = volVal;
    }
    if (valDisplay) {
      valDisplay.textContent = volVal + '%';
    }

    const btnMute = document.getElementById('btnHostToggleMute');
    if (btnMute) {
      btnMute.textContent = audio.muted ? '🔊 Unmute All Audio' : '🔇 Mute All Audio';
      btnMute.className = audio.muted ? 'btn btn-primary' : 'btn btn-outline';
    }

    const connBadge = document.getElementById('hostSoundConsoleConnBadge');
    if (connBadge) {
      if (state.gameState.soundConsoleConnected) {
        connBadge.className = 'badge badge-active';
        connBadge.style.background = '#ECFDF5';
        connBadge.style.color = '#065F46';
        connBadge.textContent = '🟢 Dedicated Sound Laptop Connected (Hardware Active)';
      } else {
        connBadge.className = 'badge';
        connBadge.style.background = '#FEE2E2';
        connBadge.style.color = '#991B1B';
        connBadge.textContent = '⚠️ No Dedicated Sound Laptop Connected';
      }
    }
  }

  function updateHostAudioSettings() {
    const slider = document.getElementById('hostSoundMasterVolSlider');
    const vol = slider ? parseInt(slider.value, 10) : 85;
    const valDisplay = document.getElementById('hostSoundMasterVolVal');
    if (valDisplay) valDisplay.textContent = vol + '%';

    const catLifecycle = document.getElementById('audioCatLifecycle') ? document.getElementById('audioCatLifecycle').checked : true;
    const catNews = document.getElementById('audioCatNews') ? document.getElementById('audioCatNews').checked : true;
    const catAlerts = document.getElementById('audioCatAlerts') ? document.getElementById('audioCatAlerts').checked : true;
    const catPres = document.getElementById('audioCatPresentation') ? document.getElementById('audioCatPresentation').checked : true;

    if (ws && sessionToken && currentRole === 'HOST') {
      ws.send(JSON.stringify({
        action: 'HOST_UPDATE_AUDIO_SETTINGS',
        session_token: sessionToken,
        masterVolume: vol,
        categories: {
          lifecycle: catLifecycle,
          news: catNews,
          alerts: catAlerts,
          presentation: catPres
        }
      }));
    }
  }

  function toggleHostAudioMute() {
    if (!latestState || !latestState.gameState) return;
    const currentMuted = !!(latestState.gameState.audioSettings && latestState.gameState.audioSettings.muted);
    if (ws && sessionToken && currentRole === 'HOST') {
      ws.send(JSON.stringify({
        action: 'HOST_UPDATE_AUDIO_SETTINGS',
        session_token: sessionToken,
        muted: !currentMuted
      }));
    }
  }

  function testRemoteAudioCue(cueName, category) {
    if (ws && sessionToken && currentRole === 'HOST') {
      ws.send(JSON.stringify({
        action: 'HOST_TEST_SOUND_CUE',
        session_token: sessionToken,
        cueName: cueName,
        category: category
      }));
      showOrderToast(`Dispatched test cue [${cueName}] to all authorized sound outputs`, true);
    }
  }

  function testLocalSoundCue(cueName) {
    playInstitutionalSound(cueName);
  }

  let audioEngineContext = null;
  function unlockAudioSystem() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioEngineContext) {
        audioEngineContext = (typeof getSharedAudioContext === 'function' ? getSharedAudioContext() : null) || new AudioCtx();
      }
      if (audioEngineContext.state === 'suspended') {
        audioEngineContext.resume();
      }
      const overlay = document.getElementById('soundAutoplayUnlockOverlay');
      if (overlay) overlay.classList.add('hidden');
      const banner = document.getElementById('soundUnlockBanner');
      if (banner) banner.classList.add('hidden');
      const badge = document.getElementById('soundConsoleStatusBadge');
      if (badge) {
        badge.textContent = '🟢 Audio Engine Armed & Ready';
        badge.style.background = '#ECFDF5';
        badge.style.color = '#065F46';
        badge.style.borderColor = '#A7F3D0';
      }
      const ctxStatus = document.getElementById('soundConsoleContextStatus');
      if (ctxStatus) {
        ctxStatus.textContent = 'Running (Unlocked)';
        ctxStatus.style.color = 'var(--price-up)';
      }
      playInstitutionalSound('bell_open');
      showOrderToast('🔊 Audio Engine Activated! PA Speaker connection verified.', true);
    } catch (e) {
      console.error('Audio unlock error:', e);
    }
  }

  const processedCueIds = new Set();
  let soundConsoleCueCounter = 0;
  function handleIncomingAudioCue(msg) {
    if (!msg || !msg.cueId) return;
    if (processedCueIds.has(msg.cueId)) return;
    processedCueIds.add(msg.cueId);
    if (processedCueIds.size > 200) {
      const first = processedCueIds.values().next().value;
      processedCueIds.delete(first);
    }

    appendSoundConsoleLog(msg);

    // Check audio settings
    if (latestState && latestState.gameState && latestState.gameState.audioSettings) {
      const audio = latestState.gameState.audioSettings;
      if (audio.muted) return;
      if (msg.category && audio.categories && audio.categories[msg.category] === false) return;
    }

    // During active synchronized countdown or immediately following it, the visual countdown engine plays frame-locked tones locally
    // Ignore remote countdown_tick or bell_open to prevent duplicated/delayed sound clashes!
    if ((currentCountdownId || (Date.now() - lastCountdownFinishedTime < 1500)) && (msg.cueName === 'countdown_tick' || msg.cueName === 'bell_open')) {
      return;
    }

    playInstitutionalSound(msg.cueName);
  }

  function appendSoundConsoleLog(msg) {
    const tbody = document.getElementById('soundCueTableBody');
    if (!tbody) return;
    soundConsoleCueCounter++;
    const counterEl = document.getElementById('soundConsoleCuesCount');
    if (counterEl) counterEl.textContent = soundConsoleCueCounter;

    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');

    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid var(--subtle-border)';
    tr.innerHTML = `
    <td style="padding: 8px;">${timeStr}</td>
    <td style="padding: 8px; color: var(--text-muted);">${msg.cueId.slice(0, 8)}...</td>
    <td style="padding: 8px; font-weight: 700; color: #5B21B6;">${msg.cueName}</td>
    <td style="padding: 8px;"><span class="badge" style="font-size: 9px;">${msg.category || 'general'}</span></td>
    <td style="padding: 8px; text-align: center;">${Math.round((msg.volume || 0.85) * 100)}%</td>
    <td style="padding: 8px; text-align: right; color: var(--price-up); font-weight: 700;">✓ Played</td>
  `;
    if (tbody.children.length === 1 && tbody.children[0].textContent.includes('No audio cues')) {
      tbody.innerHTML = '';
    }
    tbody.insertBefore(tr, tbody.firstChild);
  }

  // ==========================================
  // CINEMATIC WINNER PRESENTATION STAGE
  // ==========================================
  function renderWinnerPresentationView(state) {
    if (!state || !state.gameState) return;
    latestState = state;
    const presState = state.gameState.presentationState || {};
    const currentScene = presState.scene || presState.currentScene || 'INTRO';
    const snapshot = state.finalResultsSnapshot || generateClientSnapshotFromLeaderboard(state);
    if (snapshot) snapshot.eventId = state.gameState.eventId;

    // Show / hide host toolbar depending on whether user is HOST
    const hostToolbar = document.getElementById('presHostToolbar');
    if (hostToolbar) {
      if (currentRole === 'HOST') hostToolbar.classList.remove('hidden');
      else hostToolbar.classList.add('hidden');
    }

    renderPresentationScene(currentScene, snapshot);
  }

  function generateClientSnapshotFromLeaderboard(state) {
    const lb = state.leaderboard || [];
    const startCash = (state.gameState && state.gameState.startingCash) || 500000;
    const rankings = lb.map((t, idx) => {
      const teamStartCash = t.startingCash ?? startCash;
      const cash = t.cash !== undefined ? t.cash : 0;
      const holdingsVal = t.holdingsValue !== undefined ? t.holdingsValue : 0;
      const netWorth = t.netWorth !== undefined ? t.netWorth : (cash + holdingsVal);
      const pnl = t.totalPnl !== undefined ? t.totalPnl : +(netWorth - teamStartCash).toFixed(2);
      const retPct = t.pnlPct !== undefined ? t.pnlPct : (teamStartCash > 0 ? +((pnl / teamStartCash) * 100).toFixed(2) : 0);
      return {
        rank: idx + 1,
        teamId: t.id || t.username,
        teamName: t.name,
        members: t.members || '',
        startingCash: teamStartCash,
        cash: cash,
        holdingsValue: holdingsVal,
        totalPortfolioValue: netWorth,
        netProfitLoss: pnl,
        returnPct: retPct,
        tradeCount: t.tradeCount || 0,
        brokerageFees: t.totalFeesPaid ?? t.brokerageFees ?? 0,
        summaryReview: pnl > 0 ? 'Profitable Equity Growth' : 'Capital Preservation'
      };
    });
    return {
      championshipTitle: (state.gameState && state.gameState.title) || 'The Trading Floor Championship',
      finalizedAt: new Date().toISOString(),
      rankings: rankings
    };
  }

  function renderPresentationScene(sceneName, snapshot) {
    if (!snapshot || !snapshot.rankings) return;
    const scenes = ['sceneIntro', 'sceneBronze', 'sceneSilver', 'sceneChampion', 'scenePodium', 'sceneLeaderboard'];
    scenes.forEach((s) => {
      const el = document.getElementById(s);
      if (el) el.classList.add('hidden');
    });

    const badge = document.getElementById('presSceneBadge');
    const rankings = snapshot.rankings || [];
    const normScene = (sceneName || '').replace(/^SCENE_/, '').toUpperCase();

    if (normScene === 'BRONZE') {
      const bronzeTeam = rankings[2] || rankings[rankings.length - 1] || { teamName: '—', totalPortfolioValue: 0, netProfitLoss: 0, returnPct: 0 };
      document.getElementById('presBronzeTeam').textContent = bronzeTeam.teamName;
      document.getElementById('presBronzeMembers').textContent = bronzeTeam.members ? `Traders: ${bronzeTeam.members}` : '';
      document.getElementById('presBronzeVal').textContent = formatINR(bronzeTeam.totalPortfolioValue);
      const pnl = bronzeTeam.netProfitLoss;
      const pnlEl = document.getElementById('presBronzePnl');
      pnlEl.textContent = `${pnl >= 0 ? '+' : ''}${formatINR(pnl)}`;
      pnlEl.className = pnl >= 0 ? 'price-up' : 'price-down';
      const retEl = document.getElementById('presBronzeReturn');
      retEl.textContent = `${bronzeTeam.returnPct >= 0 ? '+' : ''}${bronzeTeam.returnPct.toFixed(2)}%`;
      retEl.className = bronzeTeam.returnPct >= 0 ? 'price-up' : 'price-down';
      document.getElementById('sceneBronze').classList.remove('hidden');
      if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 2: 🥉 BRONZE MEDALIST';
    } else if (normScene === 'SILVER') {
      const silverTeam = rankings[1] || rankings[0] || { teamName: '—', totalPortfolioValue: 0, netProfitLoss: 0, returnPct: 0 };
      document.getElementById('presSilverTeam').textContent = silverTeam.teamName;
      document.getElementById('presSilverMembers').textContent = silverTeam.members ? `Traders: ${silverTeam.members}` : '';
      document.getElementById('presSilverVal').textContent = formatINR(silverTeam.totalPortfolioValue);
      const pnl = silverTeam.netProfitLoss;
      const pnlEl = document.getElementById('presSilverPnl');
      pnlEl.textContent = `${pnl >= 0 ? '+' : ''}${formatINR(pnl)}`;
      pnlEl.className = pnl >= 0 ? 'price-up' : 'price-down';
      const retEl = document.getElementById('presSilverReturn');
      retEl.textContent = `${silverTeam.returnPct >= 0 ? '+' : ''}${silverTeam.returnPct.toFixed(2)}%`;
      retEl.className = silverTeam.returnPct >= 0 ? 'price-up' : 'price-down';
      document.getElementById('sceneSilver').classList.remove('hidden');
      if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 3: 🥈 SILVER RUNNER-UP';
    } else if (normScene === 'CHAMPION' || normScene === 'GOLD') {
      const champ = rankings[0] || { teamName: '—', totalPortfolioValue: 0, netProfitLoss: 0, returnPct: 0 };
      document.getElementById('presChampionTeam').textContent = champ.teamName;
      document.getElementById('presChampionMembers').textContent = champ.members ? `Traders: ${champ.members}` : '';
      document.getElementById('presChampionVal').textContent = formatINR(champ.totalPortfolioValue);
      const pnl = champ.netProfitLoss;
      const pnlEl = document.getElementById('presChampionPnl');
      pnlEl.textContent = `${pnl >= 0 ? '+' : ''}${formatINR(pnl)}`;
      pnlEl.className = pnl >= 0 ? 'price-up' : 'price-down';
      const retEl = document.getElementById('presChampionReturn');
      retEl.textContent = `${champ.returnPct >= 0 ? '+' : ''}${champ.returnPct.toFixed(2)}%`;
      retEl.className = champ.returnPct >= 0 ? 'price-up' : 'price-down';
      document.getElementById('sceneChampion').classList.remove('hidden');
      if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 4: 🏆 GRAND CHAMPION';

      // Ceremony audio idempotency: prevent replaying fanfare on browser refresh (DEF-030)
      const eventId = (snapshot && snapshot.eventId) || (latestState && latestState.gameState && latestState.gameState.eventId) || 'event';
      const audioKey = eventId + '_' + normScene;
      let lastPlayedAudioKey = null;
      try {
        lastPlayedAudioKey = sessionStorage.getItem('last_ceremony_audio_key');
      } catch (e) { }

      if (lastPlayedAudioKey !== audioKey) {
        try {
          sessionStorage.setItem('last_ceremony_audio_key', audioKey);
        } catch (e) { }
        playDramaticWinnerReveal();
      }
    } else if (normScene === 'PODIUM') {
      const t1 = rankings[0] || { teamName: '—', totalPortfolioValue: 0, returnPct: 0 };
      const t2 = rankings[1] || { teamName: '—', totalPortfolioValue: 0, returnPct: 0 };
      const t3 = rankings[2] || { teamName: '—', totalPortfolioValue: 0, returnPct: 0 };

      document.getElementById('podium1Team').textContent = t1.teamName;
      document.getElementById('podium1Members').textContent = t1.members || '';
      document.getElementById('podium1Val').textContent = formatINR(t1.totalPortfolioValue);
      document.getElementById('podium1Return').textContent = `${t1.returnPct >= 0 ? '+' : ''}${t1.returnPct.toFixed(2)}%`;

      document.getElementById('podium2Team').textContent = t2.teamName;
      document.getElementById('podium2Members').textContent = t2.members || '';
      document.getElementById('podium2Val').textContent = formatINR(t2.totalPortfolioValue);
      document.getElementById('podium2Return').textContent = `${t2.returnPct >= 0 ? '+' : ''}${t2.returnPct.toFixed(2)}%`;

      document.getElementById('podium3Team').textContent = t3.teamName;
      document.getElementById('podium3Members').textContent = t3.members || '';
      document.getElementById('podium3Val').textContent = formatINR(t3.totalPortfolioValue);
      document.getElementById('podium3Return').textContent = `${t3.returnPct >= 0 ? '+' : ''}${t3.returnPct.toFixed(2)}%`;

      document.getElementById('scenePodium').classList.remove('hidden');
      if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 5: 🎖️ GRAND PODIUM';
    } else if (normScene === 'LEADERBOARD' || normScene === 'STANDINGS') {
      const tbody = document.getElementById('presLeaderboardTbody');
      if (tbody) {
        tbody.innerHTML = rankings.map((r) => {
          const isUp = r.returnPct >= 0;
          return `
          <tr style="border-bottom: 1px solid var(--subtle-border);">
            <td style="padding: 10px; font-weight: 800; color: ${r.rank === 1 ? 'var(--champagne-accent)' : 'inherit'};">#${r.rank}</td>
            <td style="padding: 10px; font-weight: 800; color: var(--text-forest);">${escapeHtml(r.teamName)}</td>
            <td style="padding: 10px; color: var(--text-muted); font-size: 11px;">${escapeHtml(r.members || '—')}</td>
            <td style="padding: 10px; text-align: right;">${formatINR(r.startingCash)}</td>
            <td style="padding: 10px; text-align: right;">${formatINR(r.cash)}</td>
            <td style="padding: 10px; text-align: right;">${formatINR(r.holdingsValue)}</td>
            <td style="padding: 10px; text-align: right; font-weight: 800;">${formatINR(r.totalPortfolioValue)}</td>
            <td style="padding: 10px; text-align: right; font-weight: 700;" class="${r.netProfitLoss >= 0 ? 'price-up' : 'price-down'}">
              ${r.netProfitLoss >= 0 ? '+' : ''}${formatINR(r.netProfitLoss)}
            </td>
            <td style="padding: 10px; text-align: right; font-weight: 800;" class="${isUp ? 'price-up' : 'price-down'}">
              ${isUp ? '+' : ''}${r.returnPct.toFixed(2)}%
            </td>
            <td style="padding: 10px; text-align: center;">${r.tradeCount}</td>
          </tr>
        `;
        }).join('');
      }
      document.getElementById('sceneLeaderboard').classList.remove('hidden');
      if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 6: 📋 FULL OFFICIAL STANDINGS';
    } else {
      // Default INTRO
      document.getElementById('sceneIntro').classList.remove('hidden');
      if (badge) badge.textContent = 'STAGE PRESENTATION • SCENE 1: VERIFICATION & AUDIT';
    }
  }

  let winnerRevealTimer = null;

  function playDramaticWinnerReveal() {
    const presView = document.getElementById('winnerPresentationView');
    if (presView) {
      presView.classList.remove('dramatic-screen-rumble');
      void presView.offsetWidth; // force browser layout reflow
      presView.classList.add('dramatic-screen-rumble');
    }

    // Cinematic screen flash
    const flash = document.createElement('div');
    flash.className = 'screen-flash-overlay';
    document.body.appendChild(flash);
    setTimeout(() => {
      if (flash.parentNode) flash.parentNode.removeChild(flash);
    }, 1400);

    // Sound Sequence:
    // 1) Dramatic heartbeat tension riser
    playInstitutionalSound('dramatic_tension_riser');

    // 2) Snare drumroll crescendo into seismic sub-bass boom
    setTimeout(() => {
      playInstitutionalSound('winner_drumroll_boom');
    }, 1200);

    // 3) Epic multi-octave brass victory fanfare & golden confetti storm
    setTimeout(() => {
      playInstitutionalSound('champion_fanfare_epic');
      createPresentationConfetti(180);
    }, 2300);

    // Stop camera rumble after 3.2s so scores and return percentages are crystal clear
    if (winnerRevealTimer) clearTimeout(winnerRevealTimer);
    winnerRevealTimer = setTimeout(() => {
      if (presView) presView.classList.remove('dramatic-screen-rumble');
    }, 3200);
  }

  function triggerDramaticDrumroll() {
    const presView = document.getElementById('winnerPresentationView');
    if (presView) {
      presView.classList.add('dramatic-screen-rumble');
      setTimeout(() => presView.classList.remove('dramatic-screen-rumble'), 1800);
    }
    playInstitutionalSound('dramatic_tension_riser');
    setTimeout(() => playInstitutionalSound('winner_drumroll_boom'), 1100);
  }

  function createPresentationConfetti(particleCount = 120) {
    ['presentationConfetti', 'projPresentationConfetti'].forEach((id) => {
      const container = document.getElementById(id);
      if (!container) return;
      container.innerHTML = '';
      const colors = ['#B49A70', '#218653', '#D4AF37', '#8C9CAE', '#C64B4B', '#FFFFFF', '#F59E0B', '#10B981'];
      for (let i = 0; i < particleCount; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = `${Math.random() * 9 + 6}px`;
        piece.style.height = `${Math.random() * 16 + 10}px`;
        piece.style.animationDuration = `${Math.random() * 2 + 2}s`;
        piece.style.animationDelay = `${Math.random() * 1.5}s`;
        container.appendChild(piece);
      }
    });
  }

  const PRES_SCENE_SEQUENCE = ['INTRO', 'BRONZE', 'SILVER', 'CHAMPION', 'PODIUM', 'LEADERBOARD'];
  let isSettingPresentationScene = false;

  function hostSetPresentationScene(scene) {
    if (!ws || !sessionToken || isSettingPresentationScene) return;
    isSettingPresentationScene = true;
    const canonicalScene = scene.startsWith('SCENE_') ? scene : 'SCENE_' + scene;
    ws.send(JSON.stringify({
      action: 'HOST_SET_PRESENTATION_SCENE',
      session_token: sessionToken,
      scene: canonicalScene
    }));
    setTimeout(() => { isSettingPresentationScene = false; }, 500);
  }

  let isAdvancingWinnerScene = false;
  function presNextScene() {
    if (isAdvancingWinnerScene || isSettingPresentationScene) return;
    const ps = (latestState && latestState.gameState && latestState.gameState.presentationState) || {};
    let curScene = (ps.scene || ps.currentScene || (latestState.projectorState && latestState.projectorState.winnerScene) || 'INTRO').replace(/^SCENE_/, '').toUpperCase();
    const info = getWinnerStageAdvanceLabel(curScene);
    if (info && info.nextScene) {
      isAdvancingWinnerScene = true;
      hostSetPresentationScene(info.nextScene);
      setTimeout(() => { isAdvancingWinnerScene = false; }, 600);
    }
  }

  function presPrevScene() {
    if (isAdvancingWinnerScene || isSettingPresentationScene) return;
    const ps = (latestState && latestState.gameState && latestState.gameState.presentationState) || {};
    let curScene = (ps.scene || ps.currentScene || (latestState.projectorState && latestState.projectorState.winnerScene) || 'INTRO').replace(/^SCENE_/, '').toUpperCase();
    const idx = PRES_SCENE_SEQUENCE.indexOf(curScene);
    const prevScene = PRES_SCENE_SEQUENCE[Math.max(0, (idx === -1 ? 0 : idx) - 1)];
    isAdvancingWinnerScene = true;
    hostSetPresentationScene(prevScene);
    setTimeout(() => { isAdvancingWinnerScene = false; }, 600);
  }

  let isStartingWinnerPres = false;
  function hostStartWinnerPresentation() {
    if (isStartingWinnerPres || !ws || !sessionToken) return;
    const gs = latestState?.gameState;
    const canStart = gs && (gs.isConcluded || gs.status === 'COMPLETED' || gs.status === 'WINNER_ANNOUNCEMENT' || gs.status === 'CHAMPIONSHIP_CONCLUDED' || (gs.status === 'DAY_COMPLETED' && gs.currentDay >= gs.totalDays));
    if (!canStart) {
      showOrderToast('⚠️ Presentation locked: The championship final round must be concluded before launching the winner ceremony.', false);
      return;
    }
    ['btnLaunchPresentationAnalysis', 'btnLaunchPresentationProjector', 'hostStartWinnerPresentation'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) applyActionContractLock(btn, 'Launching Ceremony...');
    });
    isStartingWinnerPres = true;
    ws.send(JSON.stringify({
      action: 'HOST_START_WINNER_PRESENTATION',
      session_token: sessionToken
    }));
    setTimeout(() => { isStartingWinnerPres = false; }, 1000);
  }

  // ==========================================
  // SCHEDULE EVENT MODAL CONTROLLERS
  // ==========================================
  function openScheduleEventModal() {
    const modal = document.getElementById('scheduleEventModal');
    if (!modal) return;

    const gs = latestState?.gameState;
    const currentDay = gs?.currentDay || 1;
    const durationSec = gs?.dayDurationSeconds || 1800;
    const pausePolicy = gs?.pausePolicy || 'TRADING_TIME';
    const policyLabel = pausePolicy === 'ELAPSED_TIME' ? 'Wall-Clock' : 'Trading Time (Recommended)';
    const durationMin = Math.round(durationSec / 60);

    if (gs) {
      const titleInput = document.getElementById('scheduleEventTitleInput');
      const instInput = document.getElementById('scheduleInstitutionInput');
      const durInput = document.getElementById('scheduleDurationSecInput');
      const policySelect = document.getElementById('schedulePausePolicySelect');
      const durMinDisp = document.getElementById('scheduleDurationMinDisplay');

      if (titleInput) titleInput.value = gs.title || 'The Trading Floor Championship';
      if (instInput) instInput.value = gs.institution || 'Gujarat Technological University';
      if (durInput) durInput.value = durationSec;
      if (durMinDisp) durMinDisp.textContent = `${durationMin} minutes`;
      if (policySelect) policySelect.value = pausePolicy;
    }

    const summaryEl = document.getElementById('scheduleModalSummaryText');
    if (summaryEl) {
      summaryEl.textContent = `Duration: ${durationMin}m • Pause Policy: ${policyLabel}`;
    }

    // Update modal header for Day X
    const modalHeaderTitle = document.querySelector('#scheduleEventModal h2');
    if (modalHeaderTitle) {
      modalHeaderTitle.textContent = `Day ${currentDay} Schedule & Countdown`;
    }

    // Default to SCHEDULED mode with quick 2-min preset
    selectStartMode('SCHEDULED');
    setQuickScheduleMinutes(2);
    modal.classList.remove('hidden');
    syncBodyModalScrollLock();
    playInstitutionalSound('modal_open');
  }

  function closeScheduleEventModal() {
    const modal = document.getElementById('scheduleEventModal');
    if (modal) modal.classList.add('hidden');
    syncBodyModalScrollLock();
    playInstitutionalSound('modal_close');
  }

  let currentScheduleMode = 'IMMEDIATE';
  function selectStartMode(mode) {
    currentScheduleMode = mode;
    const cardImm = document.getElementById('modeCardImmediate');
    const cardSch = document.getElementById('modeCardScheduled');
    const timeGroup = document.getElementById('scheduleTimeGroup');
    const btnSubmit = document.getElementById('btnConfirmScheduleStart');

    const radioImm = document.querySelector('input[name="eventStartMode"][value="IMMEDIATE"]');
    const radioSch = document.querySelector('input[name="eventStartMode"][value="SCHEDULED"]');

    if (mode === 'SCHEDULED') {
      if (radioSch) radioSch.checked = true;
      if (cardSch) cardSch.style.border = '2px solid var(--champagne-accent)';
      if (cardImm) cardImm.style.border = '1px solid var(--subtle-border)';
      if (timeGroup) timeGroup.classList.remove('hidden');
      if (btnSubmit) btnSubmit.textContent = '📅 Confirm Schedule & Arm Waiting Room';

      // Set default scheduled time to 2 minutes from now if empty (formatted for local datetime-local input)
      const dtInput = document.getElementById('scheduledStartTimeInput');
      if (dtInput && !dtInput.value) {
        const now = new Date(Date.now() + 2 * 60 * 1000);
        const offsetMs = now.getTimezoneOffset() * 60000;
        const localIso = new Date(now.getTime() - offsetMs).toISOString().slice(0, 16);
        dtInput.value = localIso;
      }
    } else {
      if (radioImm) radioImm.checked = true;
      if (cardImm) cardImm.style.border = '2px solid var(--champagne-accent)';
      if (cardSch) cardSch.style.border = '1px solid var(--subtle-border)';
      if (timeGroup) timeGroup.classList.add('hidden');
      if (btnSubmit) btnSubmit.textContent = '🚀 Start Day Now';
    }
  }

  function setQuickScheduleMinutes(mins) {
    selectStartMode('SCHEDULED');
    const dtInput = document.getElementById('scheduledStartTimeInput');
    if (dtInput) {
      const target = new Date(Date.now() + mins * 60 * 1000);
      const offsetMs = target.getTimezoneOffset() * 60000;
      dtInput.value = new Date(target.getTime() - offsetMs).toISOString().slice(0, 16);
    }
  }



  function setScheduleDuration(sec) {
    const durInput = document.getElementById('scheduleDurationSecInput');
    if (durInput) {
      durInput.value = sec;
      updateScheduleDurationDisplay();
    }
  }

  function updateScheduleDurationDisplay() {
    const durInput = document.getElementById('scheduleDurationSecInput');
    const disp = document.getElementById('scheduleDurationMinDisplay');
    if (durInput && disp) {
      const mins = (Number(durInput.value) / 60).toFixed(1).replace('.0', '');
      disp.textContent = `${mins} minutes`;
    }
  }

  function confirmScheduleOrStartEvent() {
    if (!ws || !sessionToken || currentRole !== 'HOST') return;

    const gs = latestState?.gameState;
    const currentDay = gs?.currentDay || 1;
    const durInput = document.getElementById('scheduleDurationSecInput');
    const durationSec = durInput ? Number(durInput.value) : (gs?.dayDurationSeconds || 1800);
    const policySelect = document.getElementById('schedulePausePolicySelect');
    const pausePolicy = policySelect ? policySelect.value : (gs?.pausePolicy || 'TRADING_TIME');
    const titleInput = document.getElementById('scheduleEventTitleInput');
    const eventTitle = (titleInput ? titleInput.value.trim() : '') || gs?.title || 'The Trading Floor Championship';
    const instInput = document.getElementById('scheduleInstitutionInput');
    const institution = (instInput ? instInput.value.trim() : '') || gs?.institution || 'Gujarat Technological University';

    if (currentScheduleMode === 'SCHEDULED') {
      const dtInput = document.getElementById('scheduledStartTimeInput');
      const scheduledStartTime = dtInput ? dtInput.value : null;
      if (!scheduledStartTime) {
        alert('Please select a scheduled start date and time.');
        return;
      }
      ws.send(JSON.stringify({
        action: 'HOST_SCHEDULE_EVENT',
        session_token: sessionToken,
        startMode: 'SCHEDULED',
        scheduledStartTime: new Date(scheduledStartTime).toISOString(),
        durationSec: durationSec,
        pausePolicy: pausePolicy,
        eventTitle: eventTitle,
        institution: institution
      }));
      showOrderToast(`📅 Day ${currentDay} scheduled for ${formatClock12H(scheduledStartTime)}. Waiting room active on all screens.`, true);
    } else {
      ws.send(JSON.stringify({
        action: 'HOST_START_EVENT_NOW',
        session_token: sessionToken,
        durationSec: durationSec,
        pausePolicy: pausePolicy,
        eventTitle: eventTitle,
        institution: institution
      }));
      showOrderToast(`🚀 Day ${currentDay} launched immediately! Synchronized market opening broadcast.`, true);
    }
    closeScheduleEventModal();
    switchHostTab('market');
    if (latestState) renderHostView(latestState);
  }

  let circuitBannerTimeoutHandle = null;
  let circuitBannerIntervalHandle = null;

  function showCircuitAlertBanner(text, alertData) {
    const existingToast = document.getElementById('orderToast');
    if (existingToast) {
      existingToast.classList.add('hidden');
      if (orderToastTimeout) clearTimeout(orderToastTimeout);
    }
    const banner = document.getElementById('circuitBreakerAlertBanner');
    const alertText = document.getElementById('circuitAlertText');
    const cdText = document.getElementById('circuitAlertCountdownText');
    const typeBadge = document.getElementById('circuitAlertHaltType');
    const subText = document.getElementById('circuitAlertSubText');
    if (!banner) return;
    if (alertText) alertText.textContent = text;

    const dir = (alertData && alertData.direction) || (text.includes('UPPER') ? 'UPPER' : text.includes('LOWER') ? 'LOWER' : '');
    if (typeBadge) {
      if (dir === 'UPPER') {
        typeBadge.textContent = 'UPPER CIRCUIT LIMIT HIT';
        typeBadge.className = 'circuit-badge-upper';
      } else if (dir === 'LOWER') {
        typeBadge.textContent = 'LOWER CIRCUIT LIMIT HIT';
        typeBadge.className = 'circuit-badge-lower';
      } else {
        typeBadge.textContent = 'STOCK CIRCUIT HALT';
        typeBadge.className = 'circuit-badge-general';
      }
    }

    if (subText) {
      if (dir === 'UPPER') {
        subText.textContent = '⛔ Upper limit breach: BUY orders restricted. SELL orders permitted to provide liquidity. Rest of market active.';
      } else if (dir === 'LOWER') {
        subText.textContent = '⛔ Lower limit breach: SELLING restricted to protect price. BUY orders permitted to support price. Rest of market active.';
      } else {
        subText.textContent = 'Trading restricted on this stock under circuit rules. Rest of the market remains active.';
      }
    }

    if (circuitBannerTimeoutHandle) {
      clearTimeout(circuitBannerTimeoutHandle);
      circuitBannerTimeoutHandle = null;
    }
    if (circuitBannerIntervalHandle) {
      clearInterval(circuitBannerIntervalHandle);
      circuitBannerIntervalHandle = null;
    }

    let remaining = 8;
    if (cdText) cdText.textContent = `(Auto-closing in ${remaining}s)`;
    banner.classList.remove('hidden', 'banner-exit');

    circuitBannerIntervalHandle = setInterval(() => {
      remaining--;
      if (cdText) cdText.textContent = `(Auto-closing in ${remaining}s)`;
      if (remaining <= 0) {
        if (circuitBannerIntervalHandle) {
          clearInterval(circuitBannerIntervalHandle);
          circuitBannerIntervalHandle = null;
        }
      }
    }, 1000);

    circuitBannerTimeoutHandle = setTimeout(() => {
      dismissCircuitAlertBanner();
    }, 8000);
  }

  function dismissCircuitAlertBanner() {
    if (circuitBannerTimeoutHandle) {
      clearTimeout(circuitBannerTimeoutHandle);
      circuitBannerTimeoutHandle = null;
    }
    if (circuitBannerIntervalHandle) {
      clearInterval(circuitBannerIntervalHandle);
      circuitBannerIntervalHandle = null;
    }
    const banner = document.getElementById('circuitBreakerAlertBanner');
    if (banner) {
      banner.classList.add('banner-exit');
      setTimeout(() => {
        banner.classList.add('hidden');
        banner.classList.remove('banner-exit');
      }, 320);
    }
    document.body.classList.remove('circuit-strobe-active');
  }

  // ==========================================
  // 10. CHAMPIONSHIP RESET & SETUP WIZARD
  // ==========================================
  function openResetChampionshipModal() {
    const modal = document.getElementById('resetChampionshipModal');
    const input = document.getElementById('resetConfirmInput');
    const btn = document.getElementById('btnConfirmResetChampionship');
    if (input) input.value = '';
    if (btn) btn.disabled = true;
    if (modal) modal.classList.remove('hidden');
    syncBodyModalScrollLock();
    playInstitutionalSound('modal_open');
  }

  function closeResetChampionshipModal() {
    const modal = document.getElementById('resetChampionshipModal');
    if (modal) modal.classList.add('hidden');
    syncBodyModalScrollLock();
    playInstitutionalSound('modal_close');
  }

  function onResetInputChange(val) {
    const btn = document.getElementById('btnConfirmResetChampionship');
    if (btn) {
      btn.disabled = (val || '').trim().toUpperCase() !== 'RESET';
    }
  }

  function confirmResetChampionship() {
    const input = document.getElementById('resetConfirmInput');
    if ((input.value || '').trim().toUpperCase() !== 'RESET') return;
    const btn = document.getElementById('btnConfirmResetChampionship');
    if (btn && btn.disabled) return;
    if (btn) applyActionContractLock(btn, 'Resetting Tournament...');

    if (ws && sessionToken && currentRole === 'HOST') {
      ws.send(JSON.stringify({
        action: 'HOST_RESET_ENTIRE_CHAMPIONSHIP',
        confirmation: 'RESET',
        session_token: sessionToken
      }));
    }
    closeResetChampionshipModal();
  }

  function openChampionshipWizardModal() {
    const modal = document.getElementById('championshipWizardModal');
    if (!modal) return;

    // 1. Populate current/default settings
    if (latestState && latestState.gameState) {
      const gs = latestState.gameState;
      const titleEl = document.getElementById('wizardEventTitle');
      const cashEl = document.getElementById('wizardStartingCash');
      const daysEl = document.getElementById('wizardTotalDays');
      const durEl = document.getElementById('wizardDayDuration');
      const feeEl = document.getElementById('wizardTransactionFee');
      const cbEl = document.getElementById('wizardCircuitBreaker');

      if (titleEl) titleEl.value = gs.title || 'The Trading Floor Championship';
      if (cashEl) cashEl.value = gs.startingCash || 500000;
      if (daysEl) daysEl.value = String(gs.totalDays || 3);
      if (durEl) durEl.value = String(gs.dayDurationSeconds || 1800);
      if (feeEl) feeEl.value = String(gs.transactionFeeBps || 0);
      if (cbEl) cbEl.value = String(gs.circuitBreakerPercent || 20);
    }

    // 2. Populate Teams Table
    setWizardTeamCount(12);

    // 3. Populate Universe Checkboxes
    renderWizardUniverseCheckboxes();

    modal.classList.remove('hidden');
  }

  function closeChampionshipWizardModal() {
    const modal = document.getElementById('championshipWizardModal');
    if (modal) modal.classList.add('hidden');
  }

  const WIZARD_PRESET_NAMES = [
    'Dalal Street Titans', 'Bullish Bears', 'Alpha Hedge', 'Quantum Traders',
    'Apex Capital', 'Vanguard Vipers', 'Sterling Bulls', 'Maverick Fund',
    'Zenith Asset Mgmt', 'Phoenix Wealth', 'Starlight Equity', 'Omega Syndicate',
    'Matrix Capital', 'Falcon Traders', 'Centurion Wealth', 'Ironclad Asset',
    'Optima Quant', 'Aura Securities', 'Equinox Fund', 'Pinnacle Trading',
    'Taurus Capital', 'Frontier Hedge', 'Sigma Alpha', 'Hyperion Wealth'
  ];

  function setWizardTeamCount(count) {
    const tbody = document.getElementById('wizardTeamsTbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    for (let i = 1; i <= count; i++) {
      const name = WIZARD_PRESET_NAMES[i - 1] || `Team ${i}`;
      const username = `team${i}`;
      const password = `trade${i}00`;
      const members = `Trader ${i}A, Trader ${i}B`;

      const tr = document.createElement('tr');
      tr.style.borderBottom = '1px solid var(--subtle-border)';
      tr.innerHTML = `
      <td style="padding: 6px; font-weight: 700; color: var(--champagne-accent);">${i}</td>
      <td style="padding: 6px;"><input type="text" value="${escapeHtml(name)}" class="form-input wizard-team-name" style="padding: 4px 8px; font-size: 12px;" /></td>
      <td style="padding: 6px;"><input type="text" value="${username}" class="form-input wizard-team-username" style="padding: 4px 8px; font-size: 12px; font-family: var(--font-mono);" /></td>
      <td style="padding: 6px;"><input type="text" value="${password}" class="form-input wizard-team-password" style="padding: 4px 8px; font-size: 12px; font-family: var(--font-mono);" /></td>
      <td style="padding: 6px;"><input type="text" value="${escapeHtml(members)}" class="form-input wizard-team-members" style="padding: 4px 8px; font-size: 12px;" /></td>
      <td style="padding: 6px; text-align: center;"><button type="button" onclick="removeWizardTeamRow(this)" class="btn btn-outline" style="padding: 2px 6px; font-size: 11px; color: var(--error-red);">✕</button></td>
    `;
      tbody.appendChild(tr);
    }
  }

  function addWizardTeamRow() {
    const tbody = document.getElementById('wizardTeamsTbody');
    if (!tbody) return;
    const i = tbody.children.length + 1;
    const name = WIZARD_PRESET_NAMES[i - 1] || `Team ${i}`;
    const username = `team${i}`;
    const password = `trade${i}00`;
    const members = `Trader ${i}A, Trader ${i}B`;

    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid var(--subtle-border)';
    tr.innerHTML = `
    <td style="padding: 6px; font-weight: 700; color: var(--champagne-accent);">${i}</td>
    <td style="padding: 6px;"><input type="text" value="${escapeHtml(name)}" class="form-input wizard-team-name" style="padding: 4px 8px; font-size: 12px;" /></td>
    <td style="padding: 6px;"><input type="text" value="${username}" class="form-input wizard-team-username" style="padding: 4px 8px; font-size: 12px; font-family: var(--font-mono);" /></td>
    <td style="padding: 6px;"><input type="text" value="${password}" class="form-input wizard-team-password" style="padding: 4px 8px; font-size: 12px; font-family: var(--font-mono);" /></td>
    <td style="padding: 6px;"><input type="text" value="${escapeHtml(members)}" class="form-input wizard-team-members" style="padding: 4px 8px; font-size: 12px;" /></td>
    <td style="padding: 6px; text-align: center;"><button type="button" onclick="removeWizardTeamRow(this)" class="btn btn-outline" style="padding: 2px 6px; font-size: 11px; color: var(--error-red);">✕</button></td>
  `;
    tbody.appendChild(tr);
  }

  function removeWizardTeamRow(btn) {
    const row = btn.closest('tr');
    if (row) row.remove();
  }

  function renderWizardUniverseCheckboxes() {
    const container = document.getElementById('wizardUniverseContainer');
    if (!container) return;
    container.innerHTML = '';

    const universe = (latestState && (latestState.allCompaniesUniverse || latestState.companies)) || [];
    universe.forEach((c) => {
      const card = document.createElement('label');
      card.className = 'cream-panel';
      card.style.cssText = 'padding: 10px 12px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; border: 1px solid var(--subtle-border); border-radius: var(--radius-sm);';
      card.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px;">
        <input type="checkbox" value="${c.ticker}" class="wizard-universe-checkbox" ${c.isEnabled !== false ? 'checked' : ''} style="width: 16px; height: 16px; accent-color: var(--price-up);" />
        <div>
          <span style="font-weight: 800; font-family: var(--font-mono); color: var(--text-forest);">${escapeHtml(c.ticker)}</span>
          <span style="font-size: 11px; color: var(--text-muted); display: block;">${escapeHtml(c.name)} • ${escapeHtml(c.sector)}</span>
        </div>
      </div>
      <div style="text-align: right; font-family: var(--font-mono);">
        <span style="font-weight: 700; color: var(--text-forest);">${formatINR(c.base_price || c.currentPrice)}</span>
      </div>
    `;
      container.appendChild(card);
    });
  }

  function toggleAllWizardUniverse(enabled) {
    document.querySelectorAll('.wizard-universe-checkbox').forEach((cb) => {
      cb.checked = !!enabled;
    });
  }

  function selectWizardUniversePreset(preset) {
    const checkboxes = document.querySelectorAll('.wizard-universe-checkbox');
    checkboxes.forEach((cb) => {
      if (preset === 'top6') {
        const top6 = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'TATAMOTORS', 'ITC'];
        cb.checked = top6.includes(cb.value);
      } else if (preset === 'balanced') {
        const balanced = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'TATAMOTORS', 'SUNPHARMA', 'HINDUNILVR', 'LICI'];
        cb.checked = balanced.includes(cb.value);
      }
    });
  }

  function submitChampionshipWizard() {
    const title = (document.getElementById('wizardEventTitle').value || '').trim();
    const startingCash = parseFloat(document.getElementById('wizardStartingCash').value) || 500000;
    const totalDays = parseInt(document.getElementById('wizardTotalDays').value, 10) || 3;
    const dayDurationSeconds = parseInt(document.getElementById('wizardDayDuration').value, 10) || 1800;
    const transactionFeeBps = parseInt(document.getElementById('wizardTransactionFee').value, 10) || 0;
    const circuitBreakerPercent = parseFloat(document.getElementById('wizardCircuitBreaker').value) || 20;

    // Gather Teams
    const teamRows = document.querySelectorAll('#wizardTeamsTbody tr');
    const teams = [];
    teamRows.forEach((tr, idx) => {
      const name = tr.querySelector('.wizard-team-name').value.trim() || `Team ${idx + 1}`;
      const username = tr.querySelector('.wizard-team-username').value.trim() || `team${idx + 1}`;
      const password = tr.querySelector('.wizard-team-password').value.trim() || `trade${idx + 1}00`;
      const members = tr.querySelector('.wizard-team-members').value.trim() || `Trader ${idx + 1}A, Trader ${idx + 1}B`;
      teams.push({ name, username, password, members, startingCash });
    });

    if (teams.length < 2) {
      alert('At least 2 teams are required to launch a championship.');
      return;
    }

    // Gather Selected Tickers
    const selectedTickers = [];
    document.querySelectorAll('.wizard-universe-checkbox:checked').forEach((cb) => {
      selectedTickers.push(cb.value);
    });

    if (selectedTickers.length < 2) {
      alert('Please select at least 2 companies for the tradeable market universe.');
      return;
    }

    const config = {
      title,
      startingCash,
      totalDays,
      dayDurationSeconds,
      transactionFeeBps,
      circuitBreakerPercent,
      teams,
      selectedTickers
    };

    if (ws && sessionToken && currentRole === 'HOST') {
      ws.send(JSON.stringify({
        action: 'HOST_INITIALIZE_NEW_CHAMPIONSHIP',
        config,
        session_token: sessionToken
      }));
    }
  }

  // -----------------------------------------------------------------------------
  // Disaster Recovery & Checkpoints Client Engine
  // -----------------------------------------------------------------------------
  function hostCreateCheckpoint(label = 'manual') {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      showOrderToast('WebSocket not connected. Cannot save checkpoint.', false);
      return;
    }
    const btn = document.getElementById('btnHostCreateCheckpoint');
    if (btn && btn.disabled) return;
    if (btn) applyActionContractLock(btn, 'Saving Checkpoint...');
    showOrderToast('💾 Saving disaster recovery checkpoint...', true);
    ws.send(JSON.stringify({
      action: 'HOST_CREATE_CHECKPOINT',
      label,
      session_token: sessionToken
    }));
  }

  function hostRefreshCheckpoints() {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({
      action: 'HOST_LIST_CHECKPOINTS',
      session_token: sessionToken
    }));
  }

  function renderHostCheckpointsTable(checkpoints) {
    const tbody = document.getElementById('hostCheckpointsTableBody');
    if (!tbody) return;

    if (!Array.isArray(checkpoints) || checkpoints.length === 0) {
      tbody.innerHTML = `
      <tr>
        <td colspan="6" style="padding: 16px; text-align: center; color: var(--text-muted);">
          No saved checkpoints yet. Click <strong>"Save Instant Checkpoint Now"</strong> to create a recovery point.
        </td>
      </tr>
    `;
      return;
    }

    let html = '';
    checkpoints.forEach((cp) => {
      const min = Math.floor(cp.elapsedSeconds / 60);
      const sec = cp.elapsedSeconds % 60;
      const timeFormatted = `${min}m ${sec < 10 ? '0' : ''}${sec}s (${cp.elapsedSeconds}s)`;
      const dateFormatted = formatClock12H(cp.mtime, true);
      const isAuto = cp.label === 'auto';
      const typeBadge = isAuto
        ? `<span class="badge" style="background: #E0E7FF; color: #3730A3; font-size: 10px; font-weight: 700;">AUTO (120s)</span>`
        : `<span class="badge badge-champagne" style="font-size: 10px; font-weight: 700;">${escapeHtml(cp.label.toUpperCase())}</span>`;

      html += `
      <tr style="border-bottom: 1px solid #F1F5F9;">
        <td style="padding: 10px 14px; font-family: var(--font-mono); font-weight: 700; color: #1E3A8A;">
          ${escapeHtml(cp.filename)}
          <div style="font-size: 10px; color: var(--text-muted); font-weight: 400; font-family: var(--font-sans); margin-top: 2px;">
            Saved at ${dateFormatted}
          </div>
        </td>
        <td style="padding: 10px 14px; font-weight: 700; color: var(--text-forest);">
          Day ${cp.day}
        </td>
        <td style="padding: 10px 14px; font-family: var(--font-mono);">
          ${timeFormatted}
        </td>
        <td style="padding: 10px 14px;">
          ${typeBadge}
        </td>
        <td style="padding: 10px 14px; font-family: var(--font-mono); color: var(--text-muted);">
          ${cp.sizeKB} KB
        </td>
        <td style="padding: 10px 14px; text-align: right;">
          <button onclick="hostRestoreCheckpoint('${escapeHtml(cp.filename)}')" class="btn btn-outline" 
            style="padding: 4px 12px; font-size: 11px; font-weight: 800; border-color: #EF4444; color: #DC2626; background: #FEF2F2;"
            title="Restore game state to this exact second">
            🔄 Restore
          </button>
        </td>
      </tr>
    `;
    });
    tbody.innerHTML = html;
  }

  function hostRestoreCheckpoint(filename) {
    if (!filename) return;
    const confirmed = confirm(
      `⚠️ DISASTER RECOVERY & GAME RESTORE CONFIRMATION\n\n` +
      `Are you sure you want to restore the championship to checkpoint:\n"${filename}"?\n\n` +
      `• All 16 team cash balances, stock holdings, and trades will revert to this snapshot.\n` +
      `• Stock prices will revert to this exact point.\n` +
      `• The market will be loaded in a safe PAUSED state.\n` +
      `• You can then click "▶ Resume 3-2-1" when ready to continue the tournament.\n\n` +
      `Proceed with Restore?`
    );
    if (!confirmed) return;

    if (!ws || ws.readyState !== WebSocket.OPEN) {
      showOrderToast('WebSocket not connected. Cannot restore checkpoint.', false);
      return;
    }

    showOrderToast('🔄 Restoring championship state from checkpoint...', true);
    ws.send(JSON.stringify({
      action: 'HOST_RESTORE_CHECKPOINT',
      filename,
      session_token: sessionToken
    }));
  }

  function hostUploadBackupFile(event) {
    const file = event && event.target && event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const data = JSON.parse(e.target.result);
        if (!data || !data.gameState || !Array.isArray(data.companies) || !data.teams) {
          alert('Invalid backup file. The uploaded JSON does not contain valid championship data (missing gameState, companies, or teams).');
          return;
        }

        const confirmed = confirm(
          `⚠️ RESTORE FROM UPLOADED BACKUP FILE\n\n` +
          `File: "${file.name}"\n` +
          `Title: ${data.gameState.title || 'The Trading Floor'}\n` +
          `Day: ${data.gameState.currentDay || 1} (${data.gameState.elapsedSeconds || 0}s elapsed)\n` +
          `Teams: ${Object.keys(data.teams).length}\n\n` +
          `Restore this backup? The market will be restored in a safe PAUSED state ready for Host Resume.`
        );
        if (!confirmed) return;

        if (!ws || ws.readyState !== WebSocket.OPEN) {
          showOrderToast('WebSocket not connected.', false);
          return;
        }

        showOrderToast('🔄 Uploading and restoring backup...', true);
        ws.send(JSON.stringify({
          action: 'HOST_RESTORE_CHECKPOINT',
          checkpointData: data,
          session_token: sessionToken
        }));
      } catch (err) {
        alert(`Error reading backup file: ${err.message}`);
      } finally {
        if (event.target) event.target.value = '';
      }
    };
    reader.readAsText(file);
  }

  // Export Guided Setup Controller to window for inline HTML event attributes
  window.initOrRestoreEventSetup = initOrRestoreEventSetup;
  window.saveSetupDraft = saveSetupDraft;
  window.switchSetupSection = switchSetupSection;
  window.generateRandomTeamPins = generateRandomTeamPins;
  window.resetDefaultTeamCredentials = resetDefaultTeamCredentials;
  window.copySetupCredentialsToClipboard = copySetupCredentialsToClipboard;
  window.downloadSetupCredentialsCsv = downloadSetupCredentialsCsv;
  window.renderStockCatalogueGrid = renderStockCatalogueGrid;
  window.filterStockCatalogue = filterStockCatalogue;
  window.filterCatalogueBySector = filterCatalogueBySector;
  window.toggleStockSelection = toggleStockSelection;
  window.selectStockPreset = selectStockPreset;
  window.updateNewsPreviewFromSelection = updateNewsPreviewFromSelection;
  window.regenerateNewsTimeline = regenerateNewsTimeline;
  window.openLockSetupConfirmModal = openLockSetupConfirmModal;
  window.closeLockSetupConfirmModal = closeLockSetupConfirmModal;
  window.submitLockEventSetup = submitLockEventSetup;
  window.submitLockEventSetupValidated = submitLockEventSetupValidated;
  window.openLockSetupConfirmModal = submitLockEventSetupValidated;
  window.playDrumrollCue = typeof playDrumrollCue === 'function' ? playDrumrollCue : null;

  window.updateLoginEventStatusBanner = updateLoginEventStatusBanner;
  window.applyTeamCountPreset = applyTeamCountPreset;
  window.addSetupTeamRow = addSetupTeamRow;
  window.removeSetupTeamRow = removeSetupTeamRow;
  window.openPostLockDay1Modal = openPostLockDay1Modal;
  window.closePostLockDay1Modal = closePostLockDay1Modal;
  window.executePostLockStartNow = executePostLockStartNow;
  window.togglePostLockScheduleSection = togglePostLockScheduleSection;
  window.confirmPostLockSchedule = confirmPostLockSchedule;
  window.executePostLockStartLater = executePostLockStartLater;
  window.playDramaticWinnerReveal = playDramaticWinnerReveal;
  window.triggerDramaticDrumroll = triggerDramaticDrumroll;
  window.syncRoleOverlays = syncRoleOverlays;
  window.dismissTraderDayCompleted = dismissTraderDayCompleted;
  window.showTraderDayCompleted = showTraderDayCompleted;
  window.reopenTraderDayCompleted = reopenTraderDayCompleted;
  window.switchHostMarketSubTab = switchHostMarketSubTab;
  window.switchHostStageSubTab = switchHostStageSubTab;
  window.unlockAudioSystem = unlockAudioSystem;

  // Global Spacebar listener for Hall PA Audio unlock (DEF-032)
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', function (e) {
      if (currentRole === 'SOUND_CONSOLE' && (e.code === 'Space' || e.key === ' ')) {
        const overlay = document.getElementById('soundAutoplayUnlockOverlay');
        if (overlay && !overlay.classList.contains('hidden')) {
          e.preventDefault();
          unlockAudioSystem();
        }
      }
    });
  }

  // Probe authoritative event readiness status for login screen immediately
  try {
    fetch('/api/event-status')
      .then((res) => res.json())
      .then((data) => {
        if (window.StateGuard && !window.StateGuard.shouldAcceptIncomingState(data)) {
          return;
        }
        if (data && data.configLocked !== undefined) {
          updateLoginEventStatusBanner({ gameState: data });
        }
      })
      .catch(() => { });
  } catch (e) { }

  // Initialize connection on load
  connectWebSocket();

  // ==========================================
  // P1/P2: ENHANCED KEYBOARD SHORTCUTS & HELP MODAL
  // Institutional Trading Floor Keyboard Shortcuts
  // ==========================================

  // Show keyboard shortcuts help modal
  function showKeyboardShortcutsHelp() {
    const existingModal = document.getElementById('keyboardHelpModal');
    if (existingModal) {
      existingModal.classList.remove('hidden');
      return;
    }

    const modal = document.createElement('div');
    modal.id = 'keyboardHelpModal';
    modal.className = 'modal-overlay';
    modal.style.zIndex = '100000';

    const shortcuts = {
      'All Terminals': [
        { keys: ['?'], description: 'Show this keyboard shortcuts help' },
        { keys: ['Esc'], description: 'Close modal / Exit projector' }
      ],
      'Trader Terminal': [
        { keys: ['Enter'], description: 'Execute trade (when modal open)' },
        { keys: ['↑'], description: 'Increase quantity' },
        { keys: ['↓'], description: 'Decrease quantity' },
        { keys: ['Esc'], description: 'Close trade modal' }
      ],
      'Host Panel': [
        { keys: ['Ctrl', 'Space'], description: 'Pause/Resume market' },
        { keys: ['Ctrl', 'S'], description: 'Save checkpoint' },
        { keys: ['Ctrl', 'D'], description: 'Advance to next day' }
      ],
      'Projector View': [
        { keys: ['F'], description: 'Toggle fullscreen' },
        { keys: ['Space'], description: 'Pause/Resume board auto-flip' },
        { keys: ['Esc'], description: 'Exit projector terminal' }
      ]
    };

    let shortcutsHtml = '';
    for (const [section, items] of Object.entries(shortcuts)) {
      shortcutsHtml += `<div style="margin-bottom: 1.5em;">
      <h4 style="color: var(--champagne-accent); font-size: 0.9em; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.8em;">${section}</h4>
      <div class="keyboard-shortcuts-grid">`;

      for (const item of items) {
        shortcutsHtml += `<div class="shortcut-item">
        <span class="shortcut-description">${item.description}</span>
        <div class="shortcut-keys">`;
        for (const key of item.keys) {
          shortcutsHtml += `<kbd class="key-badge">${key}</kbd>`;
        }
        shortcutsHtml += `</div></div>`;
      }

      shortcutsHtml += `</div></div>`;
    }

    modal.innerHTML = `
    <div class="modal-content" style="max-width: 720px; width: 92%;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5em; padding-bottom: 1em; border-bottom: 1px solid var(--subtle-border);">
        <div>
          <h2 style="font-size: 1.6em; color: var(--text-forest); margin: 0 0 0.3em 0;">⌨️ Keyboard Shortcuts</h2>
          <p style="color: var(--text-muted); font-size: 0.9em; margin: 0;">Press <kbd class="key-badge">?</kbd> anytime to show this help</p>
        </div>
        <button type="button" onclick="closeKeyboardHelp()" class="btn btn-outline" style="font-size: 20px; padding: 8px 12px;">✕</button>
      </div>
      <div style="max-height: 60vh; overflow-y: auto;">
        ${shortcutsHtml}
      </div>
      <div style="margin-top: 1.5em; padding-top: 1em; border-top: 1px solid var(--subtle-border); text-align: center;">
        <button type="button" onclick="closeKeyboardHelp()" class="btn btn-primary">Got it, thanks!</button>
      </div>
    </div>
  `;

    document.body.appendChild(modal);

    // Close on background click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeKeyboardHelp();
    });
  }

  function closeKeyboardHelp() {
    const modal = document.getElementById('keyboardHelpModal');
    if (modal) modal.classList.add('hidden');
  }

  // Projector Fullscreen helper
  function toggleProjectorFullscreen() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => { });
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => { });
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }

  // Enhanced keyboard shortcuts handler (extends existing one at line 1965)
  document.addEventListener('keydown', (e) => {
    // ESC closes keyboard help modal if open
    if (e.key === 'Escape') {
      const helpModal = document.getElementById('keyboardHelpModal');
      if (helpModal && !helpModal.classList.contains('hidden')) {
        e.preventDefault();
        closeKeyboardHelp();
        return;
      }
    }

    // Show help modal with ? key (Shift + /)
    if (e.key === '?' && !e.ctrlKey && !e.altKey && !e.metaKey) {
      // Don't trigger if user is typing in an input field
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      e.preventDefault();
      showKeyboardShortcutsHelp();
      return;
    }

    // HOST-specific shortcuts
    if (typeof currentRole !== 'undefined' && currentRole === 'HOST') {
      // Ctrl+Space: Pause/Resume market
      if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        const resumeBtn = document.getElementById('btnMarketResume') || document.getElementById('btnResumeMarket');
        const pauseBtn = document.getElementById('btnMarketPauseSoft') || document.getElementById('btnPauseMarket');
        if (resumeBtn && !resumeBtn.disabled && resumeBtn.offsetParent !== null) {
          resumeBtn.click();
        } else if (pauseBtn && !pauseBtn.disabled && pauseBtn.offsetParent !== null) {
          pauseBtn.click();
        }
        return;
      }

      // Ctrl+S: Save checkpoint
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        const saveBtn = document.getElementById('btnSaveCheckpoint');
        if (saveBtn && !saveBtn.disabled) saveBtn.click();
        return;
      }

      // Ctrl+D: Advance day (if day completed)
      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        const advanceBtn = document.getElementById('btnAdvanceDay');
        if (advanceBtn && !advanceBtn.disabled && advanceBtn.offsetParent !== null) {
          advanceBtn.click();
        }
        return;
      }
    }

    // PROJECTOR-specific shortcuts
    if (typeof currentRole !== 'undefined' && currentRole === 'PROJECTOR') {
      // F: Toggle fullscreen
      if (e.key === 'f' || e.key === 'F') {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
          toggleProjectorFullscreen();
        }
        return;
      }

      // Space: Toggle board auto-flip
      if (e.code === 'Space' || e.key === ' ') {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
          e.preventDefault();
          if (typeof projectorToggleBoardPause === 'function') {
            projectorToggleBoardPause();
          } else {
            const pauseFlipBtn = document.getElementById('btnProjToggleBoardPause');
            if (pauseFlipBtn) pauseFlipBtn.click();
          }
        }
        return;
      }
    }
  });

  // Add utility functions for button loading states
  function setButtonLoading(buttonElement, isLoading) {
    if (!buttonElement) return;

    if (isLoading) {
      buttonElement.classList.add('btn-loading');
      buttonElement.disabled = true;
      buttonElement.dataset.originalText = buttonElement.textContent;
    } else {
      buttonElement.classList.remove('btn-loading');
      buttonElement.disabled = false;
      if (buttonElement.dataset.originalText) {
        buttonElement.textContent = buttonElement.dataset.originalText;
      }
    }
  }

  // Enhanced toast with action button support
  function showEnhancedToast(message, isSuccess, actionText, actionCallback) {
    const existingToast = document.getElementById('orderToast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.id = 'orderToast';
    toast.className = 'order-toast ' + (isSuccess ? 'success' : 'error');

    if (actionText && actionCallback) {
      const wrapper = document.createElement('div');
      wrapper.className = 'toast-with-action';

      const msg = document.createElement('span');
      msg.textContent = message;
      wrapper.appendChild(msg);

      const btn = document.createElement('button');
      btn.className = 'toast-action-btn';
      btn.textContent = actionText;
      btn.onclick = () => {
        actionCallback();
        toast.remove();
      };
      wrapper.appendChild(btn);

      toast.appendChild(wrapper);
    } else {
      toast.textContent = message;
    }

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // ==========================================
  // UNIVERSAL ACTION CONTRACT PATTERN (BTN-000)
  // ==========================================
  const inFlightActionButtons = new Map();

  function applyActionContractLock(button, processingText = 'Processing...') {
    if (!button) return false;
    if (button.disabled) return false;

    button.disabled = true;
    if (!button.dataset.originalHtml && button.innerHTML) {
      button.dataset.originalHtml = button.innerHTML;
    }
    if (!button.dataset.originalText) {
      button.dataset.originalText = button.textContent;
    }
    button.textContent = processingText;

    if (inFlightActionButtons.has(button)) {
      clearTimeout(inFlightActionButtons.get(button));
    }

    const timer = setTimeout(() => {
      releaseActionContractLock(button);
      if (typeof showOrderToast === 'function') {
        showOrderToast('Request timed out. Please retry.', false);
      }
    }, 5000);

    inFlightActionButtons.set(button, timer);
    return true;
  }

  function releaseActionContractLock(button) {
    if (!button) return;
    if (inFlightActionButtons.has(button)) {
      clearTimeout(inFlightActionButtons.get(button));
      inFlightActionButtons.delete(button);
    }
    button.disabled = false;
    button.classList.remove('btn-loading');
    button.classList.add('btn-done');
    setTimeout(() => { if (button) button.classList.remove('btn-done'); }, 850);
    if (button.dataset.originalHtml) {
      button.innerHTML = button.dataset.originalHtml;
    } else if (button.dataset.originalText) {
      button.textContent = button.dataset.originalText;
    }
  }

  function releaseActionLockById(btnId) {
    const btn = document.getElementById(btnId);
    if (btn) releaseActionContractLock(btn);
  }

  function releaseAllActionLocks() {
    for (const [btn, timer] of inFlightActionButtons.entries()) {
      clearTimeout(timer);
      btn.disabled = false;
      if (btn.dataset.originalHtml) {
        btn.innerHTML = btn.dataset.originalHtml;
      } else if (btn.dataset.originalText) {
        btn.textContent = btn.dataset.originalText;
      }
    }
    inFlightActionButtons.clear();
  }

  if (typeof window !== 'undefined') {
    window.applyActionContractLock = applyActionContractLock;
    window.releaseActionContractLock = releaseActionContractLock;
    window.releaseActionLockById = releaseActionLockById;
    window.releaseAllActionLocks = releaseAllActionLocks;
    window.hostSelectOrSwitchPauseMode = hostSelectOrSwitchPauseMode;
    window.hostExecuteSingularPause = hostExecuteSingularPause;
    window.syncHostSingularActionBar = syncHostSingularActionBar;
    window.syncHostProgressiveDisclosure = syncHostProgressiveDisclosure;
    window.openBigBreakingNewsModal = openBigBreakingNewsModal;
    window.dismissNewsFlash = dismissNewsFlash;
    window.onManualTradeQuantityInput = onManualTradeQuantityInput;
    window.setTradeBudgetPreset = setTradeBudgetPreset;
    window.setTradeHoldingPreset = setTradeHoldingPreset;
  }

  // -----------------------------------------------------------------------------
  // Interactive Institutional News Reader Modal (#fullNewsModal)
  // -----------------------------------------------------------------------------
  function openFullNewsModal(target) {
    let news = null;
    const history = (latestState && latestState.gameState && Array.isArray(latestState.gameState.newsHistory))
      ? latestState.gameState.newsHistory : [];

    if (target && typeof target === 'object') {
      news = target;
    } else if (typeof target === 'number') {
      news = history[target];
    } else if (typeof target === 'string') {
      news = history.find(n => (n.event_id === target || n.id === target));
      if (!news && latestState && Array.isArray(latestState.allScheduledNews)) {
        news = latestState.allScheduledNews.find(n => (n.event_id === target || n.id === target));
      }
      if (!news && latestState && Array.isArray(latestState.newsEvents)) {
        news = latestState.newsEvents.find(n => (n.event_id === target || n.id === target));
      }
      if (!news && /^\d+$/.test(target)) {
        news = history[parseInt(target, 10)];
      }
    }

    if (!news) news = lastActiveBannerNews || currentBreakingNewsObj;
    if (!news && history.length > 0) news = history[0];
    if (!news) {
      if (typeof showOrderToast === 'function') {
        showOrderToast('No news announcement available to display.', false);
      }
      return;
    }

    const modal = document.getElementById('fullNewsModal');
    if (!modal) return;

    const headlineEl = document.getElementById('fullNewsHeadline');
    if (headlineEl) headlineEl.textContent = news.headline || 'Market Announcement';

    const expEl = document.getElementById('fullNewsExplanation');
    const fullText = news.simple_explanation || news.explanation || news.summary || 'Market conditions are developing in response to macroeconomic shifts.';
    if (expEl) expEl.textContent = fullText;

    const catEl = document.getElementById('fullNewsCategory');
    if (catEl) catEl.textContent = (news.type || news.category || 'SECTOR NEWS').toUpperCase();

    const timeEl = document.getElementById('fullNewsTime');
    if (timeEl) timeEl.textContent = `DAY ${news.day || 1} • ${getNewsWireTime(news)}`;

    const badgeEl = document.getElementById('fullNewsBadge');
    if (badgeEl) {
      const isBull = news.deltaPct > 0 || (news.sentiment === 'POSITIVE');
      const isBear = news.deltaPct < 0 || (news.sentiment === 'NEGATIVE');
      badgeEl.textContent = isBull ? 'BULLISH CATALYST' : (isBear ? 'MARKET RISK DISPATCH' : 'SPECIAL DISPATCH');
      badgeEl.className = isBull ? 'badge badge-news-good' : (isBear ? 'badge badge-news-bad' : 'badge badge-champagne');
    }

    const sourceEl = document.getElementById('fullNewsSource');
    if (sourceEl) {
      if (news.source) {
        sourceEl.innerHTML = `<span>Source: <strong>${escapeHtml(news.source)}</strong></span>` +
          (news.url ? ` • <a href="${escapeHtml(news.url)}" target="_blank" rel="noopener" style="color:var(--bull-sage); font-weight:700; text-decoration:underline;">Original Wire Report ↗</a>` : '');
        sourceEl.style.display = 'block';
      } else {
        sourceEl.innerHTML = '<span>Source: <strong>Official Market Surveillance &amp; Exchange News Wire</strong></span>';
        sourceEl.style.display = 'block';
      }
    }

    const affTextEl = document.getElementById('fullNewsAffectedText');
    const impactListEl = document.getElementById('fullNewsImpactList');
    let affectedList = [];
    if (news.impacts && typeof news.impacts === 'object') {
      affectedList = Object.keys(news.impacts).filter(k => k !== 'GLOBAL_WEIGHTED');
    } else if (Array.isArray(news.affectedTickers)) {
      affectedList = news.affectedTickers;
    } else if (news.ticker) {
      affectedList = [news.ticker];
    }

    if (affTextEl) {
      affTextEl.textContent = affectedList.length > 0 ? affectedList.join(', ') : (news.sector || 'Broad Market Equities');
    }

    if (impactListEl) {
      if (news.impacts && typeof news.impacts === 'object' && Object.keys(news.impacts).length > 0) {
        impactListEl.innerHTML = Object.entries(news.impacts).map(([ticker, val]) => {
          const delta = typeof val === 'object' && val !== null ? (val.delta_pct || 0) : (Number(val) || 0);
          const isUp = delta >= 0;
          return `<span class="badge ${isUp ? 'badge-news-good' : 'badge-news-bad'}" style="font-family:var(--font-mono); font-size:11px; font-weight:800; padding:3px 8px;">
          ${escapeHtml(ticker)} ${isUp ? '+' : ''}${delta.toFixed(1)}%
        </span>`;
        }).join(' ');
        impactListEl.style.display = 'flex';
      } else {
        impactListEl.innerHTML = '';
        impactListEl.style.display = 'none';
      }
    }

    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
    if (typeof playInstitutionalSound === 'function') playInstitutionalSound('news_open');
  }

  function openFullNewsStory(newsIdx) {
    openFullNewsModal(newsIdx);
  }

  function closeFullNewsModal() {
    const modal = document.getElementById('fullNewsModal');
    if (modal) modal.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }

  window.openFullNewsModal = openFullNewsModal;
  window.openFullNewsStory = openFullNewsModal;
  window.closeFullNewsModal = closeFullNewsModal;
  window.openFullNewsModalFromBanner = openFullNewsModalFromBanner;
  window.openFullNewsModalFromWire = openFullNewsModalFromWire;


  // ==========================================================================
  // V4 CARD-STOCK FOIL SEAL CLIP-PATH, PARTICLE FLECKS & TACTILE HOVER ENGINE
  // ==========================================================================
  (function initV4CardStockSystem() {
    if (typeof document === 'undefined') return;

    // 1. Compute 64-Point Scalloped Star Polygon Clip-Path once at boot
    const pts = Array.from({ length: 64 }, (_, i) => {
      const a = (i / 64) * Math.PI * 2;
      const r = i % 2 ? 46.5 : 50;
      return `${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`;
    });
    const sealClip = `polygon(${pts.join(',')})`;
    if (document.documentElement && document.documentElement.style && typeof document.documentElement.style.setProperty === 'function') {
      document.documentElement.style.setProperty('--seal-clip', sealClip);
    }

    // 2. Foil Flecks Particle Burst on Seal Click
    function triggerCardFoilFlecks(sealBtn) {
      try {
        if (!sealBtn || typeof window === 'undefined') return;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const card = sealBtn.closest('.luxury-card-stock');
        const cv = card ? card.querySelector('.fx-canvas') : null;
        if (!cv || !cv.getContext) return;
        const cx = cv.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const W = card.offsetWidth || 500;
        const H = card.offsetHeight || 400;
        cv.width = W * dpr;
        cv.height = H * dpr;
        cx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const a = sealBtn.getBoundingClientRect();
        const b = card.getBoundingClientRect();
        const ox = a.left - b.left + a.width / 2;
        const oy = a.top - b.top + a.height / 2;
        const cols = ['#B88728', '#E6C56F', '#F5E3A6', '#78530D', '#FFF6D6'];

        const particles = Array.from({ length: 48 }, () => {
          const ang = Math.random() * Math.PI * 2;
          const sp = 2 + Math.random() * 5.5;
          return {
            x: ox + Math.cos(ang) * 28,
            y: oy + Math.sin(ang) * 28,
            vx: Math.cos(ang) * sp,
            vy: Math.sin(ang) * sp - 1,
            s: 1.4 + Math.random() * 2.0,
            c: cols[(Math.random() * cols.length) | 0],
            l: 1
          };
        });

        (function stepFlecks() {
          cx.clearRect(0, 0, W, H);
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.vx *= 0.95;
            p.vy = p.vy * 0.95 + 0.05;
            p.x += p.vx;
            p.y += p.vy;
            p.l -= 0.022;
            cx.globalAlpha = Math.max(p.l, 0);
            cx.fillStyle = p.c;
            cx.beginPath();
            cx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
            cx.fill();
          }
          if (particles.some((p) => p.l > 0)) {
            requestAnimationFrame(stepFlecks);
          } else {
            cx.clearRect(0, 0, W, H);
          }
        })();
      } catch (e) { }
    }

    window.triggerCardFoilFlecks = triggerCardFoilFlecks;

    // 3. Subtle Damped Spring Tilt on Interactive Overlay Cards (Disabled on Projector)
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pointermove', (e) => {
        if (typeof currentRole !== 'undefined' && currentRole === 'PROJECTOR') return;
        if (e.pointerType && e.pointerType !== 'mouse') return;
        const activeCard = e.target && typeof e.target.closest === 'function'
          ? e.target.closest('.luxury-card-stock')
          : null;
        if (!activeCard || !activeCard.getBoundingClientRect) return;
        const rect = activeCard.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const normX = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
        const normY = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));

        activeCard.style.setProperty('--rx', (-normY * 1.6).toFixed(2));
        activeCard.style.setProperty('--ry', (normX * 1.8).toFixed(2));
        activeCard.style.setProperty('--mx', (50 + normX * 25).toFixed(1) + '%');
        activeCard.style.setProperty('--my', (30 + normY * 20).toFixed(1) + '%');
      }, { passive: true });
    }
  })();

  // ==========================================================================
  // TIMELESS REAL-TIME WALL CLOCK & DYNAMIC YEAR ENGINE (MULTI-DECADE COMPATIBLE)
  // ==========================================================================
  (function initTimelessRealtimeEngine() {
    function tickRealtimeClocks() {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
        const yearStr = String(now.getFullYear());

        // Update all real-time wall clocks
        const traderRtc = document.getElementById('traderRealTimeClock');
        if (traderRtc) traderRtc.textContent = timeStr;

        const projRtc = document.getElementById('projRealTimeClock');
        if (projRtc) projRtc.textContent = '🕒 ' + timeStr;

        const loginRtc = document.getElementById('loginRealTimeClock');
        if (loginRtc) loginRtc.textContent = timeStr;

        // Update all dynamic year elements across footers and certificates
        if (typeof document !== 'undefined') {
          const yearEls = document.querySelectorAll('.ttf-current-year');
          for (let i = 0; i < yearEls.length; i++) {
            if (yearEls[i].textContent !== yearStr) {
              yearEls[i].textContent = yearStr;
            }
          }
        }
      } catch (e) { }
    }

    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      tickRealtimeClocks();
      setInterval(tickRealtimeClocks, 1000);
    }
  })();


  // ==========================================================================
  // VINTAGE FINANCIAL BROADSHEET & ARCHIVAL BRAND SYSTEM ENGINE (v3.0)
  // Themes: Aged Linen (#f6f1e5), FT Salmon (#fbf0e4), NYT Ivory (#faf8f3)
  // Typewriter Audio Feedback • Font Scaler • Reading Track • Print Support
  // ==========================================================================
  (function initBroadsheetBrandEngine() {
    // 1. Web Audio API Mechanical Typewriter & Telegraph Synthesizer
    const BroadsheetSound = {
      ctx: null,
      soundEnabled: false,

      init() {
        try {
          const saved = localStorage.getItem('ttf_typewriter_sound');
          this.soundEnabled = saved === 'true';
        } catch (e) {
          this.soundEnabled = false;
        }

        this.updateUI();

        const toggleBtn = document.getElementById('soundToggleBtn');
        if (toggleBtn) {
          toggleBtn.addEventListener('click', () => {
            this.toggleSound();
          });
        }

        // Intercept button and interactive clicks for physical typewriter tick
        if (typeof document !== 'undefined') {
          document.addEventListener('click', (e) => {
            const t = e.target;
            if (!t) return;
            if (t.closest('button') || t.closest('.font-btn') || t.closest('.vintage-tab-button') || t.closest('.lot-pill')) {
              this.playClick();
            }
          }, true);

          document.addEventListener('keydown', (e) => {
            const t = e.target;
            if (!t) return;
            if (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA') {
              this.playClick();
            }
          }, true);
        }
      },

      getContext() {
        if (!this.ctx) {
          try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) this.ctx = new AudioContextClass();
          } catch (e) { }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => { });
        }
        return this.ctx;
      },

      toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        try {
          localStorage.setItem('ttf_typewriter_sound', String(this.soundEnabled));
        } catch (e) { }
        this.updateUI();
        if (this.soundEnabled) {
          this.playChime();
        }
      },

      updateUI() {
        const btn = document.getElementById('soundToggleBtn');
        if (btn) {
          if (this.soundEnabled) {
            btn.classList.remove('muted');
            btn.innerHTML = '<span>🔊</span> SOUND ON';
          } else {
            btn.classList.add('muted');
            btn.innerHTML = '<span>🔈</span> MUTED';
          }
        }
      },

      playClick() {
        if (!this.soundEnabled) return;
        const ctx = this.getContext();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(600, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 0.035);

          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now);
          osc.stop(now + 0.035);
        } catch (e) { }
      },

      playChime() {
        if (!this.soundEnabled) return;
        const ctx = this.getContext();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.exponentialRampToValueAtTime(440, now + 0.15);

          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now);
          osc.stop(now + 0.15);
        } catch (e) { }
      }
    };

    // 2. 100% Light Pastel Theme Cycler (Aged Linen -> FT Salmon -> NYT Ivory)
    const BroadsheetTheme = {
      themes: ['theme-aged', 'theme-salmon', 'theme-ivory'],
      labels: {
        'theme-aged': 'AGED PARCHMENT',
        'theme-salmon': 'FT SALMON PEACH',
        'theme-ivory': 'NYT HERITAGE IVORY'
      },
      icons: {
        'theme-aged': '📜',
        'theme-salmon': '📰',
        'theme-ivory': '🏛️'
      },
      currentTheme: 'theme-aged',

      init() {
        let saved = 'theme-aged';
        try {
          saved = localStorage.getItem('ttf_broadsheet_theme') || 'theme-aged';
        } catch (e) { }

        if (this.themes.includes(saved)) {
          this.currentTheme = saved;
        }
        this.apply(this.currentTheme);

        const btn = document.getElementById('themeToggleBtn');
        if (btn) {
          btn.addEventListener('click', () => {
            this.cycle();
          });
        }
      },

      apply(theme) {
        this.currentTheme = theme;
        if (typeof document !== 'undefined' && document.body) {
          this.themes.forEach(t => document.body.classList.remove(t));
          document.body.classList.add(theme);
        }

        const labelEl = document.getElementById('themeLabel');
        const iconEl = document.getElementById('themeIcon');
        if (labelEl) labelEl.textContent = this.labels[theme] || 'AGED PARCHMENT';
        if (iconEl) iconEl.textContent = this.icons[theme] || '📜';

        try {
          localStorage.setItem('ttf_broadsheet_theme', theme);
        } catch (e) { }
      },

      cycle() {
        const nextIdx = (this.themes.indexOf(this.currentTheme) + 1) % this.themes.length;
        this.apply(this.themes[nextIdx]);
        BroadsheetSound.playClick();
      }
    };

    // 3. Typographic Font Scale Adjuster (sm / md / lg)
    const BroadsheetTypeScale = {
      sizes: ['font-size-sm', 'font-size-md', 'font-size-lg'],
      currentSize: 'font-size-md',

      init() {
        let saved = 'font-size-md';
        try {
          saved = localStorage.getItem('ttf_broadsheet_fontsize') || 'font-size-md';
        } catch (e) { }

        if (this.sizes.includes(saved)) {
          this.currentSize = saved;
        }
        this.apply(this.currentSize);

        if (typeof document !== 'undefined') {
          const buttons = document.querySelectorAll('.font-btn');
          buttons.forEach(btn => {
            btn.addEventListener('click', () => {
              const sz = btn.getAttribute('data-size');
              const targetClass = 'font-size-' + sz;
              if (this.sizes.includes(targetClass)) {
                this.apply(targetClass);
                BroadsheetSound.playClick();
              }
            });
          });
        }
      },

      apply(sizeClass) {
        this.currentSize = sizeClass;
        if (typeof document !== 'undefined' && document.body) {
          this.sizes.forEach(s => document.body.classList.remove(s));
          document.body.classList.add(sizeClass);

          const buttons = document.querySelectorAll('.font-btn');
          buttons.forEach(btn => {
            const sz = btn.getAttribute('data-size');
            btn.classList.toggle('active', 'font-size-' + sz === sizeClass);
          });
        }

        try {
          localStorage.setItem('ttf_broadsheet_fontsize', sizeClass);
        } catch (e) { }
      }
    };

    // 4. Broadsheet Reading Progress & Print Edition
    const BroadsheetReadingTrack = {
      init() {
        if (typeof window === 'undefined' || typeof document === 'undefined') return;

        const track = document.getElementById('readingProgressBar');
        if (track) {
          window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
            track.style.width = scrolled.toFixed(1) + '%';
          }, { passive: true });
        }

        const printBtn = document.getElementById('printEditionBtn');
        if (printBtn) {
          printBtn.addEventListener('click', () => {
            BroadsheetSound.playClick();
            window.print();
          });
        }
      }
    };

    // Expose global helpers
    if (typeof window !== 'undefined') {
      window.SoundEngine = BroadsheetSound;
      window.BroadsheetTheme = BroadsheetTheme;
      window.BroadsheetTypeScale = BroadsheetTypeScale;

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
          BroadsheetSound.init();
          BroadsheetTheme.init();
          BroadsheetTypeScale.init();
          BroadsheetReadingTrack.init();
        });
      } else {
        BroadsheetSound.init();
        BroadsheetTheme.init();
        BroadsheetTypeScale.init();
        BroadsheetReadingTrack.init();
      }
    }
  })();

  document.addEventListener('DOMContentLoaded', () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const r = (params.get('role') || '').toUpperCase();
      const uEl = document.getElementById('loginUsername');
      if (uEl && !uEl.value) {
        if (r === 'PROJECTOR') uEl.value = 'projector';
        else if (r === 'SOUND_CONSOLE') uEl.value = 'sound';
        else if (r === 'HOST') uEl.value = 'host';
      }
    } catch (e) { }
  });