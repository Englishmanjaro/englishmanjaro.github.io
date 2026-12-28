// The page works: hide the «opened in preview» notice (iOS Quick Look never runs scripts).
document.getElementById('nojs')?.remove();
// «Englishmanjaro» — app logic.
LEVELS.forEach((l, i) => { l.i = i; l.topics.forEach(t => { t.level = l; }); });
const ALL = LEVELS.flatMap(l => l.topics);
const byId = id => ALL.find(t => t.id === id);
const lvById = id => LEVELS.find(l => l.id === id);
const mid = l => (l.hours[0] + l.hours[1]) / 2;

/* ── State ── */
const KEY = TEACHER ? 'grammar-summit-teacher' : 'grammar-summit-v2';
const fresh = () => ({ name: '', unlocked: TEACHER ? LEVELS.length - 1 : 0, pass: {}, vocab: {}, vt: {}, done: [], intro: false, met: {}, vmiss: {} });
let me = fresh();
try { me = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
// Topics were merged / split on 2026-12-02: carry old ticks over to the new ids.
const RENAMED = { 'a1-psq': ['a1-ps'], 'a2-pastq': ['a2-past'], 'a1-art': ['a1-a', 'a1-the'] };
const migrateDone = st => { st.done = [...new Set(st.done.flatMap(id => RENAMED[id] || [id]))]; return st; };
migrateDone(me);
if (TEACHER) me.unlocked = LEVELS.length - 1;
let viewing = null;               // a student's progress the teacher is looking at (read-only)
const S = () => viewing || me;
const ro = () => !!viewing;
const isDone = id => S().done.includes(id);
function save() { if (ro()) return; try { localStorage.setItem(KEY, JSON.stringify(me)); } catch (e) {} }

function levelState(l) {
  const s = S();
  if (l.i > s.unlocked) return 'locked';
  if (s.pass[l.id] && s.vocab[l.id]) return 'full';
  if (s.pass[l.id]) return 'passed';
  return 'open';
}
// steps inside a camp: earlier camps and the teacher's map are fully open
function stepOpen(l, k) {
  const s = S();
  if (TEACHER && !ro() || s.allSteps || l.i < s.unlocked || k === 0) return true;
  return l.steps.slice(0, k).every(st => st.topics.every(t => s.done.includes(t.id)));
}
const topicOpen = t => levelState(t.level) !== 'locked' && stepOpen(t.level, t.step);
function lvlProgress(l) { const n = l.topics.filter(t => isDone(t.id)).length; return { n, total: l.topics.length, p: n / l.topics.length }; }

/* ── Small helpers ── */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim();
const blankify = s => s.replace(/___/g, '<span class="blank"></span>');
const shuffle = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const shuffled = arr => shuffle(arr.length).map(i => arr[i]);
const bandColor = b => `var(--band-${b})`;
const round10 = n => Math.round(n / 10) * 10;
const need = n => Math.ceil(PASS_MARK * n - 1e-9);
const plural = (n, one, few, many) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; };
function fnv(str) { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const LOOKALIKE = { 'А':'A','В':'B','С':'C','Е':'E','Н':'H','К':'K','М':'M','О':'O','Р':'P','Т':'T','Х':'X','У':'Y' };
const normCode = s => s.toUpperCase().replace(/[А-ЯЁ]/g, c => LOOKALIKE[c] || c).replace(/[^A-Z0-9]/g, '');
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Overlay (topic sheet, challenge, dialogs) ── */
const overlay = $('#overlay'), sheet = $('#sheet');
let lastFocus = null, onClose = null;
function openSheet(html, opts = {}) {
  if (overlay.hidden) lastFocus = document.activeElement;
  sheet.className = 'sheet' + (opts.cls ? ' ' + opts.cls : '');
  sheet.innerHTML = (opts.noClose ? '' : '<button class="close" type="button" aria-label="Закрыть">×</button>') + html;
  const c = sheet.querySelector('.close'); if (c) c.onclick = closeSheet;
  onClose = opts.onClose || null;
  overlay.hidden = false; document.body.classList.add('sheet-open');
  sheet.scrollTop = 0;
  (sheet.querySelector('[autofocus]') || c || sheet).focus();
}
function closeSheet() {
  if (overlay.hidden) return;
  overlay.hidden = true; document.body.classList.remove('sheet-open');
  const f = onClose; onClose = null; if (f) f();
  lastFocus?.focus?.();
}
overlay.addEventListener('click', e => { if (e.target === overlay && sheet.querySelector('.close')) closeSheet(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !overlay.hidden && sheet.querySelector('.close')) closeSheet(); });

function mascotSay(m, title, text, btn = 'Дальше', after, party) {
  openSheet(`<div class="say ${party ? 'party' : ''}">${m.svg}<div class="bubble"><h3>${title}</h3><p>${text}</p></div></div>
    <div class="actions"><span style="flex:1"></span><button class="btn primary" type="button" id="sayOk" autofocus>${btn}</button></div>`, { cls: 'narrow', onClose: after });
  $('#sayOk').onclick = closeSheet;
  if (party) celebrate();
}

/* ── Confetti salute ── */
function celebrate() {
  if (reduceMotion()) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  const colors = ['#E0951C', '#F2B245', '#3B9567', '#5CC08D', '#2D6FB5', '#7FA8E0', '#7558BE', '#E59A9A', '#F6C690'];
  for (let i = 0; i < 160; i++) {
    const s = document.createElement('i');
    const x = Math.random() * 100, drift = (Math.random() - .5) * 40;
    s.style.cssText = `left:${x}vw;background:${colors[i % colors.length]};--drift:${drift}vw;--rot:${Math.random() * 720 - 360}deg;animation-delay:${Math.random() * .6}s;animation-duration:${2.4 + Math.random() * 1.8}s;width:${6 + Math.random() * 6}px;height:${8 + Math.random() * 10}px;border-radius:${Math.random() > .6 ? '50%' : '2px'}`;
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 5200);
}

/* ── Map ── */
const NS = 'http://www.w3.org/2000/svg';
const C = 2 * Math.PI * 30;
const SEGMENTS = ['M180,505 Q370,505 560,455', 'M560,455 Q430,425 300,385', 'M300,385 Q470,355 640,300', 'M640,300 Q560,262 460,222', 'M460,222 Q505,170 520,112'];
let current = null;
// Desktop: camps stand on the painted trail of the picture (image px × 1000/1648, minus the cropped top); the phone keeps the drawn mountain.
const ART_POS = { a1: [331, 517, [42, 0, 'start']], a2: [661, 409, [-42, 0, 'end']], b1: [405, 323, [-42, 0, 'end']],
  b2: [631, 228, [42, 0, 'start']], c1: [493, 166, [-42, 0, 'end']], c2: [527, 68, [42, 2, 'start']] };
LEVELS.forEach(l => { l.home = [l.x, l.y, l.lab]; });
// Phone: camps on the trail of the tall painted mountain (map units: picture px × 610/941, sky above y=400 cropped).
const ART_POS_PHONE = { a1: [367, 761, [40, 0, 'start']], a2: [103, 657, [40, 6, 'start']], b1: [494, 527, [-40, 0, 'end']],
  b2: [199, 405, [40, 0, 'start']], c1: [437, 291, [-40, 0, 'end']], c2: [295, 201, [40, -4, 'start']] };
const artMap = () => PHONE.matches ? typeof MAP_ART_PHONE !== 'undefined' : typeof MAP_ART !== 'undefined';
const artPhone = () => PHONE.matches && artMap();
const ART = () => artPhone() ? { pos: ART_POS_PHONE, trail: ART_TRAIL_PHONE, at: ART_TRAIL_AT_PHONE, img: MAP_ART_PHONE, box: [610, 825] }
  : { pos: ART_POS, trail: ART_TRAIL, at: ART_TRAIL_AT, img: MAP_ART, box: [1000, 560] };
// a soft line through the points (Catmull-Rom turned into Bézier curves)
function smoothPath(p) {
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)},${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)},${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]},${c[1]}`;
  }
  return d;
}
function placeCamps() {
  const art = artMap(); $('#map').classList.toggle('art', art);
  if (art) {
    const a = ART(), im = $('#mapArt');
    if (im.getAttribute('href') !== a.img) { im.setAttribute('href', a.img); im.setAttribute('width', a.box[0]); im.setAttribute('height', a.box[1]); }
  }
  LEVELS.forEach(l => { [l.x, l.y, l.lab] = art ? ART().pos[l.id] : l.home; });
}

// Phone layout of camp labels: bigger text needs its own places so labels never overlap.
const LAB_PHONE = { a1: [42, 14, 'start'], a2: [-42, 0, 'end'], b1: [42, 0, 'start'], b2: [-42, 0, 'end'], c1: [-42, 0, 'end'], c2: [42, 4, 'start'] };
// …and the «… здесь» pin goes above or below the camp, wherever no label stands.
const PIN_ABOVE_PHONE = { a1: true, b1: true, c1: true };
const PIN_ABOVE_ART_PHONE = { a2: true, b2: true, c2: true };
const PIN_SHIFT_PHONE = { a1: 22 }; // A1 sits at the left edge of the cropped map: move its pin right
function renderCamps() {
  placeCamps();
  const s = S();
  const showWalk = s.unlocked > 0 && (!TEACHER || ro());
  $('#walked').innerHTML = !showWalk ? '' : artMap() ? `<path d="${smoothPath(ART().trail.slice(0, ART().at[s.unlocked] + 1))}"/>`
    : SEGMENTS.map((d, i) => i < s.unlocked ? `<path d="${d}"/>` : '').join('');
  const g = $('#camps'); g.innerHTML = '';
  const labels = [];
  LEVELS.forEach(l => {
    const st = levelState(l), { p } = lvlProgress(l);
    const el = document.createElementNS(NS, 'g');
    el.setAttribute('class', `camp ${st}` + (l.id === current ? ' active' : ''));
    el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button');
    const stTxt = { locked: 'закрыт', open: `тем пройдено ${Math.round(p * 100)}%`, passed: 'перевал взят', full: 'лагерь покорён' }[st];
    el.setAttribute('aria-label', `Лагерь ${l.code}, ${l.camp}: ${stTxt}`);
    const flag = st === 'passed' || st === 'full'
      ? `<g class="campflag ${st}"><line x1="${l.x + 16}" y1="${l.y - 18}" x2="${l.x + 16}" y2="${l.y - 50}"/><polygon points="${l.x + 16},${l.y - 50} ${l.x + 40},${l.y - 43} ${l.x + 16},${l.y - 36}"/></g>` : '';
    const lock = st === 'locked'
      ? `<g class="lock"><rect x="${l.x - 8}" y="${l.y - 3}" width="16" height="12" rx="2"/><path d="M${l.x - 5} ${l.y - 3} v-4 a5 5 0 0 1 10 0 v4" /></g>` : '';
    const phone = PHONE.matches, [dx, dy, anchor] = phone && !artPhone() ? LAB_PHONE[l.id] : l.lab, lx = l.x + dx, ly = l.y + dy;
    el.innerHTML = `<circle class="ring-bg" cx="${l.x}" cy="${l.y}" r="30"/>
      ${st === 'locked' ? '' : `<circle class="ring" cx="${l.x}" cy="${l.y}" r="30" stroke="${bandColor(l.band)}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" transform="rotate(-90 ${l.x} ${l.y})" style="opacity:${p ? 1 : 0}"/>`}
      <circle class="base" cx="${l.x}" cy="${l.y}" r="24"/>
      ${st === 'locked' ? '' : `<text class="code" x="${l.x}" y="${l.y}">${l.code}</text>`}${lock}${flag}
      <g class="lab"><rect rx="9"/>
        <text class="cname" x="${lx}" y="${ly - (phone ? 5 : 3)}" text-anchor="${anchor}">${l.code} · ${l.camp}</text>
        <text class="hrs" x="${lx}" y="${ly + (phone ? 17 : 14)}" text-anchor="${anchor}">≈ ${round10(mid(l))} ч с нуля</text></g>`;
    el.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.cave-badge')) { select(l.id); openCave(l); } else campClick(l.id); });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); campClick(l.id); } });
    g.appendChild(el);
    labels.push(el.querySelector('.lab'));
  });
  fitLabels(labels);
  // climber pin
  if (TEACHER && !ro()) { $('#climber').innerHTML = ''; return; }
  let label = (s.name || 'Вы') + ' здесь';
  if (PHONE.matches && label.length > 11) label = ro() ? 'здесь' : 'Вы здесь'; // long names don't fit the phone map
  const c = LEVELS[s.unlocked];
  const w = Math.max(70, label.length * 7.6 + 22);
  const up = artPhone() ? PIN_ABOVE_ART_PHONE[c.id] : PHONE.matches ? PIN_ABOVE_PHONE[c.id] : artMap() ? c.id === 'c2' || c.id === 'a1' : c.id === 'b1'; // on desktop B1's pin would touch the A1 label
  const sh = up && !artPhone() ? (PIN_SHIFT_PHONE[c.id] || 0) : 0;
  const k = PHONE.matches ? 1.4 : 1;
  const at = up ? `translate(${c.x + sh * k},${c.y - (PHONE.matches ? 44 : 38)}) scale(${k})` : `translate(${c.x},${Math.min(c.y + 42, artPhone() ? 790 : 534)})${PHONE.matches ? ' scale(1.4)' : ''}`;
  $('#climber').innerHTML = `<g transform="${at}">
    ${up ? `<polygon points="${-sh - 7},0 ${-sh + 7},0 ${-sh},8" class="pin"/><rect x="${-w / 2}" y="-24" width="${w}" height="24" rx="12" class="pin"/>
    <text x="0" y="-7.5" text-anchor="middle">${esc(label)}</text>`
      : `<polygon points="-7,0 7,0 0,-8" class="pin"/><rect x="${-w / 2}" y="0" width="${w}" height="24" rx="12" class="pin"/>
    <text x="0" y="16.5" text-anchor="middle">${esc(label)}</text>`}</g>`;
}
function caveBadge(l, s) {
  const [dx, dy] = CAVE_POS[l.id], open = !!s.vocab[l.id];
  return `<g class="cave-badge${open ? ' open' : ''}" transform="translate(${l.x + dx} ${l.y + dy}) scale(1.2)"><title>Пещера ${l.code}${open ? ': сундук открыт' : ' — нажмите, чтобы войти'}</title>
    <ellipse class="cv-shadow" cx="0" cy="13" rx="21" ry="3.5"/>
    <path class="cv-rock" d="M-20 13 Q-21 -2 -11 -10 Q-4 -16 4 -14 Q14 -13 18 -4 Q22 4 20 13Z"/>
    <path class="cv-rock2" d="M4 -14 Q14 -13 18 -4 Q22 4 20 13 H11 Q14 0 4 -14Z"/>
    <path class="cv-mouth" d="M-10 13 V4 Q-10 -5 0 -5 Q10 -5 10 4 V13Z"/>
    <path class="cv-glow" d="M-7 13 V6 Q-7 -1 0 -1 Q7 -1 7 6 V13Z"/>
    <path class="cv-gem" d="M-3 8 l2.5 -3 2.5 3 -2.5 3.5Z"/><circle class="cv-gem" cx="4" cy="10" r="1.6"/><circle class="cv-gem" cx="-6" cy="11" r="1.2"/>
    <path class="cv-sparkle" d="M13 -16 v6 M10 -13 h6"/></g>`;
}
// size each label's plate to its text, so labels read cleanly over rock and trail
function fitLabels(labels) {
  labels.forEach(lab => {
    try {
      const t = [...lab.querySelectorAll('text')].map(x => x.getBBox());
      if (!t[0].width) return;
      const x1 = Math.min(...t.map(b => b.x)), y1 = Math.min(...t.map(b => b.y));
      const x2 = Math.max(...t.map(b => b.x + b.width)), y2 = Math.max(...t.map(b => b.y + b.height));
      const r = lab.querySelector('rect');
      r.setAttribute('x', x1 - 9); r.setAttribute('y', y1 - 5); r.setAttribute('width', x2 - x1 + 18); r.setAttribute('height', y2 - y1 + 10);
    } catch (e) {}
  });
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitLabels([...document.querySelectorAll('#camps .lab')]));

function renderTabs() {
  const t = $('#tabs'); t.innerHTML = '';
  LEVELS.forEach(l => {
    const st = levelState(l), { n, total } = lvlProgress(l);
    const b = document.createElement('button');
    b.className = 'tab ' + st; b.type = 'button'; b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', l.id === current);
    const tail = st === 'locked' ? '<span class="mini">закрыт</span>' : st === 'open' ? `<span class="mini">${n}/${total}</span>` : '<span class="mini">⚑</span>';
    b.innerHTML = `<span class="dot" style="background:${bandColor(l.band)}"></span>${l.code}${tail}`;
    b.onclick = () => campClick(l.id);
    t.appendChild(b);
  });
}

function hoursBlock(l) {
  const prev = LEVELS[l.i - 1];
  const step = prev ? `<span>От лагеря ${prev.code}: <b>≈ +${round10(mid(l) - mid(prev))} ч</b></span>` : '<span>Первый отрезок пути</span>';
  return `<div class="hours"><span>С нуля до ${l.code}: <b>≈ ${l.hours[0]}–${l.hours[1]} ч</b> занятий</span>${step}</div>`;
}

function renderPanel() {
  const l = lvById(current), st = levelState(l), p = $('#panel');
  const head = `<div class="lvl-head">
      <div><div class="camp-name">Лагерь ${l.code} · ${l.camp}</div><h2>${l.en}</h2><div class="lvl-ru">${l.name}</div></div>
      <div class="badge" style="background:${bandColor(l.band)}">${l.code}</div>
    </div>`;
  if (st === 'locked') {
    const prev = LEVELS[l.i - 1];
    p.innerHTML = `${head}<div class="locked-card">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
        <div><b>Лагерь пока закрыт.</b> Он откроется, когда ${ro() ? 'ученик возьмёт' : 'вы возьмёте'} Перевал ${prev.code}. Не торопитесь: на серпантине важен каждый поворот.</div>
      </div>
      <p class="cando"><b>Что вы будете уметь:</b> ${l.cando}</p>${hoursBlock(l)}`;
    return;
  }
  const { n, total } = lvlProgress(l);
  const withEx = l.topics.filter(t => t.q).length;
  const s = S(), best = s.pass[l.id], qn = PASSES[l.id].length;
  const passCard = `<div class="pass-card ${best ? 'won' : ''}">
      <div class="pass-icon" aria-hidden="true"><svg viewBox="0 0 48 32"><polygon points="0,32 16,8 24,18 32,4 48,32"/></svg></div>
      <div class="pass-text"><h3>Перевал ${l.code}</h3>
        <p>${best ? `Перевал взят: ${best.s} из ${best.n}. Можно пройти ещё раз для тренировки.` : `${qn} заданий по всем темам лагеря. Чтобы взять перевал и открыть ${LEVELS[l.i + 1] ? 'лагерь ' + LEVELS[l.i + 1].code : 'вершину'}, нужно ${need(qn)} ${plural(need(qn), "правильный ответ", "правильных ответа", "правильных ответов")}.`}</p></div>
      <button class="btn ${best ? 'ghost' : 'primary'}" type="button" id="startPass" ${ro() ? 'disabled' : ''}>${best ? 'Пройти снова' : 'Начать испытание'}</button>
    </div>`;
  const vt = s.vt[l.id], words = vocabSize(l), chest = !!s.vocab[l.id];
  const caveCard = `<div class="cave-card${chest ? ' won' : ''}">
      <div class="cave-art" aria-hidden="true">${CAVE_ICON}</div>
      <div class="cave-text"><h3>Пещера ${l.code}: сокровища уровня</h3>
        <p>Гора — это не только тропы. Внутри неё пещеры, а в них сокровища: слова, выражения и устойчивые сочетания. Поэтому до ${l.code} нужно ≈ ${l.hours[0]}–${l.hours[1]} ч, хотя грамматических тем всего ${l.topics.length}.</p>
        <p class="chest-state">${chest ? `Сундук открыт${vt ? `: ≈ ${vt.k} из ${words} слов` : ''}` : vt ? `Сундук пока закрыт. Последняя проверка: ≈ ${vt.k} из ${words} слов` : 'Сундук пока закрыт'}</p></div>
      <button class="btn ${chest ? 'ghost' : 'primary'}" type="button" id="enterCave">Войти в пещеру</button>
    </div>`;
  p.innerHTML = `${head}
    <p class="cando">${l.cando}</p>
    ${hoursBlock(l)}
    <div class="lvl-meta"><span>Темы: <b>${n} / ${total}</b> пройдено</span><span>С уроком и упражнениями: <b>${withEx}</b></span>${st === 'full' ? '<span class="won-tag">⚑ лагерь покорён</span>' : ''}</div>
    ${l.steps.map(stp => { const open = stepOpen(l, stp.k), dn = stp.topics.filter(t => isDone(t.id)).length, all = dn === stp.topics.length;
      return `<div class="step${open ? '' : ' shut'}${all ? ' won' : ''}"><div class="step-h"><span class="step-n">Уступ ${stp.k + 1}</span><b>${stp.name}</b>
        <span class="step-s">${all ? '✓ пройден' : open ? `${dn} / ${stp.topics.length}` : `откроется, когда пройдёте уступ ${stp.k}`}</span></div>${open ? '' : '<p class="step-p">Правила этих тем уже можно открыть и прочитать.</p>'}
      <ul class="topics">${stp.topics.map(t => `<li><button type="button" class="topic${isDone(t.id) ? ' done' : ''}" data-id="${t.id}">
        <span class="t">${t.t}</span>${isDone(t.id) ? '<span class="mark">✓ пройдено</span>' : open ? (t.q ? '<span class="mark ex">урок</span>' : '<span></span>') : '<span class="lk" aria-label="уступ закрыт">🔒</span>'}
        <span class="d">${t.d}</span></button></li>`).join('')}</ul></div>`; }).join('')}
    ${passCard}${caveCard}`;
  p.querySelectorAll('.topic').forEach(b => b.onclick = () => openTopic(b.dataset.id));
  const sp = $('#startPass'); if (sp) sp.onclick = () => startPass(l);
  const ec = $('#enterCave'); if (ec) ec.onclick = () => openCave(l);
}

function renderOverall() {
  const s = S(), n = ALL.filter(t => isDone(t.id)).length;
  const passes = LEVELS.filter(l => s.pass[l.id]).length;
  $('#overallNum').innerHTML = `${n} <small>из ${ALL.length} тем · перевалов: ${passes} из ${LEVELS.length}</small>`;
  $('#overallBar').style.width = (n / ALL.length * 100) + '%';
  $('#who').textContent = s.name ? (ro() ? `Карта ученика: ${s.name}` : `Альпинист: ${s.name}`) : '';
  $('#viewBanner').hidden = !ro();
  $('#teacherBanner').hidden = !TEACHER || ro();
  if (ro()) $('#viewName').textContent = s.name || 'ученик';
  $('#shareBtn').hidden = ro() || TEACHER;
  $('#rename').hidden = ro() || !s.name;
}
function renderAll() { renderCamps(); renderTabs(); renderPanel(); renderOverall(); }

const homeCamp = () => TEACHER || me.allSteps ? 'a1' : LEVELS[me.unlocked].id;
function select(id) {
  current = id;
  if (location.hash !== '#' + id) { try { history.replaceState(null, '', '#' + id); } catch (e) {} }
  renderAll();
  meetGuide(lvById(id));
}

/* ── A new guide introduces itself the first time the student reaches its part of the mountain ── */
const GREET = {
  tur: 'Я горный козлик. Дальше начинаются скалы, и вести тебя буду я. Главное — твёрдо ставить ногу на каждый уступ!',
  irbis: 'Я снежный барс. Отсюда до самой вершины тебя поведу я. Тропа крутая — идём спокойно и внимательно. Больше половины пути позади!'
};
function meetGuide(l) {
  if (!l || ro() || !me.intro || !overlay.hidden || levelState(l) === 'locked') return;
  const id = GUIDE[l.id];
  if (!GREET[id] || me.met[id]) return;
  me.met[id] = true; save();
  mascotSay(MASCOTS[id], `Привет! Я ${MASCOTS[id].name}.`, GREET[id], 'Пойдём!');
}

/* ── Map sizing: on a phone the mountain is cropped to the camps, so it is taller and its labels readable ── */
const PHONE = matchMedia('(max-width:640px)');
function fitMapBox() { $('#map').setAttribute('viewBox', artPhone() ? '0 0 610 825' : PHONE.matches ? '125 -40 610 600' : '0 0 1000 560'); }
PHONE.addEventListener?.('change', () => { fitMapBox(); renderCamps(); });
function campClick(id) {
  select(id);
  // On a phone the topics are below the mountain: bring them into view.
  if (PHONE.matches) $('#panel').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
}

/* ── Topic sheet ── */
function openTopic(id) {
  const t = byId(id); if (!t) return;
  const l = t.level;
  let body = '';
  if (t.rule) {
    body += `<h4>Правило</h4><div class="rule">${typeof VISUALS !== 'undefined' && VISUALS[id] || ''}${t.rule}</div>`;
    body += `<h4>Примеры</h4><ul class="examples">${t.ex.map(e => `<li><span class="en">${e[0]}</span><span class="ru">${e[1]}</span></li>`).join('')}</ul>`;
    body += `<h4>Проверь себя</h4><div id="quiz">${t.q.map((q, i) => `<div class="q" data-i="${i}">
        <div class="p">${i + 1}. ${blankify(q.p)}</div>
        ${q.gap ? `<input type="text" id="g-${i}" aria-label="Ответ на вопрос ${i + 1}" autocomplete="off" autocapitalize="off" spellcheck="false">`
          : `<div class="opts">${shuffle(q.o.length).map(j => `<button type="button" class="opt" data-j="${j}" aria-pressed="false">${q.o[j]}</button>`).join('')}</div>`}
        <div class="why" hidden></div></div>`).join('')}</div>`;
  } else {
    body += `<div class="soon">${t.d}.<br>Правило и упражнения для этой темы появятся позже. Тему уже можно отметить как пройденную, если вы её изучали.</div>`;
  }
  const peek = !topicOpen(t), shutStep = peek && levelState(l) !== 'locked';
  openSheet(`<div class="crumb">Лагерь ${l.code} · ${l.camp}</div>
    <h3 id="sheetTitle">${t.t}</h3>${shutStep ? `<p class="peek">Вы заглянули вперёд: эта тема с уступа ${t.step + 1}. Он откроется, когда будут пройдены темы уступа ${t.step}. Правило можно прочитать уже сейчас, а отметить тему пройденной получится, когда уступ откроется.</p>` : peek ? `<p class="peek">Вы заглянули вперёд: лагерь ${l.code} пока закрыт, но это правило можно прочитать уже сейчас. Отметить тему пройденной получится, когда дойдёте до лагеря.</p>` : ''}${body}
    <div class="actions sticky topic-actions">
      ${t.q ? '<button class="btn primary" type="button" id="check">Проверить</button><span class="score" id="score" aria-live="polite"></span>' : ''}
      <span style="flex:1"></span>
      ${ro() || peek ? '' : `<button class="btn ${isDone(id) ? 'done' : 'ghost'}" type="button" id="toggleDone">${isDone(id) ? '✓ Пройдено' : 'Отметить как пройденную'}</button>`}
      <button class="btn ghost" type="button" id="closeTopic">Закрыть</button>
    </div>`, { cls: 'big' });
  sheet.querySelectorAll('.opts').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    g.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));
  const chk = $('#check'); if (chk) chk.onclick = () => check(t);
  const td = $('#toggleDone'); if (td) td.onclick = () => { const v = !isDone(id); setDone(id, v); if (v) setTimeout(closeSheet, 450); };
  $('#closeTopic').onclick = closeSheet;
}
function setDone(id, val) {
  if (ro()) return;
  me.done = me.done.filter(x => x !== id); if (val) me.done.push(id);
  save(); renderAll();
  const b = $('#toggleDone');
  if (b) { b.className = 'btn ' + (val ? 'done' : 'ghost'); b.textContent = val ? '✓ Пройдено' : 'Отметить как пройденную'; }
}
function check(t) {
  let right = 0;
  t.q.forEach((q, i) => {
    const box = sheet.querySelector(`.q[data-i="${i}"]`); let ok = false, ans = '';
    if (q.gap) { const v = norm(sheet.querySelector(`#g-${i}`).value); ok = q.gap.some(a => norm(a) === v); ans = q.gap[0]; }
    else {
      const sel = box.querySelector('.opt[aria-pressed="true"]'); ok = !!sel && +sel.dataset.j === q.a; ans = q.o[q.a];
      box.querySelectorAll('.opt').forEach(o => o.classList.toggle('is-correct', +o.dataset.j === q.a));
    }
    if (ok) right++;
    box.classList.toggle('right', ok); box.classList.toggle('wrong', !ok);
    const why = box.querySelector('.why'); why.hidden = false;
    why.innerHTML = (ok ? '<b>Верно.</b> ' : `<b>Правильный ответ: ${ans}.</b> `) + q.w;
  });
  const total = t.q.length; let msg = `${right} из ${total}`;
  if (right / total >= 0.8 && !isDone(t.id) && !ro() && topicOpen(t)) { setDone(t.id, true); msg += ' · тема отмечена как пройденная'; }
  else if (right / total < 0.8) msg += ' · повторите правило и попробуйте ещё раз';
  $('#score').textContent = msg;
}

/* ── Перевал ── */
function startPass(l) {
  const qn = PASSES[l.id].length;
  openSheet(`<div class="crumb">Лагерь ${l.code} · ${l.camp}</div>
    <h3>Перевал ${l.code}</h3>
    <p class="motto">Перевал — это не экзамен, а проверка снаряжения перед новым подъёмом.</p>
    <ul class="pass-rules"><li>${qn} заданий по всем темам лагеря: выбрать ответ, найти ошибку в предложении, выбрать перевод.</li>
      <li>Чтобы взять перевал, нужно ${need(qn)} ${plural(need(qn), "правильный ответ", "правильных ответа", "правильных ответов")}.</li>
      <li>После каждого ответа будет объяснение. Если не получится, мы покажем, какие темы повторить.</li></ul>
    <div class="actions"><span style="flex:1"></span><button class="btn primary big" type="button" id="go" autofocus>Начать подъём</button></div>`, { cls: 'challenge' });
  $('#go').onclick = () => runPass(l, shuffled(PASSES[l.id]), 0, []);
}
function runPass(l, qs, i, results) {
  const q = qs[i];
  const dots = qs.map((_, k) => `<i class="${k < results.length ? (results[k] ? 'r' : 'w') : k === i ? 'now' : ''}"></i>`).join('');
  let body;
  if (q.k === 'e') body = `<p class="kind">Найдите ошибку: нажмите на неправильную часть предложения.</p>
      <div class="parts">${q.parts.map((p, j) => `<button type="button" class="part" data-j="${j}">${p}</button>`).join('')}</div>`;
  else if (q.k === 't') body = `<p class="kind">Выберите правильный перевод.</p><p class="big-ru">«${q.ru}»</p>
      <div class="opts col">${shuffle(q.o.length).map(j => `<button type="button" class="opt" data-j="${j}">${q.o[j]}</button>`).join('')}</div>`;
  else body = `<p class="kind">Выберите ответ.</p><p class="big-q">${blankify(q.p)}</p>
      <div class="opts">${shuffle(q.o.length).map(j => `<button type="button" class="opt" data-j="${j}">${q.o[j]}</button>`).join('')}</div>`;
  openSheet(`<div class="crumb">Перевал ${l.code} · задание ${i + 1} из ${qs.length}</div>
    <div class="dots" aria-hidden="true">${dots}</div>
    <div class="pq">${body}<div class="why" hidden aria-live="polite"></div></div>
    <div class="actions"><span style="flex:1"></span><button class="btn primary big" type="button" id="next" hidden>${i + 1 < qs.length ? 'Дальше' : 'Итог'}</button></div>`, { cls: 'challenge' });
  const why = sheet.querySelector('.why');
  sheet.querySelectorAll('.opt, .part').forEach(b => b.onclick = () => {
    const j = +b.dataset.j, ok = j === q.a;
    sheet.querySelectorAll('.opt, .part').forEach(x => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add('is-correct'); });
    if (!ok) b.classList.add('is-wrong');
    const fix = q.k === 'e' ? ` Правильно: <b>${q.fix}</b>.` : '';
    why.hidden = false;
    why.className = 'why ' + (ok ? 'ok' : 'bad');
    why.innerHTML = (ok ? '<b>Верно!</b> ' : '<b>Мимо.</b> ') + q.w + fix;
    const n = $('#next'); n.hidden = false; n.focus();
    n.onclick = () => { const r = [...results, ok]; r.length < qs.length ? runPass(l, qs, i + 1, r) : finishPass(l, qs, r); };
  });
}
function finishPass(l, qs, results) {
  const right = results.filter(Boolean).length, n = qs.length;
  const won = right >= need(n);
  if (!won) {
    const wrongNums = results.map((ok, k) => ok ? null : k + 1).filter(Boolean);
    const byTopic = new Map();
    qs.forEach((q, k) => { if (!results[k]) { if (!byTopic.has(q.t)) byTopic.set(q.t, []); byTopic.get(q.t).push(k + 1); } });
    const rows = [...byTopic].map(([tid, nums]) => {
      const t = byId(tid);
      return `<li><button type="button" class="topic small" data-id="${tid}"><span class="t">${t.t}</span><span class="d">${plural(nums.length, 'задание', 'задания', 'задания')} ${nums.join(', ')}${t.rule ? '' : ' · урок по теме появится позже'}</span></button></li>`;
    }).join('');
    openSheet(`<div class="crumb">Перевал ${l.code}</div><h3>Пока не взят: ${right} из ${n}</h3>
      <p class="motto">Нужно ${need(n)}. Это нормально: в горах иногда возвращаются в лагерь переждать непогоду, а потом идут снова.</p>
      <div class="fail-hint"><b>Вы не справились с ${plural(wrongNums.length, 'заданием', 'заданиями', 'заданиями')} ${wrongNums.join(', ')}.</b> ${byTopic.size === 1 ? 'Это тема ниже. Повторите её' : 'Это темы ниже. Повторите их'} и пройдите испытание заново.</div>
      <ul class="review">${rows}</ul>
      <div class="actions"><span style="flex:1"></span><button class="btn ghost" type="button" id="later">В лагерь</button><button class="btn primary big" type="button" id="again">Пройти заново</button></div>`, { cls: 'challenge' });
    sheet.querySelectorAll('.review .topic').forEach(b => b.onclick = () => openTopic(b.dataset.id));
    $('#again').onclick = () => runPass(l, shuffled(PASSES[l.id]), 0, []);
    $('#later').onclick = closeSheet;
    return;
  }
  const prevBest = me.pass[l.id];
  if (!prevBest || right > prevBest.s) me.pass[l.id] = { s: right, n };
  const next = LEVELS[l.i + 1];
  const opened = next && me.unlocked === l.i;
  if (opened) me.unlocked = l.i + 1;
  save(); renderAll();
  const g = guide(l), gn = next && guide(next);
  const text = opened
    ? `${right} из ${n}! Ещё один поворот серпантина — и ты выше, чем вчера. Лагерь ${next.code} «${next.camp}» открыт, ${gn === g ? 'я уже жду тебя там.' : `там тебя встретит ${gn.name} — ${gn.who}. Дальше он поведёт тебя ${gn.land}.`}`
    : next ? `${right} из ${n}! Отличная тренировка: перевал взят уверенно.` : `${right} из ${n}! Это вершина. Отсюда видно весь путь, который ты прошёл.`;
  mascotSay(g, `Перевал ${l.code} взят!`, text, opened ? `В лагерь ${next.code}` : 'Ура', () => { if (opened) select(next.id); }, true);
}

/* ── Проверка снаряжения: vocabulary test ── */
const canSpeak = 'speechSynthesis' in window;
const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none"/></svg>';
function speak(word) {
  if (!canSpeak) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(word); u.lang = 'en-GB'; u.rate = .9; speechSynthesis.speak(u); } catch (e) {}
}
// Each attempt draws VOCAB_SIZE words from the level's bank: round-robin over the cave topics so every topic is
// represented, with up to a third of the slots for words the student missed last time.
const vocabSize = l => Math.min(VOCAB_SIZE, VOCAB[l.id].length);
let vItems = [];
function drawVocab(l) {
  const bank = VOCAB[l.id].map(([en, ru, topic]) => ({ en, ru, topic })), n = vocabSize(l);
  const missed = new Set((me.vmiss && me.vmiss[l.id]) || []);
  const out = shuffled(bank.filter(w => missed.has(w.en))).slice(0, Math.floor(n / 3));
  const used = new Set(out.map(w => w.en)), groups = {};
  shuffled(bank.filter(w => !used.has(w.en))).forEach(w => (groups[w.topic] = groups[w.topic] || []).push(w));
  const order = shuffled(Object.keys(groups));
  for (let k = 0; out.length < n && order.some(t => groups[t].length); k++) {
    const g = groups[order[k % order.length]]; if (g.length) out.push(g.pop());
  }
  return shuffled(out);
}
function startVocab(l) {
  const items = vItems = drawVocab(l);
  const picked = new Set();
  openSheet(`<div class="crumb">Лагерь ${l.code} · ${l.camp}</div>
    <h3>Проверка снаряжения: слова ${l.code}</h3>
    <div class="say small">${guide(l).svg}<div class="bubble"><p><b>Отмечайте честно — потом я проверю!</b> Нажмите на слова и выражения, которые точно знаете, а я спрошу перевод у некоторых из них.</p></div></div>
    <div class="words">${items.map((w, i) => `<div class="word"><button type="button" class="wpick" data-i="${i}" aria-pressed="false"><span class="tick" aria-hidden="true"></span>${esc(w.en)}</button>${canSpeak ? `<button type="button" class="wsay" data-i="${i}" aria-label="Послушать ${esc(w.en)}">${SPEAKER}</button>` : ''}</div>`).join('')}</div>
    <p class="vnote">Слова каждый раз новые: проверка берёт ${items.length} из ${VOCAB[l.id].length} слов уровня, понемногу из каждой темы пещеры. Не страшно, если знакомо не всё: эти слова мы постепенно пройдём на занятиях.</p>
    <div class="actions sticky"><span class="score" id="pickCount">Отмечено: 0</span><span style="flex:1"></span><button class="btn primary big" type="button" id="vDone">Готово, проверить</button></div>`, { cls: 'challenge' });
  sheet.querySelectorAll('.wpick').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; picked.has(i) ? picked.delete(i) : picked.add(i);
    b.setAttribute('aria-pressed', picked.has(i));
    $('#pickCount').textContent = `Отмечено: ${picked.size}`;
  });
  sheet.querySelectorAll('.wsay').forEach(b => b.onclick = () => speak(items[+b.dataset.i].en));
  $('#vDone').onclick = () => {
    const real = [...picked].map(i => items[i]);
    const sample = shuffled(real).slice(0, 10);
    if (!sample.length) return vocabResult(l, real, [], []);
    vocabCheck(l, real, sample, 0, []);
  };
}
function vocabCheck(l, real, sample, i, res) {
  const w = sample[i];
  const others = shuffled([...new Set(VOCAB[l.id].map(x => x[1]))].filter(r => r !== w.ru)).slice(0, 3);
  const opts = shuffled([w.ru, ...others]);
  const dots = sample.map((_, k) => `<i class="${k < res.length ? (res[k] ? 'r' : 'w') : k === i ? 'now' : ''}"></i>`).join('');
  openSheet(`<div class="crumb">Проверка снаряжения ${l.code} · слово ${i + 1} из ${sample.length}</div>
    <div class="dots" aria-hidden="true">${dots}</div>
    <p class="kind">Вы отметили это слово. Что оно значит?</p>
    <p class="big-en">${esc(w.en)} ${canSpeak ? `<button type="button" class="wsay inline" id="sayIt" aria-label="Послушать">${SPEAKER}</button>` : ''}</p>
    <div class="opts col">${opts.map(o => `<button type="button" class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>
    <div class="why" hidden aria-live="polite"></div>
    <div class="actions"><span style="flex:1"></span><button class="btn primary big" type="button" id="next" hidden>${i + 1 < sample.length ? 'Дальше' : 'Итог'}</button></div>`, { cls: 'challenge' });
  const say = $('#sayIt'); if (say) say.onclick = () => speak(w.en);
  sheet.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const ok = b.dataset.v === w.ru;
    sheet.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.v === w.ru) x.classList.add('is-correct'); });
    if (!ok) b.classList.add('is-wrong');
    const why = sheet.querySelector('.why'); why.hidden = false; why.className = 'why ' + (ok ? 'ok' : 'bad');
    why.innerHTML = ok ? '<b>Верно!</b>' : `<b>Не совсем.</b> ${esc(w.en)} — это «${esc(w.ru)}».`;
    const n = $('#next'); n.hidden = false; n.focus();
    n.onclick = () => { const r = [...res, ok]; r.length < sample.length ? vocabCheck(l, real, sample, i + 1, r) : vocabResult(l, real, sample, r); };
  });
}
function vocabResult(l, real, sample, res) {
  const total = vItems.length;
  const acc = sample.length ? res.filter(Boolean).length / sample.length : 0;
  const k = Math.max(0, Math.min(total, Math.round(real.length * acc)));
  const goal = Math.ceil(VOCAB_PASS * total);
  const won = k >= goal;
  const failed = new Set(sample.filter((_, i) => !res[i]).map(w => w.en));
  const pickedEn = new Set(real.map(w => w.en));
  const toLearn = vItems.filter(w => !pickedEn.has(w.en) || failed.has(w.en)).map(w => [w.en, w.ru]);
  const hadChest = !!S().vocab[l.id];
  if (!ro()) {
    const prev = me.vt[l.id];
    if (!prev || k >= prev.k) me.vt[l.id] = { k, n: total };
    if (won) me.vocab[l.id] = true;
    me.vmiss = me.vmiss || {}; me.vmiss[l.id] = toLearn.map(([en]) => en);
    save(); renderAll();
  }
  const pct = Math.round(k / total * 100);
  const learn = toLearn.length ? `<h4>Что стоит подучить</h4><ul class="learn">${toLearn.map(([en, ru]) => `<li><b>${esc(en)}</b> — ${esc(ru)}</li>`).join('')}</ul>` : '';
  const full = won && !!me.pass[l.id] && !ro();
  openSheet(`<div class="crumb">Проверка снаряжения ${l.code}</div>
    <h3>${won ? 'Снаряжение в порядке!' : 'Пока маловато снаряжения'}</h3>
    <div class="vresult"><b>≈ ${k}</b> из ${total} слов проверки <span>${pct}%</span></div>
    <div class="bar big"><i style="width:${pct}%"></i></div>
    <p class="sub">${won ? (full ? 'Перевал и слова пройдены — лагерь покорён полностью!' : `Нужно было ${goal}. Осталось взять Перевал ${l.code}, и лагерь будет покорён полностью.`) : `Нужно ${goal}. Подучите слова ниже и попробуйте снова.`}</p>
    ${learn}
    <p class="vnote">Не страшно, если знакомо не всё: эти слова мы постепенно пройдём на занятиях.</p>
    <div class="actions"><span style="flex:1"></span><button class="btn ghost" type="button" id="vAgain">Пройти снова</button><button class="btn primary big" type="button" id="vClose">В лагерь</button></div>`, { cls: 'challenge' });
  $('#vAgain').onclick = () => startVocab(l);
  const newChest = won && !hadChest && !ro();
  $('#vClose').textContent = newChest ? 'Открыть сундук' : 'В лагерь';
  $('#vClose').onclick = () => { if (newChest) chestOpen(l); else closeSheet(); };
  if (won && !newChest) celebrate();
}

/* ── Пещера: vocabulary of the camp ── */
function openCave(l) {
  const c = caveOf(l), s = S(), chest = !!s.vocab[l.id], vt = s.vt[l.id], words = vocabSize(l);
  openSheet(`<div class="lantern-in" aria-hidden="true"></div>
    <div class="crumb">Лагерь ${l.code} · ${l.camp}</div>
    <div class="cave-top"><span class="lantern" aria-hidden="true">${CAVE_ICON}</span>
      <div><h3 id="sheetTitle">Пещера ${l.code}</h3>
      <p class="cave-lead">В каждой пещере лежат сокровища: слова, идиомы и устойчивые выражения.</p></div></div>
    <h4>Сокровища: темы слов</h4>
    <ul class="gems">${c.topics.map(t => `<li>${t}</li>`).join('')}</ul>
    <div class="platform"><b>Здесь только карта пещеры.</b> Сами слова ждут вас на платформе «Взнания» — учите их там, пока они не станут вашими. Не спешите: все слова уровня мы постепенно пройдём на занятиях.</div>
    <div class="chest-box${chest ? ' won' : ''}">
      <div class="chest-art" aria-hidden="true">${CHEST_SVG}</div>
      <div><h4>Сундук пещеры</h4>
        <p>${chest ? `Сундук открыт${vt ? `: ≈ ${vt.k} из ${words} слов проверки` : ''}. Сокровища ваши!` : `Выучили слова на «Взнаниях»? Пройдите проверку снаряжения: ${Math.ceil(VOCAB_PASS * words)} из ${words} — и сундук откроется. Или введите секретный код от преподавателя.`}</p>
        <div class="chest-actions">
          <button class="btn primary" type="button" id="startVocab" ${ro() ? 'disabled' : ''}>${chest || vt ? 'Пройти проверку снова' : 'Проверка снаряжения'}</button>
          ${chest || ro() ? '' : `<form class="codeform" id="chestCode"><input id="chestCodeIn" type="text" autocomplete="off" spellcheck="false" placeholder="Секретный код" aria-label="Секретный код от преподавателя"><button class="btn ghost" type="submit">Открыть</button><span class="codemsg" aria-live="polite"></span></form>`}
        </div></div>
    </div>`, { cls: 'cave' });
  $('#startVocab').onclick = () => startVocab(l);
  const f = $('#chestCode');
  if (f) f.onsubmit = e => {
    e.preventDefault();
    const r = applyCode($('#chestCodeIn').value, l.id);
    if (r.ok && r.kind === 'vocab') chestOpen(l);
    else f.querySelector('.codemsg').textContent = r.ok ? 'Это код другого типа. Его вводят в «Ввести код преподавателя».' : r.msg;
  };
}
function chestOpen(l) {
  const full = !!S().pass[l.id];
  openSheet(`<div class="chest-open" aria-hidden="true">${CHEST_SVG}</div>
    <h3 class="center">Сундук пещеры ${l.code} открыт!</h3>
    <div class="say small">${guide(l).svg}<div class="bubble"><p>${full
      ? 'Перевал взят, сокровища собраны — лагерь покорён полностью. Ставим золотой флаг!'
      : `Сокровища ваши. Осталось взять Перевал ${l.code}, и лагерь будет покорён полностью.`}</p></div></div>
    <div class="actions"><span style="flex:1"></span><button class="btn primary big" type="button" id="chestOk" autofocus>${full ? 'Ура' : 'В лагерь'}</button></div>`, { cls: 'cave narrow' });
  $('#chestOk').onclick = closeSheet;
  celebrate();
}

/* ── Teacher codes ── */
function applyCode(raw, expectLevel) {
  if (ro()) return { ok: false, msg: '' };
  const hit = CODE_HASHES[String(fnv(normCode(raw) + '|summit'))];
  if (!hit) return { ok: false, msg: 'Код не подошёл. Проверьте, нет ли опечатки.' };
  const [kind, lv] = hit, l = lvById(lv);
  if (kind === 'all') { me.unlocked = LEVELS.length - 1; me.allSteps = true; save(); renderAll(); return { ok: true, msg: 'Вся гора открыта: все лагеря и все уступы.', kind, l: LEVELS[0] }; }
  if (kind === 'start') {
    if (me.unlocked < l.i) me.unlocked = l.i;
    save(); current = l.id; renderAll();
    return { ok: true, msg: `Лагерь ${l.code} открыт.`, kind, l };
  }
  if (expectLevel && expectLevel !== lv) return { ok: false, msg: `Это код для лагеря ${l.code}.` };
  if (l.i > me.unlocked) return { ok: false, msg: `Сначала нужно дойти до лагеря ${l.code}.` };
  me.vocab[lv] = true; save(); renderAll();
  return { ok: true, msg: `Слова лагеря ${l.code} засчитаны преподавателем.`, kind, l };
}
function codeDialog() {
  openSheet(`<h3>Код от преподавателя</h3>
    <p class="sub">Стартовый код сразу открывает нужный лагерь.</p>
    <form class="codeform" id="anyCode"><input id="anyCodeIn" type="text" autocomplete="off" spellcheck="false" placeholder="START-B1-…" autofocus><button class="btn primary" type="submit">Применить</button><span class="codemsg" aria-live="polite"></span></form>`, { cls: 'narrow' });
  $('#anyCode').onsubmit = e => {
    e.preventDefault(); const r = applyCode($('#anyCodeIn').value);
    sheet.querySelector('.codemsg').textContent = r.msg;
    if (r.ok) setTimeout(closeSheet, 900);
  };
}

/* ── Progress for the teacher ── */
function encodeProgress() {
  const s = me, data = { n: s.name, u: s.unlocked, p: s.pass, v: s.vocab, t: s.vt, d: s.done };
  const json = JSON.stringify(data);
  const payload = btoa(unescape(encodeURIComponent(json)));
  return 'GS1.' + payload + '.' + fnv(json + '|check').toString(36);
}
function decodeProgress(text) {
  const m = String(text).match(/GS1\.([A-Za-z0-9+/=]+)\.([a-z0-9]+)/);
  if (!m) return { err: 'В тексте не нашлось кода прогресса. Он начинается с GS1.' };
  try {
    const json = decodeURIComponent(escape(atob(m[1])));
    if (fnv(json + '|check').toString(36) !== m[2]) return { err: 'Код повреждён или изменён вручную.' };
    const d = JSON.parse(json);
    return { state: { name: d.n || '', unlocked: d.u || 0, pass: d.p || {}, vocab: d.v || {}, vt: d.t || {}, done: d.d || [], intro: true } };
  } catch (e) { return { err: 'Не получилось прочитать код.' }; }
}
function shareDialog() {
  const s = me;
  const lines = [`Englishmanjaro — прогресс: ${s.name || 'ученик'}`, `Открыт лагерь: ${LEVELS[s.unlocked].code}`];
  LEVELS.slice(0, s.unlocked + 1).forEach(l => {
    const { n, total } = lvlProgress(l), b = s.pass[l.id], v = s.vt[l.id];
    lines.push(`${l.code}: темы ${n}/${total} · перевал ${b ? `✓ ${b.s}/${b.n}` : '—'} · слова ${s.vocab[l.id] ? '✓' : '—'}${v ? ` (≈${v.k}/${v.n})` : ''}`);
  });
  lines.push('', 'Код для карты преподавателя:', encodeProgress());
  const text = lines.join('\n');
  openSheet(`<h3>Отправить прогресс преподавателю</h3>
    <p class="sub">Скопируйте текст целиком и отправьте преподавателю в мессенджере. По коду в конце преподаватель увидит вашу карту с отметками.</p>
    <p class="sub"><b>Это ещё и ваша страховка.</b> Если откроете карту на другом устройстве или очистите браузер, нажмите внизу «Восстановить прогресс» и вставьте этот текст — все отметки вернутся.</p>
    <textarea id="shareText" readonly rows="9">${esc(text)}</textarea>
    <div class="actions"><span class="codemsg" id="copyMsg" aria-live="polite"></span><span style="flex:1"></span><button class="btn primary" type="button" id="copy" autofocus>Скопировать</button></div>`, { cls: 'narrow' });
  $('#copy').onclick = async () => {
    const ta = $('#shareText');
    try { await navigator.clipboard.writeText(text); } catch (e) { ta.select(); try { document.execCommand('copy'); } catch (e2) {} }
    $('#copyMsg').textContent = 'Скопировано. Теперь вставьте в сообщение преподавателю.';
  };
}
function teacherDialog() {
  openSheet(`<h3>Посмотреть прогресс ученика</h3>
    <p class="sub">Вставьте сообщение, которое прислал ученик, целиком или только код, начинающийся с GS1. Ваши собственные отметки не изменятся.</p>
    <textarea id="tIn" rows="6" placeholder="Englishmanjaro — прогресс: …" autofocus></textarea>
    <div class="actions"><span class="codemsg" id="tMsg" aria-live="polite"></span><span style="flex:1"></span><button class="btn primary" type="button" id="tGo">Показать карту ученика</button></div>`, { cls: 'narrow' });
  $('#tGo').onclick = () => {
    const r = decodeProgress($('#tIn').value);
    if (r.err) { $('#tMsg').textContent = r.err; return; }
    viewing = migrateDone(r.state); current = LEVELS[viewing.unlocked].id; closeSheet(); renderAll();
    window.scrollTo({ top: 0 });
  };
}

/* ── Intro ── */
function intro() {
  openSheet(`<div class="intro">
      <p class="serpentine">Настоящие горные тропы идут серпантином. Никто не лезет на вершину напрямую — но каждый поворот поднимает тебя выше.</p>
      <div class="say">${MASCOTS.surik.svg}<div class="bubble"><h3>Привет! Я Сурик.</h3>
        <p>Я встречаю всех у подножия. Секрет простой: шаг за шагом, без спешки, и смотреть не на вершину, а на следующий уступ. Пойдём!</p></div></div>
      <form id="introForm" class="introform">
        <label for="nm">Как вас зовут? <small>Так вас увидит преподаватель</small></label>
        <input id="nm" type="text" autocomplete="given-name" required maxlength="30" autofocus>
        <label for="ic">Код от преподавателя <small>если есть: откроет ваш лагерь сразу</small></label>
        <input id="ic" type="text" autocomplete="off" spellcheck="false" placeholder="START-B1-…">
        <span class="codemsg" id="introMsg" aria-live="polite"></span>
        <button class="btn primary big" type="submit">В путь</button>
      </form></div>`, { cls: 'wide', noClose: true });
  $('#nm').value = me.name || '';
  $('#introForm').onsubmit = e => {
    e.preventDefault();
    me.name = $('#nm').value.trim().slice(0, 30);
    const code = $('#ic').value.trim();
    if (code) {
      const r = applyCode(code);
      if (!r.ok || (r.kind !== 'start' && r.kind !== 'all')) { $('#introMsg').textContent = r.ok ? 'Это код другого типа. Его вводят позже, в лагере.' : r.msg; return; }
    }
    me.intro = true; save(); current = homeCamp(); closeSheet(); renderAll(); meetGuide(lvById(current));
  };
}

function restoreDialog() {
  openSheet(`<h3>Восстановить прогресс</h3>
    <p class="sub">Вставьте текст, который вы отправляли преподавателю (целиком или только код, начинающийся с GS1). Карта вернётся к сохранённому состоянию.</p>
    <textarea id="rIn" rows="6" placeholder="Englishmanjaro — прогресс: …" autofocus></textarea>
    <div class="actions"><span class="codemsg" id="rMsg" aria-live="polite"></span><span style="flex:1"></span><button class="btn primary" type="button" id="rGo">Восстановить</button></div>`, { cls: 'narrow' });
  $('#rGo').onclick = () => {
    const r = decodeProgress($('#rIn').value);
    if (r.err) { $('#rMsg').textContent = r.err; return; }
    viewing = null; me = migrateDone(Object.assign(fresh(), r.state, { intro: true }));
    if (TEACHER) me.unlocked = LEVELS.length - 1;
    save(); current = homeCamp(); renderAll();
    mascotSay(guide(LEVELS[me.unlocked]), 'Прогресс восстановлен', `${me.name ? me.name + ', в' : 'В'}се отметки на месте. Продолжаем подъём с лагеря ${LEVELS[me.unlocked].code}!`, 'В путь');
  };
}

/* ── Wiring ── */
$('#restoreBtn').onclick = restoreDialog;
$('#teacherBanner').hidden = !TEACHER;
$('#showIntro').onclick = intro;
$('#shareBtn').onclick = shareDialog;
$('#codeBtn').onclick = codeDialog;
$('#teacherBtn').onclick = teacherDialog;
$('#exitView').onclick = () => { viewing = null; current = homeCamp(); renderAll(); };
$('#rename').onclick = () => { if (ro()) return; const v = prompt('Как вас зовут?', me.name); if (v && v.trim()) { me.name = v.trim().slice(0, 30); save(); renderAll(); } };

const reset = $('#reset'); let armed = false, armTimer;
reset.onclick = () => {
  if (ro()) return;
  if (!armed) { armed = true; reset.classList.add('confirm'); reset.textContent = 'Нажмите ещё раз: сотрутся все отметки и перевалы';
    armTimer = setTimeout(() => { armed = false; reset.classList.remove('confirm'); reset.textContent = 'Начать маршрут заново'; }, 4000); return; }
  clearTimeout(armTimer); armed = false; me = fresh(); save(); reset.classList.remove('confirm'); reset.textContent = 'Начать маршрут заново';
  current = 'a1'; renderAll(); intro();
};

function fromHash() { const h = location.hash.slice(1); current = LEVELS.some(l => l.id === h) ? h : (current || LEVELS[S().unlocked].id); renderAll(); }
window.addEventListener('hashchange', fromHash);
current = homeCamp();
fitMapBox();
fromHash();
if (!me.intro) intro(); else meetGuide(lvById(current));
