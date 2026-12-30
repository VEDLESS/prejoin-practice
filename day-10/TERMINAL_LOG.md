# Day 10 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 30 December 2026 for Day 10 (React Fundamentals, Tailwind CSS v4, and the Product of Array Except Self coding warm-up).

## 1. Workspace Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-10-react-tailwind
Switched to a new branch 'feat/day-10-react-tailwind'
```

## 2. Installing React & Tailwind CSS, Building & Running Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice\day-10\react-tailwind-practice> npm install react react-dom
added 3 packages, and audited 4 packages in 10s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-10\react-tailwind-practice> npm install --save-dev typescript @types/react @types/react-dom @types/node tailwindcss @tailwindcss/cli
added 35 packages, and audited 45 packages in 18s
found 0 vulnerabilities

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-10\react-tailwind-practice> npm run typecheck
> day-10-react-tailwind@1.0.0 typecheck
> tsc --noEmit

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-10\react-tailwind-practice> npm run build
> day-10-react-tailwind@1.0.0 build
> npm run build:ts && npm run build:css

> day-10-react-tailwind@1.0.0 build:ts
> tsc

> day-10-react-tailwind@1.0.0 build:css
> tailwindcss -i src/styles.css -o dist/styles.css

≈ tailwindcss v4.3.5
Done in 88ms

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-10\react-tailwind-practice> npm test
> day-10-react-tailwind@1.0.0 test
> node --test --test-reporter=spec dist/test_day10.test.js

▶ Day 10 React State & Components
  ✔ taskReducer adds, toggles, filters, and ignores blank titles (1.4856ms)
  ✔ PrepDashboard renders JSX with Tailwind classes and empty state (10.1215ms)
  ✔ Tailwind CLI generates compiled CSS classes in dist/styles.css (2.6083ms)
✔ Day 10 React State & Components (15.706ms)
▶ Day 10 Warm-Up: productExceptSelf
  ✔ computes prefix/suffix products including zeros and negative values (0.298ms)
✔ Day 10 Warm-Up: productExceptSelf (0.4778ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 161.6505

PS C:\Users\adity\revvity-preparation\prejoin-practice\day-10\react-tailwind-practice> Get-ChildItem dist | Select-Object -ExpandProperty Name
App.d.ts
App.js
App.js.map
styles.css
taskState.d.ts
taskState.js
taskState.js.map
test_day10.test.d.ts
test_day10.test.js
test_day10.test.js.map
warmup_product_except_self.d.ts
warmup_product_except_self.js
warmup_product_except_self.js.map
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-10/react-tailwind-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 10 react dashboard, tailwind css, and product except self warmup"
[feat/day-10-react-tailwind 1cace55] feat: add day 10 react dashboard, tailwind css, and product except self warmup
 9 files changed, 2016 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-10-react-tailwind -m "merge: integrate day 10 react and tailwind branch"
Merge made by the 'ort' strategy.
 9 files changed, 2016 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-10-react-tailwind
Deleted branch feat/day-10-react-tailwind (was 1cace55).
```
