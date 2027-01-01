# Day 15 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 1 January 2027 for Day 15 (System Design, Terraform IaC, GitHub Actions CI, Final Review, and the LRU Cache coding warm-up).

## 1. CLI Check, README Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> terraform --version
terraform not found

PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-15-system-design-iac-cicd
Switched to a new branch 'feat/day-15-system-design-iac-cicd'
```

## 2. Installing DevDependencies, Typechecking, Building & Running Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-15\system-design-iac-cicd> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 3s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-15\system-design-iac-cicd> npm run typecheck
> day-15-system-design-iac-cicd@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-15\system-design-iac-cicd> npm run build
> day-15-system-design-iac-cicd@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-15\system-design-iac-cicd> npm test
> day-15-system-design-iac-cicd@1.0.0 test
> node --test --test-reporter=spec dist/test_day15.test.js

▶ Day 15 System Design, Terraform IaC & CI/CD
  ✔ TokenBucketRateLimiter enforces burst limits and refills over time (0.6882ms)
  ✔ TtlLruCache expires stale entries and evicts least-recently-used keys (0.1912ms)
  ✔ Terraform IaC and CI workflow enforce security and pipeline gates (5.0489ms)
✔ Day 15 System Design, Terraform IaC & CI/CD (7.0123ms)
▶ Day 15 Warm-Up: LRUCache
  ✔ supports O(1) get/put with LRU eviction and key updates (0.2065ms)
✔ Day 15 Warm-Up: LRUCache (0.376ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 98.6393
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-15/system-design-iac-cicd/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 15 system design, terraform iac, ci pipeline, and lru cache warmup"
[feat/day-15-system-design-iac-cicd f6f3ae1] feat: add day 15 system design, terraform iac, ci pipeline, and lru cache warmup
 11 files changed, 841 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-15-system-design-iac-cicd -m "merge: integrate day 15 system design, iac, and cicd branch"
Merge made by the 'ort' strategy.
 11 files changed, 841 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-15-system-design-iac-cicd
Deleted branch feat/day-15-system-design-iac-cicd (was f6f3ae1).
```
