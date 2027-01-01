import { expect, it, vi } from "vitest";
import { DocumentService, FakeCloudStorage, LocalStorage } from "./service.ts";
it.each([
  ["a.PDF", "PDF"],
  ["b.png", "Image"],
  ["c.txt", "Text"],
])("extracts %s", async (file, type) => {
  const storage = new FakeCloudStorage();
  await new DocumentService(storage).process("1", file);
  expect(storage.items.get("1")).toBe(type + ": " + file);
});
it("rejects unsupported input before saving", async () => {
  const save = vi.fn();
  await expect(
    new DocumentService({ save }).process("1", "a.zip"),
  ).rejects.toThrow("Unsupported");
  expect(save).not.toHaveBeenCalled();
});
it("propagates failed writes", async () => {
  const save = vi.fn().mockRejectedValue(new Error("disk full"));
  await expect(
    new DocumentService({ save }).process("1", "a.jpg"),
  ).rejects.toThrow("disk full");
  expect(save).toHaveBeenCalledWith("1", "Image: a.jpg");
});
it("rejects path traversal", async () => {
  await expect(new LocalStorage().save("../a", "text")).rejects.toThrow(
    "Invalid key",
  );
});
