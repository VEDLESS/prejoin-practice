/**
 * Day 03 Coding Warm-Up: Two Sum
 * Given an array of integers nums and an integer target,
 * return indices of the two numbers such that they add up to target.
 */

export function twoSum(nums, target) {
  if (!Array.isArray(nums)) {
    throw new TypeError("nums must be an array");
  }
  if (typeof target !== "number" || Number.isNaN(target)) {
    throw new TypeError("target must be a valid number");
  }

  const seenIndices = new Map();
  for (let i = 0; i < nums.length; i += 1) {
    const value = nums[i];
    const complement = target - value;
    if (seenIndices.has(complement)) {
      return [seenIndices.get(complement), i];
    }
    seenIndices.set(value, i);
  }

  return null;
}
