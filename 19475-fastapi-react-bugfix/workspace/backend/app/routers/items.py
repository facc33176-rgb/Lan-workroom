from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session

from ..db import get_session
from ..schemas import ItemCreate, ItemPage, ItemRead, ItemUpdate, StockAdjust
from ..services import inventory as svc

router = APIRouter(prefix="/api/items", tags=["items"])


def _handle(fn, *args):
    try:
        return fn(*args)
    except svc.NotFound:
        raise HTTPException(status_code=404, detail="item not found")
    except svc.Conflict as e:
        raise HTTPException(status_code=409, detail=str(e))


@router.get("", response_model=ItemPage)
def list_items(
    q: str = "",
    category: Optional[str] = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    session: Session = Depends(get_session),
):
    rows, total = svc.list_items(session, q, category, page, page_size)
    return ItemPage(items=[svc.to_read(r) for r in rows], total=total, page=page, page_size=page_size)


@router.post("", response_model=ItemRead, status_code=201)
def create_item(data: ItemCreate, session: Session = Depends(get_session)):
    return svc.to_read(_handle(svc.create_item, session, data))


@router.get("/{item_id}", response_model=ItemRead)
def get_item(item_id: int, session: Session = Depends(get_session)):
    return svc.to_read(_handle(svc.get_item, session, item_id))


@router.patch("/{item_id}", response_model=ItemRead)
def update_item(item_id: int, payload: ItemUpdate, session: Session = Depends(get_session)):
    return svc.to_read(_handle(svc.update_item, session, item_id, payload))


@router.post("/{item_id}/adjust", response_model=ItemRead)
def adjust(item_id: int, body: StockAdjust, session: Session = Depends(get_session)):
    return svc.to_read(_handle(svc.adjust_stock, session, item_id, body.delta, body.reason))
