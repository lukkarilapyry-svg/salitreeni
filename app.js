'use strict';

/* =========================================================================
   OHJELMA
   reps = [min, max] → tuplaprogressio: kun kaikki sarjat yltävät maksimiin
   eikä yksikään sarja ollut ihan maksimaalinen, paino nousee inc-verran.
   ========================================================================= */
const EX = {
  // --- Lantiosarana
  deadlift:    { name: 'Maastaveto', q: 'conventional deadlift technique', sets: 3, reps: [5, 6], start: 90, inc: 5, rest: 180, rpe: '6–7', warmup: true,
                 cue: 'Tanko säären lähellä, lavat tangon päällä. Kiristä selkä ennen vetoa ja työnnä lattiaa pois. Jätä 3–4 toistoa varastoon.' },
  trapbar:     { name: 'Trap bar -maastaveto', q: 'trap bar deadlift technique', sets: 3, reps: [5, 6], start: 100, inc: 5, rest: 180, rpe: '6–7', warmup: true,
                 cue: 'Lantio taakse, rintakehä ylös. Työnnä lattiaa pois jaloilla, lukitse pakaroilla.' },
  rdl:         { name: 'Romanialainen maastaveto', q: 'romanian deadlift technique', sets: 3, reps: [6, 8], start: 70, inc: 5, rest: 150, rpe: '6–7',
                 cue: 'Polvet kevyesti koukussa, lantio taakse kunnes takareisi venyy. Tanko liukuu reisiä pitkin.' },
  hipthrust:   { name: 'Lantionnosto laitteessa', q: 'hip thrust machine technique', sets: 3, reps: [8, 10], start: null, inc: 5, rest: 120, rpe: '7',
                 cue: 'Leuka kohti rintaa, kylkiluut alas. Purista pakarat yläasennossa 1 s, älä notkista alaselkää.' },
  hipthrustbb: { name: 'Lantionnosto tangolla', q: 'barbell hip thrust technique', sets: 3, reps: [8, 10], start: 60, inc: 5, rest: 120, rpe: '7',
                 cue: 'Lapaluut penkin reunalla, sääret pystyssä yläasennossa. Pito ylhäällä 1 s.' },
  // --- Kyykky
  squat:       { name: 'Takakyykky', q: 'back squat technique', sets: 3, reps: [6, 8], start: 70, inc: 5, rest: 150, rpe: '6–7', warmup: true,
                 cue: 'Tukeva keskivartalo, polvet varpaiden suuntaan. Syvyys sen mukaan, missä selkä pysyy neutraalina.' },
  goblet:      { name: 'Goblet-kyykky', q: 'goblet squat technique', sets: 3, reps: [8, 10], start: 24, inc: 2, rest: 90, rpe: '7',
                 cue: 'Kahvakuula tai käsipaino rinnan edessä, kyynärpäät polvien sisäpuolelle ala-asennossa.' },
  legpress:    { name: 'Jalkaprässi', q: 'leg press technique', sets: 3, reps: [8, 10], start: null, inc: 10, rest: 120, rpe: '7',
                 cue: 'Alaselkä kiinni selkänojassa koko ajan. Laske niin syvälle kuin lantio pysyy paikallaan.' },
  bulgarian:   { name: 'Bulgarialainen kyykky', q: 'bulgarian split squat technique', sets: 2, reps: [6, 8], start: null, inc: 2, rest: 90, rpe: '7', perSide: true, stage: 2,
                 cue: 'Aloita kehonpainolla. Etujalan kantapää maassa, hallittu lasku. Paino = yhden käsipainon paino.' },
  lungewalk:   { name: 'Askelkyykkykävely', q: 'walking lunges technique', sets: 2, reps: [8, 10], start: null, inc: 2, rest: 90, rpe: '7', perSide: true, stage: 2,
                 cue: 'Rauhallinen tahti, takapolvi lähelle lattiaa. Aloita kehonpainolla, sitten käsipainot.' },
  legext:      { name: 'Etureisilaite', q: 'leg extension machine technique', sets: 2, reps: [10, 12], start: null, inc: 5, rest: 75, rpe: '7–8',
                 cue: 'Pito yläasennossa 1 s, lasku 2–3 s.' },
  // --- Työntö
  bench:       { name: 'Penkkipunnerrus', q: 'bench press technique', sets: 3, reps: [6, 8], start: 70, inc: 2.5, rest: 150, rpe: '6–7', warmup: true,
                 cue: 'Lapaluut alas ja yhteen, jalat tukevasti maassa. Tanko rinnalle hallitusti, ei pomppua.' },
  dbbench:     { name: 'Käsipainopenkki', q: 'dumbbell bench press technique', sets: 3, reps: [6, 8], start: 25, inc: 2.5, rest: 120, rpe: '6–7', db: true,
                 cue: 'Kyynärpäät noin 45° vartalosta. Paino on yhden käsipainon paino.' },
  inclinedb:   { name: 'Vinopenkki käsipainoilla', q: 'incline dumbbell press technique', sets: 3, reps: [6, 8], start: 25, inc: 2.5, rest: 120, rpe: '6–7', db: true,
                 cue: 'Penkki noin 30°. Lapaluut alas ja taakse. Paino on yhden käsipainon paino.' },
  // --- Veto
  latpull:     { name: 'Ylätalja', q: 'lat pulldown technique', sets: 3, reps: [8, 10], start: null, inc: 5, rest: 120, rpe: '7',
                 cue: 'Rintakehä ylös, vedä kyynärpäät kylkiin. Hallittu paluu, ei heilumista.' },
  chinup:      { name: 'Leuanveto', q: 'chin up technique', sets: 3, reps: [4, 8], start: null, inc: 2.5, rest: 120, rpe: '7', bw: true,
                 cue: 'Täysi suoristus alhaalla, leuka tangon yli. Tarvittaessa kuminauha-avustus. Kg = lisäpaino.' },
  chestrow:    { name: 'Rintatuettu soutu', q: 'chest supported row technique', sets: 3, reps: [8, 10], start: null, inc: 2.5, rest: 120, rpe: '7',
                 cue: 'Rinta kiinni tuessa, vedä lapaluut yhteen. Ei kuormita alaselkää.' },
  cablerow:    { name: 'Istuva kaapelisoutu', q: 'seated cable row technique', sets: 3, reps: [8, 10], start: null, inc: 5, rest: 120, rpe: '7',
                 cue: 'Selkä pysyy pystyssä, vedä kahva vatsaan ja lapaluut yhteen. Ei heilautusta lantiosta.' },
  bbrow:       { name: 'Kulmasoutu tangolla', q: 'barbell bent over row technique', sets: 3, reps: [8, 10], start: null, inc: 2.5, rest: 120, rpe: '7',
                 cue: 'Lantio taakse, selkä neutraali noin 45° kulmassa. Vedä tanko alavatsaan, kyynärpäät taakse. Ylävartalo ei nouse vedon aikana.' },
  dbrow:       { name: 'Yhden käden käsipainosoutu', q: 'one arm dumbbell row technique', sets: 3, reps: [8, 10], start: null, inc: 2.5, rest: 90, rpe: '7', perSide: true,
                 cue: 'Toinen käsi ja polvi penkillä, selkä suorana. Vedä käsipaino lonkkaa kohti.' },
  facepull:    { name: 'Kasvoveto (face pull)', q: 'face pull technique', sets: 2, reps: [12, 15], start: null, inc: 2.5, rest: 60, rpe: '7',
                 cue: 'Köysi kasvoja kohti, kyynärpäät korkealla ja ulospäin. Hartioiden terveysliike.' },
  // --- Keskivartalo
  deadbug:     { name: 'Dead bug', q: 'dead bug exercise', noW: true, sets: 3, reps: [6, 10], start: null, inc: 0, rest: 45, rpe: '7', bw: true, perSide: true,
                 cue: 'Alaselkä painuu lattiaan koko ajan. Pitkä uloshengitys, kun raaja ojentuu.' },
  pallof:      { name: 'Pallof-punnerrus', q: 'pallof press', sets: 3, reps: [8, 12], start: null, inc: 2.5, rest: 45, rpe: '7', perSide: true,
                 cue: 'Kaapeli tai kuminauha sivulta. Punnerra kädet suoraksi ja vastusta kiertoa, pito 2 s.' },
  sideplank:   { name: 'Sivulankku', q: 'forearm side plank', noW: true, sets: 3, reps: [20, 40], unit: 's', start: null, inc: 0, rest: 45, rpe: '7', bw: true, perSide: true,
                 cue: 'Kyynärpää olkapään alla, vartalo suorassa linjassa. Lantio ylhäällä.' },
  copenhagen:  { name: 'Kööpenhamina-lankku (polvituki)', q: 'copenhagen plank short lever', noW: true, sets: 2, reps: [15, 30], unit: 's', start: null, inc: 0, rest: 45, rpe: '7', bw: true, perSide: true,
                 cue: 'Ylempi polvi penkillä, alempi jalka irti lattiasta. Lähentäjät töihin.' },
  suitcase:    { name: 'Yhden käden kanto', q: 'suitcase carry exercise', sets: 3, reps: [20, 30], unit: 'm', start: 16, inc: 4, rest: 60, rpe: '7', perSide: true,
                 cue: 'Kahvakuula toisessa kädessä, vartalo ei kallistu. Rauhallinen kävely, hartiat alhaalla.' },
  birddog:     { name: 'Lintukoira', q: 'bird dog exercise', noW: true, sets: 2, reps: [6, 8], start: null, inc: 0, rest: 30, rpe: '6', bw: true, perSide: true,
                 cue: 'Vastakkainen käsi ja jalka suoraksi, pito 3 s. Lantio ei kierry.' },
};

const FLOWS = {
  warmup_ab: { name: 'Alkulämmittely', time: '6–8 min', steps: [
    { t: '5 min kevyt soutulaite tai pyörä' },
    { t: 'Kissa–kameli × 8', fig: 'catcow', q: 'cat cow stretch' },
    { t: 'Lonkankoukistajan venytys 30 s / puoli', fig: 'hipflexor', q: 'half kneeling hip flexor stretch' },
    { t: 'Lintukoira × 5 / puoli', fig: 'birddog', q: 'bird dog exercise' },
    { t: 'Kuminauhaveto rinnan edessä × 15', fig: 'pullapart', q: 'band pull apart' },
  ] },
  warmup_c: { name: 'Herättely', time: '5 min', steps: [
    { t: '3 min kevyt soutulaite, pyörä tai kävely' },
    { t: 'Kissa–kameli × 8', fig: 'catcow', q: 'cat cow stretch' },
    { t: 'Lantion kallistukset selinmakuulla × 10', fig: 'pelvictilt', q: 'supine pelvic tilt' },
    { t: 'Karhupito 3 × 10 s (polvet irti lattiasta)', fig: 'bear', q: 'bear plank hold' },
  ] },
  cooldown_c: { name: 'Liikkuvuus ja rauhoittuminen', time: '8–10 min', steps: [
    { t: 'World’s greatest stretch × 5 / puoli', fig: 'wgs', q: 'worlds greatest stretch' },
    { t: '90/90-lonkkakierto 60 s / puoli', fig: 'hip9090', q: '90 90 hip stretch' },
    { t: 'Rintarangan kierto kylkimakuulla × 8 / puoli', fig: 'openbook', q: 'side lying open book thoracic rotation' },
    { t: 'Lapsen asento 60 s', fig: 'child', q: 'child pose' },
    { t: 'Palleahengitys selinmakuulla 3 min: sisään 4 s, ulos 6–8 s', fig: 'breathing', q: 'diaphragmatic breathing supine' },
  ] },
};

const SESSIONS = {
  A: { name: 'Voima A', time: '~50 min', items: [
    { flow: 'warmup_ab' },
    { slot: 'Lantiosarana', options: ['deadlift', 'trapbar', 'rdl'] },
    { slot: 'Kyykky', options: ['squat', 'goblet', 'legpress'] },
    { slot: 'Työntö', options: ['bench', 'inclinedb', 'dbbench'] },
    { slot: 'Veto', options: ['latpull', 'bbrow', 'chinup', 'chestrow'] },
    { slot: 'Lisäliike', options: ['facepull', 'pallof'] },
  ] },
  B: { name: 'Voima B', time: '~50 min', items: [
    { flow: 'warmup_ab' },
    { slot: 'Lantiosarana', options: ['hipthrust', 'hipthrustbb', 'rdl'] },
    { slot: 'Kyykky', options: ['legpress', 'goblet', 'bulgarian', 'lungewalk', 'squat'] },
    { slot: 'Työntö', options: ['inclinedb', 'dbbench', 'bench'] },
    { slot: 'Veto', options: ['cablerow', 'bbrow', 'dbrow', 'chestrow'] },
    { slot: 'Lisäliike', options: ['legext', 'facepull'] },
  ] },
  C: { name: 'Keskivartalo & liikkuvuus', time: '~35 min', items: [
    { flow: 'warmup_c' },
    { slot: 'Anti-ekstensio', options: ['deadbug'] },
    { slot: 'Anti-rotaatio', options: ['pallof'] },
    { slot: 'Sivutuki', options: ['sideplank', 'copenhagen'] },
    { slot: 'Kanto', options: ['suitcase'] },
    { slot: 'Hallinta', options: ['birddog'] },
    { flow: 'cooldown_c' },
  ] },
};

const ROTATION = ['A', 'C', 'B'];
const INTRO_SESSIONS = 4;   // ensimmäiset voimatreenit: 2 työsarjaa
const STAGE2_AFTER = 12;    // askelkyykyt suositellaan tämän jälkeen
const RIR = [[6, '4+'], [7, '3'], [8, '2'], [9, '1'], [10, '0']];

/* =========================================================================
   APUFUNKTIOT JA TILA
   ========================================================================= */
const KEY = 'salitreeni.v1';
const TKEY = 'salitreeni.timer';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v) => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };
const fmt = (n) => (n == null ? '' : String(Math.round(n * 100) / 100).replace('.', ','));
const roundTo = (x, step) => Math.round(x / step) * step;
const stepOf = (ex) => (ex.inc && ex.inc < 2.5 ? ex.inc : 2.5);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const mmss = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const dstr = (t) => new Date(t).toLocaleDateString('fi-FI', { weekday: 'short', day: 'numeric', month: 'numeric' });
const exName = (id) => EX[id]?.name || id;
const unitShort = (ex) => ex.unit || '×';
const repsText = (ex, r) => `${r ?? `${ex.reps[0]}–${ex.reps[1]}`}${ex.unit ? ' ' + ex.unit : ''}${ex.perSide ? ' / puoli' : ''}`;
const setText = (s) => (s.w != null && s.w !== 0 ? `${fmt(s.w)}×` : '') + (s.r ?? '?');

function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* täynnä tai estetty */ } }

const DEFAULT = { workouts: [], active: null, choices: {}, settings: { sound: true, vibrate: true } };
let state = Object.assign({}, DEFAULT, load(KEY, {}));
state.settings = Object.assign({}, DEFAULT.settings, state.settings);
let timer = load(TKEY, null);
let tab = 'train';
let view = null;      // {name:'ready', type} | {name:'summary', id}
let swapOpen = null;  // avoimen liikevaihdon indeksi

const save = () => store(KEY, state);
const saveTimer = () => store(TKEY, timer);

/* =========================================================================
   LOGIIKKA
   ========================================================================= */
function performances(exId) {
  const out = [];
  for (let i = state.workouts.length - 1; i >= 0; i--) {
    const w = state.workouts[i];
    for (const it of w.items || []) {
      if (it.ex === exId) {
        const sets = (it.sets || []).filter((s) => s.done);
        if (sets.length) out.push({ w, sets });
      }
    }
  }
  return out;
}
const strengthCount = () => state.workouts.filter((w) => w.type !== 'C').length;

function target(exId, ctx = {}) {
  const ex = EX[exId];
  const [min, top] = ex.reps;
  let sets = ex.sets;
  if (ctx.intro && sets > 2) sets--;
  if (ctx.light) sets = Math.max(Math.min(2, ex.sets), sets - 1);

  const all = performances(exId);
  const p = all.find((x) => !x.w.light) || all[0];
  let weight = ex.bw ? null : ex.start ?? null;
  let reps = min;
  let note = null;

  if (p) {
    const ws = p.sets.map((s) => s.w).filter((v) => v != null);
    const w = ws.length ? Math.max(...ws) : null;
    const rs = p.sets.map((s) => s.r ?? 0);
    const allTop = rs.every((r) => r >= top);
    const hard = p.sets.some((s) => (s.rpe || 0) >= 9);
    const miss = rs.some((r) => r < min);
    const lo = Math.min(...rs);
    weight = w;

    if (p.w.light) {
      if (w != null && !ex.bw) weight = roundTo(w / 0.9, stepOf(ex));
      note = { k: 'same', t: 'Edellinen kerta oli kevyt päivä – palataan normaaliin kuormaan.' };
    } else if (allTop && !hard) {
      if (!ex.bw && ex.inc && w != null) {
        weight = w + ex.inc;
        note = { k: 'up', t: `↑ Nosta painoa: ${fmt(weight)} kg (kaikki sarjat ylsivät ${top} ${ex.unit || 'toistoon'})` };
      } else {
        reps = top;
        note = { k: 'up', t: ex.unit === 's' ? '↑ Kaikki sarjat täynnä – lisää 5 s tai vaikeampi versio.' : '↑ Kaikki sarjat täynnä – lisää kuormaa tai vaikeuta.' };
      }
    } else if (allTop && hard) {
      reps = top;
      note = { k: 'same', t: 'Toistot tulivat, mutta raskaasti – pidetään sama kuorma.' };
    } else if (miss && !ex.bw && w != null) {
      const prev = all.filter((x) => !x.w.light)[1];
      if (prev && prev.sets.some((s) => (s.r ?? 0) < min)) {
        weight = roundTo(w * 0.9, stepOf(ex));
        note = { k: 'down', t: `↓ Kaksi kertaa vajaaksi – kevennä ${fmt(weight)} kg:aan ja rakenna uudelleen.` };
      } else {
        note = { k: 'same', t: `Sama paino, tavoite ${min} ${ex.unit || 'toistoa'} joka sarjaan.` };
      }
    } else {
      reps = hard ? Math.max(min, lo) : Math.min(top, Math.max(min, lo + 1));
      note = { k: 'same', t: hard ? 'Edellinen tuntui raskaalta – sama kuorma, ei pakkoa lisätä.' : `Sama kuorma, tavoite ${reps} ${ex.unit || 'toistoa'} joka sarjaan.` };
    }
  } else if (!ex.bw && weight == null) {
    note = { k: 'new', t: 'Ensimmäinen kerta: hae paino, jolla jää 3–4 toistoa varastoon.' };
  } else if (!ex.bw) {
    note = { k: 'new', t: 'Aloituspaino on arvio – säädä, jos tuntuu liian kevyeltä tai raskaalta.' };
  }

  if (ctx.light && weight != null && !ex.bw) weight = roundTo(weight * 0.9, stepOf(ex));
  return { sets, weight, reps, note, last: all[0] || null };
}

function warmupText(ex, w) {
  if (!ex.warmup || w == null || w < 50) return '';
  const steps = [[20, 8]];
  for (const [pct, r] of [[0.45, 5], [0.65, 3], [0.82, 2]]) {
    const x = roundTo(w * pct, 2.5);
    if (x > steps[steps.length - 1][0]) steps.push([x, r]);
  }
  return 'Lämmittelysarjat: ' + steps.map(([x, r]) => `${fmt(x)}×${r}`).join(' · ');
}

function makeItem(exId, slot, ctx) {
  const t = target(exId, ctx);
  return {
    slot, ex: exId,
    plan: { sets: t.sets, weight: t.weight, reps: t.reps, note: t.note },
    sets: Array.from({ length: t.sets }, () => ({ w: t.weight != null ? fmt(t.weight) : '', r: String(t.reps), rpe: null, done: false })),
  };
}

function startWorkout(type, readiness) {
  const light = readiness === 'low';
  const intro = type !== 'C' && strengthCount() < INTRO_SESSIONS;
  const ctx = { light, intro };
  const items = SESSIONS[type].items.map((def, i) => {
    if (def.flow) return { flow: def.flow, checked: [] };
    const chosen = state.choices[`${type}-${i}`];
    const exId = def.options.includes(chosen) ? chosen : def.options[0];
    return makeItem(exId, i, ctx);
  });
  state.active = { id: uid(), type, start: Date.now(), light, intro, readiness, items };
  save();
  requestPersist();
}

function finishWorkout() {
  const a = state.active;
  const items = a.items.map((it) => it.flow
    ? { flow: it.flow, checked: it.checked }
    : { slot: it.slot, ex: it.ex, sets: it.sets.filter((s) => s.done).map((s) => ({ w: num(s.w), r: num(s.r), rpe: s.rpe ?? null, done: true })) });
  const count = items.reduce((n, it) => n + (it.sets ? it.sets.length : 0), 0);
  if (!confirm(count ? 'Lopetetaanko ja tallennetaan treeni? Merkitsemättömät sarjat jätetään pois.' : 'Yhtään sarjaa ei ole merkitty tehdyksi. Tallennetaanko silti?')) return;
  const w = { id: a.id, type: a.type, start: a.start, end: Date.now(), light: a.light, intro: a.intro, readiness: a.readiness, items };
  state.workouts.push(w);
  state.active = null;
  save();
  clearTimer();
  view = { name: 'summary', id: w.id };
  render();
  window.scrollTo(0, 0);
}

function nextType() {
  const last = state.workouts[state.workouts.length - 1];
  if (!last) return 'A';
  return ROTATION[(ROTATION.indexOf(last.type) + 1) % ROTATION.length];
}
function weekStart() {
  const n = new Date();
  const d = (n.getDay() + 6) % 7;
  return new Date(n.getFullYear(), n.getMonth(), n.getDate() - d).getTime();
}
const weekCount = () => state.workouts.filter((w) => w.start >= weekStart()).length;

function stats(w) {
  let sets = 0, vol = 0;
  for (const it of w.items) for (const s of it.sets || []) { sets++; if (s.w && s.r && !EX[it.ex]?.unit) vol += s.w * s.r * (EX[it.ex]?.db ? 2 : 1); }
  return { sets, vol: Math.round(vol), min: Math.round(((w.end || Date.now()) - w.start) / 60000) };
}

/* =========================================================================
   NÄKYMÄT
   ========================================================================= */
function vHome() {
  const n = strengthCount();
  const next = nextType();
  const S = SESSIONS[next];
  const wc = weekCount();
  const dots = [0, 1, 2].map((i) => `<i class="${i < wc ? 'on' : ''}"></i>`).join('');
  let phase;
  if (n < INTRO_SESSIONS) phase = `<div class="banner"><b>Totuttelujakso</b> – ${n}/${INTRO_SESSIONS} voimatreeniä tehty. Kaksi työsarjaa per liike, painot reilusti alakanttiin.</div>`;
  else if (n < STAGE2_AFTER) phase = `<div class="banner"><b>Peruskausi</b> – painot nousevat, kun toistot täyttyvät. Askelkyykyt aukeavat ${STAGE2_AFTER - n} voimatreenin päästä.</div>`;
  else phase = `<div class="banner"><b>Vaihe 2 auki</b> – B-treenin kyykkypaikalle voi vaihtaa bulgarialaisen kyykyn tai askelkyykkykävelyn (⇄).</div>`;

  const others = ['A', 'B', 'C'].filter((t) => t !== next).map((t) => `
    <button class="choice" data-act="pick" data-type="${t}">
      <span class="badge ${t}">${t}</span><b>${SESSIONS[t].name}</b><span>${esc(sessionSummary(t))}</span>
    </button>`).join('');

  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  return `
    <header class="top"><h1>Salitreeni</h1><div class="week">Viikko <span class="dots">${dots}</span></div></header>
    <section class="card hero">
      <div class="eyebrow">Seuraavaksi</div>
      <div class="hero-title"><span class="badge ${next}">${next}</span><h2>${S.name}</h2></div>
      <div class="muted small">${S.time}</div>
      <ul>${sessionList(next).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <button class="btn primary" data-act="pick" data-type="${next}">Aloita treeni</button>
    </section>
    ${phase}
    <div class="section">Tai valitse toinen</div>
    <div class="choices">${others}</div>
    ${standalone ? '' : '<p class="hint">Vinkki: lisää sovellus kotinäytölle (Safari → Jaa → Lisää Koti-valikkoon), niin se aukeaa koko näytölle ja toimii ilman verkkoa.</p>'}
  `;
}
function sessionList(t) {
  return SESSIONS[t].items.filter((d) => !d.flow).map((d, k) => {
    const idx = SESSIONS[t].items.indexOf(d);
    const c = state.choices[`${t}-${idx}`];
    return exName(d.options.includes(c) ? c : d.options[0]);
  });
}
const sessionSummary = (t) => sessionList(t).slice(0, 4).join(' · ');

function vReady(type) {
  return `
    <header class="top"><button class="back" data-act="home" aria-label="Takaisin">‹</button><h1>Miten jaksat tänään?</h1></header>
    <p class="muted" style="margin-bottom:16px">Uni, stressi ja fiilis. Rehellinen vastaus säätää kuorman – voimaa rakennetaan levänneellä hermostolla.</p>
    <button class="ready-opt" data-act="start" data-type="${type}" data-r="low"><span class="emo">😮‍💨</span><div><b>Väsynyt tai kuormittunut</b><span>Kevyt päivä: sarja vähemmän, painot −10 %</span></div></button>
    <button class="ready-opt" data-act="start" data-type="${type}" data-r="ok"><span class="emo">🙂</span><div><b>Ihan normaali</b><span>Ohjelman mukaan</span></div></button>
    <button class="ready-opt" data-act="start" data-type="${type}" data-r="good"><span class="emo">💪</span><div><b>Hyvä olo</b><span>Ohjelman mukaan – ei silti ylimääräisiä sarjoja</span></div></button>
    <p class="muted small" style="margin-top:14px">Jos olo on todella huono, pelkkä kävely tai C-treenin liikkuvuusosa on hyvä valinta.</p>
  `;
}

function vWorkout() {
  const a = state.active;
  const S = SESSIONS[a.type];
  let banners = '';
  if (a.light) banners += '<div class="banner light"><b>Kevyt päivä</b> – yksi sarja vähemmän ja painot −10 %. Hyvä päätös.</div>';
  if (a.intro) banners += '<div class="banner"><b>Totuttelu</b> – 2 työsarjaa per liike. Lopeta sarja, kun liike alkaa hidastua.</div>';
  const body = a.items.map((it, i) => (it.flow ? vFlow(it, i) : vEx(it, i, a))).join('');
  return `
    <header class="wk-head">
      <span class="badge ${a.type}">${a.type}</span>
      <div><h1>${S.name}</h1><div class="elapsed num">Kesto <span id="elapsed">${mmss((Date.now() - a.start) / 1000)}</span></div></div>
    </header>
    ${banners}
    ${body}
    <button class="btn primary" data-act="finish">Lopeta ja tallenna</button>
    <button class="btn ghost" data-act="discard">Hylkää treeni</button>
  `;
}

function vFlow(it, i) {
  const f = FLOWS[it.flow];
  const done = it.checked.length === f.steps.length;
  const li = (st, k) => `
    <li>
      <button class="step ${it.checked.includes(k) ? 'on' : ''}" data-act="step" data-i="${i}" data-k="${k}">
        <span class="box"></span><span class="st">${esc(st.t)}</span>${st.fig && FIG[st.fig] ? `<span class="sfig">${FIG[st.fig]}</span>` : ''}
      </button>
      ${st.q ? `<a class="vid sm" href="${ytUrl(st.q)}" target="_blank" rel="noopener" aria-label="Video: ${esc(st.t)}">▶</a>` : '<span class="vid-ph"></span>'}
    </li>`;
  return `
    <article class="card flow ${done ? 'ex complete' : ''}">
      <div class="slot">${f.time}</div><h3>${f.name}</h3>
      <ul class="steps">${f.steps.map(li).join('')}</ul>
    </article>`;
}

function vEx(it, i, a) {
  const ex = EX[it.ex];
  const def = SESSIONS[a.type].items[it.slot];
  const done = it.sets.filter((s) => s.done).length;
  const complete = it.sets.length > 0 && done === it.sets.length;
  const p = it.plan;
  const parts = [`${it.sets.length} × ${repsText(ex, p.reps)}`];
  if (p.weight != null) parts.push(`${fmt(p.weight)} kg${ex.db ? ' / käsi' : ''}`);
  parts.push(`lepo ${mmss(ex.rest)}`);

  const last = performances(it.ex)[0];
  const lastLine = last ? `<div class="lastline">Viimeksi ${dstr(last.w.start)}: ${last.sets.map(setText).join(', ')}</div>` : '';
  const warm = warmupText(ex, p.weight);
  let stageHint = '';
  if (a.type === 'B' && def.slot === 'Kyykky' && !ex.stage && strengthCount() >= STAGE2_AFTER) {
    stageHint = '<div class="note up">Vaihe 2: kokeile bulgarialaista kyykkyä tai askelkyykkykävelyä (⇄).</div>';
  }
  const swap = swapOpen === i ? `<div class="swap">${def.options.map((id) => `
      <button class="swap-opt ${id === it.ex ? 'on' : ''}" data-act="choose" data-i="${i}" data-ex="${id}">${exName(id)}${EX[id].stage === 2 ? '<small>vaihe 2</small>' : ''}</button>`).join('')}</div>` : '';

  return `
    <article class="card ex ${complete ? 'complete' : ''}">
      <div class="ex-head">
        <div><div class="slot">${esc(def.slot)}</div><h3>${ex.name}</h3></div>
        ${def.options.length > 1 ? `<button class="icon" data-act="swap" data-i="${i}" aria-label="Vaihda liike">⇄</button>` : ''}
      </div>
      ${swap}
      ${FIG[it.ex] ? `<div class="fig">${FIG[it.ex]}</div>` : ''}
      <div class="target num">${parts.join(' · ')}</div>
      ${p.note ? `<div class="note ${p.note.k}">${esc(p.note.t)}</div>` : ''}
      ${stageHint}
      ${lastLine}
      ${warm ? `<div class="warm num">${warm}</div>` : ''}
      <details class="cue"><summary>Tekniikka ja video · tavoite RPE ${ex.rpe}</summary><p>${esc(ex.cue)}</p><a class="vid" href="${ytUrl(ex.q || ex.name)}" target="_blank" rel="noopener">▶ Katso video (YouTube)</a></details>
      <div class="sets">${it.sets.map((s, j) => setRow(ex, s, i, j)).join('')}</div>
      <div class="row-actions">
        <button class="link" data-act="addset" data-i="${i}">+ sarja</button>
        ${it.sets.length > 1 && !it.sets[it.sets.length - 1].done ? `<button class="link" data-act="delset" data-i="${i}">− sarja</button>` : ''}
      </div>
    </article>`;
}

function setRow(ex, s, i, j) {
  const rir = RIR.find(([v]) => v === s.rpe);
  const timed = ex.unit === 's';
  const kg = ex.noW ? '' : `<label class="fld"><input inputmode="decimal" enterkeyhint="next" data-f="w" data-i="${i}" data-j="${j}" value="${esc(s.w)}" placeholder="${ex.bw ? '+kg' : 'kg'}" aria-label="Paino sarja ${j + 1}"><span>kg</span></label>`;
  const play = timed ? (s.done ? '<span></span>' : `<button class="play" data-act="hold" data-i="${i}" data-j="${j}" aria-label="Käynnistä pitoajastin">▶</button>`) : '';
  const unit = timed ? 's' : ex.unit === 'm' ? 'm' : ex.noW ? (ex.perSide ? 'toist. / puoli' : 'toistoa') : '×';
  return `
    <div class="set ${s.done ? 'done' : ''} ${ex.noW ? 'now' : ''} ${timed ? 'timed' : ''}">
      <span class="n">${j + 1}</span>
      ${kg}
      <label class="fld"><input inputmode="numeric" enterkeyhint="done" data-f="r" data-i="${i}" data-j="${j}" value="${esc(s.r)}" placeholder="${ex.reps[0]}" aria-label="${timed ? 'Sekunnit' : 'Toistot'} sarja ${j + 1}"><span>${unit}</span></label>
      ${play}
      <button class="check" data-act="done" data-i="${i}" data-j="${j}" aria-label="Sarja ${j + 1} tehty">✓</button>
      ${s.done && rir ? `<span class="tag">varastossa ${rir[1]}</span>` : ''}
    </div>`;
}

function vSummary(id) {
  const w = state.workouts.find((x) => x.id === id);
  if (!w) return vHome();
  const st = stats(w);
  const intro = strengthCount() < INTRO_SESSIONS;
  const next = w.items.filter((it) => it.ex && EX[it.ex] && it.sets.length).map((it) => {
    const t = target(it.ex, { intro: w.type !== 'C' && intro });
    const ex = EX[it.ex];
    const what = (t.weight != null ? `${fmt(t.weight)} kg × ` : '') + repsText(ex, t.reps);
    return `<p><b>${ex.name}</b>: ${what}${t.note ? `<small>${esc(t.note.t)}</small>` : ''}</p>`;
  }).join('');
  return `
    <header class="top"><h1>Treeni tallennettu ✓</h1></header>
    <section class="card stats">
      <div><b>${st.min}</b><span>min</span></div>
      <div><b>${st.sets}</b><span>sarjaa</span></div>
      <div><b>${st.vol.toLocaleString('fi-FI')}</b><span>kg kuormaa</span></div>
    </section>
    <div class="section">Ensi kerralla</div>
    <section class="card next-list">${next || '<p class="muted">Ei merkittyjä sarjoja.</p>'}</section>
    <button class="btn primary" data-act="home">Valmis</button>
  `;
}

function vHistory() {
  if (!state.workouts.length) return '<header class="top"><h1>Historia</h1></header><p class="empty">Ei vielä treenejä. Ensimmäinen on aina tärkein.</p>';
  const list = state.workouts.slice().reverse().map((w) => {
    const st = stats(w);
    const lines = w.items.filter((it) => it.sets && it.sets.length).map((it) => `<p><b>${esc(exName(it.ex))}</b>: ${it.sets.map(setText).map(esc).join(', ')}</p>`).join('');
    return `
      <details class="card hist">
        <summary><span class="badge ${esc(w.type)}">${esc(w.type)}</span><div><b>${esc(SESSIONS[w.type]?.name || w.type)}${w.light ? ' · kevyt' : ''}</b><span>${dstr(w.start)} · ${st.min} min · ${st.sets} sarjaa</span></div></summary>
        <div class="hist-body">${lines || '<p class="muted">Ei sarjoja.</p>'}<button class="link danger" data-act="delw" data-id="${esc(w.id)}">Poista tämä treeni</button></div>
      </details>`;
  }).join('');
  return `<header class="top"><h1>Historia</h1><div class="week">${state.workouts.length} treeniä</div></header>${list}`;
}

function vProgress() {
  const rows = Object.keys(EX).map((id) => {
    const ex = EX[id];
    const perfs = performances(id).slice().reverse();
    if (!perfs.length) return '';
    const series = perfs.map((p) => {
      if (!ex.bw && !ex.unit && p.sets.some((s) => s.w)) return Math.max(...p.sets.map((s) => (s.w || 0) * (1 + (s.r || 0) / 30)));
      return Math.max(...p.sets.map((s) => s.r || 0));
    });
    const last = perfs[perfs.length - 1];
    const best = Math.max(...series);
    const label = !ex.bw && !ex.unit && last.sets.some((s) => s.w) ? `Arvioitu 1RM paras ${fmt(Math.round(best))} kg` : `Paras ${fmt(best)} ${ex.unit || 'toistoa'}`;
    return `
      <section class="card prog">
        <h3>${ex.name}</h3>${spark(series.slice(-12))}
        <div class="meta">${dstr(last.w.start)}: ${last.sets.map(setText).join(', ')}</div>
        <div class="meta">${label} · ${perfs.length} kertaa</div>
      </section>`;
  }).join('');
  return `<header class="top"><h1>Kehitys</h1></header>${rows || '<p class="empty">Kehityskäyrät ilmestyvät tänne ensimmäisten treenien jälkeen.</p>'}`;
}
function spark(vals) {
  if (vals.length < 2) return '<svg class="spark" viewBox="0 0 110 40"></svg>';
  const lo = Math.min(...vals), hi = Math.max(...vals), span = hi - lo || 1;
  const pts = vals.map((v, k) => [4 + (k * 102) / (vals.length - 1), 36 - ((v - lo) / span) * 32]);
  const [lx, ly] = pts[pts.length - 1];
  return `<svg class="spark" viewBox="0 0 110 40" aria-hidden="true"><polyline points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3"/></svg>`;
}

function vProgram() {
  const sess = ['A', 'B', 'C'].map((t) => {
    const rows = SESSIONS[t].items.map((d, idx) => {
      if (d.flow) return `<tr><td>${FLOWS[d.flow].name}</td><td>${FLOWS[d.flow].time}</td></tr>`;
      const c = state.choices[`${t}-${idx}`];
      const ex = EX[d.options.includes(c) ? c : d.options[0]];
      return `<tr><td>${esc(d.slot)}</td><td>${ex.name}<br><span class="muted">${ex.sets} × ${repsText(ex)}</span></td></tr>`;
    }).join('');
    return `<div class="sess"><span class="badge ${t}">${t}</span><b>${SESSIONS[t].name}</b> <span class="muted small">${SESSIONS[t].time}</span></div><table>${rows}</table>`;
  }).join('');
  const s = state.settings;
  return `
    <header class="top"><h1>Ohjelma</h1></header>
    <section class="card prose">
      <h3 style="margin-top:0">Viikkorytmi</h3>
      <p>Kolme kertaa viikossa vuorotellen <b>A → C → B</b>, esimerkiksi ma A, ke C, pe B. Voimatreenien väliin vähintään yksi päivä.</p>
      <h3>Treenit</h3>
      ${sess}
      <h3>Miten painot nousevat</h3>
      <ul>
        <li><b>Tuplaprogressio:</b> jokaisella liikkeellä on toistohaarukka (esim. 6–8). Kun kaikki sarjat yltävät ylärajaan, paino nousee seuraavalla kerralla ja toistot palaavat alarajaan.</li>
        <li><b>Varastotoistot:</b> lepotauon aikana merkitse, montako toistoa olisi vielä jäänyt. Jos jäi 1 tai 0, paino ei nouse vaikka toistot täyttyivät.</li>
        <li><b>Kaksi kertaa vajaaksi</b> samalla painolla → sovellus ehdottaa 10 % kevennystä.</li>
      </ul>
      <h3>Kuormanhallinta</h3>
      <ul>
        <li><b>Totuttelu:</b> ensimmäiset ${INTRO_SESSIONS} voimatreeniä kahdella työsarjalla.</li>
        <li><b>Tavoite RPE 6–7:</b> 3–4 toistoa jää varastoon. Voima kehittyy ilman, että hermosto kuormittuu.</li>
        <li><b>Kevyt päivä:</b> valitse alussa “Väsynyt”, niin sarjoja on yksi vähemmän ja painot ovat 10 % kevyemmät.</li>
        <li><b>Kevennysviikko:</b> noin 6 viikon välein tai kun olo on tukkoinen, valitse koko viikon ajan “Väsynyt”.</li>
        <li><b>Vaihe 2:</b> ${STAGE2_AFTER} voimatreenin jälkeen B-treenin kyykkypaikalle voi vaihtaa askelkyykyt.</li>
      </ul>
    </section>
    <section class="card">
      <h3>Asetukset</h3>
      <button class="toggle ${s.sound ? 'on' : ''}" data-act="set" data-k="sound"><span>Äänimerkki, kun lepo loppuu</span><i></i></button>
      <button class="toggle ${s.vibrate ? 'on' : ''}" data-act="set" data-k="vibrate"><span>Värinä (Android)</span><i></i></button>
      <p class="muted small">iPhonessa äänimerkki kuuluu vain, kun äänetön-kytkin ei ole päällä. Näyttö pysyy päällä treenin ajan.</p>
    </section>
    <section class="card">
      <h3>Varmuuskopio</h3>
      <p class="muted small">Tiedot ovat vain tässä puhelimessa. Ota välillä varmuuskopio esim. iCloud Driveen.</p>
      <button class="btn" data-act="export">Vie tiedot (JSON)</button>
      <button class="btn" data-act="import">Tuo varmuuskopiosta</button>
    </section>
    <p class="hint">Salitreeni v1 · ${state.workouts.length} treeniä tallessa</p>
  `;
}

/* =========================================================================
   RENDERÖINTI
   ========================================================================= */
function render() {
  let html;
  if (tab === 'train') {
    if (view?.name === 'ready') html = vReady(view.type);
    else if (view?.name === 'summary') html = vSummary(view.id);
    else if (state.active) html = vWorkout();
    else html = vHome();
  } else if (tab === 'history') html = vHistory();
  else if (tab === 'progress') html = vProgress();
  else html = vProgram();
  $('#app').innerHTML = html;
  document.querySelectorAll('#nav [data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
  renderTimer();
  updateWakeLock();
}

/* =========================================================================
   LEPOAJASTIN
   ========================================================================= */
function startTimer(sec, label, ref) {
  timer = { kind: 'rest', end: Date.now() + sec * 1000, total: sec, label, ref, wid: state.active?.id, fired: false };
  saveTimer();
  renderTimer();
}
function clearTimer() { timer = null; saveTimer(); renderTimer(); }

function renderTimer() {
  const el = $('#timer');
  if (!timer) { el.className = 'timer hidden'; el.innerHTML = ''; document.body.classList.remove('has-timer'); return; }
  document.body.classList.add('has-timer');
  el.classList.remove('hidden');
  const set = timerSet();
  const hold = timer.kind === 'hold';
  const chips = set && !hold ? `<div class="t-rir"><span>Toistoja jäi varastoon?</span>${RIR.map(([v, l]) => `<button class="chip ${set.rpe === v ? 'on' : ''}" data-act="rir" data-v="${v}">${l}</button>`).join('')}</div>` : '';
  el.classList.toggle('hold', hold);
  el.innerHTML = `<div class="in">
    <div class="t-row">
      <div class="t-label"><b id="t-title">${hold ? timer.phases[timer.pi].l : 'Lepo'}</b><small>${esc(timer.label)}</small></div>
      <div id="t-time" class="t-time">0:00</div>
      <div class="t-btns"><button data-act="t-minus" aria-label="15 s vähemmän">−15</button><button data-act="t-plus" aria-label="15 s lisää">+15</button><button data-act="t-skip" aria-label="Sulje ajastin">✕</button></div>
    </div>
    <div class="t-bar"><i id="t-fill"></i></div>
    ${chips}
  </div>`;
  tick();
}
function timerSet() {
  if (!timer?.ref || !state.active || state.active.id !== timer.wid) return null;
  return state.active.items[timer.ref.i]?.sets?.[timer.ref.j] || null;
}

function tick() {
  const el = $('#elapsed');
  if (el && state.active) el.textContent = mmss((Date.now() - state.active.start) / 1000);
  if (!timer) return;
  const left = (timer.end - Date.now()) / 1000;
  const tEl = $('#t-time'), fill = $('#t-fill'), box = $('#timer');
  if (!tEl) return;
  tEl.textContent = left > 0 ? mmss(Math.ceil(left)) : '+' + mmss(-left);
  fill.style.width = Math.min(100, Math.max(0, (1 - left / timer.total) * 100)) + '%';
  if (left <= 0 && timer.kind === 'hold') { advanceHold(); return; }
  if (left <= 0) {
    box.classList.add('over');
    $('#t-title').textContent = 'Lepo ohi!';
    if (!timer.fired) { timer.fired = true; saveTimer(); if (-left < 5) alarm(); }
    if (-left > 600) clearTimer();
  } else {
    box.classList.remove('over');
    $('#t-title').textContent = timer.kind === 'hold' ? timer.phases[timer.pi].l : 'Lepo';
  }
}

function advanceHold() {
  while (timer && timer.kind === 'hold' && Date.now() >= timer.end) {
    if (timer.pi < timer.phases.length - 1) {
      timer.pi++;
      const ph = timer.phases[timer.pi];
      timer.end += ph.s * 1000;
      timer.total = ph.s;
      if (Date.now() - timer.end < -1000) tone(1);
    } else {
      const late = Date.now() - timer.end;
      const ref = timer.ref;
      if (!state.active || state.active.id !== timer.wid) { clearTimer(); return; }
      if (late < 5000) alarm();
      completeSet(ref.i, ref.j);
      render();
      return;
    }
  }
  saveTimer();
  renderTimer();
}
setInterval(tick, 250);

let actx = null;
function ensureAudio() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
  } catch { /* ei ääntä */ }
}
function alarm() {
  if (state.settings.vibrate && navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
  tone(3);
}
function tone(n) {
  if (!state.settings.sound || !actx) return;
  const t0 = actx.currentTime;
  [0, 0.28, 0.56].slice(0, n).forEach((dt, k) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine';
    o.frequency.value = n > 1 && k === n - 1 ? 1320 : 880;
    g.gain.setValueAtTime(0.0001, t0 + dt);
    g.gain.exponentialRampToValueAtTime(0.5, t0 + dt + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.2);
    o.connect(g).connect(actx.destination);
    o.start(t0 + dt);
    o.stop(t0 + dt + 0.22);
  });
}

let wakeLock = null;
async function updateWakeLock() {
  const want = !!state.active && document.visibilityState === 'visible';
  try {
    if (want && !wakeLock && 'wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!want && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch { /* ei tuettu */ }
}
document.addEventListener('visibilitychange', () => { updateWakeLock(); tick(); });

/* =========================================================================
   TAPAHTUMAT
   ========================================================================= */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act],[data-tab]');
  if (!t) return;
  if (t.dataset.tab) {
    tab = t.dataset.tab;
    if (view?.name === 'summary') view = null;
    swapOpen = null;
    render();
    window.scrollTo(0, 0);
    return;
  }
  const d = t.dataset;
  const i = +d.i, j = +d.j;
  const a = state.active;
  switch (d.act) {
    case 'pick':
      view = { name: 'ready', type: d.type };
      render(); window.scrollTo(0, 0);
      break;
    case 'start':
      ensureAudio();
      startWorkout(d.type, d.r);
      view = null;
      render(); window.scrollTo(0, 0);
      break;
    case 'home':
      view = null;
      render(); window.scrollTo(0, 0);
      break;
    case 'done': {
      const it = a.items[i], s = it.sets[j];
      if (s.done) { s.done = false; s.rpe = null; save(); render(); break; }
      if (num(s.r) == null) { const inp = document.querySelector(`input[data-f="r"][data-i="${i}"][data-j="${j}"]`); inp?.focus(); break; }
      ensureAudio();
      completeSet(i, j);
      render();
      break;
    }
    case 'hold': {
      const it = a.items[i], s = it.sets[j], ex = EX[it.ex];
      const sec = num(s.r) || ex.reps[0];
      s.r = String(sec);
      ensureAudio();
      const phases = [{ l: 'Valmistaudu', s: 5 }];
      if (ex.perSide) phases.push({ l: 'Pito – 1. puoli', s: sec }, { l: 'Vaihda puolta', s: 5 }, { l: 'Pito – 2. puoli', s: sec });
      else phases.push({ l: 'Pito', s: sec });
      timer = { kind: 'hold', phases, pi: 0, end: Date.now() + phases[0].s * 1000, total: phases[0].s, label: `${ex.name} · sarja ${j + 1}`, ref: { i, j }, wid: a.id, fired: false };
      saveTimer(); save(); renderTimer();
      break;
    }
    case 'rir': {
      const s = timerSet();
      if (s) { const v = +d.v; s.rpe = s.rpe === v ? null : v; save(); render(); }
      break;
    }
    case 'addset': {
      const it = a.items[i];
      const lastSet = it.sets[it.sets.length - 1];
      it.sets.push({ w: lastSet ? lastSet.w : '', r: lastSet ? lastSet.r : String(EX[it.ex].reps[0]), rpe: null, done: false });
      save(); render();
      break;
    }
    case 'delset': {
      const it = a.items[i];
      if (it.sets.length > 1 && !it.sets[it.sets.length - 1].done) it.sets.pop();
      save(); render();
      break;
    }
    case 'swap':
      swapOpen = swapOpen === i ? null : i;
      render();
      break;
    case 'choose': {
      const it = a.items[i];
      if (d.ex !== it.ex) {
        if (it.sets.some((s) => s.done) && !confirm('Tälle liikkeelle on jo merkitty sarjoja. Vaihdetaanko silti?')) break;
        state.choices[`${a.type}-${it.slot}`] = d.ex;
        a.items[i] = makeItem(d.ex, it.slot, { light: a.light, intro: a.intro });
        save();
      }
      swapOpen = null;
      render();
      break;
    }
    case 'step': {
      const it = a.items[i], k = +d.k;
      it.checked = it.checked.includes(k) ? it.checked.filter((x) => x !== k) : [...it.checked, k];
      save(); render();
      break;
    }
    case 'finish': finishWorkout(); break;
    case 'discard':
      if (confirm('Hylätäänkö treeni? Merkintöjä ei tallenneta.')) { state.active = null; save(); clearTimer(); render(); window.scrollTo(0, 0); }
      break;
    case 't-minus': if (timer) { timer.end -= 15000; timer.fired = timer.end <= Date.now(); saveTimer(); tick(); } break;
    case 't-plus': if (timer) { timer.end = Math.max(timer.end, Date.now()) + 15000; timer.total += 15; timer.fired = false; saveTimer(); tick(); } break;
    case 't-skip': clearTimer(); break;
    case 'delw':
      if (confirm('Poistetaanko treeni historiasta pysyvästi?')) { state.workouts = state.workouts.filter((w) => w.id !== d.id); save(); render(); }
      break;
    case 'set':
      state.settings[d.k] = !state.settings[d.k];
      save(); render();
      if (d.k === 'sound' && state.settings.sound) { ensureAudio(); alarm(); }
      break;
    case 'export': exportData(); break;
    case 'import': $('#importFile').click(); break;
  }
});

function completeSet(i, j) {
  const it = state.active.items[i], s = it.sets[j], ex = EX[it.ex];
  s.done = true;
  for (let k = j + 1; k < it.sets.length; k++) if (!it.sets[k].done) { it.sets[k].w = s.w; if (ex.unit === 's') it.sets[k].r = s.r; }
  save();
  const next = it.sets.findIndex((x) => !x.done);
  startTimer(ex.rest, next >= 0 ? `${ex.name} · sarja ${next + 1}` : `Seuraavaksi: ${nextExName(i)}`, { i, j });
}

function nextExName(i) {
  const items = state.active.items;
  for (let k = i + 1; k < items.length; k++) if (items[k].ex) return exName(items[k].ex);
  return 'loppurutiinit';
}

document.addEventListener('input', (e) => {
  const el = e.target;
  if (!el.dataset.f || !state.active) return;
  const s = state.active.items[+el.dataset.i]?.sets?.[+el.dataset.j];
  if (s) { s[el.dataset.f] = el.value; save(); }
});
document.addEventListener('focusin', (e) => { if (e.target.matches('.fld input')) e.target.select(); });

/* =========================================================================
   VARMUUSKOPIO
   ========================================================================= */
async function exportData() {
  const data = JSON.stringify({ app: 'salitreeni', version: 1, exported: new Date().toISOString(), workouts: state.workouts, choices: state.choices, settings: state.settings }, null, 2);
  const name = `salitreeni-${new Date().toISOString().slice(0, 10)}.json`;
  const file = new File([data], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Salitreeni-varmuuskopio' }); return; } catch (err) { if (err.name === 'AbortError') return; }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}

$('#importFile').addEventListener('change', async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (d.app !== 'salitreeni' || !Array.isArray(d.workouts)) throw new Error('format');
    if (!confirm(`Korvataanko nykyiset tiedot (${state.workouts.length} treeniä) varmuuskopiolla (${d.workouts.length} treeniä)?`)) return;
    state = { workouts: d.workouts, active: null, choices: d.choices || {}, settings: Object.assign({}, DEFAULT.settings, d.settings) };
    save(); clearTimer(); render();
    alert('Tiedot palautettu.');
  } catch {
    alert('Tiedostoa ei voitu lukea. Valitse Salitreenistä viety .json-tiedosto.');
  }
});

function requestPersist() {
  try { navigator.storage?.persist?.(); } catch { /* ei tuettu */ }
}

/* =========================================================================
   KÄYNNISTYS
   ========================================================================= */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
render();
