import logging
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
from sqlalchemy.exc import OperationalError

from app.baza import engine
from app.loglar import loglari_qur
from app.oyun.api import router
from app.oyun.interfeys import OyunTapilmadi
from app.oyun.qaydalar import QaydaPozuldu

loglari_qur()
log = logging.getLogger("sirr")

app = FastAPI(title="Sirr otağı")
app.include_router(router)


@app.exception_handler(OyunTapilmadi)
def oyun_tapilmadi(request, xeta):
    return JSONResponse(status_code=404, content={"detail": str(xeta)})


@app.exception_handler(QaydaPozuldu)
def qayda_pozuldu(request, xeta):
    melumat = {"unvan": request.url.path, "sebeb": str(xeta)}
    log.warning("hərəkət rədd edildi", extra={"melumat": melumat})
    return JSONResponse(status_code=409, content={"detail": str(xeta)})


@app.get("/health")
def health():
    try:
        with engine.connect() as baglanti:
            baglanti.execute(text("SELECT 1"))
    except OperationalError:
        raise HTTPException(status_code=503, detail="baza işləmir") from None
    return {"status": "ok"}


# Oyunun səhifəsi. Ən sonda qoşulur ki, yuxarıdakı ünvanları örtməsin.
app.mount("/", StaticFiles(directory=Path(__file__).parent / "sehife", html=True))
