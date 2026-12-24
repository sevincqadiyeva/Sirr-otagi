# Müdafiə hazırlığı

Cavabları əzbərləməyin. Hər cavabdan sonra uyğun faylı açın və sətri göstərin. Komandanın nə etdiyini deyən cavabları (6 və 20) yalnız həqiqətən belə olubsa deyin.

## 1. Demo, 3 dəqiqə

**Müdafiədən 30 dəqiqə əvvəl:** yeni Codespace açın, `docker compose build` və `docker compose pull baza` yazın (yükləmə demoda vaxt aparmasın). Brauzerdə README, Actions və `ci.yml` səhifələri hazır olsun.

| Vaxt | Kim | Nə edir | Nə deyir |
|---|---|---|---|
| 0:00 | Nilufər | `docker compose up` yazır, `/health` ünvanını açır | "Bir əmrlə tətbiq və baza qalxır, miqrasiyalar özü işləyir." |
| 0:40 | Sevinc | oyunu açır (`localhost:8000`), **Oyuna başla**, yuxarıdakı xəritədən **Laboratoriya** basır | "Qonşu deyil. Qaydanı səhifə yox, server yoxlayır: 409 və səbəb gəlir." |
| 1:10 | Sevinc | oyunu 7 gedişə bitirir (aşağıdakı cədvəl) | "Sonda status qazanıldı olur." |
| 2:00 | Sevinc | `/docs` səhifəsində həmin oyuna yenə `kec` göndərir | "Bitmiş oyun hərəkət qəbul etmir." |
| 2:15 | Zenfira | terminaldakı JSON logları göstərir | "Hər gediş və hər rədd oyun nömrəsi və ya ünvanla yazılır." |
| 2:30 | Zenfira | Actions səhifəsində `main` budağının son yaşıl işini açır | "Lint, testlər, örtük, konteyner, Trivy və Semgrep." |

**Oyunun cavabları.** Demoda ipucu axtarmağa vaxt yoxdur, bu sıra ilə gedin:

| № | Otaq | Nə etmək | Gediş |
|---|---|---|---|
| 1 | Giriş | sağdakı qapı | 1 |
| 2 | Kitabxana | pəncərənin solundakı rəf, yuxarıdan ikinci mərtəbə, sağ kənarda qara kitab → çarxlarda `5`, `3`, `4` yığıb **Aç** | |
| 3 | Kitabxana | mis açar | 2 |
| 4 | Kitabxana | çantada mis açar → kilidli qapı, sonra yenə qapı | 3, 4 |
| 5 | Laboratoriya | mayelər: sarı, bənövşəyi, qırmızı, mavi (narıncıya toxunmayın) | |
| 6 | Laboratoriya | qızıl açar | 5 |
| 7 | Laboratoriya | çantada qızıl açar → kilidli qapı → çarxlarda `S`, `İ`, `R`, `R` yığıb **Aç**, sonra yenə qapı | 6, 7 |

Qırmızı gözlü kölgə gəlsə, siçanı onun üstündə bir saniyə saxlayın, qaçacaq. Çatsa da qorxulu deyil: demoda kağızlar lazım deyil.

Cavablar haradan gəlir: 5 mərtəbə, 3 uçan kitab, 4 şam. Kağız IV: limon 2, üzüm 4, qan 7, dəniz 9; lövhə: yüngüldən ağıra. Kağızların küncündəki hərflər: S, İ, R, R.

`/docs` səhifəsi internet istəyir. Açılmasa, hərəkətləri terminaldan göndərin (`1` yerinə birinci cavabdakı `id` yazılır):

```bash
curl -X POST http://localhost:8000/oyunlar
curl -X POST http://localhost:8000/oyunlar/1/kec -H "Content-Type: application/json" -d '{"hara": "Kitabxana"}'
```

## 2. Fərdi suallar

### Nilufər: xəritə modulu, Docker, README

| Kod | Nə edir | Niyə buradadır | Giriş boş olsa | Test |
|---|---|---|---|---|
| `xerite/interfeys.py`, `qapilar` | otağın qapılarını və bu oyunda açıq olub-olmadığını qaytarır | başqa modullar xəritəni yalnız buradan öyrənir | boş otaq adı → boş siyahı | `test_xerite.py`: `test_bos_ve_ya_namelum_otagin_qapisi_yoxdur` |
| `xerite/interfeys.py`, `qapini_ac` | qapını bu oyunda açıq kimi yazır | qərarı oyun modulu verir, xəritə yalnız yadda saxlayır | boş nömrəni baza qəbul etmir; API buraya çatmır, çünki əvvəl qayda qapını tapmalıdır | `test_acilan_qapi_yalniz_hemin_oyunda_aciqdir` |
| `migrations/versions/0001_xerite.py` | 3 cədvəl yaradır, otaqları və qapıları yazır | bazanın quruluşu hamıda eyni olsun | giriş almır | `test_dord_otaq_var` |
| `main.py`, `health` | bazaya `SELECT 1` göndərir | tətbiqin və bazanın sağlam olduğunu göstərir | giriş almır; baza sönübsə, 503 | `test_health.py` |
| `Dockerfile` | tətbiqi konteynerə yığır, `pip`-i silir, `nobody` istifadəçisi ilə işlədir | hər kompüterdə eyni işləsin | giriş almır | pipeline-da `konteyner` işi |
| `docker-compose.yml` | bazanı, o hazır olandan sonra tətbiqi qaldırır | bir əmr kifayət etsin | giriş almır | pipeline-da `konteyner` işi |

### Zenfira: inventar modulu, pipeline, API testləri

| Kod | Nə edir | Niyə buradadır | Giriş boş olsa | Test |
|---|---|---|---|---|
| `inventar/interfeys.py`, `otagin_esyalari` | otaqda qalan əşyaları qaytarır | götürülmüş əşya otaqda görünməsin | boş otaq adı → boş siyahı | `test_inventar.py`: `test_bos_ve_ya_namelum_otaqda_esya_yoxdur` |
| `inventar/interfeys.py`, `esyani_gotur` | əşyanı oyunçuya yazır | qərarı oyun modulu verir, inventar yalnız yadda saxlayır | API boş adı 422 ilə rədd edir, buraya çatmır | `test_goturulen_esya_otaqdan_oyuncuya_kecir` |
| `inventar/modeller.py`, `GoturulmusEsya` | iki sütunlu açar: oyun və əşya | baza eyni əşyanı iki dəfə yazmasın | boş dəyəri baza qəbul etmir | `test_baza_eyni_esyani_iki_defe_yazmir` |
| `.github/workflows/ci.yml` | lint, testlər, örtük, konteyner, Trivy, Semgrep | səhv kod `main`-ə düşməsin | giriş almır | hər PR-da özü işləyir |
| `tests/integration/test_api.py` | oyunu HTTP ilə oynayır | cavab kodlarını (409, 404, 422) yoxlayır | `test_bos_melumat_422_qaytarir` | testin özüdür |

### Sevinc: oyun modulu, qaydalar, loglar

| Kod | Nə edir | Niyə buradadır | Giriş boş olsa | Test |
|---|---|---|---|---|
| `oyun/qaydalar.py`, `kecmeyi_yoxla` | qayda 1: qonşu otaq və açıq qapı | bütün qaydalar bir yerdə olsun | qapı siyahısı boşdursa, "otaq qonşu deyil" | `test_1_1`, `test_1_2`, `test_1_3` |
| `acmagi_yoxla` | qayda 2: düzgün açar | eyni | oyunçunun əşyası yoxdursa, "bu açar oyunçuda yoxdur" | `test_2_1` ... `test_2_5` |
| `goturmeyi_yoxla` | qayda 3: olduğun otaq, bir dəfə | eyni | otaq boşdursa, "əşya bu otaqda deyil" | `test_3_1` ... `test_3_3` |
| `yeni_status` | qayda 4 və 5: qələbə və limit | eyni | giriş həmişə bizim koddan gəlir, boş olmur | `test_4_1` ... `test_5_3` |
| `davam_etdiyini_yoxla` | qayda 6: bitmiş oyun | eyni | boş status "davam edir" deyil, ona görə rədd edilir | `test_6_1` ... `test_6_4` |
| `oyun/interfeys.py` | oyunu tapır, qaydanı yoxlayır, yazır, gedişi sayır | üç modulu birləşdirir | API boş mətni 422 ilə rədd edir | `test_oyun.py` |
| `app/sehife/oyun.js` | gedişi API sorğusuna çevirir, cavabı ekrana çəkir; tapmacalar, kölgə, yağ və vaxt da buradadır (mətnlər `otaqlar.js`, səslər `sesler.js` faylında) | 6 qayda serverdədir; bunlar yalnız ekrandadır, ona görə API ilə oynayanda yoxdur | qıfıl bağlansa, heç nə olmur | `test_sehife.py` səhifənin açıldığını yoxlayır |
| `loglar.py` | logu bir sətir JSON edir | loglarda axtarmaq asan olsun | əlavə məlumat yoxdursa, yalnız vaxt, səviyyə və mesaj yazılır | `test_loglar.py` |

## 3. Canlı dəyişiklik, 10 dəqiqə

### Hər dəyişiklik üçün eyni yol

1. Tapşırığı öz sözlərinizlə təkrar edin.
2. Yeni budaq: `git switch -c canli-deyisiklik`.
3. Bazanı qaldırın (məşqdən əvvəl bir dəfə): `docker compose up --detach --wait baza`, sonra `pip install -r requirements-dev.txt` və `alembic upgrade head`.
4. Kodu dəyişin.
5. `ruff check --fix . && ruff format .`
6. `pytest`. Qırmızı testə baxın: qayda qəsdən dəyişibsə, testi yeniləyin, yoxsa kodu düzəldin.
7. Nəyi niyə dəyişdiyinizi izah edin.

Yeni miqrasiya yaratmaq: `alembic revision -m "ad" --rev-id 0004`, faylı doldurmaq, sonra `alembic upgrade head`. Köhnə miqrasiyanı dəyişməyin: o artıq bazada işləyib və ikinci dəfə işləməyəcək.

Aşağıdakı məşqlərin hamısı layihənin nüsxəsində edilib və testlərlə yoxlanıb. Hər məşqdən sonra dəyişikliyi geri qaytarın.

### Məşq 1. Gediş limiti 20 yox, 10 olsun

| Fayl | Dəyişiklik |
|---|---|
| `app/oyun/qaydalar.py` | `GEDIS_LIMITI = 10` |
| `tests/unit/test_qaydalar.py` | 5.1-də 19 → 9, 5.2 və 5.3-də 20 → 10 |
| `tests/integration/test_oyun.py` | `range(9)` → `range(4)`, sonda 20 → 10 |
| `app/sehife/oyun.js` | `GEDIS_LIMITI = 10` (yalnız ekrandakı yazı) |
| `app/sehife/index.html`, `README.md`, `docs/user-stories.md`, `docs/ssenariler.md`, `docs/oyun.md` | mətndəki 20 |

Qırmızı olan testlər: `test_5_1...` və `test_iyirminci_gedisde_meglubiyyet`.

### Məşq 2. Yeni otaq: Kitabxananın yanında Zirzəmi, qapısı açıq

Yalnız yeni miqrasiya lazımdır, Python kodu dəyişmir:

```python
def upgrade():
    op.execute("INSERT INTO otaqlar (ad) VALUES ('Zirzəmi')")
    op.execute("INSERT INTO qapilar VALUES (4, 'Kitabxana', 'Zirzəmi', NULL)")


def downgrade():
    op.execute("DELETE FROM qapilar WHERE id = 4")
    op.execute("DELETE FROM otaqlar WHERE ad = 'Zirzəmi'")
```

Qırmızı olan testlər (`test_xerite.py`): `test_dord_otaq_var` və `test_qapi_her_iki_terefden_gorunur`. Gözlənilən siyahılara "Zirzəmi" əlavə edin.

Oyunun səhifəsində yeni otaq ümumi şəkillə görünür. Öz şəkli və personajı olsun deyə `app/sehife/otaqlar.js` faylında `OTAQLAR` siyahısına sətir əlavə edin.

### Məşq 3. Yeni açar: Zirzəmi gümüş açarla açılsın, açar Laboratoriyada olsun

Məşq 2-dəki kimidir, miqrasiyada iki fərq var:

```python
    op.execute("INSERT INTO esyalar (ad, otaq) VALUES ('gümüş açar', 'Laboratoriya')")
    op.execute("INSERT INTO qapilar VALUES (4, 'Kitabxana', 'Zirzəmi', 'gümüş açar')")
```

`downgrade` funksiyasında əşyanı da silin. Məşq 2-dəki testlərdən əlavə `test_esyalar_oz_otaqlarindadir` da qırmızı olur: Laboratoriyada indi `["gümüş açar", "qızıl açar"]` var.

### Məşq 4. Vəziyyətdə qalan gediş sayı görünsün

| Fayl | Dəyişiklik |
|---|---|
| `app/oyun/interfeys.py`, `veziyyet` | `"qalan_gedis": qaydalar.GEDIS_LIMITI - oyun.gedis_sayi,` |
| `tests/integration/test_oyun.py`, `test_yeni_oyun` | `"qalan_gedis": 20,` |

Baza dəyişmir, çünki bu ədəd hesablanır.

### Məşq 5. Yeni qayda: oyunçu ən çox 2 əşya daşıya bilər

`app/oyun/qaydalar.py`: `ESYA_LIMITI = 2` sabiti və `goturmeyi_yoxla` funksiyasının sonunda:

```python
    if len(oyuncunun_esyalari) >= ESYA_LIMITI:
        raise QaydaPozuldu("oyunçuda yer yoxdur")
```

Köhnə testlər yaşıl qalır, çünki oyunda cəmi 2 əşya var. Ona görə yeni test mütləqdir (`tests/unit/test_qaydalar.py`):

```python
def test_ucuncu_esyani_goturmek_olmaz():
    with pytest.raises(QaydaPozuldu, match="oyunçuda yer yoxdur"):
        qaydalar.goturmeyi_yoxla("fənər", ["fənər"], ["mis açar", "qızıl açar"])
```

`docs/ssenariler.md` faylına da yeni sətir əlavə edin.

## 4. 20 sual və cavab

### Çətin hissə

1. **Çətin hissə nədir və harada yazılıb?** 6 qayda, hamısı `app/oyun/qaydalar.py` faylında.
2. **Qayda pozulanda nə baş verir?** Funksiya `QaydaPozuldu` xətası verir, `main.py` onu 409 cavabına çevirir, bazada heç nə dəyişmir.
3. **20-ci gedişdə Çıxışa girən qazanır, ya uduzur?** Qazanır: `yeni_status` əvvəl Çıxışı, sonra limiti yoxlayır (test 5.3). İndiki xəritədə qələbə yalnız tək sayda gedişlə alınır, ona görə bu hal yalnız unit testdə görünür.
4. **Rədd edilən hərəkət gediş sayılır?** Yox. Əvvəl qayda yoxlanılır, `_gedisi_say` yalnız sonra çağırılır. Test: `test_qadagan_hereket_hec_neyi_deyismir`.
5. **Eyni oyuna eyni anda iki sorğu gəlsə?** `with_for_update` oyunun sətrini kilidləyir, ikinci sorğu birincinin bitməsini gözləyir. Bu, AI köməyi ilə canlı tətbiqdə yoxlanıb: 5 eyni vaxtlı sorğudan 1-i qəbul olundu.
6. **Testləri kim yoxlayıb?** Testləri AI yazıb, komanda sətir-sətir oxuyub. Hər test `docs/ssenariler.md` faylındakı bir ssenariyə uyğundur.

### Arxitektura

7. **Modul monolit nədir?** Bir tətbiqdir, amma kod ayrı modullara bölünüb və onlar bir-birini yalnız açıq interfeyslə çağırır.
8. **Niyə mikroservis yox?** 3 nəfərlik kiçik oyun üçün 3 ayrı proqramı işə salmaq və əlaqələndirmək artıq mürəkkəblikdir (ADR 0001).
9. **Modul başqa modulun cədvəlinə birbaşa müraciət edir?** Yox. Məsələn, oyun modulu oyunçunun otağını `inventar.oyuncunun_otagi` ilə soruşur. Python bunu məcbur etmir, PR icmalında baxırıq.
10. **C4-də kontekst və konteyner nəyi göstərir?** Kontekst: sistemi kim istifadə edir. Konteyner: sistem hansı işləyən hissələrdən ibarətdir (tətbiq və baza).

### Baza

11. **Miqrasiya nədir, niyə lazımdır?** Bazanın quruluşunu dəyişən nömrəli fayldır. Hamıda eyni quruluş olur və dəyişiklik geri qaytarıla bilir.
12. **Yarıda xəta olsa, yarımçıq məlumat qalır?** Yox. `Sessiya.begin()` bloku ya hamısını yazır (commit), ya heç nəyi (rollback).
13. **SQL inyeksiyadan necə qorunursunuz?** Sorğuları SQLAlchemy qurur, istifadəçinin mətni SQL-in içinə yapışdırılmır, ayrıca parametr kimi göndərilir.

### API

14. **404, 409 və 422 nə vaxt gəlir?** 404: belə oyun yoxdur. 409: hərəkət qaydaya uyğun deyil. 422: göndərilən məlumat boş və ya səhvdir.
15. **Giriş boş olsa, nə olur?** `BosOlmayanMetn` ən azı 1 simvol istəyir, FastAPI özü 422 qaytarır. Test: `test_bos_melumat_422_qaytarir`.

### Keyfiyyət və proses

16. **Unit və inteqrasiya testinin fərqi nədir?** Unit test bir hissəni bazasız yoxlayır (`tests/unit`), inteqrasiya testi hissələri həqiqi baza ilə birlikdə (`tests/integration`).
17. **100% örtük kodun səhvsiz olduğunu göstərir?** Yox, yalnız hər sətrin testdə ən azı bir dəfə işlədiyini göstərir. Ona görə AI köməyi ilə qaydalar qəsdən korlanıb və testlərin qırmızı olduğu yoxlanıb.
18. **Action-lar niyə SHA ilə yazılıb?** `v7` kimi ad sonradan başqa koda yönələ bilər, SHA isə dəyişmir.
19. **Semgrep və Trivy-nin fərqi nədir?** Semgrep bizim kodda səhv axtarır, Trivy konteynerdəki hazır paketlərdə məlum zəiflik. Trivy `pip`-də 5 zəiflik tapmışdı, `pip`-i konteynerdən sildik.
20. **AI nə edib, siz nə etmisiniz?** Kodu və sənədləri AI hazırlayıb, bu, hər PR-da yazılıb. Biz oxuyub yoxlamışıq, bir-birimizin PR-ını təsdiqləmişik və hər sətri izah edə bilirik.
