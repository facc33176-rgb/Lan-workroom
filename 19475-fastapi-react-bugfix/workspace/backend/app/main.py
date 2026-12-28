from contextlib import asynccontextmanager

from fastapi import FastAPI
from sqlmodel import Session

from .db import engine, init_db
from .routers import items, logs
from .seed import seed


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    with Session(engine) as s:
        seed(s)
    yield


app = FastAPI(title="Stockroom", lifespan=lifespan)
app.include_router(items.router)
app.include_router(logs.router)


@app.get("/api/health")
def health():
    return {"ok": True}
