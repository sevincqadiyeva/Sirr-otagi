# Xəritə modulu

Otaqları, qapıları və hər oyunda hansı qapının açıldığını saxlayır. Qaydaları yoxlamır, bu, oyun modulunun işidir.

## Xəritə

```
Giriş --(açıq)-- Kitabxana --(mis açar)-- Laboratoriya --(qızıl açar)-- Çıxış
```

## Cədvəllər

| Cədvəl | Nə saxlayır |
|---|---|
| `otaqlar` | otağın adı |
| `qapilar` | qapının iki otağı və açarının adı (açar boşdursa, qapı həmişə açıqdır) |
| `acilmis_qapilar` | hansı oyunda hansı kilidli qapı açılıb |

Otaqlar və qapılar bütün oyunlar üçün eynidir, onları `migrations/versions/0001_xerite.py` yazır. `acilmis_qapilar` isə hər oyun üçün ayrıdır.

## Açıq interfeys (`app/xerite/interfeys.py`)

| Ad | Nə edir |
|---|---|
| `BASLANGIC_OTAQ`, `CIXIS_OTAQ` | oyunun başladığı və qazanıldığı otaq |
| `qapilar(sessiya, oyun_id, otaq)` | otağın qapılarını qaytarır: `id`, `hara`, `acar`, `aciq` |
| `qapini_ac(sessiya, oyun_id, qapi_id)` | qapını bu oyunda açıq kimi yazır |

Otaq adı boşdursa və ya belə otaq yoxdursa, `qapilar` boş siyahı qaytarır.
