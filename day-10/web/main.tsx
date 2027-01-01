import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
type Task = { id: number; title: string; status: "done" | "todo" };
function Board({ apiKey }: { apiKey: string }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/tasks", {
      headers: { "X-API-Key": apiKey },
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok)
          throw Error("Could not load tasks. Check the key and server.");
        return res.json();
      })
      .then((data) => {
        if (!controller.signal.aborted) setTasks(data.items);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setBusy(false);
      });
    return () => controller.abort();
  }, [apiKey]);
  async function change(method: "POST" | "DELETE" | "PATCH", task?: Task) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/tasks" + (task ? "/" + task.id : ""), {
        method,
        headers: { "X-API-Key": apiKey, "Content-Type": "application/json" },
        body:
          method === "DELETE"
            ? undefined
            : JSON.stringify(
                task
                  ? { status: task.status === "done" ? "todo" : "done" }
                  : { title },
              ),
      });
      if (!response.ok) throw Error("Save failed");
      if (method === "DELETE") {
        setTasks((rows) => rows.filter((t) => t.id !== task?.id));
        return;
      }
      const saved: Task = await response.json();
      setTasks((rows) =>
        task
          ? rows.map((t) => (t.id === saved.id ? saved : t))
          : [...rows, saved],
      );
      if (!task) setTitle("");
    } catch {
      setError("Could not save. Check the server and reconnect.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <form
        className="flex gap-3 flex-col sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void change("POST");
        }}
      >
        <input
          className="border p-3 rounded-lg grow min-w-0"
          aria-label="New task"
          placeholder="What will you practise?"
          maxLength={160}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={busy}
        />
        <button
          className="bg-teal-800 text-white px-5 py-3 rounded-lg"
          disabled={busy || !title.trim() || !!error}
        >
          Add task
        </button>
      </form>
      {busy && <p role="status">Working…</p>}
      {error && (
        <p className="text-red-800" role="alert">
          {error}
        </p>
      )}
      {!busy && !error && !tasks.length && (
        <p className="mt-8 text-slate-600">
          Add your first task to get started.
        </p>
      )}
      <ul className="divide-y divide-slate-200 mt-6">
        {tasks.map((t) => (
          <li className="flex justify-between py-4 gap-3" key={t.id}>
            <label className="break-all">
              <input
                className="mr-3"
                type="checkbox"
                disabled={busy}
                checked={t.status === "done"}
                onChange={() => void change("PATCH", t)}
              />
              {t.title}
            </label>
            <button
              className="text-red-800"
              disabled={busy}
              onClick={() => void change("DELETE", t)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
function App() {
  const [key, setKey] = useState("");
  return (
    <main className="max-w-xl mx-auto p-6 sm:p-12">
      <p className="text-teal-800 font-semibold">Local workspace</p>
      <h1 className="font-bold text-4xl mb-8">Practice tasks</h1>
      {key ? (
        <>
          <Board apiKey={key} />
          <button className="mt-8 underline" onClick={() => setKey("")}>
            Disconnect
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setKey(String(new FormData(e.currentTarget).get("key")).trim());
          }}
        >
          <label>
            Local API key
            <input
              className="block my-3 w-full p-3 border rounded-lg"
              type="password"
              name="key"
              required
            />
          </label>
          <button className="bg-teal-800 text-white px-5 py-3 rounded-lg">
            Connect
          </button>
        </form>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
