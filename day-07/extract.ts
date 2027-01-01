export abstract class Extractor {
  abstract extract(file: string): string;
}
export class PdfExtractor extends Extractor {
  extract(file: string) {
    return "PDF: " + file;
  }
}
export class ImageExtractor extends Extractor {
  extract(file: string) {
    return "Image: " + file;
  }
}
export class TextExtractor extends Extractor {
  extract(file: string) {
    return "Text: " + file;
  }
}
