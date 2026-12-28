/**
 * Day 05 TypeScript Basics:
 * primitive types, tuples, interfaces, union/literal types,
 * discriminated unions, type narrowing, and basic generics.
 */

export type TaskStatus = "todo" | "in_progress" | "done";

export interface PreparationTask {
  readonly id: number;
  title: string;
  status: TaskStatus;
  notes?: string;
}

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export function summarizeTaskStatuses(
  tasks: readonly PreparationTask[]
): Record<TaskStatus, number> {
  const counts: Record<TaskStatus, number> = {
    todo: 0,
    in_progress: 0,
    done: 0,
  };

  for (const task of tasks) {
    counts[task.status] += 1;
  }

  return counts;
}

export function formatApiResult<T>(
  result: ApiResult<T>,
  formatter: (value: T) => string
): string {
  if (result.ok) {
    return `OK: ${formatter(result.data)}`;
  }
  return `ERROR: ${result.error}`;
}

export function unwrapOrDefault<T>(result: ApiResult<T>, fallback: T): T {
  return result.ok ? result.data : fallback;
}

export function formatCoordinate(point: readonly [number, number]): string {
  const [lat, lng] = point;
  return `(${lat.toFixed(2)}, ${lng.toFixed(2)})`;
}

export function normalizeInput(
  value: string | number | null | undefined
): string {
  if (value === null || value === undefined) {
    return "empty";
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? value.toFixed(2) : "invalid-number";
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.toLowerCase() : "empty";
}
