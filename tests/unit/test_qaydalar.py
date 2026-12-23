"""Çətin hissənin testləri. Testin adındakı nömrə docs/ssenariler.md faylındakı ssenaridir.

İcazəli hallarda yoxlama funksiyası xəta vermir. Xəta versəydi, test qırmızı olardı.
"""

import pytest

from app.oyun import qaydalar
from app.oyun.qaydalar import QaydaPozuldu
from app.xerite.interfeys import QapiMelumati

GIRISE_ACIQ = QapiMelumati(id=1, hara="Giriş", acar=None, aciq=True)
KITABXANAYA_ACIQ = QapiMelumati(id=1, hara="Kitabxana", acar=None, aciq=True)
LABORATORIYAYA_KILIDLI = QapiMelumati(id=2, hara="Laboratoriya", acar="mis açar", aciq=False)
LABORATORIYAYA_ACIQ = QapiMelumati(id=2, hara="Laboratoriya", acar="mis açar", aciq=True)
CIXISA_KILIDLI = QapiMelumati(id=3, hara="Çıxış", acar="qızıl açar", aciq=False)


# Qayda 1. Yalnız qonşu otağa və açıq qapıdan keçmək olar


def test_1_1_aciq_qapidan_qonsu_otaga_kecmek_olar():
    qaydalar.kecmeyi_yoxla([KITABXANAYA_ACIQ], "Kitabxana")


def test_1_2_qonsu_olmayan_otaga_kecmek_olmaz():
    with pytest.raises(QaydaPozuldu, match="otaq qonşu deyil"):
        qaydalar.kecmeyi_yoxla([KITABXANAYA_ACIQ], "Laboratoriya")


def test_1_3_kilidli_qapidan_kecmek_olmaz():
    with pytest.raises(QaydaPozuldu, match="qapı kilidlidir"):
        qaydalar.kecmeyi_yoxla([GIRISE_ACIQ, LABORATORIYAYA_KILIDLI], "Laboratoriya")


# Qayda 2. Kilidli qapı yalnız düzgün açarla açılır


def test_2_1_duzgun_acar_qapini_acir():
    qapi = qaydalar.acmagi_yoxla(
        [GIRISE_ACIQ, LABORATORIYAYA_KILIDLI], "Laboratoriya", "mis açar", ["mis açar"]
    )

    assert qapi == LABORATORIYAYA_KILIDLI


def test_2_2_sehv_acar_qapini_acmir():
    with pytest.raises(QaydaPozuldu, match="açar uyğun deyil"):
        qaydalar.acmagi_yoxla([CIXISA_KILIDLI], "Çıxış", "mis açar", ["mis açar"])


def test_2_3_oyuncuda_olmayan_acar_qapini_acmir():
    with pytest.raises(QaydaPozuldu, match="bu açar oyunçuda yoxdur"):
        qaydalar.acmagi_yoxla([LABORATORIYAYA_KILIDLI], "Laboratoriya", "mis açar", [])


def test_2_4_basqa_otagin_qapisini_acmaq_olmaz():
    with pytest.raises(QaydaPozuldu, match="otaq qonşu deyil"):
        qaydalar.acmagi_yoxla([KITABXANAYA_ACIQ], "Laboratoriya", "mis açar", ["mis açar"])


def test_2_5_aciq_qapini_yeniden_acmaq_olmaz():
    with pytest.raises(QaydaPozuldu, match="qapı artıq açıqdır"):
        qaydalar.acmagi_yoxla([LABORATORIYAYA_ACIQ], "Laboratoriya", "mis açar", ["mis açar"])


# Qayda 3. Əşya yalnız olduğun otaqdan və bir dəfə götürülür


def test_3_1_otaqdaki_esyani_goturmek_olar():
    qaydalar.goturmeyi_yoxla("mis açar", ["mis açar"], [])


def test_3_2_basqa_otaqdaki_esyani_goturmek_olmaz():
    with pytest.raises(QaydaPozuldu, match="əşya bu otaqda deyil"):
        qaydalar.goturmeyi_yoxla("mis açar", [], [])


def test_3_3_eyni_esyani_iki_defe_goturmek_olmaz():
    with pytest.raises(QaydaPozuldu, match="əşya artıq götürülüb"):
        qaydalar.goturmeyi_yoxla("mis açar", [], ["mis açar"])


# Qayda 4. Çıxış otağına girəndə oyun qazanılır


def test_4_1_cixisa_giren_qazanir():
    assert qaydalar.yeni_status("Çıxış", 7) == "qazanıldı"


def test_4_2_basqa_otaga_giren_qazanmir():
    assert qaydalar.yeni_status("Kitabxana", 1) == "davam edir"


# Qayda 5. 20 gedişə çıxışa çatmayan uduzur


def test_5_1_on_doqquzuncu_gedisde_oyun_davam_edir():
    assert qaydalar.yeni_status("Kitabxana", 19) == "davam edir"


def test_5_2_iyirminci_gedisde_cixisda_olmayan_uduzur():
    assert qaydalar.yeni_status("Kitabxana", 20) == "uduzuldu"


def test_5_3_iyirminci_gedisde_cixisa_giren_qazanir():
    assert qaydalar.yeni_status("Çıxış", 20) == "qazanıldı"


# Qayda 6. Bitmiş oyunda heç bir hərəkət qəbul edilmir


def test_6_1_davam_eden_oyunda_hereket_olar():
    qaydalar.davam_etdiyini_yoxla("davam edir")


def test_6_2_qazanilmis_oyunda_hereket_olmaz():
    with pytest.raises(QaydaPozuldu, match="oyun bitib"):
        qaydalar.davam_etdiyini_yoxla("qazanıldı")


def test_6_3_uduzulmus_oyunda_hereket_olmaz():
    with pytest.raises(QaydaPozuldu, match="oyun bitib"):
        qaydalar.davam_etdiyini_yoxla("uduzuldu")


def test_6_4_terk_edilmis_oyunda_hereket_olmaz():
    with pytest.raises(QaydaPozuldu, match="oyun bitib"):
        qaydalar.davam_etdiyini_yoxla("tərk edildi")
