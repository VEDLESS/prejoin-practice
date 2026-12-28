# Day 04 – Async JavaScript & Node.js Fundamentals

## Date

- **Completion date:** 28 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Understand JavaScript's single-threaded event loop, call stack, microtask queue (Promises), and macrotask queue (`setTimeout`).
- Write reliable `async`/`await` code using `Promise.all`, `Promise.allSettled`, `Promise.race`, timeout cleanup, and bounded retries with backoff.
- Practise core Node.js modules (`node:fs/promises`, `node:path`, `node:os`, `node:events`, `node:timers/promises`).
- Solve and test the Day 04 daily coding warm-up problem (`Valid Parentheses`).

## Concepts Learned

- **Event loop ordering:** Synchronous code runs to completion on the call stack first; queued Promise microtasks drain completely before the next macrotask (`setTimeout(..., 0)`) executes.
- **`Promise.all` vs. `Promise.allSettled` vs. `Promise.race`:** `Promise.all` fails fast on the first rejection (useful for concurrent dependent reads like `summarizeTextDirectory`), `Promise.allSettled` collects every fulfilled/rejected outcome independently, and `Promise.race` resolves/rejects with the earliest settled promise (requiring `clearTimeout` in a `finally` block to avoid leaking timers).
- **Async error handling & retries:** `try`/`catch` around `await` handles both thrown synchronous errors and rejected promises cleanly inside retry loops.
- **Node.js built-in modules:** `node:fs/promises` provides Promise-based file operations (`mkdir`, `readdir`, `readFile`, `writeFile`, `mkdtemp`, `rm`), `node:path` builds OS-safe paths, and `EventEmitter` (`node:events`) supports event-driven lifecycle hooks (`task:started`, `task:completed`, `task:failed`).

## Practical Exercises

Implemented and tested in `day-04/async-node-practice/`:

1. [package.json](./async-node-practice/package.json) — Native ESM configuration (`"type": "module"`) and `node --test` script.
2. [async_patterns.js](./async-node-practice/async_patterns.js) — Implements `traceEventLoopOrder`, `retryWithBackoff`, `withTimeout`, and `runAllSettledSummary`.
3. [node_fundamentals.js](./async-node-practice/node_fundamentals.js) — Implements `writeJsonConfig`, `readJsonConfig`, `summarizeTextDirectory` (concurrent reads via `Promise.all`), and `TaskRunner` extending `EventEmitter`.
4. [warmup_valid_parentheses.js](./async-node-practice/warmup_valid_parentheses.js) — Implements `isValidParentheses` using a stack and `Map`.
5. [test_day04.test.js](./async-node-practice/test_day04.test.js) — 7 unit tests using `node:test` and `node:assert/strict`.

## Commands or Code Practised

```powershell
# Feature branch workflow + running Day 4 async & Node.js tests
git switch -c feat/day-04-async-js-and-node
node --test --test-reporter=spec
git add day-04/async-node-practice/
git commit -m "feat: add day 04 async js, node fundamentals, and valid parentheses warmup"
git switch main
git merge --no-ff feat/day-04-async-js-and-node -m "merge: integrate day 04 async js and node branch"
git branch -d feat/day-04-async-js-and-node
```

Verified `node --test --test-reporter=spec` output (`Node.js v26.14.0`):

```text
✔ traceEventLoopOrder runs sync, then microtasks, then macrotasks (25.4319ms)
✔ retryWithBackoff retries transient failures and stops after maxRetries (49.9997ms)
✔ withTimeout resolves fast promises and rejects slow ones (16.183ms)
✔ runAllSettledSummary separates fulfilled and rejected tasks (1.6318ms)
✔ fs/promises config helpers and concurrent directory summary work (93.0491ms)
✔ TaskRunner emits lifecycle events on completion and failure (0.8866ms)
✔ isValidParentheses validates balanced, nested, and invalid inputs (0.2563ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 833.3635
```

## Daily Coding Warm-Up

- **Problem name:** Valid Parentheses
- **Problem link:** https://leetcode.com/problems/valid-parentheses/
- **Difficulty:** Easy
- **My initial approach:** Walk the string character by character while pushing opening brackets onto an array stack; whenever a closing bracket appears, pop the top of the stack and verify it matches the expected opening bracket.
- **Solution explanation:** Store closing-to-opening bracket pairs in `MATCHING_OPENER` (`Map`) and valid openers in `OPENERS` (`Set`). Return `false` immediately if `input.length` is odd. Iterate through each character: push openers, pop and compare against `MATCHING_OPENER.get(ch)` on closers, and reject unexpected characters. After the loop, return `stack.length === 0`. Implemented in [warmup_valid_parentheses.js](./async-node-practice/warmup_valid_parentheses.js).
- **Time complexity:** `O(n)` — single pass over the string with `O(1)` stack push/pop and `Map`/`Set` lookups.
- **Space complexity:** `O(n)` — in the worst case (all opening brackets), the stack holds `n` characters.
- **Edge cases:** Empty string (`""` -> `true`), odd-length strings (`"("` -> `false`), mismatched pairs (`"(]"` / `"([)]"` -> `false`), unclosed openers (`"(("` -> `false`), and non-string inputs throwing `TypeError`.
- **AI assistance used, if any:** Used Antigravity to scaffold the async Node.js modules, `node:test` test cases, and warm-up boilerplate; reviewed stack edge cases and event-loop ordering tests locally.

## Self-Check Questions

1. **Why do Promise `.then()` callbacks run before `setTimeout(..., 0)` callbacks?**
   - Promise callbacks are queued in the microtask queue, which the JavaScript runtime drains completely after the current call stack finishes and before moving to the next macrotask (`setTimeout`).

2. **When should you use `Promise.allSettled` instead of `Promise.all`?**
   - Use `Promise.all` when every task must succeed together and you want fast failure on the first rejection; use `Promise.allSettled` when independent tasks should all run to completion and you want a report of both successes and failures.

3. **Why does `withTimeout` clear its timer inside a `finally` block?**
   - If the main promise resolves or rejects before the timeout expires, leaving the `setTimeout` active keeps an open timer handle in Node.js until the timeout elapses; `clearTimeout(timerId)` in `finally` prevents resource leaks and delayed process exits.

## Key Learning Insights (3–5)

1. **Microtasks always preempt macrotasks:** `traceEventLoopOrder` confirmed `sync-1 -> sync-2 -> microtask-1 -> microtask-2 -> macrotask-1`, showing nested microtasks even run before pending `setTimeout(..., 0)` callbacks.
2. **Always clean up race timers:** Wrapping `Promise.race` with `try { ... } finally { clearTimeout(timerId); }` avoids dangling Node.js event-loop handles after fast completions.
3. **Temp directories keep filesystem tests isolated:** Creating per-test folders with `fs.mkdtemp(path.join(os.tmpdir(), ...))` and removing them in `finally` tests real `fs/promises` I/O without touching the repository working tree.
4. **Even-length precheck simplifies stack parsing:** Checking `input.length % 2 !== 0` up front catches impossible bracket strings in `O(1)` time before allocating the stack.

## Challenges Faced and Resolutions

1. **Ensuring `withTimeout` never leaves dangling timers in `node --test`:**
   - *Challenge:* A naive `Promise.race([promise, new Promise((_, reject) => setTimeout(...))])` keeps the timeout timer alive after `promise` resolves quickly.
   - *Resolution:* Saved `timerId` and called `clearTimeout(timerId)` inside a `finally` block so every `withTimeout` call cleans up deterministically.
2. **Isolating concurrent file I/O tests cleanly on Windows:**
   - *Challenge:* Writing test files inside the repository risks dirtying `git status` if a test fails mid-run.
   - *Resolution:* Used `os.tmpdir()` with `mkdtemp` and `try ... finally { await rm(tempRoot, { recursive: true, force: true }); }`.

## Topics to Revisit

- Explore Node.js streams (`Readable`, `Writable`, `pipeline` from `node:stream/promises`) for processing large files without loading full contents into memory.
- Transition async Node.js modules to TypeScript starting on Day 05.

## Completion Status

- [x] Day 04 completed (28 December 2026)
