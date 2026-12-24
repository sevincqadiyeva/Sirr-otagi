from fastapi import FastAPI, HTTPException
from sqlalchemy import text
from sqlalchemy.exc import OperationalError

from app.baza import engine

app = FastAPI(title="Sirr otağı")


@app.get("/health")
def health():
    try:
        with engine.connect() as baglanti:
            baglanti.execute(text("SELECT 1"))
    except OperationalError:
        raise HTTPException(status_code=503, detail="baza işləmir") from None
    return {"status": "ok"}
