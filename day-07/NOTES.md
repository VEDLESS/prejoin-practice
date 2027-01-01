# Day 07 – OOP in TypeScript & SOLID Principles

## Date

- **Completion date:** 29 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Practise Object-Oriented Programming in TypeScript (`class`, `abstract class`, `implements`, `extends`, `private`, `readonly`, constructor validation).
- Implement all five SOLID design principles cleanly with concrete TypeScript examples and unit tests.
- Solve and test the Day 07 daily coding warm-up problem (`Contains Duplicate`).

## Concepts Learned

- **Single Responsibility Principle (SRP):** Separating `OrderCalculator` (pricing logic), `OrderFormatter` (text rendering), and `InMemoryOrderStore` (persistence) ensures each class changes for only one reason.
- **Open/Closed Principle (OCP):** `OrderCalculator.calculateTotal` accepts a `DiscountStrategy` interface so new discount rules (`PercentageDiscount`, `ThresholdFlatDiscount`) extend behavior without modifying `OrderCalculator`.
- **Liskov Substitution Principle (LSP):** Modeling `Rectangle` and `Square` as immutable subclasses of `abstract class Shape` guarantees every `Shape` substitutes into `totalArea(shapes)` without mutable setter contradictions.
- **Interface Segregation Principle (ISP):** Splitting `ReadableStore<T>` and `WritableStore<T>` allows read-only consumers to depend only on `getById`/`listAll` without seeing `save`.
- **Dependency Inversion Principle (DIP):** `OrderNotifier` depends on the `MessageChannel` abstraction injected via its constructor rather than hardcoding an email/SMS client, making unit testing with `mockChannel` trivial.

## Practical Exercises

Implemented, compiled, and tested in `day-07/oop-solid-practice/`:

1. [package.json](./oop-solid-practice/package.json) & [package-lock.json](./oop-solid-practice/package-lock.json) — Scripts for `typecheck` (`tsc --noEmit`), `build` (`tsc`), and `test` (`node --test --test-reporter=spec dist/test_day07.test.js`).
2. [tsconfig.json](./oop-solid-practice/tsconfig.json) — Strict TypeScript build (`src/` -> `dist/` with `.d.ts` declarations and `.js.map` source maps).
3. [src/solid_patterns.ts](./oop-solid-practice/src/solid_patterns.ts) — OOP and SOLID classes/interfaces (`PercentageDiscount`, `ThresholdFlatDiscount`, `OrderCalculator`, `OrderFormatter`, `InMemoryOrderStore`, `Shape`, `Rectangle`, `Square`, `OrderNotifier`).
4. [src/warmup_contains_duplicate.ts](./oop-solid-practice/src/warmup_contains_duplicate.ts) — Implements `containsDuplicate` (`Contains Duplicate`).
5. [src/test_day07.test.ts](./oop-solid-practice/src/test_day07.test.ts) — 4 unit tests verifying SRP/OCP, LSP, ISP/DIP, and `containsDuplicate`.

## Commands or Code Practised

```powershell
git switch -c feat/day-07-oop-solid
npm install --save-dev typescript @types/node
npm run typecheck
npm run build
npm test
git add day-07/oop-solid-practice/
git commit -m "feat: add day 07 oop solid patterns and contains duplicate warmup"
git switch main
git merge --no-ff feat/day-07-oop-solid -m "merge: integrate day 07 oop and solid branch"
git branch -d feat/day-07-oop-solid
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`Node.js v26.14.0`):

```text
> day-07-oop-solid-typescript@1.0.0 typecheck
> tsc --noEmit

> day-07-oop-solid-typescript@1.0.0 build
> tsc

> day-07-oop-solid-typescript@1.0.0 test
> node --test --test-reporter=spec dist/test_day07.test.js

✔ SRP & OCP: OrderCalculator applies interchangeable DiscountStrategy implementations (1.0687ms)
✔ LSP: Rectangle and Square substitute cleanly as Shape (0.1802ms)
✔ ISP & DIP: segregated store interfaces and injected MessageChannel (0.5994ms)
✔ containsDuplicate detects duplicates, distinct arrays, negatives, and empty arrays (0.1316ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 89.0928
```

## Daily Coding Warm-Up

- **Problem name:** Contains Duplicate
- **Problem link:** https://leetcode.com/problems/contains-duplicate/
- **Difficulty:** Easy
- **My initial approach:** Sorting first takes `O(n log n)` time; using a `Set<number>` tracks seen values in `O(1)` average lookup time and exits immediately on the first duplicate.
- **Solution explanation:** Initialize an empty `Set<number>`. Loop through `nums`: if `seen.has(num)` is `true`, return `true` right away; otherwise call `seen.add(num)`. If the loop completes without finding a repeat, return `false`. Implemented in [src/warmup_contains_duplicate.ts](./oop-solid-practice/src/warmup_contains_duplicate.ts).
- **Time complexity:** `O(n)` — single pass over `nums` with `O(1)` average `Set` lookup/insertion.
- **Space complexity:** `O(n)` — worst case when all `n` elements are distinct.
- **Edge cases:** Empty array (`[]` -> `false`), all distinct elements (`[1, 2, 3, 4]` -> `false`), negative numbers (`[-5, 0, 5, -5]` -> `true`), and early exit on adjacent/near duplicates.
- **AI assistance used, if any:** Used Antigravity to scaffold the OOP/SOLID TypeScript modules and `node:test` test suite; verified `tsc` compilation and SOLID behavior locally.

## Self-Check Questions

1. **Why can a mutable `Square extends Rectangle` design violate the Liskov Substitution Principle?**
   - If a caller holds a `Rectangle` reference and expects `rect.setWidth(4)` and `rect.setHeight(5)` to yield an area of `20`, a mutable `Square` subclass that synchronizes width and height breaks that postcondition (`area() === 25`). Modeling both as immutable subclasses of `Shape` avoids breaking behavioral expectations.

2. **How do Interface Segregation (ISP) and Dependency Inversion (DIP) work together in `InMemoryOrderStore` and `OrderNotifier`?**
   - ISP keeps consumer-facing contracts minimal (`ReadableStore<T>` only exposes read methods), while DIP ensures high-level business services (`OrderNotifier`) depend on abstract interfaces (`MessageChannel`) rather than concrete implementations.

3. **When is it better to validate invariants inside a class constructor?**
   - Validating inside constructors (`PercentageDiscount`, `Rectangle`, `Square`) prevents invalid objects from ever existing in memory, so downstream methods like `apply()` and `area()` can rely on valid state.

## Key Learning Insights (3–5)

1. **Immutability makes LSP straightforward:** Making `Rectangle` and `Square` immutable `Shape` subclasses avoids setter coupling bugs completely.
2. **Constructor injection turns DIP into testability:** Injecting `MessageChannel` into `OrderNotifier` allowed testing notifications in-memory without mocks or network calls.
3. **Splitting `ReadableStore<T>` and `WritableStore<T>` protects callers:** Passing `store` typed as `ReadableStore<string>` prevents read-only consumers from calling `save()` at compile time.
4. **Early-exit `Set` check minimizes work on duplicate-heavy inputs:** `containsDuplicate` stops on the first repeated number instead of scanning the entire array like `new Set(nums).size !== nums.length`.

## Challenges Faced and Resolutions

1. **Stale editor buffer on root `README.md` before starting Day 07:**
   - *Challenge:* `git status -sb` showed `M README.md` from an older open IDE buffer that re-inserted old Day 01–04 lines and reformatted tables.
   - *Resolution:* Ran `git restore README.md` before creating `feat/day-07-oop-solid` so the repository stayed clean and conflict-free.

## Topics to Revisit

- Practise classic GoF design patterns (Strategy, Factory, Adapter, Observer) and unit-testing patterns (fakes, stubs, spies) on Day 08.

## Completion Status

- [x] Day 07 completed (29 December 2026)

## Refactoring review

The document example separates format selection (factory), extraction (one class per format) and persistence (adapter). This avoids repeating storage calls inside format branches. Early validation keeps invalid files out of storage. A new extractor can be tested without changing DocumentService. A singleton shares one instance across callers, which is risky for mutable state in tests.
