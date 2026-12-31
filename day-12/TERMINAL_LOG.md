# Day 12 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 31 December 2026 for Day 12 (Cloud Basics, IAM Policies & Evaluator, Compute Selection, and the Binary Search coding warm-up).

## 1. CLI Check, README Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> aws --version
aws not found

PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-12-cloud-iam-compute
Switched to a new branch 'feat/day-12-cloud-iam-compute'
```

## 2. Installing DevDependencies, Typechecking, Building & Running Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-12\cloud-iam-compute> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 5s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-12\cloud-iam-compute> npm run typecheck
> day-12-cloud-iam-compute@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-12\cloud-iam-compute> npm run build
> day-12-cloud-iam-compute@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-12\cloud-iam-compute> npm test
> day-12-cloud-iam-compute@1.0.0 test
> node --test --test-reporter=spec dist/test_day12.test.js

▶ Day 12 IAM Policy Evaluator & Compute Advisor
  ✔ evaluates least-privilege-s3-policy.json (Explicit Deny > Allow > Implicit Deny) (3.3625ms)
  ✔ validates trust policy JSON and flags wildcard Allow statements (1.6123ms)
  ✔ recommends Lambda, ECS Fargate, or EC2 based on workload profile (0.3093ms)
✔ Day 12 IAM Policy Evaluator & Compute Advisor (6.3218ms)
▶ Day 12 Warm-Up: binarySearch
  ✔ finds targets and returns -1 for missing targets or empty arrays (0.1288ms)
✔ Day 12 Warm-Up: binarySearch (0.247ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 98.2776
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-12/cloud-iam-compute/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 12 iam policies, evaluator, compute advisor, and binary search warmup"
[feat/day-12-cloud-iam-compute b5a111e] feat: add day 12 iam policies, evaluator, compute advisor, and binary search warmup
 9 files changed, 822 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-12-cloud-iam-compute -m "merge: integrate day 12 cloud iam and compute branch"
Merge made by the 'ort' strategy.
 9 files changed, 822 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-12-cloud-iam-compute
Deleted branch feat/day-12-cloud-iam-compute (was b5a111e).
```
