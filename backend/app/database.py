import os
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Iterator

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env")
load_dotenv(Path(__file__).resolve().parent.parent.parent / ".env")

DEFAULT_DB = Path(__file__).resolve().parent.parent / "data" / "kidhardik.db"

_ACTIVE_ENGINE = "sqlite"
_LAST_DB_ERROR = ""


def _bool_env(name: str, default: bool = False) -> bool:
    val = os.getenv(name)
    if val is None:
        return default
    return val.strip().lower() in {"1", "true", "yes", "on"}


def get_db_path() -> Path:
    env_path = os.getenv("KIDHARDIK_DB_PATH")
    path = Path(env_path) if env_path else DEFAULT_DB
    path.parent.mkdir(parents=True, exist_ok=True)
    return path


def _pg_params(dbname: str | None = None) -> dict[str, Any]:
    return {
        "host": os.getenv("DB_HOST", "localhost"),
        "port": int(os.getenv("DB_PORT", "5432")),
        "user": os.getenv("DB_USER", "postgres"),
        "password": os.getenv("DB_PASSWORD", "Admin@123"),
        "dbname": dbname or os.getenv("DB_NAME", "kidhardik"),
        "connect_timeout": 3,
    }


def _ensure_postgres_database() -> None:
    import psycopg
    from psycopg import sql

    target_db = os.getenv("DB_NAME", "kidhardik")
    admin_conn = psycopg.connect(**_pg_params(dbname="postgres"), autocommit=True)
    try:
        with admin_conn.cursor() as cur:
            cur.execute("SELECT 1 FROM pg_database WHERE datname = %s", (target_db,))
            if cur.fetchone() is None:
                cur.execute(sql.SQL("CREATE DATABASE {}").format(sql.Identifier(target_db)))
    finally:
        admin_conn.close()


def init_db() -> None:
    global _ACTIVE_ENGINE, _LAST_DB_ERROR

    use_pg = (
        _bool_env("ENABLE_POSTGRES", True)
        and os.getenv("DB_TYPE", "postgres").lower() == "postgres"
        and not _bool_env("KIDHARDIK_FORCE_SQLITE", False)
    )

    if use_pg:
        try:
            import psycopg

            _ensure_postgres_database()
            with psycopg.connect(**_pg_params()) as conn:
                with conn.cursor() as cur:
                    cur.execute(
                        """
                        CREATE TABLE IF NOT EXISTS profiles (
                            id SERIAL PRIMARY KEY,
                            name TEXT NOT NULL,
                            avatar TEXT NOT NULL DEFAULT 'lion',
                            favorite_color TEXT NOT NULL DEFAULT '#FF5E7E',
                            age INTEGER NOT NULL DEFAULT 4,
                            stars INTEGER NOT NULL DEFAULT 0,
                            smilies INTEGER NOT NULL DEFAULT 0,
                            created_at TEXT NOT NULL
                        );
                        """
                    )
                    cur.execute(
                        """
                        CREATE TABLE IF NOT EXISTS progress (
                            id SERIAL PRIMARY KEY,
                            profile_id INTEGER NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
                            subject TEXT NOT NULL,
                            item_id TEXT NOT NULL,
                            activity_type TEXT NOT NULL,
                            stars_earned INTEGER NOT NULL DEFAULT 1,
                            created_at TEXT NOT NULL
                        );
                        """
                    )
                    cur.execute(
                        """
                        CREATE TABLE IF NOT EXISTS artworks (
                            id SERIAL PRIMARY KEY,
                            profile_id INTEGER NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
                            title TEXT NOT NULL,
                            subject TEXT NOT NULL,
                            mode TEXT NOT NULL,
                            image_data TEXT NOT NULL,
                            created_at TEXT NOT NULL
                        );
                        """
                    )
                conn.commit()
            _ACTIVE_ENGINE = "postgres"
            _LAST_DB_ERROR = ""
            return
        except Exception as exc:
            _LAST_DB_ERROR = str(exc)

    # Fallback / test SQLite initialization
    _ACTIVE_ENGINE = "sqlite"
    conn = sqlite3.connect(str(get_db_path()), check_same_thread=False)
    try:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS profiles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                avatar TEXT NOT NULL DEFAULT 'lion',
                favorite_color TEXT NOT NULL DEFAULT '#FF5E7E',
                age INTEGER NOT NULL DEFAULT 4,
                stars INTEGER NOT NULL DEFAULT 0,
                smilies INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS progress (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                profile_id INTEGER NOT NULL,
                subject TEXT NOT NULL,
                item_id TEXT NOT NULL,
                activity_type TEXT NOT NULL,
                stars_earned INTEGER NOT NULL DEFAULT 1,
                created_at TEXT NOT NULL,
                FOREIGN KEY(profile_id) REFERENCES profiles(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS artworks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                profile_id INTEGER NOT NULL,
                title TEXT NOT NULL,
                subject TEXT NOT NULL,
                mode TEXT NOT NULL,
                image_data TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY(profile_id) REFERENCES profiles(id) ON DELETE CASCADE
            );
            """
        )
        conn.commit()
    finally:
        conn.close()


def active_engine() -> str:
    return _ACTIVE_ENGINE


def db_status() -> dict[str, Any]:
    return {
        "engine": _ACTIVE_ENGINE,
        "db_name": os.getenv("DB_NAME", "kidhardik"),
        "db_host": os.getenv("DB_HOST", "localhost"),
        "db_port": int(os.getenv("DB_PORT", "5432")),
        "fallback_reason": _LAST_DB_ERROR or None,
    }


class UnifiedDB:
    """Thin adapter supporting both PostgreSQL (%s) and SQLite (?) uniformly."""

    def __init__(self, conn: Any, is_pg: bool):
        self.conn = conn
        self.is_pg = is_pg

    def _sql(self, query: str) -> str:
        return query.replace("?", "%s") if self.is_pg else query

    def fetchall(self, query: str, params: tuple = ()) -> list[dict[str, Any]]:
        q = self._sql(query)
        if self.is_pg:
            from psycopg.rows import dict_row

            with self.conn.cursor(row_factory=dict_row) as cur:
                cur.execute(q, params)
                return list(cur.fetchall())
        cur = self.conn.execute(q, params)
        return [dict(r) for r in cur.fetchall()]

    def fetchone(self, query: str, params: tuple = ()) -> dict[str, Any] | None:
        q = self._sql(query)
        if self.is_pg:
            from psycopg.rows import dict_row

            with self.conn.cursor(row_factory=dict_row) as cur:
                cur.execute(q, params)
                row = cur.fetchone()
                return dict(row) if row else None
        row = self.conn.execute(q, params).fetchone()
        return dict(row) if row else None

    def execute(self, query: str, params: tuple = ()) -> int:
        q = self._sql(query)
        if self.is_pg:
            with self.conn.cursor() as cur:
                cur.execute(q, params)
                return cur.rowcount
        cur = self.conn.execute(q, params)
        return cur.rowcount

    def insert_returning_id(self, query: str, params: tuple = ()) -> int:
        q = self._sql(query)
        if self.is_pg:
            with self.conn.cursor() as cur:
                cur.execute(f"{q} RETURNING id", params)
                row = cur.fetchone()
                return int(row[0])
        cur = self.conn.execute(q, params)
        return int(cur.lastrowid)


@contextmanager
def get_db() -> Iterator[UnifiedDB]:
    if _ACTIVE_ENGINE == "postgres":
        import psycopg

        conn = psycopg.connect(**_pg_params())
        try:
            yield UnifiedDB(conn, is_pg=True)
            conn.commit()
        finally:
            conn.close()
    else:
        conn = sqlite3.connect(str(get_db_path()), check_same_thread=False)
        conn.row_factory = sqlite3.Row
        try:
            yield UnifiedDB(conn, is_pg=False)
            conn.commit()
        finally:
            conn.close()


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()
