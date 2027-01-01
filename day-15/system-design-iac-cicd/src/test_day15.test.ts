import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";

import {
  TokenBucketRateLimiter,
  TtlLruCache,
} from "./rate_limiter_and_cache.js";
import { LRUCache } from "./warmup_lru_cache.js";

describe("Day 15 System Design, Terraform IaC & CI/CD", () => {
  it("TokenBucketRateLimiter enforces burst limits and refills over time", () => {
    let clockMs = 1000;
    const limiter = new TokenBucketRateLimiter({
      capacity: 2,
      refillPerSecond: 1,
      nowFn: () => clockMs,
    });

    assert.equal(limiter.allowRequest("client-a"), true);
    assert.equal(limiter.allowRequest("client-a"), true);
    assert.equal(limiter.allowRequest("client-a"), false);

    clockMs += 1000;
    assert.equal(limiter.allowRequest("client-a"), true);
    assert.equal(limiter.allowRequest("client-a"), false);
  });

  it("TtlLruCache expires stale entries and evicts least-recently-used keys", () => {
    let clockMs = 0;
    const cache = new TtlLruCache<string, string>({
      capacity: 2,
      ttlMs: 500,
      nowFn: () => clockMs,
    });

    cache.set("k1", "v1");
    cache.set("k2", "v2");
    assert.equal(cache.get("k1"), "v1"); // k1 becomes most recent; k2 is LRU

    cache.set("k3", "v3"); // evicts k2
    assert.equal(cache.get("k2"), undefined);
    assert.equal(cache.get("k1"), "v1");

    clockMs = 500;
    assert.equal(cache.get("k1"), undefined); // expired at 500ms
  });

  it("Terraform IaC and CI workflow enforce security and pipeline gates", async () => {
    const tfMain = await readFile(path.resolve("terraform/main.tf"), "utf8");
    assert.match(tfMain, /sse_algorithm\s*=\s*"AES256"/);
    assert.match(tfMain, /block_public_acls\s*=\s*true/);
    assert.match(tfMain, /block_public_policy\s*=\s*true/);
    assert.match(tfMain, /redrive_policy/);
    assert.match(tfMain, /maxReceiveCount\s*=\s*3/);

    const ciYml = await readFile(
      path.resolve("ci/github-actions-ci.yml"),
      "utf8"
    );
    assert.match(ciYml, /npm ci/);
    assert.match(ciYml, /npm run typecheck/);
    assert.match(ciYml, /npm run build/);
    assert.match(ciYml, /npm test/);
  });
});

describe("Day 15 Warm-Up: LRUCache", () => {
  it("supports O(1) get/put with LRU eviction and key updates", () => {
    const lru = new LRUCache(2);
    lru.put(1, 1);
    lru.put(2, 2);
    assert.equal(lru.get(1), 1);

    lru.put(3, 3); // evicts key 2
    assert.equal(lru.get(2), -1);

    lru.put(4, 4); // evicts key 1
    assert.equal(lru.get(1), -1);
    assert.equal(lru.get(3), 3);
    assert.equal(lru.get(4), 4);

    lru.put(4, 40);
    assert.equal(lru.get(4), 40);
  });
});
