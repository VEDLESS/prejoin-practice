/**
 * Day 04 Coding Warm-Up: Valid Parentheses
 * Determine if an input string of '(', ')', '{', '}', '[' and ']' is valid.
 */

const MATCHING_OPENER = new Map([
  [")", "("],
  ["]", "["],
  ["}", "{"],
]);

const OPENERS = new Set(MATCHING_OPENER.values());

export function isValidParentheses(input) {
  if (typeof input !== "string") {
    throw new TypeError("input must be a string");
  }
  if (input.length % 2 !== 0) {
    return false;
  }

  const stack = [];
  for (const ch of input) {
    if (OPENERS.has(ch)) {
      stack.push(ch);
    } else if (MATCHING_OPENER.has(ch)) {
      if (stack.pop() !== MATCHING_OPENER.get(ch)) {
        return false;
      }
    } else {
      return false;
    }
  }

  return stack.length === 0;
}
