import assert from "node:assert/strict";
import test from "node:test";

import type { ApiResult, PreparationTask } from "./ts_basics.ts";
import {
  formatApiResult,
  formatCoordinate,
  normalizeInput,
  summarizeTaskStatuses,
  unwrapOrDefault,
} from "./ts_basics.ts";
import { maxProfit } from "./warmup_best_time_stock.ts";

test("summarizeTaskStatuses counts typed PreparationTask entries", () => {
  const tasks: PreparationTask[] = [
    { id: 1, title: "Setup", status: "done" },
    { id: 2, title: "Git", status: "done", notes: "Branching" },
    { id: 3, title: "TypeScript", status: "in_progress" },
    { id: 4, title: "React", status: "todo" },
  ];

  assert.deepEqual(summarizeTaskStatuses(tasks), {
    todo: 1,
    in_progress: 1,
    done: 2,
  });
});

test("formatApiResult and unwrapOrDefault narrow discriminated unions", () => {
  const success: ApiResult<number> = { ok: true, data: 42 };
  const failure: ApiResult<number> = { ok: false, error: "Not found" };

  assert.equal(
    formatApiResult(success, (n) => `#${n}`),
    "OK: #42"
  );
  assert.equal(
    formatApiResult(failure, (n) => `#${n}`),
    "ERROR: Not found"
  );
  assert.equal(unwrapOrDefault(success, 0), 42);
  assert.equal(unwrapOrDefault(failure, 0), 0);
});

test("formatCoordinate formats readonly numeric tuples", () => {
  assert.equal(formatCoordinate([19.076, 72.8777]), "(19.08, 72.88)");
});

test("normalizeInput narrows union and nullish types", () => {
  assert.equal(normalizeInput("  Revvity  "), "revvity");
  assert.equal(normalizeInput("   "), "empty");
  assert.equal(normalizeInput(12.345), "12.35");
  assert.equal(normalizeInput(Number.NaN), "invalid-number");
  assert.equal(normalizeInput(null), "empty");
  assert.equal(normalizeInput(undefined), "empty");
});

test("maxProfit handles rising, falling, single-day, and empty price arrays", () => {
  assert.equal(maxProfit([7, 1, 5, 3, 6, 4]), 5);
  assert.equal(maxProfit([7, 6, 4, 3, 1]), 0);
  assert.equal(maxProfit([5]), 0);
  assert.equal(maxProfit([]), 0);
  assert.equal(maxProfit([2, 4, 1, 7]), 6);
});
