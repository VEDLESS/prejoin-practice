/**
 * Day 12 Coding Warm-Up: Binary Search
 * Given a sorted ascending array of unique integers and a target, return its index or -1.
 */

export function binarySearch(nums: readonly number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const candidate = nums[mid]!;

    if (candidate === target) {
      return mid;
    }
    if (candidate < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}
