# Day 14 – Serverless, Event-Driven Design, Monitoring & AWS AI Services

## Date

- **Completion date:** 1 January 2027
- **Completion status:** Completed
- **Folder overview:** [README.md](./README.md)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Learning Objectives

- Design event-driven serverless pipelines using S3 -> SQS -> AWS Lambda with **partial batch failure** handling (`batchItemFailures`), idempotency keys, Dead-Letter Queues (DLQs), and EventBridge event envelopes.
- Implement structured JSON logging with sensitive-field redaction and CloudWatch alarm threshold evaluation (error rate and p95 latency).
- Orchestrate AWS AI services (**Amazon Textract**, **Amazon Comprehend**, **Amazon Bedrock**, **Amazon Rekognition**) behind clean TypeScript interfaces.
- Solve and test the Day 14 daily coding warm-up problem (`Course Schedule`).

## Concepts Learned

- **SQS Partial Batch Responses & Idempotency:** Returning `{ batchItemFailures: [{ itemIdentifier: messageId }] }` prevents SQS from re-delivering messages that already succeeded in the same batch, while tracking `processedIds` prevents duplicate side effects under at-least-once delivery.
- **Dead-Letter Queues (DLQs):** Once `approximateReceiveCount >= maxReceiveCount`, poison messages stop looping and are routed to a DLQ (`DocumentMovedToDlq` event) for inspection and replay.
- **Structured Logging & Alarms:** Emitting JSON log lines with `timestamp`, `level`, `service`, and `correlationId`—while redacting keys like `authorization`, `x-api-key`, `token`, and `password`—keeps logs searchable and safe. Monitoring `errorRate` and `p95LatencyMs` triggers `ALARM` states before silent failures compound.
- **AWS AI Service Selection:**
  - `Amazon Textract`: extracts text, tables, and forms from scanned PDFs/documents.
  - `Amazon Comprehend`: extracts entities, sentiment, and PII from text.
  - `Amazon Bedrock`: runs foundation models (summarization, structured extraction, embeddings) via a unified API.
  - `Amazon Rekognition`: analyzes images and video frames.

## Practical Exercises

Implemented, compiled, and tested in `day-14/serverless-ai-practice/`:

1. [package.json](./serverless-ai-practice/package.json) & [package-lock.json](./serverless-ai-practice/package-lock.json) — Scripts for `typecheck`, `build`, and `test`.
2. [tsconfig.json](./serverless-ai-practice/tsconfig.json) — Strict compilation (`src/` -> `dist/`).
3. [src/lambda_pipeline.ts](./serverless-ai-practice/src/lambda_pipeline.ts) — `handleSqsBatch` supporting partial batch failure reporting, idempotent skipping, DLQ threshold routing, and event emission.
4. [src/monitoring.ts](./serverless-ai-practice/src/monitoring.ts) — `StructuredLogger` with secret redaction (`redactFields`), `computePercentile`, and `evaluateCloudWatchAlarm`.
5. [src/aws_ai_pipeline.ts](./serverless-ai-practice/src/aws_ai_pipeline.ts) — `selectAwsAiService` and `analyzeUploadedDocument` (`Textract` -> concurrent `Comprehend` + `Bedrock`).
6. [src/warmup_course_schedule.ts](./serverless-ai-practice/src/warmup_course_schedule.ts) — Implements `canFinish` (`Course Schedule`).
7. [src/test_day14.test.ts](./serverless-ai-practice/src/test_day14.test.ts) — 4 tests verifying SQS batch/DLQ handling, JSON log redaction & alarms, AWS AI orchestration, and `canFinish`.

## Commands or Code Practised

```powershell
git switch -c feat/day-14-serverless-ai
npm install --save-dev typescript @types/node
npm run typecheck
npm run build
npm test
git add day-14/serverless-ai-practice/
git commit -m "feat: add day 14 serverless sqs, monitoring, aws ai pipeline, and course schedule warmup"
git switch main
git merge --no-ff feat/day-14-serverless-ai -m "merge: integrate day 14 serverless, monitoring, and ai branch"
git branch -d feat/day-14-serverless-ai
```

Verified `npm run typecheck`, `npm run build`, and `npm test` output (`Node.js v26.14.0`):

```text
> day-14-serverless-ai@1.0.0 typecheck
> tsc --noEmit

> day-14-serverless-ai@1.0.0 build
> tsc

> day-14-serverless-ai@1.0.0 test
> node --test --test-reporter=spec dist/test_day14.test.js

▶ Day 14 Serverless, Monitoring & AWS AI Pipeline
  ✔ handles SQS partial batch failures, idempotency, and DLQ routing (2.5309ms)
  ✔ logs structured JSON with secret redaction and evaluates CloudWatch alarms (1.1828ms)
  ✔ orchestrates Textract -> Comprehend + Bedrock AI document pipeline (1.3579ms)
✔ Day 14 Serverless, Monitoring & AWS AI Pipeline (6.0449ms)
▶ Day 14 Warm-Up: canFinish (Course Schedule)
  ✔ detects valid DAGs, cycles, self-loops, and disconnected graphs (0.2429ms)
✔ Day 14 Warm-Up: canFinish (Course Schedule) (0.6753ms)
ℹ tests 4
ℹ suites 2
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 152.1943
```

## Daily Coding Warm-Up

- **Problem name:** Course Schedule
- **Problem link:** https://leetcode.com/problems/course-schedule/
- **Difficulty:** Medium
- **My initial approach:** Model prerequisites as a directed graph where `prereq -> course` is an edge; if any directed cycle exists, not all courses can be completed. Kahn's BFS topological sort processes all nodes whose prerequisites (`inDegree`) reach `0` and checks whether every node was visited.
- **Solution explanation:** Build `adjacency` lists (`prereq -> course`) and an `inDegree` count array of length `numCourses`. Seed a queue with all courses having `inDegree === 0`. Pop courses from the queue using an index cursor (`head`), increment `visited`, and decrement each neighbor's `inDegree`, pushing neighbors that reach `0`. Return `visited === numCourses`. Implemented in [src/warmup_course_schedule.ts](./serverless-ai-practice/src/warmup_course_schedule.ts).
- **Time complexity:** `O(V + E)` where `V = numCourses` and `E = prerequisites.length`.
- **Space complexity:** `O(V + E)` for the adjacency list, `inDegree` array, and BFS queue.
- **Edge cases:** Direct 2-node cycle (`[[1, 0], [0, 1]]` -> `false`), self-loop (`[[1, 1]]` -> `false`), diamond DAG (`true`), and empty prerequisites (`[]` -> `true`).
- **AI assistance used, if any:** Used Antigravity to scaffold the serverless SQS/monitoring/AI modules and test suite; reviewed partial batch failure semantics, redaction behavior, and Kahn's algorithm edge cases locally.

## Self-Check Questions

1. **Why is `ReportBatchItemFailures` important when Lambda consumes SQS batches?**
   - Without partial batch reporting, one failing message in a batch of 10 causes the entire batch to fail and be retried, reprocessing the 9 messages that already succeeded.

2. **Why must event-driven consumers be idempotent?**
   - SQS standard queues and EventBridge guarantee *at-least-once* delivery, meaning duplicate deliveries can occur; checking an idempotency store (`processedIds` / DynamoDB conditional write) guarantees each message produces side effects at most once.

3. **Why should `StructuredLogger` redact keys like `authorization` and `token` before serializing JSON?**
   - Logs are retained and shared across monitoring dashboards; redacting credentials at the logger boundary prevents accidental token exposure in CloudWatch Logs.

## Key Learning Insights (3–5)

1. **Running Comprehend and Bedrock in `Promise.all` cuts AI pipeline latency:** Once Textract extracts document text, independent downstream AI calls can run concurrently rather than sequentially.
2. **Routing exhausted messages to a DLQ isolates poison pills without blocking healthy queue throughput:** Messages hitting `maxReceiveCount` emit a `DocumentMovedToDlq` alert instead of cycling forever.
3. **Using a queue `head` index in Kahn's BFS avoids `Array.shift()`'s `O(n)` overhead:** Advancing `head += 1` keeps topological sorting strictly linear `O(V + E)`.
4. **Dependency injection (`DocumentAiClients`) keeps AI orchestration testable offline:** Injecting a fake client tests validation, `s3://` URI formatting, and parallel orchestration without live AWS credentials.

## Challenges Faced and Resolutions

1. **Testing AWS AI pipelines cleanly without AWS credentials or live endpoints:**
   - *Challenge:* No live AWS account or Bedrock/Textract credentials are configured locally.
   - *Resolution:* Defined a clean `DocumentAiClients` interface and tested full orchestration (`Textract -> Comprehend + Bedrock`) deterministically with an in-memory fake implementation.

## Topics to Revisit

- Complete Day 15 (**System Design, IaC, CI/CD & Final Review**), fill in the root `README.md` final self-assessment & key learnings, and review the full 15-day preparation plan ahead of joining Revvity on 4 January 2027.

## Completion Status

- [x] Day 14 completed (1 January 2027)

## Local handler limitations

The sample event is simplified. parseMessage throws on invalid input. The batch handler catches each failed record and returns its message ID for retry. A real standard SQS event source must enable ReportBatchItemFailures. The local Set only covers one running instance. Production workers would need a durable conditional claim per document and version, safe repeated writes, and recovery after interrupted processing.
