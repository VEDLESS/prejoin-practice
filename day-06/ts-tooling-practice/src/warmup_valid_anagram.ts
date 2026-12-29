/**
 * Day 06 Coding Warm-Up: Valid Anagram
 * Return true if t is an anagram of s, and false otherwise.
 */

export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) {
    return false;
  }

  const charCounts = new Map<string, number>();
  for (const ch of s) {
    charCounts.set(ch, (charCounts.get(ch) ?? 0) + 1);
  }

  for (const ch of t) {
    const remaining = charCounts.get(ch);
    if (remaining === undefined || remaining === 0) {
      return false;
    }
    charCounts.set(ch, remaining - 1);
  }

  return true;
}
