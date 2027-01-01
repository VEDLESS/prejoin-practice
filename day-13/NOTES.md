# Day 13 – Storage & Databases: S3, DynamoDB, RDS

## Date

- **Completion date:** 31 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Compare object storage (**Amazon S3**), NoSQL key-value/document storage (**Amazon DynamoDB**), and relational databases (**Amazon RDS** / SQL) by access patterns, consistency, and schema design.
- Practise relational schema design in SQLite (`users`, `documents`, `FOREIGN KEY`, `CHECK`, composite `INDEX`, parameterized SQL, `LEFT JOIN` aggregation, ACID transactions).
- Model DynamoDB single-table access patterns (`PK`, `SK`, `begins_with`, conditional writes via `attribute_not_exists`).
- Implement safe S3 object key sanitization and lifecycle storage-class tiering (`STANDARD` -> `STANDARD_IA` -> `GLACIER_IR` -> `EXPIRE`).
- Solve and test the Day 13 daily coding warm-up problem (`Top K Frequent Elements`).

## Concepts Learned

- **Amazon S3 (Object Storage):** Designed for durable unstructured files (PDFs, images, logs). Object keys should sanitize tenant/file path segments to avoid path traversal (`../../`), and lifecycle policies automatically move older objects to cheaper tiers (`STANDARD_IA` at 30 days, `GLACIER_IR` at 90 days) or expire them (`365+` days).
- **Amazon DynamoDB (NoSQL):** Optimized for predictable single-digit millisecond lookups using Partition Key (`PK`) and Sort Key (`SK`). Single-table design co-locates entities (`USER#u1` + `PROFILE` and `DOC#2026-12-30#001`) so `query_begins_with("USER#u1", "DOC#")` retrieves sorted child items in one partition query.
- **Amazon RDS (Relational SQL):** Best when normalized schemas, foreign-key integrity (`PRAGMA foreign_keys = ON;`), ad-hoc filtering, `JOIN` aggregations, and multi-row ACID transactions are required. Always use parameterized `?` placeholders rather than string formatting.

## Practical Exercises

Implemented and tested in `day-13/storage-databases-practice/`:

1. [rds_repository.py](./storage-databases-practice/rds_repository.py) — SQLite relational schema (`users`, `documents`, `idx_documents_user_status`), parameterized inserts, `FOREIGN KEY` constraints, and `LEFT JOIN` aggregation (`get_user_document_summary`).
2. [dynamodb_model.py](./storage-databases-practice/dynamodb_model.py) — `DynamoSingleTable` with `put_item(if_not_exists=True)` conditional checks, `get_item(PK, SK)`, and `query_begins_with(PK, prefix)`.
3. [s3_storage_plan.py](./storage-databases-practice/s3_storage_plan.py) — `build_safe_s3_key`, `evaluate_s3_lifecycle`, and `recommend_storage`.
4. [warmup_top_k_frequent.py](./storage-databases-practice/warmup_top_k_frequent.py) — Implements `top_k_frequent` using `Counter` + bucket sort.
5. [test_day13.py](./storage-databases-practice/test_day13.py) — 4 `unittest` test cases covering RDS constraints/joins, DynamoDB PK/SK queries & conditional puts, S3 tiering/keys, and `top_k_frequent`.

## Commands or Code Practised

```powershell
git switch -c feat/day-13-storage-databases
python -m unittest discover -s day-13/storage-databases-practice -v
git add day-13/storage-databases-practice/
git commit -m "feat: add day 13 s3, dynamodb, rds sqlite exercises, and top k frequent warmup"
git switch main
git merge --no-ff feat/day-13-storage-databases -m "merge: integrate day 13 storage and databases branch"
git branch -d feat/day-13-storage-databases
```

Verified `python -m unittest discover -s day-13/storage-databases-practice -v` output (`Python 3.12.10`):

```text
test_single_table_pk_sk_queries_and_conditional_put (test_day13.TestDynamoDbModel.test_single_table_pk_sk_queries_and_conditional_put) ... ok
test_relational_crud_foreign_keys_and_join_summary (test_day13.TestRdsSqlite.test_relational_crud_foreign_keys_and_join_summary) ... ok
test_safe_s3_keys_lifecycle_and_storage_recommendation (test_day13.TestS3StoragePlan.test_safe_s3_keys_lifecycle_and_storage_recommendation) ... ok
test_top_k_frequent (test_day13.TestTopKFrequent.test_top_k_frequent) ... ok

----------------------------------------------------------------------
Ran 4 tests in 0.008s

OK
```

## Daily Coding Warm-Up

- **Problem name:** Top K Frequent Elements
- **Problem link:** https://leetcode.com/problems/top-k-frequent-elements/
- **Difficulty:** Medium
- **My initial approach:** Counting frequencies with `Counter` and sorting by frequency takes `O(n log n)` time; instead, group values into buckets indexed by frequency (`1..n`) so the top `k` elements are collected in `O(n)` linear time.
- **Solution explanation:** Count frequencies with `Counter(nums)`. Create `buckets` of length `len(nums) + 1`, placing each `value` into `buckets[freq]`. Walk `buckets` from `len(nums)` down to `1`, appending items into `result` until `len(result) == k`. Implemented in [warmup_top_k_frequent.py](./storage-databases-practice/warmup_top_k_frequent.py).
- **Time complexity:** `O(n)` — counting, bucketing, and scanning `n + 1` buckets each take linear time.
- **Space complexity:** `O(n)` — `Counter` map and frequency buckets store at most `n` unique elements.
- **Edge cases:** Single-element input (`[1]`, `k=1`), negative numbers (`[-1, 2]`), and `k <= 0` returning `[]`.
- **AI assistance used, if any:** Used Antigravity to scaffold the Python S3/DynamoDB/RDS modules and `unittest` cases; reviewed SQL foreign-key behavior, DynamoDB key ordering, and bucket-sort complexity locally.

## Self-Check Questions

1. **When should binary files (PDFs, images) live in S3 with metadata in RDS/DynamoDB instead of storing blobs inside the database?**
   - Storing large blobs inside RDS inflates database storage, backups, and memory caches; storing files in S3 and keeping only the `s3_key`, `status`, and `size_bytes` in RDS or DynamoDB gives cheap scalable file delivery and fast database queries.

2. **Why does SQLite require `PRAGMA foreign_keys = ON;` per connection?**
   - Unlike PostgreSQL/MySQL on RDS where foreign keys are enforced globally, SQLite leaves foreign-key enforcement off by default for legacy compatibility, so connections must enable `PRAGMA foreign_keys = ON;` explicitly to reject orphan rows (`IntegrityError`).

3. **How does ISO-8601 sorting (`DOC#2026-12-30#001`) help DynamoDB Sort Key (`SK`) queries?**
   - Because DynamoDB stores items within a partition sorted lexicographically by `SK`, `YYYY-MM-DD` prefixes naturally return items in chronological order during `begins_with` or range queries.

## Key Learning Insights (3–5)

1. **Parameterized SQL (`?`) prevents SQL injection while preserving query plan caching:** Passing values as a tuple to `conn.execute(...)` safely escapes strings like email addresses and filenames.
2. **Conditional writes (`if_not_exists=True`) prevent accidental overwrites in DynamoDB:** Without condition checks, `put_item` silently replaces existing items sharing `(PK, SK)`.
3. **Bucket sort achieves `O(n)` for `top_k_frequent` because max frequency is bounded by `len(nums)`:** Unlike arbitrary numbers, frequency counts fall strictly inside `[1, n]`.
4. **Sanitizing S3 key filenames prevents path-traversal prefixes (`../../`):** Stripping directory prefixes and unsafe characters ensures user filenames stay inside `uploads/<tenant>/<yyyy>/<mm>/`.

## Challenges Faced and Resolutions

1. **Ensuring invalid foreign keys and status values fail fast in SQLite tests:**
   - *Challenge:* SQLite ignores `FOREIGN KEY` constraints unless enabled on the connection.
   - *Resolution:* Executed `PRAGMA foreign_keys = ON;` inside `init_schema(conn)` and added `CHECK (status IN ('pending', 'processed', 'failed'))`, verified by `assertRaises(sqlite3.IntegrityError)`.

## Topics to Revisit

- Practise serverless event-driven workflows (SQS, SNS, EventBridge), monitoring/structured logging, and AWS AI services (Bedrock, Textract, Comprehend, Rekognition) on Day 14.

## Completion Status

- [x] Day 13 completed (31 December 2026)

## Offline document access patterns

Use PK = USER#7 and SK = DOC#42 to fetch a document for its owner. Store status, updatedAt and resultKey as attributes. Query the user partition with a DOC# prefix to list documents. For a per-user status list, use a secondary index with partition USER#7#STATUS#pending and sort key updatedAt#documentId. Move the index key on each status change. A status-only partition can concentrate writes. Use a conditional update on the expected version so an older event cannot overwrite a newer result.
