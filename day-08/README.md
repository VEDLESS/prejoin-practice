# Day 08 – Design Patterns & Unit Testing

**Status:** Completed (30 December 2026)  
**Coding Warm-Up:** [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) (Medium)

## Overview

Day 8 covered five core TypeScript design patterns (`Factory`, `Strategy`, `Adapter`, `Observer`, `Builder`), unit testing practices (`describe`/`it`/`beforeEach`, fakes, stubs, `mock.fn` spies, and `--experimental-test-coverage`), and Kadane's algorithm for **Maximum Subarray**.

## Contents

- [NOTES.md](./NOTES.md) — Pattern summaries, unit testing notes, coverage output, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 8.
- [design-patterns-testing/](./design-patterns-testing/) — Compiled TypeScript project:
  - [package.json](./design-patterns-testing/package.json) & [package-lock.json](./design-patterns-testing/package-lock.json)
  - [tsconfig.json](./design-patterns-testing/tsconfig.json)
  - [src/patterns.ts](./design-patterns-testing/src/patterns.ts)
  - [src/warmup_max_subarray.ts](./design-patterns-testing/src/warmup_max_subarray.ts)
  - [src/test_day08.test.ts](./design-patterns-testing/src/test_day08.test.ts)

## Build & Run Tests

```powershell
Set-Location day-08/design-patterns-testing
npm ci
npm run typecheck
npm run build
npm test
```
