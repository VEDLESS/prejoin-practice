import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  analyzeUploadedDocument,
  selectAwsAiService,
} from "./aws_ai_pipeline.js";
import type { DocumentAiClients } from "./aws_ai_pipeline.js";
import { handleSqsBatch } from "./lambda_pipeline.js";
import type { SqsRecord } from "./lambda_pipeline.js";
import {
  evaluateCloudWatchAlarm,
  StructuredLogger,
} from "./monitoring.js";
import { canFinish } from "./warmup_course_schedule.js";

describe("Day 14 Serverless, Monitoring & AWS AI Pipeline", () => {
  it("handles SQS partial batch failures, idempotency, and DLQ routing", async () => {
    const processedIds = new Set<string>(["msg-already-done"]);
    const records: SqsRecord[] = [
      {
        messageId: "msg-already-done",
        approximateReceiveCount: 1,
        correlationId: "corr-0",
        body: { bucket: "prep", key: "old.pdf" },
      },
      {
        messageId: "msg-ok",
        approximateReceiveCount: 1,
        correlationId: "corr-1",
        body: { bucket: "prep", key: "good.pdf" },
      },
      {
        messageId: "msg-retry",
        approximateReceiveCount: 1,
        correlationId: "corr-2",
        body: { bucket: "prep", key: "transient.pdf" },
      },
      {
        messageId: "msg-dlq",
        approximateReceiveCount: 3,
        correlationId: "corr-3",
        body: { bucket: "prep", key: "poison.pdf" },
      },
    ];

    const calls: string[] = [];
    const response = await handleSqsBatch(
      records,
      async (rec) => {
        calls.push(rec.messageId);
        if (rec.body.key !== "good.pdf") {
          throw new Error("Transient parse error");
        }
      },
      { processedIds, maxReceiveCount: 3 }
    );

    assert.deepEqual(calls, ["msg-ok", "msg-retry", "msg-dlq"]);
    assert.deepEqual(response.batchItemFailures, [{ itemIdentifier: "msg-retry" }]);
    assert.deepEqual(response.dlqMessages, ["msg-dlq"]);
    assert.deepEqual(
      response.emittedEvents.map((e) => `${e.detailType}:${e.key}`),
      ["DocumentProcessed:good.pdf", "DocumentMovedToDlq:poison.pdf"]
    );
  });

  it("logs structured JSON with secret redaction and evaluates CloudWatch alarms", () => {
    const logger = new StructuredLogger("doc-worker");
    const jsonLine = logger.log("INFO", "Processed request", {
      correlationId: "corr-99",
      authorization: "Bearer secret-token",
      durationMs: 120,
    });

    const parsed = JSON.parse(jsonLine) as Record<string, unknown>;
    assert.equal(parsed.service, "doc-worker");
    assert.equal(parsed.authorization, "[REDACTED]");
    assert.equal(parsed.durationMs, 120);

    const healthy = evaluateCloudWatchAlarm(
      { totalRequests: 100, errorCount: 1, latenciesMs: [20, 40, 80, 120, 200] },
      { maxErrorRate: 0.05, maxP95LatencyMs: 500 }
    );
    assert.equal(healthy.state, "OK");

    const breached = evaluateCloudWatchAlarm(
      { totalRequests: 10, errorCount: 2, latenciesMs: [100, 300, 650] },
      { maxErrorRate: 0.05, maxP95LatencyMs: 500 }
    );
    assert.equal(breached.state, "ALARM");
    assert.equal(breached.reasons.length, 2);
  });

  it("orchestrates Textract -> Comprehend + Bedrock AI document pipeline", async () => {
    assert.equal(selectAwsAiService("llm-generation"), "Amazon Bedrock");
    assert.equal(selectAwsAiService("pdf-ocr"), "Amazon Textract");
    assert.equal(selectAwsAiService("sentiment-pii"), "Amazon Comprehend");
    assert.equal(selectAwsAiService("image-labels"), "Amazon Rekognition");

    const fakeClients: DocumentAiClients = {
      async extractText() {
        return " Assay results passed all quality checks cleanly. ";
      },
      async detectSentiment() {
        return "POSITIVE";
      },
      async summarizeWithBedrock(_prompt, modelId) {
        return `[${modelId}] Assay passed QC.`;
      },
    };

    const result = await analyzeUploadedDocument(
      "revvity-prep",
      "uploads/assay.pdf",
      fakeClients
    );
    assert.equal(result.s3Uri, "s3://revvity-prep/uploads/assay.pdf");
    assert.equal(result.sentiment, "POSITIVE");
    assert.match(result.summary, /Assay passed QC/);
  });
});

describe("Day 14 Warm-Up: canFinish (Course Schedule)", () => {
  it("detects valid DAGs, cycles, self-loops, and disconnected graphs", () => {
    assert.equal(canFinish(2, [[1, 0]]), true);
    assert.equal(
      canFinish(2, [
        [1, 0],
        [0, 1],
      ]),
      false
    );
    assert.equal(
      canFinish(4, [
        [1, 0],
        [2, 0],
        [3, 1],
        [3, 2],
      ]),
      true
    );
    assert.equal(canFinish(3, [[1, 1]]), false);
    assert.equal(canFinish(3, []), true);
  });
});
