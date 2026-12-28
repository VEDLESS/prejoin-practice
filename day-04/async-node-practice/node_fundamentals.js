/**
 * Day 04 Node.js Fundamentals:
 * node:fs/promises, node:path, concurrent file reads with Promise.all, and EventEmitter.
 */

import { EventEmitter } from "node:events";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function writeJsonConfig(filePath, data) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

export async function readJsonConfig(filePath) {
  const raw = await readFile(filePath, "utf8");
  return JSON.parse(raw);
}

export async function summarizeTextDirectory(dirPath, extension = ".txt") {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const targetFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
    .map((entry) => entry.name)
    .sort();

  const summaries = await Promise.all(
    targetFiles.map(async (fileName) => {
      const fullPath = path.join(dirPath, fileName);
      const content = await readFile(fullPath, "utf8");
      const lines = content === "" ? 0 : content.trimEnd().split(/\r?\n/).length;
      return { fileName, lines, bytes: Buffer.byteLength(content, "utf8") };
    })
  );

  return summaries;
}

export class TaskRunner extends EventEmitter {
  async run(taskName, handler) {
    this.emit("task:started", { taskName });
    try {
      const result = await handler();
      this.emit("task:completed", { taskName, result });
      return result;
    } catch (error) {
      this.emit("task:failed", { taskName, error });
      throw error;
    }
  }
}
