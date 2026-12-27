"""Day 02 Python data structures: lists, tuples, sets, dictionaries, and Counter."""

from __future__ import annotations

from collections import Counter, defaultdict
from typing import Any


def count_log_levels(lines: list[str]) -> dict[str, int]:
    """Count log severity prefixes (INFO, WARN, ERROR) from log lines."""
    counts: Counter[str] = Counter()
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        level = stripped.split(":", maxsplit=1)[0].strip().upper()
        if level in {"INFO", "WARN", "ERROR"}:
            counts[level] += 1
    return dict(counts)


def deduplicate_preserve_order(items: list[str]) -> list[str]:
    """Remove duplicate items while keeping first-seen order."""
    seen: set[str] = set()
    result: list[str] = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result


def group_tasks_by_category(tasks: list[tuple[str, str]]) -> dict[str, list[str]]:
    """Group (category, task_name) tuples into a dictionary of task lists."""
    grouped: defaultdict[str, list[str]] = defaultdict(list)
    for category, task_name in tasks:
        cleaned_category = category.strip()
        cleaned_task = task_name.strip()
        if cleaned_category and cleaned_task:
            grouped[cleaned_category].append(cleaned_task)
    return dict(grouped)


def get_nested_value(data: dict[str, Any], keys: list[str], default: Any = None) -> Any:
    """Safely look up a nested key path in a dictionary."""
    current: Any = data
    for key in keys:
        if not isinstance(current, dict) or key not in current:
            return default
        current = current[key]
    return current
