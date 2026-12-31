"""Day 13 DynamoDB single-table key design and query simulator."""

from __future__ import annotations

from collections import defaultdict
from typing import Any


class ConditionalCheckFailedError(RuntimeError):
    """Raised when a DynamoDB attribute_not_exists condition fails."""


class DynamoSingleTable:
    """In-memory single-table model keyed by Partition Key (PK) and Sort Key (SK)."""

    def __init__(self) -> None:
        self._partitions: dict[str, dict[str, dict[str, Any]]] = defaultdict(dict)

    def put_item(
        self,
        pk: str,
        sk: str,
        attributes: dict[str, Any],
        *,
        if_not_exists: bool = False,
    ) -> dict[str, Any]:
        """Insert or overwrite an item, optionally enforcing attribute_not_exists(PK/SK)."""
        partition = self._partitions[pk]
        if if_not_exists and sk in partition:
            raise ConditionalCheckFailedError(f"Item already exists: PK={pk}, SK={sk}")

        item = {"PK": pk, "SK": sk, **attributes}
        partition[sk] = item
        return item

    def get_item(self, pk: str, sk: str) -> dict[str, Any] | None:
        """Direct O(1) lookup by composite primary key (PK + SK)."""
        return self._partitions.get(pk, {}).get(sk)

    def query_begins_with(
        self, pk: str, sk_prefix: str = ""
    ) -> list[dict[str, Any]]:
        """Query a single partition by SK prefix, sorted lexicographically by SK."""
        partition = self._partitions.get(pk, {})
        matching_keys = sorted(k for k in partition if k.startswith(sk_prefix))
        return [partition[k] for k in matching_keys]
