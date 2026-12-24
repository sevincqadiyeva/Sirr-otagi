# User story-lər

User story istifadəçinin nə istədiyini və niyə istədiyini bir cümlə ilə deyir.
Qəbul meyarları isə onun hazır olduğunu necə yoxlayacağımızı göstərir.

## US-1. Yeni oyun başlamaq
Oyunçu kimi mən yeni oyun başlamaq istəyirəm ki, otaqdan çıxmağa cəhd edim.

- Yeni oyunun öz nömrəsi (id) olur.
- Oyunçu Giriş otağındadır, əşyası yoxdur, gediş sayı 0-dır.
- Status "davam edir" olur.

## US-2. Vəziyyəti görmək
Oyunçu kimi mən oyunun vəziyyətini görmək istəyirəm ki, növbəti addımı seçim.

- Cavabda olduğum otaq, əşyalarım, gediş sayı və status var.
- Otaqdakı götürülməmiş əşyalar və otağın qapıları (açıq və ya kilidli) görünür.
- Belə oyun yoxdursa, 404 (tapılmadı) cavabı gəlir.

## US-3. Otaqdan otağa keçmək
Oyunçu kimi mən qonşu otağa keçmək istəyirəm ki, çıxışa yaxınlaşım.

- Qonşu otağa açıq qapıdan keçmək olur və gediş sayı 1 artır.
- Qonşu olmayan otağa keçmək rədd edilir.
- Kilidli qapıdan keçmək rədd edilir.
- Rədd edilən hərəkət heç nəyi dəyişmir.

## US-4. Əşya götürmək
Oyunçu kimi mən otaqdakı əşyanı götürmək istəyirəm ki, sonra ondan istifadə edim.

- Olduğum otaqdakı əşya əşyalarıma əlavə olunur və gediş sayı 1 artır.
- Başqa otaqdakı əşyanı götürmək rədd edilir.
- Eyni əşyanı ikinci dəfə götürmək rədd edilir.

## US-5. Kilidli qapını açmaq
Oyunçu kimi mən qapını açarla açmaq istəyirəm ki, növbəti otağa keçə bilim.

- Əlimdəki düzgün açar olduğum otağın qapısını açır və gediş sayı 1 artır.
- Səhv açar və ya əlimdə olmayan açar rədd edilir.
- Açılan qapı oyunun sonuna qədər açıq qalır.

## US-6. Oyunu qazanmaq
Oyunçu kimi mən Çıxış otağına girəndə qazanmaq istəyirəm ki, oyunun məqsədi olsun.

- Çıxış otağına girəndə status "qazanıldı" olur.
- 20-ci gedişdə Çıxışa girmək də qələbədir.

## US-7. Gediş limiti
Oyunçu kimi mən gediş limitinin olmasını istəyirəm ki, oyun maraqlı olsun.

- 20-ci gedişdən sonra oyunçu Çıxışda deyilsə, status "uduzuldu" olur.
- Rədd edilən hərəkət gediş sayılmır.

## US-8. Oyunu tərk etmək
Oyunçu kimi mən oyunu tərk etmək istəyirəm ki, onu yarımçıq bitirə bilim.

- Davam edən oyunu tərk edəndə status "tərk edildi" olur.
- Bitmiş oyunda (qazanıldı, uduzuldu, tərk edildi) heç bir hərəkət qəbul edilmir.
