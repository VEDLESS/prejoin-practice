# Day 03 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 28 December 2026 for Day 03 (Modern JavaScript essentials and the Two Sum coding warm-up).

## 1. Environment Check & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> node --version
v26.14.0

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-03-modern-javascript
Switched to a new branch 'feat/day-03-modern-javascript'

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch
* feat/day-03-modern-javascript
  main
```

## 2. Running Native Node.js Tests (Including CLI Flag Error & Fix)

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-03\js-practice> node --test --reporter=spec
D:\node.exe: bad option: --reporter=spec
TEST_EXIT:9

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-03\js-practice> node --test --test-reporter=spec
✔ buildUserBadge formats nested destructuring with defaults (2.0249ms)
✔ resolvePort uses nullish coalescing and preserves port 0 (0.7027ms)
✔ updateSettings performs immutable nested merge (3.3713ms)
✔ summarizeOrders filters, reduces, and deduplicates with Set (0.4763ms)
✔ groupWordLengths groups trimmed words by length (0.7324ms)
✔ twoSum solves standard, duplicate, negative, and missing-pair cases (0.1883ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 336.9392
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-03/js-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 03 modern javascript exercises and two-sum warmup"
[feat/day-03-modern-javascript 3e1db8f] feat: add day 03 modern javascript exercises and two-sum warmup
 4 files changed, 174 insertions(+)
 create mode 100644 day-03/js-practice/essentials.js
 create mode 100644 day-03/js-practice/package.json
 create mode 100644 day-03/js-practice/test_day03.test.js
 create mode 100644 day-03/js-practice/warmup_two_sum.js

PS C:\Users\adity\revvity-preparation\prejoin-practice> git diff --stat main..feat/day-03-modern-javascript
 day-03/js-practice/essentials.js      | 69 ++++++++++++++++++++++++++++++++++
 day-03/js-practice/package.json       |  9 +++++
 day-03/js-practice/test_day03.test.js | 70 +++++++++++++++++++++++++++++++++++
 day-03/js-practice/warmup_two_sum.js  | 26 +++++++++++++
 4 files changed, 174 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-03-modern-javascript -m "merge: integrate day 03 modern javascript branch"
Merge made by the 'ort' strategy.
 day-03/js-practice/essentials.js      | 69 ++++++++++++++++++++++++++++++++++
 day-03/js-practice/package.json       |  9 +++++
 day-03/js-practice/test_day03.test.js | 70 +++++++++++++++++++++++++++++++++++
 day-03/js-practice/warmup_two_sum.js  | 26 +++++++++++++
 4 files changed, 174 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-03-modern-javascript
Deleted branch feat/day-03-modern-javascript (was 3e1db8f).
```

## 4. Documentation Commit & Push

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add README.md day-03/NOTES.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "docs: complete day 03 modern javascript essentials and warm-up"
[main 9cc6ed9] docs: complete day 03 modern javascript essentials and warm-up
 2 files changed, 84 insertions(+), 26 deletions(-)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git push origin main
To https://github.com/VEDLESS/prejoin-practice.git
   6c3b4ae..9cc6ed9  main -> main

PS C:\Users\adity\revvity-preparation\prejoin-practice> git status -sb
## main...origin/main
```
