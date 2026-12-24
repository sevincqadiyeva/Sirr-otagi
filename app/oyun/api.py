"""Oyunun HTTP ünvanları. Burada qayda yoxdur: sorğunu alır, interfeysi çağırır."""

from typing import Annotated

from fastapi import APIRouter, Path
from pydantic import BaseModel, Field
from sqlalchemy.orm import sessionmaker

from app.baza import engine
from app.oyun import interfeys

router = APIRouter(prefix="/oyunlar")

# "with Sessiya.begin()" bloku uğurla bitsə, dəyişikliklər bazaya yazılır (commit).
# Blokda xəta olsa, heç nə yazılmır (rollback).
Sessiya = sessionmaker(engine)

BosOlmayanMetn = Annotated[str, Field(min_length=1)]
# Bazada nömrə (Integer) ən çox 2147483647 ola bilər.
OyunId = Annotated[int, Path(ge=1, le=2147483647)]


class KecSorgusu(BaseModel):
    hara: BosOlmayanMetn


class GoturSorgusu(BaseModel):
    esya: BosOlmayanMetn


class AcSorgusu(BaseModel):
    hara: BosOlmayanMetn
    acar: BosOlmayanMetn


@router.post("", status_code=201)
def yeni_oyun():
    with Sessiya.begin() as sessiya:
        return interfeys.yeni_oyun(sessiya)


@router.get("/{oyun_id}")
def veziyyet(oyun_id: OyunId):
    with Sessiya.begin() as sessiya:
        return interfeys.veziyyet(sessiya, oyun_id)


@router.post("/{oyun_id}/kec")
def kec(oyun_id: OyunId, sorgu: KecSorgusu):
    with Sessiya.begin() as sessiya:
        return interfeys.kec(sessiya, oyun_id, sorgu.hara)


@router.post("/{oyun_id}/gotur")
def gotur(oyun_id: OyunId, sorgu: GoturSorgusu):
    with Sessiya.begin() as sessiya:
        return interfeys.gotur(sessiya, oyun_id, sorgu.esya)


@router.post("/{oyun_id}/ac")
def ac(oyun_id: OyunId, sorgu: AcSorgusu):
    with Sessiya.begin() as sessiya:
        return interfeys.ac(sessiya, oyun_id, sorgu.hara, sorgu.acar)


@router.post("/{oyun_id}/terk")
def terk_et(oyun_id: OyunId):
    with Sessiya.begin() as sessiya:
        return interfeys.terk_et(sessiya, oyun_id)
