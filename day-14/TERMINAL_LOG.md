# Day 14 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 1 January 2027 for Day 14 (Serverless SQS/DLQ, Structured Monitoring & Alarms, AWS AI Pipeline, and the Course Schedule coding warm-up).

## 1. Workspace Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-14-serverless-ai
Switched to a new branch 'feat/day-14-serverless-ai'
```

## 2. Installing DevDependencies, Typechecking, Building & Running Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-14\serverless-ai-practice> npm install --save-dev typescript @types/node
added 4 packages, and audited 5 packages in 20s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-14\serverless-ai-practice> npm run typecheck
> day-14-serverless-ai@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-14\serverless-ai-practice> npm run build
> day-14-serverless-ai@1.0.0 build
> tsc

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-14\serverless-ai-practice> npm test
> day-14-serverless-ai@1.0.0 test
> node --test --test-reporter=spec dist/test_day14.test.js

▶ Day 14 Serverless, Monitoring & AWS AI Pipeline
  ✔ handles SQS partial batch failures, idempotency, and DLQ routing (2.5309ms)
  ✔ logs structured JSON with secret redaction and evaluates CloudWatch alarms (1.1828ms)
  ✔ orchestrates Textract -> Comprehend + Bedrock AI document pipeline (1.3579ms)
✔ Day 14 Serverless, Monitoring & AWS AI Pipeline (6.0449ms)
▶ Day 14 Warm-Up: canFinish (Course Schedule)
  ✔ detects valid DAGs, cycles, self-loops, and disconnected graphs (0.2429ms)
✔ Day 14 Warm-Up: canFinish (Course Schedule) (0.6753ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 152.1943
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-14/serverless-ai-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 14 serverless sqs, monitoring, aws ai pipeline, and course schedule warmup"
[feat/day-14-serverless-ai c963ab0] feat: add day 14 serverless sqs, monitoring, aws ai pipeline, and course schedule warmup
 8 files changed, 891 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-14-serverless-ai -m "merge: integrate day 14 serverless, monitoring, and ai branch"
Merge made by the 'ort' strategy.
 8 files changed, 891 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-14-serverless-ai
Deleted branch feat/day-14-serverless-ai (was c963ab0).
```
