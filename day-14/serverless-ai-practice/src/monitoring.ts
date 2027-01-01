/**
 * Day 14 Monitoring & Observability:
 * Structured CloudWatch JSON logging with header redaction and alarm evaluation.
 */

const SENSITIVE_KEYS = new Set([
  "authorization",
  "x-api-key",
  "cookie",
  "password",
  "token",
]);

export function redactFields(
  fields: Readonly<Record<string, unknown>>
): Record<string, unknown> {
  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    sanitized[key] = SENSITIVE_KEYS.has(key.toLowerCase())
      ? "[REDACTED]"
      : value;
  }
  return sanitized;
}

export class StructuredLogger {
  private readonly service: string;
  readonly entries: Array<Record<string, unknown>> = [];

  constructor(service: string) {
    this.service = service;
  }

  log(
    level: "INFO" | "WARN" | "ERROR",
    message: string,
    context: Readonly<Record<string, unknown>> = {}
  ): string {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      service: this.service,
      message,
      ...redactFields(context),
    };
    this.entries.push(entry);
    return JSON.stringify(entry);
  }
}

export interface MetricSample {
  readonly totalRequests: number;
  readonly errorCount: number;
  readonly latenciesMs: readonly number[];
}

export interface AlarmThresholds {
  readonly maxErrorRate: number;
  readonly maxP95LatencyMs: number;
}

export function computePercentile(
  values: readonly number[],
  percentile: number
): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(
    sorted.length - 1,
    Math.ceil((percentile / 100) * sorted.length) - 1
  );
  return sorted[Math.max(0, index)]!;
}

export function evaluateCloudWatchAlarm(
  sample: MetricSample,
  thresholds: AlarmThresholds
): {
  readonly state: "OK" | "ALARM";
  readonly errorRate: number;
  readonly p95LatencyMs: number;
  readonly reasons: string[];
} {
  const errorRate =
    sample.totalRequests === 0 ? 0 : sample.errorCount / sample.totalRequests;
  const p95LatencyMs = computePercentile(sample.latenciesMs, 95);
  const reasons: string[] = [];

  if (errorRate > thresholds.maxErrorRate) {
    reasons.push(`errorRate ${errorRate.toFixed(3)} > ${thresholds.maxErrorRate}`);
  }
  if (p95LatencyMs > thresholds.maxP95LatencyMs) {
    reasons.push(
      `p95LatencyMs ${p95LatencyMs} > ${thresholds.maxP95LatencyMs}`
    );
  }

  return {
    state: reasons.length > 0 ? "ALARM" : "OK",
    errorRate: Number(errorRate.toFixed(4)),
    p95LatencyMs,
    reasons,
  };
}
