"""Run from any working directory with Python 3.10+."""
import csv
import json
from collections import Counter
from pathlib import Path


def convert(source: Path, target: Path) -> dict[str, int]:
    totals = Counter()
    documents = []
    with source.open(encoding="utf-8", newline="") as file:
        for row in csv.DictReader(file):
            pages = int(row["pages"])
            if pages <= 0 or not row["status"].strip():
                raise ValueError(f"Invalid row for document {row['id']}")
            documents.append({**row, "pages": pages})
            totals[row["status"]] += pages
    target.write_text(json.dumps(documents, indent=2) + "\n", encoding="utf-8")
    return dict(totals)


if __name__ == "__main__":
    print(convert(Path(__file__).with_suffix(".csv"), Path(__file__).with_suffix(".json")))
