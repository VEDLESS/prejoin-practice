import test from "node:test";
import assert from "node:assert/strict";

import {
  buildUserBadge,
  groupWordLengths,
  resolvePort,
  summarizeOrders,
  updateSettings,
} from "./essentials.js";
import { twoSum } from "./warmup_two_sum.js";

test("buildUserBadge formats nested destructuring with defaults", () => {
  const badge = buildUserBadge({
    name: "  Vedant Anasune ",
    role: "AI Engineering Intern",
    profile: { handle: "VEDLESS", active: true },
  });
  assert.equal(badge, "Vedant Anasune (@VEDLESS) - AI Engineering Intern [Active]");
  assert.equal(buildUserBadge({}), "Anonymous (@n/a) - Intern [Inactive]");
});

test("resolvePort uses nullish coalescing and preserves port 0", () => {
  assert.equal(resolvePort({ server: { port: 8080 } }), 8080);
  assert.equal(resolvePort({ server: { port: 0 } }), 0);
  assert.equal(resolvePort({}), 3000);
  assert.throws(() => resolvePort({ server: { port: -1 } }), RangeError);
});

test("updateSettings performs immutable nested merge", () => {
  const base = { theme: "light", flags: { strict: true, beta: false } };
  const updated = updateSettings(base, { theme: "dark", flags: { beta: true } });

  assert.deepEqual(updated, {
    theme: "dark",
    flags: { strict: true, beta: true },
  });
  assert.equal(base.theme, "light");
  assert.equal(base.flags.beta, false);
});

test("summarizeOrders filters, reduces, and deduplicates with Set", () => {
  const orders = [
    { id: 1, customerId: "c1", status: "completed", amount: 120.5 },
    { id: 2, customerId: "c2", status: "pending", amount: 900 },
    { id: 3, customerId: "c1", status: "completed", amount: 520.25 },
    { id: 4, customerId: "c3", status: "completed", amount: 100 },
  ];
  assert.deepEqual(summarizeOrders(orders), {
    completedCount: 3,
    totalRevenue: 740.75,
    uniqueCustomers: ["c1", "c3"],
    hasHighValueOrder: true,
  });
});

test("groupWordLengths groups trimmed words by length", () => {
  assert.deepEqual(groupWordLengths([" js ", "node", "es6", ""]), {
    2: ["js"],
    3: ["es6"],
    4: ["node"],
  });
});

test("twoSum solves standard, duplicate, negative, and missing-pair cases", () => {
  assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
  assert.deepEqual(twoSum([-3, 4, 3, 90], 0), [0, 2]);
  assert.equal(twoSum([1, 2, 3], 10), null);
});
