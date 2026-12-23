"""Oyunun 6 qaydasının hamısı bu fayldadır.

Buradakı funksiyalar baza ilə işləmir, yalnız verilən məlumata baxır.
Hərəkət qadağandırsa, QaydaPozuldu xətası verirlər. Xəta yoxdursa, hərəkət icazəlidir.
"""

from app.xerite.interfeys import CIXIS_OTAQ

DAVAM_EDIR = "davam edir"
QAZANILDI = "qazanıldı"
UDUZULDU = "uduzuldu"
TERK_EDILDI = "tərk edildi"

GEDIS_LIMITI = 20


class QaydaPozuldu(Exception):
    """Hərəkət qaydaya uyğun deyil. Səbəb xətanın mətnindədir."""


def qonsu_qapini_tap(qapilar, hara):
    """Qayda 1 və 2 üçün köməkçi: olduğumuz otaqdan `hara` otağına aparan qapı."""
    for qapi in qapilar:
        if qapi.hara == hara:
            return qapi
    raise QaydaPozuldu("otaq qonşu deyil")


def kecmeyi_yoxla(qapilar, hara):
    """Qayda 1. Yalnız qonşu otağa və açıq qapıdan keçmək olar."""
    qapi = qonsu_qapini_tap(qapilar, hara)
    if not qapi.aciq:
        raise QaydaPozuldu("qapı kilidlidir")


def acmagi_yoxla(qapilar, hara, acar, oyuncunun_esyalari):
    """Qayda 2. Kilidli qapı yalnız düzgün açarla açılır. Açılacaq qapını qaytarır."""
    qapi = qonsu_qapini_tap(qapilar, hara)
    if qapi.aciq:
        raise QaydaPozuldu("qapı artıq açıqdır")
    if acar not in oyuncunun_esyalari:
        raise QaydaPozuldu("bu açar oyunçuda yoxdur")
    if acar != qapi.acar:
        raise QaydaPozuldu("açar uyğun deyil")
    return qapi


def goturmeyi_yoxla(esya, otagin_esyalari, oyuncunun_esyalari):
    """Qayda 3. Əşya yalnız olduğun otaqdan və bir dəfə götürülür."""
    if esya in oyuncunun_esyalari:
        raise QaydaPozuldu("əşya artıq götürülüb")
    if esya not in otagin_esyalari:
        raise QaydaPozuldu("əşya bu otaqda deyil")


def yeni_status(otaq, gedis_sayi):
    """Qayda 4 və 5. Uğurlu gedişdən sonra oyunun statusunu qaytarır."""
    if otaq == CIXIS_OTAQ:
        return QAZANILDI
    if gedis_sayi >= GEDIS_LIMITI:
        return UDUZULDU
    return DAVAM_EDIR


def davam_etdiyini_yoxla(status):
    """Qayda 6. Bitmiş oyunda heç bir hərəkət qəbul edilmir."""
    if status != DAVAM_EDIR:
        raise QaydaPozuldu("oyun bitib")
