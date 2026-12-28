/**
 * Day 05 Coding Warm-Up: Best Time to Buy and Sell Stock
 * Maximize profit from a single buy followed by a later sell.
 */

export function maxProfit(prices: readonly number[]): number {
  if (prices.length < 2) {
    return 0;
  }

  let minPrice = Infinity;
  let bestProfit = 0;

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else {
      const candidateProfit = price - minPrice;
      if (candidateProfit > bestProfit) {
        bestProfit = candidateProfit;
      }
    }
  }

  return bestProfit;
}
