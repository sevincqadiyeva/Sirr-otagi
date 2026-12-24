# Kitabxanalar

Hər kitabxananın real olduğu və lisenziyası 2026-12-23 tarixində PyPI-də (Python kitabxanalarının rəsmi saytı) yoxlanılıb.

## Tətbiq üçün (`requirements.txt`)

| Kitabxana | Versiya | Nə üçün | Lisenziya |
|---|---|---|---|
| [fastapi](https://pypi.org/project/fastapi/) | 0.168.4 | HTTP API | MIT |
| [uvicorn](https://pypi.org/project/uvicorn/) | 0.58.0 | FastAPI tətbiqini işə salan server | BSD-3-Clause |
| [sqlalchemy](https://pypi.org/project/SQLAlchemy/) | 2.1.10 | baza ilə Python kodu vasitəsilə işləmək | MIT |
| [alembic](https://pypi.org/project/alembic/) | 1.20.1 | miqrasiyalar | MIT |
| [psycopg](https://pypi.org/project/psycopg/) | 3.3.11 | PostgreSQL ilə əlaqə | LGPL-3.0-only |

## Yalnız hazırlayanlar üçün (`requirements-dev.txt`)

| Kitabxana | Versiya | Nə üçün | Lisenziya |
|---|---|---|---|
| [pytest](https://pypi.org/project/pytest/) | 9.2.0 | testlər | MIT |
| [pytest-cov](https://pypi.org/project/pytest-cov/) | 7.1.0 | örtük hesabatı | MIT |
| [httpx2](https://pypi.org/project/httpx2/) | 2.18.2 | testlərdə API-yə sorğu göndərmək | BSD-3-Clause |
| [ruff](https://pypi.org/project/ruff/) | 0.17.8 | linter və formatlayıcı | MIT |
| [pre-commit](https://pypi.org/project/pre-commit/) | 4.7.0 | commit-dən əvvəl avtomatik yoxlama | MIT |

## Pipeline-dakı təhlükəsizlik alətləri

Bunlar tətbiqin hissəsi deyil, yalnız yoxlama üçündür.

| Alət | Versiya | Nə üçün | Lisenziya |
|---|---|---|---|
| [semgrep](https://pypi.org/project/semgrep/) | 1.190.0 | kodda təhlükəsizlik səhvlərini axtarır | LGPL-2.1-or-later |
| [trivy-action](https://github.com/aquasecurity/trivy-action) | 0.36.0 | konteynerdə məlum zəiflikləri axtarır (Trivy proqramını işə salır) | Apache-2.0 |

MIT və BSD istifadəyə demək olar ki, məhdudiyyət qoymur. LGPL kitabxananı dəyişmədən istifadə etməyə icazə verir, biz də psycopg-ni dəyişmirik.
