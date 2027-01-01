type Batch = { Records: { messageId: string; body: string }[] };
export function parseMessage(body: string) {
  const data: unknown = JSON.parse(body);
  if (
    !data ||
    typeof data !== "object" ||
    !("documentId" in data) ||
    !("version" in data) ||
    typeof data.documentId !== "string" ||
    !data.documentId.trim() ||
    typeof data.version !== "string" ||
    !data.version.trim()
  )
    throw Error("Invalid document event");
  return { documentId: data.documentId, version: data.version };
}
// Standard SQS queue with ReportBatchItemFailures. Local simulation only.
export function createHandler(
  processDocument: (doc: ReturnType<typeof parseMessage>) => Promise<void>,
) {
  const completed = new Set<string>();
  return async (event: Batch) => {
    const batchItemFailures: { itemIdentifier: string }[] = [];
    for (const record of event.Records) {
      try {
        const doc = parseMessage(record.body);
        const key = JSON.stringify([doc.documentId, doc.version]);
        if (completed.has(key)) continue;
        await processDocument(doc);
        completed.add(key);
      } catch {
        batchItemFailures.push({ itemIdentifier: record.messageId });
      }
    }
    return { batchItemFailures };
  };
}
export const handler = createHandler(async (doc) => {
  console.log("Processed document version", doc.version);
});
