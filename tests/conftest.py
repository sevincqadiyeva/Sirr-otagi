import pytest
from sqlalchemy.orm import Session

from app.baza import engine


@pytest.fixture
def sessiya():
    # Test commit etmir, ona görə yazdığı hər şey testin sonunda bazadan silinir.
    with Session(engine) as sessiya:
        yield sessiya
