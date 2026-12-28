# Day 05 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 28 December 2026 for Day 05 (TypeScript Basics, strict `tsconfig.json`, and the Best Time to Buy and Sell Stock warm-up).

## 1. Environment Check & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> tsc --version
tsc not found

PS C:\Users\adity\revvity-preparation\prejoin-practice> node --version
v26.14.0

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-05-typescript-basics
Switched to a new branch 'feat/day-05-typescript-basics'

PS C:\Users\adity\revvity-preparation\prejoin-practice> npm --version
11.21.3

PS C:\Users\adity\revvity-preparation\prejoin-practice> node -e "console.log(process.features?.typescript ?? 'check')"
strip
```

## 2. Installing DevDependencies & Initial Typecheck Error (`TS2591`)

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-05\ts-practice> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 23s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-05\ts-practice> npx tsc --version
Version 7.1.2

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-05\ts-practice> npm run typecheck
> day-05-typescript-basics@1.0.0 typecheck
> tsc --noEmit

test_day05.test.ts(1,20): error TS2591: Cannot find name 'node:assert/strict'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig.
test_day05.test.ts(2,18): error TS2591: Cannot find name 'node:test'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig.
```

## 3. Clean Typecheck & Native Node.js `.ts` Tests (After Adding `"types": ["node"]`)

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-05\ts-practice> npm run typecheck
> day-05-typescript-basics@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-05\ts-practice> npm test
> day-05-typescript-basics@1.0.0 test
> node --test --test-reporter=spec test_day05.test.ts

✔ summarizeTaskStatuses counts typed PreparationTask entries (2.4716ms)
✔ formatApiResult and unwrapOrDefault narrow discriminated unions (0.3078ms)
✔ formatCoordinate formats readonly numeric tuples (0.1402ms)
✔ normalizeInput narrows union and nullish types (0.1476ms)
✔ maxProfit handles rising, falling, single-day, and empty price arrays (0.1695ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 249.3835
```

## 4. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-05/ts-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 05 typescript basics exercises, warmup, and tests"
[feat/day-05-typescript-basics 512343c] feat: add day 05 typescript basics exercises, warmup, and tests
 6 files changed, 611 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-05-typescript-basics -m "merge: integrate day 05 typescript basics branch"
Merge made by the 'ort' strategy.
 6 files changed, 611 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-05-typescript-basics
Deleted branch feat/day-05-typescript-basics (was 512343c).
```
