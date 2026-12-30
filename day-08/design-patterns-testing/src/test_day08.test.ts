import assert from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";

import {
  buildRetrySchedule,
  createBlobStore,
  ExponentialBackoffStrategy,
  FixedDelayStrategy,
  HttpRequestBuilder,
  LegacyMetricsAdapter,
  TypedEventBus,
} from "./patterns.js";
import type { LegacyMetricWriter } from "./patterns.js";
import { maxSubArray } from "./warmup_max_subarray.js";

describe("Day 08 Design Patterns", () => {
  it("Factory creates isolated MemoryBlobStore and PrefixedBlobStore", () => {
    const plain = createBlobStore("memory");
    const prefixed = createBlobStore("prefixed", "revvity");

    plain.put("config.json", "{}");
    prefixed.put("config.json", '{"day":8}');

    assert.equal(plain.get("config.json"), "{}");
    assert.equal(prefixed.get("config.json"), '{"day":8}');
    assert.equal(prefixed.get("missing"), undefined);
  });

  it("Strategy computes fixed and exponential retry schedules", () => {
    assert.deepEqual(buildRetrySchedule(3, new FixedDelayStrategy(50)), [
      50,
      50,
      50,
    ]);
    assert.deepEqual(
      buildRetrySchedule(4, new ExponentialBackoffStrategy(25)),
      [25, 50, 100, 200]
    );
  });

  it("Adapter forwards TelemetrySink events to LegacyMetricWriter spy", () => {
    const writeMetricSpy = mock.fn<LegacyMetricWriter["writeMetric"]>();
    const legacyWriter: LegacyMetricWriter = { writeMetric: writeMetricSpy };
    const sink = new LegacyMetricsAdapter(legacyWriter);

    sink.record({ metric: "latency_ms", value: 42 });

    assert.equal(writeMetricSpy.mock.callCount(), 1);
    assert.deepEqual(writeMetricSpy.mock.calls[0]?.arguments, [
      "latency_ms",
      42,
    ]);
  });

  describe("Observer (TypedEventBus)", () => {
    let bus: TypedEventBus<{ "job:done": { id: string } }>;

    beforeEach(() => {
      bus = new TypedEventBus();
    });

    it("notifies active subscribers and stops after unsubscribe", () => {
      const listener = mock.fn<(payload: { id: string }) => void>();
      const unsubscribe = bus.on("job:done", listener);

      bus.emit("job:done", { id: "j1" });
      unsubscribe();
      bus.emit("job:done", { id: "j2" });

      assert.equal(listener.mock.callCount(), 1);
      assert.deepEqual(listener.mock.calls[0]?.arguments, [{ id: "j1" }]);
    });
  });

  it("Builder validates required URL and produces frozen BuiltRequest", () => {
    assert.throws(() => new HttpRequestBuilder().build(), {
      message: "url is required",
    });

    const request = new HttpRequestBuilder()
      .method("POST")
      .url("https://api.example.com/items")
      .header("Content-Type", "application/json")
      .body('{"ok":true}')
      .build();

    assert.equal(request.method, "POST");
    assert.equal(request.url, "https://api.example.com/items");
    assert.equal(request.headers["Content-Type"], "application/json");
    assert.equal(Object.isFrozen(request), true);
  });
});

describe("Day 08 Warm-Up: maxSubArray", () => {
  it("handles mixed, single-element, all-negative, and empty arrays", () => {
    assert.equal(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
    assert.equal(maxSubArray([5, 4, -1, 7, 8]), 23);
    assert.equal(maxSubArray([1]), 1);
    assert.equal(maxSubArray([-3, -1, -2]), -1);
    assert.throws(() => maxSubArray([]), RangeError);
  });
});
