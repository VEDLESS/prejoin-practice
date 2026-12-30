import React, { useReducer, useState } from "react";
import type { FormEvent } from "react";

import {
  computeCompletionStats,
  selectVisibleTasks,
  taskReducer,
} from "./taskState.js";
import type { PrepTask, TaskFilter } from "./taskState.js";

export interface StatusBadgeProps {
  readonly completed: boolean;
}

export function StatusBadge({ completed }: StatusBadgeProps): React.JSX.Element {
  const classes = completed
    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
    : "bg-amber-500/15 text-amber-300 border-amber-500/30";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${classes}`}
    >
      {completed ? "Completed" : "In Progress"}
    </span>
  );
}

export interface TaskCardProps {
  readonly task: PrepTask;
  readonly onToggle: (id: number) => void;
}

export function TaskCard({ task, onToggle }: TaskCardProps): React.JSX.Element {
  return (
    <li className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Day {String(task.day).padStart(2, "0")}
        </p>
        <p
          className={`mt-1 text-sm font-medium ${
            task.completed ? "line-through text-slate-400" : "text-slate-100"
          }`}
        >
          {task.title}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <StatusBadge completed={task.completed} />
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
        >
          {task.completed ? "Undo" : "Mark Done"}
        </button>
      </div>
    </li>
  );
}

export interface PrepDashboardProps {
  readonly initialTasks?: readonly PrepTask[];
  readonly initialFilter?: TaskFilter;
}

const FILTER_OPTIONS: readonly TaskFilter[] = ["all", "active", "completed"];

export function PrepDashboard({
  initialTasks = [],
  initialFilter = "all",
}: PrepDashboardProps): React.JSX.Element {
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: initialTasks,
    filter: initialFilter,
  });
  const [draftTitle, setDraftTitle] = useState("");

  const visibleTasks = selectVisibleTasks(state.tasks, state.filter);
  const stats = computeCompletionStats(state.tasks);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    dispatch({ type: "add", title: draftTitle, day: 10 });
    setDraftTitle("");
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Revvity Pre-Joining Tracker
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {stats.completed} of {stats.total} tasks completed ({stats.percentage}%)
          </p>
        </div>
        <div className="flex gap-2">
          {FILTER_OPTIONS.map((option) => {
            const active = state.filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => dispatch({ type: "setFilter", filter: option })}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                  active
                    ? "bg-indigo-500 text-white"
                    : "border border-slate-700 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </header>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
        <input
          type="text"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          placeholder="Add a React or Tailwind exercise..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400"
        >
          Add Task
        </button>
      </form>

      {visibleTasks.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-800 p-6 text-center text-sm text-slate-400">
          No tasks match the current filter.
        </p>
      ) : (
        <ul className="grid gap-3">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={(id) => dispatch({ type: "toggle", id })}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
