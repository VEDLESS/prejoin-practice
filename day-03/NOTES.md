# Day 03 – Modern JavaScript Essentials

## Date

- **Completion date:** 28 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Practise modern ES6+ JavaScript syntax (`let`/`const`, template literals, arrow functions, default parameters, and ES Modules).
- Apply object/array destructuring, rest/spread syntax for immutable updates, optional chaining (`?.`), and nullish coalescing (`??`).
- Use functional array methods (`filter`, `map`, `reduce`, `some`) alongside `Set`, `Map`, and `Object.fromEntries`.
- Solve and test the Day 03 daily coding warm-up problem (`Two Sum`) using Node.js `v26.14.0` built-in `node:test`.

## Concepts Learned

- **Block scoping & ES Modules (`type: "module"`):** Using `const` by default and `let` only when reassignment is needed prevents accidental hoisting/redeclaration bugs; ESM `import`/`export` keeps dependencies explicit across files.
- **Destructuring & nested defaults:** Destructuring with fallback objects (`profile: { handle = "n/a", active = false } = {}`) safely unpacks missing nested fields without runtime `TypeError`s.
- **Nullish coalescing (`??`) vs. logical OR (`||`):** `??` only falls back on `null` or `undefined`, preserving valid falsy values like port `0`, empty strings, or `false`.
- **Immutable spread updates:** Shallow spreading (`{ ...base, flags: { ...base.flags, ...overrides.flags } }`) updates nested config safely without mutating the original object.
- **Array HOFs, `Set`, and `Map`:** Combining `filter`, `map`, `reduce`, `some`, and `Set` produces concise data pipelines, while `Map` preserves insertion order and supports `O(1)` average key lookup for non-string keys.

## Practical Exercises

Implemented and tested in `day-03/js-practice/`:

1. [package.json](./js-practice/package.json) — Configures native ESM (`"type": "module"`) and `node --test` with zero external dependencies.
2. [essentials.js](./js-practice/essentials.js) — Implements `buildUserBadge`, `resolvePort`, `updateSettings`, `summarizeOrders`, and `groupWordLengths`.
3. [warmup_two_sum.js](./js-practice/warmup_two_sum.js) — Implements the single-pass `Map` solution for `twoSum`.
4. [test_day03.test.js](./js-practice/test_day03.test.js) — 6 unit tests using `node:test` and `node:assert/strict`.

## Commands or Code Practised

```powershell
# Feature branch workflow + running native Node.js ESM tests
git switch -c feat/day-03-modern-javascript
node --test --test-reporter=spec
git add day-03/js-practice/
git commit -m "feat: add day 03 modern javascript exercises and two-sum warmup"
git switch main
git merge --no-ff feat/day-03-modern-javascript -m "merge: integrate day 03 modern javascript branch"
git branch -d feat/day-03-modern-javascript
```

Verified `node --test --test-reporter=spec` output (`Node.js v26.14.0`):

```text
✔ buildUserBadge formats nested destructuring with defaults (2.0249ms)
✔ resolvePort uses nullish coalescing and preserves port 0 (0.7027ms)
✔ updateSettings performs immutable nested merge (3.3713ms)
✔ summarizeOrders filters, reduces, and deduplicates with Set (0.4763ms)
✔ groupWordLengths groups trimmed words by length (0.7324ms)
✔ twoSum solves standard, duplicate, negative, and missing-pair cases (0.1883ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 336.9392
```

## Daily Coding Warm-Up

- **Problem name:** Two Sum
- **Problem link:** https://leetcode.com/problems/two-sum/
- **Difficulty:** Easy
- **My initial approach:** A brute-force nested loop checks every pair `(i, j)` where `i < j` in `O(n^2)` time; to optimize it, store previously seen values and their indices in a `Map` so each element checks `target - nums[i]` in constant average time.
- **Solution explanation:** Iterate through `nums` once. For each index `i`, compute `complement = target - nums[i]`. If `seenIndices.has(complement)`, immediately return `[seenIndices.get(complement), i]`. Otherwise record `seenIndices.set(nums[i], i)` after the lookup so the same element is never reused twice. Implemented in [warmup_two_sum.js](./js-practice/warmup_two_sum.js).
- **Time complexity:** `O(n)` — single pass through `nums` with `O(1)` average `Map` lookup and insertion.
- **Space complexity:** `O(n)` — `seenIndices` stores up to `n` elements in the worst case.
- **Edge cases:** Duplicate values forming the target (`[3, 3]`, target `6` -> `[0, 1]`), negative numbers and zero (`[-3, 4, 3, 90]`, target `0` -> `[0, 2]`), no valid pair returning `null`, and invalid non-array/NaN inputs throwing `TypeError`.
- **AI assistance used, if any:** Used Antigravity to scaffold the exercise module, write the `node:test` suite, and run/verify tests locally; reviewed the `Map` complement-before-insert logic and complexity analysis.

## Self-Check Questions

1. **Why should `??` be preferred over `||` when defaulting numeric or boolean configuration values?**
   - `||` treats `0`, `""`, `false`, and `NaN` as falsy and overwrites them with the fallback, whereas `??` only falls back when the left-hand side is `null` or `undefined` (preserving valid values like `port: 0`).

2. **Why does object spread (`{ ...obj }`) still require extra care for nested objects?**
   - Object spread creates a shallow copy: top-level properties are copied into a new object, but nested objects still share the same reference unless they are also spread (as done with `flags` in `updateSettings`).

3. **In `twoSum`, why must we check `seenIndices.has(complement)` before calling `seenIndices.set(value, i)`?**
   - Inserting before checking would allow an element to match itself when `target === 2 * value` (for example, `[3, 2, 4]` with `target = 6` falsely matching index `0` twice instead of `[1, 2]`).

## Key Learning Insights (3–5)

1. **`??` vs. `||` prevents subtle config bugs:** Using `config?.server?.port ?? 3000` safely allows port `0` (ephemeral OS-assigned port), which `|| 3000` would silently override.
2. **Shallow spread needs nested cloning for nested state:** Spreading top-level settings alone would mutate `base.flags` in place when updating `overrides.flags`.
3. **Node.js built-in `node:test` + `node:assert/strict` supports zero-dependency ESM testing:** Setting `"type": "module"` in `package.json` lets `node --test` run clean ESM unit tests directly on Node `v26.14.0`.
4. **Lookup-before-insert in hash maps handles duplicate numbers cleanly:** Checking `seenIndices.has(complement)` before inserting `nums[i]` guarantees `[3, 3]` works while preventing a single element from pairing with itself.

## Challenges Faced and Resolutions

1. **Incorrect Node.js test reporter CLI flag:**
   - *Challenge:* Running `node --test --reporter=spec` exited with code `9` (`bad option: --reporter=spec`) on Node.js `v26.14.0`.
   - *Resolution:* Updated the command to `node --test --test-reporter=spec`, which ran all 6 tests and printed the spec summary.
2. **Test fixture mismatch while designing `summarizeOrders`:**
   - *Challenge:* Initial draft of the `summarizeOrders` test included a `"pending"` order (`c2`) in expected `uniqueCustomers`, whereas `summarizeOrders` intentionally filters to `"completed"` orders only.
   - *Resolution:* Added a completed order for `"c3"` so the test verifies both status filtering (`c2` excluded) and `Set` deduplication (`c1` deduplicated, `["c1", "c3"]`).

## Topics to Revisit

- Practise asynchronous JavaScript (`Promise`, `async`/`await`, error propagation, and Node.js event loop basics) on Day 04.
- Practise `Object.freeze` / `structuredClone` for deeper immutability patterns when working with multi-level state objects.

## Completion Status

- [x] Day 03 completed (28 December 2026)
