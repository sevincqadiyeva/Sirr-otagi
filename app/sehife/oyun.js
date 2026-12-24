// Bu faylda oyun qaydası yoxdur. Hər klik serverə sorğu göndərir, qaydaları server yoxlayır.

const GEDIS_LIMITI = 20; // yalnız ekranda göstərmək üçündür

// Hər otağın şəkli, orada yaşayan personaj və onun sözləri. Sıra xəritədəki kimidir: soldan sağa.
const OTAQLAR = {
  "Giriş": {
    sekil: "giris.svg",
    sakin: "cengaver.svg",
    sozler: ["Üç yüz ildir bu qalanı qoruyuram. Kitabxanadan başla!", "Unutma: cəmi 20 gedişin var."],
  },
  "Kitabxana": {
    sekil: "kitabxana.svg",
    sakin: "bayqus.svg",
    sozler: ["Hu-hu! Mis açar Laboratoriyanın qapısını açır.", "Əvvəl çantadan açarı seç, sonra qapıya bas."],
  },
  "Laboratoriya": {
    sekil: "laboratoriya.svg",
    sakin: "professor.svg",
    sozler: ["Çıxışı yalnız qızıl açar açır. Elmi faktdır!", "Çəndəki dostuma toxunma, dişləyir."],
  },
  "Çıxış": {
    sekil: "cixis.svg",
    sakin: "tulku.svg",
    sozler: ["Axır ki çıxdın! Səni gözləyirdim."],
  },
};
// Xəritəyə yeni otaq əlavə olunsa, amma burada yazılmasa, səhifə yenə işləyir.
const YENI_OTAQ = { sekil: "giris.svg", sakin: "cengaver.svg", sozler: ["Bu otaq yenidir, heç kim çəkməyib."] };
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

const el = (id) => document.getElementById(id);
const gozle = (ms) => new Promise((bitdi) => setTimeout(bitdi, ms));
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
  document.body.inert = true;
  mesaj("");
  try {
    await is();
  } catch {
    mesaj("Server cavab vermir", "olmaz");
  }
  document.body.inert = false;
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
  await yeri(46);
  sozNomresi = 0;
  danis();
}

async function basla() {
  if (await gonder("")) await otagaGir(10);
}

async function kec(hara) {
  const saga = sagdadir(hara);
  await yeri(saga ? 82 : 18);
  if (await gonder(`/${oyun.id}/kec`, { hara })) await otagaGir(saga ? 10 : 90);
}

async function ac(hara, acar) {
  await yeri(sagdadir(hara) ? 82 : 18);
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

function sekil(fayl) {
  return element("img", { src: "sekiller/" + fayl, alt: "" });
}

function goster() {
  const otaq = otaqMelumati(oyun.otaq);
  secilenAcar = undefined;
  cantaniGoster();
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
    ...oyun.otaqdaki_esyalar.map((esya) =>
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
