# Day 09 – HTTP, REST APIs & API Clients

**Status:** Completed (30 December 2026)  
**Coding Warm-Up:** [Merge Intervals](https://leetcode.com/problems/merge-intervals/) (Medium)

## Overview

Day 9 covered HTTP/REST semantics (`GET`, `POST`, `PATCH`, `DELETE`, status codes, query params, JSON errors), building a `node:http` REST API and a typed `fetch` client (`ApiError`, `AbortController` timeouts, `5xx` retries), and solving **Merge Intervals**.

## Contents

- [NOTES.md](./NOTES.md) — HTTP/REST notes, live server integration output, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 9.
- [rest-api-practice/](./rest-api-practice/) — Compiled TypeScript REST server & client project:
  - [package.json](./rest-api-practice/package.json) & [package-lock.json](./rest-api-practice/package-lock.json)
  - [tsconfig.json](./rest-api-practice/tsconfig.json)
  - [src/rest_server.ts](./rest-api-practice/src/rest_server.ts)
  - [src/api_client.ts](./rest-api-practice/src/api_client.ts)
  - [src/warmup_merge_intervals.ts](./rest-api-practice/src/warmup_merge_intervals.ts)
  - [src/test_day09.test.ts](./rest-api-practice/src/test_day09.test.ts)

## Build & Run Tests

```powershell
Set-Location day-09/rest-api-practice
npm ci
npm run typecheck
npm run build
npm test
```
