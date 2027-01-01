# Day 15 – System Design, IaC, CI/CD & Final Review

**Status:** Completed (1 January 2027)  
**Coding Warm-Up:** [LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)

## Overview

Day 15 concluded the 15-day preparation plan with an end-to-end AI Document Processing system design (`ARCHITECTURE.md`), Terraform AWS infrastructure (`S3` + `SQS` + `DLQ`), a GitHub Actions CI pipeline, `TokenBucketRateLimiter` and `TtlLruCache` implementations, the **LRU Cache** warm-up, and the final self-assessment.

## Contents

- [NOTES.md](./NOTES.md) — System design, IaC, CI/CD notes, test output, warm-up analysis, self-check answers, and final review insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 15.
- [system-design-iac-cicd/](./system-design-iac-cicd/) — Architecture, Terraform HCL, CI workflow, and TypeScript modules:
  - [ARCHITECTURE.md](./system-design-iac-cicd/ARCHITECTURE.md)
  - [terraform/variables.tf](./system-design-iac-cicd/terraform/variables.tf), [terraform/main.tf](./system-design-iac-cicd/terraform/main.tf), [terraform/outputs.tf](./system-design-iac-cicd/terraform/outputs.tf)
  - [ci/github-actions-ci.yml](./system-design-iac-cicd/ci/github-actions-ci.yml)
  - [package.json](./system-design-iac-cicd/package.json) & [package-lock.json](./system-design-iac-cicd/package-lock.json)
  - [tsconfig.json](./system-design-iac-cicd/tsconfig.json)
  - [src/rate_limiter_and_cache.ts](./system-design-iac-cicd/src/rate_limiter_and_cache.ts)
  - [src/warmup_lru_cache.ts](./system-design-iac-cicd/src/warmup_lru_cache.ts)
  - [src/test_day15.test.ts](./system-design-iac-cicd/src/test_day15.test.ts)

## Build & Run Tests

```powershell
Set-Location day-15/system-design-iac-cicd
npm ci
npm run typecheck
npm run build
npm test
```
