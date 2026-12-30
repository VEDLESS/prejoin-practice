# Day 08 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 30 December 2026 for Day 08 (Design Patterns, Unit Testing with Coverage, and the Maximum Subarray coding warm-up).

## 1. Workspace Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-08-design-patterns-testing
Switched to a new branch 'feat/day-08-design-patterns-testing'
```

## 2. Installing DevDependencies, Typechecking, Building & Running Tests with Coverage

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-08\design-patterns-testing> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 9s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-08\design-patterns-testing> npm run typecheck
> day-08-design-patterns-testing@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-08\design-patterns-testing> npm run build
> day-08-design-patterns-testing@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-08\design-patterns-testing> npm test
> day-08-design-patterns-testing@1.0.0 test
> node --test --experimental-test-coverage --test-reporter=spec dist/test_day08.test.js

▶ Day 08 Design Patterns
  ✔ Factory creates isolated MemoryBlobStore and PrefixedBlobStore (1.4275ms)
  ✔ Strategy computes fixed and exponential retry schedules (1.5538ms)
  ✔ Adapter forwards TelemetrySink events to LegacyMetricWriter spy (0.8872ms)
  ▶ Observer (TypedEventBus)
    ✔ notifies active subscribers and stops after unsubscribe (0.4325ms)
  ✔ Observer (TypedEventBus) (0.5578ms)
  ✔ Builder validates required URL and produces frozen BuiltRequest (0.8742ms)
✔ Day 08 Design Patterns (6.6553ms)
▶ Day 08 Warm-Up: maxSubArray
  ✔ handles mixed, single-element, all-negative, and empty arrays (0.2561ms)
✔ Day 08 Warm-Up: maxSubArray (0.3819ms)
ℹ tests 6
ℹ suites 3
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 369.6688
ℹ start of coverage report
ℹ ------------------------------------------------------------------------
ℹ file                    | line % | branch % | funcs % | uncovered lines
ℹ ------------------------------------------------------------------------
ℹ dist                    |        |          |         |
ℹ  patterns.js            | 100.00 |    89.47 |  100.00 |
ℹ  warmup_max_subarray.js | 100.00 |   100.00 |  100.00 |
ℹ ------------------------------------------------------------------------
ℹ all files               | 100.00 |    90.91 |  100.00 |
ℹ ------------------------------------------------------------------------
ℹ end of coverage report
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-08/design-patterns-testing/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 08 design patterns, unit testing, and max subarray warmup"
[feat/day-08-design-patterns-testing 3727559] feat: add day 08 design patterns, unit testing, and max subarray warmup
 6 files changed, 775 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-08-design-patterns-testing -m "merge: integrate day 08 design patterns and testing branch"
Merge made by the 'ort' strategy.
 6 files changed, 775 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-08-design-patterns-testing
Deleted branch feat/day-08-design-patterns-testing (was 3727559).
```
