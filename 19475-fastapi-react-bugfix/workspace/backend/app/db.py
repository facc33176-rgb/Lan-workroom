"""Database engine and session dependency.

INVENTORY_DB selects the SQLite database. "sqlite://" (no path) gives an
in-memory database shared by every connection, which the tests use.
"""
import os

from sqlalchemy.pool import StaticPool
from sqlmodel import Session, SQLModel, create_engine

DB_URL = os.environ.get("INVENTORY_DB", "sqlite:///./inventory.db")

if DB_URL == "sqlite://":
    engine = create_engine(DB_URL, connect_args={"check_same_thread": False}, poolclass=StaticPool)
else:
    engine = create_engine(DB_URL, connect_args={"check_same_thread": False})


def init_db() -> None:
    from . import models  # noqa: F401  (register tables)

    SQLModel.metadata.create_all(engine)


def get_session():
    with Session(engine) as session:
        yield session
