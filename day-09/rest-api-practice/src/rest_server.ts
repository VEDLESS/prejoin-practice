/**
 * Day 09 In-Memory REST API Server using node:http.
 * Supports /api/tasks CRUD, query filtering, /api/unstable (503 -> 200), and /api/slow.
 */

import http from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";

export type TaskStatus = "todo" | "done";

export interface TaskRecord {
  readonly id: number;
  title: string;
  status: TaskStatus;
}

function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: unknown,
  extraHeaders: Record<string, string> = {}
): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    ...extraHeaders,
  });
  res.end(body);
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) {
    return {};
  }
  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new SyntaxError("Expected a JSON object");
  }
  return parsed;
}

export function createRestServer(): Server {
  let nextId = 1;
  const tasks = new Map<number, TaskRecord>();
  let unstableAttempts = 0;

  return http.createServer(async (req, res) => {
    const method = req.method ?? "GET";
    const parsedUrl = new URL(req.url ?? "/", "http://127.0.0.1");
    const pathname = parsedUrl.pathname;

    try {
      if (method === "GET" && pathname === "/api/unstable") {
        unstableAttempts += 1;
        if (unstableAttempts <= 2) {
          sendJson(res, 503, {
            error: "Service temporarily unavailable",
            attempt: unstableAttempts,
          });
          return;
        }
        sendJson(res, 200, { status: "healthy", attempt: unstableAttempts });
        return;
      }

      if (method === "GET" && pathname === "/api/slow") {
        const delayMs = Number(parsedUrl.searchParams.get("delayMs") ?? "80");
        const timer = setTimeout(() => {
          if (!res.writableEnded) {
            sendJson(res, 200, { status: "completed", delayMs });
          }
        }, delayMs);
        res.on("close", () => clearTimeout(timer));
        return;
      }

      if (method === "GET" && pathname === "/api/tasks") {
        const statusFilter = parsedUrl.searchParams.get("status");
        const list = [...tasks.values()].filter((task) =>
          statusFilter ? task.status === statusFilter : true
        );
        sendJson(res, 200, { items: list });
        return;
      }

      if (method === "POST" && pathname === "/api/tasks") {
        const body = (await readJsonBody(req)) as Record<string, unknown>;
        const title = typeof body.title === "string" ? body.title.trim() : "";
        if (body.status !== undefined && body.status !== "todo" && body.status !== "done") {
          sendJson(res, 400, { error: "status must be todo or done" });
          return;
        }
        const status = body.status ?? "todo";
        if (!title) {
          sendJson(res, 400, { error: "title is required" });
          return;
        }
        const record: TaskRecord = { id: nextId++, title, status };
        tasks.set(record.id, record);
        sendJson(res, 201, record, { Location: `/api/tasks/${record.id}` });
        return;
      }

      const taskMatch = /^\/api\/tasks\/(\d+)$/.exec(pathname);
      if (taskMatch) {
        const taskId = Number(taskMatch[1]);
        const existing = tasks.get(taskId);
        if (!existing) {
          sendJson(res, 404, { error: `Task ${taskId} not found` });
          return;
        }

        if (method === "GET") {
          sendJson(res, 200, existing);
          return;
        }

        if (method === "PATCH") {
          const body = (await readJsonBody(req)) as Record<string, unknown>;
          const candidate = { ...existing };
          if (body.title !== undefined) {
            if (typeof body.title !== "string" || !body.title.trim()) {
              sendJson(res, 400, { error: "title must be a non-empty string" });
              return;
            }
            candidate.title = body.title.trim();
          }
          if (body.status !== undefined) {
            if (body.status !== "todo" && body.status !== "done") {
              sendJson(res, 400, { error: "status must be todo or done" });
              return;
            }
            candidate.status = body.status;
          }
          tasks.set(taskId, candidate);
          sendJson(res, 200, candidate);
          return;
        }

        if (method === "DELETE") {
          tasks.delete(taskId);
          res.writeHead(204);
          res.end();
          return;
        }
      }

      sendJson(res, 404, { error: `Route ${method} ${pathname} not found` });
    } catch (error) {
      const message =
        error instanceof SyntaxError ? "Invalid JSON body" : "Internal error";
      const code = error instanceof SyntaxError ? 400 : 500;
      sendJson(res, code, { error: message });
    }
  });
}
