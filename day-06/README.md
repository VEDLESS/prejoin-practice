# Day 06 – Intermediate TypeScript & Project Tooling

**Status:** Completed (29 December 2026)  
**Coding Warm-Up:** [Valid Anagram](https://leetcode.com/problems/valid-anagram/) (Easy)

## Overview

Day 6 covered intermediate TypeScript patterns (`keyof`, `typeof` + `as const`, `Pick`, `Omit`, `Partial`, `Readonly`, mapped types, type guards, and assertion functions), TypeScript compilation tooling (`src/` -> `dist/` with `.d.ts` declarations and source maps), and the **Valid Anagram** coding warm-up.

## Contents

- [NOTES.md](./NOTES.md) — Concepts learned, `dist/` build verification, test output, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 6.
- [ts-tooling-practice/](./ts-tooling-practice/) — Compiled TypeScript project:
  - [package.json](./ts-tooling-practice/package.json) & [package-lock.json](./ts-tooling-practice/package-lock.json)
  - [tsconfig.json](./ts-tooling-practice/tsconfig.json) & [.prettierrc](./ts-tooling-practice/.prettierrc)
  - [src/intermediate_ts.ts](./ts-tooling-practice/src/intermediate_ts.ts)
  - [src/warmup_valid_anagram.ts](./ts-tooling-practice/src/warmup_valid_anagram.ts)
  - [src/test_day06.test.ts](./ts-tooling-practice/src/test_day06.test.ts)

## Build & Run Tests

```powershell
Set-Location day-06/ts-tooling-practice
npm ci
npm run typecheck
npm run build
npm test
```
