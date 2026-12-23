"""Strukturlu loglar: hər log bir sətir JSON-dur, onu proqramla axtarmaq asandır."""

import json
import logging


class JsonFormat(logging.Formatter):
    def format(self, qeyd):
        log = {
            "vaxt": self.formatTime(qeyd),
            "seviyye": qeyd.levelname,
            "mesaj": qeyd.getMessage(),
        }
        # Əlavə məlumat belə verilir: extra={"melumat": {"oyun_id": 5}}
        log.update(getattr(qeyd, "melumat", {}))
        if qeyd.exc_info:
            log["xeta"] = self.formatException(qeyd.exc_info)
        return json.dumps(log, ensure_ascii=False)


def loglari_qur():
    ekran = logging.StreamHandler()
    ekran.setFormatter(JsonFormat())
    logging.basicConfig(level=logging.INFO, handlers=[ekran])

    # Uvicorn-un öz logları da bizim formatda çıxsın.
    for ad in ["uvicorn", "uvicorn.access"]:
        uvicorn_logu = logging.getLogger(ad)
        uvicorn_logu.handlers.clear()
        uvicorn_logu.propagate = True
