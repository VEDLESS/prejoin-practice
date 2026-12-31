import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { after, before, describe, it } from "node:test";

import { createAppServer, loadConfig } from "./server.js";
import { groupAnagrams } from "./warmup_group_anagrams.js";

describe("Day 11 Containerizable Service & Docker Manifests", () => {
  let server: Server;
  let baseUrl = "";

  before(async () => {
    const config = loadConfig({ PORT: "0", APP_ENV: "test" });
    server = createAppServer(config);
    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve());
    });
    const addr = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  after(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it("responds 200 OK on /health and /info and 404 on unknown routes", async () => {
    const healthRes = await fetch(`${baseUrl}/health`);
    assert.equal(healthRes.status, 200);
    const health = (await healthRes.json()) as { status: string; service: string };
    assert.equal(health.status, "ok");
    assert.equal(health.service, "revvity-prep-api");

    const infoRes = await fetch(`${baseUrl}/info`);
    assert.equal(infoRes.status, 200);
    const info = (await infoRes.json()) as { env: string };
    assert.equal(info.env, "test");

    const missRes = await fetch(`${baseUrl}/missing`);
    assert.equal(missRes.status, 404);
  });

  it("Dockerfile follows multi-stage, non-root, and healthcheck best practices", async () => {
    const dockerfile = await readFile(path.resolve("Dockerfile"), "utf8");
    assert.match(dockerfile, /AS builder/);
    assert.match(dockerfile, /AS runner/);
    assert.match(dockerfile, /USER node/);
    assert.match(dockerfile, /HEALTHCHECK/);
    assert.match(dockerfile, /npm ci --omit=dev/);

    const dockerignore = await readFile(path.resolve(".dockerignore"), "utf8");
    assert.match(dockerignore, /^node_modules$/m);
    assert.match(dockerignore, /^\.env$/m);
    assert.match(dockerignore, /^dist$/m);
  });
});

describe("Day 11 Warm-Up: groupAnagrams", () => {
  it("groups anagrams together and handles single/empty strings", () => {
    const normalize = (groups: string[][]): string[][] =>
      groups.map((g) => [...g].sort()).sort((a, b) => a[0]!.localeCompare(b[0]!));

    assert.deepEqual(
      normalize(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])),
      normalize([["bat"], ["nat", "tan"], ["ate", "eat", "tea"]])
    );
    assert.deepEqual(groupAnagrams([""]), [[""]]);
    assert.deepEqual(groupAnagrams(["a"]), [["a"]]);
  });
});
