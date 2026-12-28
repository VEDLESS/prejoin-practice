import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import {
  retryWithBackoff,
  runAllSettledSummary,
  traceEventLoopOrder,
  withTimeout,
} from "./async_patterns.js";
import {
  readJsonConfig,
  summarizeTextDirectory,
  TaskRunner,
  writeJsonConfig,
} from "./node_fundamentals.js";
import { isValidParentheses } from "./warmup_valid_parentheses.js";

test("traceEventLoopOrder runs sync, then microtasks, then macrotasks", async () => {
  const order = await traceEventLoopOrder();
  assert.deepEqual(order, [
    "sync-1",
    "sync-2",
    "microtask-1",
    "microtask-2",
    "macrotask-1",
  ]);
});

test("retryWithBackoff retries transient failures and stops after maxRetries", async () => {
  let attempts = 0;
  const value = await retryWithBackoff(
    async () => {
      attempts += 1;
      if (attempts < 3) {
        throw new Error(`fail-${attempts}`);
      }
      return "recovered";
    },
    { maxRetries: 2, baseDelayMs: 2 }
  );
  assert.equal(value, "recovered");
  assert.equal(attempts, 3);

  await assert.rejects(
    () =>
      retryWithBackoff(
        async () => {
          throw new Error("permanent failure");
        },
        { maxRetries: 1, baseDelayMs: 2 }
      ),
    { message: "permanent failure" }
  );
});

test("withTimeout resolves fast promises and rejects slow ones", async () => {
  const ok = await withTimeout(Promise.resolve(42), 50);
  assert.equal(ok, 42);

  await assert.rejects(
    () => withTimeout(delay(40, "late"), 5, "Timed out after 5ms"),
    { message: "Timed out after 5ms" }
  );
});

test("runAllSettledSummary separates fulfilled and rejected tasks", async () => {
  const summary = await runAllSettledSummary([
    async () => "a",
    async () => {
      throw new Error("boom");
    },
    async () => "b",
  ]);

  assert.deepEqual(summary, {
    fulfilled: ["a", "b"],
    rejected: ["boom"],
  });
});

test("fs/promises config helpers and concurrent directory summary work", async () => {
  const tempRoot = await mkdtemp(path.join(os.tmpdir(), "day04-node-"));
  try {
    const configPath = path.join(tempRoot, "nested", "config.json");
    await writeJsonConfig(configPath, { service: "prep", port: 3000 });
    assert.deepEqual(await readJsonConfig(configPath), { service: "prep", port: 3000 });

    await writeFile(path.join(tempRoot, "alpha.txt"), "one\ntwo\n", "utf8");
    await writeFile(path.join(tempRoot, "beta.txt"), "single", "utf8");
    await writeFile(path.join(tempRoot, "ignore.md"), "# ignored", "utf8");

    const summary = await summarizeTextDirectory(tempRoot, ".txt");
    assert.deepEqual(summary, [
      { fileName: "alpha.txt", lines: 2, bytes: 8 },
      { fileName: "beta.txt", lines: 1, bytes: 6 },
    ]);
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
});

test("TaskRunner emits lifecycle events on completion and failure", async () => {
  const runner = new TaskRunner();
  const events = [];

  runner.on("task:started", ({ taskName }) => events.push(`start:${taskName}`));
  runner.on("task:completed", ({ taskName }) => events.push(`done:${taskName}`));
  runner.on("task:failed", ({ taskName }) => events.push(`fail:${taskName}`));

  const out = await runner.run("job-1", async () => "ok");
  assert.equal(out, "ok");

  await assert.rejects(
    () =>
      runner.run("job-2", async () => {
        throw new Error("bad");
      }),
    { message: "bad" }
  );

  assert.deepEqual(events, [
    "start:job-1",
    "done:job-1",
    "start:job-2",
    "fail:job-2",
  ]);
});

test("isValidParentheses validates balanced, nested, and invalid inputs", () => {
  assert.equal(isValidParentheses(""), true);
  assert.equal(isValidParentheses("()[]{}"), true);
  assert.equal(isValidParentheses("([{}])"), true);
  assert.equal(isValidParentheses("(]"), false);
  assert.equal(isValidParentheses("([)]"), false);
  assert.equal(isValidParentheses("("), false);
  assert.equal(isValidParentheses("(("), false);
});
