"""Xəritə modulunun açıq interfeysi. Başqa modullar yalnız bu faylı çağırır."""

from dataclasses import dataclass

from sqlalchemy import or_, select

from app.xerite.modeller import AcilmisQapi, Qapi

BASLANGIC_OTAQ = "Giriş"
CIXIS_OTAQ = "Çıxış"


@dataclass
class QapiMelumati:
    id: int
    hara: str  # qapının o biri tərəfindəki otaq
    acar: str | None
    aciq: bool


def qapilar(sessiya, oyun_id, otaq):
    """Otağın bütün qapılarını və bu oyunda açıq olub-olmadığını qaytarır."""
    sorgu = select(Qapi).where(or_(Qapi.otaq1 == otaq, Qapi.otaq2 == otaq)).order_by(Qapi.id)
    netice = []
    for qapi in sessiya.scalars(sorgu):
        acilib = sessiya.get(AcilmisQapi, (oyun_id, qapi.id)) is not None
        netice.append(
            QapiMelumati(
                id=qapi.id,
                hara=qapi.otaq2 if qapi.otaq1 == otaq else qapi.otaq1,
                acar=qapi.acar,
                aciq=qapi.acar is None or acilib,
            )
        )
    return netice


def qapini_ac(sessiya, oyun_id, qapi_id):
    """Qapını bu oyunda açıq kimi yazır. Açarı yoxlamır, onu oyun modulu yoxlayır."""
    sessiya.add(AcilmisQapi(oyun_id=oyun_id, qapi_id=qapi_id))
