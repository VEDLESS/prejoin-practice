# Day 02 – Git Branching, Pull Requests & Python Basics

## Date

- **Completion date:** 27 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Create, switch, inspect, merge, and clean up Git feature branches without rewriting commit history.
- Understand pull request review workflows, fast-forward vs. `--no-ff` merge commits, and merge conflict resolution principles.
- Practise core Python 3.12 fundamentals: types, f-strings, control flow, comprehensions, functions, custom exceptions, data structures (`list`, `tuple`, `set`, `dict`, `Counter`, `defaultdict`), `pathlib`, file/JSON I/O, and `unittest`.

## Concepts Learned

### Git Branching & Pull Requests

- **Branches as movable pointers:** A branch in Git is a lightweight pointer to a commit. Creating a feature branch (`git switch -c feat/...`) isolates new work from `main`.
- **Pull request & pre-merge review workflow:** Before merging a branch, inspecting `git diff --stat main..feat/...` and running automated tests verifies what changed and prevents broken code from landing on `main`.
- **Fast-forward vs. `--no-ff` merges:** Fast-forward moves `main` forward linearly when no divergent commits exist; `--no-ff` creates an explicit merge commit (`3214cc6`) preserving branch history just like a GitHub PR merge commit.
- **Branch cleanup & conflict handling:** `git branch -d <branch>` safely deletes a branch only after it has been merged. When two branches edit the same lines, Git marks conflict blocks (`<<<<<<<`, `=======`, `>>>>>>>`) to resolve manually before staging and committing.

### Python Basics

- **Types, validation & formatting:** Used Python 3.12 type annotations (`from __future__ import annotations`, union types `int | float`, `float | None`), f-strings with zero-padding (`f"{day:02d}"`), and custom exceptions (`class ValidationError(ValueError)`).
- **Comprehensions & variadic functions:** Used list comprehensions for filtering, `*tag_groups` for variable-length arguments, and `try`/`except ZeroDivisionError` for defensive error handling.
- **Core collections:** Practised `Counter` for log severity counting, `set` + `list` for order-preserving deduplication, `defaultdict(list)` for grouping tuples, and safe nested dictionary traversal.
- **Context managers & `pathlib`:** Used `pathlib.Path` with `with path.open(..., encoding="utf-8")` and `json.dump`/`json.load` so file handles always close cleanly even if an exception occurs.

## Practical Exercises

1. **Git branching & merge simulation:**
   - Created `feat/day-02-git-and-python` from `main`.
   - Implemented and tested the Day 2 Python practice package on the feature branch (`aef1227`).
   - Reviewed changes with `git diff --stat main..feat/day-02-git-and-python`.
   - Switched back to `main`, merged with `git merge --no-ff feat/day-02-git-and-python -m "merge: integrate day 02 python basics branch"` (`3214cc6`), and deleted the merged branch with `git branch -d feat/day-02-git-and-python`.
2. **Python basics package (`day-02/python-practice/`):**
   - [basics.py](./python-practice/basics.py) — `ValidationError`, `format_intern_summary`, `summarize_numbers`, `filter_passing_scores`, `safe_divide`, and `merge_tags`.
   - [data_structures.py](./python-practice/data_structures.py) — `count_log_levels`, `deduplicate_preserve_order`, `group_tasks_by_category`, and `get_nested_value`.
   - [file_and_json_utils.py](./python-practice/file_and_json_utils.py) — `write_json_records`, `read_json_records`, and `extract_error_lines`.
   - [test_day02.py](./python-practice/test_day02.py) — 12 `unittest` test cases covering happy paths, invalid input exceptions, division by zero, and temporary file/JSON round-trips.

## Commands or Code Practised

```powershell
# Branching, diffing, merging, and cleanup
git switch -c feat/day-02-git-and-python
git add day-02/python-practice/
git commit -m "feat: add day 02 python basics exercises and unit tests"
git diff --stat main..feat/day-02-git-and-python
git switch main
git merge --no-ff feat/day-02-git-and-python -m "merge: integrate day 02 python basics branch"
git branch -d feat/day-02-git-and-python
git log --oneline --graph -n 8
```

Verified `git log --oneline --graph -n 8` output:

```text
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

Verified `python -m unittest discover -s day-02/python-practice -v` output (`Python 3.12.10`):

```text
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

## Self-Check Questions

1. **What is the difference between a fast-forward merge and a `--no-ff` merge commit?**
   - A fast-forward merge simply advances the target branch pointer (`main`) to the feature branch tip when `main` has no new commits, leaving a flat linear history. A `--no-ff` merge always creates a merge commit with two parents, preserving the fact that those commits were developed together on a feature branch.

2. **Why should pull requests be small, focused, and reviewed with diffs before merging?**
   - Focused PRs make diffs easier for reviewers to read, isolate regressions to a small set of changes, run faster through CI checks, and are much simpler to revert or resolve if conflicts arise.

3. **Why do Python's `with open(...)` context managers and `set` lookups improve reliability and performance?**
   - `with open(...)` guarantees the file descriptor is closed automatically when exiting the block even if an exception is raised, avoiding resource leaks. Membership checks in a `set` (`x in seen`) run in `O(1)` average time instead of `O(n)` linear scanning on a `list`.

## Key Learning Insights (3–5)

1. **`--no-ff` makes branch boundaries visible in `git log --graph`:** Merging `feat/day-02-git-and-python` with `--no-ff` kept the feature commit (`aef1227`) visibly grouped under merge commit `3214cc6` rather than flattening it into `main`.
2. **`git branch -d` acts as a safety guard:** Using lowercase `-d` prevents accidentally deleting unmerged work, unlike `-D`, which forces deletion.
3. **Standard-library Python (`unittest`, `pathlib`, `collections`, `tempfile`) covers clean testing without extra dependencies:** Running tests against `tempfile.TemporaryDirectory()` lets file I/O utilities be tested deterministically without leaving stray files in the repository.
4. **`.gitignore` automatically protected `__pycache__/`:** Running `unittest` generated bytecode caches under `day-02/python-practice/__pycache__/`, and `git status` stayed clean of `.pyc` files because of the Day 1 `.gitignore`.

## Challenges Faced and Resolutions

1. **GitHub CLI (`gh`) not installed locally:**
   - *Challenge:* Checking `gh --version` showed `gh` is not installed on the machine, so a remote GitHub PR could not be opened from the CLI.
   - *Resolution:* Executed the full local branch/review/merge workflow (`git switch -c`, commit on feature branch, `git diff --stat main..feat/day-02-git-and-python`, `git merge --no-ff`, `git branch -d`) before pushing `main` to GitHub.
2. **Importing sibling modules when running `unittest discover`:**
   - *Challenge:* Running `python -m unittest discover -s day-02/python-practice -v` from the repository root does not automatically add `day-02/python-practice` to `sys.path` unless it is a package or on `sys.path`.
   - *Resolution:* Added `sys.path.insert(0, str(Path(__file__).resolve().parent))` in `test_day02.py` so `unittest discover` works cleanly from any working directory without creating extra packaging boilerplate.

## Topics to Revisit

- Install and authenticate GitHub CLI (`gh`) to practise opening, reviewing, and merging remote pull requests directly from the terminal.
- Practise resolving an intentional two-branch merge conflict on a scratch branch in a future Git session.

## Completion Status

- [x] Day 02 completed (27 December 2026)
