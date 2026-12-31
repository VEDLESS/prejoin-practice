# Day 13 – Terminal Log

This log records the PowerShell commands and terminal outputs executed on 31 December 2026 for Day 13 (Storage & Databases: S3, DynamoDB, RDS via SQLite, and the Top K Frequent Elements coding warm-up).

## 1. Workspace Restore & Feature Branch Creation

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git restore README.md
PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch -c feat/day-13-storage-databases
Switched to a new branch 'feat/day-13-storage-databases'
```

## 2. Running Python Unit & SQLite Integration Tests

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> python -m unittest discover -s day-13/storage-databases-practice -v
test_single_table_pk_sk_queries_and_conditional_put (test_day13.TestDynamoDbModel.test_single_table_pk_sk_queries_and_conditional_put) ... ok
test_relational_crud_foreign_keys_and_join_summary (test_day13.TestRdsSqlite.test_relational_crud_foreign_keys_and_join_summary) ... ok
test_safe_s3_keys_lifecycle_and_storage_recommendation (test_day13.TestS3StoragePlan.test_safe_s3_keys_lifecycle_and_storage_recommendation) ... ok
test_top_k_frequent (test_day13.TestTopKFrequent.test_top_k_frequent) ... ok

----------------------------------------------------------------------
Ran 4 tests in 0.008s

OK
```

## 3. Feature Branch Commit, Diff, Merge & Cleanup

```powershell
PS C:\Users\adity\revvity-preparation\prejoin-practice> git add day-13/storage-databases-practice/
PS C:\Users\adity\revvity-preparation\prejoin-practice> git commit -m "feat: add day 13 s3, dynamodb, rds sqlite exercises, and top k frequent warmup"
[feat/day-13-storage-databases 22aa508] feat: add day 13 s3, dynamodb, rds sqlite exercises, and top k frequent warmup
 5 files changed, 323 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git switch main
Switched to branch 'main'
Your branch is up to date with 'origin/main'.

PS C:\Users\adity\revvity-preparation\prejoin-practice> git merge --no-ff feat/day-13-storage-databases -m "merge: integrate day 13 storage and databases branch"
Merge made by the 'ort' strategy.
 5 files changed, 323 insertions(+)

PS C:\Users\adity\revvity-preparation\prejoin-practice> git branch -d feat/day-13-storage-databases
Deleted branch feat/day-13-storage-databases (was 22aa508).
```
