from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlmodel import Session

from ..db import get_session
from ..schemas import LogRead
from ..services import inventory as svc

router = APIRouter(prefix="/api/logs", tags=["logs"])


@router.get("", response_model=list[LogRead])
def list_logs(
    item_id: Optional[int] = None,
    limit: int = Query(50, ge=1, le=200),
    session: Session = Depends(get_session),
):
    return [LogRead.model_validate(l, from_attributes=True) for l in svc.list_logs(session, item_id, limit)]
