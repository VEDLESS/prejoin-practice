# Day 05 – TypeScript Basics

**Status:** Completed (28 December 2026)  
**Coding Warm-Up:** [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) (Easy)

## Overview

Day 5 covered core TypeScript fundamentals under strict compiler settings (`tsc --noEmit` with TypeScript `7.1.2`) alongside native `.ts` execution on Node.js `v26.14.0`, and solving the **Best Time to Buy and Sell Stock** warm-up in `O(n)` time and `O(1)` space.

## Contents

- [NOTES.md](./NOTES.md) — Concepts learned, compiler diagnostics, test outputs, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 5.
- [ts-practice/](./ts-practice/) — Strict TypeScript modules and tests:
  - [package.json](./ts-practice/package.json) & [package-lock.json](./ts-practice/package-lock.json)
  - [tsconfig.json](./ts-practice/tsconfig.json)
  - [ts_basics.ts](./ts-practice/ts_basics.ts)
  - [warmup_best_time_stock.ts](./ts-practice/warmup_best_time_stock.ts)
  - [test_day05.test.ts](./ts-practice/test_day05.test.ts)

## Run Typecheck & Tests

```powershell
Set-Location day-05/ts-practice
npm ci
npm run typecheck
npm test
```
