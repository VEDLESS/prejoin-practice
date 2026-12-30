/**
 * Day 08 Coding Warm-Up: Maximum Subarray (Kadane's Algorithm)
 * Find the contiguous subarray with the largest sum and return its sum.
 */

export function maxSubArray(nums: readonly number[]): number {
  if (nums.length === 0) {
    throw new RangeError("nums must not be empty");
  }

  let currentSum = nums[0]!;
  let bestSum = nums[0]!;

  for (let i = 1; i < nums.length; i += 1) {
    const value = nums[i]!;
    currentSum = Math.max(value, currentSum + value);
    bestSum = Math.max(bestSum, currentSum);
  }

  return bestSum;
}
