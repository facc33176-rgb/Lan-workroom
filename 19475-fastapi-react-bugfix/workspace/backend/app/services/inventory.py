"""Business logic for items. Routers stay thin and call into here."""
from typing import Optional, Tuple

from sqlalchemy import func, or_
from sqlmodel import Session, select

from ..models import Item, StockLog, utcnow
from ..schemas import REQUIRED_FIELDS, ItemCreate, ItemRead, ItemUpdate


class NotFound(Exception):
    pass


class Conflict(Exception):
    pass


def to_read(item: Item) -> ItemRead:
    return ItemRead(
        id=item.id,
        sku=item.sku,
        name=item.name,
        category=item.category,
        description=item.description,
        price=item.price,
        quantity=item.quantity,
        reorder_level=item.reorder_level,
        low_stock=item.quantity <= item.reorder_level,
        updated_at=item.updated_at,
    )


def _log(session: Session, item_id: int, action: str, detail: str) -> None:
    session.add(StockLog(item_id=item_id, action=action, detail=detail))


def _sku_taken(session: Session, sku: str, exclude_id: Optional[int] = None) -> bool:
    q = select(Item).where(Item.sku == sku)
    if exclude_id is not None:
        q = q.where(Item.id != exclude_id)
    return session.exec(q).first() is not None


def get_item(session: Session, item_id: int) -> Item:
    item = session.get(Item, item_id)
    if item is None:
        raise NotFound(item_id)
    return item


def list_items(
    session: Session, q: str = "", category: Optional[str] = None, page: int = 1, page_size: int = 20
) -> Tuple[list, int]:
    stmt = select(Item)
    count = select(func.count()).select_from(Item)
    if q:
        like = f"%{q.lower()}%"
        cond = or_(func.lower(Item.name).like(like), func.lower(Item.sku).like(like))
        stmt = stmt.where(cond)
        count = count.where(cond)
    if category:
        stmt = stmt.where(Item.category == category)
        count = count.where(Item.category == category)
    total = session.exec(count).one()
    rows = session.exec(stmt.order_by(Item.id).offset((page - 1) * page_size).limit(page_size)).all()
    return list(rows), total


def create_item(session: Session, data: ItemCreate) -> Item:
    if _sku_taken(session, data.sku):
        raise Conflict(f"sku {data.sku} already exists")
    item = Item(**data.model_dump())
    session.add(item)
    session.flush()
    _log(session, item.id, "create", f"created with quantity {item.quantity}")
    session.commit()
    session.refresh(item)
    return item


def update_item(session: Session, item_id: int, payload: ItemUpdate) -> Item:
    item = get_item(session, item_id)
    updates = payload.model_dump()
    if updates.get("sku") and _sku_taken(session, updates["sku"], exclude_id=item_id):
        raise Conflict(f"sku {updates['sku']} already exists")

    changed = []
    for field, value in updates.items():
        # required columns can't take None, skip them so the row stays valid
        if field in REQUIRED_FIELDS and value is None:
            continue
        if field in ("description", "reorder_level") and value is None:
            value = "" if field == "description" else 0
        if getattr(item, field) != value:
            setattr(item, field, value)
            changed.append(field)

    if changed:
        item.updated_at = utcnow()
        _log(session, item.id, "update", "changed: " + ", ".join(sorted(changed)))
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


def adjust_stock(session: Session, item_id: int, delta: int, reason: str) -> Item:
    item = get_item(session, item_id)
    new_qty = item.quantity + delta
    if new_qty < 0:
        raise Conflict(f"stock would go negative ({item.quantity} {delta:+d})")
    item.quantity = new_qty
    item.updated_at = utcnow()
    _log(session, item.id, "adjust", f"{delta:+d} ({reason}) -> {new_qty}")
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


def list_logs(session: Session, item_id: Optional[int] = None, limit: int = 50) -> list:
    stmt = select(StockLog)
    if item_id is not None:
        stmt = stmt.where(StockLog.item_id == item_id)
    return list(session.exec(stmt.order_by(StockLog.id.desc()).limit(limit)).all())
