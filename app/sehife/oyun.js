// Oyunun 6 qaydası burada deyil: hər gediş serverə göndərilir, qaydaları server yoxlayır.
// Burada yalnız görüntü, tapmacalar, kölgə, yağ və vaxt var. Onlar serverdəki oyunu dəyişmir.

import {
  ACARIN_TAPMACASI, DUZGUN_QARISIQ, ESYALAR, KABUS_QIFILI, KAGIZLAR, OTAQLAR, QUTU_QIFILI, SEBEBLER, SONLUQLAR, YENI_OTAQ,
} from "./otaqlar.js";
import * as ses from "./sesler.js";

const GEDIS_LIMITI = 20; // yalnız ekranda göstərmək üçündür

// Vaxtlar millisaniyə ilədir.
const TIK = 100; // vaxt, yağ və kölgə saniyədə 10 dəfə yenilənir
const SOZ_GORUNUR = 5000;
const SOZ_GIZLENIR = 12000;
const MESAJ_GORUNUR = 4000;
const YAG_BITIR = 150000; // dolu fənər nə qədər yanır
const YAG_SUSESI = 45; // bir şüşə neçə faiz əlavə edir
const KOLGE_DOZUR = 900; // kölgə işığa nə qədər dözür

// Məsafələr otağın eninin faizi ilədir: 0 sol kənar, 100 sağ kənar.
const KOLGE_ADDIMI = 0.5;
const KOLGE_CATIR = 7; // bu qədər yaxınlaşsa, hücum edir
const ISIQ_ENI = 6;
const OYUNCUNUN_YERI = 44;

// Ulduzlar: qazanmaq, az gediş, az vaxt.
const AZ_GEDIS = 9;
const AZ_VAXT = 5 * 60000;

let oyun; // oyunun vəziyyəti: serverin son cavabı
let secilenAcar; // çantada seçilmiş açar
let yeniAcilan; // indicə açılan qapı, yalnız animasiya üçün
let tapilanKagizlar;
let hellOlunanlar; // həll olunan tapmacalar
let goturulenYaglar;
let qarisiq; // laboratoriyada tökülən mayelər
let vaxt;
let yag;
let kolge; // kölgə otaqdadırsa: { yer, dozum }
let kolgeyeQalan; // kölgə nə vaxt gələcək
let ureyeQalan = 0;
let sicanX = 0; // siçanın ekrandakı yeri
let sozNomresi = 0;
let sozVaxti;
let mesajVaxti;
let sesVar = true;

const el = (id) => document.getElementById(id);
const gozle = (ms) => new Promise((bitdi) => setTimeout(bitdi, ms));
const otaqMelumati = (ad) => OTAQLAR[ad] ?? YENI_OTAQ;
const gorunur = (esya) => !ACARIN_TAPMACASI[esya] || hellOlunanlar.includes(ACARIN_TAPMACASI[esya]);
const oyuncununYeri = () => parseFloat(el("oyuncu").style.left);
const sagdadir = (hara) => {
  const adlar = Object.keys(OTAQLAR);
  return adlar.indexOf(hara) > adlar.indexOf(oyun.otaq);
};

// ---------- Kiçik köməkçilər ----------

function element(teq, xasseler, ...ici) {
  const e = Object.assign(document.createElement(teq), xasseler);
  e.append(...ici);
  return e;
}

function duyme(sinif, klik, ...ici) {
  return element("button", { type: "button", className: sinif, onclick: klik }, ...ici);
}

function sekil(fayl) {
  return element("img", { src: "sekiller/" + fayl, alt: "", draggable: false });
}

function mesaj(metn, sinif = "") {
  el("mesaj").textContent = metn;
  el("mesaj").className = sinif;
  clearTimeout(mesajVaxti);
  mesajVaxti = setTimeout(() => (el("mesaj").textContent = ""), MESAJ_GORUNUR);
}

// Səhnənin animasiyasını əvvəldən başladır: "titre" və ya "simsek".
function silkele(sinif) {
  el("sehne").classList.remove(sinif);
  el("sehne").offsetWidth;
  el("sehne").classList.add(sinif);
}

function sehvCavab(metn) {
  mesaj(metn, "olmaz");
  silkele("titre");
}

function saatYazisi(ms) {
  const saniye = Math.floor(ms / 1000);
  return `${Math.floor(saniye / 60)}:${String(saniye % 60).padStart(2, "0")}`;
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
  if (cavab.ok) {
    oyun = netice;
  } else {
    ses.sehv();
    mesaj(SEBEBLER[netice.detail] ?? "Olmaz: " + netice.detail, "olmaz");
  }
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

async function yeri(yer) {
  const oyuncu = el("oyuncu");
  const mesafe = Math.abs(yer - oyuncununYeri());
  if (mesafe < 3) return;
  const muddet = 250 + mesafe * 14;
  oyuncu.classList.toggle("sola", yer < oyuncununYeri());
  oyuncu.classList.add("yeriyir");
  oyuncu.style.transitionDuration = muddet + "ms";
  oyuncu.style.left = yer + "%";
  const addimlar = setInterval(ses.addim, 220);
  await gozle(muddet);
  clearInterval(addimlar);
  oyuncu.classList.remove("yeriyir");
}

function oyuncunuQoy(yer) {
  el("oyuncu").style.transitionDuration = "0ms";
  el("oyuncu").style.left = yer + "%";
  el("oyuncu").offsetWidth; // brauzer yeni yeri dərhal tətbiq etsin
}

// Ekran qaralır, yeni otaq çəkilir, oyunçu içəri girir və otağın sakini danışır.
async function otagaGir(yer) {
  clearTimeout(sozVaxti);
  el("sehne").classList.add("qaranliq");
  await gozle(350);
  kolgeniGonder();
  goster();
  oyuncunuQoy(yer);
  kamera(OYUNCUNUN_YERI);
  el("sehne").classList.remove("qaranliq");
  await yeri(OYUNCUNUN_YERI);
  sozNomresi = 0;
  danis();
}

async function basla() {
  ses.qosul();
  ses.sesiDeyis(sesVar);
  if (!(await gonder(""))) return;
  tapilanKagizlar = [];
  hellOlunanlar = [];
  goturulenYaglar = [];
  qarisiq = [];
  vaxt = 0;
  yag = 100;
  await otagaGir(8);
}

async function kec(hara) {
  const saga = sagdadir(hara);
  await yeri(saga ? 90 : 10);
  if (!(await gonder(`/${oyun.id}/kec`, { hara }))) return;
  ses.qapi();
  await otagaGir(saga ? 8 : 92);
}

async function ac(hara, acar) {
  await yeri(sagdadir(hara) ? 90 : 10);
  if (hara === "Çıxış" && !(await kabusunSuali())) return;
  if (!(await gonder(`/${oyun.id}/ac`, { hara, acar }))) return;
  ses.qapi();
  yeniAcilan = hara;
  goster();
  mesaj("Hə, qapı açıldı!");
}

async function gotur(esya) {
  await yeri(56);
  if (!(await gonder(`/${oyun.id}/gotur`, { esya }))) return;
  ses.acar();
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
  ses.acar();
  secilenAcar = esya;
  cantaniGoster();
  mesaj("Görək bu açar hansı qapıya düşür.");
}

// ---------- Axtarış və tapmacalar ----------

// Oyunçu yerə yaxınlaşır və ora baxır. "is" otaqlar.js faylında yazılıb.
async function yereBax(x, acarSoz, is) {
  await yeri(x / 20 - 6);
  if (typeof is === "string") return mesaj(is);
  if (is.kagiz) return kagizTap(is.kagiz, is.metn);
  if (is.maye) return tok(is.maye);
  if (is.yag) return yagTap(acarSoz);
  return qutunuAc();
}

// Kağız pəncərəsini açır. Qıfıl varsa, oyunçunun yığdığı sözü qaytarır, bağlasa boş mətn.
function kagizAc(basliq, metn, herf = "", qifil = undefined) {
  el("kagiz-basliq").textContent = basliq;
  el("kagiz-metn").textContent = metn;
  el("kagiz-herf").textContent = herf;
  el("kagiz-duyme").textContent = qifil ? "Aç" : "Bağla";
  const carxlar = qifil ? [...qifil.cavab].map((duz) => carxYarat(qifil.simvollar, duz)) : [];
  el("qifil").replaceChildren(...carxlar);
  el("kagiz").returnValue = "";
  el("kagiz").showModal();
  el("kagiz-duyme").focus();
  return new Promise((bitdi) => {
    el("kagiz").onclose = () =>
      bitdi(el("kagiz").returnValue ? carxlar.map((carx) => carx.dataset.simvol).join("") : "");
  });
}

// Qıfılın bir çarxı. Siçanın təkəri, sürüşdürmək və ya oxlar onu fırladır. Düz simvolda səs dəyişir.
function carxYarat(simvollar, duz) {
  const pencere = element("div", { className: "simvollar" });
  const carx = element("div", { className: "carx" });
  let yer = 0;
  let tutulan; // sürüşdürmənin başladığı yer
  const fir = (addim) => {
    yer = (yer + addim + simvollar.length) % simvollar.length;
    const qonsu = (n) => simvollar[(yer + n + simvollar.length) % simvollar.length];
    pencere.replaceChildren(...[-1, 0, 1].map((n) => element("span", { textContent: qonsu(n) })));
    carx.dataset.simvol = simvollar[yer];
    if (addim) ses.carx(simvollar[yer] === duz);
  };
  carx.append(duyme("ox", () => fir(-1), "▲"), pencere, duyme("ox", () => fir(1), "▼"));
  carx.onwheel = (hadise) => {
    hadise.preventDefault();
    fir(Math.sign(hadise.deltaY));
  };
  pencere.onpointerdown = (hadise) => {
    tutulan = hadise.clientY;
    pencere.setPointerCapture(hadise.pointerId);
  };
  pencere.onpointermove = (hadise) => {
    if (tutulan === undefined || Math.abs(hadise.clientY - tutulan) < 26) return;
    fir(hadise.clientY < tutulan ? 1 : -1);
    tutulan = hadise.clientY;
  };
  pencere.onpointerup = () => (tutulan = undefined);
  fir(0);
  return carx;
}

function kagizOxu(ad) {
  ses.kagiz();
  return kagizAc(ad.length > 3 ? ad : `Kağız ${ad}`, KAGIZLAR[ad].metn, KAGIZLAR[ad].herf);
}

function kagizTap(ad, metn) {
  if (!tapilanKagizlar.includes(ad)) tapilanKagizlar.push(ad);
  qeydleriGoster();
  yerleriGoster();
  mesaj(metn);
  return kagizOxu(ad);
}

function yagTap(yer) {
  goturulenYaglar.push(yer);
  yag = Math.min(100, yag + YAG_SUSESI);
  ses.yag();
  yerleriGoster();
  mesaj("Yağ! Fənər hələ bir az yanar.");
}

function hellEt(tapmaca, metn) {
  hellOlunanlar.push(tapmaca);
  ses.acar();
  goster();
  mesaj(metn);
}

async function qutunuAc() {
  if (hellOlunanlar.includes("qutu")) return mesaj("Burada daha heç nə yoxdur.");
  const metn = "Kitabın içini oyub ora balaca bir qutu qoyublar. Çarxları fırlat, üç rəqəmi yığ.";
  const cavab = await kagizAc("Gizli qutu", metn, "", QUTU_QIFILI);
  if (cavab === QUTU_QIFILI.cavab) return hellEt("qutu", "Açıldı! Qutudan mis açar düşdü.");
  if (!cavab) return;
  ses.sehv();
  sehvCavab("Yox, bu rəqəmlər deyil.");
}

function tok(reng) {
  if (hellOlunanlar.includes("çən")) return mesaj("Çən boşdur, daha tökməyim.");
  qarisiq.push(reng);
  ses.maye();
  if (reng !== "narıncı" && qarisiq.length < DUZGUN_QARISIQ.length) {
    return mesaj(`Bu da ${reng}. Hələlik ${qarisiq.length} maye tökmüşəm.`);
  }
  const duzgundur = qarisiq.join() === DUZGUN_QARISIQ.join();
  qarisiq = [];
  if (duzgundur) return hellEt("çən", "Alındı! Çən boşaldı, dibindən qızıl açar çıxdı.");
  ses.partlayis();
  sehvCavab("Partladı! Gərək hamısını təzədən töküm.");
}

async function kabusunSuali() {
  if (hellOlunanlar.includes("söz")) return true;
  const metn = "Dörd kağız, dörd hərf. Hərfləri düz, sözü mənə göstər, buraxım gedəsən.";
  const cavab = await kagizAc("Kabus yolunu kəsdi", metn, "", KABUS_QIFILI);
  if (cavab === KABUS_QIFILI.cavab) {
    hellOlunanlar.push("söz");
    return true;
  }
  if (cavab) {
    ses.sehv();
    sehvCavab("Kabus güldü: «Yox, o söz deyil!»");
  }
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

// ---------- Vaxt, yağ və kölgə ----------

function tik() {
  if (oyun?.status !== "davam edir") return;
  vaxt += TIK;
  el("vaxt").textContent = saatYazisi(vaxt);
  // Kağız oxuyanda və işıqlı yerdə yağ yanmır, kölgə gəlmir.
  if (el("kagiz").open || otaqMelumati(oyun.otaq).isiqli) return;
  yag = Math.max(0, yag - (TIK / YAG_BITIR) * 100);
  el("yag-olcu").value = yag;
  el("sehne").style.setProperty("--isiq", 0.4 + (0.6 * yag) / 100);
  if (Math.random() < TIK / 40000) {
    silkele("simsek");
    ses.ildirim();
  }
  kolgeniTerpet();
}

function kolgeniGonder() {
  kolge = undefined;
  kolgeyeQalan = 12000 + Math.random() * 10000;
  el("kolge").hidden = true;
  el("sehne").style.setProperty("--qorxu", 0);
}

function kolgeniTerpet() {
  const oyuncu = oyuncununYeri();
  if (!kolge) {
    kolgeyeQalan -= TIK;
    if (kolgeyeQalan > 0) return;
    kolge = { yer: oyuncu > 50 ? 2 : 98, dozum: KOLGE_DOZUR };
    el("kolge").hidden = false;
    mesaj("O nədir orada?! İşığı üstünə tutum!");
  }
  const teref = Math.sign(oyuncu - kolge.yer);
  const isiqdadir = Math.abs(kolge.yer - isigYeri()) < ISIQ_ENI;
  if (isiqdadir) kolge.dozum -= TIK;
  else kolge.yer += teref * KOLGE_ADDIMI;

  const mesafe = Math.abs(oyuncu - kolge.yer);
  el("kolge").style.left = kolge.yer + "%";
  el("kolge").classList.toggle("yanir", isiqdadir);
  el("sehne").style.setProperty("--qorxu", Math.max(0, 1 - mesafe / 50));
  el("sehne").classList.toggle("tehluke-sagda", teref < 0);

  ureyeQalan -= TIK;
  if (ureyeQalan <= 0) {
    ses.urek();
    ureyeQalan = 380 + mesafe * 16; // kölgə yaxındırsa, ürək tez döyünür
  }
  if (kolge.dozum <= 0) {
    ses.kolgeQacdi(-teref * 0.8);
    kolgeniGonder();
    mesaj("Qaçdı! Deməli, işıqdan qorxur.");
  } else if (mesafe < KOLGE_CATIR) {
    kolgeHucumu();
  }
}

// Kölgə ən axırıncı kağızı aparır, o yenə öz gizli yerinə qayıdır. Kağız yoxdursa, yağı tökür.
function kolgeHucumu() {
  ses.hucum();
  kolgeniGonder();
  const calinan = tapilanKagizlar.filter((ad) => ad !== "Lövhə").pop();
  if (calinan) {
    tapilanKagizlar = tapilanKagizlar.filter((ad) => ad !== calinan);
    qeydleriGoster();
    yerleriGoster();
    sehvCavab(`Kölgə ${calinan} nömrəli kağızı apardı! Gərək təzədən tapım.`);
  } else {
    yag /= 2;
    sehvCavab("Kölgə fənərimə cumdu, yağın yarısı töküldü!");
  }
}

// ---------- Ekrana çəkmək ----------

// Kamera: 0 otağın sol ucu, 100 sağ ucu.
function kamera(yer) {
  el("sehne").style.setProperty("--kamera", yer / 100);
}

// Fənərin işığı otağın harasına düşür.
function isigYeri() {
  const otaq = el("otaq-sekli").getBoundingClientRect();
  return ((sicanX - otaq.left) / otaq.width) * 100;
}

// Fənərin işığı və kamera siçanın (telefonda barmağın) arxasınca gedir.
function isigiApar(hadise) {
  const sehne = el("sehne").getBoundingClientRect();
  const x = Math.min(100, Math.max(0, ((hadise.clientX - sehne.left) / sehne.width) * 100));
  el("sehne").style.setProperty("--x", x + "%");
  el("sehne").style.setProperty("--y", hadise.clientY - sehne.top + "px");
  const kameraTerpenir = hadise.type === "pointermove" && !el("oyun").inert;
  if (kameraTerpenir) kamera(x);
  sicanX = hadise.clientX;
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

// Otaqda görünməz düymə qoyur. Ölçülər 2000 x 600 olan şəkildəki kimidir.
function yerQoy(ad, klik, x, y, en, hundurluk, ...ici) {
  const d = duyme("", klik, ...ici);
  d.ariaLabel = ad;
  d.style = `left:${x / 20}%; top:${y / 6}%; width:${en / 20}%; height:${hundurluk / 6}%`;
  return d;
}

function yerleriGoster() {
  const duymeler = [];
  for (const [ad, x, y, en, hundurluk, is] of otaqMelumati(oyun.otaq).yerler) {
    const acarSoz = `${oyun.otaq} ${x}`; // yağ şüşəsinin hansı olduğunu bilmək üçün
    if (is.yag && goturulenYaglar.includes(acarSoz)) continue;
    const klik = () => hereket(() => yereBax(x + en / 2, acarSoz, is));
    duymeler.push(yerQoy(ad, klik, x, y, en, hundurluk, is.yag ? sekil("yag.svg") : ""));
    if (!is.uc || tapilanKagizlar.includes(is.kagiz)) continue;
    const [ucX, ucY, bucaq] = is.uc;
    const uc = yerQoy("Kağızın ucu", klik, ucX, ucY, 30, 22, sekil("kagiz.svg"));
    uc.style.rotate = bucaq + "deg";
    duymeler.push(uc);
  }
  el("yerler").replaceChildren(...duymeler);
}

function qapilariGoster() {
  const teref = (hara) => (!OTAQLAR[hara] ? "orta" : sagdadir(hara) ? "sag" : "sol");
  el("qapilar").replaceChildren(
    ...oyun.qapilar.map((qapi) => {
      const sinif = ["qapi", teref(qapi.hara)];
      if (qapi.aciq) sinif.push("aciq");
      if (qapi.hara === yeniAcilan) sinif.push("acilir");
      const lay = element("span", { className: "lay" }, qapi.aciq ? "" : sekil("kilid.svg"));
      const d = duyme(sinif.join(" "), () => hereket(() => qapiyaBas(qapi)), lay);
      d.ariaLabel = qapi.hara;
      d.style.backgroundImage = `url(sekiller/${otaqMelumati(qapi.hara).sekil})`; // açıq qapıdan o biri otaq görünür
      return d;
    })
  );
  el("qapi-adlari").replaceChildren(
    ...oyun.qapilar.map(({ hara }) => element("b", { className: teref(hara), textContent: hara }))
  );
  yeniAcilan = undefined;
}

function goster() {
  const otaq = otaqMelumati(oyun.otaq);
  secilenAcar = undefined;
  el("otaq").textContent = oyun.otaq;
  el("gedis").textContent = `Gediş: ${oyun.gedis_sayi} / ${GEDIS_LIMITI}`;
  el("otaq-sekli").style.backgroundImage = `url(sekiller/${otaq.sekil})`;
  el("sehne").classList.toggle("isiqli", Boolean(otaq.isiqli));
  el("soz").classList.remove("gorunur");
  el("sakin").replaceChildren(duyme("", danis, sekil(otaq.sakin)));
  el("xerite").replaceChildren(
    ...Object.keys(OTAQLAR).map((ad) => duyme(ad === oyun.otaq ? "burada" : "", () => hereket(() => kec(ad)), ad))
  );
  el("esyalar").replaceChildren(
    ...oyun.otaqdaki_esyalar.filter(gorunur).map((esya) =>
      duyme("esya", () => hereket(() => gotur(esya)), sekil(ESYALAR[esya] ?? "qizil-acar.svg"), element("b", { textContent: esya }))
    )
  );
  cantaniGoster();
  qeydleriGoster();
  yerleriGoster();
  qapilariGoster();
  sonuGoster();
}

function sonuGoster() {
  const bitib = oyun.status !== "davam edir";
  const qazanilib = oyun.status === "qazanıldı";
  el("perde").hidden = !bitib;
  el("perde").className = qazanilib ? "qelebe" : "";
  el("terk").hidden = bitib;
  if (!bitib) return;
  kolgeniGonder();
  el("basliq").textContent = SONLUQLAR[oyun.status];
  el("izah").textContent = `Vaxt: ${saatYazisi(vaxt)}. Gediş: ${oyun.gedis_sayi}.`;
  el("ulduzlar").textContent = "";
  el("basla").textContent = "Yenidən oyna";
  if (!qazanilib) return;
  ses.qelebe();
  const ulduz = 1 + (oyun.gedis_sayi <= AZ_GEDIS) + (vaxt <= AZ_VAXT);
  const enYaxsi = Math.min(vaxt, localStorage.getItem("sirr-otagi-vaxt") ?? Infinity);
  localStorage.setItem("sirr-otagi-vaxt", enYaxsi);
  el("ulduzlar").textContent = "★".repeat(ulduz) + "☆".repeat(3 - ulduz);
  el("izah").textContent += ` Ən yaxşı vaxtın: ${saatYazisi(enYaxsi)}.`;
}

el("basla").onclick = () => hereket(basla);
el("terk").onclick = () => hereket(terkEt);
el("tam-ekran").onclick = () => document.documentElement.requestFullscreen();
el("ses").onclick = () => {
  sesVar = !sesVar;
  ses.sesiDeyis(sesVar);
  el("ses").textContent = sesVar ? "Səs: var" : "Səs: yox";
};
document.addEventListener("pointermove", isigiApar);
document.addEventListener("pointerdown", isigiApar);
setInterval(tik, TIK);
