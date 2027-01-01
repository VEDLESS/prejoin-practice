/**
 * Day 09 Typed REST API Client built on native fetch with timeouts,
 * structured ApiError handling, and bounded retries on transient 5xx/429 failures.
 */

import { setTimeout as delay } from "node:timers/promises";
import type { TaskRecord, TaskStatus } from "./rest_server.js";

export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

export interface ClientOptions {
  readonly baseUrl: string;
  readonly timeoutMs?: number;
  readonly maxRetries?: number;
  readonly retryDelayMs?: number;
}

export class TaskApiClient {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly maxRetries: number;
  private readonly retryDelayMs: number;

  constructor(options: ClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs ?? 2000;
    this.maxRetries = options.maxRetries ?? 2;
    this.retryDelayMs = options.retryDelayMs ?? 10;
  }

  private async request<T>(
    path: string,
    init: { method?: string; body?: unknown; timeoutMs?: number } = {}
  ): Promise<T> {
    const method = init.method ?? "GET";
    const timeoutMs = init.timeoutMs ?? this.timeoutMs;
    const url = `${this.baseUrl}${path}`;

    let lastError: unknown;
    const retries = method === "GET" ? this.maxRetries : 0;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const headers: Record<string, string> = {
          Accept: "application/json",
        };
        const fetchInit: RequestInit = {
          method,
          headers,
          signal: controller.signal,
        };
        if (init.body !== undefined) {
          headers["Content-Type"] = "application/json";
          fetchInit.body = JSON.stringify(init.body);
        }

        const response = await fetch(url, fetchInit);
        if (response.status === 204) {
          return undefined as T;
        }

        const text = await response.text();
        const parsed = text ? (JSON.parse(text) as unknown) : null;

        if (!response.ok) {
          const message =
            parsed &&
            typeof parsed === "object" &&
            "error" in parsed &&
            typeof (parsed as { error: unknown }).error === "string"
              ? (parsed as { error: string }).error
              : `HTTP ${response.status}`;
          const apiError = new ApiError(response.status, message, parsed);

          const isRetryable =
            response.status === 429 || response.status >= 500;
          if (!isRetryable || attempt === retries) {
            throw apiError;
          }
          lastError = apiError;
        } else {
          return parsed as T;
        }
      } catch (error) {
        if (controller.signal.aborted || error instanceof SyntaxError) throw error;
        if (error instanceof ApiError && error.status < 500 && error.status !== 429) {
          throw error;
        }
        lastError = error;
        if (attempt === retries) {
          throw error;
        }
      } finally {
        clearTimeout(timer);
      }

      await delay(this.retryDelayMs * (attempt + 1));
    }

    throw lastError;
  }

  listTasks(status?: TaskStatus): Promise<{ items: TaskRecord[] }> {
    const query = status ? `?status=${encodeURIComponent(status)}` : "";
    return this.request<{ items: TaskRecord[] }>(`/api/tasks${query}`);
  }

  getTask(id: number): Promise<TaskRecord> {
    return this.request<TaskRecord>(`/api/tasks/${id}`);
  }

  createTask(input: { title: string; status?: TaskStatus }): Promise<TaskRecord> {
    return this.request<TaskRecord>("/api/tasks", {
      method: "POST",
      body: input,
    });
  }

  updateTask(
    id: number,
    patch: { title?: string; status?: TaskStatus }
  ): Promise<TaskRecord> {
    return this.request<TaskRecord>(`/api/tasks/${id}`, {
      method: "PATCH",
      body: patch,
    });
  }

  deleteTask(id: number): Promise<void> {
    return this.request<void>(`/api/tasks/${id}`, { method: "DELETE" });
  }

  getUnstableHealth(): Promise<{ status: string; attempt: number }> {
    return this.request<{ status: string; attempt: number }>("/api/unstable");
  }

  getSlowEndpoint(
    delayMs: number,
    timeoutMs: number
  ): Promise<{ status: string; delayMs: number }> {
    return this.request<{ status: string; delayMs: number }>(
      `/api/slow?delayMs=${delayMs}`,
      { timeoutMs }
    );
  }
}
