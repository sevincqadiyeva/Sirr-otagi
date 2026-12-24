# İnventar modulu

Oyunçunun hansı otaqda olduğunu, əşyaları və hər oyunda hansı əşyanın götürüldüyünü saxlayır. Qaydaları yoxlamır, bu, oyun modulunun işidir.

## Cədvəllər

| Cədvəl | Nə saxlayır |
|---|---|
| `oyuncular` | hər oyunda oyunçunun olduğu otaq |
| `esyalar` | əşyanın adı və oyunun əvvəlində olduğu otaq |
| `goturulmus_esyalar` | hansı oyunda hansı əşya götürülüb |

Əşyalar bütün oyunlar üçün eynidir, onları `migrations/versions/0002_inventar.py` yazır:

| Əşya | Otaq |
|---|---|
| mis açar | Kitabxana |
| qızıl açar | Laboratoriya |

`oyuncular` və `goturulmus_esyalar` isə hər oyun üçün ayrıdır.

## Açıq interfeys (`app/inventar/interfeys.py`)

| Ad | Nə edir |
|---|---|
| `oyuncu_yarat(sessiya, oyun_id, otaq)` | yeni oyunun oyunçusunu verilən otağa qoyur |
| `oyuncunun_otagi(sessiya, oyun_id)` | oyunçunun otağını qaytarır |
| `oyuncunu_kecir(sessiya, oyun_id, otaq)` | oyunçunun otağını dəyişir |
| `oyuncunun_esyalari(sessiya, oyun_id)` | oyunçudakı əşyaları qaytarır |
| `otagin_esyalari(sessiya, oyun_id, otaq)` | otaqda qalan əşyaları qaytarır |
| `esyani_gotur(sessiya, oyun_id, esya)` | əşyanı oyunçuya yazır |

Otaq adı boşdursa və ya belə otaq yoxdursa, `otagin_esyalari` boş siyahı qaytarır.
