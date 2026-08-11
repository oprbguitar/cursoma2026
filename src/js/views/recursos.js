/**
 * views/recursos.js — Glosario, videoteca YouTube, certificación, plan docente y plan del alumno.
 */

import { $, $$, esc, md, norm, sectionHead, chipList, state, save, toast, observeReveal, exportState, importState, resetState } from '../core.js';
import { bars, flow } from '../viz.js';
import { GLOSARIO, CATEGORIAS_GLOSARIO } from '../../data/glosario.js';
import { ORGANISMOS, FUENTES_OFICIALES, ACLARACION_CERTIFICACION, COMPARATIVA_RUTAS, CHECKLIST_ANTES_DE_MATRICULARSE } from '../../data/certificacion.js';
import { PLAN_DOCENTE, PLAN_ALUMNO } from '../../data/planes.js';
import { MODULOS } from '../../data/programa.js';

const caret = `<svg class="acc__caret" width="16" height="16" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ═══════════════════════ GLOSARIO ═══════════════════════ */

export function glosario() {
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#0891B2,#7C3AED 55%,#DB2777)">
    <span class="hero__eyebrow">📖 Referencia</span>
    <h1>Glosario universal SSOMA</h1>
    <p>${GLOSARIO.length} términos de ISO 45001, ISO 14001, ISO 19011, normativa peruana, salud ocupacional y práctica de auditoría. Cada uno con su nota de auditor: el matiz que decide una respuesta.</p>
  </div>

  <section class="sect">
    <input type="search" id="g-search" placeholder="Buscar término, definición o fuente…" style="margin-bottom:.8rem">
    <div class="filterbar" id="g-filter">
      <span class="chip" role="button" tabindex="0" data-c="all" aria-pressed="true">Todas (${GLOSARIO.length})</span>
      ${CATEGORIAS_GLOSARIO.map(c => `<span class="chip" role="button" tabindex="0" data-c="${c.id}" aria-pressed="false" style="border-color:${c.color}55">${esc(c.nombre)} (${GLOSARIO.filter(g => g.cat === c.id).length})</span>`).join('')}
    </div>
    <p id="g-count" style="font-size:.8125rem;color:var(--text-dim)"></p>
    <div class="deflist" id="g-list"></div>
    <div class="empty" id="g-empty" hidden><p>Sin resultados. Prueba con otro término.</p></div>
  </section>`;

  return {
    html,
    mount() {
      const list = $('#g-list'), empty = $('#g-empty'), count = $('#g-count');
      let cat = 'all', q = '';

      function paint() {
        const nq = norm(q);
        const items = GLOSARIO.filter(g =>
          (cat === 'all' || g.cat === cat) &&
          (!nq || norm(g.t + ' ' + g.d + ' ' + (g.n || '') + ' ' + (g.en || '') + ' ' + (g.src || '')).includes(nq))
        ).sort((a, b) => a.t.localeCompare(b.t, 'es'));

        count.textContent = `${items.length} término(s)`;
        empty.hidden = items.length > 0;
        list.innerHTML = items.map(g => {
          const c = CATEGORIAS_GLOSARIO.find(x => x.id === g.cat);
          return `<div class="defitem">
            <dt>${esc(g.t)}
              ${g.en ? `<span class="chip" style="font-weight:600">${esc(g.en)}</span>` : ''}
              <span class="chip" style="background:${c.color}16;color:${c.color};border-color:${c.color}40">${esc(c.nombre)}</span>
            </dt>
            <dd>${esc(g.d)}
              ${g.n ? `<span class="nota">💡 ${esc(g.n)}</span>` : ''}
              ${g.src ? `<span style="display:block;margin-top:.3rem;font-size:.72rem;color:var(--text-dim);font-style:italic">${esc(g.src)}</span>` : ''}
            </dd>
          </div>`;
        }).join('');
      }

      $('#g-search').addEventListener('input', e => { q = e.target.value; paint(); });
      $$('#g-filter .chip').forEach(ch => ch.addEventListener('click', () => {
        cat = ch.dataset.c;
        $$('#g-filter .chip').forEach(x => x.setAttribute('aria-pressed', String(x === ch)));
        paint();
      }));
      paint();
    }
  };
}

/* ═══════════════════════ VIDEOTECA ═══════════════════════ */

const BUSQUEDAS_SUGERIDAS = [
  { t: 'ISO 45001:2018 interpretación de requisitos', m: 'm3' },
  { t: 'ISO 45001 cláusula 6 IPERC riesgos y oportunidades', m: 'm3' },
  { t: 'Ley 29783 seguridad y salud en el trabajo Perú explicada', m: 'm2' },
  { t: 'DS 005-2012-TR registros obligatorios SGSST', m: 'm2' },
  { t: 'Comité de seguridad y salud en el trabajo CSST Perú', m: 'm2' },
  { t: 'IPERC matriz RM 050-2013-TR ejemplo resuelto', m: 'm4' },
  { t: 'jerarquía de controles ISO 45001 ejemplos', m: 'm4' },
  { t: 'investigación de accidentes causa raíz método TASC', m: 'm5' },
  { t: 'modelo queso suizo Reason seguridad', m: 'm5' },
  { t: 'exámenes médicos ocupacionales RM 312-2011 MINSA', m: 'm6' },
  { t: 'ISO 14001:2015 aspectos e impactos ambientales', m: 'm8' },
  { t: 'ECA y LMP diferencia Perú OEFA', m: 'm7' },
  { t: 'SEIA certificación ambiental SENACE Perú', m: 'm7' },
  { t: 'ISO 19011:2018 auditoría sistemas de gestión', m: 'm8' },
  { t: 'redacción de no conformidades auditoría ISO', m: 'm8' },
  { t: 'inspección SUNAFIL multas seguridad y salud', m: 'm2' }
];

export function videos() {
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#DC2626,#DB2777 55%,#7C3AED)">
    <span class="hero__eyebrow">▶️ Videoteca</span>
    <h1>Buscador de videos con tu API key</h1>
    <p>Conecta tu propia clave de YouTube Data API v3 y busca contenido formativo sin salir de la plataforma. Sin clave también funciona: cada búsqueda abre directamente en YouTube.</p>
  </div>

  <section class="sect">
    <div class="card reveal">
      <h3>🔑 Tu API key de YouTube</h3>
      <p style="font-size:.8125rem;color:var(--text-soft)">Se guarda <strong>solo en tu navegador</strong> (localStorage). Nunca se envía a ningún servidor propio: las peticiones van directo de tu navegador a <code>googleapis.com</code>.</p>
      <div style="display:flex;gap:.5rem;flex-wrap:wrap;align-items:flex-end">
        <div style="flex:1;min-width:240px">
          <label for="yt-key">Clave (YouTube Data API v3)</label>
          <input type="password" id="yt-key" placeholder="AIza…" value="${esc(state.ytKey || '')}" autocomplete="off">
        </div>
        <button class="btn btn--primary" id="yt-save">Guardar</button>
        <button class="btn btn--ghost" id="yt-clear">Borrar</button>
      </div>
      <details class="acc" style="margin-top:.8rem">
        <summary><span class="acc__num">?</span><span class="acc__title">Cómo obtener una API key gratuita</span>${caret}</summary>
        <div class="acc__body">
          <ol style="font-size:.875rem">
            <li>Entra a <a href="https://console.cloud.google.com/" target="_blank" rel="noopener">Google Cloud Console</a> y crea un proyecto.</li>
            <li>En <em>APIs y servicios → Biblioteca</em>, busca y habilita <strong>YouTube Data API v3</strong>.</li>
            <li>En <em>Credenciales → Crear credenciales → Clave de API</em>, copia la clave generada.</li>
            <li>Recomendado: en <em>Restricciones de la clave</em>, limita por referente HTTP al dominio donde publiques esta plataforma y restringe la API a YouTube Data API v3.</li>
            <li>Pégala arriba y guarda. La cuota gratuita por defecto es de 10 000 unidades diarias; cada búsqueda consume 100.</li>
          </ol>
          <div class="note note--warn" style="margin:0"><p><strong>Seguridad:</strong> una clave sin restricciones incrustada en una página pública puede ser usada por terceros y agotar tu cuota. Restringe siempre por referente y por API.</p></div>
        </div>
      </details>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Buscar', 'Escribe tu consulta o usa una de las búsquedas curadas por módulo.')}
    <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.8rem">
      <input type="search" id="yt-q" placeholder="Ej.: jerarquía de controles ISO 45001" style="flex:1;min-width:220px">
      <button class="btn btn--primary" id="yt-go">Buscar</button>
    </div>
    <div class="filterbar">
      ${BUSQUEDAS_SUGERIDAS.map(s => {
        const m = MODULOS.find(x => x.id === s.m);
        return `<span class="chip" role="button" tabindex="0" data-q="${esc(s.t)}" style="cursor:pointer;border-color:${m ? m.color + '55' : ''}">${esc(s.t)}</span>`;
      }).join('')}
    </div>
    <div id="yt-results" style="margin-top:1rem"></div>
  </section>

  <section class="sect">
    ${sectionHead('Repositorio de webinars de la EPG', 'La Universidad Continental mantiene un repositorio gratuito de webinars grabados.')}
    <a class="btn btn--ghost" href="https://posgrado.ucontinental.edu.pe/" target="_blank" rel="noopener">Visitar posgrado.ucontinental.edu.pe ↗</a>
  </section>`;

  return {
    html,
    mount() {
      const results = $('#yt-results');

      $('#yt-save').addEventListener('click', () => {
        state.ytKey = $('#yt-key').value.trim();
        save();
        toast(state.ytKey ? 'API key guardada en tu navegador' : 'Clave vacía', state.ytKey ? 'ok' : 'warn');
      });
      $('#yt-clear').addEventListener('click', () => {
        state.ytKey = ''; save(); $('#yt-key').value = '';
        toast('API key eliminada', 'ok');
      });

      function fallback(q) {
        const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
        results.innerHTML = `<div class="note note--info">
          <div class="note__t">Sin API key configurada</div>
          <p>Puedes buscar directamente en YouTube: <a href="${esc(url)}" target="_blank" rel="noopener">abrir “${esc(q)}” en YouTube ↗</a></p>
          <p style="margin:0">Configura tu clave arriba para ver los resultados integrados aquí, con miniaturas y canal.</p>
        </div>`;
      }

      async function search(q) {
        if (!q) return;
        if (!state.ytKey) { fallback(q); return; }
        results.innerHTML = `<div class="grid grid--3">${'<div class="skeleton" style="height:190px"></div>'.repeat(6)}</div>`;
        const url = new URL('https://www.googleapis.com/youtube/v3/search');
        url.searchParams.set('part', 'snippet');
        url.searchParams.set('type', 'video');
        url.searchParams.set('maxResults', '12');
        url.searchParams.set('relevanceLanguage', 'es');
        url.searchParams.set('q', q);
        url.searchParams.set('key', state.ytKey);
        try {
          const res = await fetch(url);
          const data = await res.json();
          if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
          if (!data.items?.length) { results.innerHTML = '<div class="empty"><p>Sin resultados para esa consulta.</p></div>'; return; }
          results.innerHTML = `<div class="grid grid--3 stagger">${data.items.map(it => {
            const vid = it.id.videoId;
            const s = it.snippet;
            return `<a class="vid" href="https://www.youtube.com/watch?v=${esc(vid)}" target="_blank" rel="noopener">
              <div class="vid__thumb">
                <img loading="lazy" src="${esc(s.thumbnails?.medium?.url || '')}" alt="">
                <span class="vid__play"><svg width="46" height="46" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span>
              </div>
              <div class="vid__body"><strong>${esc(s.title)}</strong><small>${esc(s.channelTitle)} · ${esc((s.publishedAt || '').slice(0, 10))}</small></div>
            </a>`;
          }).join('')}</div>`;
        } catch (err) {
          results.innerHTML = `<div class="note note--danger"><div class="note__t">No se pudo consultar la API</div>
            <p>${esc(err.message)}</p>
            <p style="margin:0">Revisa que la clave sea válida, que la YouTube Data API v3 esté habilitada y que las restricciones de referente permitan este dominio.</p></div>`;
        }
      }

      $('#yt-go').addEventListener('click', () => search($('#yt-q').value.trim()));
      $('#yt-q').addEventListener('keydown', e => { if (e.key === 'Enter') search(e.target.value.trim()); });
      $$('[data-q]').forEach(ch => ch.addEventListener('click', () => {
        $('#yt-q').value = ch.dataset.q;
        search(ch.dataset.q);
      }));
    }
  };
}

/* ═══════════════════════ CERTIFICACIÓN ═══════════════════════ */

export function certificacion() {
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#F59E0B,#DB2777 55%,#7C3AED)">
    <span class="hero__eyebrow">🏅 Rutas y organismos</span>
    <h1>Certificación: lo que realmente obtienes</h1>
    <p>Precios, horas, esquemas y enlaces oficiales. Y sobre todo la distinción que casi nadie explica bien: <strong>curso aprobado ≠ auditor certificado</strong>.</p>
  </div>

  <section class="sect">
    <div class="card reveal" style="border-left:5px solid var(--danger)">
      <h2 style="font-size:1.25rem">${esc(ACLARACION_CERTIFICACION.titulo)}</h2>
      ${ACLARACION_CERTIFICACION.cuerpo.map(p => `<p style="font-size:.9rem">${md(p)}</p>`).join('')}
      <div class="note note--info" style="margin:.6rem 0 0"><div class="note__t">🎓 Y tu certificado de la Universidad Continental</div><p>${md(ACLARACION_CERTIFICACION.posicionUC)}</p></div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Organismos y cursos', '⚠️ Precios y fechas referenciales a agosto de 2026. Confirma siempre en la fuente antes de decidir.')}
    <div class="grid grid--2 stagger">
      ${ORGANISMOS.map(o => `
        <div class="card reveal">
          <span class="card__bar"></span>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.5rem;flex-wrap:wrap">
            <h3 style="margin:0;font-size:1.05rem">${esc(o.nombre)}</h3>
            <span class="chip">${esc(o.pais)}</span>
          </div>
          <p style="font-size:.8125rem;color:var(--accent);font-weight:700;margin:.2rem 0 .6rem">${esc(o.tipo)}</p>
          ${o.cursos.map(c => `
            <div class="card card--flat" style="padding:.7rem .85rem;margin-bottom:.5rem">
              <strong style="font-size:.875rem;display:block">${esc(c.nombre)}</strong>
              <div class="chips" style="margin:.35rem 0">
                ${c.horas ? `<span class="chip">${c.horas} h</span>` : ''}
                <span class="chip">${esc(c.modalidad)}</span>
                <span class="chip ${c.esquema.includes('IRCA') ? 'chip--ok' : ''}">${esc(c.esquema)}</span>
                <span class="chip chip--warn">${esc(c.precio)}</span>
              </div>
              ${c.nota ? `<p style="font-size:.78rem;color:var(--text-soft);margin:0">${esc(c.nota)}</p>` : ''}
            </div>`).join('')}
          <div class="block block--evid" style="margin:.4rem 0"><p class="block__t">Fortaleza</p><p>${esc(o.fortaleza)}</p></div>
          <div class="block block--trap" style="margin:.4rem 0 .6rem"><p class="block__t">A verificar</p><p>${esc(o.consideracion)}</p></div>
          <a class="btn btn--ghost btn--sm" href="${esc(o.web)}" target="_blank" rel="noopener">Ver oferta ↗</a>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead(COMPARATIVA_RUTAS.titulo, 'Las dos rutas que más sentido tienen para un ingeniero industrial con base en SSOMA.')}
    <div class="tablewrap">
      <table><thead><tr><th>Criterio</th><th>Lead Auditor ISO 45001 (CQI/IRCA)</th><th>Auditor Líder Trinorma</th></tr></thead>
      <tbody>${COMPARATIVA_RUTAS.criterios.map(c => `<tr><td><strong>${esc(c.criterio)}</strong></td><td>${esc(c.irca)}</td><td>${esc(c.trinorma)}</td></tr>`).join('')}</tbody></table>
    </div>
    <div class="note note--ok" style="margin-top:1rem"><div class="note__t">🎯 Recomendación</div><p>${esc(COMPARATIVA_RUTAS.recomendacion)}</p></div>
  </section>

  <section class="sect">
    ${sectionHead('Checklist antes de matricularte', 'Márcalo antes de pagar. Los cuatro primeros son eliminatorios.')}
    <div id="cert-check">
      ${CHECKLIST_ANTES_DE_MATRICULARSE.map((c, i) => `
        <label class="card card--flat reveal" style="display:flex;gap:.7rem;align-items:flex-start;margin-bottom:.5rem;cursor:pointer;padding:.8rem .95rem;${c.critico ? 'border-left:4px solid var(--danger)' : ''}">
          <input type="checkbox" data-ck="cert-${i}" ${state.checks['cert-' + i] ? 'checked' : ''} style="width:auto;margin-top:.2rem">
          <div>
            <strong style="font-size:.875rem">${c.critico ? '🔴 ' : ''}${esc(c.pregunta)}</strong>
            <p style="font-size:.8125rem;color:var(--text-soft);margin:.25rem 0 0">${esc(c.porQue)}</p>
          </div>
        </label>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Fuentes oficiales', 'Verifica siempre en la fuente. Este material es de estudio, no sustituye el texto normativo.')}
    <div class="grid grid--3 stagger">
      ${FUENTES_OFICIALES.map(f => `
        <a class="card card--hover reveal" href="${esc(f.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">
          <span class="chip chip--accent">${esc(f.cat)}</span>
          <strong style="display:block;margin:.4rem 0 .2rem;font-size:.9rem">${esc(f.nombre)} ↗</strong>
          <p style="font-size:.8125rem;color:var(--text-soft);margin:0">${esc(f.desc)}</p>
        </a>`).join('')}
    </div>
  </section>`;

  return {
    html,
    mount() {
      $$('[data-ck]').forEach(cb => cb.addEventListener('change', () => {
        state.checks[cb.dataset.ck] = cb.checked;
        save();
      }));
      observeReveal();
    }
  };
}

/* ═══════════════════════ PLAN DOCENTE ═══════════════════════ */

export function docente() {
  const p = PLAN_DOCENTE;
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#2563EB,#16A34A 55%,#CA8A04)">
    <span class="hero__eyebrow">🧑‍🏫 Plan docente</span>
    <h1>Sílabo operativo de 20 sesiones</h1>
    <p>${esc(p.competenciaGeneral)}</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>${p.sesiones.length}</b><span>Sesiones</span></div>
      <div class="hero__stat"><b>${p.competenciasEspecificas.length}</b><span>Competencias</span></div>
      <div class="hero__stat"><b>${p.meta.horasAutonomasSugeridas} h</b><span>Estudio autónomo</span></div>
    </div>
  </div>

  <section class="sect">
    ${sectionHead('Competencias específicas', `Modelo pedagógico: ${p.meta.modeloPedagogico}. Evaluación: ${p.meta.evaluacion}.`)}
    <div class="tablewrap">
      <table><thead><tr><th>Cód.</th><th>Competencia</th><th>Módulos</th><th>Nivel cognitivo</th></tr></thead>
      <tbody>${p.competenciasEspecificas.map(c => `<tr>
        <td><span class="chip chip--accent">${esc(c.cod)}</span></td>
        <td>${esc(c.texto)}</td>
        <td>${c.modulos.map(m => { const mm = MODULOS.find(x => x.id === m); return `<span class="chip" style="background:${mm ? mm.color + '18' : ''};color:${mm ? mm.color : ''}">${mm ? 'M' + mm.orden : m}</span>`; }).join(' ')}</td>
        <td>${esc(c.nivel)}</td>
      </tr>`).join('')}</tbody></table>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Las 20 sesiones', 'Cada una con contenidos, actividad, evidencia de aprendizaje y criterio de evaluación.')}
    ${p.sesiones.map(s => {
      const m = MODULOS.find(x => x.id === s.modulo);
      const color = m ? m.color : '#7C3AED';
      return `<details class="acc">
        <summary>
          <span class="acc__num" style="background:${color}22;color:${color}">S${s.n}</span>
          <span class="acc__title">${esc(s.titulo)}</span>
          <span class="chip">${s.horas} h</span>${caret}
        </summary>
        <div class="acc__body">
          <div class="block block--intent"><p class="block__t">Contenidos</p><ul>${s.contenidos.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
          <div class="block block--q"><p class="block__t">Actividad</p><p>${esc(s.actividad)}</p></div>
          <div class="block block--evid"><p class="block__t">Evidencia de aprendizaje</p><p>${esc(s.evidencia)}</p></div>
          <div class="block block--legal" style="margin:0"><p class="block__t">Evaluación</p><p>${esc(s.evaluacion)}</p></div>
        </div>
      </details>`;
    }).join('')}
  </section>

  <section class="sect">
    ${sectionHead('Rúbricas de evaluación', 'Criterios explícitos: el alumno debe saber cómo se le mide antes de producir la evidencia.')}
    ${p.rubricas.map(r => `
      <div class="card reveal" style="margin-bottom:1rem">
        <h3 style="font-size:1.05rem">${esc(r.nombre)}</h3>
        <div class="tablewrap">
          <table><thead><tr><th>Criterio</th><th>Excelente</th><th>Bueno</th><th>En proceso</th><th>Insuficiente</th></tr></thead>
          <tbody>${r.criterios.map(c => `<tr>
            <td><strong>${esc(c.criterio)}</strong></td>
            <td style="background:color-mix(in srgb,var(--ok) 8%,transparent)">${esc(c.excelente)}</td>
            <td>${esc(c.bueno)}</td>
            <td>${esc(c.enProceso)}</td>
            <td style="background:color-mix(in srgb,var(--danger) 7%,transparent)">${esc(c.insuficiente)}</td>
          </tr>`).join('')}</tbody></table>
        </div>
      </div>`).join('')}
  </section>

  <section class="sect">
    ${sectionHead('Bibliografía y fuentes normativas')}
    <div class="card reveal"><ol style="font-size:.875rem">${p.bibliografia.map(b => `<li>${esc(b)}</li>`).join('')}</ol></div>
  </section>`;

  return { html, mount() { observeReveal(); } };
}

/* ═══════════════════════ PLAN DEL ALUMNO ═══════════════════════ */

export function alumno() {
  const p = PLAN_ALUMNO;
  const done = p.ruta12Semanas.filter(s => state.checks['sem-' + s.semana]).length;
  const html = `
  <div class="hero reveal" style="background:linear-gradient(120deg,#7C3AED,#0891B2 55%,#16A34A)">
    <span class="hero__eyebrow">🎯 Plan del alumno</span>
    <h1>12 semanas hacia la reunión de cierre</h1>
    <p>${esc(p.filosofia)}</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>${done}/12</b><span>Semanas completadas</span></div>
      <div class="hero__stat"><b>${p.ruta12Semanas.reduce((s, w) => s + w.horas, 0)} h</b><span>Estudio autónomo</span></div>
      <div class="hero__stat"><b>${p.hitosEvaluacion.length}</b><span>Hitos de evaluación</span></div>
    </div>
  </div>

  <section class="sect">
    ${sectionHead('Método de estudio', 'Seis técnicas con respaldo en investigación sobre aprendizaje, aplicadas a este material concreto.')}
    <div class="grid grid--3 stagger">
      ${p.metodo.map(m => `
        <div class="card reveal">
          <h4 style="font-size:.95rem">${esc(m.nombre)}</h4>
          <p style="font-size:.8125rem">${esc(m.desc)}</p>
          <div class="block block--evid" style="margin:0"><p class="block__t">Aquí</p><p>${esc(m.aplicacion)}</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Ruta de 12 semanas', 'Marca cada semana al completarla. Tu avance se guarda en este navegador.')}
    <div id="sem-list">
      ${p.ruta12Semanas.map(s => `
        <details class="acc">
          <summary>
            <input type="checkbox" data-ck="sem-${s.semana}" ${state.checks['sem-' + s.semana] ? 'checked' : ''} style="width:auto" onclick="event.stopPropagation()">
            <span class="acc__num">S${s.semana}</span>
            <span class="acc__title">${esc(s.foco)}</span>
            <span class="chip">${s.horas} h</span>${caret}
          </summary>
          <div class="acc__body">
            <div class="chips" style="margin-bottom:.6rem">${s.modulos.map(m => { const mm = MODULOS.find(x => x.id === m); return `<span class="chip" style="background:${mm ? mm.color + '18' : ''};color:${mm ? mm.color : ''};border-color:${mm ? mm.color + '44' : ''}">${mm ? mm.titulo : 'Transversal'}</span>`; }).join('')}</div>
            <div class="block block--q"><p class="block__t">Tareas</p><ul>${s.tareas.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
            <div class="block block--evid" style="margin:0"><p class="block__t">Entregable</p><p>${esc(s.entregable)}</p></div>
          </div>
        </details>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Hitos de evaluación')}
    <div class="tablewrap">
      <table><thead><tr><th>Hito</th><th>Prueba</th><th>Meta</th></tr></thead>
      <tbody>${p.hitosEvaluacion.map(h => `<tr><td><strong>${esc(h.hito)}</strong></td><td>${esc(h.prueba)}</td><td><span class="chip chip--ok">${esc(h.meta)}</span></td></tr>`).join('')}</tbody></table>
    </div>
  </section>

  <section class="sect">
    <div class="grid grid--2">
      <div class="card reveal" style="border-top:4px solid var(--ok)">
        <h3>✅ Señales de dominio</h3>
        <ul style="font-size:.875rem">${p.senalesDeDominio.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      </div>
      <div class="card reveal" style="border-top:4px solid var(--danger)">
        <h3>⚠️ Errores comunes</h3>
        ${p.erroresComunes.map(e => `
          <div style="margin-bottom:.7rem">
            <strong style="font-size:.8125rem;color:var(--danger)">${esc(e.error)}</strong>
            <p style="font-size:.78rem;margin:.15rem 0;color:var(--text-soft)">${esc(e.consecuencia)}</p>
            <p style="font-size:.78rem;margin:0;padding-left:.5rem;border-left:2px solid var(--ok)"><strong>Antídoto:</strong> ${esc(e.antidoto)}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Tus datos', 'Todo tu progreso vive en este navegador. Expórtalo para no perderlo al cambiar de equipo.')}
    <div class="card reveal">
      <div style="display:flex;gap:.5rem;flex-wrap:wrap">
        <button class="btn btn--ghost btn--sm" id="btn-export">⬇️ Exportar progreso (JSON)</button>
        <label class="btn btn--ghost btn--sm" style="margin:0">⬆️ Importar<input type="file" id="btn-import" accept="application/json" hidden></label>
        <button class="btn btn--ghost btn--sm" id="btn-reset" style="border-color:var(--danger);color:var(--danger)">🗑️ Borrar todo</button>
      </div>
    </div>
  </section>`;

  return {
    html,
    mount() {
      $$('[data-ck]').forEach(cb => cb.addEventListener('change', e => {
        e.stopPropagation();
        state.checks[cb.dataset.ck] = cb.checked;
        save();
      }));
      $('#btn-export').addEventListener('click', () => {
        const blob = new Blob([exportState()], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `ssoma-lab-progreso-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
        toast('Progreso exportado', 'ok');
      });
      $('#btn-import').addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          importState(await file.text());
          toast('Progreso importado', 'ok');
          setTimeout(() => location.reload(), 600);
        } catch (err) {
          toast('Archivo inválido: ' + err.message, 'danger');
        }
      });
      $('#btn-reset').addEventListener('click', () => {
        if (!confirm('Esto borra todo tu progreso, respuestas, tarjetas y la API key guardada. ¿Continuar?')) return;
        resetState();
        toast('Datos borrados', 'warn');
        setTimeout(() => location.reload(), 600);
      });
      observeReveal();
    }
  };
}
