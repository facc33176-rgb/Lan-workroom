from datetime import datetime, timezone
from typing import Optional

from sqlmodel import Field, SQLModel


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class Item(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    sku: str = Field(index=True, unique=True)
    name: str
    category: Optional[str] = None
    description: str = ""
    price: float
    quantity: int = 0
    reorder_level: int = 0
    updated_at: datetime = Field(default_factory=utcnow)


class StockLog(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    item_id: int = Field(index=True, foreign_key="item.id")
    action: str  # "create" | "update" | "adjust"
    detail: str
    created_at: datetime = Field(default_factory=utcnow)
