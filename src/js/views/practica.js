/**
 * views/practica.js — Exámenes, tarjetas SRS, casos de auditoría y multi-perfil.
 * Las vistas devuelven { html, mount } cuando necesitan interactividad.
 */

import { $, $$, esc, md, shuffle, fmtTime, sectionHead, chipList, state, recordAnswer, recordQuiz, reviewCard, dueCards, toast, observeReveal } from '../core.js';
import { donut, sparkline } from '../viz.js';
import { PREGUNTAS, EXAMENES, CASOS_AUDITORIA } from '../../data/banco-preguntas.js';
import { PERFILES, INTERPRETACIONES, ESCENARIOS_ROL } from '../../data/perfiles.js';
import { GLOSARIO } from '../../data/glosario.js';
import { MODULOS } from '../../data/programa.js';
import { SRS_CONFIG } from '../../data/planes.js';

const modName = id => MODULOS.find(m => m.id === id)?.titulo || 'Transversal';
const modColor = id => MODULOS.find(m => m.id === id)?.color || '#7C3AED';

/* ═══════════════════════ EXÁMENES ═══════════════════════ */

function pickQuestions(exam) {
  let pool = PREGUNTAS;
  const f = exam.filtro || {};
  if (f.modulo) pool = pool.filter(p => f.modulo.includes(p.modulo));
  if (f.dificultad) pool = pool.filter(p => f.dificultad.includes(p.dificultad));
  return shuffle(pool).slice(0, Math.min(exam.preguntas, pool.length));
}

function isCorrect(q, sel) {
  if (Array.isArray(q.correcta)) {
    const a = [...q.correcta].sort().join(','), b = [...sel].sort().join(',');
    return a === b;
  }
  return sel.length === 1 && sel[0] === q.correcta;
}

export function examenes() {
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#7C3AED,#2563EB 55%,#0891B2)">
    <span class="hero__eyebrow">🎯 Evaluación interna</span>
    <h1>Exámenes y validación</h1>
    <p>${PREGUNTAS.length} preguntas con explicación razonada y fuente verificable. Úsalos <strong>antes</strong> de estudiar el tema, no solo después: la recuperación activa retiene más que releer.</p>
  </div>

  <div id="exam-host">
    <section class="sect">
      ${sectionHead('Elige tu evaluación', 'Cada examen sortea preguntas del banco, así que dos intentos nunca son idénticos.')}
      <div class="grid grid--3 stagger">
        ${EXAMENES.map(e => {
          const q = state.quiz[e.id];
          const pool = pickQuestions(e).length;
          return `<div class="card card--hover reveal" id="${esc(e.id)}">
            <span class="card__bar" style="background:${e.id === 'ex-auditor' ? 'var(--grad-heat)' : 'var(--grad-brand)'}"></span>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.5rem">
              <h3 style="font-size:1rem;margin:0">${esc(e.nombre)}</h3>
              ${q ? `<span class="chip ${q.best >= e.aprobacion ? 'chip--ok' : 'chip--warn'}">Mejor ${q.best}%</span>` : ''}
            </div>
            <p style="font-size:.8125rem;color:var(--text-soft);margin:.4rem 0">${esc(e.descripcion)}</p>
            <div class="chips" style="margin-bottom:.8rem">
              <span class="chip">${Math.min(e.preguntas, pool)} ítems</span>
              <span class="chip">⏱ ${e.minutos} min</span>
              <span class="chip">Aprueba ≥ ${e.aprobacion}%</span>
              ${q ? `<span class="chip">${q.attempts} intento(s)</span>` : ''}
            </div>
            ${q?.history?.length > 1 ? `<div style="margin-bottom:.6rem">${sparkline(q.history.map(h => h.pct), 260, 44)}</div>` : ''}
            <button class="btn btn--primary btn--sm" data-start="${esc(e.id)}">Comenzar</button>
          </div>`;
        }).join('')}
      </div>
    </section>

    <section class="sect">
      <div class="note note--info">
        <div class="note__t">🧪 Cómo usar estos exámenes</div>
        <p><strong>1.</strong> Falla a propósito la primera vez: el error genera el enganche que la relectura no produce. <strong>2.</strong> Lee siempre la explicación, incluso cuando aciertes — a veces se acierta por la razón equivocada. <strong>3.</strong> Repite el mismo examen a los 3, 7 y 16 días. <strong>4.</strong> Cuando superes el 85 % en el simulacro de Auditor Líder, estás en el nivel al que apunta un curso CQI/IRCA de 40 horas.</p>
      </div>
    </section>
  </div>`;

  return { html, mount: mountExamenes };
}

function mountExamenes() {
  $$('[data-start]').forEach(b => b.addEventListener('click', () => runExam(b.dataset.start)));
  // Deep link tipo #/examenes#ex-m3
  const frag = location.hash.split('#')[2];
  if (frag && EXAMENES.some(e => e.id === frag)) {
    const el = document.getElementById(frag);
    if (el) el.scrollIntoView({ block: 'center' });
  }
}

function runExam(examId) {
  const exam = EXAMENES.find(e => e.id === examId);
  if (!exam) return;
  const qs = pickQuestions(exam);
  if (!qs.length) { toast('No hay preguntas disponibles para este filtro.', 'warn'); return; }

  const host = $('#exam-host');
  let idx = 0, selected = [], answered = false;
  const results = [];
  let left = exam.minutos * 60;
  let timer = null;

  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  function render() {
    const q = qs[idx];
    const multi = Array.isArray(q.correcta);
    host.innerHTML = `
      <div class="quiz">
        <div class="quiz__meta">
          <span><strong>${esc(exam.nombre)}</strong> · ${idx + 1} de ${qs.length}</span>
          <span class="quiz__timer ${left < 60 ? 'is-low' : ''}" id="timer">${fmtTime(left)}</span>
        </div>
        <div class="quiz__bar"><span class="quiz__fill" style="width:${(idx / qs.length) * 100}%"></span></div>
        <div class="chips" style="margin-bottom:.8rem">
          <span class="chip" style="background:${modColor(q.modulo)}1a;color:${modColor(q.modulo)};border-color:${modColor(q.modulo)}44">${esc(modName(q.modulo))}</span>
          <span class="chip">${esc(q.tema)}</span>
          <span class="chip ${q.dificultad === 3 ? 'chip--danger' : q.dificultad === 2 ? 'chip--warn' : ''}">${'★'.repeat(q.dificultad)}</span>
          ${multi ? '<span class="chip chip--info">Respuesta múltiple</span>' : ''}
        </div>
        <p class="quiz__q">${esc(q.pregunta)}</p>
        <div id="opts">
          ${q.opciones.map((o, i) => `
            <button class="opt" data-i="${i}">
              <span class="opt__k">${String.fromCharCode(65 + i)}</span>
              <span>${esc(o)}</span>
            </button>`).join('')}
        </div>
        <div id="after"></div>
        <div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap">
          <button class="btn btn--primary" id="btn-confirm" disabled>Confirmar respuesta</button>
          <button class="btn btn--ghost" id="btn-quit">Salir del examen</button>
        </div>
      </div>`;

    $$('#opts .opt').forEach(btn => btn.addEventListener('click', () => {
      if (answered) return;
      const i = +btn.dataset.i;
      if (multi) {
        const at = selected.indexOf(i);
        if (at >= 0) selected.splice(at, 1); else selected.push(i);
      } else selected = [i];
      $$('#opts .opt').forEach(b => b.classList.toggle('is-sel', selected.includes(+b.dataset.i)));
      $('#btn-confirm').disabled = selected.length === 0;
    }));

    $('#btn-confirm').addEventListener('click', confirm);
    $('#btn-quit').addEventListener('click', () => { stop(); location.hash = '#/examenes'; router$refresh(); });
  }

  function confirm() {
    if (answered) { next(); return; }
    const q = qs[idx];
    const ok = isCorrect(q, selected);
    answered = true;
    results.push({ q, ok, selected: [...selected] });
    recordAnswer(q.id, ok);

    const correct = Array.isArray(q.correcta) ? q.correcta : [q.correcta];
    $$('#opts .opt').forEach(b => {
      const i = +b.dataset.i;
      b.disabled = true;
      b.classList.remove('is-sel');
      if (correct.includes(i)) b.classList.add('is-ok');
      else if (selected.includes(i)) b.classList.add('is-bad');
    });

    $('#after').innerHTML = `
      <div class="explain">
        <b>${ok ? '✅ Correcto' : '❌ Incorrecto'}.</b> ${esc(q.explicacion)}
        <span class="explain__src">Fuente: ${esc(q.fuente)}</span>
      </div>`;
    const btn = $('#btn-confirm');
    btn.disabled = false;
    btn.textContent = idx + 1 === qs.length ? 'Ver resultados' : 'Siguiente pregunta →';
  }

  function next() {
    idx++; selected = []; answered = false;
    if (idx >= qs.length) { finish(); return; }
    render();
  }

  function finish() {
    stop();
    const ok = results.filter(r => r.ok).length;
    const pct = Math.round((ok / qs.length) * 100);
    const pass = pct >= exam.aprobacion;
    recordQuiz(exam.id, pct);
    const byMod = {};
    results.forEach(r => {
      byMod[r.q.modulo] = byMod[r.q.modulo] || { ok: 0, t: 0 };
      byMod[r.q.modulo].t++;
      if (r.ok) byMod[r.q.modulo].ok++;
    });

    host.innerHTML = `
      <div class="quiz">
        <div class="card" style="text-align:center">
          <span class="card__bar" style="background:${pass ? 'linear-gradient(90deg,#16A34A,#22C55E)' : 'var(--grad-heat)'}"></span>
          <div class="score-ring">${donut(pct, pass ? 'APROBADO' : 'NO APROBADO', pass ? '#16A34A' : '#EA580C')}</div>
          <h2 style="margin-bottom:.2rem">${ok} de ${qs.length} correctas</h2>
          <p style="color:var(--text-dim)">${pass ? `Superaste el umbral de ${exam.aprobacion}%. ` : `El umbral es ${exam.aprobacion}%. `}${pass ? 'Repite este examen en 3, 7 y 16 días para consolidar.' : 'Revisa las explicaciones y vuelve a intentarlo: el error es la parte útil del proceso.'}</p>
          <div style="display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin-top:1rem">
            <button class="btn btn--primary" id="btn-again">Repetir examen</button>
            <button class="btn btn--ghost" id="btn-back">Volver a exámenes</button>
          </div>
        </div>

        <div class="card" style="margin-top:1rem">
          <h3>Desempeño por módulo</h3>
          ${Object.entries(byMod).map(([m, v]) => `
            <div class="prog-row">
              <span style="flex:0 0 150px;font-size:.8125rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(modName(m))}</span>
              <span class="prog"><span class="prog__fill" style="width:${(v.ok / v.t) * 100}%;background:${modColor(m)}"></span></span>
              <b>${v.ok}/${v.t}</b>
            </div>`).join('')}
        </div>

        <div class="card" style="margin-top:1rem">
          <h3>Revisión detallada</h3>
          ${results.map((r, i) => `
            <details class="acc">
              <summary>
                <span class="acc__num ${r.ok ? '' : ''}" style="background:${r.ok ? '#16A34A22' : '#DC262622'};color:${r.ok ? '#16A34A' : '#DC2626'}">${r.ok ? '✓' : '✕'}</span>
                <span class="acc__title" style="font-weight:600;font-size:.875rem">${i + 1}. ${esc(r.q.pregunta.slice(0, 90))}${r.q.pregunta.length > 90 ? '…' : ''}</span>
              </summary>
              <div class="acc__body">
                <p style="font-size:.875rem;font-weight:700">${esc(r.q.pregunta)}</p>
                <ul style="font-size:.8125rem;list-style:none;padding:0">
                  ${r.q.opciones.map((o, oi) => {
                    const correct = (Array.isArray(r.q.correcta) ? r.q.correcta : [r.q.correcta]).includes(oi);
                    const chosen = r.selected.includes(oi);
                    return `<li style="padding:.3rem .5rem;border-radius:6px;${correct ? 'background:#16A34A18;font-weight:700' : chosen ? 'background:#DC262618' : ''}">${correct ? '✅' : chosen ? '❌' : '▫️'} ${esc(o)}</li>`;
                  }).join('')}
                </ul>
                <div class="explain">${esc(r.q.explicacion)}<span class="explain__src">Fuente: ${esc(r.q.fuente)}</span></div>
              </div>
            </details>`).join('')}
        </div>
      </div>`;

    $('#btn-again').addEventListener('click', () => runExam(examId));
    $('#btn-back').addEventListener('click', () => { location.hash = '#/examenes'; router$refresh(); });
    toast(pass ? `¡Aprobado con ${pct}%!` : `${pct}% — sigue practicando`, pass ? 'ok' : 'warn');
  }

  render();
  timer = setInterval(() => {
    left--;
    const t = $('#timer');
    if (t) { t.textContent = fmtTime(left); t.classList.toggle('is-low', left < 60); }
    if (left <= 0) { stop(); finish(); }
    if (!document.body.contains(host)) stop();
  }, 1000);
}

/* Permite que la vista se re-renderice desde el módulo (inyectado por app.js) */
let router$refresh = () => location.reload();
export function setRefresh(fn) { router$refresh = fn; }

/* ═══════════════════════ TARJETAS SRS ═══════════════════════ */

export function tarjetas() {
  const cards = GLOSARIO.map(g => ({ id: 'g:' + g.t, front: g.t, back: g.d, note: g.n, src: g.src, cat: g.cat }));
  const due = dueCards(cards.map(c => c.id));

  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#DB2777,#7C3AED 55%,#2563EB)">
    <span class="hero__eyebrow">🃏 Repetición espaciada</span>
    <h1>Tarjetas de memoria</h1>
    <p>${cards.length} términos con el algoritmo <strong>SM-2</strong>: cada tarjeta reaparece justo antes de que la olvides. Es el mismo principio que usan Anki y SuperMemo.</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>${due.nuevas.length}</b><span>Nuevas</span></div>
      <div class="hero__stat"><b>${due.vencidas.length}</b><span>Para repasar</span></div>
      <div class="hero__stat"><b>${Object.keys(state.srs).length}</b><span>En estudio</span></div>
    </div>
  </div>
  <div id="srs-host"></div>`;

  return {
    html,
    mount() {
      const host = $('#srs-host');
      const queue = [...due.vencidas, ...due.nuevas.slice(0, 20)];
      let i = 0;

      function render() {
        if (i >= queue.length) {
          host.innerHTML = `<section class="sect"><div class="card" style="text-align:center;padding:2.5rem">
            <div style="font-size:3rem">🎉</div>
            <h2>Sesión completa</h2>
            <p style="color:var(--text-dim)">Repasaste ${queue.length} tarjeta(s). El algoritmo ya programó cuándo vuelve cada una.</p>
            <a class="btn btn--primary" href="#/glosario">Explorar el glosario completo</a>
          </div></section>`;
          return;
        }
        const card = cards.find(c => c.id === queue[i]);
        const meta = state.srs[card.id];
        host.innerHTML = `
        <section class="sect">
          <div class="quiz__meta"><span>${i + 1} de ${queue.length}</span><span class="chip">${meta ? `Intervalo ${meta.interval} d · FE ${meta.ef.toFixed(2)}` : 'Tarjeta nueva'}</span></div>
          <div class="quiz__bar" style="margin-bottom:1.2rem"><span class="quiz__fill" style="width:${(i / queue.length) * 100}%"></span></div>
          <div class="flash" id="flash">
            <div class="flash__inner">
              <div class="flash__face flash__front">
                <span class="chip chip--accent" style="align-self:flex-start">${esc(card.cat)}</span>
                <h2 style="text-align:center;margin:1rem 0">${esc(card.front)}</h2>
                <p style="text-align:center;color:var(--text-dim);font-size:.8125rem;margin:0">Toca la tarjeta para ver la definición</p>
              </div>
              <div class="flash__face flash__back">
                <p style="font-size:.9375rem">${esc(card.back)}</p>
                ${card.note ? `<p style="font-size:.8125rem;color:var(--text-soft);border-left:3px solid var(--amber-500);padding-left:.6rem">💡 ${esc(card.note)}</p>` : ''}
                <small style="color:var(--text-dim);font-style:italic">${esc(card.src || '')}</small>
              </div>
            </div>
          </div>
          <div id="grade" style="display:none;gap:.5rem;justify-content:center;flex-wrap:wrap;margin-top:1.2rem">
            ${SRS_CONFIG.calidades.map(q => `<button class="btn btn--ghost btn--sm" data-q="${q.valor}" style="border-color:${q.color};color:${q.color}"><strong>${esc(q.etiqueta)}</strong></button>`).join('')}
          </div>
        </section>`;

        const flash = $('#flash');
        flash.addEventListener('click', () => {
          flash.classList.add('is-flipped');
          $('#grade').style.display = 'flex';
        });
        $$('#grade [data-q]').forEach(b => b.addEventListener('click', () => {
          reviewCard(card.id, +b.dataset.q);
          i++; render();
        }));
      }
      render();
    }
  };
}

/* ═══════════════════════ CASOS ═══════════════════════ */

export function casos() {
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#B91C1C,#EA580C 55%,#CA8A04)">
    <span class="hero__eyebrow">📂 Práctica de auditoría</span>
    <h1>Casos de auditoría resueltos</h1>
    <p>Evidencias reales de campo. Intenta redactar tus propias no conformidades antes de abrir la solución: la diferencia entre lo que escribiste y lo que aparece es exactamente tu brecha profesional.</p>
  </div>

  ${CASOS_AUDITORIA.map((c, ci) => `
    <section class="sect">
      <div class="card reveal">
        <span class="card__bar" style="background:var(--grad-heat)"></span>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.6rem;flex-wrap:wrap">
          <h2 style="margin:0;font-size:1.25rem">${esc(c.titulo)}</h2>
          <span class="chip chip--warn">${esc(c.sector)}</span>
        </div>
        <p style="font-size:.875rem;color:var(--text-soft)">${esc(c.contexto)}</p>

        <div class="block block--evid">
          <p class="block__t">🔎 Evidencias recogidas</p>
          <ul>${c.evidencias.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
        </div>

        <div class="note note--info"><div class="note__t">✍️ Tu turno</div><p>${esc(c.tarea)}</p></div>

        <textarea id="caso-${ci}" rows="5" placeholder="Redacta aquí tus hallazgos: requisito + evidencia + desviación…" style="margin-bottom:.7rem"></textarea>

        <details class="acc">
          <summary><span class="acc__num" style="background:#DC262622;color:#DC2626">SOL</span><span class="acc__title">Ver solución del auditor (${c.solucion.length} hallazgos)</span></summary>
          <div class="acc__body">
            ${c.solucion.map(s => `
              <div class="card card--flat" style="margin-bottom:.6rem;border-left:4px solid ${s.nc.includes('MAYOR') ? 'var(--danger)' : 'var(--orange-500)'}">
                <strong style="font-size:.8125rem;color:${s.nc.includes('MAYOR') ? 'var(--danger)' : 'var(--orange-600)'}">${esc(s.nc)}</strong>
                <p style="font-size:.8125rem;margin:.4rem 0 0;line-height:1.6">${esc(s.redaccion)}</p>
              </div>`).join('')}
            <div class="note note--ok" style="margin:.6rem 0 0"><div class="note__t">🎓 Lección</div><p>${esc(c.leccion)}</p></div>
          </div>
        </details>
      </div>
    </section>`).join('')}

  <section class="sect">
    ${sectionHead('Escenarios de rol', 'Situaciones donde el conocimiento técnico no basta: hace falta argumentar bajo presión.')}
    ${ESCENARIOS_ROL.map(e => {
      const p = PERFILES.find(x => x.id === e.tuRol);
      return `<details class="acc">
        <summary><span class="acc__num" style="background:${p.color}22;color:${p.color}">${p.avatar}</span><span class="acc__title">${esc(e.titulo)}</span><span class="chip">Rol: ${esc(p.nombre.split('(')[0].trim())}</span></summary>
        <div class="acc__body">
          <p style="font-size:.9375rem"><strong>Situación.</strong> ${esc(e.situacion)}</p>
          <div class="block block--q"><p class="block__t">🔑 Claves de la respuesta</p><ul>${e.claves.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div>
          <div class="block block--evid"><p class="block__t">🗣️ Respuesta modelo</p><p style="font-style:italic">${esc(e.respuestaModelo)}</p></div>
        </div>
      </details>`;
    }).join('')}
  </section>`;

  return { html, mount() { observeReveal(); } };
}

/* ═══════════════════════ PERFILES ═══════════════════════ */

export function perfiles() {
  const byId = Object.fromEntries(PERFILES.map(p => [p.id, p]));
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#7C3AED,#DB2777 55%,#F59E0B)">
    <span class="hero__eyebrow">👥 Interpretación multi-perfil</span>
    <h1>El mismo requisito, ocho lecturas</h1>
    <p>Un auditor líder no sabe más que los demás: sabe leer el mismo hecho desde todas las sillas de la mesa. Aquí entrenas exactamente eso.</p>
  </div>

  <section class="sect">
    ${sectionHead('Los ocho perfiles', 'Cada uno con su lente, su pregunta firma, su sesgo característico y su forma típica de expresarse.')}
    <div class="grid grid--2 stagger">
      ${PERFILES.map(p => `
        <div class="card reveal" style="border-left:4px solid ${p.color}">
          <div style="display:flex;gap:.7rem;align-items:center;margin-bottom:.4rem">
            <span class="perfil__av" style="border-color:${p.color};background:${p.color}14">${p.avatar}</span>
            <div><strong style="display:block;font-size:.9375rem">${esc(p.nombre)}</strong><span class="chip" style="background:${p.color}18;color:${p.color};border-color:${p.color}44">${esc(p.rol)}</span></div>
          </div>
          <p style="font-size:.8125rem;margin:.4rem 0"><strong>Lente:</strong> ${esc(p.lente)}</p>
          <div class="block block--q" style="margin:.4rem 0"><p class="block__t">Pregunta firma</p><p style="font-style:italic">“${esc(p.preguntaFirma)}”</p></div>
          <div class="block block--trap" style="margin:.4rem 0"><p class="block__t">Sesgo</p><p>${esc(p.sesgo)}</p></div>
          <div class="block block--evid" style="margin:0"><p class="block__t">Habla así</p><p style="font-style:italic">“${esc(p.fraseTipo)}”</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Interpretaciones cruzadas', 'Si puedes reconstruir de memoria las cuatro a seis lecturas de cada caso, dominas el tema a nivel de auditor líder.')}
    ${INTERPRETACIONES.map(it => `
      <details class="acc">
        <summary><span class="acc__num">💬</span><span class="acc__title">${esc(it.tema)}</span><span class="chip">${it.lecturas.length} lecturas</span></summary>
        <div class="acc__body">
          <div class="note note--info"><div class="note__t">Situación</div><p>${esc(it.contexto)}</p></div>
          ${it.lecturas.map(l => {
            const p = byId[l.perfil];
            return `<div class="perfil" style="border-left:4px solid ${p.color}">
              <span class="perfil__av" style="border-color:${p.color};background:${p.color}14">${p.avatar}</span>
              <div><strong style="color:${p.color}">${esc(p.nombre)}</strong><p>${esc(l.texto)}</p></div>
            </div>`;
          }).join('')}
          <div class="note note--ok" style="margin-top:.8rem"><div class="note__t">⚖️ Síntesis del auditor</div><p>${esc(it.sintesisAuditor)}</p></div>
        </div>
      </details>`).join('')}
  </section>`;

  return { html, mount() { observeReveal(); } };
}
