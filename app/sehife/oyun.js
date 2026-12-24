// Oyunun 6 qaydası burada deyil: hər gediş serverə göndərilir, qaydaları server yoxlayır.
// Burada yalnız görüntü və tapmacalar var. Tapmaca açarı ekranda gizlədir, qaydanı dəyişmir.

const GEDIS_LIMITI = 20; // yalnız ekranda göstərmək üçündür

// ---------- Tapmacalar ----------

// Dörd kağız. Küncdəki hərflər birlikdə son sözü verir.
const KAGIZLAR = {
  I: { herf: "S", metn: "Qutumu üç rəqəm açır. Birincisi: kitabların yatdığı mərtəbələr, bir rəfdə neçədirsə." },
  II: { herf: "İ", metn: "İkinci rəqəm: qanadı olmayan, amma uçanlar neçədirsə." },
  III: { herf: "R", metn: "Üçüncü rəqəm: tavandan asılıb mum ağlayanlar neçədirsə." },
  IV: { herf: "R", metn: "Qan yeddi daş ağırlığındadır, limon iki. Dəniz doqquz daşdır, üzüm dörd." },
  Lövhə: { herf: "", metn: "Dörd maye. Yüngüldən ağıra. Beşincisi ölümdür." },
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
      "Sahibim dörd kağız gizlədib. Üçü bu otaqdadır.",
      "Od hər şeyi yandırmır.",
      "Portretin gözləri səni izləyir. Bəs arxasında nə var?",
      "Bəzən cavab ayağının altında olur.",
    ],
    yerler: [
      ["Kamin", 522, 390, 156, 62, () => kagizTap("I", "Külün içində yarıyanmış kağız var.")],
      ["Portret", 512, 88, 176, 196, () => kagizTap("II", "Portretin arxasında kağız var.")],
      ["Xalçanın küncü", 750, 500, 90, 66, () => kagizTap("III", "Xalçanın altında kağız var.")],
      ["Sol pəncərə", 332, 128, 104, 230, () => mesaj("Pəncərə bağlıdır. Buradan çıxmaq olmaz.")],
      ["Sağ pəncərə", 764, 128, 104, 230, () => mesaj("Bayırda heç kim yoxdur.")],
      ["Bayraq", 66, 88, 116, 230, () => mesaj("Bayrağın arxası boşdur.")],
    ],
  },
  "Kitabxana": {
    sekil: "kitabxana.svg",
    sakin: "bayqus.svg",
    sozler: [
      "Rəfdə adı olmayan qara bir kitab var.",
      "Rəqəmləri burada say: rəfə, havaya və tavana bax.",
      "Ortadakı kitabı da oxu. O biri otaqda lazım olacaq.",
    ],
    yerler: [
      ["Qara kitab", 430, 146, 30, 68, qutunuAc],
      ["Açıq kitab", 536, 340, 128, 60, () => kagizTap("IV", "Kitabın arasında dördüncü kağız var.")],
      ["Pəncərə", 548, 110, 104, 200, () => mesaj("Ay işığı düz kitabın üstünə düşür.")],
      ["Nərdivan", 742, 78, 80, 370, () => mesaj("Nərdivan çürükdür, çıxmaq olmaz.")],
      ["Qlobus", 874, 322, 80, 130, () => mesaj("Qlobusun içi boşdur.")],
    ],
  },
  "Laboratoriya": {
    sekil: "laboratoriya.svg",
    sakin: "kabus.svg",
    sozler: [
      "Mən öz təcrübəmin içində qaldım. Açar çəndədir, onu yalnız düzgün qarışıq çıxarır.",
      "Lövhədəki yazını dördüncü kağızla birlikdə oxu.",
      "Kağızların küncündəki hərfləri unutma. Sonda soruşacağam.",
    ],
    yerler: [
      ["Lövhə", 446, 104, 308, 118, () => kagizTap("Lövhə", "Lövhənin küncündə xırda yazı var.")],
      ["Qırmızı maye", 424, 294, 28, 60, () => tok("qırmızı")],
      ["Bənövşəyi maye", 530, 284, 52, 70, () => tok("bənövşəyi")],
      ["Sarı maye", 583, 294, 26, 60, () => tok("sarı")],
      ["Narıncı maye", 611, 284, 60, 70, () => tok("narıncı")],
      ["Mavi maye", 750, 294, 28, 60, () => tok("mavi")],
      ["Çən", 796, 104, 140, 350, () => mesaj("Dibində qızılı bir şey parıldayır. Mayeni boşaltmaq lazımdır.")],
      ["Çarxlar", 230, 110, 180, 200, () => mesaj("Çarxlar yüz ildir dayanmır.")],
    ],
  },
  "Çıxış": {
    sekil: "cixis.svg",
    sakin: "tulku.svg",
    sozler: ["Bu qaladan çıxan ilk insan sənsən."],
    yerler: [],
    isiqli: true,
  },
};
// Xəritəyə yeni otaq əlavə olunsa, amma burada yazılmasa, səhifə yenə işləyir.
const YENI_OTAQ = { sekil: "giris.svg", sakin: "cengaver.svg", sozler: ["Bu otaq yenidir, heç kim çəkməyib."], yerler: [] };
const ESYALAR = { "mis açar": "mis-acar.svg", "qızıl açar": "qizil-acar.svg" };
const SONLUQLAR = {
  "qazanıldı": "Qazandın!",
  "uduzuldu": "Gedişlər bitdi, uduzdun",
  "tərk edildi": "Oyunu tərk etdin",
};

let oyun; // oyunun vəziyyəti: serverin son cavabı
let secilenAcar; // çantada seçilmiş açar
let yeniAcilan; // indicə açılan qapı, yalnız animasiya üçün
let sozNomresi = 0; // sakinin növbəti sözü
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
  else mesaj("Olmaz: " + netice.detail, "olmaz");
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
    mesaj("Server cavab vermir", "olmaz");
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
  mesaj("Qapı açıldı!");
}

async function gotur(esya) {
  await yeri(58);
  if (!(await gonder(`/${oyun.id}/gotur`, { esya }))) return;
  goster();
  mesaj(`Tapdım: ${esya}!`);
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
  mesaj("İndi bağlı qapıya basım.");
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
  if (hellOlunanlar.includes("qutu")) return mesaj("Qutu artıq boşdur.");
  const cavab = await kagizAc("Gizli qutu", "Kitabın içi oyulub, orada kilidli qutu var. Üç rəqəm lazımdır.", "", true);
  if (cavab === QUTUNUN_SIFRESI) hellEt("qutu", "Qutu açıldı! İçindən mis açar düşdü.");
  else if (cavab) sehvCavab("Qutu açılmadı.");
}

function tok(reng) {
  if (hellOlunanlar.includes("çən")) return mesaj("Çən artıq boşdur.");
  qarisiq.push(reng);
  if (reng !== "narıncı" && qarisiq.length < DUZGUN_QARISIQ.length) {
    return mesaj(`Tökdüm: ${reng}. Maye sayı: ${qarisiq.length}.`);
  }
  const duzgundur = qarisiq.join() === DUZGUN_QARISIQ.join();
  qarisiq = [];
  if (duzgundur) hellEt("çən", "Çən boşaldı! Dibindən qızıl açar çıxdı.");
  else sehvCavab("Partladı! Hər şeyi yenidən tökməliyəm.");
}

async function sonSual() {
  if (hellOlunanlar.includes("söz")) return true;
  const cavab = await kagizAc("Kabus yolu kəsir", "Dörd kağız, dörd hərf. Bu qala hansı sözün üstündə durub?", "", true);
  if (cavab.toLocaleUpperCase("az").replaceAll("İ", "I") === SON_SOZ) {
    hellOlunanlar.push("söz");
    return true;
  }
  sehvCavab("Kabus başını buladı: bu söz deyil.");
  return false;
}

// Sakin növbəti sözünü deyir. Bu, yalnız söhbətdir, serverə sorğu getmir.
function danis() {
  const { sozler } = otaqMelumati(oyun.otaq);
  el("soz").textContent = sozler[sozNomresi % sozler.length];
  sozNomresi += 1;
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
    el("izah").textContent = `Gediş sayı: ${oyun.gedis_sayi}`;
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
