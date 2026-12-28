# Day 05 – TypeScript Basics

## Date

- **Completion date:** 28 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Configure a strict TypeScript project (`tsconfig.json` with `strict`, `noUncheckedIndexedAccess`, and `verbatimModuleSyntax`).
- Practise primitive annotations, `readonly` arrays/tuples, `interface` vs. `type` aliases, literal unions, and discriminated unions.
- Apply type narrowing (`typeof`, nullish checks, discriminated property checks) and basic generics (`<T>`).
- Run static type-checking (`tsc --noEmit`) alongside native Node.js `v26.14.0` TypeScript execution (`node --test`).
- Solve and test the Day 05 daily coding warm-up problem (`Best Time to Buy and Sell Stock`).

## Concepts Learned

- **Static type-checking vs. Node.js type stripping:** Node.js `v26.14.0` supports `process.features.typescript === "strip"` to execute `.ts` files directly at runtime by stripping type syntax, but it does not perform type checking; running `tsc --noEmit` catches compile-time type mismatches.
- **`interface` & `type` with `readonly` / optional properties:** `PreparationTask` uses `readonly id: number` and optional `notes?: string`, while `TaskStatus` defines a strict string literal union (`"todo" | "in_progress" | "done"`).
- **Discriminated unions & generics:** `ApiResult<T>` pairs a literal `ok` discriminant with `{ data: T }` or `{ error: string }`, enabling safe narrowing in `formatApiResult` and `unwrapOrDefault`.
- **Tuples & `verbatimModuleSyntax`:** `readonly [number, number]` enforces exact fixed-length numeric pairs, and `import type { ... }` ensures type-only imports are erased cleanly for Node's type-stripping runtime.

## Practical Exercises

Implemented and verified in `day-05/ts-practice/`:

1. [package.json](./ts-practice/package.json) & [package-lock.json](./ts-practice/package-lock.json) — Native ESM package with `typescript` (`7.1.2`) and `@types/node` devDependencies.
2. [tsconfig.json](./ts-practice/tsconfig.json) — Strict compiler settings (`strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `allowImportingTsExtensions`, `noEmit`, `"types": ["node"]`).
3. [ts_basics.ts](./ts-practice/ts_basics.ts) — Implements `summarizeTaskStatuses`, `formatApiResult`, `unwrapOrDefault`, `formatCoordinate`, and `normalizeInput`.
4. [warmup_best_time_stock.ts](./ts-practice/warmup_best_time_stock.ts) — Implements `maxProfit` (`Best Time to Buy and Sell Stock`).
5. [test_day05.test.ts](./ts-practice/test_day05.test.ts) — 5 unit tests using `node:test` and `node:assert/strict`.

## Commands or Code Practised

```powershell
# Feature branch workflow, strict TypeScript typecheck, and Node.js .ts tests
git switch -c feat/day-05-typescript-basics
npm install --save-dev typescript @types/node
npx tsc --version
npm run typecheck
npm test
git add day-05/ts-practice/
git commit -m "feat: add day 05 typescript basics exercises, warmup, and tests"
git switch main
git merge --no-ff feat/day-05-typescript-basics -m "merge: integrate day 05 typescript basics branch"
git branch -d feat/day-05-typescript-basics
```

Verified `npm run typecheck` and `npm test` output (`TypeScript 7.1.2`, `Node.js v26.14.0`):

```text
> day-05-typescript-basics@1.0.0 typecheck
> tsc --noEmit


> day-05-typescript-basics@1.0.0 test
> node --test --test-reporter=spec test_day05.test.ts

✔ summarizeTaskStatuses counts typed PreparationTask entries (2.4716ms)
✔ formatApiResult and unwrapOrDefault narrow discriminated unions (0.3078ms)
✔ formatCoordinate formats readonly numeric tuples (0.1402ms)
✔ normalizeInput narrows union and nullish types (0.1476ms)
✔ maxProfit handles rising, falling, single-day, and empty price arrays (0.1695ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 249.3835
```

## Daily Coding Warm-Up

- **Problem name:** Best Time to Buy and Sell Stock
- **Problem link:** https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
- **Difficulty:** Easy
- **My initial approach:** A brute-force approach checks every buy/sell pair `(i, j)` with `i < j` in `O(n^2)` time. Since selling on day `i` only benefits from the lowest price seen strictly before day `i`, tracking the running `minPrice` computes the optimal profit in a single pass.
- **Solution explanation:** Return `0` immediately when `prices.length < 2`. Initialize `minPrice = Infinity` and `bestProfit = 0`. For each `price` in `prices`, update `minPrice` if `price < minPrice`; otherwise compute `price - minPrice` and update `bestProfit` if larger. Implemented in [warmup_best_time_stock.ts](./ts-practice/warmup_best_time_stock.ts).
- **Time complexity:** `O(n)` — single pass over `prices`.
- **Space complexity:** `O(1)` — only two numeric variables (`minPrice`, `bestProfit`) are stored.
- **Edge cases:** Empty array (`[]` -> `0`), single-element array (`[5]` -> `0`), strictly decreasing prices (`[7, 6, 4, 3, 1]` -> `0`), and resetting `minPrice` mid-array before a higher peak (`[2, 4, 1, 7]` -> `6`).
- **AI assistance used, if any:** Used Antigravity to scaffold the TypeScript files, `tsconfig.json`, and `node:test` suite, and to diagnose the TypeScript 7 `"types": ["node"]` compiler error locally.

## Self-Check Questions

1. **Why is `tsc --noEmit` still necessary even when Node.js `v26.14.0` can execute `.ts` files directly?**
   - Node.js runs `.ts` files in `strip` mode (`process.features.typescript === "strip"`), removing type annotations at runtime without checking whether types actually match. `tsc --noEmit` performs full static type checking to catch mismatches before runtime.

2. **Why does `verbatimModuleSyntax` require `import type` for interfaces and type aliases?**
   - `verbatimModuleSyntax` enforces explicit `import type` on type-only imports so runtimes and bundlers that strip types file-by-file never leave behind broken value imports to non-existent runtime symbols.

3. **How does a discriminated union like `ApiResult<T>` prevent invalid state access?**
   - Because `ok: true` is paired only with `data: T` and `ok: false` only with `error: string`, checking `if (result.ok)` narrows the union so TypeScript guarantees `result.data` exists in the `true` branch and `result.error` exists in the `false` branch.

## Key Learning Insights (3–5)

1. **Node.js `v26.14.0` strips types cleanly when imports use `import type` and `.ts` extensions:** Setting `"allowImportingTsExtensions": true` + `"noEmit": true` lets `tsc` and `node --test` agree on the exact same `.ts` files without a separate build step.
2. **TypeScript 7 requires explicit `"types": ["node"]` in `tsconfig.json`:** Even with `@types/node` installed, `tsc --noEmit` flagged `TS2591` for `node:test` and `node:assert/strict` until `"types": ["node"]` was configured.
3. **`noUncheckedIndexedAccess` encourages safer indexing:** Enabling `"noUncheckedIndexedAccess": true` forces explicit handling of potentially `undefined` array/record lookups.
4. **`.gitignore` automatically separates `node_modules/` from `package-lock.json`:** Installing `typescript` and `@types/node` kept `node_modules/` untracked while committing `package-lock.json` for reproducible installs.

## Challenges Faced and Resolutions

1. **Global `tsc` command not installed:**
   - *Challenge:* Running `tsc --version` initially returned `tsc not found`.
   - *Resolution:* Installed `typescript` and `@types/node` as local devDependencies inside `day-05/ts-practice` (`npm install --save-dev typescript @types/node`).
2. **TypeScript `TS2591` on `node:test` and `node:assert/strict`:**
   - *Challenge:* The first `npm run typecheck` run with TypeScript `7.1.2` failed with `error TS2591: Cannot find name 'node:assert/strict'` and `'node:test'`.
   - *Resolution:* Added `"types": ["node"]` to `day-05/ts-practice/tsconfig.json`, after which `npm run typecheck` passed with zero errors.

## Topics to Revisit

- Practise intermediate TypeScript features (`keyof`, `typeof`, mapped/utility types like `Pick`, `Omit`, `Partial`, `Record`, and `tsconfig` build/lint tooling) on Day 06.

## Completion Status

- [x] Day 05 completed (28 December 2026)
