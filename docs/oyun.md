# Oyun modulu

Oyunun statusunu və gediş sayını saxlayır, 6 qaydanı yoxlayır və HTTP API verir.

## Fayllar

| Fayl | İşi |
|---|---|
| `app/oyun/qaydalar.py` | 6 qaydanın hamısı, baza ilə işləmir |
| `app/oyun/interfeys.py` | hərəkətlər: oyunu tapır, qaydanı yoxlayır, dəyişikliyi yazır, gedişi sayır |
| `app/oyun/api.py` | HTTP ünvanları, burada qayda yoxdur |
| `app/oyun/modeller.py` | `oyunlar` cədvəli: nömrə, status, gediş sayı |

## Qaydalar və funksiyalar

| Qayda | Funksiya |
|---|---|
| 1. Yalnız qonşu otağa və açıq qapıdan keçmək olar | `kecmeyi_yoxla` |
| 2. Kilidli qapı yalnız düzgün açarla açılır | `acmagi_yoxla` |
| 3. Əşya yalnız olduğun otaqdan və bir dəfə götürülür | `goturmeyi_yoxla` |
| 4. Çıxış otağına girəndə oyun qazanılır | `yeni_status` |
| 5. 20 gedişə çıxışa çatmayan uduzur | `yeni_status` |
| 6. Bitmiş oyunda heç bir hərəkət qəbul edilmir | `davam_etdiyini_yoxla` |

## HTTP API

| Ünvan | Göndərilən məlumat | İş |
|---|---|---|
| `POST /oyunlar` | yoxdur | yeni oyun |
| `GET /oyunlar/{id}` | yoxdur | vəziyyət |
| `POST /oyunlar/{id}/kec` | `{"hara": "Kitabxana"}` | otağa keç |
| `POST /oyunlar/{id}/gotur` | `{"esya": "mis açar"}` | əşya götür |
| `POST /oyunlar/{id}/ac` | `{"hara": "Laboratoriya", "acar": "mis açar"}` | qapını aç |
| `POST /oyunlar/{id}/terk` | yoxdur | oyunu tərk et |

| Cavab | Mənası |
|---|---|
| 200, 201 | qəbul edildi |
| 404 | belə oyun yoxdur |
| 409 | hərəkət qaydaya uyğun deyil, səbəbi `detail` sahəsindədir |
| 422 | göndərilən məlumat boş və ya səhvdir |
