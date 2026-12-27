"""Day 02 Python file I/O and JSON utilities using pathlib and context managers."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any


def write_json_records(file_path: Path, records: list[dict[str, Any]]) -> None:
    """Write a list of dictionaries to a UTF-8 JSON file, creating parent folders if needed."""
    file_path.parent.mkdir(parents=True, exist_ok=True)
    with file_path.open("w", encoding="utf-8") as handle:
        json.dump(records, handle, indent=2)
        handle.write("\n")


def read_json_records(file_path: Path) -> list[dict[str, Any]]:
    """Read a JSON list of dictionaries from disk."""
    with file_path.open("r", encoding="utf-8") as handle:
        data = json.load(handle)
    if not isinstance(data, list):
        raise ValueError("Expected top-level JSON array")
    return data


def extract_error_lines(log_path: Path) -> list[str]:
    """Read a text log file line by line and return stripped lines containing ERROR."""
    with log_path.open("r", encoding="utf-8") as handle:
        return [line.strip() for line in handle if "ERROR" in line]
