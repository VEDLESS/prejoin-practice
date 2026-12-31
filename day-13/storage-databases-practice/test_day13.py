"""Unit and integration tests for Day 13 S3, DynamoDB, RDS, and Top K Frequent."""

from __future__ import annotations

from pathlib import Path
import sqlite3
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))

from dynamodb_model import ConditionalCheckFailedError, DynamoSingleTable
from rds_repository import (
    add_document,
    create_user,
    get_user_document_summary,
    init_schema,
)
from s3_storage_plan import (
    build_safe_s3_key,
    evaluate_s3_lifecycle,
    recommend_storage,
)
from warmup_top_k_frequent import top_k_frequent


class TestRdsSqlite(unittest.TestCase):
    def test_relational_crud_foreign_keys_and_join_summary(self) -> None:
        conn = sqlite3.connect(":memory:")
        try:
            init_schema(conn)
            user_id = create_user(conn, "Vedant@Example.com", "Vedant Anasune")
            other_id = create_user(conn, "mentor@example.com", "Mentor")

            add_document(conn, user_id, "uploads/t1/2026/12/a.pdf", "processed", 1200)
            add_document(conn, user_id, "uploads/t1/2026/12/b.pdf", "pending", 800)

            summary = get_user_document_summary(conn)
            self.assertEqual(
                summary,
                [
                    {"email": "vedant@example.com", "doc_count": 2, "total_bytes": 2000},
                    {"email": "mentor@example.com", "doc_count": 0, "total_bytes": 0},
                ],
            )

            with self.assertRaises(sqlite3.IntegrityError):
                add_document(conn, 9999, "uploads/bad.pdf", "pending", 100)

            with self.assertRaises(sqlite3.IntegrityError):
                add_document(conn, other_id, "uploads/bad2.pdf", "unknown", 100)
        finally:
            conn.close()


class TestDynamoDbModel(unittest.TestCase):
    def test_single_table_pk_sk_queries_and_conditional_put(self) -> None:
        table = DynamoSingleTable()
        table.put_item("USER#u1", "PROFILE", {"name": "Vedant"}, if_not_exists=True)
        table.put_item("USER#u1", "DOC#2026-12-31#002", {"title": "Second"})
        table.put_item("USER#u1", "DOC#2026-12-30#001", {"title": "First"})

        self.assertEqual(table.get_item("USER#u1", "PROFILE")["name"], "Vedant")
        docs = table.query_begins_with("USER#u1", "DOC#")
        self.assertEqual([d["title"] for d in docs], ["First", "Second"])

        with self.assertRaises(ConditionalCheckFailedError):
            table.put_item("USER#u1", "PROFILE", {"name": "Dup"}, if_not_exists=True)


class TestS3StoragePlan(unittest.TestCase):
    def test_safe_s3_keys_lifecycle_and_storage_recommendation(self) -> None:
        self.assertEqual(
            build_safe_s3_key("tenant_1", 2026, 12, "../../secret/report.pdf"),
            "uploads/tenant_1/2026/12/report.pdf",
        )
        self.assertEqual(evaluate_s3_lifecycle(10), "STANDARD")
        self.assertEqual(evaluate_s3_lifecycle(45), "STANDARD_IA")
        self.assertEqual(evaluate_s3_lifecycle(120), "GLACIER_IR")
        self.assertEqual(evaluate_s3_lifecycle(400), "EXPIRE")

        self.assertEqual(
            recommend_storage(
                unstructured_blob=True,
                needs_complex_joins=False,
                predictable_single_ms_kv=False,
            ),
            "Amazon S3",
        )
        self.assertEqual(
            recommend_storage(
                unstructured_blob=False,
                needs_complex_joins=True,
                predictable_single_ms_kv=False,
            ),
            "Amazon RDS",
        )
        self.assertEqual(
            recommend_storage(
                unstructured_blob=False,
                needs_complex_joins=False,
                predictable_single_ms_kv=True,
            ),
            "Amazon DynamoDB",
        )


class TestTopKFrequent(unittest.TestCase):
    def test_top_k_frequent(self) -> None:
        self.assertEqual(sorted(top_k_frequent([1, 1, 1, 2, 2, 3], 2)), [1, 2])
        self.assertEqual(top_k_frequent([1], 1), [1])
        self.assertEqual(sorted(top_k_frequent([4, 1, -1, 2, -1, 2, 3], 2)), [-1, 2])


if __name__ == "__main__":
    unittest.main()
