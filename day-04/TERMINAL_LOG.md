# Day 04 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 28 December 2026 for Day 04 (Async JavaScript, Node.js fundamentals, and the Valid Parentheses coding warm-up).

## 1. Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-04-async-js-and-node
Switched to a new branch 'feat/day-04-async-js-and-node'

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch
* feat/day-04-async-js-and-node
  main
```

## 2. Running Async & Node.js Unit Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-04\async-node-practice> node --test --test-reporter=spec
✔ traceEventLoopOrder runs sync, then microtasks, then macrotasks (25.4319ms)
✔ retryWithBackoff retries transient failures and stops after maxRetries (49.9997ms)
✔ withTimeout resolves fast promises and rejects slow ones (16.183ms)
✔ runAllSettledSummary separates fulfilled and rejected tasks (1.6318ms)
✔ fs/promises config helpers and concurrent directory summary work (93.0491ms)
✔ TaskRunner emits lifecycle events on completion and failure (0.8866ms)
✔ isValidParentheses validates balanced, nested, and invalid inputs (0.2563ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 833.3635
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-04/async-node-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 04 async js, node fundamentals, and valid parentheses warmup"
[feat/day-04-async-js-and-node 5fed275] feat: add day 04 async js, node fundamentals, and valid parentheses warmup
 5 files changed, 323 insertions(+)
 create mode 100644 day-04/async-node-practice/async_patterns.js
 create mode 100644 day-04/async-node-practice/node_fundamentals.js
 create mode 100644 day-04/async-node-practice/package.json
 create mode 100644 day-04/async-node-practice/test_day04.test.js
 create mode 100644 day-04/async-node-practice/warmup_valid_parentheses.js

PS C:\Users\adity\revvity-preparation\prejoin-practice> git diff --stat main..feat/day-04-async-js-and-node
 day-04/async-node-practice/async_patterns.js       |  86 +++++++++++++
 day-04/async-node-practice/node_fundamentals.js    |  51 ++++++++
 day-04/async-node-practice/package.json            |   9 ++
 day-04/async-node-practice/test_day04.test.js      | 141 +++++++++++++++++++++
 .../warmup_valid_parentheses.js                    |  36 ++++++
 5 files changed, 323 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-04-async-js-and-node -m "merge: integrate day 04 async js and node branch"
Merge made by the 'ort' strategy.
 day-04/async-node-practice/async_patterns.js       |  86 +++++++++++++
 day-04/async-node-practice/node_fundamentals.js    |  51 ++++++++
 day-04/async-node-practice/package.json            |   9 ++
 day-04/async-node-practice/test_day04.test.js      | 141 +++++++++++++++++++++
 .../warmup_valid_parentheses.js                    |  36 ++++++
 5 files changed, 323 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-04-async-js-and-node
Deleted branch feat/day-04-async-js-and-node (was 5fed275).
```

## 4. Documentation Commit & Push

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add README.md day-04/NOTES.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "docs: complete day 04 async js, node fundamentals, and warm-up"
[main ae3f5d2] docs: complete day 04 async js, node fundamentals, and warm-up
 2 files changed, 86 insertions(+), 26 deletions(-)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git push origin main
To https://github.com/VEDLESS/prejoin-practice.git
   9cc6ed9..ae3f5d2  main -> main

PS C:\Users\adity\revvity-preparation\prejoin-practice> git status -sb
## main...origin/main
```
