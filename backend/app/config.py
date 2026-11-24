from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path


BACKEND_DIR = Path(__file__).resolve().parents[1]


def _load_local_env() -> None:
    """Load only the documented backend secrets without overriding the process."""
    path = BACKEND_DIR / ".env.local"
    if not path.is_file():
        return
    allowed = {"DOCTRACE_GEMINI_ENABLED", "DOCTRACE_GEMINI_MAX_CALLS", "GEMINI_API_KEY"}
    try:
        lines = path.read_text(encoding="utf-8").splitlines()
    except OSError:
        return
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        name = name.strip()
        if name not in allowed:
            continue
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in {'"', "'"}:
            value = value[1:-1]
        os.environ.setdefault(name, value)


def _enabled(value: str) -> bool:
    return value.strip().lower() in {"1", "true", "yes", "on"}


def _gemini_call_limit(value: str) -> int:
    try:
        parsed = int(value)
    except ValueError:
        return 5
    return max(1, min(parsed, 5))


_load_local_env()


def _origins(value: str) -> tuple[str, ...]:
    return tuple(x.strip() for x in value.split(",") if x.strip())


@dataclass(frozen=True)
class Settings:
    database_url: str = os.getenv(
        "DOCTRACE_DATABASE_URL", f"sqlite:///{(BACKEND_DIR / 'data' / 'doctrace.db').as_posix()}"
    )
    files_dir: Path = Path(os.getenv("DOCTRACE_FILES_DIR", str(BACKEND_DIR / "data" / "files")))
    max_upload_bytes: int = int(os.getenv("DOCTRACE_MAX_UPLOAD_BYTES", str(25 * 1024 * 1024)))
    max_question_chars: int = 2000
    max_search_chars: int = 500
    max_pdf_pages: int = 500
    max_image_pixels: int = 50_000_000
    max_zip_entries: int = 2500
    max_zip_uncompressed: int = 150 * 1024 * 1024
    max_zip_ratio: int = 200
    worker_count: int = max(1, min(int(os.getenv("DOCTRACE_WORKERS", "2")), 4))
    max_pending_jobs: int = max(1, min(int(os.getenv("DOCTRACE_MAX_PENDING_JOBS", "8")), 64))
    extraction_timeout_seconds: int = max(5, int(os.getenv("DOCTRACE_EXTRACTION_TIMEOUT_SECONDS", "120")))
    cors_origins: tuple[str, ...] = _origins(
        os.getenv(
            "DOCTRACE_CORS_ORIGINS",
            "http://127.0.0.1:5173,http://localhost:5173,http://127.0.0.1:8080,http://localhost:8080",
        )
    )
    seed_default_workspace: str | None = os.getenv("SEED_DEFAULT_WORKSPACE") or None
    similarity_mode: str = os.getenv("DOCTRACE_SIMILARITY_MODE", "tfidf")
    gemini_enabled: bool = _enabled(os.getenv("DOCTRACE_GEMINI_ENABLED", "false"))
    gemini_api_key: str = field(default_factory=lambda: os.getenv("GEMINI_API_KEY", ""), repr=False)
    gemini_max_calls: int = field(
        default_factory=lambda: _gemini_call_limit(os.getenv("DOCTRACE_GEMINI_MAX_CALLS", "5"))
    )
    gemini_model: str = "gemini-3.5-flash-lite"


settings = Settings()
settings.files_dir.mkdir(parents=True, exist_ok=True)

