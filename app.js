'use strict';

/* =========================================================================
   OHJELMA
   reps = [min, max] → tuplaprogressio: kun kaikki sarjat yltävät maksimiin
   eikä yksikään sarja ollut ihan maksimaalinen, paino nousee inc-verran.
   ========================================================================= */
const EX = {
  /* -----------------------------------------------------------------------
     2-2-2-ohjelma (Alain Gonzalez: The 2-2-2 Method). Kaikissa 2 sarjaa ja
     2 toistoa varastoon. Moninivelliikkeet 6–10 toistoa ja lepo 3–5 min,
     apuliikkeet 8–12 tai 10–12 toistoa ja lepo noin 2 min.
     ----------------------------------------------------------------------- */
  // --- Alavartalo: työntö
  legpress:    { name: 'Jalkaprässi', q: 'leg press technique', sets: 2, reps: [6, 8], start: null, inc: 5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Alaselkä kiinni selkänojassa koko ajan. Laske hallitusti niin syvälle kuin lantio pysyy paikallaan, työnnä koko jalkapohjalla.' },
  smithsquat:  { name: 'Smith-kyykky', q: 'smith machine squat technique', sets: 2, reps: [6, 8], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Jalat hieman tangon etupuolella. Tanko liikkuu kiskoa pitkin, joten keskity työntämään jaloilla täydellä liikeradalla.' },
  hacksquat:   { name: 'Hack-kyykky', q: 'hack squat machine technique', sets: 2, reps: [6, 8], start: null, inc: 5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Selkä tiiviisti tukea vasten, polvet varpaiden suuntaan. Hallittu lasku syvälle, voimakas työntö ylös.' },
  bulgarian:   { name: 'Bulgarialainen kyykky', q: 'bulgarian split squat technique', sets: 2, reps: [6, 10], start: null, inc: 2, rest: 180, restText: '3–5 min', rpe: '2 RIR', perSide: true, db: true,
                 cue: 'Takajalka penkillä, etujalan kantapää maassa. Laske hallitusti kunnes takapolvi on lähellä lattiaa. Paino on yhden käsipainon paino.' },
  dblunge:     { name: 'Askelkyykky käsipainoilla', q: 'dumbbell lunge technique', sets: 2, reps: [6, 10], start: null, inc: 2, rest: 180, restText: '3–5 min', rpe: '2 RIR', perSide: true, db: true,
                 cue: 'Pitkä askel, ylävartalo pystyssä. Takapolvi lähelle lattiaa, työnnä etujalan kantapäällä takaisin.' },
  legext:      { name: 'Etureisilaite', q: 'leg extension machine technique', sets: 2, reps: [6, 10], start: null, inc: 5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Pito yläasennossa 1 s, lasku 2–3 s. Lantio pysyy kiinni penkissä.' },
  // --- Alavartalo: veto
  rdl:         { name: 'Romanialainen maastaveto', q: 'barbell romanian deadlift technique', sets: 2, reps: [6, 10], start: 80, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Polvet kevyesti koukussa, lantio taakse kunnes takareisi venyy. Tanko liukuu reisiä pitkin, selkä neutraali.' },
  dbrdl:       { name: 'Romanialainen maastaveto käsipainoilla', q: 'dumbbell romanian deadlift technique', sets: 2, reps: [6, 10], start: null, inc: 2, rest: 180, restText: '3–5 min', rpe: '2 RIR', db: true,
                 cue: 'Käsipainot reisien edessä, lantio taakse kunnes takareisi venyy. Paino on yhden käsipainon paino.' },
  trapbar:     { name: 'Trap bar -maastaveto', q: 'trap bar deadlift technique', sets: 2, reps: [6, 10], start: 90, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Lantio taakse, rintakehä ylös. Työnnä lattiaa pois jaloilla, lukitse pakaroilla.' },
  hipthrustbb: { name: 'Lantionnosto tangolla', q: 'barbell hip thrust technique', sets: 2, reps: [6, 10], start: null, inc: 5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Lapaluut penkin reunalla, leuka kohti rintaa. Sääret pystyssä yläasennossa, purista pakarat 1 s.' },
  // Sama tunniste kuin aiemmassa ohjelmassa -> historia ja painot jatkuvat
  hipthrust:   { name: 'Lantionnosto laitteessa', q: 'hip thrust machine technique', sets: 2, reps: [6, 10], start: 45, startReps: 9, inc: 5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Leuka kohti rintaa, kylkiluut alas. Purista pakarat yläasennossa 1 s, älä notkista alaselkää.' },
  sumodl:      { name: 'Sumomaastaveto', q: 'sumo deadlift technique', sets: 2, reps: [6, 10], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Leveä haara, varpaat ulos, ote hartioiden levyisesti jalkojen välistä. Polvet ulos, rinta ylös.' },
  // --- Ylävartalo: työntö
  chestpress:  { name: 'Rintaprässi laitteessa', q: 'converging chest press machine', sets: 2, reps: [6, 10], start: null, inc: 5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Lapaluut taakse ja alas, kahvat rintakehän korkeudella. Hallittu paluu venytykseen.' },
  dbbench:     { name: 'Käsipainopenkki', q: 'dumbbell bench press technique', sets: 2, reps: [6, 10], start: 25, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', db: true,
                 cue: 'Kyynärpäät noin 45° vartalosta, hallittu lasku venytykseen. Paino on yhden käsipainon paino.' },
  bench:       { name: 'Penkkipunnerrus', q: 'bench press technique', sets: 2, reps: [6, 10], start: 70, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Lapaluut alas ja yhteen, jalat tukevasti maassa. Tanko rinnalle hallitusti, ei pomppua.' },
  inclinedb:   { name: 'Vinopenkki käsipainoilla', q: 'incline dumbbell press technique', sets: 2, reps: [6, 10], start: 25, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', db: true,
                 cue: 'Penkki noin 30°. Lapaluut alas ja taakse, hallittu lasku. Paino on yhden käsipainon paino.' },
  inclinebb:   { name: 'Vinopenkki tangolla', q: 'incline barbell press technique', sets: 2, reps: [6, 10], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Penkki noin 30°, tanko ylärinnalle. Lapaluut tiukasti penkkiä vasten.' },
  inclinesmith:{ name: 'Vinopenkki Smith-laitteessa', q: 'incline smith machine press technique', sets: 2, reps: [6, 10], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', warmup: true,
                 cue: 'Penkki noin 30° niin, että tanko laskeutuu ylärinnalle. Hallittu lasku, voimakas työntö.' },
  // --- Ylävartalo: veto
  latpull:     { name: 'Ylätalja', q: 'lat pulldown technique', sets: 2, reps: [6, 10], start: null, inc: 5, rest: 180, restText: '3–5 min', rpe: '2 RIR',
                 cue: 'Rintakehä ylös, vedä kyynärpäät kylkiin. Hallittu paluu täyteen venytykseen, ei heilumista.' },
  pullup:      { name: 'Leuanveto myötäotteella', q: 'pull up technique', sets: 2, reps: [6, 10], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', bw: true,
                 cue: 'Täysi suoristus alhaalla, leuka tangon yli. Kg = lisäpaino; tarvittaessa avustettu laite tai kuminauha.' },
  chinup:      { name: 'Leuanveto vastaotteella', q: 'chin up technique', sets: 2, reps: [6, 10], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR', bw: true,
                 cue: 'Kämmenet itseesi päin, täysi suoristus alhaalla. Kg = lisäpaino.' },
  chestrow:    { name: 'Rintatuettu soutu', q: 'chest supported row technique', sets: 2, reps: [6, 10], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR',
                 cue: 'Rinta kiinni tuessa koko ajan, vedä kyynärpäät taakse ja lapaluut yhteen. Ei kuormita alaselkää.' },
  cablerow:    { name: 'Istuva kaapelisoutu', q: 'seated cable row technique', sets: 2, reps: [6, 10], start: null, inc: 5, rest: 180, restText: '3–5 min', rpe: '2 RIR',
                 cue: 'Selkä pysyy pystyssä, vedä kahva vatsaan ja lapaluut yhteen. Ei heilautusta lantiosta.' },
  tbarrow:     { name: 'T-tankosoutu', q: 't bar row technique', sets: 2, reps: [6, 10], start: null, inc: 2.5, rest: 180, restText: '3–5 min', rpe: '2 RIR',
                 cue: 'Lantio taakse, selkä neutraali. Vedä paino rintakehää kohti, kyynärpäät lähellä kylkiä.' },
  // --- Apuliikkeet: olkapäät
  latraise_c:  { name: 'Vipunosto sivulle taljassa', q: 'cable lateral raise technique', sets: 2, reps: [10, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR', perSide: true,
                 cue: 'Talja matalalla, nosta käsi sivulle hartian korkeudelle. Kyynärpää johtaa, hallittu lasku.' },
  latraise_db: { name: 'Vipunosto sivulle käsipainoilla', q: 'dumbbell lateral raise technique', sets: 2, reps: [10, 12], start: null, inc: 1, rest: 120, restText: '2 min', rpe: '2 RIR', db: true,
                 cue: 'Pieni etukallistus, nosta käsipainot sivulle hartian korkeudelle. Ei heilautusta.' },
  uprightrow:  { name: 'Pystysoutu', q: 'upright row technique', sets: 2, reps: [10, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Leveähkö ote, vedä kyynärpäät sivuille ylös hartioiden korkeudelle.' },
  revpec:      { name: 'Käänteinen peck deck', q: 'reverse pec deck technique', sets: 2, reps: [10, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Rinta kiinni tukeen, kädet lähes suorina. Vie kädet taakse takaolkapäillä, ei lapojen puristuksella.' },
  reardelt:    { name: 'Takaolkapään vipunosto käsipainoilla', q: 'dumbbell rear delt raise technique', sets: 2, reps: [10, 12], start: null, inc: 1, rest: 120, restText: '2 min', rpe: '2 RIR', db: true,
                 cue: 'Etukumarassa tai vinopenkillä rinta tukea vasten, nosta kädet sivuille.' },
  facepull:    { name: 'Kasvoveto (face pull)', q: 'face pull technique', sets: 2, reps: [10, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Köysi kasvoja kohti, kyynärpäät korkealla ja ulospäin.' },
  hishrug:     { name: 'Kohautukset jyrkällä vinopenkillä', q: 'high incline dumbbell shrug', sets: 2, reps: [8, 12], start: null, inc: 2, rest: 120, restText: '2 min', rpe: '2 RIR', db: true,
                 cue: 'Rinta vasten jyrkkää vinopenkkiä, kädet roikkuvat. Nosta hartiat ylös ja hieman taakse, pito 1 s.' },
  wideupright: { name: 'Pystysoutu leveällä otteella', q: 'wide grip upright row', sets: 2, reps: [8, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Leveä ote, vedä kyynärpäät sivuille ylös. Hartiat nousevat liikkeen lopussa.' },
  bbshrug:     { name: 'Kohautukset tangolla', q: 'barbell shrug technique', sets: 2, reps: [8, 12], start: null, inc: 5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Nosta hartiat suoraan ylös korviin, pito 1 s, hallittu lasku.' },
  // --- Apuliikkeet: kädet
  inclinecurl: { name: 'Hauiskääntö vinopenkillä', q: 'incline dumbbell curl technique', sets: 2, reps: [8, 12], start: null, inc: 1, rest: 120, restText: '2 min', rpe: '2 RIR', db: true,
                 cue: 'Penkki noin 45°, kädet roikkuvat suorina venytyksessä. Kyynärpäät pysyvät paikallaan.' },
  bbcurl:      { name: 'Hauiskääntö tangolla seisten', q: 'standing barbell curl technique', sets: 2, reps: [8, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Kyynärpäät kylkiä vasten, ei heilautusta ylävartalolla.' },
  cablecurl:   { name: 'Hauiskääntö taljassa istuen', q: 'seated cable curl', sets: 2, reps: [8, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Tasainen vastus koko liikeradalla, hallittu paluu.' },
  skull:       { name: 'Ranskalainen punnerrus tangolla', q: 'barbell skull crusher technique', sets: 2, reps: [8, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Kyynärpäät osoittavat kattoon, laske tanko otsan taakse. Olkavarret pysyvät paikallaan.' },
  dbtriext:    { name: 'Ojentajan ojennus makuulla käsipainoilla', q: 'lying dumbbell triceps extension', sets: 2, reps: [8, 12], start: null, inc: 1, rest: 120, restText: '2 min', rpe: '2 RIR', db: true,
                 cue: 'Käsipainot pään sivuille, olkavarret paikallaan. Paino on yhden käsipainon paino.' },
  ohtriext:    { name: 'Ojentajan ojennus pään yli', q: 'overhead triceps extension cable', sets: 2, reps: [8, 12], start: null, inc: 2.5, rest: 120, restText: '2 min', rpe: '2 RIR',
                 cue: 'Kyynärpäät pään vieressä, laske syvään venytykseen ja ojenna suoraksi.' },

  /* -----------------------------------------------------------------------
     Aiemman ohjelman liikkeet: eivät ole ohjelmassa, mutta historia näkyy.
     ----------------------------------------------------------------------- */
  deadlift:    { name: 'Maastaveto', q: 'conventional deadlift technique', sets: 3, reps: [5, 6], start: 90, inc: 5, rest: 180, rpe: '6–7', warmup: true,
                 cue: 'Tanko säären lähellä, lavat tangon päällä. Kiristä selkä ennen vetoa ja työnnä lattiaa pois. Jätä 3–4 toistoa varastoon.' },
  squat:       { name: 'Takakyykky', q: 'back squat technique', sets: 3, reps: [6, 8], start: 70, inc: 5, rest: 150, rpe: '6–7', warmup: true,
                 cue: 'Tukeva keskivartalo, polvet varpaiden suuntaan. Syvyys sen mukaan, missä selkä pysyy neutraalina.' },
  goblet:      { name: 'Goblet-kyykky', q: 'goblet squat technique', sets: 3, reps: [8, 10], start: 24, inc: 2, rest: 90, rpe: '7',
                 cue: 'Kahvakuula tai käsipaino rinnan edessä, kyynärpäät polvien sisäpuolelle ala-asennossa.' },
  lungewalk:   { name: 'Askelkyykkykävely', q: 'walking lunges technique', sets: 2, reps: [8, 10], start: null, inc: 2, rest: 90, rpe: '7', perSide: true, stage: 2,
                 cue: 'Rauhallinen tahti, takapolvi lähelle lattiaa. Aloita kehonpainolla, sitten käsipainot.' },
  bbrow:       { name: 'Kulmasoutu tangolla', q: 'barbell bent over row technique', sets: 3, reps: [8, 10], start: null, inc: 2.5, rest: 120, rpe: '7',
                 cue: 'Lantio taakse, selkä neutraali noin 45° kulmassa. Vedä tanko alavatsaan, kyynärpäät taakse. Ylävartalo ei nouse vedon aikana.' },
  dbrow:       { name: 'Yhden käden käsipainosoutu', q: 'one arm dumbbell row technique', sets: 3, reps: [8, 10], start: null, inc: 2.5, rest: 90, rpe: '7', perSide: true,
                 cue: 'Toinen käsi ja polvi penkillä, selkä suorana. Vedä käsipaino lonkkaa kohti.' },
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
  // Treenin jälkeinen kävely juoksumatolla: 6 × 5 min, ajastin vaihtaa jakson
  cardio: { name: 'Kävely juoksumatolla', time: '30 min', run: true, steps: [
    { t: 'Lämmittely', inc: 3, kmh: 4.2, s: 300, d: 'Rauhallinen alku, syke nousee vähitellen.' },
    { t: 'Nosto', inc: 6, kmh: 5.0, s: 300, d: 'Kulma nousee, vauhti pysyy tasaisena.' },
    { t: 'Ensimmäinen veto', inc: 10, kmh: 4.8, s: 300, d: 'Haastavaa, mutta ryhti säilyy.' },
    { t: 'Aktiivinen palautus', inc: 5, kmh: 5.1, s: 300, d: 'Rauhoita hengitys.' },
    { t: 'Viimeinen veto', inc: 12, kmh: 4.5, s: 300, d: 'Kovin jakso: pysy pystyssä, älä nojaa käsijohteisiin.' },
    { t: 'Loppujäähdyttely', inc: 2, kmh: 4.0, s: 300, d: 'Hidasta ja anna sykkeen laskea.' },
  ] },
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
  P1: { code: '1', name: 'Päivä 1', time: '~60 min', items: [
    { flow: 'warmup_ab' },
    { slot: 'Alavartalo · työntö', options: ['legpress', 'smithsquat', 'hacksquat'] },
    { slot: 'Ylävartalo · työntö', options: ['chestpress', 'dbbench', 'bench'] },
    { slot: 'Ylävartalo · veto', options: ['latpull', 'pullup', 'chinup'] },
    { slot: 'Alavartalo · veto', options: ['rdl', 'dbrdl', 'trapbar'] },
    { slot: 'Apuliike · keskiolkapää', options: ['latraise_c', 'latraise_db', 'uprightrow'] },
    { slot: 'Apuliike · hauis', options: ['inclinecurl', 'bbcurl', 'cablecurl'] },
    { slot: 'Apuliike · takaolkapää', options: ['revpec', 'reardelt', 'facepull'] },
    { flow: 'cardio' },
  ] },
  P2: { code: '2', name: 'Päivä 2', time: '~60 min', items: [
    { flow: 'warmup_ab' },
    { slot: 'Ylävartalo · veto', options: ['chestrow', 'cablerow', 'tbarrow'] },
    { slot: 'Ylävartalo · työntö', options: ['inclinedb', 'inclinebb', 'inclinesmith'] },
    { slot: 'Alavartalo · veto', options: ['hipthrustbb', 'hipthrust', 'rdl', 'sumodl'] },
    { slot: 'Alavartalo · työntö', options: ['bulgarian', 'dblunge', 'legext'] },
    { slot: 'Apuliike · keskiolkapää', options: ['latraise_c', 'latraise_db', 'uprightrow'] },
    { slot: 'Apuliike · ojentaja', options: ['skull', 'dbtriext', 'ohtriext'] },
    { slot: 'Apuliike · epäkäs', options: ['hishrug', 'wideupright', 'bbshrug'] },
    { flow: 'cardio' },
  ] },
  // Pelkkä kävely: valitaan etusivulta, ei kuulu voimapäivien vuorotteluun
  W: { code: 'K', name: 'Kävely', time: '30 min', items: [{ flow: 'cardio' }] },
};
const isStrength = (w) => w.type !== 'W';
// Aiemman ohjelman treenit (historiaa varten)
const LEGACY = { A: 'Voima A (vanha ohjelma)', B: 'Voima B (vanha ohjelma)', C: 'Keskivartalo (vanha ohjelma)' };
const VERSION = 'v12';
const ROTATION = ['P1', 'P2'];
const PER_WEEK = 2;
const RECOVERY_H = 48;
const RIR = [[6, '4+'], [7, '3'], [8, '2'], [9, '1'], [10, '0']];

/* =========================================================================
   APUFUNKTIOT JA TILA
   ========================================================================= */
const KEY = 'salitreeni.v1';
const TKEY = 'salitreeni.timer';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v) => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };
const ivText = (st) => `${st.inc} % · ${st.kmh.toFixed(1).replace('.', ',')} km/h`;
const fmt = (n) => (n == null ? '' : String(Math.round(n * 100) / 100).replace('.', ','));
const roundTo = (x, step) => Math.round(x / step) * step;
const stepOf = (ex) => (ex.inc && ex.inc < 2.5 ? ex.inc : 2.5);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const mmss = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const dstr = (t) => new Date(t).toLocaleDateString('fi-FI', { weekday: 'short', day: 'numeric', month: 'numeric' });
const exName = (id) => EX[id]?.name || id;
const sessName = (t) => SESSIONS[t]?.name || LEGACY[t] || t;
const badge = (t) => `<span class="badge ${esc(t)}">${esc(SESSIONS[t]?.code || t)}</span>`;
const unitShort = (ex) => ex.unit || '×';
const repsText = (ex, r) => `${r ?? `${ex.reps[0]}–${ex.reps[1]}`}${ex.unit ? ' ' + ex.unit : ''}${ex.perSide ? ' / puoli' : ''}`;
const setText = (s) => (num(s.w) ? `${fmt(num(s.w))}×` : '') + (s.r ?? '?');

function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* täynnä tai estetty */ } }

const DEFAULT = { workouts: [], active: null, choices: {}, notes: {}, backup: { at: 0, snooze: 0 }, settings: { sound: true, loud: false, vibrate: true, walk: true } };
let state = Object.assign({}, DEFAULT, load(KEY, {}));
state.settings = Object.assign({}, DEFAULT.settings, state.settings);
// Ohjelmaan lisätyt osiot (esim. kävely) myös jo aloitettuun treeniin
if (state.active && SESSIONS[state.active.type]) {
  for (const d of SESSIONS[state.active.type].items) {
    if (d.flow && !state.active.items.some((it) => it.flow === d.flow)) state.active.items.push({ flow: d.flow, checked: [] });
  }
}
if (state.active && !SESSIONS[state.active.type]) {
  const a = state.active;
  state.workouts.push({ id: a.id, type: a.type, start: a.start, end: Date.now(), light: a.light, readiness: a.readiness,
    items: a.items.map((it) => it.flow ? { flow: it.flow, checked: it.checked } : { slot: it.slot, ex: it.ex, sets: it.sets.filter((x) => x.done).map((x) => ({ w: num(x.w), r: num(x.r), rpe: x.rpe ?? null, done: true })) }) });
  state.active = null;
  store(KEY, state);
}
let timer = load(TKEY, null);
let tab = 'train';
let view = null;      // {name:'ready', type} | {name:'summary', id}
let swapOpen = null;  // avoimen liikevaihdon indeksi
let noteOpen = null;  // liike, jonka muistiinpanoa muokataan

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

function target(exId, ctx = {}) {
  const ex = EX[exId];
  const [min, top] = ex.reps;
  let sets = ex.sets;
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
    const hard = p.sets.some((s) => (s.rpe || 0) >= 10);
    const miss = rs.some((r) => r < min);
    const lo = Math.min(...rs);
    // Raskaimmissa sarjoissa jäi varastoon 4+ -> paino nousee heti, noin 5 % ja vähintään yhden pykälän
    const heavy = p.sets.filter((s) => s.w === w);
    const rated = heavy.filter((s) => s.rpe != null);
    const easy = !ex.bw && !ex.unit && !!ex.inc && w > 0 && !miss && rated.length > 0 && rated.every((s) => s.rpe <= 6);
    weight = w;

    if (p.w.light) {
      if (w != null && !ex.bw) weight = roundTo(w / 0.9, stepOf(ex));
      note = { k: 'same', t: 'Edellinen kerta oli kevyt päivä – palataan normaaliin kuormaan.' };
    } else if (easy) {
      weight = w + Math.max(ex.inc, roundTo(w * 0.05, stepOf(ex)));
      reps = allTop ? min : Math.max(min, Math.min(top, ...heavy.map((s) => s.r ?? 0)));
      note = { k: 'up', t: `↑ Varaa jäi paljon, paino nousee: ${fmt(w)} → ${fmt(weight)} kg` };
    } else if (allTop && !hard) {
      if (!ex.bw && ex.inc && w != null) {
        weight = w + ex.inc;
        note = { k: 'up', t: `↑ Paino nousee: ${fmt(w)} → ${fmt(weight)} kg` };
      } else {
        reps = top;
        note = { k: 'up', t: ex.unit === 's' ? '↑ Kaikki sarjat täynnä – lisää 5 s tai vaikeampi versio.' : '↑ Kaikki sarjat täynnä – lisää kuormaa tai vaikeuta.' };
      }
    } else if (allTop && hard) {
      reps = top;
      note = { k: 'same', t: 'Sama paino – viimeksi varastoon ei jäänyt mitään.' };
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
      note = { k: 'same', t: hard ? 'Sama paino – jätä nyt 2 toistoa varastoon.' : `Sama paino, tavoite ${reps} ${ex.unit || 'toistoa'}.` };
    }
  } else if (ex.startReps && weight != null) {
    // Käyttäjän ilmoittama viimeisin tulos, kun historiaa ei ole
    reps = Math.min(top, ex.startReps + 1);
    note = { k: 'same', t: `Viimeksi ${fmt(weight)} kg × ${ex.startReps} – tavoite nyt ${reps} toistoa.` };
  } else if (!ex.bw && weight == null) {
    note = { k: 'new', t: 'Ensimmäinen kerta: hae paino, jolla jää 2 toistoa varastoon.' };
  } else if (!ex.bw) {
    note = { k: 'new', t: 'Aloituspaino on arvio – säädä tarvittaessa.' };
  }

  if (ctx.light && weight != null && !ex.bw) weight = roundTo(weight * 0.9, stepOf(ex));
  return { sets, weight, reps, note, last: all[0] || null };
}

/* Montako kertaa peräkkäin liike ei ole edennyt. Kevyet päivät ohitetaan.
   Laskenta alkaa alusta yli 4 viikon tauon tai kevennyksen jälkeen. */
const STALL_AT = 4;
const topKg = (sets) => Math.max(...sets.map((s) => s.w || 0));
function stallCount(exId) {
  const ex = EX[exId];
  const best2 = (sets, f) => { const v = sets.map(f).sort((a, b) => b - a).slice(0, 2); return v.reduce((n, x) => n + x, 0) / v.length; };
  const reps = (sets) => best2(sets, (s) => s.r || 0);
  const score = (sets) => best2(sets, (s) => (s.w || 0) * (1 + (s.r || 0) / 30));
  let prior = [], count = 0, prev = null;
  for (const p of performances(exId).filter((x) => !x.w.light).reverse()) {
    const kg = topKg(p.sets);
    if (prev && (p.w.start - prev.w.start > 28 * 864e5 || kg < topKg(prev.sets) * 0.94)) prior = [];
    const better = usesKg(ex, p.sets)
      ? prior.every((q) => kg > topKg(q.sets)) || prior.every((q) => score(p.sets) > score(q.sets) + 0.01)
      : prior.every((q) => kg > topKg(q.sets) || reps(p.sets) > reps(q.sets));
    count = better ? 0 : count + 1;
    prior.push(p); prev = p;
  }
  return count;
}
const stalled = (exId, t, light) => { const n = light || t.note?.k !== 'same' ? 0 : stallCount(exId); return n >= STALL_AT ? n : 0; };
function lighter(ex, w) { // noin -10 %, vähintään yksi pykälä
  if (ex.bw || !w) return null;
  const x = Math.min(roundTo(w * 0.9, stepOf(ex)), w - stepOf(ex));
  return x > 0 ? x : null;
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
    plan: { sets: t.sets, weight: t.weight, reps: t.reps, note: t.note, stall: stalled(exId, t, ctx?.light) },
    sets: Array.from({ length: t.sets }, () => ({ w: t.weight != null ? fmt(t.weight) : '', r: String(t.reps), rpe: null, done: false })),
  };
}

function startWorkout(type, readiness) {
  const light = readiness === 'low';
  const ctx = { light };
  const items = SESSIONS[type].items.map((def, i) => {
    if (def.flow) return { flow: def.flow, checked: [], skipped: type !== 'W' && !!FLOWS[def.flow].run && !state.settings.walk };
    const chosen = state.choices[`${type}-${i}`];
    const exId = def.options.includes(chosen) ? chosen : def.options[0];
    return makeItem(exId, i, ctx);
  });
  state.active = { id: uid(), type, start: Date.now(), light, readiness, items };
  save();
  requestPersist();
}

/* Treenissä on kerrallaan vuorossa yksi osio (a.focus). -1 = kaikki tehty. */
const itemOpen = (it) => (it.flow ? !it.skipped && it.checked.length < FLOWS[it.flow].steps.length : it.sets.some((s) => !s.done));
function nextOpen(items, from) {
  for (let n = 1; n <= items.length; n++) { const k = (from + n) % items.length; if (itemOpen(items[k])) return k; }
  return -1;
}
function focusIdx() {
  const a = state.active;
  if (a.focus == null || a.focus >= a.items.length) a.focus = nextOpen(a.items, -1);
  return a.focus;
}
function advance(i) {
  const a = state.active;
  a.focus = nextOpen(a.items, i);
  swapOpen = null; noteOpen = null;
  save();
}

/* Vertailuluku: arvioitu ykkösmaksimi (Epley) tai toistot, jos painoa ei ole */
const usesKg = (ex, sets) => !ex.bw && !ex.unit && sets.some((s) => s.w);
const metric = (ex, sets) => Math.max(...sets.map((s) => (usesKg(ex, sets) ? (s.w || 0) * (1 + (s.r || 0) / 30) : s.r || 0)));

function compare(w, it) {
  const ex = EX[it.ex];
  const kg = usesKg(ex, it.sets);
  const prior = performances(it.ex).filter((p) => p.w.id !== w.id && p.w.start < w.start && usesKg(ex, p.sets) === kg);
  const best = prior.map((p) => metric(ex, p.sets));
  if (!prior.length && ex.startReps && kg) best.push(metric(ex, [{ w: ex.start, r: ex.startReps }]));
  const record = best.length > 0 && metric(ex, it.sets) > Math.max(...best) + 0.01;
  let delta = '';
  if (prior.length) {
    const top = (sets) => Math.max(...sets.map((s) => s.w || 0));
    const reps = (sets) => sets.reduce((n, s) => n + (s.r || 0), 0);
    const dw = top(it.sets) - top(prior[0].sets), dr = reps(it.sets) - reps(prior[0].sets);
    if (dw > 0) delta = `+${fmt(dw)} kg`;
    else if (dw === 0 && dr > 0 && it.sets.length === prior[0].sets.length) delta = `+${dr} ${ex.unit || (dr === 1 ? 'toisto' : 'toistoa')}`;
  }
  return { record, delta };
}

function finishWorkout() {
  const a = state.active;
  const items = a.items.map((it) => it.flow
    ? { flow: it.flow, checked: it.checked }
    : { slot: it.slot, ex: it.ex, sets: it.sets.filter((s) => s.done).map((s) => ({ w: num(s.w), r: num(s.r), rpe: s.rpe ?? null, done: true })) });
  const count = items.reduce((n, it) => n + (it.sets ? it.sets.length : 0), 0);
  if (a.type === 'W') {
    const c = items[0].checked.length, all = FLOWS.cardio.steps.length;
    if (c < all && !confirm(`Jaksoja tehty ${c}/${all}. Tallennetaanko kävely?`)) return;
  }
  const open = a.items.some((it) => it.ex && itemOpen(it));
  if (a.type !== 'W' && (open || !count) && !confirm(count ? 'Lopetetaanko ja tallennetaan treeni? Merkitsemättömät sarjat jätetään pois.' : 'Yhtään sarjaa ei ole merkitty tehdyksi. Tallennetaanko silti?')) return;
  const w = { id: a.id, type: a.type, start: a.start, end: Date.now(), light: a.light, readiness: a.readiness, items };
  state.workouts.push(w);
  state.active = null;
  save();
  clearTimer();
  view = { name: 'summary', id: w.id };
  render();
  window.scrollTo(0, 0);
}

function nextType() {
  const last = state.workouts.filter(isStrength).pop();
  if (!last || !ROTATION.includes(last.type)) return ROTATION[0];
  return ROTATION[(ROTATION.indexOf(last.type) + 1) % ROTATION.length];
}
function weekStart() {
  const n = new Date();
  const d = (n.getDay() + 6) % 7;
  return new Date(n.getFullYear(), n.getMonth(), n.getDate() - d).getTime();
}
const weekCount = () => state.workouts.filter((w) => isStrength(w) && w.start >= weekStart()).length;

function stats(w) {
  let sets = 0, vol = 0;
  for (const it of w.items) for (const s of it.sets || []) { sets++; if (s.w && s.r && !EX[it.ex]?.unit) vol += s.w * s.r * (EX[it.ex]?.db ? 2 : 1); }
  return { sets, vol: Math.round(vol), min: Math.round(((w.end || Date.now()) - w.start) / 60000) };
}

const BACKUP_EVERY = 4;
const unsaved = () => state.workouts.filter((w) => (w.end || w.start) > state.backup.at).length;
const backupDue = () => unsaved() >= BACKUP_EVERY && state.workouts.length > state.backup.snooze;

/* =========================================================================
   NÄKYMÄT
   ========================================================================= */
function vHome() {
  const next = nextType();
  const S = SESSIONS[next];
  const wc = weekCount();
  const dots = Array.from({ length: PER_WEEK }, (_, i) => `<i class="${i < wc ? 'on' : ''}"></i>`).join('');
  const last = state.workouts.filter(isStrength).pop();
  let rec;
  if (!last) {
    rec = '<div class="banner"><b>2-2-2</b> – kaksi koko kropan treeniä viikossa, kaksi sarjaa per liike, kaksi toistoa varastoon.</div>';
  } else {
    const h = Math.floor((Date.now() - (last.end || last.start)) / 3600000);
    rec = h < RECOVERY_H
      ? `<div class="banner light"><b>Edellisestä treenistä ${h} h</b> – ihanne on noin ${RECOVERY_H} h. Jos treenaat nyt, pidä 2 toistoa varastoon, täydet palautukset eikä ylimääräisiä sarjoja.</div>`
      : `<div class="banner"><b>Palautunut ✓</b> – edellinen treeni ${dstr(last.start)}, ${h < 96 ? h + ' h' : Math.round(h / 24) + ' vrk'} sitten.</div>`;
  }
  const others = ROTATION.filter((t) => t !== next).map((t) => `
    <button class="choice" data-act="pick" data-type="${t}">
      ${badge(t)}<b>${SESSIONS[t].name}</b><span>${esc(sessionSummary(t))}</span>
    </button>`).join('');

  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  return `
    <header class="top"><h1>Salitreeni</h1><div class="week">Viikko <span class="dots">${dots}</span></div></header>
    <section class="card hero">
      <span class="hero-num" aria-hidden="true">${S.code}</span>
      <div class="eyebrow">Seuraavaksi</div>
      <h2>${S.name}</h2>
      <div class="small">${S.time} · 2 sarjaa · 2 toistoa varastoon</div>
      <ul>${sessionList(next).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <button class="btn primary" data-act="pick" data-type="${next}">Avaa treeni</button>
    </section>
    ${rec}
    ${backupDue() ? `<section class="card backup"><h3>Ota varmuuskopio</h3>
      <p class="muted small">${unsaved()} treeniä on tallessa vain tässä puhelimessa. Valitse avautuvasta valikosta Tallenna Tiedostoihin.</p>
      <div><button class="btn primary" data-act="export">Tallenna kopio</button><button class="btn" data-act="b-later">Myöhemmin</button></div></section>` : ''}
    <div class="section">Muut harjoitukset</div>
    <div class="choices one">${others}
      <button class="choice" data-act="walk">${badge('W')}<b>Kävely juoksumatolla</b><span>30 min · 6 jaksoa · kulma 2–12 %</span></button>
    </div>
    ${standalone ? '' : '<p class="hint">Vinkki: lisää sovellus kotinäytölle (Safari → Jaa → Lisää Koti-valikkoon), niin se aukeaa koko näytölle ja toimii ilman verkkoa.</p>'}
  `;
}
function sessionList(t) {
  return SESSIONS[t].items.filter((d) => !d.flow || (FLOWS[d.flow].run && state.settings.walk)).map((d) => {
    if (d.flow) return `${FLOWS[d.flow].name} ${FLOWS[d.flow].time}`;
    const idx = SESSIONS[t].items.indexOf(d);
    const c = state.choices[`${t}-${idx}`];
    return exName(d.options.includes(c) ? c : d.options[0]);
  });
}
const sessionSummary = (t) => sessionList(t).slice(0, 4).join(' · ');

function vReady(v) {
  const S = SESSIONS[v.type];
  const rows = S.items.map((d, i) => {
    if (d.flow && !FLOWS[d.flow].run) return '';
    if (d.flow) {
      const on = state.settings.walk;
      return `<button class="toggle walk ${on ? 'on' : ''}" data-act="r-walk" role="switch" aria-checked="${on}"><span><b>${FLOWS[d.flow].name}</b><small>Treenin lopuksi · ${FLOWS[d.flow].time}</small></span><i></i></button>`;
    }
    const c = state.choices[`${v.type}-${i}`];
    const id = d.options.includes(c) ? c : d.options[0];
    const t = target(id, { light: v.r === 'low' });
    const open = v.open === i;
    const plan = `${t.sets} × ${repsText(EX[id], t.reps)}${t.weight != null ? ` · ${fmt(t.weight)} kg` : ''}`;
    const st = stalled(id, t, v.r === 'low');
    return `<div class="pick ${open ? 'open' : ''}">
      <button class="pick-row" data-act="r-open" data-i="${i}" aria-expanded="${open}"><span><small>${esc(d.slot)}</small><b>${exName(id)}</b><small class="num">${plan}</small>${st ? `<small class="stall-tag">Ei edistystä ${st} kertaan</small>` : ''}</span><em aria-hidden="true">⇄</em></button>
      ${open ? `<div class="swap">${d.options.map((o) => {
        const p = performances(o)[0];
        return `<button class="swap-opt ${o === id ? 'on' : ''}" data-act="r-pick" data-i="${i}" data-ex="${o}">${exName(o)}<small>${p ? `viimeksi ${p.sets.map(setText).join(', ')}` : 'ei vielä tehty'}</small></button>`;
      }).join('')}</div>` : ''}
    </div>`;
  }).join('');
  const moods = [['low', '😮‍💨', 'Väsynyt'], ['ok', '🙂', 'Normaali'], ['good', '💪', 'Hyvä olo']];
  const hint = { low: 'Kevyt päivä: painot −10 %, jätä 3–4 toistoa varastoon.', ok: '2 sarjaa, 2 toistoa varastoon.', good: 'Ohjelman mukaan – ei silti ylimääräisiä sarjoja.' }[v.r];
  return `
    <header class="top"><button class="back" data-act="home" aria-label="Takaisin">‹</button><h1>${S.name}</h1></header>
    <div class="section">Liikkeet · vaihda napauttamalla</div>
    <section class="card picks">${rows}</section>
    <div class="section">Miten jaksat tänään?</div>
    <div class="moods">${moods.map(([k, e, l]) => `<button class="mood ${v.r === k ? 'on' : ''}" data-act="r-mood" data-r="${k}" aria-pressed="${v.r === k}"><span>${e}</span>${l}</button>`).join('')}</div>
    <p class="muted small">${hint}</p>
    <div class="sticky"><button class="btn primary big" data-act="start" data-type="${v.type}" data-r="${v.r}">Aloita treeni</button></div>
  `;
}

function vWorkout() {
  const a = state.active;
  const S = SESSIONS[a.type];
  const f = focusIdx();
  const exs = a.items.map((it, i) => i).filter((i) => a.items[i].ex);
  const cur = a.items[f];
  const where = f < 0 ? 'Kaikki tehty' : cur.ex ? `Liike ${exs.indexOf(f) + 1}/${exs.length}` : FLOWS[cur.flow].name;
  const segs = a.items.map((it, i) => `<i class="${i === f ? 'cur' : itemOpen(it) || it.skipped ? '' : 'on'}"></i>`).join('');
  const rest = a.items.map((it, i) => i).filter((i) => i !== f);
  const todo = rest.filter((i) => itemOpen(a.items[i]));
  const done = rest.filter((i) => !itemOpen(a.items[i]));
  return `
    <header class="wk-head">
      ${badge(a.type)}
      <div><h1>${S.name}${a.light ? ' · kevyt' : ''}</h1><div class="elapsed num">${esc(where)} · <span id="elapsed">${mmss((Date.now() - a.start) / 1000)}</span></div></div>
    </header>
    <div class="segs" aria-hidden="true">${segs}</div>
    ${a.light && f >= 0 ? '<p class="muted small">Kevyt päivä: painot −10 %, jätä 3–4 toistoa varastoon.</p>' : ''}
    ${f < 0 ? `<section class="card alldone"><span class="big-ok">✓</span><h2>Kaikki tehty</h2><button class="btn primary" data-act="finish">${a.type === 'W' ? 'Tallenna kävely' : 'Tallenna treeni'}</button></section>` : cur.flow ? vFlow(cur, f) : vEx(cur, f, a)}
    ${todo.length ? `<div class="section">Tulossa</div><div class="rows todo">${todo.map((i) => itemRow(a.items[i], i)).join('')}</div>` : ''}
    ${done.length ? `<div class="section">Tehty</div><div class="rows">${done.map((i) => itemRow(a.items[i], i)).join('')}</div>` : ''}
    <div class="wk-end">
      ${f < 0 ? '' : '<button class="btn" data-act="finish">Lopeta ja tallenna</button>'}
      <button class="btn ghost" data-act="discard">${a.type === 'W' ? 'Hylkää kävely' : 'Hylkää treeni'}</button>
    </div>
  `;
}

function itemRow(it, i) {
  const open = itemOpen(it);
  let name, info;
  if (it.flow) {
    name = FLOWS[it.flow].name;
    info = it.skipped ? 'ohitettu' : open ? FLOWS[it.flow].time : '';
  } else {
    const done = it.sets.filter((s) => s.done);
    name = exName(it.ex);
    info = done.length ? done.map(setText).join(', ') : `${it.plan.weight != null ? fmt(it.plan.weight) + ' kg × ' : `${it.sets.length} × `}${it.plan.reps}`;
  }
  return `<button class="row" data-act="focus" data-i="${i}"><span class="mark ${open || it.skipped ? '' : 'on'}">${open ? '' : it.skipped ? '–' : '✓'}</span><b>${esc(name)}</b><span class="num">${esc(info)}</span></button>`;
}

function vFlow(it, i) {
  const f = FLOWS[it.flow];
  const done = it.checked.length === f.steps.length;
  const iv = ivText;
  if (f.run) {
    const running = timer?.kind === 'interval' && timer.ref?.i === i && timer.wid === state.active?.id;
    const rows = f.steps.map((st, k) => `
    <li>
      <button class="step iv ${it.checked.includes(k) ? 'on' : ''} ${running && timer.offset + timer.pi === k ? 'cur' : ''}" data-act="step" data-i="${i}" data-k="${k}">
        <span class="box"></span><span class="st"><small>${k * 5 + 1}–${k * 5 + 5} min · ${esc(st.t)}</small><b>${iv(st)}</b><em>${esc(st.d)}</em></span>
      </button>
    </li>`).join('');
    return `
    <article class="card flow">
      <div class="slot">${state.active?.type === 'W' ? '' : 'Treenin jälkeen · '}${f.time}</div><h3>${f.name}</h3>
      <ul class="steps">${rows}</ul>
      ${done ? '' : `<button class="btn ${running ? '' : 'primary'}" data-act="interval" data-i="${i}">${running ? '■ Pysäytä ajastin' : '▶ Käynnistä jaksoajastin'}</button>`}
      ${running || (state.active?.type === 'W' && !done) ? '' : `<button class="btn ghost" data-act="next" data-i="${i}">${done ? 'Jatka' : 'Jätä väliin'}</button>`}
    </article>`;
  }
  const li = (st, k) => `
    <li>
      <button class="step ${it.checked.includes(k) ? 'on' : ''}" data-act="step" data-i="${i}" data-k="${k}">
        <span class="box"></span><span class="st">${esc(st.t)}</span>${st.fig && FIG[st.fig] ? `<span class="sfig">${FIG[st.fig]}</span>` : ''}
      </button>
      ${st.q ? `<a class="vid sm" href="${ytUrl(st.q)}" target="_blank" rel="noopener" aria-label="Video: ${esc(st.t)}">▶</a>` : '<span class="vid-ph"></span>'}
    </li>`;
  return `
    <article class="card flow">
      <div class="slot">${f.time}</div><h3>${f.name}</h3>
      <ul class="steps">${f.steps.map(li).join('')}</ul>
      <button class="btn primary" data-act="next" data-i="${i}">Siirry liikkeisiin</button>
    </article>`;
}

function vEx(it, i, a) {
  const ex = EX[it.ex];
  const def = SESSIONS[a.type].items[it.slot];
  const p = it.plan;
  const j = it.sets.findIndex((s) => !s.done);
  const last = performances(it.ex)[0];
  const warm = it.sets.some((s) => s.done) ? '' : warmupText(ex, p.weight);
  const swap = swapOpen === i ? `<div class="swap">${def.options.map((id) => `
      <button class="swap-opt ${id === it.ex ? 'on' : ''}" data-act="choose" data-i="${i}" data-ex="${id}">${exName(id)}</button>`).join('')}</div>` : '';
  const low = lighter(ex, p.weight);
  const stallBox = p.stall && !it.stallOff && !it.sets.some((s) => s.done) ? `<div class="stall">
      <b>Ei edistystä ${p.stall} kertaan</b>
      <p>Tarkista ensin uni ja palautuminen. Voit myös keventää ja rakentaa uudelleen${def.options.length > 1 ? ' tai vaihtaa liikettä' : ''}.</p>
      <div>${low ? `<button data-act="deload" data-i="${i}">Kevennä: ${fmt(low)} kg</button>` : ''}${def.options.length > 1 ? `<button data-act="swap" data-i="${i}">Vaihda liike</button>` : ''}<button data-act="stall-off" data-i="${i}">Jatka ennallaan</button></div>
    </div>` : '';
  const nt = state.notes[it.ex];
  const noteBox = noteOpen === it.ex
    ? `<div class="mynote-ed"><textarea data-note="${it.ex}" rows="3" maxlength="300" placeholder="Esim. penkki reiässä 4, kapea ote" aria-label="Oma muistiinpano">${esc(nt || '')}</textarea><button class="btn" data-act="note-ok">Valmis</button></div>`
    : nt ? `<button class="mynote" data-act="note" data-ex="${it.ex}" aria-label="Muokkaa muistiinpanoa">${esc(nt)}<span aria-hidden="true">✎</span></button>` : '';
  const pills = it.sets.length > 1 || j < 0 ? `<div class="pills">${it.sets.map((s, k) => s.done
    ? `<button class="pill on num" data-act="done" data-i="${i}" data-j="${k}" aria-label="Korjaa sarja ${k + 1}">✓ ${esc(setText(s))}</button>`
    : `<span class="pill ${k === j ? 'cur' : ''}">Sarja ${k + 1}</span>`).join('')}</div>` : '';

  return `
    <article class="card ex">
      <div class="ex-head">
        <div><div class="slot">${esc(def.slot)}</div><h2>${ex.name}</h2></div>
        ${def.options.length > 1 ? `<button class="icon" data-act="swap" data-i="${i}" aria-label="Vaihda liike">⇄</button>` : ''}
      </div>
      ${swap}
      ${FIG[it.ex] ? `<div class="fig">${FIG[it.ex]}</div>` : ''}
      <div class="lastline num">Tavoite ${it.sets.length} × ${repsText(ex)} · lepo ${ex.restText || mmss(ex.rest)}</div>
      ${last ? `<div class="lastline num">Viimeksi ${dstr(last.w.start)}: ${last.sets.map(setText).join(', ')}</div>` : ''}
      ${p.note ? `<div class="note ${p.note.k}">${esc(p.note.t)}</div>` : ''}
      ${stallBox}
      ${noteBox}
      ${warm ? `<div class="lastline num">${warm}</div>` : ''}
      ${pills}
      ${j < 0 ? `<p class="muted small">Napauta sarjaa, jos haluat korjata sen.</p><button class="btn primary" data-act="next" data-i="${i}">Jatka</button>` : setPanel(ex, it.sets[j], i, j)}
      <div class="row-actions">
        <button class="link" data-act="addset" data-i="${i}">+ sarja</button>
        ${it.sets.length > 1 && j >= 0 ? `<button class="link" data-act="delset" data-i="${i}">− sarja</button>` : ''}
        ${nt || noteOpen === it.ex ? '' : `<button class="link" data-act="note" data-ex="${it.ex}">+ muistiinpano</button>`}
      </div>
      <details class="cue"><summary>Tekniikka ja video</summary><p>${esc(ex.cue)}</p><a class="vid" href="${ytUrl(ex.q || ex.name)}" target="_blank" rel="noopener">▶ Katso video (YouTube)</a></details>
    </article>`;
}

/* Vuorossa oleva sarja: isot numerot ja − / + -napit */
function setPanel(ex, s, i, j) {
  const timed = ex.unit === 's';
  const stepper = (f, label, val, by, mode, ph) => `
      <div class="stepper">
        <span class="lbl">${label}</span>
        <div>
          <button data-act="nudge" data-i="${i}" data-j="${j}" data-f="${f}" data-by="${-by}" aria-label="${label}: vähennä ${fmt(by)}">−</button>
          <label class="fld"><input inputmode="${mode}" enterkeyhint="done" data-f="${f}" data-i="${i}" data-j="${j}" value="${esc(val)}" placeholder="${ph}" aria-label="${label}, sarja ${j + 1}"></label>
          <button data-act="nudge" data-i="${i}" data-j="${j}" data-f="${f}" data-by="${by}" aria-label="${label}: lisää ${fmt(by)}">+</button>
        </div>
      </div>`;
  const kg = ex.bw ? 'Lisäpaino, kg' : ex.db ? 'Paino, kg / käsi' : 'Paino, kg';
  const rl = (timed ? 'Sekunnit' : ex.unit === 'm' ? 'Metrit' : 'Toistot') + (ex.perSide ? ' / puoli' : '');
  return `
      ${ex.noW ? '' : stepper('w', kg, s.w, stepOf(ex), 'decimal', ex.bw ? '0' : '–')}
      ${stepper('r', rl, s.r, timed ? 5 : 1, 'numeric', ex.reps[0])}
      ${timed ? `<button class="btn" data-act="hold" data-i="${i}" data-j="${j}">▶ Käynnistä pitoajastin</button>` : ''}
      <button class="btn primary big" data-act="done" data-i="${i}" data-j="${j}">Sarja ${j + 1} tehty</button>`;
}

const walkDone = (w) => w.items.find((it) => it.flow === 'cardio')?.checked?.length || 0;
function vSummary(id) {
  const w = state.workouts.find((x) => x.id === id);
  if (!w) return vHome();
  const st = stats(w);
  const walk = walkDone(w);
  if (w.type === 'W') return `
    <section class="sum-hero"><span class="big-ok">✓</span><h1>Kävely tallennettu</h1></section>
    <section class="card stats two"><div><b>${st.min}</b><span>min</span></div><div><b>${walk}/${FLOWS.cardio.steps.length}</b><span>jaksoa</span></div></section>
    <button class="btn primary" data-act="home">Valmis</button>`;
  const items = w.items.filter((it) => it.ex && EX[it.ex] && it.sets.length);
  let records = 0, ups = 0;
  const rows = items.map((it) => {
    const ex = EX[it.ex];
    const c = compare(w, it);
    const t = target(it.ex);
    if (c.record) records++;
    if (t.note?.k === 'up') ups++;
    const next = t.weight != null ? `${fmt(t.weight)} kg × ${repsText(ex, t.reps)}` : `${t.reps} ${ex.unit || 'toistoa'}${ex.perSide ? ' / puoli' : ''}`;
    return `<div class="sum">
      <div class="sum-top"><b>${ex.name}</b>${c.record ? '<span class="pr">★ Ennätys</span>' : ''}</div>
      <div class="num">${it.sets.map(setText).join(', ')}${c.delta ? ` <span class="delta">${c.delta}</span>` : ''}</div>
      <div class="muted small num">Ensi kerralla ${t.note?.k === 'up' ? '↑ ' : ''}${next}</div>
    </div>`;
  }).join('');
  const head = [records ? `${records} ${records === 1 ? 'ennätys' : 'ennätystä'}` : '', ups ? `${ups} ${ups === 1 ? 'liike etenee' : 'liikettä etenee'} ensi kerralla` : ''].filter(Boolean).join(' · ');
  return `
    <section class="sum-hero"><span class="big-ok">✓</span><h1>Treeni tallennettu</h1><p class="muted">${head || sessName(w.type)}</p></section>
    <section class="card stats">
      <div><b>${st.min}</b><span>min</span></div>
      <div><b>${st.sets}</b><span>sarjaa</span></div>
      <div><b>${st.vol.toLocaleString('fi-FI')}</b><span>kg yhteensä</span></div>
    </section>
    <section class="card">${rows || '<p class="muted">Ei merkittyjä sarjoja.</p>'}</section>
    <button class="btn primary" data-act="home">Valmis</button>
  `;
}

function vEdit(v) {
  const rows = v.items.map((it, i) => {
    if (!it.ex) return '';
    const ex = EX[it.ex] || {};
    const sets = it.sets.map((s, j) => {
      const opts = [['', '–'], ...RIR];
      if (s.rpe != null && !RIR.some(([k]) => k === s.rpe)) opts.push([s.rpe, fmt(10 - s.rpe)]);
      const inp = (f, l, m) => `<label><small>${l}</small><input data-e="${f}" data-i="${i}" data-j="${j}" inputmode="${m}" value="${esc(s[f])}" aria-label="${l}, sarja ${j + 1}"></label>`;
      return `<div class="ed-set">
        ${ex.noW ? '<span></span>' : inp('w', ex.bw ? 'Lisäkg' : 'Kg', 'decimal')}
        ${inp('r', ex.unit === 's' ? 'Sekunnit' : ex.unit === 'm' ? 'Metrit' : 'Toistot', 'numeric')}
        <label><small>Varastoon</small><select data-e="rpe" data-i="${i}" data-j="${j}">${opts.map(([k, l]) => `<option value="${k}" ${String(s.rpe ?? '') === String(k) ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <button data-act="e-del" data-i="${i}" data-j="${j}" aria-label="Poista sarja ${j + 1}">✕</button>
      </div>`;
    }).join('');
    return `<section class="card ed"><h3>${esc(exName(it.ex))}</h3>${sets || '<p class="muted small">Ei sarjoja.</p>'}<button class="link" data-act="e-add" data-i="${i}">+ sarja</button></section>`;
  }).join('');
  const w = state.workouts.find((x) => x.id === v.id);
  return `
    <header class="top"><button class="back" data-act="e-cancel" aria-label="Takaisin">‹</button><h1>Korjaa treeniä</h1></header>
    <p class="muted small">${esc(sessName(w.type))} · ${dstr(w.start)}<br>Seuraavan kerran painot lasketaan korjatuista tuloksista.</p>
    ${rows}
    <div class="sticky"><button class="btn primary big" data-act="e-save">Tallenna muutokset</button></div>`;
}
function openEdit(id) {
  const w = state.workouts.find((x) => x.id === id);
  if (!w) return;
  view = { name: 'edit', id, dirty: false, items: w.items.map((it) => (it.ex ? { ...it, sets: (it.sets || []).map((s) => ({ ...s, w: fmt(num(s.w)), r: String(s.r ?? '') })) } : it)) };
}
function saveEdit() {
  const v = view, w = state.workouts.find((x) => x.id === v.id);
  for (let i = 0; i < v.items.length; i++) for (let j = 0; j < (v.items[i].sets || []).length; j++) {
    const s = v.items[i].sets[j];
    const bad = !(num(s.r) > 0) ? 'r' : s.w !== '' && !(num(s.w) >= 0) ? 'w' : '';
    if (bad) { alert(`${exName(v.items[i].ex)}, sarja ${j + 1}: tarkista ${bad === 'r' ? 'toistot' : 'paino'}.`); document.querySelector(`[data-e="${bad}"][data-i="${i}"][data-j="${j}"]`)?.focus(); return; }
  }
  w.items = v.items.map((it) => (it.ex ? { ...it, sets: it.sets.map((s) => ({ ...s, w: num(s.w), r: num(s.r), done: true })) } : it));
  // Käynnissä olevan treenin koskemattomat liikkeet saavat uudet painot
  const a = state.active;
  if (a) a.items = a.items.map((it) => {
    const untouched = it.ex && it.sets.length === it.plan.sets && it.sets.every((s) => !s.done && s.w === fmt(it.plan.weight) && s.r === String(it.plan.reps));
    return untouched && w.items.some((x) => x.ex === it.ex) ? makeItem(it.ex, it.slot, { light: a.light }) : it;
  });
  view = null;
  save();
}

function vHistory() {
  if (!state.workouts.length) return '<header class="top"><h1>Historia</h1></header><p class="empty">Ei vielä treenejä. Ensimmäinen on aina tärkein.</p>';
  const list = state.workouts.slice().reverse().map((w) => {
    const st = stats(w);
    const lines = w.items.filter((it) => it.sets && it.sets.length).map((it) => `<p><b>${esc(exName(it.ex))}</b>: ${it.sets.map(setText).map(esc).join(', ')}</p>`).join('') + (walkDone(w) ? `<p><b>${FLOWS.cardio.name}</b>: ${walkDone(w)}/${FLOWS.cardio.steps.length} jaksoa</p>` : '');
    return `
      <details class="card hist">
        <summary>${badge(w.type)}<div><b>${esc(sessName(w.type))}${w.light ? ' · kevyt' : ''}</b><span>${dstr(w.start)} · ${st.min} min${w.type === 'W' ? '' : ` · ${st.sets} sarjaa`}</span></div></summary>
        <div class="hist-body">${lines || '<p class="muted">Ei sarjoja.</p>'}${w.type === 'W' ? '' : `<button class="link" data-act="edit" data-id="${esc(w.id)}">Korjaa tuloksia</button>`}<button class="link danger" data-act="delw" data-id="${esc(w.id)}">Poista tämä treeni</button></div>
      </details>`;
  }).join('');
  return `<header class="top"><h1>Historia</h1><div class="week">${state.workouts.length} treeniä</div></header>${list}`;
}

function weekAt(k) { // k viikkoa taaksepäin, maanantai klo 0
  const m = new Date(weekStart());
  return new Date(m.getFullYear(), m.getMonth(), m.getDate() - 7 * k);
}
const weekTotal = (k) => { const a = weekAt(k).getTime(), b = weekAt(k - 1).getTime(); return state.workouts.filter((w) => isStrength(w) && w.start >= a && w.start < b).length; };

function calendar() {
  const today = new Date().toDateString();
  const rows = [5, 4, 3, 2, 1, 0].map((k) => {
    const m = weekAt(k);
    const days = Array.from({ length: 7 }, (_, d) => {
      const day = new Date(m.getFullYear(), m.getMonth(), m.getDate() + d);
      const that = state.workouts.filter((w) => new Date(w.start).toDateString() === day.toDateString());
      const hit = that.some(isStrength), walk = !hit && that.length > 0;
      return `<span class="day ${hit ? 'on' : walk ? 'walk' : ''} ${day.toDateString() === today ? 'today' : ''}" ${that.length ? `aria-label="${dstr(day)}: ${hit ? 'treeni' : 'kävely'}"` : ''}>${day.getDate()}</span>`;
    }).join('');
    const n = weekTotal(k);
    return `<div class="wk">${days}<span class="tot num ${n >= PER_WEEK ? 'ok' : ''}">${n}/${PER_WEEK}</span></div>`;
  }).join('');
  let streak = weekTotal(0) >= PER_WEEK ? 1 : 0;
  for (let k = 1; weekTotal(k) >= PER_WEEK; k++) streak++;
  return `
    <section class="card">
      <h3>Viimeiset 6 viikkoa</h3>
      <p class="muted small">${streak ? `${streak} ${streak === 1 ? 'täysi viikko' : 'täyttä viikkoa'} putkeen` : 'Tavoite 2 treeniä viikossa'}</p>
      <div class="cal"><div class="wk head">${['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'].map((d) => `<span>${d}</span>`).join('')}<span></span></div>${rows}</div>
      <p class="legend muted small"><i class="on"></i>Voimatreeni <i class="walk"></i>Kävely</p>
    </section>`;
}

const chartData = {};
function vProgress() {
  const inProgram = new Set(ROTATION.flatMap((t) => SESSIONS[t].items.flatMap((d) => d.options || [])));
  const all = Object.keys(EX).map((id) => ({ id, perfs: performances(id).reverse() })).filter((x) => x.perfs.length);
  all.sort((x, y) => y.perfs[y.perfs.length - 1].w.start - x.perfs[x.perfs.length - 1].w.start);
  const now = all.filter((x) => inProgram.has(x.id)).map(progCard).join('');
  const old = all.filter((x) => !inProgram.has(x.id)).map(progCard).join('');
  return `<header class="top"><h1>Kehitys</h1></header>
    ${calendar()}
    ${now || (old ? '' : '<p class="empty">Kehityskäyrät ilmestyvät tänne ensimmäisten treenien jälkeen.</p>')}
    ${old ? `<details class="old"><summary>Aiemman ohjelman liikkeet</summary>${old}</details>` : ''}`;
}

function progCard({ id, perfs }) {
  const ex = EX[id];
  const kg = usesKg(ex, perfs[perfs.length - 1].sets);
  const pts = perfs.filter((p) => usesKg(ex, p.sets) === kg).slice(-20).map((p) => ({ t: p.w.start, v: Math.round(metric(ex, p.sets) * 10) / 10, s: p.sets.map(setText).join(', ') }));
  const unit = kg ? 'kg' : ex.unit || 'toistoa';
  const last = pts[pts.length - 1], diff = last.v - pts[0].v;
  chartData[id] = { pts, unit };
  return `
    <section class="card prog">
      <h3>${ex.name}</h3>
      <div class="big num">${fmt(Math.round(last.v))}<small> ${unit}</small>${diff >= 0.5 ? `<span class="delta">+${fmt(Math.round(diff))}</span>` : ''}</div>
      <div class="muted small num" id="ro-${id}">${readout(last)}</div>
      ${pts.length > 1 ? chart(id) : '<p class="muted small">Käyrä piirtyy toisesta kerrasta alkaen.</p>'}
      <div class="muted small">${kg ? 'Arvioitu ykkösmaksimi' : 'Paras sarja'}</div>
    </section>`;
}
const readout = (p) => `${dstr(p.t)}: ${p.s}`;

const CH = { w: 320, h: 116, l: 34, r: 12, t: 10, b: 20 };
function chart(id) {
  const { pts } = chartData[id];
  const t0 = pts[0].t, dt = pts[pts.length - 1].t - t0;
  let lo = Math.floor(Math.min(...pts.map((p) => p.v))), hi = Math.ceil(Math.max(...pts.map((p) => p.v)));
  if (hi - lo < 4) { hi += 2; lo = Math.max(0, lo - 2); }
  pts.forEach((p, k) => {
    p.x = CH.l + (dt ? (p.t - t0) / dt : k / (pts.length - 1)) * (CH.w - CH.l - CH.r);
    p.y = CH.t + (1 - (p.v - lo) / (hi - lo)) * (CH.h - CH.t - CH.b);
  });
  const e = pts[pts.length - 1], base = CH.h - CH.b;
  const d = (t) => new Date(t).toLocaleDateString('fi-FI', { day: 'numeric', month: 'numeric' });
  return `<svg class="chart" data-chart="${id}" viewBox="0 0 ${CH.w} ${CH.h}" role="img" aria-label="${esc(EX[id].name)}: ${fmt(pts[0].v)} → ${fmt(e.v)}">
    <line class="grid" x1="${CH.l}" x2="${CH.w - CH.r}" y1="${CH.t}" y2="${CH.t}"/><line class="grid" x1="${CH.l}" x2="${CH.w - CH.r}" y1="${base}" y2="${base}"/>
    <text x="${CH.l - 6}" y="${CH.t + 4}" text-anchor="end">${hi}</text><text x="${CH.l - 6}" y="${base + 4}" text-anchor="end">${lo}</text>
    <text x="${CH.l}" y="${CH.h - 3}">${d(t0)}</text><text x="${CH.w - CH.r}" y="${CH.h - 3}" text-anchor="end">${d(e.t)}</text>
    <line class="cross" y1="${CH.t}" y2="${base}" x1="${e.x}" x2="${e.x}" visibility="hidden"/>
    <polyline points="${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}"/>
    <circle cx="${e.x.toFixed(1)}" cy="${e.y.toFixed(1)}" r="5"/>
  </svg>`;
}
// Käyrää koskettamalla näkee yksittäisen treenin tuloksen
function chartTouch(e) {
  const svg = e.target.closest?.('[data-chart]');
  if (!svg) return;
  const { pts, unit } = chartData[svg.dataset.chart];
  const box = svg.getBoundingClientRect();
  const x = ((e.clientX - box.left) / box.width) * CH.w;
  const p = pts.reduce((b, q) => (Math.abs(q.x - x) < Math.abs(b.x - x) ? q : b));
  const c = svg.querySelector('circle'), l = svg.querySelector('.cross');
  c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
  l.setAttribute('x1', p.x); l.setAttribute('x2', p.x); l.setAttribute('visibility', 'visible');
  $(`#ro-${svg.dataset.chart}`).textContent = `${readout(p)} · ${fmt(Math.round(p.v))} ${unit}`;
}
document.addEventListener('pointerdown', chartTouch);
document.addEventListener('pointermove', chartTouch);

function vProgram() {
  const sess = ROTATION.map((t) => {
    const rows = SESSIONS[t].items.map((d, idx) => {
      if (d.flow) return `<tr><td>${FLOWS[d.flow].name}</td><td>${FLOWS[d.flow].time}</td></tr>`;
      const c = state.choices[`${t}-${idx}`];
      const ex = EX[d.options.includes(c) ? c : d.options[0]];
      return `<tr><td>${esc(d.slot)}</td><td>${ex.name}<br><span class="muted">${ex.sets} × ${repsText(ex)} · lepo ${ex.restText}</span></td></tr>`;
    }).join('');
    return `<div class="sess">${badge(t)}<b>${SESSIONS[t].name}</b> <span class="muted small">${SESSIONS[t].time}</span></div><table>${rows}</table>`;
  }).join('');
  const s = state.settings;
  return `
    <header class="top"><h1>Ohjelma</h1></header>
    <section class="card prose">
      <h3 style="margin-top:0">2-2-2</h3>
      <ul>
        <li><b>2 treeniä viikossa</b> – koko kroppa kahdesti, eli jokainen lihas saa ärsykkeen kaksi kertaa viikossa.</li>
        <li><b>2 työsarjaa per liike</b> – laatu ennen määrää. Noin neljä kovaa sarjaa lihasryhmää kohden viikossa.</li>
        <li><b>2 toistoa varastoon</b> – jokainen sarja lopetetaan, kun kaksi puhdasta toistoa olisi vielä jäljellä.</li>
      </ul>
      <p>Jokaisessa treenissä on yksi liike neljästä perusliikemallista (ala- ja ylävartalon työntö ja veto) ja niiden perään kolme apuliikettä.</p>
      <h3>Viikkorytmi</h3>
      <p>Mitkä tahansa kaksi päivää viikossa, ihanteellisesti noin 48 h väliä: esim. ma ja to, ti ja pe tai ke ja la. Jos treenit osuvat lähemmäs toisiaan, pidä laatu: 2 toistoa varastoon, täydet palautukset, ei ylimääräisiä sarjoja.</p>
      <h3>Treenit</h3>
      ${sess}
      <h3>Palautukset</h3>
      <p>Moninivelliikkeet 3–5 min, apuliikkeet noin 2 min. Ajastin hälyttää vähimmäisajan kohdalla (3 min / 2 min); pidempi tauko on täysin ok.</p>
      <h3>Miten painot nousevat</h3>
      <ul>
        <li><b>Aloita haarukan alarajalta</b> painolla, jolla 2 toistoa jää varastoon.</li>
        <li><b>Lisää toistoja</b> joka kerta 1–2 per sarja, kun tekniikka pysyy.</li>
        <li><b>Kun molemmat sarjat yltävät ylärajaan</b>, paino nousee pienimmällä mahdollisella lisäyksellä ja toistot palaavat alarajaan.</li>
        <li><b>Jos varastoon jää 4 toistoa tai enemmän</b>, paino nousee heti seuraavalla kerralla noin 5 %.</li>
        <li>Jos sarja meni täysillä (0 varastossa), paino pysyy. Kaksi kertaa vajaaksi → sovellus ehdottaa 10 % kevennystä.</li>
      </ul>
      <h3>Kevyt päivä</h3>
      <p>Valitse alussa “Väsynyt”, niin painot ovat 10 % kevyemmät ja tavoitteena on 3–4 toistoa varastoon. Kevyt päivä ei vaikuta painojen nousuun.</p>
      <p class="muted small">Ohjelma perustuu Alain Gonzalezin kirjaan The 2-2-2 Method (2025).</p>
    </section>
    <section class="card">
      <h3>Asetukset</h3>
      <button class="toggle ${s.sound ? 'on' : ''}" data-act="set" data-k="sound"><span>Äänimerkki, kun lepo loppuu</span><i></i></button>
      ${s.sound ? `<button class="toggle ${s.loud ? 'on' : ''}" data-act="set" data-k="loud"><span>Soi myös äänettömällä<small>Voi keskeyttää musiikin tai äänikirjan</small></span><i></i></button>
      <button class="btn" data-act="testsound">Testaa ääni</button>
      <p class="muted small">Jos testi ei kuulu, ota puhelimen äänetön tila pois ja nosta äänenvoimakkuutta.</p>` : ''}
      <button class="toggle ${s.vibrate ? 'on' : ''}" data-act="set" data-k="vibrate"><span>Värinä (Android)</span><i></i></button>
      <p class="muted small">Näyttö pysyy päällä treenin ajan.</p>
    </section>
    <section class="card">
      <h3>Varmuuskopio</h3>
      <p class="muted small">Tiedot ovat vain tässä puhelimessa. Ota välillä varmuuskopio esim. iCloud Driveen.<br>Viimeisin kopio: ${state.backup.at ? dstr(state.backup.at) : 'ei vielä otettu'}${unsaved() ? ` · ${unsaved()} treeniä sen jälkeen` : ''}</p>
      <button class="btn" data-act="export">Vie tiedot (JSON)</button>
      <button class="btn" data-act="import">Tuo varmuuskopiosta</button>
    </section>
    <p class="hint">Salitreeni ${VERSION} · 2-2-2 · ${state.workouts.length} treeniä tallessa</p>
  `;
}

/* =========================================================================
   RENDERÖINTI
   ========================================================================= */
function render() {
  let html;
  if (tab === 'train') {
    if (view?.name === 'ready') html = vReady(view);
    else if (view?.name === 'summary') html = vSummary(view.id);
    else if (state.active) html = vWorkout();
    else html = vHome();
  } else if (tab === 'history') html = view?.name === 'edit' ? vEdit(view) : vHistory();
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
  timer = { kind: 'rest', ask: !!ref, end: Date.now() + sec * 1000, total: sec, label, ref, wid: state.active?.id, fired: false };
  saveTimer();
  renderTimer();
}
function clearTimer() { timer = null; saveTimer(); renderTimer(); }

/* Lepo: ensin varastokysymys, sitten pelkkä iso aika alareunassa.
   Pito ja kävely: koko ruutu, jonka "Pienennä" vaihtaa palkiksi. */
const RING_R = 130, RING_C = 2 * Math.PI * RING_R;
function renderTimer() {
  const el = $('#timer');
  const rest = !!timer && !timer.phases;
  const full = !!timer && !rest && !timer.min;
  const set = rest && timer.ask ? timerSet() : null;
  document.body.classList.toggle('timer-full', full);
  document.body.classList.toggle('has-timer', !!timer && !full);
  if (!timer) { el.className = 'timer hidden'; el.innerHTML = ''; return; }
  el.className = `timer ${full ? 'full' : set ? 'ask' : 'bar'} ${rest ? 'rest' : 'hold'}`;
  const title = `<b id="t-title">${rest ? 'Lepo' : timer.phases[timer.pi].l}</b>`;
  const adj = '<button data-act="t-minus" aria-label="15 s vähemmän">−15</button><button data-act="t-plus" aria-label="15 s lisää">+15</button>';
  if (set) {
    const it = state.active.items[timer.ref.i];
    el.innerHTML = `<div class="in">
      <div class="ask-top"><small>${esc(exName(it.ex))} · sarja ${timer.ref.j + 1} · ${esc(setText(set))}</small><span class="num">${title} <span id="t-time">0:00</span></span></div>
      <h2>Montako toistoa jäi varastoon?</h2>
      <div class="ask-opts">${RIR.map(([v, l]) => `<button class="chip" data-act="rir" data-v="${v}">${l}</button>`).join('')}</div>
      <button class="link" data-act="rir">Ohita</button>
    </div>`;
    tick();
    return;
  }
  if (rest) {
    el.innerHTML = `<div class="in">
      <div class="t-label">${title}<small id="t-sub">${esc(timerSub())}</small></div>
      <div class="t-row"><div id="t-time" class="t-time">0:00</div><div class="t-btns">${adj}<button data-act="t-skip" aria-label="Sulje ajastin">✕</button></div></div>
      <div class="t-bar"><i id="t-fill"></i></div>
    </div>`;
    tick();
    return;
  }
  el.innerHTML = full ? `<div class="in">
    <button class="t-min" data-act="t-min">Pienennä</button>
    <div class="t-head">${title}</div>
    <div class="ring">
      <svg viewBox="0 0 280 280" aria-hidden="true"><circle class="trk" cx="140" cy="140" r="${RING_R}"/><circle id="t-ring" cx="140" cy="140" r="${RING_R}" stroke-dasharray="${RING_C}"/></svg>
      <div id="t-time" class="t-time">0:00</div>
    </div>
    <div class="t-adj">${adj}</div>
    ${nextUp()}
    <button class="btn" id="t-go" data-act="t-skip">Pysäytä</button>
  </div>` : `<div class="in">
    <div class="t-row">
      <button class="t-label" data-act="t-min" aria-label="Suurenna ajastin">${title}<small id="t-sub">${esc(timerSub())}</small></button>
      <div id="t-time" class="t-time">0:00</div>
      <div class="t-btns">${adj}<button data-act="t-skip" aria-label="Sulje ajastin">✕</button></div>
    </div>
    <div class="t-bar"><i id="t-fill"></i></div>
  </div>`;
  tick();
}
function nextUp() {
  let head = 'Seuraavaksi', main = '', sub = '';
  if (timer.kind === 'interval') {
    const ph = timer.phases[timer.pi], nx = timer.phases[timer.pi + 1];
    if (ph.pre) { main = nx.l; sub = 'Säädä matto valmiiksi'; }
    else {
      head = `${ph.name} · jakso ${timer.offset + timer.pi + 1}/${timer.offset + timer.phases.length}`;
      main = nx ? `Seuraavaksi ${nx.l}` : 'Viimeinen jakso';
    }
  } else { head = 'Käynnissä'; main = esc(timer.label); }
  return `<div class="t-next num"><span>${esc(head)}</span><b>${main}</b>${sub ? `<em>${sub}</em>` : ''}</div>`;
}
function timerSub() {
  if (timer.kind !== 'interval') return timer.label;
  const ph = timer.phases[timer.pi], nx = timer.phases[timer.pi + 1];
  const head = ph.pre ? 'Säädä matto valmiiksi' : `${ph.name} · ${timer.offset + timer.pi + 1}/${timer.offset + timer.phases.length}`;
  return head + (nx ? ` · seuraavaksi ${nx.l}` : ' · viimeinen jakso');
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
  const tEl = $('#t-time'), fill = $('#t-fill'), ring = $('#t-ring'), box = $('#timer');
  if (!tEl) return;
  tEl.textContent = left > 0 ? mmss(Math.ceil(left)) : '+' + mmss(-left);
  const used = Math.min(1, Math.max(0, 1 - left / timer.total));
  if (fill) fill.style.width = used * 100 + '%';
  if (ring) ring.style.strokeDashoffset = RING_C * used;
  if (left <= 0 && timer.phases) { advanceHold(); return; }
  if (left <= 0) {
    box.classList.add('over');
    $('#t-title').textContent = 'Lepo ohi!';
    if (!timer.fired) { timer.fired = true; saveTimer(); if (-left < 5) alarm(); }
    if (-left > 600) clearTimer();
  } else {
    box.classList.remove('over');
    $('#t-title').textContent = timer.phases ? timer.phases[timer.pi].l : 'Lepo';
    const sub = $('#t-sub'); if (sub) sub.textContent = timerSub();
  }
}

function advanceHold() {
  while (timer && timer.phases && Date.now() >= timer.end) {
    if (timer.kind === 'interval' && !timer.phases[timer.pi].pre) checkStep(timer.ref.i, timer.offset + timer.pi);
    if (timer.pi < timer.phases.length - 1) {
      timer.pi++;
      const ph = timer.phases[timer.pi];
      timer.end += ph.s * 1000;
      timer.total = ph.s;
      if (Date.now() - timer.end < -1000) tone(timer.kind === 'interval' ? 2 : 1);
    } else if (timer.kind === 'interval') {
      if (Date.now() - timer.end < 5000) alarm();
      if (state.active && !itemOpen(state.active.items[timer.ref.i])) advance(timer.ref.i);
      clearTimer(); render();
      return;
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
  if (timer?.kind === 'interval') render();
}
function checkStep(i, k) {
  const it = state.active?.items[i];
  if (it?.checked && !it.checked.includes(k)) { it.checked.push(k); save(); }
}
setInterval(tick, 250);

/* iPhone: 'transient' soi muun äänen päällä mutta vaikenee äänettömällä,
   'playback' soi aina mutta voi keskeyttää muun äänen. */
function audioMode(type) {
  try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* ei tuettu */ }
}
let actx = null, staleAudio = false;
function ensureAudio() { // kutsutaan jokaisesta napautuksesta
  if (!state.settings.sound) return;
  try {
    // Taustalla käynnin jälkeen vanha äänikanava voi jäädä mykäksi, joten tehdään uusi
    if (actx && (staleAudio || actx.state === 'closed')) { actx.close().catch(() => {}); actx = null; }
    staleAudio = false;
    if (!actx) { audioMode('transient'); actx = new (window.AudioContext || window.webkitAudioContext)(); }
    if (actx.state !== 'running') actx.resume().catch(() => {}); // myös iPhonen "interrupted"
  } catch { /* ei ääntä */ }
}
document.addEventListener('click', ensureAudio, true);
function alarm() {
  if (state.settings.vibrate && navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
  tone(3);
}
let modeTimer = 0;
async function tone(n) {
  if (!state.settings.sound || !actx) return;
  try {
    if (state.settings.loud) {
      audioMode('playback');
      clearTimeout(modeTimer);
      modeTimer = setTimeout(() => audioMode('transient'), 2500);
    }
    if (actx.state !== 'running') await actx.resume();
    const t0 = actx.currentTime + 0.05;
    [0, 0.3, 0.6].slice(0, n).forEach((dt, k) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'triangle';
      o.frequency.value = n > 1 && k === n - 1 ? 1320 : 880;
      const len = n > 1 && k === n - 1 ? 0.5 : 0.22;
      g.gain.setValueAtTime(0.0001, t0 + dt);
      g.gain.exponentialRampToValueAtTime(0.9, t0 + dt + 0.01);
      g.gain.setValueAtTime(0.9, t0 + dt + len * 0.6);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + len);
      o.connect(g).connect(actx.destination);
      o.start(t0 + dt);
      o.stop(t0 + dt + len + 0.02);
    });
  } catch { /* ei ääntä */ }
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
document.addEventListener('visibilitychange', () => { if (document.hidden) staleAudio = true; updateWakeLock(); tick(); });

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
      view = { name: 'ready', type: d.type, r: 'ok', open: null };
      render(); window.scrollTo(0, 0);
      break;
    case 'start':
      ensureAudio();
      startWorkout(d.type, d.r);
      view = null;
      render(); window.scrollTo(0, 0);
      break;
    case 'walk':
      startWorkout('W', 'ok');
      view = null;
      render(); window.scrollTo(0, 0);
      break;
    case 'edit': openEdit(d.id); render(); window.scrollTo(0, 0); break;
    case 'e-del': view.items[i].sets.splice(j, 1); view.dirty = true; render(); break;
    case 'e-add': {
      const sets = view.items[i].sets, l = sets[sets.length - 1];
      sets.push({ w: l ? l.w : '', r: l ? l.r : '', rpe: null, done: true });
      view.dirty = true; render();
      break;
    }
    case 'e-cancel':
      if (view.dirty && !confirm('Hylätäänkö muutokset?')) break;
      view = null; render(); window.scrollTo(0, 0);
      break;
    case 'e-save': saveEdit(); if (!view) { render(); window.scrollTo(0, 0); } break;
    case 'b-later': state.backup.snooze = state.workouts.length; save(); render(); break;
    case 'note': noteOpen = d.ex; render(); document.querySelector('[data-note]')?.focus(); break;
    case 'note-ok': noteOpen = null; render(); break;
    case 'stall-off': a.items[i].stallOff = true; save(); render(); break;
    case 'deload': {
      const it = a.items[i], from = it.plan.weight, w = lighter(EX[it.ex], from);
      it.plan.weight = w; it.stallOff = true;
      it.plan.note = { k: 'same', t: `Kevennys: ${fmt(from)} → ${fmt(w)} kg. Rakenna tästä uudelleen ylöspäin.` };
      it.sets.forEach((s) => { if (!s.done) s.w = fmt(w); });
      save(); render();
      break;
    }
    case 'r-open': view.open = view.open === i ? null : i; render(); break;
    case 'r-pick': state.choices[`${view.type}-${i}`] = d.ex; view.open = null; save(); render(); break;
    case 'r-mood': view.r = d.r; render(); break;
    case 'r-walk': state.settings.walk = !state.settings.walk; save(); render(); break;
    case 'home':
      view = null;
      render(); window.scrollTo(0, 0);
      break;
    case 'done': {
      const it = a.items[i], s = it.sets[j];
      if (s.done) { s.done = false; s.rpe = null; a.focus = i; save(); if (timer?.ref?.i === i && timer.ref.j === j) clearTimer(); render(); break; }
      if (num(s.r) == null) { const inp = document.querySelector(`input[data-f="r"][data-i="${i}"][data-j="${j}"]`); inp?.focus(); break; }
      ensureAudio();
      completeSet(i, j);
      render(); window.scrollTo(0, 0);
      break;
    }
    case 'nudge': {
      const s = a.items[i].sets[j], ex = EX[a.items[i].ex], by = +d.by;
      const v = num(s[d.f]);
      // Tyhjästä painosta aloitetaan järkevästä lukemasta (tyhjä tanko / kevyt käsipaino)
      const from = v == null && d.f === 'w' && !ex.bw ? (by > 0 ? (ex.warmup ? 20 : ex.inc < 2 ? 5 : 10) - by : 0) : v ?? 0;
      s[d.f] = fmt(Math.max(d.f === 'r' ? 1 : 0, from + by));
      save();
      document.querySelector(`input[data-f="${d.f}"][data-i="${i}"][data-j="${j}"]`).value = s[d.f];
      break;
    }
    case 'focus':
      a.focus = i; if (a.items[i].skipped) a.items[i].skipped = false;
      swapOpen = null; save(); render(); window.scrollTo(0, 0);
      break;
    case 'next': {
      const it = a.items[i];
      if (it.flow && itemOpen(it)) it.skipped = true;
      advance(i); render(); window.scrollTo(0, 0);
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
    case 'interval': {
      if (timer?.kind === 'interval' && timer.ref?.i === i) { clearTimer(); render(); break; }
      const f = FLOWS[a.items[i].flow];
      const first = f.steps.findIndex((_, k) => !a.items[i].checked.includes(k));
      const phases = [{ l: 'Valmistaudu', s: 10, pre: true }].concat(f.steps.slice(first).map((st) => ({ l: ivText(st), name: st.t, s: st.s })));
      ensureAudio();
      timer = { kind: 'interval', phases, pi: 0, offset: first - 1, end: Date.now() + 10000, total: 10, label: f.name, ref: { i }, wid: a.id, fired: false };
      saveTimer(); renderTimer(); render();
      break;
    }
    case 'rir': {
      const s = timerSet();
      if (s && d.v != null) { s.rpe = +d.v; save(); }
      if (timer) { timer.ask = false; saveTimer(); }
      render();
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
        a.items[i] = makeItem(d.ex, it.slot, { light: a.light });
        save();
      }
      swapOpen = null;
      render();
      break;
    }
    case 'step': {
      const it = a.items[i], k = +d.k;
      it.checked = it.checked.includes(k) ? it.checked.filter((x) => x !== k) : [...it.checked, k];
      save();
      if (!itemOpen(it) && !(timer?.kind === 'interval' && timer.ref.i === i)) { advance(i); window.scrollTo(0, 0); }
      render();
      break;
    }
    case 'finish': finishWorkout(); break;
    case 'discard':
      if (confirm('Hylätäänkö treeni? Merkintöjä ei tallenneta.')) { state.active = null; save(); clearTimer(); render(); window.scrollTo(0, 0); }
      break;
    case 't-minus': if (timer) { timer.end -= 15000; timer.fired = timer.end <= Date.now(); saveTimer(); tick(); } break;
    case 't-plus': if (timer) { timer.end = Math.max(timer.end, Date.now()) + 15000; timer.total += 15; timer.fired = false; saveTimer(); tick(); } break;
    case 't-skip': { const was = timer?.phases; clearTimer(); if (was) render(); break; }
    case 't-min': if (timer) { timer.min = !timer.min; saveTimer(); renderTimer(); } break;
    case 'delw':
      if (confirm('Poistetaanko treeni historiasta pysyvästi?')) { state.workouts = state.workouts.filter((w) => w.id !== d.id); save(); render(); }
      break;
    case 'set':
      state.settings[d.k] = !state.settings[d.k];
      save(); render();
      if ((d.k === 'sound' || d.k === 'loud') && state.settings[d.k]) { ensureAudio(); alarm(); }
      break;
    case 'testsound': ensureAudio(); alarm(); break;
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
  if (next < 0) advance(i); else state.active.focus = i;
  startTimer(ex.rest, next >= 0 ? `${ex.name} · sarja ${next + 1}` : `Seuraavaksi: ${nextExName(i)}`, { i, j });
}

function nextExName(i) {
  const items = state.active.items;
  for (let k = i + 1; k < items.length; k++) if (items[k].ex) return exName(items[k].ex);
  return 'loppurutiinit';
}

document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset.note) {
    const v = el.value.trim();
    if (v) state.notes[el.dataset.note] = v; else delete state.notes[el.dataset.note];
    save();
    return;
  }
  if (el.dataset.e && view?.name === 'edit') {
    const s = view.items[+el.dataset.i].sets[+el.dataset.j];
    s[el.dataset.e] = el.dataset.e === 'rpe' ? num(el.value) : el.value;
    view.dirty = true;
    return;
  }
  if (!el.dataset.f || !state.active) return;
  const s = state.active.items[+el.dataset.i]?.sets?.[+el.dataset.j];
  if (s) { s[el.dataset.f] = el.value; save(); }
});
document.addEventListener('focusin', (e) => { if (e.target.matches('.fld input, .ed input')) e.target.select(); });

/* =========================================================================
   VARMUUSKOPIO
   ========================================================================= */
async function exportData() {
  const data = JSON.stringify({ app: 'salitreeni', version: 1, exported: new Date().toISOString(), workouts: state.workouts, choices: state.choices, notes: state.notes, settings: state.settings }, null, 2);
  const at = Date.now();
  const done = () => { state.backup = { at, snooze: 0 }; save(); render(); };
  const name = `salitreeni-${new Date().toISOString().slice(0, 10)}.json`;
  const file = new File([data], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Salitreeni-varmuuskopio' }); done(); return; } catch (err) { if (err.name === 'AbortError') return; }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  done();
}

$('#importFile').addEventListener('change', async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (d.app !== 'salitreeni' || !Array.isArray(d.workouts)) throw new Error('format');
    if (!confirm(`Korvataanko nykyiset tiedot (${state.workouts.length} treeniä) varmuuskopiolla (${d.workouts.length} treeniä)?`)) return;
    state = { workouts: d.workouts, active: null, choices: d.choices || {}, notes: d.notes || {}, backup: { at: Date.parse(d.exported) || 0, snooze: 0 }, settings: Object.assign({}, DEFAULT.settings, d.settings) };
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
  // Uusi versio otettu käyttöön -> ladataan sivu kerran uudelleen, niin muutokset näkyvät heti
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloaded) { reloaded = true; location.reload(); }
  });
}
render();
