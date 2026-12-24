import os

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase

# Docker-də ünvan docker-compose.yml faylından gəlir, testlərdə isə buradakı ünvan işləyir.
DATABASE_URL = os.environ.get("DATABASE_URL", "postgresql+psycopg://sirr:sirr@localhost:5432/sirr")

engine = create_engine(DATABASE_URL)


class Base(DeclarativeBase):
    """Bütün cədvəl siniflərinin ortaq əsası."""
