import assert from "node:assert/strict";
import test from "node:test";

import {
  applyUserPatch,
  assertNonEmptyString,
  DEFAULT_TOOLING_CONFIG,
  isPlainRecord,
  pickFields,
  pluck,
  toPublicProfile,
} from "./intermediate_ts.js";
import type { NullableFields, ToolingConfig, UserAccount } from "./intermediate_ts.js";
import { isAnagram } from "./warmup_valid_anagram.js";

test("toPublicProfile and applyUserPatch omit sensitive fields and avoid mutation", () => {
  const original: UserAccount = {
    id: 101,
    name: "Vedant",
    email: "vedant@example.com",
    role: "intern",
    passwordHash: "hashed-secret",
  };

  const publicProfile = toPublicProfile(original);
  assert.deepEqual(publicProfile, {
    id: 101,
    name: "Vedant",
    email: "vedant@example.com",
    role: "intern",
  });
  assert.equal("passwordHash" in publicProfile, false);

  const patched = applyUserPatch(original, { role: "mentor" });
  assert.equal(patched.role, "mentor");
  assert.equal(original.role, "intern");
});

test("pluck and pickFields enforce keyof constraints", () => {
  const config: ToolingConfig = DEFAULT_TOOLING_CONFIG;
  assert.equal(config.outDir, "dist");

  const records = [
    { id: 1, title: "Day 05", done: true },
    { id: 2, title: "Day 06", done: true },
  ];

  assert.deepEqual(pluck(records, "title"), ["Day 05", "Day 06"]);
  assert.deepEqual(pickFields(records[0]!, ["id", "done"]), { id: 1, done: true });
});

test("type guards, assertion functions, and mapped NullableFields work", () => {
  assert.equal(isPlainRecord({ ok: true }), true);
  assert.equal(isPlainRecord([1, 2]), false);
  assert.equal(isPlainRecord(null), false);

  const nullableSample: NullableFields<{ name: string; score: number }> = {
    name: null,
    score: 95,
  };
  assert.equal(nullableSample.name, null);
  assert.equal(nullableSample.score, 95);

  const candidate: unknown = "revvity";
  assertNonEmptyString(candidate, "company");
  assert.equal(candidate.toUpperCase(), "REVVITY");
  assert.throws(() => assertNonEmptyString("   ", "company"), TypeError);
});

test("isAnagram handles valid anagrams, mismatches, lengths, and empty strings", () => {
  assert.equal(isAnagram("anagram", "nagaram"), true);
  assert.equal(isAnagram("rat", "car"), false);
  assert.equal(isAnagram("ab", "a"), false);
  assert.equal(isAnagram("", ""), true);
  assert.equal(isAnagram("aacc", "ccac"), false);
});
