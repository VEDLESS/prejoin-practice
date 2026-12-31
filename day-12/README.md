# Day 12 – Cloud Basics, IAM & Compute

**Status:** Completed (31 December 2026)  
**Coding Warm-Up:** [Binary Search](https://leetcode.com/problems/binary-search/) (Easy)

## Overview

Day 12 covered AWS Cloud basics, least-privilege IAM JSON policies (`trust-policy-ec2.json`, `least-privilege-s3-policy.json`), a local IAM policy evaluator (`Explicit Deny > Explicit Allow > Implicit Deny`), a compute trade-off advisor (`EC2` vs. `ECS Fargate` vs. `AWS Lambda`), and **Binary Search**.

## Contents

- [NOTES.md](./NOTES.md) — Cloud/IAM/Compute notes, test outputs, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 12.
- [cloud-iam-compute/](./cloud-iam-compute/) — IAM policies & TypeScript evaluator/advisor:
  - [policies/trust-policy-ec2.json](./cloud-iam-compute/policies/trust-policy-ec2.json)
  - [policies/least-privilege-s3-policy.json](./cloud-iam-compute/policies/least-privilege-s3-policy.json)
  - [package.json](./cloud-iam-compute/package.json) & [package-lock.json](./cloud-iam-compute/package-lock.json)
  - [tsconfig.json](./cloud-iam-compute/tsconfig.json)
  - [src/iam_evaluator.ts](./cloud-iam-compute/src/iam_evaluator.ts)
  - [src/compute_selector.ts](./cloud-iam-compute/src/compute_selector.ts)
  - [src/warmup_binary_search.ts](./cloud-iam-compute/src/warmup_binary_search.ts)
  - [src/test_day12.test.ts](./cloud-iam-compute/src/test_day12.test.ts)

## Build & Run Tests

```powershell
Set-Location day-12/cloud-iam-compute
npm ci
npm run typecheck
npm run build
npm test
```
