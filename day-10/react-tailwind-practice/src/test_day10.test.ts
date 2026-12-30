import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { PrepDashboard } from "./App.js";
import {
  computeCompletionStats,
  selectVisibleTasks,
  taskReducer,
} from "./taskState.js";
import type { DashboardState, PrepTask } from "./taskState.js";
import { productExceptSelf } from "./warmup_product_except_self.js";

describe("Day 10 React State & Components", () => {
  it("taskReducer adds, toggles, filters, and ignores blank titles", () => {
    let state: DashboardState = { tasks: [], filter: "all" };
    state = taskReducer(state, { type: "add", title: "   ", day: 10 });
    assert.equal(state.tasks.length, 0);

    state = taskReducer(state, {
      type: "add",
      title: "Build Tailwind Card",
      day: 10,
    });
    state = taskReducer(state, {
      type: "add",
      title: "Write React tests",
      day: 10,
    });
    assert.equal(state.tasks.length, 2);

    state = taskReducer(state, { type: "toggle", id: 1 });
    assert.equal(state.tasks[0]?.completed, true);
    assert.deepEqual(computeCompletionStats(state.tasks), {
      total: 2,
      completed: 1,
      percentage: 50,
    });
    assert.equal(selectVisibleTasks(state.tasks, "completed").length, 1);
    assert.equal(selectVisibleTasks(state.tasks, "active").length, 1);
  });

  it("PrepDashboard renders JSX with Tailwind classes and empty state", () => {
    const sampleTasks: PrepTask[] = [
      { id: 1, title: "Components & Props", day: 10, completed: true },
      { id: 2, title: "Tailwind Utility Grid", day: 10, completed: false },
    ];

    const html = renderToStaticMarkup(
      React.createElement(PrepDashboard, { initialTasks: sampleTasks })
    );
    assert.match(html, /Revvity Pre-Joining Tracker/);
    assert.match(html, /1 of 2 tasks completed \(50%\)/);
    assert.match(html, /Components &amp; Props/);
    assert.match(html, /rounded-xl/);
    assert.match(html, /bg-indigo-500/);

    const emptyHtml = renderToStaticMarkup(
      React.createElement(PrepDashboard, {
        initialTasks: sampleTasks,
        initialFilter: "completed",
      })
    );
    assert.match(emptyHtml, /Components &amp; Props/);
    assert.doesNotMatch(emptyHtml, /Tailwind Utility Grid/);

    const noneHtml = renderToStaticMarkup(
      React.createElement(PrepDashboard, { initialTasks: [] })
    );
    assert.match(noneHtml, /No tasks match the current filter\./);
  });

  it("Tailwind CLI generates compiled CSS classes in dist/styles.css", async () => {
    const cssPath = path.resolve("dist/styles.css");
    const css = await readFile(cssPath, "utf8");
    assert.match(css, /\.rounded-xl/);
    assert.match(css, /\.bg-indigo-500/);
  });
});

describe("Day 10 Warm-Up: productExceptSelf", () => {
  it("computes prefix/suffix products including zeros and negative values", () => {
    assert.deepEqual(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
    assert.deepEqual(productExceptSelf([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0]);
    assert.deepEqual(productExceptSelf([0, 0, 3]), [0, 0, 0]);
    assert.deepEqual(productExceptSelf([5]), [1]);
  });
});
