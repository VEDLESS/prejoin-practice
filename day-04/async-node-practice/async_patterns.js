/**
 * Day 04 Async JavaScript Patterns:
 * event loop ordering (sync -> microtask -> macrotask),
 * Promise.race timeout with cleanup, retry with backoff, and Promise.allSettled.
 */

import { setTimeout as delay } from "node:timers/promises";

export async function traceEventLoopOrder() {
  const order = [];

  order.push("sync-1");

  const macrotaskDone = new Promise((resolve) => {
    setTimeout(() => {
      order.push("macrotask-1");
      resolve();
    }, 0);
  });

  Promise.resolve().then(() => {
    order.push("microtask-1");
    return Promise.resolve().then(() => {
      order.push("microtask-2");
    });
  });

  order.push("sync-2");

  await macrotaskDone;
  return order;
}

export async function retryWithBackoff(fn, { maxRetries = 2, baseDelayMs = 5 } = {}) {
  if (typeof fn !== "function") {
    throw new TypeError("fn must be a function");
  }

  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      return await fn(attempt);
    } catch (error) {
      lastError = error;
      if (attempt === maxRetries) {
        break;
      }
      await delay(baseDelayMs * (attempt + 1));
    }
  }

  throw lastError;
}

export async function withTimeout(promise, timeoutMs, message = "Operation timed out") {
  let timerId;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => {
      reject(new Error(message));
    }, timeoutMs);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timerId);
  }
}

export async function runAllSettledSummary(tasks) {
  const results = await Promise.allSettled(tasks.map((task) => task()));
  const fulfilled = [];
  const rejected = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      fulfilled.push(result.value);
    } else {
      rejected.push(
        result.reason instanceof Error ? result.reason.message : String(result.reason)
      );
    }
  }

  return { fulfilled, rejected };
}
