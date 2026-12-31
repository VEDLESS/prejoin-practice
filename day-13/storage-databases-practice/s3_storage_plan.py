"""Day 13 S3 key modeling, lifecycle tiering, and AWS storage selector."""

from __future__ import annotations

import re

SAFE_SEGMENT = re.compile(r"[^a-zA-Z0-9._-]+")


def build_safe_s3_key(tenant_id: str, year: int, month: int, filename: str) -> str:
    """Build a sanitized S3 object key preventing path traversal."""
    clean_tenant = SAFE_SEGMENT.sub("-", tenant_id.strip()).strip("-")
    clean_file = SAFE_SEGMENT.sub("-", filename.replace("\\", "/").split("/")[-1]).strip("-")
    if not clean_tenant or not clean_file:
        raise ValueError("tenant_id and filename must contain valid characters")
    if month < 1 or month > 12:
        raise ValueError("month must be between 1 and 12")
    return f"uploads/{clean_tenant}/{year:04d}/{month:02d}/{clean_file}"


def evaluate_s3_lifecycle(age_days: int) -> str:
    """Determine S3 storage class / expiration tier from object age in days."""
    if age_days < 0:
        raise ValueError("age_days must be non-negative")
    if age_days >= 365:
        return "EXPIRE"
    if age_days >= 90:
        return "GLACIER_IR"
    if age_days >= 30:
        return "STANDARD_IA"
    return "STANDARD"


def recommend_storage(
    *,
    unstructured_blob: bool,
    needs_complex_joins: bool,
    predictable_single_ms_kv: bool,
) -> str:
    """Recommend S3, Amazon RDS, or DynamoDB from access pattern requirements."""
    if unstructured_blob:
        return "Amazon S3"
    if needs_complex_joins:
        return "Amazon RDS"
    if predictable_single_ms_kv:
        return "Amazon DynamoDB"
    return "Amazon RDS"
