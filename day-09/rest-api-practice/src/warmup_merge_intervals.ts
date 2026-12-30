/**
 * Day 09 Coding Warm-Up: Merge Intervals
 * Merge all overlapping intervals and return an array of non-overlapping intervals.
 */

export type Interval = readonly [number, number];

export function mergeIntervals(intervals: readonly Interval[]): Array<[number, number]> {
  if (intervals.length === 0) {
    return [];
  }

  const sorted: Array<[number, number]> = [...intervals]
    .map(([start, end]): [number, number] => [start, end])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const merged: Array<[number, number]> = [sorted[0]!];

  for (let i = 1; i < sorted.length; i += 1) {
    const [currStart, currEnd] = sorted[i]!;
    const last = merged[merged.length - 1]!;

    if (currStart <= last[1]) {
      last[1] = Math.max(last[1], currEnd);
    } else {
      merged.push([currStart, currEnd]);
    }
  }

  return merged;
}
