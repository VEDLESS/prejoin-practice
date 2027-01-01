import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { after, before, describe, it } from "node:test";

import { ApiError, TaskApiClient } from "./api_client.js";
import { createRestServer } from "./rest_server.js";
import { mergeIntervals } from "./warmup_merge_intervals.js";

describe("Day 09 REST Server & TaskApiClient", () => {
  let server: Server;
  let client: TaskApiClient;

  before(async () => {
    server = createRestServer();
    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve());
    });
    const address = server.address() as AddressInfo;
    client = new TaskApiClient({
      baseUrl: `http://127.0.0.1:${address.port}`,
      timeoutMs: 1000,
      maxRetries: 2,
      retryDelayMs: 5,
    });
  });

  after(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it("supports full CRUD lifecycle (POST -> GET -> PATCH -> DELETE)", async () => {
    const created = await client.createTask({ title: "Learn HTTP status codes" });
    assert.equal(created.id, 1);
    assert.equal(created.status, "todo");

    const fetched = await client.getTask(1);
    assert.equal(fetched.title, "Learn HTTP status codes");

    const updated = await client.updateTask(1, { status: "done" });
    assert.equal(updated.status, "done");

    const filtered = await client.listTasks("done");
    assert.equal(filtered.items.length, 1);

    await client.deleteTask(1);
    await assert.rejects(
      () => client.getTask(1),
      (err: unknown) => err instanceof ApiError && err.status === 404
    );
  });

  it("throws ApiError on 400 validation errors without retrying", async () => {
    await assert.rejects(
      () => client.createTask({ title: "   " }),
      (err: unknown) =>
        err instanceof ApiError &&
        err.status === 400 &&
        err.message === "title is required"
    );
  });

  it("keeps the original task when the second field fails validation", async () => {
    const original = await client.createTask({ title: "Before" });
    const response = await fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}/api/tasks/${original.id}`, {
      method: "PATCH",
      body: JSON.stringify({ title: "After", status: "oops" }),
    });
    assert.equal(response.status, 400);
    assert.deepEqual(await client.getTask(original.id), original);
  });

  it("retries transient 503 responses until /api/unstable recovers", async () => {
    const health = await client.getUnstableHealth();
    assert.deepEqual(health, { status: "healthy", attempt: 3 });
  });

  it("aborts slow responses exceeding client timeoutMs", async () => {
    const address = server.address() as AddressInfo;
    const noRetryClient = new TaskApiClient({
      baseUrl: `http://127.0.0.1:${address.port}`,
      maxRetries: 0,
    });

    await assert.rejects(
      () => noRetryClient.getSlowEndpoint(60, 10),
      (err: unknown) => err instanceof Error && err.name === "AbortError"
    );
  });
});

describe("Day 09 Warm-Up: mergeIntervals", () => {
  it("merges overlapping, touching, nested, unsorted, and empty intervals", () => {
    assert.deepEqual(
      mergeIntervals([
        [1, 3],
        [2, 6],
        [8, 10],
        [15, 18],
      ]),
      [
        [1, 6],
        [8, 10],
        [15, 18],
      ]
    );
    assert.deepEqual(
      mergeIntervals([
        [4, 5],
        [1, 4],
      ]),
      [[1, 5]]
    );
    assert.deepEqual(
      mergeIntervals([
        [1, 4],
        [2, 3],
      ]),
      [[1, 4]]
    );
    assert.deepEqual(mergeIntervals([]), []);
  });
});
