// Oyunun mətnləri və tapmacaları. Burada yalnız məlumat var, hərəkətlər oyun.js faylındadır.

// Dörd kağız. Küncdəki hərflər birlikdə son sözü verir.
export const KAGIZLAR = {
  I: { herf: "S", metn: "Qutum üç rəqəmlə açılır. Birincisini rəfdən öyrən: kitablar neçə mərtəbədə yatır?" },
  II: { herf: "İ", metn: "İkincisini havada axtar: qanadı yoxdur, amma uçur. Neçə dənədir?" },
  III: { herf: "R", metn: "Üçüncüsü başının üstündədir: tavandan asılıb, mum ağlayır. Neçə dənədir?" },
  IV: { herf: "R", metn: "Qanın çəkisi yeddi daşdır, limonunku iki. Dənizinki doqquz, üzümünkü dörd." },
  Lövhə: { herf: "", metn: "Dörd maye tök, ən yüngüldən ən ağıra. Beşincisinə əl vurma, axırına çıxar!" },
};

export const QUTU_QIFILI = { simvollar: "0123456789", cavab: "534" }; // 5 mərtəbə, 3 uçan kitab, 4 şam
export const KABUS_QIFILI = { simvollar: "AEİKLMNRSU", cavab: "SİRR" };
export const DUZGUN_QARISIQ = ["sarı", "bənövşəyi", "qırmızı", "mavi"]; // 2, 4, 7, 9 daş

// Açar yalnız öz tapmacası həll olunandan sonra otaqda görünür.
export const ACARIN_TAPMACASI = { "mis açar": "qutu", "qızıl açar": "çən" };
export const ESYALAR = { "mis açar": "mis-acar.svg", "qızıl açar": "qizil-acar.svg" };

// Hər otağın şəkli, sakini, onun sözləri və axtarmaq olan yerlər. Otaqların sırası xəritədəki kimidir.
// Yer: [adı, x, y, en, hündürlük, basanda nə olur]. Ölçülər 2000 x 600 olan şəkildəki kimidir.
// "uc" gizli kağızın görünən ucudur: [x, y, neçə dərəcə çevrilib].
// Basanda ya kağız tapılır, ya yağ, ya tapmaca açılır, ya da oyunçu sadəcə bir söz deyir.
export const OTAQLAR = {
  "Giriş": {
    sekil: "giris.svg",
    sakin: "cengaver.svg",
    sozler: [
      "Ağam dörd kağız gizlədib. Üçü elə bu otaqdadır, yaxşı bax.",
      "Kölgə işıqdan qorxur. Gözünü ondan çəkmə!",
      "Oda atılan hər şey yanıb kül olmur.",
      "O şəkil gözünü səndən çəkmir, hə? Bəs arxasına baxmısan?",
      "Hərdən axtardığın şey elə ayağının altında olur.",
    ],
    yerler: [
      ["Kamin", 922, 390, 156, 62, { kagiz: "I", metn: "Külün içində yarısı yanmış bir kağız var!", uc: [1048, 448, 180] }],
      ["Portret", 912, 88, 176, 196, { kagiz: "II", metn: "Şəklin arxasında kağız gizlədiblər!", uc: [1078, 206, 90] }],
      ["Xalçanın küncü", 1150, 500, 90, 66, { kagiz: "III", metn: "Xalçanın altından kağız çıxdı!", uc: [1203, 500, 41] }],
      ["Sandıq", 1512, 366, 156, 96, "Sandıq kilidlidir. Silkələyirəm, içi boşdur."],
      ["Saat", 1402, 90, 96, 362, "Saat hələ də işləyir... Bəs onu kim qurur?"],
      ["Qılınclar", 1510, 100, 160, 200, "Divara elə bərkidiblər ki, tərpənmir."],
      ["Pilləkən", 60, 200, 380, 250, "Yuxarıdakı qapını daşla hörüblər."],
      ["Sol pəncərə", 732, 128, 104, 230, "Pəncərəni möhkəm bağlayıblar, buradan çıxa bilmərəm."],
      ["Sağ pəncərə", 1164, 128, 104, 230, "Bayırda ins-cins yoxdur..."],
      ["Bayraq", 466, 88, 116, 230, "Bayrağın arxasında heç nə yoxdur."],
      ["Yağ şüşəsi", 1712, 480, 40, 54, { yag: true }],
    ],
  },
  "Kitabxana": {
    sekil: "kitabxana.svg",
    sakin: "bayqus.svg",
    sozler: [
      "Rəfdə bir qara kitab var, üstündə heç nə yazılmayıb.",
      "Rəqəm axtarırsan? Onda rəfə bax, havaya bax, bir də başını qaldır, tavana bax.",
      "Ortadakı kitabı oxumamış getmə, sonra peşman olarsan.",
      "Qıfılı fırladanda qulaq as: düz yerdə səsi başqadır.",
    ],
    yerler: [
      ["Qara kitab", 830, 146, 30, 68, { tapmaca: "qutu" }],
      ["Açıq kitab", 936, 340, 128, 60, { kagiz: "IV", metn: "Kitabın arasından dördüncü kağız çıxdı!", uc: [1022, 329, 8] }],
      ["Pəncərə", 948, 110, 104, 200, "Ay işığı düz o kitabın üstünə düşür..."],
      ["Nərdivan", 1142, 78, 80, 370, "Bu nərdivan çürükdür, çıxsam yıxılaram."],
      ["Qlobus", 1274, 322, 80, 130, "Fırlanır, amma içi boşdur."],
      ["Teleskop", 1376, 240, 200, 220, "Aya tuşlanıb. Orada da heç kim yoxdur."],
      ["Kreslo", 452, 246, 160, 220, "Oturacaq hələ istidir! Bayaq burada kimsə oturubmuş..."],
      ["Yağ şüşəsi", 640, 490, 40, 54, { yag: true }],
      ["Yağ şüşəsi", 1690, 470, 40, 54, { yag: true }],
    ],
  },
  "Laboratoriya": {
    sekil: "laboratoriya.svg",
    sakin: "kabus.svg",
    sozler: [
      "Öz təcrübəm axırıma çıxdı... Açar çəndədir. Mayeləri düz qarışdırsan, özü çıxacaq.",
      "Lövhəyə nə yazdığımı gördün? Onu dördüncü kağızla tutuşdur.",
      "Kağızların küncündəki hərflər yadındadır? Axırda soruşacağam.",
    ],
    yerler: [
      ["Lövhə", 846, 104, 308, 118, { kagiz: "Lövhə", metn: "Lövhənin küncündə xırda hərflərlə nəsə yazılıb." }],
      ["Qırmızı maye", 824, 294, 28, 60, { maye: "qırmızı" }],
      ["Bənövşəyi maye", 930, 284, 52, 70, { maye: "bənövşəyi" }],
      ["Sarı maye", 983, 294, 26, 60, { maye: "sarı" }],
      ["Narıncı maye", 1011, 284, 60, 70, { maye: "narıncı" }],
      ["Mavi maye", 1150, 294, 28, 60, { maye: "mavi" }],
      ["Çən", 1196, 104, 140, 350, "Dibində nəsə parıldayır! Gərək bu mayeni birtəhər boşaldam."],
      ["Çarxlar", 630, 110, 180, 130, "Görəsən, bu çarxlar neçə ildir belə fırlanır?"],
      ["Qazan", 308, 164, 224, 280, "İçində od yanır, amma odun atan yoxdur."],
      ["Bankalar", 1420, 145, 330, 190, "Bu gözlər mənə baxır, yoxsa mənə elə gəlir?"],
      ["Cihaz", 1480, 372, 200, 80, "Kiminsə ürək döyüntüsünü göstərir. Kiminkini?.."],
      ["Yağ şüşəsi", 560, 480, 40, 54, { yag: true }],
      ["Yağ şüşəsi", 1700, 480, 40, 54, { yag: true }],
    ],
  },
  "Çıxış": {
    sekil: "cixis.svg",
    sakin: "tulku.svg",
    sozler: ["Nəhayət! Bu qaladan sağ-salamat çıxan birinci adam sənsən."],
    yerler: [],
    isiqli: true,
  },
};

// Xəritəyə yeni otaq əlavə olunsa, amma burada yazılmasa, səhifə yenə işləyir.
export const YENI_OTAQ = {
  sekil: "giris.svg",
  sakin: "cengaver.svg",
  sozler: ["Bura hələ heç kimin ayağı dəyməyib."],
  yerler: [],
};

// Server gedişi rədd edəndə səbəbi yazır, oyunçu onu öz sözləri ilə deyir.
export const SEBEBLER = {
  "otaq qonşu deyil": "Buradan ora qapı yoxdur.",
  "qapı kilidlidir": "Qapı kilidlidir, açar tapmalıyam.",
  "açar uyğun deyil": "Bu açar bu qapıya düşmür.",
};

export const SONLUQLAR = {
  "qazanıldı": "Qazandın!",
  "uduzuldu": "Gedişlərin bitdi, qala səni buraxmadı",
  "tərk edildi": "Oyundan çıxdın",
};
