/**
 * Day 11 Coding Warm-Up: Group Anagrams
 * Group strings that are anagrams of each other.
 */

export function groupAnagrams(strs: readonly string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of strs) {
    const signature = [...word].sort().join("");
    const bucket = groups.get(signature);
    if (bucket) {
      bucket.push(word);
    } else {
      groups.set(signature, [word]);
    }
  }

  return [...groups.values()];
}
