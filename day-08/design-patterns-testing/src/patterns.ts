/**
 * Day 08 Design Patterns in TypeScript:
 * Factory, Strategy, Adapter, Observer (TypedEventBus), and Builder.
 */

// 1. Factory Pattern
export interface BlobStore {
  put(key: string, value: string): void;
  get(key: string): string | undefined;
}

export class MemoryBlobStore implements BlobStore {
  private readonly store = new Map<string, string>();

  put(key: string, value: string): void {
    this.store.set(key, value);
  }

  get(key: string): string | undefined {
    return this.store.get(key);
  }
}

export class PrefixedBlobStore implements BlobStore {
  private readonly inner: BlobStore;
  private readonly prefix: string;

  constructor(inner: BlobStore, prefix: string) {
    this.inner = inner;
    this.prefix = prefix;
  }

  put(key: string, value: string): void {
    this.inner.put(`${this.prefix}/${key}`, value);
  }

  get(key: string): string | undefined {
    return this.inner.get(`${this.prefix}/${key}`);
  }
}

export function createBlobStore(
  mode: "memory" | "prefixed",
  prefix = "default"
): BlobStore {
  const base = new MemoryBlobStore();
  return mode === "prefixed" ? new PrefixedBlobStore(base, prefix) : base;
}

// 2. Strategy Pattern
export interface RetryDelayStrategy {
  delayMs(attempt: number): number;
}

export class FixedDelayStrategy implements RetryDelayStrategy {
  private readonly ms: number;

  constructor(ms: number) {
    if (ms < 0) throw new RangeError("delay must be non-negative");
    this.ms = ms;
  }

  delayMs(_attempt: number): number {
    void _attempt;
    return this.ms;
  }
}

export class ExponentialBackoffStrategy implements RetryDelayStrategy {
  private readonly baseMs: number;

  constructor(baseMs: number) {
    if (baseMs <= 0) throw new RangeError("baseMs must be positive");
    this.baseMs = baseMs;
  }

  delayMs(attempt: number): number {
    return this.baseMs * 2 ** attempt;
  }
}

export function buildRetrySchedule(
  maxRetries: number,
  strategy: RetryDelayStrategy
): number[] {
  const schedule: number[] = [];
  for (let attempt = 0; attempt < maxRetries; attempt += 1) {
    schedule.push(strategy.delayMs(attempt));
  }
  return schedule;
}

// 3. Adapter Pattern
export interface LegacyMetricWriter {
  writeMetric(name: string, numericValue: number): void;
}

export interface TelemetryEvent {
  readonly metric: string;
  readonly value: number;
}

export interface TelemetrySink {
  record(event: TelemetryEvent): void;
}

export class LegacyMetricsAdapter implements TelemetrySink {
  private readonly legacy: LegacyMetricWriter;

  constructor(legacy: LegacyMetricWriter) {
    this.legacy = legacy;
  }

  record(event: TelemetryEvent): void {
    this.legacy.writeMetric(event.metric, event.value);
  }
}

// 4. Observer / Pub-Sub Pattern
export class TypedEventBus<TEvents extends Record<string, unknown>> {
  private readonly listeners = new Map<
    keyof TEvents,
    Set<(payload: never) => void>
  >();

  on<K extends keyof TEvents>(
    eventName: K,
    listener: (payload: TEvents[K]) => void
  ): () => void {
    const group =
      this.listeners.get(eventName) ?? new Set<(payload: never) => void>();
    group.add(listener as (payload: never) => void);
    this.listeners.set(eventName, group);

    return () => {
      group.delete(listener as (payload: never) => void);
    };
  }

  emit<K extends keyof TEvents>(eventName: K, payload: TEvents[K]): void {
    const group = this.listeners.get(eventName);
    if (!group) return;
    for (const listener of group) {
      (listener as (arg: TEvents[K]) => void)(payload);
    }
  }
}

// 5. Builder Pattern
export interface BuiltRequest {
  readonly method: "GET" | "POST" | "PUT" | "DELETE";
  readonly url: string;
  readonly headers: Readonly<Record<string, string>>;
  readonly body?: string;
}

export class HttpRequestBuilder {
  private methodValue: BuiltRequest["method"] = "GET";
  private urlValue = "";
  private readonly headersMap: Record<string, string> = {};
  private bodyValue: string | undefined;

  method(method: BuiltRequest["method"]): this {
    this.methodValue = method;
    return this;
  }

  url(url: string): this {
    this.urlValue = url.trim();
    return this;
  }

  header(name: string, value: string): this {
    this.headersMap[name] = value;
    return this;
  }

  body(payload: string): this {
    this.bodyValue = payload;
    return this;
  }

  build(): BuiltRequest {
    if (!this.urlValue) {
      throw new Error("url is required");
    }
    const built: BuiltRequest = {
      method: this.methodValue,
      url: this.urlValue,
      headers: Object.freeze({ ...this.headersMap }),
      ...(this.bodyValue !== undefined ? { body: this.bodyValue } : {}),
    };
    return Object.freeze(built);
  }
}
