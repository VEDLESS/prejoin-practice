/**
 * Pure state reducer and selectors for Day 10 React task dashboard.
 */

export type TaskFilter = "all" | "active" | "completed";

export interface PrepTask {
  readonly id: number;
  readonly title: string;
  readonly day: number;
  readonly completed: boolean;
}

export interface DashboardState {
  readonly tasks: readonly PrepTask[];
  readonly filter: TaskFilter;
}

export type DashboardAction =
  | { type: "add"; title: string; day: number }
  | { type: "toggle"; id: number }
  | { type: "setFilter"; filter: TaskFilter };

export function taskReducer(
  state: DashboardState,
  action: DashboardAction
): DashboardState {
  switch (action.type) {
    case "add": {
      const cleaned = action.title.trim();
      if (!cleaned) {
        return state;
      }
      const nextId =
        state.tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
      const created: PrepTask = {
        id: nextId,
        title: cleaned,
        day: action.day,
        completed: false,
      };
      return { ...state, tasks: [...state.tasks, created] };
    }
    case "toggle":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id ? { ...task, completed: !task.completed } : task
        ),
      };
    case "setFilter":
      return { ...state, filter: action.filter };
  }
}

export function selectVisibleTasks(
  tasks: readonly PrepTask[],
  filter: TaskFilter
): readonly PrepTask[] {
  if (filter === "active") {
    return tasks.filter((task) => !task.completed);
  }
  if (filter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return tasks;
}

export function computeCompletionStats(tasks: readonly PrepTask[]): {
  total: number;
  completed: number;
  percentage: number;
} {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, percentage };
}
