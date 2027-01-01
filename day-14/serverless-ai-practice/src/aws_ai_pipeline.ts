/**
 * Day 14 AWS AI Services Pipeline:
 * Orchestrates Amazon Textract (OCR), Amazon Comprehend (NLP/PII),
 * and Amazon Bedrock (LLM summarization) behind clean service abstractions.
 */

export type AwsAiService =
  | "Amazon Bedrock"
  | "Amazon Textract"
  | "Amazon Comprehend"
  | "Amazon Rekognition";

export interface DocumentAiClients {
  extractText(bucket: string, key: string): Promise<string>;
  detectSentiment(text: string): Promise<"POSITIVE" | "NEUTRAL" | "NEGATIVE">;
  summarizeWithBedrock(prompt: string, modelId: string): Promise<string>;
}

export interface DocumentAnalysisResult {
  readonly s3Uri: string;
  readonly extractedChars: number;
  readonly sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE";
  readonly summary: string;
  readonly modelId: string;
}

export function selectAwsAiService(
  task: "llm-generation" | "pdf-ocr" | "sentiment-pii" | "image-labels"
): AwsAiService {
  switch (task) {
    case "llm-generation":
      return "Amazon Bedrock";
    case "pdf-ocr":
      return "Amazon Textract";
    case "sentiment-pii":
      return "Amazon Comprehend";
    case "image-labels":
      return "Amazon Rekognition";
  }
}

export async function analyzeUploadedDocument(
  bucket: string,
  key: string,
  clients: DocumentAiClients,
  modelId = "anthropic.claude-3-5-sonnet"
): Promise<DocumentAnalysisResult> {
  const rawText = await clients.extractText(bucket, key);
  const cleaned = rawText.trim();
  if (!cleaned) {
    throw new Error(`No text extracted from s3://${bucket}/${key}`);
  }

  const [sentiment, summary] = await Promise.all([
    clients.detectSentiment(cleaned),
    clients.summarizeWithBedrock(
      `Summarize key findings in 2 sentences:\n\n${cleaned}`,
      modelId
    ),
  ]);

  return {
    s3Uri: `s3://${bucket}/${key}`,
    extractedChars: cleaned.length,
    sentiment,
    summary,
    modelId,
  };
}
