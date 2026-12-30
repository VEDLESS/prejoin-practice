# Day 09 – HTTP, REST APIs & API Clients

## Date

- **Completion date:** 30 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Understand HTTP methods (`GET`, `POST`, `PATCH`, `DELETE`), status codes (`200`, `201`, `204`, `400`, `404`, `429`, `503`), query parameters, and JSON headers (`Content-Type`, `Accept`, `Location`).
- Build a clean REST API server with `node:http` and a typed `fetch`-based `TaskApiClient` supporting custom `ApiError`, request timeouts via `AbortController`, and selective retries on transient `5xx`/`429` failures.
- Solve and test the Day 09 daily coding warm-up problem (`Merge Intervals`).

## Concepts Learned

- **REST semantics & status codes:** `POST` creates a resource and returns `201 Created` with a `Location` header; `GET` returns `200 OK` or `404 Not Found`; `PATCH` applies partial updates; `DELETE` returns `204 No Content` with an empty body.
- **Selective retries (`5xx` / `429` vs. `4xx`):** Transient server/rate-limit errors (`503`, `429`) should be retried with backoff, whereas client errors (`400 Bad Request`, `404 Not Found`) fail immediately because retrying identical invalid input wastes load.
- **Timeout cancellation with `AbortController`:** Passing `controller.signal` to `fetch` and clearing the timeout inside `finally` cancels stalled HTTP requests cleanly without leaking timers.
- **Consistent JSON error contracts:** Returning structured `{ error: "..." }` payloads on validation and missing-route errors lets `TaskApiClient` extract meaningful error messages into `ApiError`.

## Practical Exercises

Implemented, compiled, and tested end-to-end in `day-09/rest-api-practice/`:

1. [package.json](./rest-api-practice/package.json) & [package-lock.json](./rest-api-practice/package-lock.json) — Scripts for `typecheck`, `build`, and `test`.
2. [tsconfig.json](./rest-api-practice/tsconfig.json) — Strict compilation (`src/` -> `dist/`).
3. [src/rest_server.ts](./rest-api-practice/src/rest_server.ts) — `node:http` REST server implementing `/api/tasks` CRUD, `?status=` filtering, `/api/unstable` (`503` -> `200`), and `/api/slow`.
4. [src/api_client.ts](./rest-api-practice/src/api_client.ts) — Typed `TaskApiClient` with `ApiError`, `AbortController` timeouts, and transient retry handling.
5. [src/warmup_merge_intervals.ts](./rest-api-practice/src/warmup_merge_intervals.ts) — Implements `mergeIntervals` (`Merge Intervals`).
6. [src/test_day09.test.ts](./rest-api-practice/src/test_day09.test.ts) — 5 integration and unit tests running against a live ephemeral `127.0.0.1:0` server.

## Commands or Code Practised

```powershell
git switch -c feat/day-09-http-rest-clients
npm install --save-dev typescript @types/node
npm run typecheck
npm run build
npm test
git add day-09/rest-api-practice/
git commit -m "feat: add day 09 rest server, api client, and merge intervals warmup"
git switch main
git merge --no-ff feat/day-09-http-rest-clients -m "merge: integrate day 09 http and rest client branch"
git branch -d feat/day-09-http-rest-clients
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`Node.js v26.14.0`):

```text
> day-09-http-rest-clients@1.0.0 typecheck
> tsc --noEmit

> day-09-http-rest-clients@1.0.0 build
> tsc

> day-09-http-rest-clients@1.0.0 test
> node --test --test-reporter=spec dist/test_day09.test.js

▶ Day 09 REST Server & TaskApiClient
  ✔ supports full CRUD lifecycle (POST -> GET -> PATCH -> DELETE) (165.0201ms)
  ✔ throws ApiError on 400 validation errors without retrying (1.8463ms)
  ✔ retries transient 503 responses until /api/unstable recovers (42.7493ms)
  ✔ aborts slow responses exceeding client timeoutMs (21.9388ms)
✔ Day 09 REST Server & TaskApiClient (298.3651ms)
▶ Day 09 Warm-Up: mergeIntervals
  ✔ merges overlapping, touching, nested, unsorted, and empty intervals (3.0789ms)
✔ Day 09 Warm-Up: mergeIntervals (3.4529ms)
ℹ tests 5
ℹ suites 2
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 562.1338
```

## Daily Coding Warm-Up

- **Problem name:** Merge Intervals
- **Problem link:** https://leetcode.com/problems/merge-intervals/
- **Difficulty:** Medium
- **My initial approach:** Sort intervals by start time (and end time for ties) so any overlapping intervals become adjacent, then sweep left to right merging whenever the next interval starts at or before the previous merged end.
- **Solution explanation:** Return `[]` if `intervals` is empty. Clone and sort `[start, end]` pairs by `start` ascending. Seed `merged` with `sorted[0]`, then iterate from index `1`: if `currStart <= last[1]`, update `last[1] = Math.max(last[1], currEnd)`; otherwise push `[currStart, currEnd]` as a new interval. Implemented in [src/warmup_merge_intervals.ts](./rest-api-practice/src/warmup_merge_intervals.ts).
- **Time complexity:** `O(n log n)` — dominated by sorting `n` intervals.
- **Space complexity:** `O(n)` — for the cloned/sorted array and merged result.
- **Edge cases:** Unsorted input (`[[4, 5], [1, 4]]` -> `[[1, 5]]`), touching boundaries (`1,4` + `4,5`), nested intervals (`[[1, 4], [2, 3]]` -> `[[1, 4]]`), and empty array (`[]` -> `[]`) without mutating the caller's input.
- **AI assistance used, if any:** Used Antigravity to scaffold the `node:http` server, `fetch` API client, `mergeIntervals`, and integration test suite; verified CRUD, retry, abort, and interval behaviors locally.

## Self-Check Questions

1. **Why should an API client handle `204 No Content` before calling `response.json()` or `JSON.parse()`?**
   - `204 No Content` intentionally has an empty response body; trying to parse it as JSON throws a `SyntaxError`.

2. **Why is retrying a `400 Bad Request` or `404 Not Found` response an anti-pattern?**
   - `4xx` responses indicate a client-side validation or missing-resource issue that will fail identically on retries, adding latency and unnecessary load; retries should target transient `5xx`/`429` or network errors.

3. **How does listening on `127.0.0.1:0` improve REST integration tests?**
   - Port `0` lets the OS pick an unused ephemeral port dynamically, avoiding `EADDRINUSE` conflicts when tests run concurrently or alongside other local servers.

## Key Learning Insights (3–5)

1. **Cleaning up both client and server timers keeps tests fast and leak-free:** Clearing `AbortController` timers in `finally` and clearing `/api/slow` response timers on `res.on("close")` lets the test suite exit immediately.
2. **Real `fetch` integration tests catch serialization and status-code bugs mocks can miss:** Testing against `createRestServer()` exercised real HTTP headers, `204` empty bodies, `503` recovery, and `AbortError` cancellation.
3. **Sorting cloned tuples keeps `mergeIntervals` pure:** Copying `[start, end]` pairs before sorting avoids mutating caller-owned interval arrays.
4. **Distinguishing `4xx` vs. `5xx` inside the retry loop prevents wasted retries:** Checking `error.status < 500 && error.status !== 429` rethrows `400` and `404` immediately.

## Challenges Faced and Resolutions

1. **Stale editor buffer on root `README.md` before starting Day 09:**
   - *Challenge:* `git status -sb` again showed `M README.md` from an open IDE tab before creating the Day 9 branch.
   - *Resolution:* Restored `README.md` with `git restore README.md` prior to switching to `feat/day-09-http-rest-clients`.

## Topics to Revisit

- Practise React fundamentals (components, props, state, hooks, lists/keys) and Tailwind CSS utility styling on Day 10.
- Explore OpenAPI / Zod schema validation for runtime response validation in production TypeScript API clients.

## Completion Status

- [x] Day 09 completed (30 December 2026)
