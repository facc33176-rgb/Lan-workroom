"""Load the fictional demo data in seed_data.json into an empty database."""
import json
from pathlib import Path

from sqlmodel import Session, select

from .db import engine, init_db
from .models import Item
from .schemas import ItemCreate
from .services.inventory import create_item

SEED_FILE = Path(__file__).with_name("seed_data.json")


def seed(session: Session) -> int:
    if session.exec(select(Item)).first() is not None:
        return 0
    rows = json.loads(SEED_FILE.read_text(encoding="utf-8"))
    for row in rows:
        create_item(session, ItemCreate(**row))
    return len(rows)


if __name__ == "__main__":
    init_db()
    with Session(engine) as s:
        print(f"seeded {seed(s)} items")
