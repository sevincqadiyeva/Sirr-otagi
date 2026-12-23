from sqlalchemy.orm import Mapped, mapped_column

from app.baza import Base


class Oyun(Base):
    __tablename__ = "oyunlar"

    id: Mapped[int] = mapped_column(primary_key=True)
    status: Mapped[str]
    gedis_sayi: Mapped[int]
