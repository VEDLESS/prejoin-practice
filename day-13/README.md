# Day 13 – Storage & Databases: S3, DynamoDB, RDS

**Status:** Completed (31 December 2026)  
**Coding Warm-Up:** [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)

## Overview

Day 13 covered AWS storage and database models in Python 3.12: relational RDS/SQL modeling using `sqlite3` (foreign keys, indexes, parameterized SQL, `LEFT JOIN`, ACID transactions), DynamoDB single-table `PK`/`SK` access patterns, S3 safe key building and lifecycle tiering, and **Top K Frequent Elements**.

## Contents

- [NOTES.md](./NOTES.md) — Storage/database notes, `unittest` outputs, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 13.
- [storage-databases-practice/](./storage-databases-practice/) — Python modules and tests:
  - [rds_repository.py](./storage-databases-practice/rds_repository.py)
  - [dynamodb_model.py](./storage-databases-practice/dynamodb_model.py)
  - [s3_storage_plan.py](./storage-databases-practice/s3_storage_plan.py)
  - [warmup_top_k_frequent.py](./storage-databases-practice/warmup_top_k_frequent.py)
  - [test_day13.py](./storage-databases-practice/test_day13.py)

## Run Tests

```powershell
python -m unittest discover -s day-13/storage-databases-practice -v
```
