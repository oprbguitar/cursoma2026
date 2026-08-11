/**
 * core.js — utilidades, almacenamiento local, progreso y motor SRS (SM-2).
 */

/* ─────────────────── Utilidades ─────────────────── */

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/** Escapa HTML para interpolación segura. */
export function esc(v) {
  if (v == null) return '';
  return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Marcado ligero: **negrita**, *cursiva*, `código`. El texto se escapa antes. */
export function md(v) {
  return esc(v)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+?)\*/g, '$1<em>$2</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
}

/** Normaliza texto para búsqueda (sin acentos, minúsculas). */
export function norm(v) {
  return String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function slug(v) {
  return norm(v).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

/** Toast no bloqueante. */
export function toast(msg, kind = '') {
  const wrap = $('#toasts');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast ${kind ? 'toast--' + kind : ''}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; }, 2600);
  setTimeout(() => el.remove(), 3000);
}

/** Observador para animaciones al hacer scroll. */
let io;
export function observeReveal(root = document) {
  if (!io) {
    io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  $$('.reveal, .svg-anim', root).forEach(el => io.observe(el));
}

/* ─────────────────── Iconos (mask-image) ─────────────────── */

const ICONS = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book: 'M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 0-3 3z M4 4v16',
  route: 'M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 11v3a4 4 0 0 1-4 4H9',
  shield: 'M12 2l8 3.5v6c0 5-3.4 9.3-8 10.5C7.4 20.8 4 16.5 4 11.5v-6z',
  leaf: 'M20 4C10 4 4 9 4 16c0 2 1 4 1 4s3-8 15-10c0 0-6 3-9 8 6 1 9-3 9-14z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.5 16.5L21 21',
  gavel: 'M14 3l7 7-3 3-7-7zM3 21l7-7M8 12l4 4',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18',
  alert: 'M12 3l9 16H3zM12 9v5M12 17v.5',
  pulse: 'M3 12h4l3-8 4 16 3-8h4',
  check: 'M4 12l5 5L20 6',
  cards: 'M4 8h12v12H4zM8 4h12v12',
  folder: 'M3 6h6l2 3h10v11H3z',
  users: 'M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-3.5 2.7-6 6-6s6 2.5 6 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5',
  abc: 'M3 18l4-11 4 11M4.5 14h5M14 18V7h3a3 3 0 0 1 0 6h-3M20 18h-2',
  play: 'M6 4l14 8-14 8z',
  award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8 14l-2 8 6-3 6 3-2-8',
  teach: 'M3 8l9-4 9 4-9 4zM7 11v5c0 1.7 2.2 3 5 3s5-1.3 5-3v-5',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2'
};

export function paintIcons(root = document) {
  $$('i[data-ico]', root).forEach(i => {
    const d = ICONS[i.dataset.ico];
    if (!d) return;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='${d}'/></svg>`;
    const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    i.style.webkitMaskImage = url;
    i.style.maskImage = url;
  });
}

/* ─────────────────── Almacenamiento ─────────────────── */

const KEY = 'ssoma-lab-v1';

const DEFAULT_STATE = {
  theme: null,
  visited: {},          // { rutaId: timestamp }
  quiz: {},             // { examenId: { best, attempts, last, history:[] } }
  answers: {},          // { preguntaId: { ok, seen } }
  srs: {},              // { cardId: { ef, n, interval, due } }
  streak: { count: 0, last: null },
  ytKey: '',
  notes: {},            // { claveTema: texto }
  checks: {}            // { checkId: bool }
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) } : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export const state = read();

let saveTimer;
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* cuota llena o modo privado */ }
  }, 200);
}

export function resetState() {
  try { localStorage.removeItem(KEY); } catch { /* noop */ }
  Object.assign(state, structuredClone(DEFAULT_STATE));
}

export function exportState() {
  return JSON.stringify(state, null, 2);
}

export function importState(json) {
  const data = JSON.parse(json);
  if (typeof data !== 'object' || data === null) throw new Error('Formato inválido');
  Object.assign(state, structuredClone(DEFAULT_STATE), data);
  save();
}

/* ─────────────────── Racha de estudio ─────────────────── */

export function touchStreak() {
  const today = todayKey();
  const s = state.streak;
  if (s.last === today) return s.count;
  const yesterday = todayKey(new Date(Date.now() - 864e5));
  s.count = s.last === yesterday ? s.count + 1 : 1;
  s.last = today;
  save();
  return s.count;
}

export function markVisited(route) {
  state.visited[route] = Date.now();
  save();
}

/* ─────────────────── Progreso ─────────────────── */

export function recordAnswer(qid, ok) {
  const a = state.answers[qid] || { ok: 0, seen: 0 };
  a.seen++;
  if (ok) a.ok++;
  state.answers[qid] = a;
  save();
}

export function recordQuiz(examId, pct, detail) {
  const q = state.quiz[examId] || { best: 0, attempts: 0, history: [] };
  q.attempts++;
  q.last = pct;
  q.best = Math.max(q.best, pct);
  q.history.push({ d: Date.now(), pct });
  if (q.history.length > 30) q.history = q.history.slice(-30);
  if (detail) q.detail = detail;
  state.quiz[examId] = q;
  save();
}

/** Dominio por módulo: 0–100 según respuestas correctas registradas. */
export function masteryByModule(preguntas) {
  const acc = {};
  preguntas.forEach(p => {
    const a = state.answers[p.id];
    if (!a || !a.seen) return;
    acc[p.modulo] = acc[p.modulo] || { ok: 0, seen: 0 };
    acc[p.modulo].ok += a.ok;
    acc[p.modulo].seen += a.seen;
  });
  const out = {};
  Object.entries(acc).forEach(([k, v]) => { out[k] = Math.round((v.ok / v.seen) * 100); });
  return out;
}

export function overallProgress(preguntas, totalRoutes) {
  const answered = Object.keys(state.answers).length;
  const coverage = preguntas.length ? Math.min(1, answered / preguntas.length) : 0;
  const explored = totalRoutes ? Math.min(1, Object.keys(state.visited).length / totalRoutes) : 0;
  const acc = (() => {
    const vals = Object.values(state.answers);
    if (!vals.length) return 0;
    const ok = vals.reduce((s, v) => s + v.ok, 0);
    const seen = vals.reduce((s, v) => s + v.seen, 0);
    return seen ? ok / seen : 0;
  })();
  return Math.round((coverage * 0.4 + explored * 0.2 + acc * 0.4) * 100);
}

/* ─────────────────── SRS (SM-2 simplificado) ─────────────────── */

/**
 * Algoritmo SM-2 (Wozniak & Gorzelanczyk, 1990), implementación abreviada.
 * quality: 0 = fallo, 3 = difícil, 4 = bien, 5 = fácil.
 */
export function reviewCard(cardId, quality) {
  const c = state.srs[cardId] || { ef: 2.5, n: 0, interval: 0, due: 0 };
  if (quality < 3) {
    c.n = 0;
    c.interval = 1;
  } else {
    c.n += 1;
    if (c.n === 1) c.interval = 1;
    else if (c.n === 2) c.interval = 6;
    else c.interval = Math.round(c.interval * c.ef);
    c.ef = Math.max(1.3, c.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  }
  c.due = Date.now() + c.interval * 864e5;
  c.last = Date.now();
  state.srs[cardId] = c;
  save();
  return c;
}

export function dueCards(allIds) {
  const now = Date.now();
  const nuevas = allIds.filter(id => !state.srs[id]);
  const vencidas = allIds.filter(id => state.srs[id] && state.srs[id].due <= now);
  return { nuevas, vencidas, total: nuevas.length + vencidas.length };
}

/* ─────────────────── Helpers de render ─────────────────── */

export function sectionHead(title, sub, color) {
  return `<div class="sect__head">
    <div><h2><span class="dot" style="${color ? `background:${color};box-shadow:0 0 0 4px ${color}22` : ''}"></span>${esc(title)}</h2>
    ${sub ? `<p>${md(sub)}</p>` : ''}</div>
  </div>`;
}

export function chipList(items, cls = '') {
  return `<div class="chips">${items.map(i => `<span class="chip ${cls}">${esc(i)}</span>`).join('')}</div>`;
}

export function progRow(label, pct, color) {
  return `<div class="prog-row">
    <span>${esc(label)}</span>
    <span class="prog"><span class="prog__fill" style="width:${pct}%${color ? `;background:${color}` : ''}"></span></span>
    <b>${pct}%</b>
  </div>`;
}
