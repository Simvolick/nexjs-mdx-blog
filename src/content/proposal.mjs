/** All inputs are USD strings. Work in cents so an exact break-even order stays exact. */
export function orderTarget({ budget, fee, contribution }) {
  const amounts = [budget, fee, contribution];
  if (!amounts.every(value => /^\d{1,7}(\.\d{1,2})?$/.test(value))) return null;
  const [ads, management, perOrder] = amounts.map(value => Math.round(Number(value) * 100));
  if (!ads || !perOrder) return null;
  const total = ads + management;
  return {
    total: total / 100,
    orders: Math.ceil(total / perOrder),
    pauseAt: Math.min(ads, 3 * perOrder) / 100,
  };
}
