# Çətin hissənin ssenariləri

Format: **Given** (əvvəlki vəziyyət), **When** (hərəkət), **Then** (gözlənilən nəticə).

Hər qayda üçün həm icazəli, həm qadağan hal var. Hər ssenarinin testi `tests/unit/test_qaydalar.py` faylındadır, testin adında ssenarinin nömrəsi var (məsələn, `test_1_1_...`).

Xəritə:

```
Giriş --(açıq)-- Kitabxana --(mis açar)-- Laboratoriya --(qızıl açar)-- Çıxış
```

Mis açar Kitabxanadadır, qızıl açar Laboratoriyadadır.

Bütün hallarda: qəbul edilən hərəkət gediş sayını 1 artırır, rədd edilən hərəkət heç nəyi dəyişmir.

## Qayda 1. Yalnız qonşu otağa və açıq qapıdan keçmək olar

| № | Hal | Given | When | Then |
|---|---|---|---|---|
| 1.1 | icazəli | oyunçu Girişdədir, Kitabxananın qapısı açıqdır | Kitabxanaya keçir | oyunçu Kitabxanadadır |
| 1.2 | qadağan | oyunçu Girişdədir | Laboratoriyaya keçmək istəyir | rədd edilir: otaq qonşu deyil |
| 1.3 | qadağan | oyunçu Kitabxanadadır, Laboratoriyanın qapısı kilidlidir | Laboratoriyaya keçmək istəyir | rədd edilir: qapı kilidlidir |

## Qayda 2. Kilidli qapı yalnız düzgün açarla açılır

| № | Hal | Given | When | Then |
|---|---|---|---|---|
| 2.1 | icazəli | oyunçu Kitabxanadadır, əlində mis açar var | Laboratoriyanın qapısını mis açarla açır | qapı açılır |
| 2.2 | qadağan | oyunçu Laboratoriyadadır, əlində mis açar var | Çıxışın qapısını mis açarla açmaq istəyir | rədd edilir: açar uyğun deyil |
| 2.3 | qadağan | oyunçu Kitabxanadadır, əlində açar yoxdur | Laboratoriyanın qapısını mis açarla açmaq istəyir | rədd edilir: bu açar oyunçuda yoxdur |
| 2.4 | qadağan | oyunçu Girişdədir | Laboratoriyanın qapısını açmaq istəyir | rədd edilir: otaq qonşu deyil |
| 2.5 | qadağan | qapı artıq açıqdır | həmin qapını açmaq istəyir | rədd edilir: qapı artıq açıqdır |

## Qayda 3. Əşya yalnız olduğun otaqdan və bir dəfə götürülür

| № | Hal | Given | When | Then |
|---|---|---|---|---|
| 3.1 | icazəli | oyunçu Kitabxanadadır, mis açar götürülməyib | mis açarı götürür | mis açar oyunçudadır |
| 3.2 | qadağan | oyunçu Girişdədir | Kitabxanadakı mis açarı götürmək istəyir | rədd edilir: əşya bu otaqda deyil |
| 3.3 | qadağan | mis açar artıq oyunçudadır | mis açarı yenə götürmək istəyir | rədd edilir: əşya artıq götürülüb |

## Qayda 4. Çıxış otağına girəndə oyun qazanılır

| № | Hal | Given | When | Then |
|---|---|---|---|---|
| 4.1 | qazanır | oyunçu Laboratoriyadadır, Çıxışın qapısı açıqdır | Çıxışa keçir | status "qazanıldı" olur |
| 4.2 | qazanmır | oyunçu Girişdədir | Kitabxanaya keçir | status "davam edir" qalır |

## Qayda 5. 20 gedişə çıxışa çatmayan uduzur

| № | Hal | Given | When | Then |
|---|---|---|---|---|
| 5.1 | uduzmur | oyunçu 18 gediş edib | Çıxış olmayan otağa keçir (19-cu gediş) | status "davam edir" qalır |
| 5.2 | uduzur | oyunçu 19 gediş edib | Çıxış olmayan otağa keçir (20-ci gediş) | status "uduzuldu" olur |
| 5.3 | sərhəd | oyunçu 19 gediş edib, Çıxışın açıq qapısı yanındadır | Çıxışa keçir (20-ci gediş) | status "qazanıldı" olur |

## Qayda 6. Bitmiş oyunda heç bir hərəkət qəbul edilmir

| № | Hal | Given | When | Then |
|---|---|---|---|---|
| 6.1 | icazəli | status "davam edir" | oyunçu oyunu tərk edir | status "tərk edildi" olur |
| 6.2 | qadağan | status "qazanıldı" | istənilən hərəkət: keçmək, götürmək, açmaq, tərk etmək | rədd edilir: oyun bitib |
| 6.3 | qadağan | status "uduzuldu" | istənilən hərəkət | rədd edilir: oyun bitib |
| 6.4 | qadağan | status "tərk edildi" | istənilən hərəkət | rədd edilir: oyun bitib |
