import json
import logging
import sys

from app.loglar import JsonFormat


def log_yarat(mesaj, xeta=None):
    return logging.LogRecord("sirr", logging.INFO, "fayl.py", 1, mesaj, None, xeta)


def test_log_json_formatindadir():
    qeyd = log_yarat("gediş")
    qeyd.melumat = {"oyun_id": 5}

    log = json.loads(JsonFormat().format(qeyd))

    assert log["seviyye"] == "INFO"
    assert log["mesaj"] == "gediş"
    assert log["oyun_id"] == 5


def test_proqram_xetasi_loga_yazilir():
    try:
        1 / 0
    except ZeroDivisionError:
        qeyd = log_yarat("xəta", sys.exc_info())

    log = json.loads(JsonFormat().format(qeyd))

    assert "ZeroDivisionError" in log["xeta"]
