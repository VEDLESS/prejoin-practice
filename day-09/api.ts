import express, { type ErrorRequestHandler } from "express";
interface Task {
  id: number;
  title: string;
  status: "done" | "todo";
}
export function createApi(key: string) {
  if (!key.trim()) throw new Error("Set API_KEY before starting");
  const app = express();
  const tasks = new Map<number, Task>();
  let id = 0;
  app.use((req, res, next) => {
    if (req.get("X-API-Key") !== key) {
      res.status(401).json({ error: "Invalid API key" });
      return;
    }
    next();
  });
  app.use(express.json({ limit: "16kb" }));
  app.get("/api/tasks", (req, res) => {
    res.json({
      items: Array.from(tasks.values()).filter(
        (t) => !req.query.status || req.query.status === t.status,
      ),
    });
  });
  app.get("/api/tasks/:id", (req, res) => {
    const task = tasks.get(Number(req.params.id));
    if (!task) {
      res.status(404).json({ error: "Missing task" });
      return;
    }
    res.json(task);
  });
  const save: express.RequestHandler = (req, res) => {
    const creating = req.method === "POST";
    const existing = tasks.get(Number(req.params.id));
    if (!creating && !existing) {
      res.status(404).json({ error: "Missing task" });
      return;
    }
    const body: unknown = req.body;
    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      !Object.keys(body).length ||
      Object.keys(body).some((k) => !["title", "status"].includes(k))
    ) {
      res.status(400).json({ error: "Expected title or status" });
      return;
    }
    const title = "title" in body ? body.title : existing?.title;
    const status =
      "status" in body ? body.status : (existing?.status ?? "todo");
    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.length > 160 ||
      (status !== "todo" && status !== "done")
    ) {
      res.status(400).json({ error: "Invalid title or status" });
      return;
    }
    const task: Task = {
      id: existing?.id ?? ++id,
      title: title.trim(),
      status,
    };
    tasks.set(task.id, task);
    if (creating) res.location("/api/tasks/" + task.id);
    res.status(creating ? 201 : 200).json(task);
  };
  app.post("/api/tasks", save);
  app.patch("/api/tasks/:id", save);
  app.delete("/api/tasks/:id", (req, res) => {
    if (!tasks.delete(Number(req.params.id))) {
      res.status(404).json({ error: "Missing task" });
      return;
    }
    res.status(204).end();
  });
  app.use((_req, res) => {
    res.status(404).json({ error: "Unknown route" });
  });
  const errors: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status === 413 ? 413 : err.status === 400 ? 400 : 500;
    res
      .status(status)
      .json({
        error: status === 500 ? "Internal error" : "Invalid request body",
      });
  };
  app.use(errors);
  return app;
}
