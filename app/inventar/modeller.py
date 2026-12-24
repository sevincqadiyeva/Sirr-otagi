from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.baza import Base


class Oyuncu(Base):
    """Hər oyunun bir oyunçusu var. Burada onun hansı otaqda olduğu saxlanılır."""

    __tablename__ = "oyuncular"

    oyun_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=False)
    otaq: Mapped[str]


class Esya(Base):
    """Əşya və oyunun əvvəlində olduğu otaq."""

    __tablename__ = "esyalar"

    ad: Mapped[str] = mapped_column(primary_key=True)
    otaq: Mapped[str]


class GoturulmusEsya(Base):
    """Hansı oyunda hansı əşyanın götürüldüyünü saxlayır."""

    __tablename__ = "goturulmus_esyalar"

    oyun_id: Mapped[int] = mapped_column(primary_key=True)
    esya: Mapped[str] = mapped_column(ForeignKey("esyalar.ad"), primary_key=True)
