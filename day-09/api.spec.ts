import { it, expect } from "vitest";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { createApi } from "./api.ts";
import collection from "./tasks.postman_collection.json";
it("runs the collection against a loopback API", async () => {
  const key = randomUUID();
  const server = createApi(key).listen(0, "127.0.0.1");
  try {
    await once(server, "listening");
    const address = server.address();
    if (!address || typeof address === "string") throw Error("No port");
    const base = "http://127.0.0.1:" + address.port;
    let id = "";
    for (const { request, name, event } of collection.item) {
      const url = request.url
        .replace("{{baseUrl}}", base)
        .replace("{{id}}", id);
      const headers = Object.fromEntries(
        request.header.map((h) => [h.key, h.value.replace("{{apiKey}}", key)]),
      );
      const response = await fetch(url, {
        method: request.method,
        headers,
        body: request.body?.raw,
      });
      expect(response.status, name).toBe(
        Number(event[0].script.exec[0].match(/status\((\d+)\)/)?.[1]),
      );
      if (name === "Create") id = String((await response.json()).id);
      if (name === "Invalid") {
        const after = await fetch(url, { headers });
        expect(await after.json()).toMatchObject({
          title: "Read brief",
          status: "done",
        });
      }
    }
    const bad = await fetch(base + "/api/tasks", {
      method: "POST",
      headers: { "X-API-Key": key, "Content-Type": "application/json" },
      body: "{",
    });
    expect(bad.status).toBe(400);
  } finally {
    server.close();
  }
});
