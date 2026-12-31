"""Day 13 RDS / Relational SQL modeling using Python's built-in sqlite3."""

from __future__ import annotations

import sqlite3


def init_schema(conn: sqlite3.Connection) -> None:
    """Create normalized users and documents tables with foreign keys and indexes."""
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            full_name TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS documents (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            s3_key TEXT NOT NULL UNIQUE,
            status TEXT NOT NULL CHECK (status IN ('pending', 'processed', 'failed')),
            size_bytes INTEGER NOT NULL CHECK (size_bytes >= 0),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE INDEX IF NOT EXISTS idx_documents_user_status
            ON documents(user_id, status);
        """
    )


def create_user(conn: sqlite3.Connection, email: str, full_name: str) -> int:
    """Insert a user using parameterized SQL and return its generated primary key."""
    with conn:
        cursor = conn.execute(
            "INSERT INTO users (email, full_name) VALUES (?, ?);",
            (email.strip().lower(), full_name.strip()),
        )
        assert cursor.lastrowid is not None
        return int(cursor.lastrowid)


def add_document(
    conn: sqlite3.Connection,
    user_id: int,
    s3_key: str,
    status: str,
    size_bytes: int,
) -> int:
    """Insert a document linked to a user inside an ACID transaction."""
    with conn:
        cursor = conn.execute(
            """
            INSERT INTO documents (user_id, s3_key, status, size_bytes)
            VALUES (?, ?, ?, ?);
            """,
            (user_id, s3_key, status, size_bytes),
        )
        assert cursor.lastrowid is not None
        return int(cursor.lastrowid)


def get_user_document_summary(
    conn: sqlite3.Connection,
) -> list[dict[str, int | str]]:
    """Aggregate document counts and total bytes per user using a LEFT JOIN."""
    rows = conn.execute(
        """
        SELECT
            u.email,
            COUNT(d.id) AS doc_count,
            COALESCE(SUM(d.size_bytes), 0) AS total_bytes
        FROM users u
        LEFT JOIN documents d ON d.user_id = u.id
        GROUP BY u.id, u.email
        ORDER BY u.id ASC;
        """
    ).fetchall()

    return [
        {
            "email": str(email),
            "doc_count": int(doc_count),
            "total_bytes": int(total_bytes),
        }
        for email, doc_count, total_bytes in rows
    ]
