/**
 * Day 11 Containerizable HTTP Health & Info Service.
 */

import http from "node:http";
import type { Server } from "node:http";
import { fileURLToPath } from "node:url";

export interface ServiceConfig {
  readonly port: number;
  readonly appEnv: string;
  readonly serviceName: string;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): ServiceConfig {
  const rawPort = Number(env.PORT ?? "3000");
  const port = Number.isInteger(rawPort) && rawPort >= 0 ? rawPort : 3000;
  return {
    port,
    appEnv: env.APP_ENV ?? "local",
    serviceName: "revvity-prep-api",
  };
}

export function createAppServer(config: ServiceConfig): Server {
  const startedAt = Date.now();

  return http.createServer((req, res) => {
    const method = req.method ?? "GET";
    const pathname = new URL(req.url ?? "/", "http://127.0.0.1").pathname;

    if (method === "GET" && pathname === "/health") {
      const uptimeSeconds = Math.floor((Date.now() - startedAt) / 1000);
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(
        JSON.stringify({
          status: "ok",
          service: config.serviceName,
          uptimeSeconds,
        })
      );
      return;
    }

    if (method === "GET" && pathname === "/info") {
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(
        JSON.stringify({
          service: config.serviceName,
          env: config.appEnv,
          port: config.port,
        })
      );
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Not found" }));
  });
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (isEntrypoint) {
  const config = loadConfig();
  const server = createAppServer(config);
  server.listen(config.port, "0.0.0.0", () => {
    console.log(
      JSON.stringify({
        event: "server_started",
        service: config.serviceName,
        port: config.port,
        env: config.appEnv,
      })
    );
  });
}
