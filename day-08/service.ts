import { writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import {
  PdfExtractor,
  ImageExtractor,
  TextExtractor,
} from "../day-07/extract.ts";
export class ExtractorFactory {
  static create(file: string) {
    switch (file.split(".").pop()?.toLowerCase()) {
      case "pdf":
        return new PdfExtractor();
      case "jpg":
      case "png":
        return new ImageExtractor();
      case "txt":
        return new TextExtractor();
      default:
        throw new Error("Unsupported file");
    }
  }
}
export interface StorageAdapter {
  save(key: string, text: string): Promise<void>;
}
export class LocalStorage implements StorageAdapter {
  async save(key: string, text: string) {
    if (!/^[a-z0-9_-]+$/i.test(key)) throw new Error("Invalid key");
    await mkdir("out", { recursive: true });
    await writeFile(join("out", key + ".txt"), text);
  }
}
export class FakeCloudStorage implements StorageAdapter {
  readonly items = new Map<string, string>();
  async save(key: string, text: string) {
    this.items.set(key, text);
  }
}
export class DocumentService {
  constructor(private readonly storage: StorageAdapter) {}
  async process(key: string, file: string) {
    const text = ExtractorFactory.create(file).extract(file);
    await this.storage.save(key, text);
    return text;
  }
}
