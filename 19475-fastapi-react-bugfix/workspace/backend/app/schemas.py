from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field, model_validator

# Fields that may never be null on an item.
REQUIRED_FIELDS = ("sku", "name", "price")


class ItemCreate(BaseModel):
    sku: str = Field(min_length=1, max_length=32)
    name: str = Field(min_length=1, max_length=120)
    category: Optional[str] = Field(default=None, max_length=60)
    description: str = Field(default="", max_length=2000)
    price: float = Field(ge=0)
    quantity: int = Field(default=0, ge=0)
    reorder_level: int = Field(default=0, ge=0)


class ItemUpdate(BaseModel):
    """Partial update. Every field is optional; a field that is not sent must stay unchanged.

    `category` may be sent as null to clear it. `quantity` is not editable here:
    stock changes go through POST /api/items/{id}/adjust so they are logged.
    """

    sku: Optional[str] = Field(default=None, min_length=1, max_length=32)
    name: Optional[str] = Field(default=None, min_length=1, max_length=120)
    category: Optional[str] = Field(default=None, max_length=60)
    description: Optional[str] = Field(default=None, max_length=2000)
    price: Optional[float] = Field(default=None, ge=0)
    reorder_level: Optional[int] = Field(default=None, ge=0)

    model_config = {"extra": "forbid"}

    @model_validator(mode="after")
    def required_fields_not_null(self):
        for f in REQUIRED_FIELDS:
            if f in self.model_fields_set and getattr(self, f) is None:
                raise ValueError(f"{f} cannot be null")
        if "description" in self.model_fields_set and self.description is None:
            raise ValueError("description cannot be null (send an empty string)")
        if "reorder_level" in self.model_fields_set and self.reorder_level is None:
            raise ValueError("reorder_level cannot be null")
        return self


class ItemRead(BaseModel):
    id: int
    sku: str
    name: str
    category: Optional[str]
    description: str
    price: float
    quantity: int
    reorder_level: int
    low_stock: bool
    updated_at: datetime


class ItemPage(BaseModel):
    items: List[ItemRead]
    total: int
    page: int
    page_size: int


class StockAdjust(BaseModel):
    delta: int
    reason: str = Field(min_length=1, max_length=200)


class LogRead(BaseModel):
    id: int
    item_id: int
    action: str
    detail: str
    created_at: datetime
