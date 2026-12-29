# Day 07 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 29 December 2026 for Day 07 (OOP in TypeScript, SOLID principles, and the Contains Duplicate coding warm-up).

## 1. Workspace Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-07-oop-solid
Switched to a new branch 'feat/day-07-oop-solid'
```

## 2. Installing DevDependencies, Typechecking, Building to `dist/` & Running Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-07\oop-solid-practice> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 8s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-07\oop-solid-practice> npm run typecheck
> day-07-oop-solid-typescript@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-07\oop-solid-practice> npm run build
> day-07-oop-solid-typescript@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-07\oop-solid-practice> npm test
> day-07-oop-solid-typescript@1.0.0 test
> node --test --test-reporter=spec dist/test_day07.test.js

✔ SRP & OCP: OrderCalculator applies interchangeable DiscountStrategy implementations (1.0687ms)
✔ LSP: Rectangle and Square substitute cleanly as Shape (0.1802ms)
✔ ISP & DIP: segregated store interfaces and injected MessageChannel (0.5994ms)
✔ containsDuplicate detects duplicates, distinct arrays, negatives, and empty arrays (0.1316ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 89.0928

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-07\oop-solid-practice> Get-ChildItem dist | Select-Object -ExpandProperty Name
solid_patterns.d.ts
solid_patterns.js
solid_patterns.js.map
test_day07.test.d.ts
test_day07.test.js
test_day07.test.js.map
warmup_contains_duplicate.d.ts
warmup_contains_duplicate.js
warmup_contains_duplicate.js.map
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-07/oop-solid-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 07 oop solid patterns and contains duplicate warmup"
[feat/day-07-oop-solid 3e09afc] feat: add day 07 oop solid patterns and contains duplicate warmup
 6 files changed, 722 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-07-oop-solid -m "merge: integrate day 07 oop and solid branch"
Merge made by the 'ort' strategy.
 6 files changed, 722 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-07-oop-solid
Deleted branch feat/day-07-oop-solid (was 3e09afc).
```
