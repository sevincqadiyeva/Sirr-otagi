"""Qaydaların həqiqi baza ilə, üç modul birlikdə işləməsini yoxlayır."""

import pytest

from app.oyun import interfeys
from app.oyun.qaydalar import QaydaPozuldu


@pytest.fixture
def oyun_id(sessiya):
    return interfeys.yeni_oyun(sessiya)["id"]


def test_yeni_oyun(sessiya, oyun_id):
    assert interfeys.veziyyet(sessiya, oyun_id) == {
        "id": oyun_id,
        "status": "davam edir",
        "gedis_sayi": 0,
        "otaq": "Giriş",
        "esyalarim": [],
        "otaqdaki_esyalar": [],
        "qapilar": [{"hara": "Kitabxana", "aciq": True}],
    }


def test_yeddi_gedisle_qelebe(sessiya, oyun_id):
    interfeys.kec(sessiya, oyun_id, "Kitabxana")
    interfeys.gotur(sessiya, oyun_id, "mis açar")
    interfeys.ac(sessiya, oyun_id, "Laboratoriya", "mis açar")
    interfeys.kec(sessiya, oyun_id, "Laboratoriya")
    interfeys.gotur(sessiya, oyun_id, "qızıl açar")
    interfeys.ac(sessiya, oyun_id, "Çıxış", "qızıl açar")
    netice = interfeys.kec(sessiya, oyun_id, "Çıxış")

    assert netice["status"] == "qazanıldı"
    assert netice["gedis_sayi"] == 7
    assert netice["esyalarim"] == ["mis açar", "qızıl açar"]


def test_iyirminci_gedisde_meglubiyyet(sessiya, oyun_id):
    # Kitabxanaya gedib Girişə qayıtmaq 2 gedişdir.
    for _ in range(9):
        interfeys.kec(sessiya, oyun_id, "Kitabxana")
        interfeys.kec(sessiya, oyun_id, "Giriş")

    on_doqquzuncu = interfeys.kec(sessiya, oyun_id, "Kitabxana")
    iyirminci = interfeys.kec(sessiya, oyun_id, "Giriş")

    assert on_doqquzuncu["status"] == "davam edir"
    assert iyirminci["status"] == "uduzuldu"
    assert iyirminci["gedis_sayi"] == 20


def test_qadagan_hereket_hec_neyi_deyismir(sessiya, oyun_id):
    evvel = interfeys.veziyyet(sessiya, oyun_id)

    with pytest.raises(QaydaPozuldu):
        interfeys.kec(sessiya, oyun_id, "Çıxış")
    with pytest.raises(QaydaPozuldu):
        interfeys.gotur(sessiya, oyun_id, "mis açar")
    with pytest.raises(QaydaPozuldu):
        interfeys.ac(sessiya, oyun_id, "Laboratoriya", "mis açar")

    assert interfeys.veziyyet(sessiya, oyun_id) == evvel


def test_bitmis_oyunda_dord_hereketin_hec_biri_olmur(sessiya, oyun_id):
    netice = interfeys.terk_et(sessiya, oyun_id)
    assert netice["status"] == "tərk edildi"

    with pytest.raises(QaydaPozuldu, match="oyun bitib"):
        interfeys.kec(sessiya, oyun_id, "Kitabxana")
    with pytest.raises(QaydaPozuldu, match="oyun bitib"):
        interfeys.gotur(sessiya, oyun_id, "mis açar")
    with pytest.raises(QaydaPozuldu, match="oyun bitib"):
        interfeys.ac(sessiya, oyun_id, "Kitabxana", "mis açar")
    with pytest.raises(QaydaPozuldu, match="oyun bitib"):
        interfeys.terk_et(sessiya, oyun_id)


def test_olmayan_oyun_tapilmir(sessiya):
    with pytest.raises(interfeys.OyunTapilmadi):
        interfeys.veziyyet(sessiya, -1)


def test_gedis_loga_yazilir(sessiya, oyun_id, caplog):
    caplog.set_level("INFO")

    interfeys.kec(sessiya, oyun_id, "Kitabxana")

    qeyd = caplog.records[-1]
    assert qeyd.getMessage() == "gediş qəbul edildi"
    assert qeyd.melumat == {"oyun_id": oyun_id, "gedis_sayi": 1, "status": "davam edir"}
