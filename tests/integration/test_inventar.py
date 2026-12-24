import pytest
from sqlalchemy.exc import IntegrityError

from app.inventar import interfeys

# Həqiqi oyunların nömrəsi 1-dən başlayır, ona görə testlər onlara toxunmur.
OYUN = -1
BASQA_OYUN = -2


def test_oyuncu_verilen_otaqda_baslayir(sessiya):
    interfeys.oyuncu_yarat(sessiya, OYUN, "Giriş")

    assert interfeys.oyuncunun_otagi(sessiya, OYUN) == "Giriş"
    assert interfeys.oyuncunun_esyalari(sessiya, OYUN) == []


def test_oyuncu_basqa_otaga_kecir(sessiya):
    interfeys.oyuncu_yarat(sessiya, OYUN, "Giriş")

    interfeys.oyuncunu_kecir(sessiya, OYUN, "Kitabxana")

    assert interfeys.oyuncunun_otagi(sessiya, OYUN) == "Kitabxana"


def test_esyalar_oz_otaqlarindadir(sessiya):
    assert interfeys.otagin_esyalari(sessiya, OYUN, "Kitabxana") == ["mis açar"]
    assert interfeys.otagin_esyalari(sessiya, OYUN, "Laboratoriya") == ["qızıl açar"]


def test_goturulen_esya_otaqdan_oyuncuya_kecir(sessiya):
    interfeys.esyani_gotur(sessiya, OYUN, "mis açar")

    assert interfeys.oyuncunun_esyalari(sessiya, OYUN) == ["mis açar"]
    assert interfeys.otagin_esyalari(sessiya, OYUN, "Kitabxana") == []


def test_goturulen_esya_basqa_oyunda_yerinde_qalir(sessiya):
    interfeys.esyani_gotur(sessiya, OYUN, "mis açar")

    assert interfeys.oyuncunun_esyalari(sessiya, BASQA_OYUN) == []
    assert interfeys.otagin_esyalari(sessiya, BASQA_OYUN, "Kitabxana") == ["mis açar"]


def test_baza_eyni_esyani_iki_defe_yazmir(sessiya):
    interfeys.esyani_gotur(sessiya, OYUN, "mis açar")
    sessiya.flush()  # yazını commit etmədən bazaya göndərir
    sessiya.expunge_all()  # sessiya birinci yazını unudur, ikincini baza özü rədd etməlidir

    interfeys.esyani_gotur(sessiya, OYUN, "mis açar")

    with pytest.raises(IntegrityError):
        sessiya.flush()


def test_bos_ve_ya_namelum_otaqda_esya_yoxdur(sessiya):
    assert interfeys.otagin_esyalari(sessiya, OYUN, "") == []
    assert interfeys.otagin_esyalari(sessiya, OYUN, "Mətbəx") == []
