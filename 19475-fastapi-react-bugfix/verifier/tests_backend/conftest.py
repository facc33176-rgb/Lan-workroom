import os

os.environ["INVENTORY_DB"] = "sqlite://"

import pytest
from fastapi.testclient import TestClient
from sqlmodel import SQLModel

from app.db import engine
from app.main import app


@pytest.fixture()
def client():
    SQLModel.metadata.drop_all(engine)
    with TestClient(app) as c:  # lifespan creates tables and seeds demo data
        yield c
