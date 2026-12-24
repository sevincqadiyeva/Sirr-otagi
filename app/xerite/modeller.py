from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.baza import Base


class Otaq(Base):
    __tablename__ = "otaqlar"

    ad: Mapped[str] = mapped_column(primary_key=True)


class Qapi(Base):
    """İki otaq arasındakı qapı. Açarı yoxdursa, qapı həmişə açıqdır."""

    __tablename__ = "qapilar"

    id: Mapped[int] = mapped_column(primary_key=True)
    otaq1: Mapped[str] = mapped_column(ForeignKey("otaqlar.ad"))
    otaq2: Mapped[str] = mapped_column(ForeignKey("otaqlar.ad"))
    acar: Mapped[str | None]


class AcilmisQapi(Base):
    """Hansı oyunda hansı kilidli qapının açıldığını saxlayır."""

    __tablename__ = "acilmis_qapilar"

    oyun_id: Mapped[int] = mapped_column(primary_key=True)
    qapi_id: Mapped[int] = mapped_column(ForeignKey("qapilar.id"), primary_key=True)
