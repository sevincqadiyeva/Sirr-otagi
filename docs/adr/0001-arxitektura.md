# ADR 0001. Arxitektura: modul monolit

ADR (Architecture Decision Record) vacib qərarın və səbəbinin qısa yazısıdır.

- Status: təklif edilib (PR təsdiqlənəndə "qəbul edilib" olur)
- Tarix: 2026-12-24

## Vəziyyət
Oyunun üç fərqli işi var: xəritə, inventar və oyun qaydaları. Komandada 3 nəfər var və vaxt azdır. Tapşırıq ən azı üç modul və hər modul üçün açıq interfeys tələb edir.

## Qərar
Bir tətbiq və bir baza qururuq. Kod üç modula bölünür:

| Modul | Cavabdehdir |
|---|---|
| `xerite` | otaqlar, qapılar, oyunda açılmış qapılar |
| `inventar` | oyunçunun yeri, əşyalar, götürülmüş əşyalar |
| `oyun` | status, gediş sayı, qaydalar, HTTP API |

- Başqa modul yalnız `interfeys.py` faylı ilə çağırılır.
- `oyun` modulu `xerite` və `inventar` modullarını çağırır, onlar isə `oyun` modulunu çağırmır.
- 6 qaydanın hamısı `app/oyun/qaydalar.py` faylındadır və baza ilə işləmir.

## Baxılan başqa variantlar
- **Mikroservislər** (hər modul ayrıca proqram): 3 proqramı işə salmaq və əlaqələndirmək lazımdır. Bu ölçüdə oyuna artıq mürəkkəblik gətirir.
- **Modulsuz bir fayl**: tez yazılır, amma iş bölgüsü və testlər çətinləşir.

## Nəticələr
- Üstünlük: bir komanda ilə işə düşür, qaydaları bazasız test etmək olur, hər üzvün öz hissəsi var.
- Çatışmazlıq: modulları ayrı-ayrı işə salmaq olmur. Python `interfeys.py` qaydasını özü məcbur etmir, buna PR icmalında baxırıq.
