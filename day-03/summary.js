import docs from "./documents.json" with { type: "json" };
export function summarize(rows) {
  return {
    done: rows.filter((d) => d.status === "done"),
    byType: Object.groupBy(rows, (d) => d.type),
    totals: rows.reduce((acc, d) => {
      acc[d.status] = (acc[d.status] ?? 0) + d.pages;
      return acc;
    }, Object.create(null)),
  };
}
if (import.meta.main) console.log(summarize(docs));
