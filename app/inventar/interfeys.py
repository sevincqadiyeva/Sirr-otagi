"""İnventar modulunun açıq interfeysi. Başqa modullar yalnız bu faylı çağırır."""

from sqlalchemy import select

from app.inventar.modeller import Esya, GoturulmusEsya, Oyuncu


def oyuncu_yarat(sessiya, oyun_id, otaq):
    sessiya.add(Oyuncu(oyun_id=oyun_id, otaq=otaq))


def oyuncunun_otagi(sessiya, oyun_id):
    return sessiya.get_one(Oyuncu, oyun_id).otaq


def oyuncunu_kecir(sessiya, oyun_id, otaq):
    """Oyunçunun otağını dəyişir. Qapını yoxlamır, onu oyun modulu yoxlayır."""
    sessiya.get_one(Oyuncu, oyun_id).otaq = otaq


def oyuncunun_esyalari(sessiya, oyun_id):
    sorgu = select(GoturulmusEsya.esya).where(GoturulmusEsya.oyun_id == oyun_id)
    return list(sessiya.scalars(sorgu.order_by(GoturulmusEsya.esya)))


def otagin_esyalari(sessiya, oyun_id, otaq):
    """Otaqda qalan, yəni bu oyunda hələ götürülməmiş əşyaları qaytarır."""
    goturulmus = oyuncunun_esyalari(sessiya, oyun_id)
    sorgu = select(Esya.ad).where(Esya.otaq == otaq, Esya.ad.not_in(goturulmus))
    return list(sessiya.scalars(sorgu.order_by(Esya.ad)))


def esyani_gotur(sessiya, oyun_id, esya):
    """Əşyanı oyunçuya yazır. Otağı yoxlamır, onu oyun modulu yoxlayır."""
    sessiya.add(GoturulmusEsya(oyun_id=oyun_id, esya=esya))
