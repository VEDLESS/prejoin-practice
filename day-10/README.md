# Day 10 – React Fundamentals & Tailwind CSS

**Status:** Completed (30 December 2026)  
**Coding Warm-Up:** [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) (Medium)

## Overview

Day 10 covered typed React functional components, props, `useState`, `useReducer`, keyed lists, Tailwind CSS v4 CLI compilation (`src/styles.css` -> `dist/styles.css`), JSX SSR verification (`renderToStaticMarkup`), and **Product of Array Except Self**.

## Contents

- [NOTES.md](./NOTES.md) — React/Tailwind notes, build & test output, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 10.
- [react-tailwind-practice/](./react-tailwind-practice/) — Compiled React + TypeScript + Tailwind CSS project:
  - [index.html](./react-tailwind-practice/index.html)
  - [package.json](./react-tailwind-practice/package.json) & [package-lock.json](./react-tailwind-practice/package-lock.json)
  - [tsconfig.json](./react-tailwind-practice/tsconfig.json)
  - [src/styles.css](./react-tailwind-practice/src/styles.css)
  - [src/taskState.ts](./react-tailwind-practice/src/taskState.ts)
  - [src/App.tsx](./react-tailwind-practice/src/App.tsx)
  - [src/warmup_product_except_self.ts](./react-tailwind-practice/src/warmup_product_except_self.ts)
  - [src/test_day10.test.ts](./react-tailwind-practice/src/test_day10.test.ts)

## Build & Run Tests

```powershell
Set-Location day-10/react-tailwind-practice
npm ci
npm run typecheck
npm run build
npm test
```
