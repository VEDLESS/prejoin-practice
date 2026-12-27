"""Day 02 Python basics: types, control flow, comprehensions, functions, and error handling."""

from __future__ import annotations


class ValidationError(ValueError):
    """Raised when input arguments fail domain validation."""


def format_intern_summary(name: str, day: int, topic: str, completed: bool = False) -> str:
    """Return a formatted status line using f-strings and validation."""
    cleaned_name = name.strip()
    cleaned_topic = topic.strip()
    if not cleaned_name:
        raise ValidationError("name must not be empty")
    if day < 1 or day > 15:
        raise ValidationError("day must be between 1 and 15")
    if not cleaned_topic:
        raise ValidationError("topic must not be empty")

    status = "Completed" if completed else "In Progress"
    return f"{cleaned_name} | Day {day:02d}: {cleaned_topic} [{status}]"


def summarize_numbers(values: list[int | float]) -> dict[str, int | float]:
    """Compute count, total, minimum, maximum, and average for non-empty numeric input."""
    if not values:
        raise ValidationError("values must not be empty")

    total = sum(values)
    return {
        "count": len(values),
        "total": total,
        "min": min(values),
        "max": max(values),
        "average": round(total / len(values), 2),
    }


def filter_passing_scores(scores: list[int], threshold: int = 60) -> list[int]:
    """Return scores meeting or exceeding threshold using a list comprehension."""
    return [score for score in scores if score >= threshold]


def safe_divide(numerator: float, denominator: float) -> float | None:
    """Divide two numbers safely, returning None when denominator is zero."""
    try:
        return numerator / denominator
    except ZeroDivisionError:
        return None


def merge_tags(*tag_groups: list[str], normalize: bool = True) -> list[str]:
    """Combine multiple tag lists into sorted unique tags."""
    unique_tags: set[str] = set()
    for group in tag_groups:
        for raw_tag in group:
            tag = raw_tag.strip()
            if normalize:
                tag = tag.lower()
            if tag:
                unique_tags.add(tag)
    return sorted(unique_tags)
