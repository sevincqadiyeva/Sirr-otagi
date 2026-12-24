FROM python:3.13-slim
WORKDIR /kod

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY alembic.ini .
COPY migrations migrations
COPY app app

# Proqram admin (root) kimi yox, adi istifadəçi kimi işləyir.
USER nobody

# Əvvəl miqrasiyalar, sonra tətbiq.
CMD ["sh", "-c", "alembic upgrade head && exec uvicorn app.main:app --host 0.0.0.0 --port 8000"]
