"""Unit tests for Day 02 Python basics, data structures, and file/JSON utilities."""

from __future__ import annotations

from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))

from basics import (
    ValidationError,
    filter_passing_scores,
    format_intern_summary,
    merge_tags,
    safe_divide,
    summarize_numbers,
)
from data_structures import (
    count_log_levels,
    deduplicate_preserve_order,
    get_nested_value,
    group_tasks_by_category,
)
from file_and_json_utils import extract_error_lines, read_json_records, write_json_records


class TestBasics(unittest.TestCase):
    def test_format_intern_summary_valid(self) -> None:
        result = format_intern_summary("Vedant", 2, "Git Branching & Python", completed=True)
        self.assertEqual(result, "Vedant | Day 02: Git Branching & Python [Completed]")

    def test_format_intern_summary_invalid_day(self) -> None:
        with self.assertRaises(ValidationError):
            format_intern_summary("Vedant", 16, "Invalid Day")

    def test_summarize_numbers(self) -> None:
        summary = summarize_numbers([10, 20, 30, 45])
        self.assertEqual(
            summary,
            {"count": 4, "total": 105, "min": 10, "max": 45, "average": 26.25},
        )

    def test_summarize_numbers_empty_raises(self) -> None:
        with self.assertRaises(ValidationError):
            summarize_numbers([])

    def test_filter_passing_scores(self) -> None:
        self.assertEqual(filter_passing_scores([45, 60, 72, 59, 91]), [60, 72, 91])

    def test_safe_divide(self) -> None:
        self.assertEqual(safe_divide(10, 2), 5.0)
        self.assertIsNone(safe_divide(10, 0))

    def test_merge_tags(self) -> None:
        merged = merge_tags(["Git", " python "], ["PYTHON", "Branching", ""])
        self.assertEqual(merged, ["branching", "git", "python"])


class TestDataStructures(unittest.TestCase):
    def test_count_log_levels(self) -> None:
        lines = [
            "INFO: Service started",
            "WARN: High memory usage",
            "ERROR: Connection failed",
            "INFO: Request processed",
            "DEBUG: Ignored line",
        ]
        self.assertEqual(count_log_levels(lines), {"INFO": 2, "WARN": 1, "ERROR": 1})

    def test_deduplicate_preserve_order(self) -> None:
        self.assertEqual(
            deduplicate_preserve_order(["git", "python", "git", "pr", "python"]),
            ["git", "python", "pr"],
        )

    def test_group_tasks_by_category(self) -> None:
        tasks = [
            ("git", "create branch"),
            ("python", "write tests"),
            ("git", "merge branch"),
        ]
        self.assertEqual(
            group_tasks_by_category(tasks),
            {"git": ["create branch", "merge branch"], "python": ["write tests"]},
        )

    def test_get_nested_value(self) -> None:
        payload = {"user": {"profile": {"handle": "VEDLESS"}}}
        self.assertEqual(get_nested_value(payload, ["user", "profile", "handle"]), "VEDLESS")
        self.assertEqual(get_nested_value(payload, ["user", "missing"], "N/A"), "N/A")


class TestFileAndJsonUtils(unittest.TestCase):
    def test_json_round_trip_and_error_extraction(self) -> None:
        with tempfile.TemporaryDirectory() as tmp_dir:
            root = Path(tmp_dir)
            json_file = root / "nested" / "records.json"
            sample_records = [{"day": 1, "done": True}, {"day": 2, "done": True}]
            write_json_records(json_file, sample_records)
            self.assertEqual(read_json_records(json_file), sample_records)

            log_file = root / "app.log"
            log_file.write_text(
                "INFO: boot\nERROR: timeout\nWARN: retry\nERROR: auth failed\n",
                encoding="utf-8",
            )
            self.assertEqual(extract_error_lines(log_file), ["ERROR: timeout", "ERROR: auth failed"])


if __name__ == "__main__":
    unittest.main()
