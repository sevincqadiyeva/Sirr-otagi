from sqlalchemy import select

from app.xerite import interfeys
from app.xerite.modeller import Otaq

# Həqiqi oyunların nömrəsi 1-dən başlayır, ona görə testlər onlara toxunmur.
OYUN = -1
BASQA_OYUN = -2


def test_dord_otaq_var(sessiya):
    otaqlar = set(sessiya.scalars(select(Otaq.ad)))

    assert otaqlar == {"Giriş", "Kitabxana", "Laboratoriya", "Çıxış"}
    assert interfeys.BASLANGIC_OTAQ in otaqlar
    assert interfeys.CIXIS_OTAQ in otaqlar


def test_acarsiz_qapi_aciqdir(sessiya):
    [qapi] = interfeys.qapilar(sessiya, OYUN, "Giriş")

    assert qapi.hara == "Kitabxana"
    assert qapi.acar is None
    assert qapi.aciq is True


def test_qapi_her_iki_terefden_gorunur(sessiya):
    qapilar = interfeys.qapilar(sessiya, OYUN, "Kitabxana")

    assert [qapi.hara for qapi in qapilar] == ["Giriş", "Laboratoriya"]


def test_acarli_qapi_evvelce_kilidlidir(sessiya):
    [qapi] = interfeys.qapilar(sessiya, OYUN, "Çıxış")

    assert qapi.acar == "qızıl açar"
    assert qapi.aciq is False


def test_acilan_qapi_yalniz_hemin_oyunda_aciqdir(sessiya):
    [qapi] = interfeys.qapilar(sessiya, OYUN, "Çıxış")

    interfeys.qapini_ac(sessiya, OYUN, qapi.id)

    assert interfeys.qapilar(sessiya, OYUN, "Çıxış")[0].aciq is True
    assert interfeys.qapilar(sessiya, BASQA_OYUN, "Çıxış")[0].aciq is False


def test_bos_ve_ya_namelum_otagin_qapisi_yoxdur(sessiya):
    assert interfeys.qapilar(sessiya, OYUN, "") == []
    assert interfeys.qapilar(sessiya, OYUN, "Mətbəx") == []
