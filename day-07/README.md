# Day 07 – OOP in TypeScript & SOLID Principles

**Status:** Completed (29 December 2026)  
**Coding Warm-Up:** [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) (Easy)

## Overview

Day 7 covered Object-Oriented Programming in TypeScript (`class`, `abstract class`, `implements`, `extends`, `private`, `readonly`, constructor validation), concrete examples of all five SOLID principles (`SRP`, `OCP`, `LSP`, `ISP`, `DIP`), and the **Contains Duplicate** coding warm-up.

## Contents

- [NOTES.md](./NOTES.md) — OOP and SOLID concepts, compiled test output, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 7.
- [oop-solid-practice/](./oop-solid-practice/) — Compiled TypeScript OOP/SOLID project:
  - [package.json](./oop-solid-practice/package.json) & [package-lock.json](./oop-solid-practice/package-lock.json)
  - [tsconfig.json](./oop-solid-practice/tsconfig.json)
  - [src/solid_patterns.ts](./oop-solid-practice/src/solid_patterns.ts)
  - [src/warmup_contains_duplicate.ts](./oop-solid-practice/src/warmup_contains_duplicate.ts)
  - [src/test_day07.test.ts](./oop-solid-practice/src/test_day07.test.ts)

## Build & Run Tests

```powershell
Set-Location day-07/oop-solid-practice
npm ci
npm run typecheck
npm run build
npm test
```
