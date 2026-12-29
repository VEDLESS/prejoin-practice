/**
 * Day 07 Coding Warm-Up: Contains Duplicate
 * Return true if any value appears at least twice in the array.
 */

export function containsDuplicate(nums: readonly number[]): boolean {
  const seen = new Set<number>();
  for (const num of nums) {
    if (seen.has(num)) {
      return true;
    }
    seen.add(num);
  }
  return false;
}
