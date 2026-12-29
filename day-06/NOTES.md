# Day 06 – Intermediate TypeScript & Project Tooling

## Date

- **Completion date:** 29 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Apply intermediate TypeScript features: generic constraints (`<T extends object, K extends keyof T>`), `typeof` with `as const`, utility types (`Pick`, `Omit`, `Partial`, `Readonly`), mapped types (`NullableFields<T>`), custom type guards, and assertion functions.
- Configure a structured TypeScript compilation pipeline (`src/` -> `dist/`) with `tsconfig.json` (`rootDir`, `outDir`, `declaration`, `sourceMap`, `strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`) and formatting config (`.prettierrc`).
- Run tests against the compiled JavaScript output in `dist/` while keeping `dist/` and `node_modules/` excluded by `.gitignore`.
- Solve and test the Day 06 daily coding warm-up problem (`Valid Anagram`).

## Concepts Learned

- **`keyof` & generic constraints:** Constraining `K extends keyof T` in `pluck` and `pickFields` ensures property names are checked at compile time and preserves exact return types (`Array<T[K]>` and `Pick<T, K>`).
- **`typeof` + `as const`:** Freezing literal configuration objects with `as const` and deriving `type ToolingConfig = typeof DEFAULT_TOOLING_CONFIG` keeps runtime defaults and static types in one single source of truth.
- **Utility & mapped types:** `Omit<UserAccount, "passwordHash">` models safe public DTOs (`PublicUserProfile`), `Partial<Pick<...>>` models update patches (`UserPatch`), and `{ [K in keyof T]: T[K] | null }` transforms all fields uniformly via a mapped type.
- **Type guards vs. assertion functions:** `value is Record<string, unknown>` narrows conditionally inside `if` branches, whereas `asserts value is string` narrows control flow for all subsequent lines or throws a `TypeError` early.
- **Build tooling (`src/` -> `dist/`):** Compiling with `tsc` emits `.js`, `.d.ts` type declarations, and `.js.map` source maps under `dist/`, verifying both runtime behavior and downstream type declarations.

## Practical Exercises

Implemented, compiled, and tested in `day-06/ts-tooling-practice/`:

1. [package.json](./ts-tooling-practice/package.json) & [package-lock.json](./ts-tooling-practice/package-lock.json) — Scripts for `typecheck` (`tsc --noEmit`), `build` (`tsc`), and `test` (`node --test --test-reporter=spec dist/test_day06.test.js`).
2. [tsconfig.json](./ts-tooling-practice/tsconfig.json) — Strict compilation from `src/**/*.ts` to `dist/` with declarations and source maps.
3. [.prettierrc](./ts-tooling-practice/.prettierrc) — Project formatting configuration.
4. [src/intermediate_ts.ts](./ts-tooling-practice/src/intermediate_ts.ts) — `toPublicProfile`, `applyUserPatch`, `pluck`, `pickFields`, `isPlainRecord`, `assertNonEmptyString`, `NullableFields<T>`, and `DEFAULT_TOOLING_CONFIG`.
5. [src/warmup_valid_anagram.ts](./ts-tooling-practice/src/warmup_valid_anagram.ts) — Implements `isAnagram` (`Valid Anagram`).
6. [src/test_day06.test.ts](./ts-tooling-practice/src/test_day06.test.ts) — 4 unit tests executed against compiled `dist/test_day06.test.js`.

## Commands or Code Practised

```powershell
# Feature branch workflow, TypeScript build to dist/, and compiled test execution
git switch -c feat/day-06-intermediate-ts-tooling
npm install --save-dev typescript @types/node
npm run typecheck
npm run build
npm test
git add day-06/ts-tooling-practice/
git commit -m "feat: add day 06 intermediate typescript, tooling, and valid anagram warmup"
git switch main
git merge --no-ff feat/day-06-intermediate-ts-tooling -m "merge: integrate day 06 intermediate ts and tooling branch"
git branch -d feat/day-06-intermediate-ts-tooling
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`Node.js v26.14.0`):

```text
> day-06-intermediate-ts-tooling@1.0.0 typecheck
> tsc --noEmit

> day-06-intermediate-ts-tooling@1.0.0 build
> tsc

> day-06-intermediate-ts-tooling@1.0.0 test
> node --test --test-reporter=spec dist/test_day06.test.js

✔ toPublicProfile and applyUserPatch omit sensitive fields and avoid mutation (3.8218ms)
✔ pluck and pickFields enforce keyof constraints (0.4065ms)
✔ type guards, assertion functions, and mapped NullableFields work (0.8763ms)
✔ isAnagram handles valid anagrams, mismatches, lengths, and empty strings (0.1748ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 168.7206
```

## Daily Coding Warm-Up

- **Problem name:** Valid Anagram
- **Problem link:** https://leetcode.com/problems/valid-anagram/
- **Difficulty:** Easy
- **My initial approach:** Sorting both strings (`O(n log n)`) checks equality easily, while counting character frequencies with a `Map<string, number>` checks anagrams in linear `O(n)` time without sorting.
- **Solution explanation:** Return `false` immediately when `s.length !== t.length`. Count every character of `s` into `charCounts` (`Map<string, number>`). Then iterate over `t`: if a character is missing or its remaining count is `0`, return `false`; otherwise decrement its count. Because both strings have equal length and no count drops below zero, reaching the end guarantees an anagram (`true`). Implemented in [src/warmup_valid_anagram.ts](./ts-tooling-practice/src/warmup_valid_anagram.ts).
- **Time complexity:** `O(n)` — two linear passes over strings of length `n`.
- **Space complexity:** `O(k)` — `Map` stores at most `k` distinct characters (`O(1)` for fixed lowercase ASCII alphabet).
- **Edge cases:** Unequal string lengths (`"ab"`, `"a"` -> `false`), repeated character frequency mismatches (`"aacc"`, `"ccac"` -> `false`), and empty strings (`""`, `""` -> `true`).
- **AI assistance used, if any:** Used Antigravity to scaffold the TypeScript tooling configuration, modules, and `node:test` test suite; verified `dist/` build artifacts and `isAnagram` test cases locally.

## Self-Check Questions

1. **What is the difference between `Omit<T, K>` and `Pick<T, K>` when shaping API DTOs?**
   - `Pick<T, K>` keeps only an explicit allowlist of keys `K` from `T`, while `Omit<T, K>` starts from all keys of `T` and removes `K`. For sensitive models, `Omit` removes known secret fields (like `passwordHash`), whereas `Pick` is safer when new fields might be added later and shouldn't be exposed automatically.

2. **Why should `NodeNext` TypeScript source files compiling to `dist/` use `.js` extensions in relative imports?**
   - TypeScript does not rewrite module specifier strings when emitting JavaScript; Node.js ESM resolves compiled files in `dist/` using `.js` extensions, so writing `./intermediate_ts.js` in `src/` makes both `tsc` resolution and runtime `node dist/...` resolution work seamlessly.

3. **How does an assertion function (`asserts value is string`) differ from a boolean type guard (`value is string`)?**
   - A boolean type guard returns `true`/`false` for branching, while an assertion function throws on invalid values and narrows the variable's type in the caller's scope for every statement after the call.

## Key Learning Insights (3–5)

1. **Compiled `dist/` tests verify real build output:** Running `node --test dist/test_day06.test.js` after `tsc` confirms that `tsconfig.json` (`rootDir`, `outDir`, `NodeNext` imports) emits working runtime ESM files, `.d.ts` declarations, and `.js.map` source maps.
2. **Non-null assertion (`records[0]!`) in strict `noUncheckedIndexedAccess` code:** With `noUncheckedIndexedAccess: true`, array indexing returns `T | undefined`, making tests explicitly handle or assert element existence.
3. **`.gitignore` keeps generated build artifacts out of Git:** Even after `npm run build` generated 9 files in `dist/`, `git status` ignored both `dist/` and `node_modules/` automatically.
4. **Combining `Partial<Pick<T, K>>` prevents patching `readonly` IDs:** Restricting `UserPatch` to `Partial<Pick<UserAccount, "name" | "email" | "role">>` blocks callers from accidentally passing `id` or `passwordHash` in update payloads.

## Challenges Faced and Resolutions

1. **Balancing `noUncheckedIndexedAccess` in test array indexing:**
   - *Challenge:* Under `"noUncheckedIndexedAccess": true`, `records[0]` has type `{ id: number; ... } | undefined`.
   - *Resolution:* Used explicit non-null assertion `records[0]!` in the unit test fixture where the array literal length is statically guaranteed.

## Topics to Revisit

- Practise Object-Oriented TypeScript (`class`, access modifiers, abstract classes, interfaces) and SOLID principles on Day 07.
- Add ESLint + Prettier CLI scripts in a standalone multi-package or fullstack project when formatting/linting automation is needed across packages.

## Completion Status

- [x] Day 06 completed (29 December 2026)
