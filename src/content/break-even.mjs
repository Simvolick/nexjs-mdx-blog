/**
 * What an order can carry in ad cost once returns are taken out.
 * Ads Manager counts the sale before any return, so break-even ROAS uses the full order value.
 */
export function breakEven({ order, margin, returns, handling, cpa }) {
  const rate = Math.min(returns, 100) / 100;
  const kept = order * (margin / 100) * (1 - rate) - rate * handling;
  return {
    kept,
    roas: kept > 0 ? order / kept : null,
    reported: cpa > 0 ? order / cpa : null,
    profit: kept - cpa,
  };
}
