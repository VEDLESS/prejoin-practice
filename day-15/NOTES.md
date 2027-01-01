# Day 15 – System Design, IaC, CI/CD & Final Review

## Date

- **Completion date:** 1 January 2027
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Design an end-to-end scalable AI-assisted document processing system (`ARCHITECTURE.md`) incorporating rate limiting, caching, async queues, DLQs, and observability.
- Implement core reliability primitives: a **Token Bucket Rate Limiter** and a **TTL + LRU Cache** with deterministic clock injection.
- Author Infrastructure as Code with Terraform (`variables.tf`, `main.tf`, `outputs.tf`) provisioning encrypted, non-public S3 storage and SQS queues with DLQ redrive policies.
- Define a GitHub Actions CI pipeline (`npm ci`, `typecheck`, `build`, `test`) and complete the 15-day final review and self-assessment.
- Solve and test the Day 15 daily coding warm-up problem (`LRU Cache`).

## Concepts Learned

- **System Design & Backpressure:** Placing a token-bucket rate limiter at the API edge protects downstream compute and LLM APIs from sudden traffic bursts, while TTL + LRU caching absorbs repeated metadata reads.
- **Infrastructure as Code (Terraform):** Declaring S3 versioning, `AES256` server-side encryption, `aws_s3_bucket_public_access_block` (`true` on all four flags), and SQS `redrive_policy` in versioned `.tf` files ensures reproducible, auditable infrastructure—while `.terraform/`, `*.tfstate`, and `*.tfvars` stay excluded by `.gitignore`.
- **CI/CD Automation:** Running `npm ci`, `npm run typecheck`, `npm run build`, and `npm test` on every push and pull request to `main` catches type errors, build regressions, and failing unit tests before merge.
- **15-Day Review:** All 15 pre-joining preparation modules and all 13 daily coding warm-ups (Days 3–15) are complete, verified with local test suites, and documented ahead of starting at Revvity on 4 January 2027.

## Practical Exercises

Implemented, compiled, and tested in `day-15/system-design-iac-cicd/`:

1. [ARCHITECTURE.md](./system-design-iac-cicd/ARCHITECTURE.md) — End-to-end system design diagram and architectural trade-offs for the AI-assisted Document Processing Platform.
2. [terraform/variables.tf](./system-design-iac-cicd/terraform/variables.tf), [terraform/main.tf](./system-design-iac-cicd/terraform/main.tf), and [terraform/outputs.tf](./system-design-iac-cicd/terraform/outputs.tf) — Terraform configuration for private encrypted S3 uploads and SQS + DLQ queues.
3. [ci/github-actions-ci.yml](./system-design-iac-cicd/ci/github-actions-ci.yml) — GitHub Actions CI workflow running `npm ci`, `npm run typecheck`, `npm run build`, and `npm test`.
4. [src/rate_limiter_and_cache.ts](./system-design-iac-cicd/src/rate_limiter_and_cache.ts) — `TokenBucketRateLimiter` and `TtlLruCache<K, V>` with injectable `nowFn` clock.
5. [src/warmup_lru_cache.ts](./system-design-iac-cicd/src/warmup_lru_cache.ts) — Implements `LRUCache` (`LRU Cache`) in `O(1)` time.
6. [src/test_day15.test.ts](./system-design-iac-cicd/src/test_day15.test.ts) — 4 tests verifying rate limiting, TTL/LRU eviction, Terraform security & CI pipeline rules, and `LRUCache`.

## Commands or Code Practised

```powershell
terraform --version
git switch -c feat/day-15-system-design-iac-cicd
npm install --save-dev typescript @types/node
npm run typecheck
npm run build
npm test
git add day-15/system-design-iac-cicd/
git commit -m "feat: add day 15 system design, terraform iac, ci pipeline, and lru cache warmup"
git switch main
git merge --no-ff feat/day-15-system-design-iac-cicd -m "merge: integrate day 15 system design, iac, and cicd branch"
git branch -d feat/day-15-system-design-iac-cicd
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`Node.js v26.14.0`):

```text
> day-15-system-design-iac-cicd@1.0.0 typecheck
> tsc --noEmit

> day-15-system-design-iac-cicd@1.0.0 build
> tsc

> day-15-system-design-iac-cicd@1.0.0 test
> node --test --test-reporter=spec dist/test_day15.test.js

▶ Day 15 System Design, Terraform IaC & CI/CD
  ✔ TokenBucketRateLimiter enforces burst limits and refills over time (0.6882ms)
  ✔ TtlLruCache expires stale entries and evicts least-recently-used keys (0.1912ms)
  ✔ Terraform IaC and CI workflow enforce security and pipeline gates (5.0489ms)
✔ Day 15 System Design, Terraform IaC & CI/CD (7.0123ms)
▶ Day 15 Warm-Up: LRUCache
  ✔ supports O(1) get/put with LRU eviction and key updates (0.2065ms)
✔ Day 15 Warm-Up: LRUCache (0.376ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 98.6393
```

## Daily Coding Warm-Up

- **Problem name:** LRU Cache
- **Problem link:** https://leetcode.com/problems/lru-cache/
- **Difficulty:** Medium
- **My initial approach:** A naive cache scanning timestamps takes `O(n)` per eviction; JavaScript's `Map` maintains insertion order with `O(1)` `get`, `delete`, and `set`, allowing instant promotion of recently accessed keys and `O(1)` eviction of the oldest key via `cache.keys().next().value`.
- **Solution explanation:** On `get(key)`, return `-1` if absent; otherwise delete and re-insert `(key, value)` so it moves to the most-recently-used tail of the `Map`. On `put(key, value)`, delete an existing key first, or if `cache.size >= capacity`, evict the oldest key (`cache.keys().next().value`), then insert `(key, value)` at the tail. Implemented in [src/warmup_lru_cache.ts](./system-design-iac-cicd/src/warmup_lru_cache.ts).
- **Time complexity:** `O(1)` average for both `get` and `put`.
- **Space complexity:** `O(capacity)` — stores at most `capacity` key-value pairs in the `Map`.
- **Edge cases:** Updating an existing key without increasing size (`lru.put(4, 40)`), promoting a key via `get` right before capacity eviction, and rejecting `capacity <= 0` with `RangeError`.
- **AI assistance used, if any:** Used Antigravity to scaffold the system design docs, Terraform HCL, CI workflow, TypeScript primitives, and `LRUCache` tests; verified clock-injected rate limiting/caching and LRU eviction locally.

## Self-Check Questions

1. **Why does injecting `nowFn` into `TokenBucketRateLimiter` and `TtlLruCache` make unit tests reliable?**
   - Deterministic clock injection removes `setTimeout` flakiness and keeps time-dependent boundary tests (exact refill intervals and TTL expiration timestamps) instant (`< 1ms`).

2. **Why should Terraform `*.tfstate` and `*.tfvars` files be excluded from Git while `.tf` files are committed?**
   - `.tf` files define desired infrastructure templates safely, whereas state and `.tfvars` files often contain sensitive outputs, secret variables, and environment-specific resource metadata that belong in encrypted remote state (such as S3 + locking) rather than Git.

3. **Why does CI run `npm ci` instead of `npm install`?**
   - `npm ci` installs the exact dependency tree locked in `package-lock.json` cleanly from scratch without modifying lock files, ensuring reproducible CI builds.

## Key Learning Insights (3–5)

1. **JavaScript `Map` insertion order powers both `LRUCache` and `TtlLruCache` cleanly:** Deleting and re-inserting keys moves entries to the most-recent position in `O(1)` average time without maintaining a separate doubly linked list manually.
2. **S3 security defaults must be explicit in IaC:** Blocking public ACLs/policies and enabling `AES256` encryption + versioning in `main.tf` prevents accidental public bucket exposure.
3. **Connecting Days 1–15 into one architecture clarifies full-stack AI engineering:** TypeScript services, React/Tailwind UIs, Docker containers, IAM least privilege, S3/RDS/DynamoDB storage, SQS/Lambda workers, Bedrock/Textract pipelines, and CI/CD all reinforce one cohesive production workflow.
4. **Test-first verification caught subtle edge cases across the 15 days:** From `-0` multiplication in JavaScript (`Day 10`) to `TS2591` `"types": ["node"]` (`Day 05`) and SQLite `PRAGMA foreign_keys = ON;` (`Day 13`), running real tests after every module proved essential.

## Challenges Faced and Resolutions

1. **Terraform CLI not installed locally (`terraform not found`):**
   - *Challenge:* Running `terraform --version` showed the Terraform CLI binary is not installed on this laptop.
   - *Resolution:* Validated the Terraform HCL files (`variables.tf`, `main.tf`, `outputs.tf`) for required security/DLQ directives inside `test_day15.test.ts` and documented `terraform init && terraform validate` as a follow-up when Terraform CLI is installed.

## Topics to Revisit

- Install Terraform CLI locally to run `terraform fmt -check` and `terraform validate` against `day-15/system-design-iac-cicd/terraform/`.
- Run `docker compose up --build` in `day-11/docker-practice/` once Docker Desktop is started.
- Install standalone VS Code and `gh` CLI if needed for team workflows starting 4 January 2027.

## Completion Status

- [x] Day 15 completed (1 January 2027)

## Three-service design

~~~text
1. Upload (sync)   Browser -> API Gateway -> upload Lambda -> pending DynamoDB record
                   Browser -> signed PUT -> private S3
2. Extract (async) S3 notification -> SQS -> worker Lambda -> Textract
                   Worker -> S3 result + DynamoDB status, repeated failures -> DLQ
3. Read (sync)     Browser -> API Gateway -> results Lambda -> DynamoDB -> signed result URL
~~~

Check ownership before issuing either URL. Return a document ID immediately and poll for completion. A versioned job key protects against replay. Monitor queue age, processing failures and DLQ depth. The active workflow lives in .github/workflows/ci.yml at the repository root. The older nested file is an example only.
