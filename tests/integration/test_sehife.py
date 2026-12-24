import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.mark.parametrize("fayl", ["/", "/uslub.css", "/oyun.js", "/sekiller/giris.svg"])
def test_oyunun_sehifesi_acilir(fayl):
    cavab = TestClient(app).get(fayl)

    assert cavab.status_code == 200
