# Day 02 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 27 December 2026 for Day 02 (Git branching, merge workflow, and Python basics).

## 1. Environment Check (GitHub CLI & Python)

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> gh --version
gh not found

PS C:\Users\adity\revvity-preparation\prejoin-practice> python --version
Python 3.12.10

PS C:\Users\adity\revvity-preparation\prejoin-practice> python -m pip --version
pip 25.0.1 from C:\Users\adity\AppData\Local\Programs\Python\Python312\Lib\site-packages\pip (python 3.12)
```

## 2. Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-02-git-and-python
Switched to a new branch 'feat/day-02-git-and-python'

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch
* feat/day-02-git-and-python
  main
```

## 3. Running Python Unit Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> python -m unittest discover -s day-02/python-practice -v
test_filter_passing_scores (test_day02.TestBasics.test_filter_passing_scores) ... ok
test_format_intern_summary_invalid_day (test_day02.TestBasics.test_format_intern_summary_invalid_day) ... ok
test_format_intern_summary_valid (test_day02.TestBasics.test_format_intern_summary_valid) ... ok
test_merge_tags (test_day02.TestBasics.test_merge_tags) ... ok
test_safe_divide (test_day02.TestBasics.test_safe_divide) ... ok
test_summarize_numbers (test_day02.TestBasics.test_summarize_numbers) ... ok
test_summarize_numbers_empty_raises (test_day02.TestBasics.test_summarize_numbers_empty_raises) ... ok
test_count_log_levels (test_day02.TestDataStructures.test_count_log_levels) ... ok
test_deduplicate_preserve_order (test_day02.TestDataStructures.test_deduplicate_preserve_order) ... ok
test_get_nested_value (test_day02.TestDataStructures.test_get_nested_value) ... ok
test_group_tasks_by_category (test_day02.TestDataStructures.test_group_tasks_by_category) ... ok
test_json_round_trip_and_error_extraction (test_day02.TestFileAndJsonUtils.test_json_round_trip_and_error_extraction) ... ok

----------------------------------------------------------------------
Ran 12 tests in 0.082s

OK
```

## 4. Branch Commit, Diff Review, `--no-ff` Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-02/python-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 02 python basics exercises and unit tests"
[feat/day-02-git-and-python aef1227] feat: add day 02 python basics exercises and unit tests
 4 files changed, 257 insertions(+)
 create mode 100644 day-02/python-practice/basics.py
 create mode 100644 day-02/python-practice/data_structures.py
 create mode 100644 day-02/python-practice/file_and_json_utils.py
 create mode 100644 day-02/python-practice/test_day02.py

PS C:\Users\adity\revvity-preparation\prejoin-practice> git diff --stat main..feat/day-02-git-and-python
 day-02/python-practice/basics.py              |  63 ++++++++++++++
 day-02/python-practice/data_structures.py     |  51 ++++++++++++
 day-02/python-practice/file_and_json_utils.py |  30 +++++++
 day-02/python-practice/test_day02.py          | 113 ++++++++++++++++++++++++++
 4 files changed, 257 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-02-git-and-python -m "merge: integrate day 02 python basics branch"
Merge made by the 'ort' strategy.
 day-02/python-practice/basics.py              |  63 ++++++++++++++
 day-02/python-practice/data_structures.py     |  51 ++++++++++++
 day-02/python-practice/file_and_json_utils.py |  30 +++++++
 day-02/python-practice/test_day02.py          | 113 ++++++++++++++++++++++++++
 4 files changed, 257 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-02-git-and-python
Deleted branch feat/day-02-git-and-python (was aef1227).

PS C:\Users\adity\revvity-preparation\prejoin-practice> git log --oneline --graph -n 8
*   3214cc6 merge: integrate day 02 python basics branch
|\
| * aef1227 feat: add day 02 python basics exercises and unit tests
|/
* 0f3d6bb docs: finalize day 01 answers, AI rules, and insights
* 8a8554d docs: complete day 01 environment setup and git practice
* 910f50a chore: scaffold 15-day preparation workspace
* f21ff2a chore: add gitignore for development environments
* e95e705 docs: initialize preparation roadmap
```

## 5. Final Verification & Push

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add README.md day-02/NOTES.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "docs: complete day 02 git branching and python basics"
[main 6c3b4ae] docs: complete day 02 git branching and python basics
 2 files changed, 103 insertions(+), 16 deletions(-)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git push origin main
To https://github.com/VEDLESS/prejoin-practice.git
   0f3d6bb..6c3b4ae  main -> main

PS C:\Users\adity\revvity-preparation\prejoin-practice> git status -sb
## main...origin/main
```
