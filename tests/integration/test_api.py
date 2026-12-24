"""Oyunu HTTP ilə, həqiqi oyunçu kimi yoxlayır."""

import pytest
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


@pytest.fixture
def oyun():
    """Yeni oyun yaradır və onun ünvanını qaytarır, məsələn, /oyunlar/5."""
    cavab = client.post("/oyunlar")
    assert cavab.status_code == 201
    return f"/oyunlar/{cavab.json()['id']}"


def test_oyun_evvelden_axira_oynanir(oyun):
    client.post(f"{oyun}/kec", json={"hara": "Kitabxana"})
    client.post(f"{oyun}/gotur", json={"esya": "mis açar"})
    client.post(f"{oyun}/ac", json={"hara": "Laboratoriya", "acar": "mis açar"})
    client.post(f"{oyun}/kec", json={"hara": "Laboratoriya"})
    client.post(f"{oyun}/gotur", json={"esya": "qızıl açar"})
    client.post(f"{oyun}/ac", json={"hara": "Çıxış", "acar": "qızıl açar"})
    client.post(f"{oyun}/kec", json={"hara": "Çıxış"})

    veziyyet = client.get(oyun).json()

    assert veziyyet["status"] == "qazanıldı"
    assert veziyyet["gedis_sayi"] == 7
    assert veziyyet["otaq"] == "Çıxış"


def test_qadagan_hereket_409_qaytarir(oyun):
    cavab = client.post(f"{oyun}/kec", json={"hara": "Laboratoriya"})

    assert cavab.status_code == 409
    assert cavab.json() == {"detail": "otaq qonşu deyil"}
    assert client.get(oyun).json()["gedis_sayi"] == 0


def test_terk_edilmis_oyunda_hereket_409_qaytarir(oyun):
    assert client.post(f"{oyun}/terk").json()["status"] == "tərk edildi"

    cavab = client.post(f"{oyun}/kec", json={"hara": "Kitabxana"})

    assert cavab.status_code == 409
    assert cavab.json() == {"detail": "oyun bitib"}


def test_olmayan_oyun_404_qaytarir():
    cavab = client.get("/oyunlar/2147483647")

    assert cavab.status_code == 404
    assert cavab.json() == {"detail": "belə oyun yoxdur"}


def test_bos_melumat_422_qaytarir(oyun):
    assert client.post(f"{oyun}/kec", json={"hara": ""}).status_code == 422
    assert client.post(f"{oyun}/kec", json={}).status_code == 422
    assert client.post(f"{oyun}/kec").status_code == 422


def test_sehv_oyun_nomresi_422_qaytarir():
    assert client.get("/oyunlar/abc").status_code == 422
    assert client.get("/oyunlar/0").status_code == 422
    assert client.get("/oyunlar/99999999999999").status_code == 422
