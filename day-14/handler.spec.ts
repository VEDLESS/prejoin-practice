import { expect, it, vi } from "vitest";
import event from "./event.json";
import { createHandler, parseMessage } from "./handler.ts";
it("deduplicates by document version and reports only bad records", async () => {
  const process = vi.fn().mockResolvedValue(undefined);
  const handler = createHandler(process);
  expect(await handler(event)).toEqual({
    batchItemFailures: [{ itemIdentifier: "c" }],
  });
  await handler(event);
  expect(process).toHaveBeenCalledTimes(1);
  expect(() => parseMessage("{}")).toThrow();
});
it("allows retry after an unsuccessful write", async () => {
  const work = vi
    .fn()
    .mockRejectedValueOnce(Error("busy"))
    .mockResolvedValue(undefined);
  const handle = createHandler(work);
  const batch = { Records: event.Records.slice(0, 1) };
  expect((await handle(batch)).batchItemFailures).toHaveLength(1);
  expect((await handle(batch)).batchItemFailures).toHaveLength(0);
});
