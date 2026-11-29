/**
 * THE TRADING FLOOR CHAMPIONSHIP PLATFORM
 * AUTHORITATIVE ACCOUNTING & VALUATION ENGINE (server/accounting.js)
 *
 * Implements server-side portfolio valuation, synchronized leaderboard tie-breakers,
 * macro sector allocations, and official results snapshots.
 */

'use strict';

/**
 * Calculates current leaderboard across all teams with synchronized tie-breaker hierarchy:
 * 1. Net Worth (descending)
 * 2. Return % / PnL % (descending)
 * 3. Cash in Hand (descending)
 * 4. Trade Count (ascending — fewer trades wins)
 * 5. Team ID (alphabetical deterministic fallback)
 *
 * Resolves DEF-004 (Tie-breaker consistency) and DEF-005 (Preserves disabled stock holdings value).
 */
function calculateLeaderboard(teams, companies) {
  const sorted = Object.values(teams || {}).map((t) => {
    let holdingsValue = 0;
    let unrealizedPnl = 0;
    (companies || []).forEach((c) => {
      const qty = (t.holdings && t.holdings[c.ticker]) || 0;
      const cost = (t.avgBuyPrice && t.avgBuyPrice[c.ticker]) || 0;
      holdingsValue += qty * c.currentPrice;
      if (qty > 0) {
        unrealizedPnl += qty * (c.currentPrice - cost);
      }
    });
    const startingCash = t.startingCash ?? 500000;
    const netWorth = +(t.cash + holdingsValue).toFixed(2);
    const totalPnl = +(netWorth - startingCash).toFixed(2);
    const pnlPct = startingCash > 0 ? +(((netWorth - startingCash) / startingCash) * 100).toFixed(2) : 0;

    return {
      id: t.id,
      username: t.username || (t.id ? t.id.replace('_', '') : ''),
      name: t.name,
      members: t.members || '',
      cash: +t.cash.toFixed(2),
      holdingsValue: +holdingsValue.toFixed(2),
      netWorth,
      totalPnl,
      pnlPct,
      realizedPnl: +(t.realizedPnl || 0).toFixed(2),
      unrealizedPnl: +unrealizedPnl.toFixed(2),
      totalFeesPaid: +(t.totalFeesPaid || 0).toFixed(2),
      tradeCount: t.tradeCount || 0,
      holdings: t.holdings || {},
      badges: []
    };
  }).sort((a, b) => {
    if (b.netWorth !== a.netWorth) return b.netWorth - a.netWorth;
    if (b.pnlPct !== a.pnlPct) return b.pnlPct - a.pnlPct;
    if (b.cash !== a.cash) return b.cash - a.cash;
    if (a.tradeCount !== b.tradeCount) return a.tradeCount - b.tradeCount;
    return (a.id || '').localeCompare(b.id || '');
  });

  // Calculate dynamic achievement badges (v4.0 Pillar 5)
  if (sorted.length > 0) {
    // 1. Top Climber (Rank 1 if profitable)
    if (sorted[0].totalPnl > 0) {
      sorted[0].badges.push('Top Climber');
    }

    // 2. Active Shark (Highest trade count, >= 4 trades)
    let maxTrades = 0;
    let sharkTeam = null;
    sorted.forEach((t) => {
      if (t.tradeCount >= 4 && t.tradeCount > maxTrades) {
        maxTrades = t.tradeCount;
        sharkTeam = t;
      }
    });
    if (sharkTeam && !sharkTeam.badges.includes('Top Climber')) {
      sharkTeam.badges.push('Active Shark');
    }

    // 3. Diamond Hands (Lowest trade count among top 5 profitable teams)
    const profitable = sorted.filter((t) => t.totalPnl > 0);
    if (profitable.length >= 2) {
      const top5 = profitable.slice(0, 5);
      const lowestTrades = [...top5].sort((a, b) => a.tradeCount - b.tradeCount)[0];
      if (lowestTrades && !lowestTrades.badges.includes('Top Climber') && !lowestTrades.badges.includes('Active Shark')) {
        lowestTrades.badges.push('Diamond Hands');
      }
    }

    // 4. Iron Vault (>30% cash allocation while profitable)
    profitable.forEach((t) => {
      if (t.netWorth > 0 && (t.cash / t.netWorth) >= 0.30 && t.badges.length < 2) {
        t.badges.push('Iron Vault');
      }
    });
  }

  return sorted;
}

/**
 * Calculates detailed investment analytics per team.
 */
function calculateTeamInvestments(teams, companies, defaultStartingCash = 500000) {
  return Object.values(teams || {}).map((t) => {
    let investedCost = 0;
    let holdingsMarketValue = 0;
    let distinctHoldingsCount = 0;
    const holdingsDetail = [];

    (companies || []).forEach((c) => {
      const qty = (t.holdings && t.holdings[c.ticker]) || 0;
      if (qty > 0) {
        distinctHoldingsCount++;
        const avgPrice = (t.avgBuyPrice && t.avgBuyPrice[c.ticker]) || 0;
        const cost = +(qty * avgPrice).toFixed(2);
        const mktVal = +(qty * c.currentPrice).toFixed(2);
        const unPnl = +(mktVal - cost).toFixed(2);
        const retPct = cost > 0 ? +((unPnl / cost) * 100).toFixed(2) : 0;

        investedCost += cost;
        holdingsMarketValue += mktVal;

        holdingsDetail.push({
          ticker: c.ticker,
          name: c.name,
          sector: c.sector || 'General',
          quantity: qty,
          avgBuyPrice: +avgPrice.toFixed(2),
          investedCost: cost,
          currentPrice: +c.currentPrice.toFixed(2),
          marketValue: mktVal,
          unrealizedPnl: unPnl,
          returnPct: retPct
        });
      }
    });

    const startingCapital = t.startingCash || defaultStartingCash || 500000;
    const availableCash = +t.cash.toFixed(2);
    investedCost = +investedCost.toFixed(2);
    holdingsMarketValue = +holdingsMarketValue.toFixed(2);
    const portfolioValue = +(availableCash + holdingsMarketValue).toFixed(2);
    const netPnl = +(portfolioValue - startingCapital).toFixed(2);
    const returnPct = startingCapital > 0 ? +((netPnl / startingCapital) * 100).toFixed(2) : 0;

    return {
      id: t.id,
      teamId: t.id,
      name: t.name,
      teamName: t.name,
      username: t.username || (t.id ? t.id.replace('_', '') : ''),
      members: t.members || '',
      startingCapital,
      startingCash: startingCapital,
      availableCash,
      investedCost,
      holdingsMarketValue,
      portfolioValue,
      netPnl,
      returnPct,
      distinctHoldingsCount,
      distinctHoldings: distinctHoldingsCount,
      tradeCount: t.tradeCount || 0,
      totalFeesPaid: +(t.totalFeesPaid || 0).toFixed(2),
      holdingsDetail,
      lastTradeTime: t.lastTradeTime || '—',
      connected: !!t.connected
    };
  });
}

/**
 * Calculates market indices (NIFTY_TF20 benchmark + 6 sector indices).
 */
function calculateMarketIndices(companies) {
  const enabled = (companies || []).filter((c) => c.isEnabled !== false);
  if (enabled.length === 0) return [];

  const broadBase = 25000;
  const avgRatio = enabled.reduce((acc, c) => acc + (c.currentPrice / (c.base_price || 100)), 0) / enabled.length;
  const broadVal = +(broadBase * avgRatio).toFixed(2);
  const broadChg = +(broadVal - broadBase).toFixed(2);
  const broadPct = +(((broadVal - broadBase) / broadBase) * 100).toFixed(2);

  function calcSubIndex(id, name, sectorName, base, tickers) {
    const subs = enabled.filter((c) => tickers.includes(c.ticker));
    if (subs.length === 0) return null;
    const ratio = subs.reduce((acc, c) => acc + (c.currentPrice / (c.base_price || 100)), 0) / subs.length;
    const val = +(base * ratio).toFixed(2);
    const chg = +(val - base).toFixed(2);
    const chgPct = +(((val - base) / base) * 100).toFixed(2);
    return {
      id,
      name,
      sector: sectorName,
      baseValue: base,
      currentValue: val,
      value: val,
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
    calcSubIndex('BANK_TF', 'TTF Banking & Finance', 'BANKING & FINANCE', 50000, ['HDFCBANK', 'ICICIBANK', 'SBIN', 'BAJFINANCE', 'CROWNBNK', 'BAJAJFIN']),
    calcSubIndex('TECH_GROWTH_TF', 'TTF Tech & Growth Equities', 'TECH & GROWTH', 35000, ['TCS', 'INFY', 'NEXUSTECH', 'CYBERINF', 'AIRTEL', 'TITAN', 'RELIANCE'])
  ].filter(Boolean);
}

/**
 * Calculates privacy-safe macro sector allocations per team.
 */
function calculateTeamSectorAllocations(teams, companies) {
  const standings = calculateLeaderboard(teams, companies);
  return standings.map((item) => {
    const t = teams ? teams[item.id] : null;
    if (!t) return null;
    const cash = t.cash || 0;
    let totalHoldingsVal = 0;
    const sectorValues = {};

    (companies || []).forEach((c) => {
      const qty = (t.holdings && t.holdings[c.ticker]) || 0;
      const val = qty * c.currentPrice;
      if (val > 0) {
        totalHoldingsVal += val;
        const sec = c.sector || 'General';
        sectorValues[sec] = (sectorValues[sec] || 0) + val;
      }
    });

    const rawTotal = cash + totalHoldingsVal;
    let cashPct = 0;
    const sectorPcts = {};
    if (rawTotal > 0) {
      // Largest-remainder (Hamilton) rounding to 1 decimal place so cash + sectors sum to 100.0%
      const entries = [{ key: '__CASH__', exact: (cash / rawTotal) * 1000 }];
      Object.keys(sectorValues).forEach((sec) => {
        entries.push({ key: sec, exact: (sectorValues[sec] / rawTotal) * 1000 });
      });
      let sumTenths = 0;
      entries.forEach((e) => {
        e.floor = Math.floor(e.exact);
        e.rem = e.exact - e.floor;
        sumTenths += e.floor;
      });
      const deficit = 1000 - sumTenths;
      if (deficit > 0) {
        [...entries].sort((a, b) => b.rem - a.rem).slice(0, deficit).forEach((e) => {
          e.floor += 1;
        });
      }
      entries.forEach((e) => {
        if (e.key === '__CASH__') cashPct = +(e.floor / 10).toFixed(1);
        else sectorPcts[e.key] = +(e.floor / 10).toFixed(1);
      });
    }

    // Sort sectors by percentage descending
    const sortedSectors = Object.entries(sectorPcts)
      .sort((a, b) => b[1] - a[1])
      .reduce((obj, [k, v]) => { obj[k] = v; return obj; }, {});

    return {
      teamId: t.id,
      teamName: t.name,
      rank: standings.findIndex((s) => s.id === t.id) + 1,
      netWorth: item.netWorth,
      cashPct,
      cashAmount: +cash.toFixed(2),
      sectorPcts: sortedSectors
    };
  }).filter(Boolean);
}

module.exports = {
  calculateLeaderboard,
  calculateTeamInvestments,
  calculateMarketIndices,
  calculateTeamSectorAllocations
};
