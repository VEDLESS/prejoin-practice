export interface Document {
  id: number;
  type: "image" | "pdf";
  pages: number;
  status: "todo" | "done";
}
export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
export function parseDocument(json: unknown): Result<Document, string> {
  if (
    !json ||
    typeof json !== "object" ||
    !("id" in json) ||
    !("type" in json) ||
    !("pages" in json) ||
    !("status" in json)
  )
    return { ok: false, error: "Missing document fields" };
  const { id, type, pages, status } = json;
  if (
    typeof id !== "number" ||
    !Number.isSafeInteger(id) ||
    id < 1 ||
    typeof pages !== "number" ||
    !Number.isSafeInteger(pages) ||
    pages < 1 ||
    (status !== "done" && status !== "todo") ||
    (type !== "pdf" && type !== "image")
  )
    return { ok: false, error: "Invalid document fields" };
  return { ok: true, value: { id, type, pages, status } };
}
