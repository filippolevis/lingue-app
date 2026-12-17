'use strict';
// Ripasso a ripetizione spaziata, allenamento toni, scrittura dei caratteri e parlato.
{
const A = window.APP, $ = A.$, esc = A.esc;
const SKEY = 'lingue-srs-v1', DKEY = 'lingue-decks-v1';
const MIN = 60e3, DAY = 864e5;

let SR = { cards: {}, newDay: { d: '', n: {} }, set: { deck: 'hsk1', dir: 'read', newPerDay: 10 } };
let CUSTOM = [];
try { const x = JSON.parse(localStorage.getItem(SKEY)); if (x) SR = Object.assign(SR, x); } catch (e) {}
try { CUSTOM = JSON.parse(localStorage.getItem(DKEY)) || []; } catch (e) {}
const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(SR)); localStorage.setItem(DKEY, JSON.stringify(CUSTOM)); } catch (e) { A.toast('Memoria piena: fai un backup'); } };

const decks = () => [...(window.DECKS || []), ...CUSTOM];
const deck = () => decks().find(d => d.id === SR.set.deck) || decks()[0];
const cid = (d, c) => d.id + ':' + c[0];
const TTS = { zh: 'zh-CN', es: 'es-ES', de: 'de-DE', en: 'en-GB' };

// ---------- voce ----------
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch (e) {} };
loadVoices(); try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
let utter = null;
const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function say(text, lang, rate = 0.85) {
  try {
    if (!('speechSynthesis' in window)) return A.toast('Questo browser non legge ad alta voce');
    if (!voices.length) loadVoices();
    const v = voices.find(v => v.lang.replace('_', '-') === lang) || voices.find(v => v.lang.startsWith(lang.slice(0, 2)));
    if (voices.length && !v) return A.toast(iOS ? 'Manca la voce: Impostazioni › Accessibilità › Contenuti letti › Voci' : 'Manca la voce: Impostazioni di Sistema › Accessibilità › Contenuti letti › Voce di sistema › Gestisci voci');
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    speechSynthesis.resume();
    utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang; utter.rate = rate; if (v) utter.voice = v;
    utter.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') A.toast('Audio non riuscito: ' + e.error); };
    speechSynthesis.speak(utter);
    if (iOS && !localStorage.getItem('lingue-audio-hint')) { try { localStorage.setItem('lingue-audio-hint', '1'); } catch (e) {} A.toast('Non senti nulla? Togli il silenzioso dell\'iPhone'); }
  } catch (e) { A.toast('Audio non disponibile su questo browser'); }
}
// ---------- tempo di studio: max 60 s per azione, registrato nel tracker ----------
function timer(k, label) {
  let last = 0, acc = 0, lang = 'zh';
  const flush = () => { if (acc >= 0.5 * MIN) { A.addMinutes(lang, k, label, acc / MIN); acc = 0; } };
  return {
    tick(l) { const now = Date.now(); if (last) acc += Math.min(now - last, MIN); last = now; if (l && l !== lang) { flush(); lang = l; } },
    stop() { this.tick(); last = 0; flush(); }
  };
}
const T = { frasi: timer('frasi', 'Frasi e grammatica'), diario: timer('diario', 'Diario'), srs: timer('srs', 'Ripasso carte'), toni: timer('toni', 'Toni e pinyin'), scrittura: timer('scrittura', 'Caratteri a mano'), parlato: timer('parlato', 'Parlato') };
const stopAll = () => Object.values(T).forEach(t => t.stop());
document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); });
addEventListener('pagehide', stopAll);
addEventListener('view', e => { stopAll(); A.render(); if (e.detail === 'ripasso') startSession(); if (e.detail === 'pratica') openPractice(); });

// ---------- pianificazione (SM-2 semplificato, con passi di apprendimento) ----------
function sched(st, g, now) {
  const s = Object.assign({ ivl: 0, ease: 2.5, reps: 0, lapses: 0, step: 0, due: now }, st);
  s.reps++;
  const fuzz = d => d > 4 ? Math.round(d * (0.95 + Math.random() * 0.1)) : d;
  if (s.ivl === 0 || s.step > 0) {            // nuova o in (ri)apprendimento
    if (g === 0) { s.step = 1; s.due = now + MIN; }
    else if (g === 1) { s.step = Math.max(1, s.step); s.due = now + 6 * MIN; }
    else if (g === 2 && s.step < 2 && s.ivl === 0) { s.step = 2; s.due = now + 10 * MIN; }
    else { const d = g === 3 ? (s.ivl ? s.ivl + 2 : 4) : Math.max(1, s.ivl || 1); s.step = 0; s.ivl = d; s.due = now + d * DAY; }
  } else {                                    // ripasso
    if (g === 0) { s.lapses++; s.ease = Math.max(1.3, s.ease - 0.2); s.ivl = Math.max(1, Math.round(s.ivl * 0.3)); s.step = 1; s.due = now + 10 * MIN; }
    else if (g === 1) { s.ease = Math.max(1.3, s.ease - 0.15); s.ivl = fuzz(Math.max(s.ivl + 1, Math.round(s.ivl * 1.2))); s.due = now + s.ivl * DAY; }
    else if (g === 2) { s.ivl = fuzz(Math.max(s.ivl + 1, Math.round(s.ivl * s.ease))); s.due = now + s.ivl * DAY; }
    else { s.ease += 0.15; s.ivl = fuzz(Math.max(s.ivl + 2, Math.round(s.ivl * s.ease * 1.3))); s.due = now + s.ivl * DAY; }
  }
  return s;
}
const fmt = ms => { const m = ms / MIN; return m < 60 ? Math.round(m) + ' min' : m < 1440 ? Math.round(m / 60) + ' h' : Math.round(m / 1440) + ' g'; };

const BACKLOG = 40;
function dueCount(d, ahead = 20 * MIN) { const t = Date.now() + ahead; let n = 0; for (const c of d.cards) { const s = SR.cards[cid(d, c)]; if (s && s.due <= t) n++; } return n; }
function newLeft(d) {
  const td = A.ymd(new Date());
  if (SR.newDay.d !== td) SR.newDay = { d: td, n: {} };
  if (dueCount(d) >= BACKLOG) return 0;
  return Math.max(0, (+SR.set.newPerDay || 0) - (SR.newDay.n[d.id] || 0));
}
function counts(d) {
  const now = Date.now(), eod = new Date(); eod.setHours(23, 59, 59, 999);
  let due = 0, nw = 0, learned = 0, mature = 0, tomorrow = 0;
  for (const c of d.cards) {
    const s = SR.cards[cid(d, c)];
    if (!s) { nw++; continue; }
    if (s.due <= now + 20 * MIN) due++;
    else if (s.due <= eod.getTime() + DAY) tomorrow++;
    if (s.ivl >= 1) learned++;
    if (s.ivl >= 21) mature++;
  }
  return { due, nw, learned, mature, tomorrow, left: Math.min(nw, newLeft(d)) };
}
function nextCard(d) {
  const now = Date.now();
  let best = null;
  for (const c of d.cards) { const s = SR.cards[cid(d, c)]; if (s && s.due <= now && (!best || s.due < best.s.due)) best = { c, s }; }
  if (best) return best;
  if (newLeft(d) > 0) { const c = d.cards.find(c => !SR.cards[cid(d, c)]); if (c) return { c, s: null }; }
  for (const c of d.cards) { const s = SR.cards[cid(d, c)]; if (s && s.due <= now + 20 * MIN && (!best || s.due < best.s.due)) best = { c, s }; }
  return best;
}

// ---------- ripasso ----------
let cur = null, shown = false;
function deckOptions() {
  $('deck').innerHTML = decks().map(d => `<option value="${esc(d.id)}">${esc(A.L[d.lang]?.n || d.lang)}: ${esc(d.name)}</option>`).join('');
  $('deck').value = deck().id; $('dir').value = SR.set.dir; $('newday').value = SR.set.newPerDay;
}
function stats() {
  const d = deck(), k = counts(d);
  $('deckstats').innerHTML = [[k.due, 'da ripassare'], [k.left, 'nuove oggi'], [k.learned, 'imparate su ' + d.cards.length], [k.mature, 'consolidate (21+ giorni)']]
    .map(([n, t]) => `<div class="stat"><b>${n}</b><span>${t}</span></div>`).join('');
  $('deckstats').style.gridTemplateColumns = 'repeat(auto-fit,minmax(120px,1fr))';
}
function front(d, c) {
  const zh = d.lang === 'zh', dir = SR.set.dir;
  if (dir === 'listen') return `<p class="meta">Ascolta e prova a capire</p><div class="cardlinks"><button class="fill" data-say>Ascolta di nuovo</button></div>`;
  if (dir === 'produce') return `<div class="big lat">${esc(c[2])}</div><p class="meta">${zh ? 'Dillo ad alta voce e immagina i caratteri' : 'Dillo ad alta voce'}</p>`;
  return `<div class="big${zh ? '' : ' lat'}">${esc(c[0])}</div>`;
}
function back(d, c) {
  const zh = d.lang === 'zh';
  return `<div class="big${zh ? '' : ' lat'}">${esc(c[0])}</div>${c[1] ? `<div class="py">${esc(c[1])}</div>` : ''}<div class="mean">${esc(c[2])}</div>
  <div class="cardlinks"><button data-say>Ascolta</button>${zh ? [...c[0]].filter(ch => /\p{Script=Han}/u.test(ch)).map(ch => `<button data-write="${esc(ch)}">Scrivi ${esc(ch)}</button>`).join('') : ''}</div>`;
}
function show() {
  stats();
  const d = deck(); $('writer-box').hidden = true;
  cur = nextCard(d); shown = false; $('answer').hidden = true;
  if (!cur) {
    const k = counts(d), bl = dueCount(d) >= BACKLOG;
    $('card').innerHTML = bl ? `<h3>Pausa dalle carte nuove</h3><p class="meta">Hai ${dueCount(d)} carte in arretrato: le nuove tornano quando scendi sotto ${BACKLOG}.</p>` : `<h3>Finito per oggi</h3><p class="meta">${k.tomorrow ? k.tomorrow + ' carte tornano domani.' : 'Nessuna carta in scadenza.'} Puoi alzare le nuove al giorno se hai tempo, ma 10 è il ritmo sostenibile con 30 minuti.</p>`;
    T.srs.stop(); return;
  }
  $('card').innerHTML = front(d, cur.c) + `<div class="cardlinks"><button class="fill" id="reveal">Mostra risposta</button></div>`;
  if (SR.set.dir === 'listen') say(cur.c[0], d.tts || TTS[d.lang]);
}
function reveal() {
  if (!cur || shown) return; shown = true;
  const d = deck(); $('card').innerHTML = back(d, cur.c);
  if (SR.set.dir !== 'listen') say(cur.c[0], d.tts || TTS[d.lang]);
  const now = Date.now();
  [0, 1, 2, 3].forEach(g => { $('iv' + g).textContent = fmt(sched(cur.s, g, now).due - now); });
  $('answer').hidden = false;
}
function grade(g) {
  if (!cur || !shown) return;
  const d = deck(), id = cid(d, cur.c);
  if (!cur.s) { newLeft(d); SR.newDay.n[d.id] = (SR.newDay.n[d.id] || 0) + 1; }
  SR.cards[id] = sched(cur.s, g, Date.now());
  save(); T.srs.tick(d.lang); show();
}
function startSession() { deckOptions(); T.srs.tick(deck().lang); show(); }

$('card').addEventListener('click', e => {
  if (e.target.closest('#reveal')) return reveal();
  if (e.target.closest('[data-say]')) { const d = deck(); return say(cur.c[0], d.tts || TTS[d.lang]); }
  const w = e.target.closest('[data-write]'); if (w) { $('writer-box').hidden = false; quiz('writer', w.dataset.write, $('writer-msg')); }
});
$('answer').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) grade(+b.dataset.g); });
addEventListener('keydown', e => {
  if (location.hash !== '#ripasso' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === ' ' || e.key === 'Enter') { if (!shown) { e.preventDefault(); reveal(); } else { e.preventDefault(); grade(2); } }
  if (shown && '1234'.includes(e.key)) grade(+e.key - 1);
});
$('deck').addEventListener('change', e => { T.srs.stop(); SR.set.deck = e.target.value; save(); show(); });
$('dir').addEventListener('change', e => { SR.set.dir = e.target.value; save(); show(); });
$('newday').addEventListener('change', e => { SR.set.newPerDay = Math.max(0, Math.min(50, +e.target.value || 0)); save(); show(); });
$('f-imp').addEventListener('submit', e => {
  e.preventDefault();
  const rows = $('d-cards').value.split(/\r?\n/).map(r => r.split(r.includes('\t') ? '\t' : ';').map(x => x.trim())).filter(r => r[0]);
  if (!rows.length) return A.toast('Nessuna carta trovata');
  const cards = [], seen = new Set();
  for (const r of rows) { if (seen.has(r[0])) continue; seen.add(r[0]); cards.push([r[0].slice(0, 200), (r.length > 2 ? r[1] : '').slice(0, 200), (r.length > 2 ? r[2] : r[1] || '').slice(0, 300)]); }
  const lang = $('d-lang').value, id = 'u-' + A.uid();
  CUSTOM.push({ id, lang, name: $('d-name').value.trim().slice(0, 60), tts: TTS[lang], cards });
  SR.set.deck = id; save(); $('d-cards').value = ''; $('d-name').value = '';
  A.toast(`Mazzo creato con ${cards.length} carte`); deckOptions(); show();
});

// ---------- riepilogo in "Oggi" ----------
A.onRender.push(() => {
  const el = $('due-line'); if (!el) return;
  const parts = decks().map(d => { const k = counts(d); return k.due + k.left ? `${esc(d.name)}: ${k.due} da ripassare, ${k.left} nuove` : ''; }).filter(Boolean);
  el.innerHTML = parts.length ? `Carte di oggi · ${parts.join(' · ')} · <a href="#ripasso">Inizia il ripasso</a>` : 'Carte di oggi: tutto fatto.';
});

// ---------- toni ----------
const MARK = ['̄', '́', '̌', '̀'];
const tonesOf = py => [...py.normalize('NFD')].filter(ch => MARK.includes(ch)).map(ch => MARK.indexOf(ch) + 1);
function variant(py, tones) {
  let i = 0; return [...py.normalize('NFD')].map(ch => MARK.includes(ch) ? MARK[tones[i++] - 1] : ch).join('').normalize('NFC');
}
function tonePool() {
  const d = (window.DECKS || []).find(d => d.id === 'hsk1'); if (!d) return [];
  const ok = c => { const n = [...c[0]].length; return tonesOf(c[1]).length === n && n <= 3; };
  const all = d.cards.filter(ok), seen = all.filter(c => SR.cards[cid(d, c)]);
  return seen.length >= 8 ? seen : all;
}
let tq = null, tscore = { ok: 0, n: 0 };
function toneNext() {
  const pool = tonePool(); const c = pool[Math.floor(Math.random() * pool.length)];
  const t = tonesOf(c[1]), opts = new Set([variant(c[1], t)]);
  let guard = 0;
  while (opts.size < 4 && guard++ < 50) { const v = t.map(x => Math.random() < 0.6 ? x : 1 + Math.floor(Math.random() * 4)); if (v.join() !== t.join()) opts.add(variant(c[1], v)); }
  tq = { c, right: variant(c[1], t), opts: [...opts].sort(() => Math.random() - 0.5), done: false };
  $('tone-card').innerHTML = `<div class="cardlinks"><button class="fill" data-tsay>Ascolta</button><button data-tslow>Più lento</button></div><p class="meta">${[...c[0]].length} sillabe</p>`;
  $('tone-opts').innerHTML = tq.opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join('');
  setTimeout(() => say(c[0], 'zh-CN', 0.75), 150);
}
$('tone-card').addEventListener('click', e => {
  if (!tq) return;
  if (e.target.closest('[data-tsay]')) say(tq.c[0], 'zh-CN', 0.75);
  if (e.target.closest('[data-tslow]')) say(tq.c[0], 'zh-CN', 0.5);
  if (e.target.closest('[data-tnext]')) toneNext();
});
$('tone-opts').addEventListener('click', e => {
  const b = e.target.closest('[data-o]'); if (!b || !tq || tq.done) return;
  tq.done = true; T.toni.tick('zh'); tscore.n++;
  const ok = b.dataset.o === tq.right; if (ok) tscore.ok++;
  SR.toneHist = [...(SR.toneHist || []), ok ? 1 : 0].slice(-30); save(); A.render();
  document.querySelectorAll('#tone-opts button').forEach(x => { if (x.dataset.o === tq.right) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
  $('tone-card').innerHTML = `<div class="big">${esc(tq.c[0])}</div><div class="py">${esc(tq.c[1])} · toni ${tonesOf(tq.c[1]).join('-')}</div><div class="mean">${esc(tq.c[2])}</div>${/3,3/.test(tonesOf(tq.c[1]).join()) ? '<p class="meta">Due terzi toni di fila: il primo si pronuncia come un secondo tono.</p>' : ''}
   <div class="cardlinks"><button data-tsay>Riascolta</button><button class="fill" data-tnext>Prossima</button></div>`;
  $('tone-score').textContent = `Oggi: ${tscore.ok} giuste su ${tscore.n}. La voce del telefono a volte appiattisce i toni: se due opzioni ti sembrano uguali, fidati del pinyin e riascolta.`;
});

// ---------- scrittura (Hanzi Writer, dati dei tratti salvati nell'app) ----------
const writers = {};
const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : !!window.matchMedia?.('(prefers-color-scheme: dark)')?.matches; };
function quiz(el, ch, msg) {
  if (!window.HanziWriter) { msg.textContent = 'La scrittura si sta ancora caricando: riprova tra un attimo.'; return; }
  const box = $(el); box.innerHTML = '';
  const size = box.clientWidth || 280;
  const w = HanziWriter.create(el, ch, {
    width: size, height: size, padding: 12, showCharacter: false, showOutline: true, showHintAfterMisses: 3,
    strokeColor: dark() ? '#ecebf2' : '#14110f',
    outlineColor: '#9aa0b4', drawingColor: '#1d2bd8', highlightColor: '#d98a00',
    charDataLoader: (c, ok, fail) => fetch('vendor/hanzi/' + c + '.json').then(r => r.ok ? r.json() : Promise.reject())
      .catch(() => fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/' + c + '.json').then(r => r.json())).then(ok, fail)
  });
  writers[el] = w;
  msg.textContent = 'Scrivi con il dito o il mouse.';
  w.quiz({ onComplete: s => { msg.textContent = s.totalMistakes ? `Fatto, con ${s.totalMistakes} errori. Rifallo una volta.` : 'Perfetto, nessun errore.'; T.scrittura.tick('zh'); } });
}
let wq = null;
function writeNext() {
  const d = (window.DECKS || []).find(d => d.id === 'hsk1'); if (!d) return;
  const seen = d.cards.filter(c => SR.cards[cid(d, c)]), pool = (seen.length >= 5 ? seen : d.cards.slice(0, 20));
  const c = pool[Math.floor(Math.random() * pool.length)], chars = [...c[0]];
  const ch = chars[Math.floor(Math.random() * chars.length)];
  wq = { c, ch };
  $('w-card').innerHTML = `<div class="py">${esc(c[1])}</div><div class="mean">${esc(c[2])}</div><p class="meta">Carattere ${chars.indexOf(ch) + 1} di ${chars.length} in «${esc(c[0].replace(ch, '＿'))}»</p>`;
  quiz('w-draw', ch, $('w-score'));
  T.scrittura.tick('zh');
}
$('w-next').addEventListener('click', writeNext);
$('w-again').addEventListener('click', () => wq && quiz('w-draw', wq.ch, $('w-score')));
$('w-anim').addEventListener('click', () => { const w = writers['w-draw']; if (w) { w.cancelQuiz(); w.showCharacter(); w.animateCharacter({ onComplete: () => setTimeout(() => wq && quiz('w-draw', wq.ch, $('w-score')), 800) }); } });

// ---------- parlato ----------
const TOPICS = {
  es: ['¿Qué aplicación usas más cada día y por qué?', '¿La inteligencia artificial te ayuda o te preocupa?', 'Describe tu ordenador o tu móvil a alguien que no lo conoce.', '¿Cómo era tu vida en Australia?', 'Explica cómo funciona algo que sabes hacer bien.', '¿Qué tecnología cambiará más los próximos diez años?', 'Cuenta lo que hiciste el fin de semana pasado.', '¿Por qué estudias chino?', 'Recomienda un pódcast o una serie y explica por qué.', '¿Trabajar desde casa: ventajas y desventajas?', 'Describe tu rutina de la mañana.', '¿Qué harías con un año libre?'],
  de: ['Welche App benutzt du jeden Tag und warum?', 'Was denkst du über künstliche Intelligenz?', 'Beschreib deinen Arbeitstag.', 'Erzähl von deiner Zeit in Australien.', 'Welche Sprache lernst du gerade und wie?', 'Was hast du letztes Wochenende gemacht?', 'Homeoffice: Vor- und Nachteile.', 'Beschreib deine Stadt.'],
  zh: ['介绍一下你自己。', '你每天做什么？', '你喜欢什么？为什么？', '你的家人怎么样？', '你为什么学习汉语？', '说说你的手机和电脑。'],
  en: ['Explain a technology trend you find overrated.', 'Describe a product you would build with unlimited budget.', 'What did living in Australia teach you?', 'Summarise the last podcast episode you listened to.']
};
let rec = null, chunks = [], tick = null, left = 20, spItem = null;
const SPK = () => window.SPEAK || {};
const spLevel = l => SPK()[l] ? (SR.speak?.[l]?.lv || 1) : 4;
const spDef = l => (SPK()[l] || [])[spLevel(l) - 1] || { n: 4, name: 'Due minuti', sec: 120, items: null };
function topic() {
  const l = $('sp-lang').value, lv = spDef(l), hasLv = !!SPK()[l];
  $('sp-lv-wrap').hidden = !hasLv; if (hasLv) $('sp-lv').value = String(lv.n);
  $('sp-title').textContent = hasLv ? `Parlato · livello ${lv.n}: ${lv.name}` : 'Monologo di 2 minuti';
  $('sp-intro').textContent = lv.n === 1 ? 'Ascolta la domanda e la risposta modello, ripetila 2 volte ad alta voce, poi registra la tua risposta: basta UNA frase.'
    : lv.n === 2 ? 'Tre frasi, una per ogni inizio già pronto. Va benissimo fermarsi tra una frase e l\'altra.'
    : lv.n === 3 ? 'Un minuto, seguendo i 4 spunti in ordine. Se manca una parola, girale intorno o dilla in italiano e vai avanti.'
    : 'Parla 2 minuti senza fermarti, poi riascoltati e dai un voto.';
  const items = lv.items || (TOPICS[l] || []).map(q => ({ q }));
  let it = items[Math.floor(Math.random() * items.length)]; if (items.length > 1) for (let k = 0; k < 5 && it === spItem; k++) it = items[Math.floor(Math.random() * items.length)];
  spItem = it;
  $('sp-topic').innerHTML = `<div class="mean" style="font-size:22px">${esc(it.q)}</div>${it.it ? `<p class="meta" style="margin:0">${esc(it.it)}</p>` : ''}
   <div class="cardlinks"><button data-tts="${esc(it.q)}">Ascolta la domanda</button>${it.a ? `<button data-tts="${esc(it.a)}">Ascolta la risposta modello</button>` : ''}</div>
   ${it.a ? `<details style="text-align:left"><summary>Vedi la risposta modello</summary><p style="font-size:19px;margin:6px 0">${esc(it.a)}</p><p class="meta" style="margin:0">Schema: ${esc(it.tpl)}</p></details>` : ''}
   ${it.s ? `<ol style="text-align:left;margin:4px 0 0;padding-left:22px;font-size:17px">${it.s.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}`;
  left = lv.sec; clock(); $('sp-audio').hidden = true; $('sp-rate').hidden = true; $('sp-up').hidden = true;
}
$('sp-new').addEventListener('click', topic);
$('sp-lang').addEventListener('change', topic);
$('sp-lv').addEventListener('change', e => { const l = $('sp-lang').value; SR.speak = SR.speak || {}; SR.speak[l] = { lv: +e.target.value, hist: [] }; save(); topic(); A.render(); });
$('sp-topic').addEventListener('click', e => { const b = e.target.closest('[data-tts]'); if (b) say(b.dataset.tts, TTS[$('sp-lang').value]); });
$('sp-up').addEventListener('click', e => { if (e.target.closest('[data-lvup]')) { const l = $('sp-lang').value; SR.speak[l] = { lv: Math.min(4, spLevel(l) + 1), hist: [] }; save(); topic(); A.render(); A.toast('Livello aumentato'); } });
const clock = () => { $('sp-time').textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); };
async function startRec() {
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) { A.toast('Microfono non disponibile: parla comunque con il timer'); stream = null; }
  chunks = []; left = spDef($('sp-lang').value).sec; clock(); $('sp-audio').hidden = true; $('sp-rate').hidden = true;
  if (stream && window.MediaRecorder) {
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); const a = $('sp-audio'); a.src = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); a.hidden = false; };
    rec.start();
  }
  $('sp-rec').textContent = 'Stop'; T.parlato.tick($('sp-lang').value);
  tick = setInterval(() => { left--; clock(); if (left % 30 === 0) T.parlato.tick($('sp-lang').value); if (left <= 0) stopRec(); }, 1000);
}
function stopRec() {
  clearInterval(tick); tick = null;
  if (rec && rec.state !== 'inactive') rec.stop(); rec = null;
  $('sp-rec').textContent = 'Registra'; $('sp-rate').hidden = false; T.parlato.tick($('sp-lang').value); T.parlato.stop();
}
$('sp-rec').addEventListener('click', () => tick ? stopRec() : startRec());
$('sp-rate').addEventListener('click', e => {
  const b = e.target.closest('[data-r]'); if (!b) return;
  const l = $('sp-lang').value, lv = spDef(l), r = +b.dataset.r;
  A.addTest({ l, n: SPK()[l] ? `Parlato livello ${lv.n}` : 'Monologo 2 minuti', s: r + '/5', o: spItem?.q || '' });
  $('sp-rate').hidden = true; A.toast('Voto salvato nei Test');
  if (SPK()[l]) {
    SR.speak = SR.speak || {}; const st = SR.speak[l] || { lv: 1, hist: [] }; st.hist = [...(st.hist || []), r].slice(-5); SR.speak[l] = st; save();
    const last = st.hist.slice(-3);
    if (lv.n < 4 && last.length === 3 && last.every(x => x >= 4)) { $('sp-up').innerHTML = `<p>Le ultime 3 volte ti sei dato 4 o 5. Pronto per il livello ${lv.n + 1}?</p><div class="row"><button class="fill" data-lvup>Sì, passa al livello ${lv.n + 1}</button></div>`; $('sp-up').hidden = false; }
    else if (lv.n > 1 && last.length === 3 && last.every(x => x <= 2)) { $('sp-up').innerHTML = `<p>Sembra ancora faticoso: puoi tornare al livello ${lv.n - 1} dal menu Livello. Nessun problema, si sale quando è facile.</p>`; $('sp-up').hidden = false; }
  }
});

// ---------- frasi e grammatica ----------
const G = () => window.GRAMMAR || [];
const gkey = (p, i) => p.id + ':' + i;
const norm = (x, lang) => { let t = String(x).toLowerCase().normalize('NFC').replace(/[\s.,!?¿¡;:'"«»“”。，！？、：；（）()\-]/g, ''); return t; };
const plain = t => t.split(' ').join('').replace(/\s+([,.?!])/g, '$1');
function gState(p) {
  const now = Date.now(); let seen = 0, due = 0, ok = 0;
  p.q.forEach((q, i) => { const s = SR.gram?.[gkey(p, i)]; if (s) { seen++; if (s.due <= now) due++; if (s.ivl >= 1) ok++; } });
  return { seen, due, ok, n: p.q.length };
}
function gDueAll(lang) { const now = Date.now(), out = []; G().filter(p => p.lang === lang).forEach(p => p.q.forEach((q, i) => { const s = SR.gram?.[gkey(p, i)]; if (s && s.due <= now) out.push({ p, i }); })); return out; }
function gList() {
  const lang = $('g-lang').value, pts = G().filter(p => p.lang === lang);
  const rec = pts.find(p => { const st = gState(p); return st.seen < st.n || st.due; });
  const due = gDueAll(lang).length;
  $('g-sum').textContent = due ? `${due} frasi da ripassare.` : 'Nessuna frase in scadenza. Prosegui con il punto consigliato.';
  $('g-review').hidden = !due;
  $('g-list').innerHTML = pts.map(p => { const st = gState(p); return `<div class="gp"><div><h3>${esc(p.t)}${p === rec ? '<span class="tag">consigliato</span>' : ''}</h3><p>${st.ok}/${st.n} frasi imparate${st.due ? ` · ${st.due} da ripassare` : ''}</p></div><button data-gp="${esc(p.id)}"${p === rec ? ' class="fill"' : ''}>${st.seen ? 'Continua' : 'Inizia'}</button></div>`; }).join('');
  $('g-list').hidden = false; $('g-point').hidden = true; $('g-sum').hidden = false; $('g-lang').closest('.row').hidden = false;
}
let gs = null; // sessione: {p, queue:[i], cur, mode, built}
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } if (b.length > 1 && b.join() === a.join()) [b[0], b[1]] = [b[1], b[0]]; return b; };
function gOpen(p, queue, review) {
  gs = { p, queue, review, done: 0, okN: 0 };
  $('g-list').hidden = true; $('g-point').hidden = false; $('g-sum').hidden = true; $('g-lang').closest('.row').hidden = true;
  const lang = p.lang;
  $('g-point').innerHTML = `<div class="row" style="justify-content:space-between;margin-top:12px"><button id="g-back">‹ Tutti i punti</button><span class="meta" id="g-prog"></span></div>
   ${review ? '<h2>Ripasso delle frasi</h2>' : `<h2>${esc(p.t)}</h2><div class="expl"><p>${esc(p.x)}</p><div class="exs">${p.ex.map(e => `<div><b>${esc(e[0])}</b>${e[1] ? `<span class="py" style="font-size:16px">${esc(e[1])}</span>` : ''}<span class="meta" style="margin:0">${esc(e[2])}</span><button class="ghost" data-gsay="${esc(e[0])}" data-gl="${lang}" style="min-height:36px;padding:4px 10px">Ascolta</button></div>`).join('')}</div></div>`}
   <div id="g-ex"></div>`;
  gNext();
}
function gNext() {
  if (!gs.queue.length) {
    $('g-ex').innerHTML = `<div class="card"><h3>Fatto: ${gs.okN} giuste su ${gs.done}</h3><p class="meta">Le frasi sbagliate tornano presto nel ripasso. ${gs.review ? '' : 'Domani continua con il punto consigliato.'}</p><div class="cardlinks"><button class="fill" id="g-back2">Tutti i punti</button></div></div>`;
    T.frasi.stop(); return;
  }
  const item = gs.queue[0], p = item.p || gs.p, i = item.i ?? item, q = p.q[i], zh = p.lang === 'zh';
  const s = SR.gram?.[gkey(p, i)];
  gs.cur = { p, i, q }; gs.built = [];
  gs.mode = zh && (!s || s.ivl < 3) ? 'order' : 'type';  // cinese: prima riordina, poi scrivi
  $('g-prog').textContent = `${gs.done + 1} di ${gs.done + gs.queue.length}`;
  $('g-ex').innerHTML = `<div class="card" style="min-height:0"><p class="meta">${gs.review ? esc(p.t) + ' · ' : ''}${gs.mode === 'order' ? 'Metti in ordine le parole' : (zh ? 'Scrivi in cinese (caratteri o pinyin con la tastiera cinese)' : 'Traduci')}</p><div class="mean" style="font-size:21px">${esc(q.it)}</div></div>
   ${gs.mode === 'order' ? `<div class="tok built" id="g-built"></div><div class="tok" id="g-pool">${shuffle(q.t.split(' ').filter(w => w !== '，')).map((w, k) => `<button data-tk="${k}">${esc(w)}</button>`).join('')}</div>`
     : `<input id="g-in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${p.lang}" placeholder="La tua frase">`}
   <div class="row" style="margin-top:10px"><button class="fill" id="g-check">Controlla</button><button class="ghost" id="g-skip">Non lo so</button></div><div id="g-res"></div>`;
  if (gs.mode === 'type') setTimeout(() => $('g-in')?.focus(), 50);
  T.frasi.tick(p.lang);
}
function gCheck(skip) {
  if (!gs?.cur || gs.cur.checked) return;
  const { p, i, q } = gs.cur, zh = p.lang === 'zh';
  const ans = skip ? '' : gs.mode === 'order' ? gs.built.map(b => b.w).join('') : ($('g-in').value || '');
  const sols = [q.t, ...(q.alt || [])];
  const ok = !!ans && sols.some(x => norm(zh ? plain(x) : x) === norm(ans));
  gs.cur.checked = true; T.frasi.tick(p.lang);
  const model = zh ? plain(q.t) + '。' : q.t;
  $('g-res').innerHTML = `<div class="verdict ${ok ? 'ok' : 'no'}"><b>${ok ? 'Giusto!' : skip ? 'Ecco la soluzione' : 'Non coincide con la soluzione modello'}</b>
   ${!ok && ans ? `<p style="margin:6px 0">Tu: ${esc(ans)}</p>` : ''}<p style="margin:6px 0;font-size:19px">${esc(model)}</p>${q.py ? `<p class="py" style="font-size:16px;margin:0">${esc(q.py)}</p>` : ''}
   ${q.alt?.length ? `<p class="meta">Accettate anche: ${q.alt.map(a => esc(zh ? plain(a) : a)).join(' · ')}</p>` : ''}
   <div class="row" style="margin-top:8px"><button data-gsay="${esc(zh ? plain(q.t) : q.t)}" data-gl="${p.lang}">Ascolta</button>
   ${ok ? `<button class="fill" data-gg="2">Avanti</button><button data-gg="3">Facile</button>` : `${ans ? '<button data-gg="2">Il mio era giusto</button>' : ''}<button class="fill" data-gg="0">Avanti (la rivedo)</button>`}</div></div>`;
  $('g-check').hidden = true; $('g-skip').hidden = true;
  say(zh ? plain(q.t) : q.t, TTS[p.lang]);
}
function gGrade(g) {
  const { p, i } = gs.cur; SR.gram = SR.gram || {};
  SR.gram[gkey(p, i)] = sched(SR.gram[gkey(p, i)], g, Date.now()); save();
  gs.done++; if (g >= 2) gs.okN++;
  const head = gs.queue.shift(); if (g === 0) gs.queue.push(head);  // la sbagliata torna in fondo alla sessione
  gNext(); A.render();
}
$('g-lang').addEventListener('change', gList);
$('g-review').addEventListener('click', () => { const l = gDueAll($('g-lang').value); if (l.length) gOpen(l[0].p, l.slice(0, 15), true); });
$('g-list').addEventListener('click', e => { const b = e.target.closest('[data-gp]'); if (!b) return; const p = G().find(x => x.id === b.dataset.gp);
  const now = Date.now(); const q = p.q.map((_, i) => i).filter(i => { const s = SR.gram?.[gkey(p, i)]; return !s || s.due <= now; });
  gOpen(p, q.length ? q : p.q.map((_, i) => i), false); });
$('g-point').addEventListener('click', e => {
  const t = e.target;
  if (t.closest('#g-back') || t.closest('#g-back2')) { T.frasi.stop(); return gList(); }
  if (t.closest('[data-gsay]')) { const b = t.closest('[data-gsay]'); return say(b.dataset.gsay, TTS[b.dataset.gl]); }
  if (t.closest('#g-check')) return gCheck(false);
  if (t.closest('#g-skip')) return gCheck(true);
  const g = t.closest('[data-gg]'); if (g) return gGrade(+g.dataset.gg);
  const tk = t.closest('#g-pool [data-tk]'); if (tk && !gs.cur.checked) { gs.built.push({ w: tk.textContent, el: tk }); tk.remove(); $('g-built').append(tk); return; }
  const bk = t.closest('#g-built [data-tk]'); if (bk && !gs.cur.checked) { gs.built = gs.built.filter(x => x.el !== bk); bk.remove(); $('g-pool').append(bk); }
});
$('g-point').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'g-in') { e.preventDefault(); gCheck(false); } });

// ---------- diario ----------
let dwTopic = '';
function dwRender() {
  const l = $('dw-lang').value, t = (window.WRITING || {})[l] || [];
  if (!dwTopic || !t.includes(dwTopic)) dwTopic = t[Math.floor(Math.random() * t.length)] || '';
  $('dw-topic').innerHTML = `<div class="mean">${esc(dwTopic)}</div>`;
  $('dw-check').innerHTML = `<div class="chk"><p class="meta" style="margin:10px 0 4px">Prima di salvare, controlla:</p>${((window.WRITING_CHECK || {})[l] || []).map((c, i) => `<label><input type="checkbox" id="dwc-${i}">${esc(c)}</label>`).join('')}</div>`;
  const list = (SR.diary || []).slice().reverse().slice(0, 10);
  $('dw-list').innerHTML = list.length ? list.map(d => `<div class="diary"><p class="meta">${esc(d.d)} · ${esc(A.L[d.l]?.n || d.l)} · ${esc(d.p)}</p><p>${esc(d.x)}</p></div>`).join('') : '<p class="meta">Ancora nessun testo.</p>';
}
$('dw-lang').addEventListener('change', () => { dwTopic = ''; dwRender(); });
$('dw-new').addEventListener('click', () => { const t = WRITING[$('dw-lang').value]; let n = dwTopic; for (let k = 0; k < 10 && n === dwTopic; k++) n = t[Math.floor(Math.random() * t.length)]; dwTopic = n; dwRender(); });
$('dw-text').addEventListener('input', () => T.diario.tick($('dw-lang').value));
$('dw-save').addEventListener('click', () => {
  const x = $('dw-text').value.trim(); if (!x) return A.toast('Scrivi qualcosa prima di salvare');
  SR.diary = [...(SR.diary || []), { d: A.ymd(new Date()), l: $('dw-lang').value, p: dwTopic, x: x.slice(0, 5000) }]; save();
  T.diario.tick($('dw-lang').value); T.diario.stop(); $('dw-text').value = ''; A.toast('Salvato. Ora incollalo su HelloTalk per le correzioni'); dwRender();
});
$('dw-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('dw-text').value); A.toast('Testo copiato'); } catch (e) { A.toast('Copia non riuscita: seleziona il testo e copia'); } });

// ---------- pratica: selettore ----------
let pmode = 'frasi';
function openPractice() {
  if (window._pmode) { pmode = window._pmode; window._pmode = null; }
  for (const m of ['frasi', 'toni', 'scrittura', 'parlato', 'diario']) $('p-' + m).hidden = m !== pmode;
  document.querySelectorAll('#pmode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === pmode));
  if (pmode === 'toni' && !tq) toneNext();
  if (pmode === 'scrittura' && !wq) setTimeout(writeNext, 50);
  if (pmode === 'parlato' && !$('sp-topic').innerHTML) topic();
  if (pmode === 'frasi' && $('g-point').hidden) gList();
  if (pmode === 'diario') dwRender();
}
$('pmode').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; stopAll(); pmode = b.dataset.p; openPractice(); });

// ---------- backup ----------
window.STUDY = {
  rec: lang => { const p = G().filter(p => p.lang === lang).find(p => { const st = gState(p); return st.seen < st.n || st.due; }); return p ? p.t : ''; },
  speakLevel: l => spLevel(l),
  ctx: () => {
    const zh = decks().filter(d => d.lang === 'zh'); const h = SR.toneHist || [];
    return { backlog: BACKLOG, zhDue: zh.reduce((s, d) => s + dueCount(d), 0), zhNew: zh.reduce((s, d) => s + counts(d).left, 0),
      zhSeen: zh.some(d => d.cards.some(c => SR.cards[cid(d, c)])), toneN: h.length, gramDue: ['zh','es','de'].reduce((s, l) => s + gDueAll(l).length, 0), gramDueZh: gDueAll('zh').length, toneAcc: h.length ? h.reduce((a, b) => a + b, 0) / h.length : 1 };
  },
  export: () => ({ srs: SR, decks: CUSTOM }),
  import: x => { if (x && typeof x === 'object') { if (x.srs && x.srs.cards) SR = Object.assign(SR, x.srs); if (Array.isArray(x.decks)) { const ids = new Set(CUSTOM.map(d => d.id)); x.decks.forEach(d => { if (d && d.id && Array.isArray(d.cards) && !ids.has(d.id)) CUSTOM.push(d); }); } save(); deckOptions(); A.render(); } }
};

deckOptions();
A.render();
if (location.hash === '#ripasso') startSession();
if (location.hash === '#pratica' || window._pmode) openPractice();
}
