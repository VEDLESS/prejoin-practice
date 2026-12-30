/**
 * Day 10 Coding Warm-Up: Product of Array Except Self
 * Return an array answer such that answer[i] equals the product of all elements
 * of nums except nums[i], without using division, in O(n) time.
 */

export function productExceptSelf(nums: readonly number[]): number[] {
  const n = nums.length;
  const result = new Array<number>(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i += 1) {
    result[i] = prefix;
    prefix *= nums[i]!;
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i -= 1) {
    const product = result[i]! * suffix;
    result[i] = product === 0 ? 0 : product;
    suffix *= nums[i]!;
  }

  return result;
}
