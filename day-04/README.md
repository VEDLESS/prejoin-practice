# Day 04 – Async JavaScript & Node.js Fundamentals

**Status:** Completed (28 December 2026)  
**Coding Warm-Up:** [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) (Easy)

## Overview

Day 4 covered asynchronous JavaScript execution order (sync stack vs. microtasks vs. macrotasks), `Promise.all`, `Promise.allSettled`, `Promise.race` with timer cleanup, bounded retries, Node.js core modules (`node:fs/promises`, `node:path`, `node:events`), and solving the **Valid Parentheses** warm-up.

## Contents

- [NOTES.md](./NOTES.md) — Concepts learned, Valid Parentheses warm-up breakdown, test outputs, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 4.
- [async-node-practice/](./async-node-practice/) — Async JS & Node.js modules and `node:test` suite:
  - [package.json](./async-node-practice/package.json)
  - [async_patterns.js](./async-node-practice/async_patterns.js)
  - [node_fundamentals.js](./async-node-practice/node_fundamentals.js)
  - [warmup_valid_parentheses.js](./async-node-practice/warmup_valid_parentheses.js)
  - [test_day04.test.js](./async-node-practice/test_day04.test.js)

## Run Tests

```powershell
node --test --test-reporter=spec day-04/async-node-practice/test_day04.test.js
```
