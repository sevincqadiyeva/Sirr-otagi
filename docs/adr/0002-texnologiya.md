# ADR 0002. Texnologiya: Python, FastAPI, PostgreSQL

- Status: təklif edilib (PR təsdiqlənəndə "qəbul edilib" olur)
- Tarix: 2026-12-24

## Vəziyyət
Komanda proqramlaşdırmaya yeni başlayır. Tapşırıq HTTP API, baza, miqrasiya, test, linter və konteyner tələb edir. Hər üzv hər sətri izah etməlidir.

## Qərar

| Alət | Nə üçün |
|---|---|
| Python | sintaksisi qısa və oxunaqlıdır |
| FastAPI | HTTP API; gələn məlumatı yoxlayır və hazır `/docs` səhifəsi verir |
| PostgreSQL | baza; oyunların vəziyyətini saxlayır |
| SQLAlchemy | baza cədvəlləri ilə Python kodu vasitəsilə işləmək |
| Alembic | miqrasiyalar: baza quruluşunun addım-addım dəyişməsi |
| pytest | testlər |
| Ruff, pre-commit | kodun formatını və sadə səhvləri commit-dən əvvəl yoxlamaq |
| Docker Compose | tətbiqi və bazanı bir komanda ilə işə salmaq |
| GitHub Actions | hər PR-da avtomatik yoxlamalar |

## Baxılan başqa variantlar
- **Java və ya C#**: tapşırıq icazə verir, amma eyni iş üçün adətən daha çox kod yazılır.
- **Flask**: sadədir, amma məlumat yoxlaması və `/docs` səhifəsi üçün əlavə kitabxana lazımdır.
- **SQLite**: ayrıca server istəmir, amma biz tətbiqlə bazanın ayrı konteynerlərdə işləməsini göstərmək istəyirik.

## Nəticələr
- Üstünlük: kod qısadır, demonu `/docs` səhifəsindən göstərmək olur.
- Çatışmazlıq: PostgreSQL üçün Docker lazımdır. SQLAlchemy və Alembic-i öyrənmək vaxt aparır.
