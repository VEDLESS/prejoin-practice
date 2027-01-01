# Day 12 – Cloud Basics, IAM & Compute

## Date

- **Completion date:** 31 December 2026
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Understand cloud shared responsibility, regions vs. Availability Zones, and IAM core building blocks (Users, Groups, Roles, Trust Policies, Permission Policies).
- Author least-privilege IAM JSON policies with scoped ARNs and conditions (`aws:SecureTransport`, `s3:prefix`), and implement AWS's policy evaluation order (**Explicit Deny > Explicit Allow > Implicit Deny**).
- Compare AWS compute models (**Amazon EC2**, **ECS Fargate**, and **AWS Lambda**) across scaling, runtime duration, operational overhead, and workload fit.
- Solve and test the Day 12 daily coding warm-up problem (`Binary Search`).

## Concepts Learned

- **IAM Evaluation Logic:** Every request starts with an implicit deny. Any matching `Effect: "Deny"` statement produces an immediate `EXPLICIT_DENY` that overrides any `Allow`; otherwise a matching `Effect: "Allow"` yields `EXPLICIT_ALLOW`.
- **Least-Privilege Policies & Trust Policies:** Roles use a trust policy (`Principal: { Service: "ec2.amazonaws.com" }`, `Action: "sts:AssumeRole"`) so compute services obtain temporary credentials instead of embedding static access keys; permission policies scope actions and resources (`arn:aws:s3:::revvity-prep-artifacts/uploads/*`) and avoid `Action: "*"` or `Resource: "*"`.
- **Compute Trade-offs (`EC2` vs. `ECS Fargate` vs. `AWS Lambda`):**
  - `AWS Lambda`: best for short-lived (`<= 15 min`), event-driven or bursty workloads with automatic scale-to-zero.
  - `ECS Fargate`: serverless container runtime for steady or long-running containerized APIs/workers without patching EC2 OS hosts.
  - `Amazon EC2`: needed when workloads require custom OS/kernel configuration, specialized GPUs, or long-running host-level control.

## Practical Exercises

Implemented, compiled, and tested in `day-12/cloud-iam-compute/`:

1. [policies/trust-policy-ec2.json](./cloud-iam-compute/policies/trust-policy-ec2.json) — IAM trust policy allowing `ec2.amazonaws.com` to call `sts:AssumeRole`.
2. [policies/least-privilege-s3-policy.json](./cloud-iam-compute/policies/least-privilege-s3-policy.json) — Scoped S3 upload/list policy plus explicit `Deny` when `aws:SecureTransport` is `"false"`.
3. [src/iam_evaluator.ts](./cloud-iam-compute/src/iam_evaluator.ts) — `evaluatePolicy` (`EXPLICIT_ALLOW`, `EXPLICIT_DENY`, `IMPLICIT_DENY`) and `findOverlyPermissiveStatements`.
4. [src/compute_selector.ts](./cloud-iam-compute/src/compute_selector.ts) — `recommendCompute` selecting `AWS Lambda`, `ECS Fargate`, or `Amazon EC2`.
5. [src/warmup_binary_search.ts](./cloud-iam-compute/src/warmup_binary_search.ts) — Implements `binarySearch` (`Binary Search`).
6. [src/test_day12.test.ts](./cloud-iam-compute/src/test_day12.test.ts) — 4 tests verifying real IAM policy JSON files, wildcard lint detection, compute recommendations, and `binarySearch`.

## Commands or Code Practised

```powershell
aws --version
git switch -c feat/day-12-cloud-iam-compute
npm install --save-dev typescript @types/node
npm run typecheck
npm run build
npm test
git add day-12/cloud-iam-compute/
git commit -m "feat: add day 12 iam policies, evaluator, compute advisor, and binary search warmup"
git switch main
git merge --no-ff feat/day-12-cloud-iam-compute -m "merge: integrate day 12 cloud iam and compute branch"
git branch -d feat/day-12-cloud-iam-compute
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`Node.js v26.14.0`):

```text
> day-12-cloud-iam-compute@1.0.0 typecheck
> tsc --noEmit

> day-12-cloud-iam-compute@1.0.0 build
> tsc

> day-12-cloud-iam-compute@1.0.0 test
> node --test --test-reporter=spec dist/test_day12.test.js

▶ Day 12 IAM Policy Evaluator & Compute Advisor
  ✔ evaluates least-privilege-s3-policy.json (Explicit Deny > Allow > Implicit Deny) (3.3625ms)
  ✔ validates trust policy JSON and flags wildcard Allow statements (1.6123ms)
  ✔ recommends Lambda, ECS Fargate, or EC2 based on workload profile (0.3093ms)
✔ Day 12 IAM Policy Evaluator & Compute Advisor (6.3218ms)
▶ Day 12 Warm-Up: binarySearch
  ✔ finds targets and returns -1 for missing targets or empty arrays (0.1288ms)
✔ Day 12 Warm-Up: binarySearch (0.247ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 98.2776
```

## Daily Coding Warm-Up

- **Problem name:** Binary Search
- **Problem link:** https://leetcode.com/problems/binary-search/
- **Difficulty:** Easy
- **My initial approach:** Since `nums` is sorted ascending, repeatedly inspect the middle index of the current `[left, right]` interval and discard half the search space each iteration.
- **Solution explanation:** Set `left = 0` and `right = nums.length - 1`. While `left <= right`, compute `mid = left + Math.floor((right - left) / 2)`. Return `mid` if `nums[mid] === target`; move `left = mid + 1` if `nums[mid] < target`, else `right = mid - 1`. Return `-1` if the bounds cross. Implemented in [src/warmup_binary_search.ts](./cloud-iam-compute/src/warmup_binary_search.ts).
- **Time complexity:** `O(log n)` — search interval halves each step.
- **Space complexity:** `O(1)` — iterative pointers (`left`, `right`, `mid`).
- **Edge cases:** Empty array (`[]` -> `-1`), single-element hit (`[5]`, `5` -> `0`), missing target (`2` -> `-1`), and overflow-safe midpoint calculation (`left + Math.floor((right - left) / 2)`).
- **AI assistance used, if any:** Used Antigravity to scaffold the IAM JSON policies, policy evaluator, compute advisor, and `node:test` suite; verified all policy outcomes and `binarySearch` cases locally.

## Self-Check Questions

1. **Why should compute services use IAM Roles instead of long-lived IAM User access keys?**
   - IAM Roles issue short-lived temporary credentials via `sts:AssumeRole` that rotate automatically, eliminating static secrets in `.env` files or source code.

2. **What happens if one IAM statement allows `s3:PutObject` and another statement denies `s3:*` when `aws:SecureTransport` is `false`?**
   - Explicit Deny always overrides Explicit Allow in AWS IAM evaluation, so the unencrypted upload is denied (`EXPLICIT_DENY`).

3. **When is `ECS Fargate` a better fit than `AWS Lambda`?**
   - When an application is packaged as a long-running containerized web service or background worker with steady traffic, custom runtime binaries, or execution times exceeding Lambda's 15-minute limit.

## Key Learning Insights (3–5)

1. **Modeling IAM evaluation rules in code reinforces the precedence order (`Deny > Allow > Implicit Deny`):** Walking `least-privilege-s3-policy.json` in `evaluatePolicy` showed clearly how an explicit `Deny` blocks even an otherwise matching `Allow`.
2. **Conditions tighten permissions far beyond action/resource wildcards alone:** Adding `StringLike: { "s3:prefix": "uploads/*" }` on `s3:ListBucket` and `Bool: { "aws:SecureTransport": "false" }` enforces both prefix scoping and TLS-only transport.
3. **Never commit real AWS credentials or account IDs into learning repositories:** Using local JSON policy validation keeps IAM practice completely safe and version-controllable.
4. **Even-paced `left <= right` binary search avoids off-by-one bugs on 1-element arrays:** Checking `left <= right` handles `[5]` cleanly in a single iteration.

## Challenges Faced and Resolutions

1. **AWS CLI not installed locally (`aws not found`):**
   - *Challenge:* Running `aws --version` showed the AWS CLI is not installed on the machine, and no AWS sandbox account was configured.
   - *Resolution:* Built a local IAM JSON policy suite (`policies/*.json`) plus a TypeScript evaluator/linter and compute advisor so policy semantics and least-privilege checks could be tested deterministically offline.

## Topics to Revisit

- Install AWS CLI v2 if working against a personal AWS Free Tier or sandbox account in the future (using IAM Identity Center / temporary credentials rather than root keys).
- Practise Cloud Storage & Databases (`S3`, `DynamoDB`, and `RDS`) on Day 13.

## Completion Status

- [x] Day 12 completed (31 December 2026)

## Policy walkthrough

In cloud-iam-compute/policies/read-bucket.json, ListBucket applies to the bucket ARN. GetObject applies to keys inside it. Neither grants write access. The separate write-table.json is an example permissions policy for a Lambda execution role. PutItem writes only to Documents in the example region and account. The role must separately trust Lambda. PutItem can overwrite an item, so use a conditional expression for create-only behavior.
