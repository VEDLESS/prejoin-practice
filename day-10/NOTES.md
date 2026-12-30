# Day 10 – React Fundamentals & Tailwind CSS

## Date

- **Completion date:** 30 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Build typed React functional components (`StatusBadge`, `TaskCard`, `PrepDashboard`) using JSX (`"jsx": "react-jsx"`), props, conditional rendering, keyed lists, controlled inputs (`useState`), and reducer state (`useReducer`).
- Style responsive UI components using Tailwind CSS v4 (`@tailwindcss/cli`, `@import "tailwindcss";`) and compile production CSS to `dist/styles.css`.
- Verify both reducer state logic and server-rendered JSX output (`renderToStaticMarkup`) alongside generated Tailwind utility classes.
- Solve and test the Day 10 daily coding warm-up problem (`Product of Array Except Self`).

## Concepts Learned

- **Component composition & typed props:** Breaking `PrepDashboard` into small focused components (`StatusBadge`, `TaskCard`) keeps JSX readable and props strongly typed via TypeScript interfaces.
- **Controlled inputs & `useReducer`:** Keeping form draft text in `useState` while managing structured task state transitions (`add`, `toggle`, `setFilter`) inside a pure `taskReducer` makes state transitions predictable and directly unit-testable.
- **List rendering & keys:** Rendering `visibleTasks.map((task) => <TaskCard key={task.id} ... />)` gives React stable item identity across filter changes and toggles.
- **Tailwind CSS v4 compilation:** Importing `"tailwindcss"` in `src/styles.css` and running `tailwindcss -i src/styles.css -o dist/styles.css` scans `src/**/*.tsx` and emits only the used utility rules (`rounded-xl`, `bg-indigo-500`, `border-slate-800`, etc.).

## Practical Exercises

Implemented, built, and tested in `day-10/react-tailwind-practice/`:

1. [package.json](./react-tailwind-practice/package.json) & [package-lock.json](./react-tailwind-practice/package-lock.json) — `react`, `react-dom`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `tailwindcss`, and `@tailwindcss/cli`.
2. [tsconfig.json](./react-tailwind-practice/tsconfig.json) & [index.html](./react-tailwind-practice/index.html) — `"jsx": "react-jsx"` compilation to `dist/` plus HTML entry referencing `./dist/styles.css`.
3. [src/styles.css](./react-tailwind-practice/src/styles.css) — Tailwind CSS v4 entry (`@import "tailwindcss";`).
4. [src/taskState.ts](./react-tailwind-practice/src/taskState.ts) — Pure `taskReducer`, `selectVisibleTasks`, and `computeCompletionStats`.
5. [src/App.tsx](./react-tailwind-practice/src/App.tsx) — `StatusBadge`, `TaskCard`, and `PrepDashboard` React components styled with Tailwind CSS.
6. [src/warmup_product_except_self.ts](./react-tailwind-practice/src/warmup_product_except_self.ts) — Implements `productExceptSelf` (`Product of Array Except Self`).
7. [src/test_day10.test.ts](./react-tailwind-practice/src/test_day10.test.ts) — 4 tests covering `taskReducer`, `renderToStaticMarkup` output, compiled `dist/styles.css` rules, and `productExceptSelf`.

## Commands or Code Practised

```powershell
git switch -c feat/day-10-react-tailwind
npm install react react-dom
npm install --save-dev typescript @types/react @types/react-dom @types/node tailwindcss @tailwindcss/cli
npm run typecheck
npm run build
npm test
git add day-10/react-tailwind-practice/
git commit -m "feat: add day 10 react dashboard, tailwind css, and product except self warmup"
git switch main
git merge --no-ff feat/day-10-react-tailwind -m "merge: integrate day 10 react and tailwind branch"
git branch -d feat/day-10-react-tailwind
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`tailwindcss v4.3.5`, `Node.js v26.14.0`):

```text
> day-10-react-tailwind@1.0.0 typecheck
> tsc --noEmit

> day-10-react-tailwind@1.0.0 build
> npm run build:ts && npm run build:css

≈ tailwindcss v4.3.5
Done in 88ms

> day-10-react-tailwind@1.0.0 test
> node --test --test-reporter=spec dist/test_day10.test.js

▶ Day 10 React State & Components
  ✔ taskReducer adds, toggles, filters, and ignores blank titles (1.4856ms)
  ✔ PrepDashboard renders JSX with Tailwind classes and empty state (10.1215ms)
  ✔ Tailwind CLI generates compiled CSS classes in dist/styles.css (2.6083ms)
✔ Day 10 React State & Components (15.706ms)
▶ Day 10 Warm-Up: productExceptSelf
  ✔ computes prefix/suffix products including zeros and negative values (0.298ms)
✔ Day 10 Warm-Up: productExceptSelf (0.4778ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 161.6505
```

## Daily Coding Warm-Up

- **Problem name:** Product of Array Except Self
- **Problem link:** https://leetcode.com/problems/product-of-array-except-self/
- **Difficulty:** Medium
- **My initial approach:** Computing the total product and dividing by `nums[i]` breaks when zeros appear and violates the no-division constraint; instead, store each element's left prefix product in the output array on a forward pass, then multiply by a running right suffix product on a backward pass.
- **Solution explanation:** Initialize `result` of length `n` filled with `1`. Walk `0 -> n - 1` assigning `result[i] = prefix` and updating `prefix *= nums[i]`. Walk `n - 1 -> 0` multiplying `result[i] * suffix`, normalizing `-0` to `0` (`product === 0 ? 0 : product`), and updating `suffix *= nums[i]`. Implemented in [src/warmup_product_except_self.ts](./react-tailwind-practice/src/warmup_product_except_self.ts).
- **Time complexity:** `O(n)` — two linear passes over `nums`.
- **Space complexity:** `O(1)` extra space (excluding the returned `result` array).
- **Edge cases:** Single zero (`[-1, 1, 0, -3, 3]` -> `[0, 0, 9, 0, 0]`), multiple zeros (`[0, 0, 3]` -> `[0, 0, 0]`), single-element array (`[5]` -> `[1]`), and normalizing JavaScript `-0` values to `0` so `assert.deepEqual` compares cleanly.
- **AI assistance used, if any:** Used Antigravity to scaffold the React + Tailwind CSS project, reducer/SSR tests, and `productExceptSelf`; verified Tailwind CSS output, `-0` normalization, and React markup tests locally.

## Self-Check Questions

1. **Why is extracting a pure `taskReducer` useful for React state management and testing?**
   - Keeping state transitions inside a pure `(state, action) => nextState` function separates business rules from DOM rendering, making complex transitions easy to test deterministically without needing a full browser DOM.

2. **Why should lists in React use stable IDs (`key={task.id}`) instead of array indices?**
   - Array indices shift when items are filtered or reordered, which can cause React to reuse component state across the wrong items; stable IDs preserve accurate reconciliation.

3. **How does Tailwind CSS v4 keep compiled CSS bundles small?**
   - Tailwind scans source templates (`src/**/*.tsx`) and generates utility CSS rules only for class names actually referenced in the project.

## Key Learning Insights (3–5)

1. **`react-dom/server` (`renderToStaticMarkup`) tests real JSX output cleanly in Node.js:** Rendering `PrepDashboard` in `node:test` verified conditional empty states, filter behavior, HTML escaping, and Tailwind class names without extra test DOM dependencies.
2. **JavaScript `0 * -3` produces `-0`, which fails `Object.is` / strict `deepEqual` against `0`:** Normalizing `product === 0 ? 0 : product` in `productExceptSelf` guarantees clean `+0` output on arrays containing negative numbers and zeros.
3. **Tailwind CSS v4 needs only `@import "tailwindcss";` and `@tailwindcss/cli`:** Compiling `src/styles.css` to `dist/styles.css` completed in `88ms` without a separate legacy `tailwind.config.js`.
4. **Separating `build:ts` and `build:css` keeps `npm run build` modular:** TypeScript checks and emits `dist/*.js` while Tailwind CLI compiles `dist/styles.css`, both ignored by `.gitignore`.

## Challenges Faced and Resolutions

1. **JavaScript `-0` edge case in `productExceptSelf`:**
   - *Challenge:* Multiplying `0` by negative prefix/suffix values in JavaScript yields `-0`, which `assert.deepEqual` distinguishes from `+0`.
   - *Resolution:* Added `const product = result[i]! * suffix; result[i] = product === 0 ? 0 : product;` so zero results are always canonical `+0`.

## Topics to Revisit

- Practise Dockerfiles, multi-stage builds, `.dockerignore`, and containerization on Day 11.
- Explore bundling `PrepDashboard` with Vite for live browser hot-reload alongside `react-dom/client` hydration.

## Completion Status

- [x] Day 10 completed (30 December 2026)
