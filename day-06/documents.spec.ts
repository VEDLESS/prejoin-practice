import { expect, it } from "vitest";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import docs from "../day-03/documents.json";
import { summarize as js } from "../day-03/summary.js";
import { summarize } from "../day-05/summary.ts";
import { scan } from "../day-05/files.ts";
import { scan as jsScan } from "../day-04/files.js";
import { parseDocument } from "./parse.ts";
it("matches both implementations on all 20 rows", () => {
  const rows = docs.map((x) => {
    const result = parseDocument(x);
    if (!result.ok) throw new Error(result.error);
    return result.value;
  });
  expect(rows).toHaveLength(20);
  expect(summarize(rows)).toEqual(js(rows));
  expect(summarize(rows).done).toHaveLength(13);
  expect(summarize(rows).byType.pdf).toHaveLength(10);
  expect(parseDocument(null).ok).toBe(false);
  expect(parseDocument({ ...rows[0], pages: -1 }).ok).toBe(false);
});
it("isolates malformed files", async () => {
  const dir = await mkdtemp(join(tmpdir(), "prejoin-"));
  try {
    await writeFile(join(dir, "bad.json"), "{");
    await writeFile(join(dir, "good.json"), "[]");
    for (const fn of [scan, jsScan])
      expect(await fn(dir)).toEqual({ total: 2, failed: ["bad.json"] });
  } finally {
    await rm(dir, { recursive: true });
  }
});
