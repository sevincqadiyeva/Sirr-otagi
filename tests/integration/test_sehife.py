import pytest
from fastapi.testclient import TestClient

from app.main import app

FAYLLAR = ["/", "/uslub.css", "/oyun.js", "/otaqlar.js", "/sesler.js", "/sekiller/giris.svg"]


@pytest.mark.parametrize("fayl", FAYLLAR)
def test_oyunun_sehifesi_acilir(fayl):
    cavab = TestClient(app).get(fayl)

    assert cavab.status_code == 200
