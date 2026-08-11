/**
 * app.js — shell de la aplicación: router hash, tema, menú móvil,
 * command palette con índice de búsqueda global y montaje de vistas.
 *
 * Creado por Pierre R.
 */

import { $, $$, esc, norm, state, save, paintIcons, observeReveal, touchStreak, markVisited } from './core.js';
import * as Panel from './views/panel.js';
import * as Normas from './views/normas.js';
import * as Practica from './views/practica.js';
import * as Recursos from './views/recursos.js';

import { CLAUSULAS_45001, DEFINICIONES_45001 } from '../data/iso45001.js';
import { CLAUSULAS_14001, PRINCIPIOS_AUDITORIA, TIPOS_HALLAZGO } from '../data/iso14001.js';
import { NORMAS_SST } from '../data/legal-sst.js';
import { NORMAS_AMBIENTALES } from '../data/legal-ambiental.js';
import { GLOSARIO } from '../data/glosario.js';
import { MODULOS } from '../data/programa.js';
import { PREGUNTAS } from '../data/banco-preguntas.js';
import { INTERPRETACIONES } from '../data/perfiles.js';
import { ORGANISMOS } from '../data/certificacion.js';

/* ─────────────────── Rutas ─────────────────── */

const ROUTES = {
  '': Panel.dashboard,
  'programa': Panel.programa,
  'ruta': Panel.ruta,
  'iso45001': Normas.iso45001,
  'iso14001': Normas.iso14001,
  'iso19011': Normas.iso19011,
  'legal-sst': Normas.legalSST,
  'legal-amb': Normas.legalAmbiental,
  'iperc': Normas.iperc,
  'accidentes': Normas.accidentes,
  'examenes': Practica.examenes,
  'tarjetas': Practica.tarjetas,
  'casos': Practica.casos,
  'perfiles': Practica.perfiles,
  'glosario': Recursos.glosario,
  'videos': Recursos.videos,
  'certificacion': Recursos.certificacion,
  'docente': Recursos.docente,
  'alumno': Recursos.alumno
};

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [route, frag] = raw.split('#');
  return { route: route || '', frag: frag || '' };
}

function render() {
  const { route, frag } = parseHash();
  const view = ROUTES[route] || notFound;
  const host = $('#view');

  const out = view();
  if (typeof out === 'string') {
    host.innerHTML = out;
  } else {
    host.innerHTML = out.html;
    if (typeof out.mount === 'function') out.mount();
  }

  markVisited(route || 'dashboard');
  paintIcons(host);
  observeReveal(host);
  highlightNav(route);
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });

  if (frag) {
    requestAnimationFrame(() => {
      const el = document.getElementById(frag) || document.getElementById(frag.replace(/[:.]/g, '-'));
      if (el) {
        if (el.tagName === 'DETAILS') el.open = true;
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.style.transition = 'box-shadow .5s';
        el.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--accent) 45%, transparent)';
        setTimeout(() => { el.style.boxShadow = ''; }, 1800);
      }
    });
  }

  wireFilters();
  closeMenu();
  document.title = `${route ? titleOf(route) + ' · ' : ''}SSOMA Lab — por Pierre R.`;
}

function titleOf(route) {
  const map = {
    programa: 'El programa', ruta: 'Ruta a auditor', iso45001: 'ISO 45001:2018', iso14001: 'ISO 14001:2015',
    iso19011: 'ISO 19011:2018', 'legal-sst': 'Normativa SST', 'legal-amb': 'Normativa ambiental',
    iperc: 'IPERC y controles', accidentes: 'Investigación de accidentes', examenes: 'Exámenes',
    tarjetas: 'Tarjetas SRS', casos: 'Casos de auditoría', perfiles: 'Multi-perfil', glosario: 'Glosario',
    videos: 'Videoteca', certificacion: 'Certificación', docente: 'Plan docente', alumno: 'Plan del alumno'
  };
  return map[route] || 'Inicio';
}

function notFound() {
  return `<div class="empty">
    <h1>404</h1>
    <p>Esa sección no existe. <a href="#/">Volver al inicio</a>.</p>
  </div>`;
}

function highlightNav(route) {
  const key = route || 'dashboard';
  $$('.navgroup a').forEach(a => a.classList.toggle('is-active', a.dataset.nav === key));
}

/* ─────────────────── Filtros de listas ─────────────────── */

function wireFilters() {
  wireFilter('#f45', '#list45', (el, f) => {
    if (f === 'all') return true;
    if (f === 'key') return el.hasAttribute('data-key');
    const num = el.querySelector('.acc__num')?.textContent || '';
    return num.split('.')[0] === f;
  });
  wireFilter('#fsst', '#listsst', matchNorma);
  wireFilter('#famb', '#listamb', matchNorma);
}

function matchNorma(el, f) {
  if (f === 'all') return true;
  const txt = el.querySelector('.acc__title')?.textContent || '';
  const derog = el.textContent.includes('Derogada');
  if (f === 'Referencia') return derog;
  if (derog) return false;
  if (f === 'Ley') return /^\s*Ley/i.test(txt);
  if (f === 'Decreto') return /D\.?\s?S\.?|Decreto/i.test(txt);
  if (f === 'Resolución') return /R\.?\s?M\.?|Resolución/i.test(txt);
  return true;
}

function wireFilter(barSel, listSel, test) {
  const bar = $(barSel), list = $(listSel);
  if (!bar || !list) return;
  const chips = $$('.chip', bar);
  chips.forEach(ch => {
    const act = () => {
      chips.forEach(c => c.setAttribute('aria-pressed', String(c === ch)));
      const f = ch.dataset.f;
      $$(':scope > details', list).forEach(d => { d.hidden = !test(d, f); });
    };
    ch.addEventListener('click', act);
    ch.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
  });
}

/* ─────────────────── Índice de búsqueda global ─────────────────── */

const INDEX = [];

function buildIndex() {
  MODULOS.forEach(m => INDEX.push({ tag: 'Módulo', title: `M${m.orden} · ${m.titulo}`, sub: m.resumen, href: `#/programa#${m.id}`, text: m.titulo + ' ' + m.resumen + ' ' + m.temario.join(' ') }));
  CLAUSULAS_45001.forEach(c => INDEX.push({ tag: 'ISO 45001', title: `§${c.num} ${c.titulo}`, sub: c.resumen, href: `#/iso45001#${c.id.replace(/[:.]/g, '-')}`, text: c.num + ' ' + c.titulo + ' ' + c.resumen + ' ' + (c.trampa || '') }));
  CLAUSULAS_14001.forEach(c => INDEX.push({ tag: 'ISO 14001', title: `§${c.num} ${c.titulo}`, sub: c.resumen, href: `#/iso14001#${c.id.replace(/[:.]/g, '-')}`, text: c.num + ' ' + c.titulo + ' ' + c.resumen }));
  PRINCIPIOS_AUDITORIA.forEach(p => INDEX.push({ tag: 'ISO 19011', title: `Principio ${p.n}: ${p.nombre}`, sub: p.descripcion, href: '#/iso19011', text: p.nombre + ' ' + p.descripcion }));
  TIPOS_HALLAZGO.forEach(h => INDEX.push({ tag: 'Hallazgo', title: h.tipo, sub: h.definicion, href: '#/iso19011', text: h.tipo + ' ' + h.definicion }));
  NORMAS_SST.forEach(n => INDEX.push({ tag: 'Legal SST', title: `${n.numero} — ${n.nombre}`, sub: n.resumen, href: `#/legal-sst#${n.id}`, text: n.numero + ' ' + n.nombre + ' ' + n.resumen + ' ' + (n.articulosClave || []).map(a => a.art + ' ' + a.titulo + ' ' + a.contenido).join(' ') }));
  NORMAS_AMBIENTALES.forEach(n => INDEX.push({ tag: 'Legal amb.', title: `${n.numero} — ${n.nombre}`, sub: n.resumen, href: `#/legal-amb#${n.id}`, text: n.numero + ' ' + n.nombre + ' ' + n.resumen + ' ' + (n.articulosClave || []).map(a => a.art + ' ' + a.titulo + ' ' + a.contenido).join(' ') }));
  GLOSARIO.forEach(g => INDEX.push({ tag: 'Glosario', title: g.t, sub: g.d, href: '#/glosario', text: g.t + ' ' + (g.en || '') + ' ' + g.d + ' ' + (g.n || '') }));
  DEFINICIONES_45001.forEach(d => INDEX.push({ tag: 'Definición', title: d.termino, sub: d.definicion, href: '#/iso45001', text: d.termino + ' ' + d.definicion + ' ' + (d.matiz || '') }));
  INTERPRETACIONES.forEach(i => INDEX.push({ tag: 'Multi-perfil', title: i.tema, sub: i.contexto, href: '#/perfiles', text: i.tema + ' ' + i.contexto + ' ' + i.sintesisAuditor }));
  ORGANISMOS.forEach(o => INDEX.push({ tag: 'Certificación', title: o.nombre, sub: o.fortaleza, href: '#/certificacion', text: o.nombre + ' ' + o.tipo + ' ' + o.fortaleza }));
  PREGUNTAS.forEach(p => INDEX.push({ tag: 'Pregunta', title: p.pregunta.slice(0, 90), sub: p.explicacion.slice(0, 110), href: '#/examenes', text: p.pregunta + ' ' + p.explicacion + ' ' + p.tema }));
  INDEX.forEach(i => { i._n = norm(i.text); });
}

function searchIndex(q, limit = 24) {
  const nq = norm(q).trim();
  if (!nq) return [];
  const terms = nq.split(/\s+/);
  return INDEX
    .map(item => {
      let score = 0;
      const nt = norm(item.title);
      terms.forEach(t => {
        if (nt.includes(t)) score += 12;
        if (nt.startsWith(t)) score += 8;
        if (item._n.includes(t)) score += 3;
      });
      return score ? { item, score } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(r => r.item);
}

/* ─────────────────── Command palette ─────────────────── */

function initPalette() {
  const pal = $('#palette'), input = $('#palette-q'), out = $('#palette-results');
  let active = 0, results = [];

  const open = () => {
    pal.hidden = false;
    input.value = '';
    out.innerHTML = suggestions();
    input.focus();
    document.body.style.overflow = 'hidden';
  };
  const close = () => { pal.hidden = true; document.body.style.overflow = ''; };

  function suggestions() {
    const picks = [
      { tag: 'Ir a', title: 'Examen diagnóstico', sub: '15 preguntas para ubicar tu punto de partida', href: '#/examenes' },
      { tag: 'Ir a', title: 'ISO 45001 §8.1.2 — Jerarquía de controles', sub: 'La cláusula con más no conformidades reales', href: '#/iso45001#45001-8-1-2' },
      { tag: 'Ir a', title: 'Los 9 registros obligatorios', sub: 'D.S. 005-2012-TR art. 33 · plazos 20/10/5', href: '#/legal-sst#ds-005-2012-tr' },
      { tag: 'Ir a', title: 'ECA vs. LMP', sub: 'La distinción ambiental más preguntada', href: '#/iso14001' },
      { tag: 'Ir a', title: 'Curso aprobado ≠ auditor certificado', sub: 'Qué te entrega realmente cada certificación', href: '#/certificacion' }
    ];
    results = picks;
    active = 0;
    return `<div style="padding:.4rem .7rem;font-size:.7rem;color:var(--text-dim);font-weight:800;letter-spacing:.06em">SUGERENCIAS</div>` + rows(picks);
  }

  function rows(items) {
    return items.map((r, i) => `
      <a class="pres ${i === active ? 'is-active' : ''}" href="${esc(r.href)}" data-i="${i}">
        <span class="pres__tag">${esc(r.tag)}</span>
        <span class="pres__body"><strong>${esc(r.title)}</strong><small>${esc(r.sub || '')}</small></span>
      </a>`).join('');
  }

  function paint() {
    const q = input.value.trim();
    if (!q) { out.innerHTML = suggestions(); return; }
    results = searchIndex(q);
    active = 0;
    out.innerHTML = results.length
      ? `<div style="padding:.4rem .7rem;font-size:.7rem;color:var(--text-dim);font-weight:800">${results.length} RESULTADO(S)</div>` + rows(results)
      : '<div class="palette__empty">Sin coincidencias. Prueba con “IPERC”, “29783”, “jerarquía”, “ECA”, “no conformidad”…</div>';
  }

  input.addEventListener('input', paint);
  out.addEventListener('click', e => { if (e.target.closest('.pres')) close(); });

  pal.addEventListener('click', e => { if (e.target.dataset.close !== undefined) close(); });
  $('#btn-search').addEventListener('click', open);

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? open() : close(); return; }
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && pal.hidden) { e.preventDefault(); open(); return; }
    if (pal.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (!results.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
      $$('.pres', out).forEach((el, i) => el.classList.toggle('is-active', i === active));
      $$('.pres', out)[active]?.scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const r = results[active];
      if (r) { location.hash = r.href.replace(/^#/, '#'); close(); }
    }
  });
}

/* ─────────────────── Tema y menú ─────────────────── */

function initTheme() {
  const apply = t => {
    if (t) document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0B0B12' : '#ffffff');
  };
  apply(state.theme);
  $('#btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? null : 'dark';
    save();
    apply(state.theme);
  });
}

function closeMenu() {
  $('#sidenav')?.classList.remove('is-open');
  $('#btn-menu')?.setAttribute('aria-expanded', 'false');
  const s = $('#scrim');
  if (s) s.hidden = true;
}

function initMenu() {
  const nav = $('#sidenav'), btn = $('#btn-menu'), scrim = $('#scrim');
  btn.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    scrim.hidden = !open;
  });
  scrim.addEventListener('click', closeMenu);
}

/* ─────────────────── Arranque ─────────────────── */

function boot() {
  buildIndex();
  initTheme();
  initMenu();
  initPalette();
  paintIcons();
  Practica.setRefresh(render);

  const streak = touchStreak();
  const chip = $('#streak-count');
  if (chip) chip.textContent = streak;

  window.addEventListener('hashchange', render);
  render();

  // Registro discreto en consola para quien inspeccione el proyecto.
  console.info('%cSSOMA Lab', 'font-weight:800;font-size:14px;color:#7C3AED', '— creado por Pierre R. · datos locales, sin backend.');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
