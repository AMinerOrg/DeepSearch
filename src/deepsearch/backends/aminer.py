from __future__ import annotations

import os
from collections.abc import Sequence
from typing import Any

from deepsearch.backends.base import RetrievalBackend
from deepsearch.types import Paper


class AMinerBackend(RetrievalBackend):
    """AMiner Open Platform paper search, metadata, and citation API adapter.

    Credentials are read from ``AMINER_API_KEY`` and are never stored in
    source files. ``base_url`` defaults to the AMiner Open Platform gateway
    and can be overridden via the constructor or ``AMINER_BASE_URL``.
    """

    default_base_url = "https://datacenter.aminer.cn/gateway/open_platform"
    search_path = "/api/paper/qa/search"
    detail_path = "/api/paper/detail/batch"
    relation_path = "/api/paper/relation"
    detail_batch_size = 100

    def __init__(
        self,
        api_key: str | None = None,
        *,
        base_url: str | None = None,
        timeout: float = 30.0,
    ):
        try:
            import requests
        except ImportError as exc:
            raise ImportError("Install the live backend with `pip install -e '.[api]'`.") from exc
        self._requests = requests
        self.api_key = api_key or os.getenv("AMINER_API_KEY", "")
        if not self.api_key:
            raise ValueError("Set AMINER_API_KEY or pass api_key explicitly.")
        resolved_base = (base_url or os.getenv("AMINER_BASE_URL") or self.default_base_url).rstrip("/")
        self.base_url = resolved_base
        self.search_url = f"{resolved_base}{self.search_path}"
        self.detail_url = f"{resolved_base}{self.detail_path}"
        self.relation_url = f"{resolved_base}{self.relation_path}"
        self.timeout = timeout
        self.session = requests.Session()
        self.session.headers.update(
            {
                "Authorization": self.api_key,
                "Content-Type": "application/json;charset=utf-8",
            }
        )

    def search(self, queries: Sequence[str], *, limit: int = 50) -> list[Paper]:
        ids: list[str] = []
        per_query = min(100, max(1, limit // max(1, len(queries))))
        for query in queries:
            response = self.session.post(
                self.search_url,
                json={"query": query, "use_topic": True, "size": per_query, "offset": 0},
                timeout=self.timeout,
            )
            response.raise_for_status()
            data = response.json().get("data")
            payload = data.get("data", []) if isinstance(data, dict) else (data or [])
            for item in payload:
                if isinstance(item, dict):
                    paper_id = item.get("id") or item.get("_id")
                    if paper_id:
                        ids.append(str(paper_id))
        return self._details(_dedupe(ids)[:limit])

    def expand_citations(self, seed_ids: Sequence[str], *, limit: int = 50) -> list[Paper]:
        """Expand citations via AMiner Open Platform ``/api/paper/relation`` (outgoing citations)."""
        related: list[str] = []
        for seed_id in seed_ids:
            response = self.session.get(
                self.relation_url,
                params={"id": seed_id},
                timeout=self.timeout,
            )
            response.raise_for_status()
            related.extend(_extract_related_ids(response.json().get("data")))
        seed_set = set(seed_ids)
        ids = [paper_id for paper_id in _dedupe(related) if paper_id not in seed_set]
        return self._details(ids[:limit])

    def _details(self, paper_ids: Sequence[str]) -> list[Paper]:
        if not paper_ids:
            return []
        papers: list[Paper] = []
        for start in range(0, len(paper_ids), self.detail_batch_size):
            chunk = list(paper_ids[start : start + self.detail_batch_size])
            response = self.session.post(
                self.detail_url,
                json={"ids": chunk},
                timeout=self.timeout,
            )
            response.raise_for_status()
            rows: list[dict[str, Any]] = response.json().get("data", []) or []
            papers.extend(Paper.from_dict(row) for row in rows)
        return papers


def _extract_related_ids(data: Any) -> list[str]:
    if not data:
        return []
    entries = data if isinstance(data, list) else [data]
    ids: list[str] = []
    for entry in entries:
        if isinstance(entry, str):
            ids.append(entry)
            continue
        if not isinstance(entry, dict):
            continue
        cited = entry.get("cited")
        if isinstance(cited, list):
            for item in cited:
                if isinstance(item, dict):
                    paper_id = item.get("id") or item.get("_id")
                    if paper_id:
                        ids.append(str(paper_id))
                elif item:
                    ids.append(str(item))
        elif cited:
            ids.append(str(cited))
    return ids


def _dedupe(values: Sequence[str]) -> list[str]:
    result: list[str] = []
    seen: set[str] = set()
    for value in values:
        if value and value not in seen:
            seen.add(value)
            result.append(value)
    return result

