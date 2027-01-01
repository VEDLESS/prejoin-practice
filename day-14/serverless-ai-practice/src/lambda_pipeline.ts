/**
 * Day 14 Serverless & Event-Driven Design:
 * SQS-triggered Lambda partial batch failure handling, idempotency,
 * Dead-Letter Queue (DLQ) routing, and EventBridge event envelopes.
 */

export interface SqsRecord {
  readonly messageId: string;
  readonly approximateReceiveCount: number;
  readonly correlationId: string;
  readonly body: {
    readonly bucket: string;
    readonly key: string;
  };
}

export interface BatchResponse {
  readonly batchItemFailures: Array<{ itemIdentifier: string }>;
  readonly dlqMessages: string[];
  readonly emittedEvents: Array<{
    readonly detailType: "DocumentProcessed" | "DocumentMovedToDlq";
    readonly correlationId: string;
    readonly key: string;
  }>;
}

export async function handleSqsBatch(
  records: readonly SqsRecord[],
  processor: (record: SqsRecord) => Promise<void>,
  options: {
    readonly processedIds: Set<string>;
    readonly maxReceiveCount?: number;
  }
): Promise<BatchResponse> {
  const maxReceiveCount = options.maxReceiveCount ?? 3;
  const batchItemFailures: Array<{ itemIdentifier: string }> = [];
  const dlqMessages: string[] = [];
  const emittedEvents: BatchResponse["emittedEvents"] = [];

  for (const record of records) {
    if (options.processedIds.has(record.messageId)) {
      continue;
    }

    try {
      await processor(record);
      options.processedIds.add(record.messageId);
      emittedEvents.push({
        detailType: "DocumentProcessed",
        correlationId: record.correlationId,
        key: record.body.key,
      });
    } catch {
      if (record.approximateReceiveCount >= maxReceiveCount) {
        dlqMessages.push(record.messageId);
        emittedEvents.push({
          detailType: "DocumentMovedToDlq",
          correlationId: record.correlationId,
          key: record.body.key,
        });
      } else {
        batchItemFailures.push({ itemIdentifier: record.messageId });
      }
    }
  }

  return { batchItemFailures, dlqMessages, emittedEvents };
}
