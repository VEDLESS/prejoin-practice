# Day 09 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 30 December 2026 for Day 09 (HTTP, REST APIs, typed `fetch` API client, and the Merge Intervals coding warm-up).

## 1. Workspace Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-09-http-rest-clients
Switched to a new branch 'feat/day-09-http-rest-clients'
```

## 2. Installing DevDependencies, Building & Running Live HTTP Integration Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-09\rest-api-practice> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 5s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-09\rest-api-practice> npm run typecheck
> day-09-http-rest-clients@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-09\rest-api-practice> npm run build
> day-09-http-rest-clients@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-09\rest-api-practice> npm test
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

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-09/rest-api-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 09 rest server, api client, and merge intervals warmup"
[feat/day-09-http-rest-clients f52f98e] feat: add day 09 rest server, api client, and merge intervals warmup
 7 files changed, 912 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-09-http-rest-clients -m "merge: integrate day 09 http and rest client branch"
Merge made by the 'ort' strategy.
 7 files changed, 912 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-09-http-rest-clients
Deleted branch feat/day-09-http-rest-clients (was f52f98e).
```
