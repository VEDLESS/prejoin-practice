# Day 02 – Git Branching, Pull Requests & Python Basics

**Status:** Completed (27 December 2026)

## Overview

Day 2 covered Git feature-branch workflows (`git switch -c`, diff review, `--no-ff` merge commits, and branch cleanup) alongside core Python 3.12 exercises covering validation, comprehensions, collections (`Counter`, `defaultdict`, `set`), file/JSON utilities, and `unittest`.

## Contents

- [NOTES.md](./NOTES.md) — Concepts learned, Git branching log, unit test outputs, self-check answers, and learning insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 2.
- [python-practice/](./python-practice/) — Python modules and unit tests:
  - [basics.py](./python-practice/basics.py)
  - [data_structures.py](./python-practice/data_structures.py)
  - [file_and_json_utils.py](./python-practice/file_and_json_utils.py)
  - [test_day02.py](./python-practice/test_day02.py)

## Run Tests

```powershell
python -m unittest discover -s day-02/python-practice -v
```
