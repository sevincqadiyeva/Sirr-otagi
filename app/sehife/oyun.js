// Oyunun 6 qaydası burada deyil: hər gediş serverə göndərilir, qaydaları server yoxlayır.
// Burada yalnız görüntü və tapmacalar var. Tapmaca açarı ekranda gizlədir, qaydanı dəyişmir.

const GEDIS_LIMITI = 20; // yalnız ekranda göstərmək üçündür

// ---------- Tapmacalar ----------

// Dörd kağız. Küncdəki hərflər birlikdə son sözü verir.
const KAGIZLAR = {
  I: { herf: "S", metn: "Qutum üç rəqəmlə açılır. Birincisini rəfdən öyrən: kitablar neçə mərtəbədə yatır?" },
  II: { herf: "İ", metn: "İkincisini havada axtar: qanadı yoxdur, amma uçur. Neçə dənədir?" },
  III: { herf: "R", metn: "Üçüncüsü başının üstündədir: tavandan asılıb, mum ağlayır. Neçə dənədir?" },
  IV: { herf: "R", metn: "Qanın çəkisi yeddi daşdır, limonunku iki. Dənizinki doqquz, üzümünkü dörd." },
  Lövhə: { herf: "", metn: "Dörd maye tök, ən yüngüldən ən ağıra. Beşincisinə əl vurma, axırına çıxar!" },
};
const QUTUNUN_SIFRESI = "534"; // 5 mərtəbə, 3 uçan kitab, 4 şam
const DUZGUN_QARISIQ = ["sarı", "bənövşəyi", "qırmızı", "mavi"]; // 2, 4, 7, 9 daş
const SON_SOZ = "SIRR";

// Açar yalnız öz tapmacası həll olunandan sonra otaqda görünür.
const ACARIN_TAPMACASI = { "mis açar": "qutu", "qızıl açar": "çən" };

// Hər otağın şəkli, sakini, onun sözləri və axtarmaq olan yerlər.
// Yer: [adı, x, y, en, hündürlük, klik]. Ölçülər 1200 x 600 olan şəkildəki kimidir.
const OTAQLAR = {
  "Giriş": {
    sekil: "giris.svg",
    sakin: "cengaver.svg",
    sozler: [
      "Ağam dörd kağız gizlədib. Üçü elə bu otaqdadır, yaxşı bax.",
      "Oda atılan hər şey yanıb kül olmur.",
      "O şəkil gözünü səndən çəkmir, hə? Bəs arxasına baxmısan?",
      "Hərdən axtardığın şey elə ayağının altında olur.",
    ],
    yerler: [
      ["Kamin", 522, 390, 156, 62, () => kagizTap("I", "Külün içində yarısı yanmış bir kağız var!")],
      ["Portret", 512, 88, 176, 196, () => kagizTap("II", "Şəklin arxasında kağız gizlədiblər!")],
      ["Xalçanın küncü", 750, 500, 90, 66, () => kagizTap("III", "Xalçanın altından kağız çıxdı!")],
      ["Sol pəncərə", 332, 128, 104, 230, () => mesaj("Pəncərəni möhkəm bağlayıblar, buradan çıxa bilmərəm.")],
      ["Sağ pəncərə", 764, 128, 104, 230, () => mesaj("Bayırda ins-cins yoxdur...")],
      ["Bayraq", 66, 88, 116, 230, () => mesaj("Bayrağın arxasında heç nə yoxdur.")],
    ],
  },
  "Kitabxana": {
    sekil: "kitabxana.svg",
    sakin: "bayqus.svg",
    sozler: [
      "Rəfdə bir qara kitab var, üstündə heç nə yazılmayıb.",
      "Rəqəm axtarırsan? Onda rəfə bax, havaya bax, bir də başını qaldır, tavana bax.",
      "Ortadakı kitabı oxumamış getmə, sonra peşman olarsan.",
    ],
    yerler: [
      ["Qara kitab", 430, 146, 30, 68, qutunuAc],
      ["Açıq kitab", 536, 340, 128, 60, () => kagizTap("IV", "Kitabın arasından dördüncü kağız çıxdı!")],
      ["Pəncərə", 548, 110, 104, 200, () => mesaj("Ay işığı düz o kitabın üstünə düşür...")],
      ["Nərdivan", 742, 78, 80, 370, () => mesaj("Bu nərdivan çürükdür, çıxsam yıxılaram.")],
      ["Qlobus", 874, 322, 80, 130, () => mesaj("Fırlanır, amma içi boşdur.")],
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
      ["Lövhə", 446, 104, 308, 118, () => kagizTap("Lövhə", "Lövhənin küncündə xırda hərflərlə nəsə yazılıb.")],
      ["Qırmızı maye", 424, 294, 28, 60, () => tok("qırmızı")],
      ["Bənövşəyi maye", 530, 284, 52, 70, () => tok("bənövşəyi")],
      ["Sarı maye", 583, 294, 26, 60, () => tok("sarı")],
      ["Narıncı maye", 611, 284, 60, 70, () => tok("narıncı")],
      ["Mavi maye", 750, 294, 28, 60, () => tok("mavi")],
      ["Çən", 796, 104, 140, 350, () => mesaj("Dibində nəsə parıldayır! Gərək bu mayeni birtəhər boşaldam.")],
      ["Çarxlar", 230, 110, 180, 200, () => mesaj("Görəsən, bu çarxlar neçə ildir belə fırlanır?")],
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
const YENI_OTAQ = { sekil: "giris.svg", sakin: "cengaver.svg", sozler: ["Bura hələ heç kimin ayağı dəyməyib."], yerler: [] };
const ESYALAR = { "mis açar": "mis-acar.svg", "qızıl açar": "qizil-acar.svg" };
const SONLUQLAR = {
  "qazanıldı": "Qazandın!",
  "uduzuldu": "Gedişlərin bitdi, qala səni buraxmadı",
  "tərk edildi": "Oyundan çıxdın",
};

// Server gedişi rədd edəndə səbəbi yazır, oyunçu onu öz sözləri ilə deyir.
const SEBEBLER = {
  "otaq qonşu deyil": "Buradan ora qapı yoxdur.",
  "qapı kilidlidir": "Qapı kilidlidir, açar tapmalıyam.",
  "açar uyğun deyil": "Bu açar bu qapıya düşmür.",
};

const SOZ_GORUNUR = 5000; // sakinin sözü neçə millisaniyə görünür
const SOZ_GIZLENIR = 12000; // sonra neçə millisaniyə susur
const MESAJ_GORUNUR = 4000; // oyunçunun öz sözü

let oyun; // oyunun vəziyyəti: serverin son cavabı
let secilenAcar; // çantada seçilmiş açar
let yeniAcilan; // indicə açılan qapı, yalnız animasiya üçün
let sozNomresi = 0; // sakinin növbəti sözü
let sozVaxti; // sakinin sözünü gizlədən və yenidən göstərən taymer
let mesajVaxti;
let tapilanKagizlar = [];
let hellOlunanlar = []; // həll olunan tapmacalar
let qarisiq = []; // laboratoriyada tökülən mayelər

const el = (id) => document.getElementById(id);
const gozle = (ms) => new Promise((bitdi) => setTimeout(bitdi, ms));
const gorunur = (esya) => !ACARIN_TAPMACASI[esya] || hellOlunanlar.includes(ACARIN_TAPMACASI[esya]);
const otaqMelumati = (ad) => OTAQLAR[ad] ?? YENI_OTAQ;
const sagdadir = (hara) => {
  const adlar = Object.keys(OTAQLAR);
  return adlar.indexOf(hara) > adlar.indexOf(oyun.otaq);
};

function mesaj(metn, sinif = "") {
  el("mesaj").textContent = metn;
  el("mesaj").className = sinif;
  clearTimeout(mesajVaxti);
  mesajVaxti = setTimeout(() => (el("mesaj").textContent = ""), MESAJ_GORUNUR);
}

function duyme(sinif, klik, ...ici) {
  const d = document.createElement("button");
  d.className = sinif;
  d.onclick = klik;
  d.append(...ici);
  return d;
}

function element(teq, xasseler) {
  return Object.assign(document.createElement(teq), xasseler);
}

// ---------- Serverlə əlaqə ----------

// Hərəkət qəbul edilsə, yeni vəziyyəti saxlayır və true qaytarır. Qadağandırsa, səbəbi göstərir.
async function gonder(unvan, melumat) {
  const cavab = await fetch("/oyunlar" + unvan, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(melumat),
  });
  const netice = await cavab.json();
  if (cavab.ok) oyun = netice;
  else mesaj(SEBEBLER[netice.detail] ?? "Olmaz: " + netice.detail, "olmaz");
  return cavab.ok;
}

// ---------- Hərəkətlər ----------

// Hərəkət bitənə qədər düymələr işləmir ki, iki klik üst-üstə düşməsin.
async function hereket(is) {
  el("oyun").inert = true;
  mesaj("");
  try {
    await is();
  } catch {
    mesaj("Serverlə əlaqə yoxdur", "olmaz");
  }
  el("oyun").inert = false;
}

// Personaj səhnədə verilən yerə gedir. Yer faizlədir: 0 sol kənar, 100 sağ kənar.
async function yeri(yer) {
  const oyuncu = el("oyuncu");
  oyuncu.classList.toggle("sola", yer < parseFloat(oyuncu.style.left));
  oyuncu.classList.add("yeriyir");
  oyuncu.style.left = yer + "%";
  await gozle(900);
  oyuncu.classList.remove("yeriyir");
}

// Ekran qaralır, yeni otaq çəkilir, oyunçu içəri girir və otağın sakini danışır.
async function otagaGir(yer) {
  clearTimeout(sozVaxti);
  el("sehne").classList.add("qaranliq");
  await gozle(350);
  goster();
  oyuncunuQoy(yer);
  el("sehne").classList.remove("qaranliq");
  await yeri(41);
  sozNomresi = 0;
  danis();
}

async function basla() {
  if (!(await gonder(""))) return;
  tapilanKagizlar = [];
  hellOlunanlar = [];
  qarisiq = [];
  await otagaGir(10);
}

async function kec(hara) {
  const saga = sagdadir(hara);
  await yeri(saga ? 82 : 18);
  if (await gonder(`/${oyun.id}/kec`, { hara })) await otagaGir(saga ? 10 : 90);
}

async function ac(hara, acar) {
  await yeri(sagdadir(hara) ? 82 : 18);
  if (hara === "Çıxış" && !(await sonSual())) return;
  if (!(await gonder(`/${oyun.id}/ac`, { hara, acar }))) return;
  yeniAcilan = hara;
  goster();
  mesaj("Hə, qapı açıldı!");
}

async function gotur(esya) {
  await yeri(58);
  if (!(await gonder(`/${oyun.id}/gotur`, { esya }))) return;
  goster();
  mesaj(`Budur, ${esya}!`);
}

async function terkEt() {
  if (await gonder(`/${oyun.id}/terk`)) goster();
}

// Bağlı qapıya açar seçib basanda qapını açırıq, qalan hallarda keçməyə çalışırıq.
function qapiyaBas(qapi) {
  if (!qapi.aciq && secilenAcar) return ac(qapi.hara, secilenAcar);
  return kec(qapi.hara);
}

function acarSec(esya) {
  secilenAcar = esya;
  cantaniGoster();
  mesaj("Görək bu açar hansı qapıya düşür.");
}

// ---------- Axtarış və tapmacalar ----------

// Kağız pəncərəsini açır. Sual varsa, oyunçunun yazdığı cavabı qaytarır.
function kagizAc(basliq, metn, herf = "", sual = false) {
  el("kagiz-basliq").textContent = basliq;
  el("kagiz-metn").textContent = metn;
  el("kagiz-herf").textContent = herf;
  el("cavab").hidden = !sual;
  el("cavab").value = "";
  el("kagiz-duyme").textContent = sual ? "Yoxla" : "Bağla";
  el("kagiz").showModal();
  return new Promise((bitdi) => {
    el("kagiz").onclose = () => bitdi(el("cavab").value.trim());
  });
}

function kagizOxu(ad) {
  return kagizAc(ad.length > 3 ? ad : `Kağız ${ad}`, KAGIZLAR[ad].metn, KAGIZLAR[ad].herf);
}

function kagizTap(ad, metn) {
  if (!tapilanKagizlar.includes(ad)) tapilanKagizlar.push(ad);
  mesaj(metn);
  qeydleriGoster();
  return kagizOxu(ad);
}

function hellEt(tapmaca, metn) {
  hellOlunanlar.push(tapmaca);
  goster();
  mesaj(metn);
}

function sehvCavab(metn) {
  mesaj(metn, "olmaz");
  el("sehne").classList.remove("titre");
  el("sehne").offsetWidth; // animasiya yenidən başlasın
  el("sehne").classList.add("titre");
}

async function qutunuAc() {
  if (hellOlunanlar.includes("qutu")) return mesaj("Burada daha heç nə yoxdur.");
  const cavab = await kagizAc("Gizli qutu", "Kitabın içini oyub ora balaca bir qutu qoyublar. Üç rəqəmlə açılır.", "", true);
  if (cavab === QUTUNUN_SIFRESI) hellEt("qutu", "Açıldı! Qutudan mis açar düşdü.");
  else if (cavab) sehvCavab("Yox, bu rəqəmlər deyil.");
}

function tok(reng) {
  if (hellOlunanlar.includes("çən")) return mesaj("Çən boşdur, daha tökməyim.");
  qarisiq.push(reng);
  if (reng !== "narıncı" && qarisiq.length < DUZGUN_QARISIQ.length) {
    return mesaj(`Bu da ${reng}. Hələlik ${qarisiq.length} maye tökmüşəm.`);
  }
  const duzgundur = qarisiq.join() === DUZGUN_QARISIQ.join();
  qarisiq = [];
  if (duzgundur) hellEt("çən", "Alındı! Çən boşaldı, dibindən qızıl açar çıxdı.");
  else sehvCavab("Partladı! Gərək hamısını təzədən töküm.");
}

async function sonSual() {
  if (hellOlunanlar.includes("söz")) return true;
  const cavab = await kagizAc("Kabus yolunu kəsdi", "Dörd kağız, dörd hərf. Hərfləri düz, sözü mənə de, buraxım gedəsən.", "", true);
  if (cavab.toLocaleUpperCase("az").replaceAll("İ", "I") === SON_SOZ) {
    hellOlunanlar.push("söz");
    return true;
  }
  sehvCavab("Kabus güldü: «Yox, o söz deyil!»");
  return false;
}

// Sakin növbəti sözünü deyir, bir azdan susur, sonra yenə danışır. Serverə sorğu getmir.
function danis() {
  const { sozler } = otaqMelumati(oyun.otaq);
  el("soz").textContent = sozler[sozNomresi % sozler.length];
  el("soz").classList.add("gorunur");
  sozNomresi += 1;
  clearTimeout(sozVaxti);
  sozVaxti = setTimeout(sus, SOZ_GORUNUR);
}

function sus() {
  el("soz").classList.remove("gorunur");
  if (oyun.status === "davam edir") sozVaxti = setTimeout(danis, SOZ_GIZLENIR);
}

// ---------- Ekrana çəkmək ----------

function oyuncunuQoy(yer) {
  const oyuncu = el("oyuncu");
  oyuncu.classList.add("ani");
  oyuncu.style.left = yer + "%";
  oyuncu.offsetWidth; // brauzer yeni yeri dərhal tətbiq etsin
  oyuncu.classList.remove("ani");
}

function cantaniGoster() {
  const duymeler = oyun.esyalarim.map((esya) =>
    duyme(esya === secilenAcar ? "secilib" : "", () => acarSec(esya), sekil(ESYALAR[esya] ?? "qizil-acar.svg"), esya)
  );
  el("canta").replaceChildren(...(duymeler.length ? duymeler : ["boşdur"]));
}

function qeydleriGoster() {
  const duymeler = tapilanKagizlar.map((ad) => duyme("", () => kagizOxu(ad), ad));
  el("qeydler").replaceChildren(...(duymeler.length ? duymeler : ["yoxdur"]));
}

function yeriCek([ad, x, y, en, hundurluk, klik]) {
  const d = duyme("", klik);
  d.ariaLabel = ad;
  d.style = `left:${x / 12}%; top:${y / 6}%; width:${en / 12}%; height:${hundurluk / 6}%`;
  return d;
}

function sekil(fayl) {
  return element("img", { src: "sekiller/" + fayl, alt: "" });
}

function goster() {
  const otaq = otaqMelumati(oyun.otaq);
  secilenAcar = undefined;
  cantaniGoster();
  qeydleriGoster();
  el("yerler").replaceChildren(...otaq.yerler.map(yeriCek));
  el("zulmet").hidden = Boolean(otaq.isiqli);
  el("otaq").textContent = oyun.otaq;
  el("gedis").textContent = `Gediş: ${oyun.gedis_sayi} / ${GEDIS_LIMITI}`;
  el("sehne").style.backgroundImage = `url(sekiller/${otaq.sekil})`;
  el("sakin").replaceChildren(duyme("", danis, sekil(otaq.sakin), element("p", { id: "soz" })));

  el("xerite").replaceChildren(
    ...Object.keys(OTAQLAR).map((ad) =>
      duyme(ad === oyun.otaq ? "burada" : "", () => hereket(() => kec(ad)), ad)
    )
  );
  el("qapilar").replaceChildren(
    ...oyun.qapilar.map((qapi) => {
      const sinif = ["qapi", sagdadir(qapi.hara) ? "sag" : "sol"];
      if (!OTAQLAR[qapi.hara]) sinif.push("orta");
      if (qapi.aciq) sinif.push("aciq");
      if (qapi.hara === yeniAcilan) sinif.push("acilir");
      const lay = element("span", { className: "lay" });
      if (!qapi.aciq) lay.append(sekil("kilid.svg"));
      const yazi = element("b", { textContent: qapi.hara });
      const d = duyme(sinif.join(" "), () => hereket(() => qapiyaBas(qapi)), lay, yazi);
      d.style.backgroundImage = `url(sekiller/${otaqMelumati(qapi.hara).sekil})`; // açıq qapıdan o biri otaq görünür
      return d;
    })
  );
  el("esyalar").replaceChildren(
    ...oyun.otaqdaki_esyalar.filter(gorunur).map((esya) =>
      duyme("esya", () => hereket(() => gotur(esya)), sekil(ESYALAR[esya] ?? "qizil-acar.svg"), element("b", { textContent: esya }))
    )
  );
  yeniAcilan = undefined;

  const bitib = oyun.status !== "davam edir";
  el("perde").hidden = !bitib;
  el("perde").className = oyun.status === "qazanıldı" ? "qelebe" : "";
  el("terk").hidden = bitib;
  if (bitib) {
    el("basliq").textContent = SONLUQLAR[oyun.status];
    el("izah").textContent = `Cəmi ${oyun.gedis_sayi} gediş etdin.`;
    el("basla").textContent = "Yenidən oyna";
  }
}

el("basla").onclick = () => hereket(basla);
el("terk").onclick = () => hereket(terkEt);

// Fənərin işığı siçanın (telefonda barmağın) arxasınca gedir.
el("sehne").onpointermove = (hadise) => {
  const sehne = el("sehne").getBoundingClientRect();
  el("zulmet").style.setProperty("--x", hadise.clientX - sehne.left + "px");
  el("zulmet").style.setProperty("--y", hadise.clientY - sehne.top + "px");
};
