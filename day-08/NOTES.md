# Day 08 – Design Patterns & Unit Testing

## Date

- **Completion date:** 30 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Implement practical creational, structural, and behavioral design patterns in TypeScript (Factory, Strategy, Adapter, Observer, Builder).
- Apply unit testing fundamentals using Node.js `node:test` (`describe`, `it`, `beforeEach`, `mock.fn`), `node:assert/strict`, AAA (Arrange–Act–Assert), test doubles (fakes, stubs, spies), and code coverage (`--experimental-test-coverage`).
- Solve and test the Day 08 daily coding warm-up problem (`Maximum Subarray`).

## Concepts Learned

- **Factory Pattern (`createBlobStore`):** Encapsulates concrete instantiation (`MemoryBlobStore` vs. `PrefixedBlobStore`) behind a shared `BlobStore` interface.
- **Strategy Pattern (`RetryDelayStrategy`):** Swaps delay algorithms (`FixedDelayStrategy` vs. `ExponentialBackoffStrategy`) independently of `buildRetrySchedule`.
- **Adapter Pattern (`LegacyMetricsAdapter`):** Translates a legacy `LegacyMetricWriter.writeMetric(name, value)` contract into a modern `TelemetrySink.record(event)` interface without changing existing callers.
- **Observer / Pub-Sub (`TypedEventBus<TEvents>`):** Decouples event producers from listeners using strongly typed event maps and returned `unsubscribe()` cleanup callbacks.
- **Builder Pattern (`HttpRequestBuilder`):** Constructs immutable (`Object.freeze`) `BuiltRequest` objects fluently while enforcing required invariants (`url is required`) at `.build()` time.
- **Unit Testing & Test Doubles:** Used an in-memory fake (`MemoryBlobStore`), a stub strategy (`FixedDelayStrategy`), `mock.fn` spies for verifying call arguments/counts, `beforeEach` for test isolation, and `--experimental-test-coverage` to measure line/branch/function coverage.

## Practical Exercises

Implemented, compiled, and tested in `day-08/design-patterns-testing/`:

1. [package.json](./design-patterns-testing/package.json) & [package-lock.json](./design-patterns-testing/package-lock.json) — Scripts for `typecheck`, `build`, and `test` with `--experimental-test-coverage`.
2. [tsconfig.json](./design-patterns-testing/tsconfig.json) — Strict compilation (`src/` -> `dist/`).
3. [src/patterns.ts](./design-patterns-testing/src/patterns.ts) — Factory, Strategy, Adapter, Observer (`TypedEventBus`), and Builder (`HttpRequestBuilder`) implementations.
4. [src/warmup_max_subarray.ts](./design-patterns-testing/src/warmup_max_subarray.ts) — Kadane's algorithm implementation for `maxSubArray`.
5. [src/test_day08.test.ts](./design-patterns-testing/src/test_day08.test.ts) — 6 unit tests across 3 suites using `describe`, `it`, `beforeEach`, and `mock.fn`.

## Commands or Code Practised

```powershell
git switch -c feat/day-08-design-patterns-testing
npm install --save-dev typescript @types/node
npm run typecheck
npm run build
npm test
git add day-08/design-patterns-testing/
git commit -m "feat: add day 08 design patterns, unit testing, and max subarray warmup"
git switch main
git merge --no-ff feat/day-08-design-patterns-testing -m "merge: integrate day 08 design patterns and testing branch"
git branch -d feat/day-08-design-patterns-testing
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`Node.js v26.14.0`):

```text
▶ Day 08 Design Patterns
  ✔ Factory creates isolated MemoryBlobStore and PrefixedBlobStore (1.4275ms)
  ✔ Strategy computes fixed and exponential retry schedules (1.5538ms)
  ✔ Adapter forwards TelemetrySink events to LegacyMetricWriter spy (0.8872ms)
  ▶ Observer (TypedEventBus)
    ✔ notifies active subscribers and stops after unsubscribe (0.4325ms)
  ✔ Observer (TypedEventBus) (0.5578ms)
  ✔ Builder validates required URL and produces frozen BuiltRequest (0.8742ms)
✔ Day 08 Design Patterns (6.6553ms)
▶ Day 08 Warm-Up: maxSubArray
  ✔ handles mixed, single-element, all-negative, and empty arrays (0.2561ms)
✔ Day 08 Warm-Up: maxSubArray (0.3819ms)
ℹ tests 6
ℹ suites 3
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 369.6688
ℹ start of coverage report
ℹ ------------------------------------------------------------------------
ℹ file                    | line % | branch % | funcs % | uncovered lines
ℹ ------------------------------------------------------------------------
ℹ dist                    |        |          |         |
ℹ  patterns.js            | 100.00 |    89.47 |  100.00 |
ℹ  warmup_max_subarray.js | 100.00 |   100.00 |  100.00 |
ℹ ------------------------------------------------------------------------
ℹ all files               | 100.00 |    90.91 |  100.00 |
ℹ ------------------------------------------------------------------------
ℹ end of coverage report
```

## Daily Coding Warm-Up

- **Problem name:** Maximum Subarray
- **Problem link:** https://leetcode.com/problems/maximum-subarray/
- **Difficulty:** Medium
- **My initial approach:** Evaluating every subarray `(i, j)` takes `O(n^2)` time; with Kadane's algorithm, at each index `i` we decide whether starting fresh at `nums[i]` gives a larger sum than extending the previous subarray (`currentSum + nums[i]`).
- **Solution explanation:** Guard against empty arrays (`RangeError`), initialize both `currentSum` and `bestSum` to `nums[0]`, and iterate from index `1` to `nums.length - 1`. At each step set `currentSum = Math.max(nums[i], currentSum + nums[i])` and `bestSum = Math.max(bestSum, currentSum)`. Implemented in [src/warmup_max_subarray.ts](./design-patterns-testing/src/warmup_max_subarray.ts).
- **Time complexity:** `O(n)` — single pass over `nums`.
- **Space complexity:** `O(1)` — constant extra memory (`currentSum`, `bestSum`).
- **Edge cases:** All-negative arrays (`[-3, -1, -2]` -> `-1`, handled cleanly by initializing to `nums[0]` instead of `0`), single-element arrays (`[1]` -> `1`), mixed positive/negative sequences, and empty array validation (`RangeError`).
- **AI assistance used, if any:** Used Antigravity to scaffold the TypeScript pattern implementations and `node:test` coverage suite; reviewed spy assertions, Kadane's negative-array initialization, and coverage results locally.

## Self-Check Questions

1. **What is the difference between a fake, a stub, and a spy in unit testing?**
   - A **fake** (`MemoryBlobStore`) provides a lightweight working implementation; a **stub** (`FixedDelayStrategy`) supplies fixed canned responses; a **spy** (`mock.fn`) records how many times a function was called and with what arguments so interactions can be asserted.

2. **Why does Kadane's algorithm initialize `currentSum` and `bestSum` to `nums[0]` instead of `0`?**
   - Initializing to `0` would wrongly return `0` for arrays containing only negative numbers (such as `[-3, -1, -2]`), whereas initializing to `nums[0]` ensures a non-empty subarray is always chosen (`-1`).

3. **When should you use the Adapter pattern vs. modifying an existing class directly?**
   - Use Adapter when integrating legacy, third-party, or shared code you cannot or should not modify, so new code depends on a clean domain interface (`TelemetrySink`) without coupling to the legacy API (`LegacyMetricWriter`).

## Key Learning Insights (3–5)

1. **`node --test --experimental-test-coverage` gives built-in coverage metrics without external runners:** Node.js `v26.14.0` reported `100.00%` line and function coverage and `90.91%` branch coverage directly on compiled `dist/` files.
2. **Returning an `unsubscribe()` closure simplifies Observer cleanup:** Callers don't need to keep a reference to the original listener function to detach from `TypedEventBus`.
3. **Validating invariants in `Builder.build()` keeps intermediate builder state flexible:** Callers can chain `.method()`, `.url()`, `.header()`, and `.body()` in any order while still guaranteeing a valid frozen `BuiltRequest`.
4. **`beforeEach` prevents shared mutable state from leaking across tests:** Re-instantiating `TypedEventBus` per test ensures listener registrations in one test never affect another.

## Challenges Faced and Resolutions

1. **Stale editor buffer on root `README.md` reappearing before Day 08:**
   - *Challenge:* `git status -sb` showed `M README.md` from an open IDE tab before starting Day 08.
   - *Resolution:* Restored `README.md` with `git restore README.md` prior to creating `feat/day-08-design-patterns-testing`.

## Topics to Revisit

- Practise HTTP fundamentals, REST API design, status codes, retries/timeouts, and typed API clients on Day 09.
- Cover remaining uncovered branches in `patterns.ts` (negative validation edge cases on strategy constructors and missing event listeners on `emit`).

## Completion Status

- [x] Day 08 completed (30 December 2026)
