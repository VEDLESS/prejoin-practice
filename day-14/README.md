# Day 14 – Serverless, Event-Driven Design, Monitoring & AWS AI Services

**Status:** Completed (1 January 2027)  
**Coding Warm-Up:** [Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)

## Overview

Day 14 covered event-driven serverless architectures (`SQS` partial batch failures, idempotency, DLQ routing, EventBridge envelopes), structured JSON logging with secret redaction and CloudWatch alarm evaluation, AWS AI service orchestration (`Textract`, `Comprehend`, `Bedrock`, `Rekognition`), and **Course Schedule** cycle detection.

## Contents

- [NOTES.md](./NOTES.md) — Serverless, monitoring, and AI notes, test outputs, warm-up analysis, self-check answers, and insights.
- [TERMINAL_LOG.md](./TERMINAL_LOG.md) — PowerShell command and output log for Day 14.
- [serverless-ai-practice/](./serverless-ai-practice/) — Compiled TypeScript project:
  - [package.json](./serverless-ai-practice/package.json) & [package-lock.json](./serverless-ai-practice/package-lock.json)
  - [tsconfig.json](./serverless-ai-practice/tsconfig.json)
  - [src/lambda_pipeline.ts](./serverless-ai-practice/src/lambda_pipeline.ts)
  - [src/monitoring.ts](./serverless-ai-practice/src/monitoring.ts)
  - [src/aws_ai_pipeline.ts](./serverless-ai-practice/src/aws_ai_pipeline.ts)
  - [src/warmup_course_schedule.ts](./serverless-ai-practice/src/warmup_course_schedule.ts)
  - [src/test_day14.test.ts](./serverless-ai-practice/src/test_day14.test.ts)

## Build & Run Tests

```powershell
Set-Location day-14/serverless-ai-practice
npm ci
npm run typecheck
npm run build
npm test
```
