import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { createServer } from "node:http";
export async function scan(folder: string) {
  const names = (await readdir(folder)).filter((n) => n.endsWith(".json"));
  const results = await Promise.all(
    names.map(async (name) => {
      try {
        JSON.parse(await readFile(join(folder, name), "utf8"));
        return { name, valid: true };
      } catch {
        return { name, valid: false };
      }
    }),
  );
  return {
    total: names.length,
    failed: results.filter((r) => !r.valid).map((r) => r.name),
  };
}
export function server(folder: string) {
  return createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    try {
      switch (req.url) {
        case "/health":
          return res.end('{"ok":true}');
        case "/summary":
          return res.end(JSON.stringify(await scan(folder)));
        case "/files":
          return res.end(
            JSON.stringify(
              (await readdir(folder)).filter((n) => n.endsWith(".json")),
            ),
          );
        default:
          res.statusCode = 404;
          return res.end("{}");
      }
    } catch {
      res.statusCode = 500;
      return res.end('{"error":"Directory unavailable"}');
    }
  });
}
if (import.meta.main) {
  const folder = process.argv[2] ?? ".";
  console.log(await scan(folder));
  server(folder).listen(Number(process.env.PORT ?? 3001), "127.0.0.1");
}
