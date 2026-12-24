"""Oyun modulunun açıq interfeysi: oyunçunun edə bildiyi hərəkətlər.

Hər hərəkət eyni ardıcıllıqla gedir: oyunu tap, qaydanı yoxla, dəyişikliyi yaz, gedişi say.
"""

import logging

from app.inventar import interfeys as inventar
from app.oyun import qaydalar
from app.oyun.modeller import Oyun
from app.xerite import interfeys as xerite

log = logging.getLogger("sirr")


class OyunTapilmadi(Exception):
    """Bu nömrə ilə oyun yoxdur."""


def yeni_oyun(sessiya):
    oyun = Oyun(status=qaydalar.DAVAM_EDIR, gedis_sayi=0)
    sessiya.add(oyun)
    sessiya.flush()  # baza oyuna nömrə (id) verir
    inventar.oyuncu_yarat(sessiya, oyun.id, xerite.BASLANGIC_OTAQ)
    log.info("yeni oyun", extra={"melumat": {"oyun_id": oyun.id}})
    return veziyyet(sessiya, oyun.id)


def veziyyet(sessiya, oyun_id):
    oyun = _oyunu_tap(sessiya, oyun_id)
    otaq = inventar.oyuncunun_otagi(sessiya, oyun_id)
    qapilar = xerite.qapilar(sessiya, oyun_id, otaq)
    return {
        "id": oyun.id,
        "status": oyun.status,
        "gedis_sayi": oyun.gedis_sayi,
        "otaq": otaq,
        "esyalarim": inventar.oyuncunun_esyalari(sessiya, oyun_id),
        "otaqdaki_esyalar": inventar.otagin_esyalari(sessiya, oyun_id, otaq),
        "qapilar": [{"hara": qapi.hara, "aciq": qapi.aciq} for qapi in qapilar],
    }


def kec(sessiya, oyun_id, hara):
    oyun = _davam_eden_oyunu_tap(sessiya, oyun_id)
    otaq = inventar.oyuncunun_otagi(sessiya, oyun_id)
    qaydalar.kecmeyi_yoxla(xerite.qapilar(sessiya, oyun_id, otaq), hara)
    inventar.oyuncunu_kecir(sessiya, oyun_id, hara)
    return _gedisi_say(sessiya, oyun)


def gotur(sessiya, oyun_id, esya):
    oyun = _davam_eden_oyunu_tap(sessiya, oyun_id)
    otaq = inventar.oyuncunun_otagi(sessiya, oyun_id)
    otaqdakilar = inventar.otagin_esyalari(sessiya, oyun_id, otaq)
    oyuncudakilar = inventar.oyuncunun_esyalari(sessiya, oyun_id)
    qaydalar.goturmeyi_yoxla(esya, otaqdakilar, oyuncudakilar)
    inventar.esyani_gotur(sessiya, oyun_id, esya)
    return _gedisi_say(sessiya, oyun)


def ac(sessiya, oyun_id, hara, acar):
    oyun = _davam_eden_oyunu_tap(sessiya, oyun_id)
    otaq = inventar.oyuncunun_otagi(sessiya, oyun_id)
    qapilar = xerite.qapilar(sessiya, oyun_id, otaq)
    oyuncudakilar = inventar.oyuncunun_esyalari(sessiya, oyun_id)
    qapi = qaydalar.acmagi_yoxla(qapilar, hara, acar, oyuncudakilar)
    xerite.qapini_ac(sessiya, oyun_id, qapi.id)
    return _gedisi_say(sessiya, oyun)


def terk_et(sessiya, oyun_id):
    oyun = _davam_eden_oyunu_tap(sessiya, oyun_id)
    oyun.status = qaydalar.TERK_EDILDI
    log.info("oyun tərk edildi", extra={"melumat": {"oyun_id": oyun_id}})
    return veziyyet(sessiya, oyun_id)


# Adı _ ilə başlayan funksiyalar yalnız bu faylın daxilində işlədilir.


def _oyunu_tap(sessiya, oyun_id):
    # with_for_update: eyni oyuna eyni anda gələn iki sorğu növbə ilə işləyir.
    oyun = sessiya.get(Oyun, oyun_id, with_for_update=True)
    if oyun is None:
        raise OyunTapilmadi("belə oyun yoxdur")
    return oyun


def _davam_eden_oyunu_tap(sessiya, oyun_id):
    oyun = _oyunu_tap(sessiya, oyun_id)
    qaydalar.davam_etdiyini_yoxla(oyun.status)
    return oyun


def _gedisi_say(sessiya, oyun):
    oyun.gedis_sayi += 1
    otaq = inventar.oyuncunun_otagi(sessiya, oyun.id)
    oyun.status = qaydalar.yeni_status(otaq, oyun.gedis_sayi)
    melumat = {"oyun_id": oyun.id, "gedis_sayi": oyun.gedis_sayi, "status": oyun.status}
    log.info("gediş qəbul edildi", extra={"melumat": melumat})
    return veziyyet(sessiya, oyun.id)
