# System Design: AI-Assisted Document Processing Platform

## 1. Functional & Non-Functional Requirements

- **Functional:** Users upload PDF/image documents via presigned S3 URLs, trigger asynchronous OCR + LLM summarization, and query status/results through a REST API and React dashboard.
- **Non-Functional:** Low API latency (`p95 < 300ms` for metadata reads), graceful backpressure under upload spikes, at-least-once idempotent processing, least-privilege IAM, and observable errors/alarms.

## 2. High-Level Architecture

```text
React + Tailwind Client
  │
  ▼  HTTPS
API Gateway / Load Balancer (Rate Limiting + Auth)
  │
  ├──► REST API (ECS Fargate / Lambda) ──► Redis / TTL Cache (Hot Reads)
  │        │                                     │
  │        ├─────────────────────────────────────▼
  │        │                              PostgreSQL (RDS) / DynamoDB
  │        ▼
  └──► Amazon S3 (Encrypted Uploads)
           │  S3 ObjectCreated Event
           ▼
       Amazon SQS (+ DLQ)
           │  Partial Batch Failure + Idempotency
           ▼
       AWS Lambda Worker ──► Textract (OCR) ──► Comprehend + Bedrock (LLM)
           │
           ▼
       CloudWatch Logs (JSON, Redacted) + Alarms
```

## 3. Key Trade-Offs

- **Async Queue (`S3 -> SQS -> Lambda`) vs. Synchronous API Processing:** Decoupling slow OCR/LLM inference behind SQS keeps upload responses fast, absorbs burst traffic, and isolates failures in a Dead-Letter Queue.
- **S3 + RDS/DynamoDB Split:** Large document binaries stay in encrypted S3 buckets with lifecycle tiering (`STANDARD` -> `STANDARD_IA` -> `GLACIER_IR`), while metadata and processing state live in DynamoDB/RDS.
- **Token Bucket Rate Limiting + TTL/LRU Caching:** Protects upstream Bedrock/RDS capacity from sudden spikes while serving repeated read queries from memory.
