# Sirr otağı

Otaq oyunu. Oyunçu qaranlıq qalada fənərlə ipucu axtarır, gizli açarları tapır, qapıları açır və 20 gedişə çıxışa çatmalıdır. Oyun brauzerdə oynanılır, 6 qaydanı server yoxlayır.

```
Giriş --(açıq)-- Kitabxana --(mis açar)-- Laboratoriya --(qızıl açar)-- Çıxış
```

"Müasir proqram təminatı" fənninin semestr layihəsidir. Python, FastAPI və PostgreSQL ilə yazılıb.

## İşə salmaq

Yalnız Docker lazımdır:

```bash
docker compose up --build
```

- Oyun: http://localhost:8000
- HTTP API: http://localhost:8000/docs
- Yoxlama: http://localhost:8000/health, cavab `{"status":"ok"}` olmalıdır

Dayandırmaq üçün `Ctrl+C` basın. Oyunları da silmək üçün:

```bash
docker compose down --volumes
```

## Oynamaq

http://localhost:8000 səhifəsini açın və **Oyuna başla** basın:

- otaq qaranlıqdır, siçan fənərdir: gəzdirin və şübhəli yerlərə basın
- siçanı kənara aparanda otaq sürüşür
- gizli kağızların ucu görünür, fənərlə axtarın
- tapılan kağızlar aşağıda qalır; üç tapmaca onların köməyi ilə həll olunur
- qıfılın çarxlarını siçanın təkəri və ya oxlarla fırladın
- fənərin yağı azalır, otaqlardakı yağ şüşələrini götürün
- kölgə görünəndə işığı onun üstünə tutun, yoxsa kağız oğurlayır
- ulduzlar: qazanmaq, ən çox 9 gediş, ən çox 5 dəqiqə
- keçmək üçün qapıya, götürmək üçün açara basın
- kilidli qapını açmaq üçün əvvəl çantadakı açara, sonra qapıya basın
- məsləhət almaq üçün otaqdakı personaja bir neçə dəfə basın

Axtarış və tapmaca gediş sayılmır. Tapmacalar, kölgə, yağ və vaxt yalnız səhifədədir, API ilə oynayanda yoxdur.

### HTTP API ilə oynamaq

Səhifə də bu ünvanları çağırır. http://localhost:8000/docs səhifəsində ünvanı açın, **Try it out**, sonra **Execute** basın. `id` yeni oyunun cavabında gəlir.

| № | Ünvan | Göndərilən məlumat |
|---|---|---|
| | `POST /oyunlar` | yoxdur |
| 1 | `POST /oyunlar/{id}/kec` | `{"hara": "Kitabxana"}` |
| 2 | `POST /oyunlar/{id}/gotur` | `{"esya": "mis açar"}` |
| 3 | `POST /oyunlar/{id}/ac` | `{"hara": "Laboratoriya", "acar": "mis açar"}` |
| 4 | `POST /oyunlar/{id}/kec` | `{"hara": "Laboratoriya"}` |
| 5 | `POST /oyunlar/{id}/gotur` | `{"esya": "qızıl açar"}` |
| 6 | `POST /oyunlar/{id}/ac` | `{"hara": "Çıxış", "acar": "qızıl açar"}` |
| 7 | `POST /oyunlar/{id}/kec` | `{"hara": "Çıxış"}` |

Sonda status `qazanıldı` olur. Vəziyyətə baxmaq üçün `GET /oyunlar/{id}`, tərk etmək üçün `POST /oyunlar/{id}/terk`.

## Testlər

Python 3.11 və ya daha yeni versiya və Docker lazımdır. Kitabxanaları quraşdırın, bazanı qaldırın, cədvəlləri yaradın:

```bash
pip install -r requirements-dev.txt
docker compose up --detach --wait baza
alembic upgrade head
```

Bütün testlər, örtük hesabatı ilə:

```bash
pytest --cov=app
```

Yalnız qaydaların testləri (baza lazım deyil):

```bash
pytest tests/unit
```

Commit-dən əvvəl avtomatik yoxlamanı bir dəfə qoşun:

```bash
pre-commit install
```

## Quruluş

Modul monolit: bir tətbiq, üç modul. Modullar bir-birini yalnız `interfeys.py` faylı ilə çağırır.

| Qovluq | İşi |
|---|---|
| `app/xerite` | otaqlar və qapılar |
| `app/inventar` | oyunçu və əşyalar |
| `app/oyun` | gedişlər, HTTP API, 6 qayda (`qaydalar.py`) |
| `app/sehife` | oyunun səhifəsi: görüntü və tapmacalar (HTML, CSS, JavaScript); 6 qayda burada deyil |
| `migrations` | baza miqrasiyaları |
| `tests` | unit və inteqrasiya testləri |

## Sənədlər

- [User story-lər](docs/user-stories.md)
- [Qaydaların ssenariləri](docs/ssenariler.md) (Given-When-Then)
- [ADR 0001: arxitektura](docs/adr/0001-arxitektura.md), [ADR 0002: texnologiya](docs/adr/0002-texnologiya.md)
- [C4 diaqramları](docs/c4.md)
- Modullar: [xəritə](docs/xerite.md), [inventar](docs/inventar.md), [oyun](docs/oyun.md)
- [Kitabxanalar və lisenziyalar](docs/kitabxanalar.md)

Layihə AI (Claude) köməyi ilə hazırlanıb. AI-ın yazdığı hissə hər pull request-də göstərilir.
