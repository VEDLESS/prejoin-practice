import type { Document } from "../day-06/parse.ts";
export function summarize(rows: Document[]) {
  return {
    done: rows.filter((d) => d.status === "done"),
    byType: Object.groupBy(rows, (d) => d.type),
    totals: rows.reduce(
      (acc, d) => {
        acc[d.status] += d.pages;
        return acc;
      },
      { done: 0, todo: 0 },
    ),
  };
}
