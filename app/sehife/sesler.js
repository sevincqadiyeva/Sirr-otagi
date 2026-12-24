// Oyunun səsləri. Səs faylı yoxdur, hamısını brauzer özü yaradır (Web Audio).

let kontekst; // brauzer səsə yalnız ilk klikdən sonra icazə verir
let cixis; // bütün səslər buradan keçir, söndürmək üçün
let xisilti; // bir saniyəlik təsadüfi küy: külək, ildırım və addım bundan düzəlir

export function qosul() {
  if (kontekst) return;
  kontekst = new AudioContext();
  cixis = kontekst.createGain();
  cixis.connect(kontekst.destination);
  xisilti = kontekst.createBuffer(1, kontekst.sampleRate, kontekst.sampleRate);
  xisilti.getChannelData(0).forEach((_, i, dalga) => (dalga[i] = Math.random() * 2 - 1));
  fon();
}

export function sesiDeyis(aciqdir) {
  if (cixis) cixis.gain.value = aciqdir ? 1 : 0;
}

// Səs qalxır və yavaş-yavaş sönür. "yan": -1 sol qulaq, 1 sağ qulaq.
function cal(menbe, muddet, ucaliq, gecikme, yan, suzgec) {
  const vaxt = kontekst.currentTime + gecikme;
  const guc = kontekst.createGain();
  guc.gain.setValueAtTime(0.0001, vaxt);
  guc.gain.exponentialRampToValueAtTime(ucaliq, vaxt + Math.min(0.02, muddet / 4));
  guc.gain.exponentialRampToValueAtTime(0.0001, vaxt + muddet);
  const teref = kontekst.createStereoPanner();
  teref.pan.value = yan;
  menbe.connect(suzgec ?? guc);
  suzgec?.connect(guc);
  guc.connect(teref).connect(cixis);
  menbe.start(vaxt);
  menbe.stop(vaxt + muddet);
}

function ton(bas, son, muddet, ucaliq = 0.2, { tip = "sine", gecikme = 0, yan = 0 } = {}) {
  if (!kontekst) return;
  const menbe = kontekst.createOscillator();
  menbe.type = tip;
  menbe.frequency.setValueAtTime(bas, kontekst.currentTime + gecikme);
  menbe.frequency.exponentialRampToValueAtTime(son, kontekst.currentTime + gecikme + muddet);
  cal(menbe, muddet, ucaliq, gecikme, yan);
}

function kuy(bas, son, muddet, ucaliq = 0.2, { tip = "lowpass", gecikme = 0, yan = 0 } = {}) {
  if (!kontekst) return;
  const menbe = kontekst.createBufferSource();
  menbe.buffer = xisilti;
  menbe.loop = true;
  const suzgec = kontekst.createBiquadFilter();
  suzgec.type = tip;
  suzgec.frequency.setValueAtTime(bas, kontekst.currentTime + gecikme);
  suzgec.frequency.exponentialRampToValueAtTime(son, kontekst.currentTime + gecikme + muddet);
  cal(menbe, muddet, ucaliq, gecikme, yan, suzgec);
}

// Daim eşidilən alçaq uğultu və külək.
function fon() {
  for (const tezlik of [55, 55.7, 82.4]) {
    const menbe = kontekst.createOscillator();
    const guc = kontekst.createGain();
    menbe.frequency.value = tezlik;
    guc.gain.value = 0.014;
    menbe.connect(guc).connect(cixis);
    menbe.start();
  }
  const kulek = () => {
    kuy(200, 600, 5, 0.02, { tip: "bandpass", yan: Math.random() - 0.5 });
    setTimeout(kulek, 4000 + Math.random() * 5000);
  };
  kulek();
}

export function urek() {
  ton(70, 38, 0.16, 0.35);
  ton(62, 34, 0.18, 0.25, { gecikme: 0.22 });
}
export function addim() {
  kuy(500, 120, 0.09, 0.25);
}
export function qapi() {
  ton(170, 95, 0.5, 0.05, { tip: "sawtooth" });
  ton(110, 210, 0.45, 0.05, { tip: "sawtooth", gecikme: 0.45 });
  kuy(300, 60, 0.4, 0.5, { gecikme: 0.9 });
}
export function acar() {
  [2100, 2800, 2450, 3300].forEach((t, i) => ton(t, t * 0.98, 0.35, 0.07, { gecikme: i * 0.07 }));
}
export function kagiz() {
  kuy(2500, 6000, 0.14, 0.2, { tip: "highpass" });
  kuy(3500, 1800, 0.2, 0.15, { tip: "highpass", gecikme: 0.16 });
}
export function yag() {
  [500, 640, 800].forEach((t, i) => ton(t, t * 1.3, 0.12, 0.15, { gecikme: i * 0.09 }));
}
export function maye() {
  [300, 420, 360, 520].forEach((t, i) => ton(t, t * 1.6, 0.1, 0.12, { gecikme: i * 0.08 }));
}
export function sehv() {
  ton(140, 90, 0.4, 0.07, { tip: "square" });
}
export function partlayis() {
  kuy(1800, 50, 1.4, 0.3);
  ton(90, 28, 1, 0.2);
}
export function ildirim() {
  kuy(3000, 90, 0.4, 0.2);
  kuy(220, 45, 3, 0.5, { gecikme: 0.3 });
}
export function carx(duzdur) {
  if (duzdur) ton(950, 500, 0.09, 0.35, { tip: "square" }); // "çıq"
  kuy(3000, 1500, 0.03, 0.25, { tip: "highpass" }); // "tık"
}
export function kolgeGeldi(yan) {
  ton(196, 185, 2.2, 0.04, { tip: "sawtooth", yan });
  ton(208, 196, 2.2, 0.04, { tip: "sawtooth", yan });
  kuy(900, 3000, 1.8, 0.07, { tip: "bandpass", yan });
}
export function kolgeQacdi(yan) {
  kuy(3500, 300, 0.9, 0.15, { tip: "bandpass", yan });
  ton(900, 120, 0.8, 0.05, { tip: "sawtooth", yan });
}
export function hucum() {
  [310, 330, 467].forEach((t) => ton(t, t * 0.4, 1, 0.07, { tip: "sawtooth" }));
  kuy(2500, 100, 0.9, 0.25);
}
export function qelebe() {
  [262, 330, 392, 523, 659].forEach((t, i) => ton(t, t, 1.4, 0.16, { tip: "triangle", gecikme: i * 0.16 }));
}
