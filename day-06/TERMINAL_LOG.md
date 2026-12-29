# Day 06 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 29 December 2026 for Day 06 (Intermediate TypeScript, build tooling `src/` -> `dist/`, and the Valid Anagram coding warm-up).

## 1. Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-06-intermediate-ts-tooling
Switched to a new branch 'feat/day-06-intermediate-ts-tooling'

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch
* feat/day-06-intermediate-ts-tooling
  main
```

## 2. Installing DevDependencies, Typechecking, Building to `dist/` & Running Compiled Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-06\ts-tooling-practice> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 27s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-06\ts-tooling-practice> npm run typecheck
> day-06-intermediate-ts-tooling@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-06\ts-tooling-practice> npm run build
> day-06-intermediate-ts-tooling@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-06\ts-tooling-practice> npm test
> day-06-intermediate-ts-tooling@1.0.0 test
> node --test --test-reporter=spec dist/test_day06.test.js

✔ toPublicProfile and applyUserPatch omit sensitive fields and avoid mutation (3.8218ms)
✔ pluck and pickFields enforce keyof constraints (0.4065ms)
✔ type guards, assertion functions, and mapped NullableFields work (0.8763ms)
✔ isAnagram handles valid anagrams, mismatches, lengths, and empty strings (0.1748ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 168.7206

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-06\ts-tooling-practice> Get-ChildItem dist | Select-Object -ExpandProperty Name
intermediate_ts.d.ts
intermediate_ts.js
intermediate_ts.js.map
test_day06.test.d.ts
test_day06.test.js
test_day06.test.js.map
warmup_valid_anagram.d.ts
warmup_valid_anagram.js
warmup_valid_anagram.js.map
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-06/ts-tooling-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 06 intermediate typescript, tooling, and valid anagram warmup"
[feat/day-06-intermediate-ts-tooling 94fafdc] feat: add day 06 intermediate typescript, tooling, and valid anagram warmup
 7 files changed, 637 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-06-intermediate-ts-tooling -m "merge: integrate day 06 intermediate ts and tooling branch"
Merge made by the 'ort' strategy.
 7 files changed, 637 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-06-intermediate-ts-tooling
Deleted branch feat/day-06-intermediate-ts-tooling (was 94fafdc).
```
