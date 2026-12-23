from fastapi.testclient import TestClient
from sqlalchemy import create_engine

from app import main

client = TestClient(main.app)


def test_baza_isleyir():
    cavab = client.get("/health")

    assert cavab.status_code == 200
    assert cavab.json() == {"status": "ok"}


def test_baza_islemir(monkeypatch):
    # 1 nömrəli portda baza yoxdur, ona görə qoşulmaq alınmır.
    sehv_engine = create_engine("postgresql+psycopg://sirr:sirr@localhost:1/sirr")
    monkeypatch.setattr(main, "engine", sehv_engine)

    cavab = client.get("/health")

    assert cavab.status_code == 503
