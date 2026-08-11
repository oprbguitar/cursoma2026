/**
 * views/panel.js — Inicio, el programa y la ruta profesional.
 */

import { esc, md, state, masteryByModule, overallProgress, chipList, sectionHead, progRow, dueCards } from '../core.js';
import { donut, radar, phva, bars, sparkline } from '../viz.js';
import { PROGRAMA, MODULOS, RUTA_PROFESIONAL, DISTRIBUCION_HORAS } from '../../data/programa.js';
import { PREGUNTAS, EXAMENES } from '../../data/banco-preguntas.js';
import { GLOSARIO } from '../../data/glosario.js';
import { NORMAS_SST } from '../../data/legal-sst.js';
import { NORMAS_AMBIENTALES } from '../../data/legal-ambiental.js';
import { CLAUSULAS_45001 } from '../../data/iso45001.js';

export function dashboard() {
  const mastery = masteryByModule(PREGUNTAS);
  const overall = overallProgress(PREGUNTAS, 19);
  const answered = Object.keys(state.answers).length;
  const due = dueCards(GLOSARIO.map(g => 'g:' + g.t));
  const hist = Object.values(state.quiz).flatMap(q => q.history || []).sort((a, b) => a.d - b.d).map(h => h.pct).slice(-12);
  const radarItems = MODULOS.map(m => ({
    label: m.titulo, short: 'M' + m.orden, value: mastery[m.id] ?? 0, color: m.color
  }));

  return `
  <section class="hero reveal">
    <span class="hero__eyebrow">🦺 Plataforma de estudio · nivel auditor</span>
    <h1>Domina SSOMA como lo haría un auditor líder, no como lo hace un alumno.</h1>
    <p>ISO 45001:2018, ISO 14001:2015, ISO 19011:2018 y el marco normativo peruano vigente, tratados cláusula por cláusula y artículo por artículo: qué exige, con qué evidencia se prueba, cómo se cae en el hallazgo y cuánto cuesta el incumplimiento.</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>${CLAUSULAS_45001.length}</b><span>Cláusulas ISO 45001</span></div>
      <div class="hero__stat"><b>${NORMAS_SST.length + NORMAS_AMBIENTALES.length}</b><span>Normas peruanas</span></div>
      <div class="hero__stat"><b>${PREGUNTAS.length}</b><span>Preguntas</span></div>
      <div class="hero__stat"><b>${GLOSARIO.length}</b><span>Términos</span></div>
      <div class="hero__stat"><b>${PROGRAMA.horasTotales} h</b><span>Programa base</span></div>
    </div>
  </section>

  <section class="sect">
    <div class="grid grid--2">
      <div class="card reveal">
        <h3>Tu progreso</h3>
        <div style="display:flex;gap:1.2rem;align-items:center;flex-wrap:wrap">
          <div>${donut(overall, 'GLOBAL')}</div>
          <div style="flex:1;min-width:180px">
            ${progRow('Cobertura de preguntas', PREGUNTAS.length ? Math.round(answered / PREGUNTAS.length * 100) : 0)}
            ${progRow('Racha de estudio', Math.min(100, state.streak.count * 10), 'var(--grad-heat)')}
            <p style="font-size:.8125rem;color:var(--text-dim);margin:.6rem 0 0">
              ${answered} de ${PREGUNTAS.length} preguntas trabajadas · ${due.total} tarjetas pendientes de repaso · racha de ${state.streak.count} día(s).
            </p>
            <a class="btn btn--primary btn--sm" href="#/examenes" style="margin-top:.6rem">Continuar practicando</a>
          </div>
        </div>
      </div>

      <div class="card reveal">
        <h3>Dominio por módulo</h3>
        <p style="font-size:.8125rem;color:var(--text-dim);margin-top:-.3rem">Se calcula con tus respuestas registradas. Los vértices cortos son tus zonas ciegas.</p>
        <div style="display:grid;place-items:center;color:var(--text)">${radar(radarItems)}</div>
      </div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('El ciclo que sostiene todo', 'PHVA mapeado contra la estructura de alto nivel del Anexo SL. Es el esqueleto de las tres normas del programa.')}
    <div class="grid grid--2">
      <div class="card reveal" style="display:grid;place-items:center">${phva()}</div>
      <div class="card reveal">
        <h3>La regla que ordena el estudio</h3>
        <p>Toda cláusula ISO responde a una pregunta y toda pregunta se responde con una evidencia. Si no puedes nombrar la evidencia, no dominas la cláusula.</p>
        <div class="note note--info">
          <div class="note__t">📐 Método</div>
          <p><strong>Requisito → Intención → Evidencia objetiva → Pregunta de auditoría → Hallazgo típico → Correlación legal peruana.</strong> Cada cláusula de esta plataforma está estructurada exactamente así.</p>
        </div>
        <div class="note note--warn">
          <div class="note__t">⚠️ Distinción crítica</div>
          <p>Un sistema certificado ISO 45001 puede ser multado por SUNAFIL el mismo día de su certificación. Son marcos distintos con criterios distintos. Estudiar solo uno de los dos es la brecha profesional más costosa del sector.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Los 8 módulos del programa', `${PROGRAMA.horasTotales} horas lectivas · triple certificación · Escuela de Posgrado de la Universidad Continental.`)}
    <div class="grid grid--3 stagger">
      ${MODULOS.map(m => `
        <a class="card card--hover modcard" href="#/programa#${m.id}" style="text-decoration:none">
          <span class="card__bar" style="background:${m.color}"></span>
          <div class="modcard__top">
            <span class="modcard__n" style="background:${m.color}">${m.orden}</span>
            <span class="modcard__hrs">${m.horas} h</span>
          </div>
          <h3>${esc(m.titulo)}</h3>
          <p>${esc(m.resumen.slice(0, 120))}…</p>
          <div class="prog" style="margin-top:.5rem"><span class="prog__fill" style="width:${mastery[m.id] ?? 0}%;background:${m.color}"></span></div>
        </a>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Empieza por aquí', 'Cuatro rutas de entrada según lo que necesites hoy.')}
    <div class="grid grid--4 stagger">
      ${[
        { h: '#/examenes', i: '🎯', t: 'Examen diagnóstico', d: '15 preguntas para saber dónde estás parado antes de estudiar nada.' },
        { h: '#/iso45001', i: '📘', t: 'ISO 45001 cláusula a cláusula', d: 'Requisito, evidencia, preguntas de auditoría y hallazgos típicos.' },
        { h: '#/legal-sst', i: '⚖️', t: 'Ley 29783 y su Reglamento', d: 'Los 9 registros, el CSST, los plazos y el régimen sancionador.' },
        { h: '#/perfiles', i: '👥', t: 'Interpretación multi-perfil', d: 'El mismo requisito leído por 8 profesionales distintos.' }
      ].map(c => `
        <a class="card card--hover" href="${c.h}" style="text-decoration:none;color:inherit">
          <div style="font-size:1.7rem;line-height:1">${c.i}</div>
          <h4 style="margin:.4rem 0 .2rem;font-size:.95rem">${c.t}</h4>
          <p style="font-size:.8125rem;color:var(--text-soft);margin:0">${c.d}</p>
        </a>`).join('')}
    </div>
  </section>

  ${hist.length > 1 ? `
  <section class="sect">
    ${sectionHead('Evolución de tus resultados', 'Últimos intentos registrados en exámenes.')}
    <div class="card reveal">${sparkline(hist)}</div>
  </section>` : ''}

  <section class="sect">
    ${sectionHead('Exámenes disponibles', 'Cada módulo tiene su evaluación. El simulacro de auditor líder solo contiene preguntas de dificultad máxima.')}
    <div class="grid grid--3 stagger">
      ${EXAMENES.slice(0, 6).map(e => {
        const q = state.quiz[e.id];
        return `<a class="card card--hover" href="#/examenes#${e.id}" style="text-decoration:none;color:inherit">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <strong style="font-size:.9rem">${esc(e.nombre)}</strong>
            ${q ? `<span class="chip ${q.best >= e.aprobacion ? 'chip--ok' : 'chip--warn'}">${q.best}%</span>` : '<span class="chip">Nuevo</span>'}
          </div>
          <p style="font-size:.8125rem;color:var(--text-soft);margin:.35rem 0 0">${esc(e.descripcion)}</p>
          <div class="chips" style="margin-top:.5rem"><span class="chip">${e.preguntas} ítems</span><span class="chip">${e.minutos} min</span><span class="chip">≥${e.aprobacion}%</span></div>
        </a>`;
      }).join('')}
    </div>
  </section>`;
}

export function programa() {
  const p = PROGRAMA;
  return `
  <div class="hero reveal" style="background:var(--grad-cool)">
    <span class="hero__eyebrow">📚 Estructura curricular</span>
    <h1>${esc(p.nombre)}</h1>
    <p>${esc(p.casaEstudios)} · ${p.horasTotales} horas lectivas · ${esc(p.modalidad)}</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>8</b><span>Módulos</span></div>
      <div class="hero__stat"><b>${p.horasTotales}</b><span>Horas lectivas</span></div>
      <div class="hero__stat"><b>3</b><span>Certificaciones</span></div>
      <div class="hero__stat"><b>${p.docentes.length}</b><span>Docentes</span></div>
    </div>
  </div>

  <section class="sect">
    ${sectionHead('Triple certificación', 'Lo que efectivamente recibes al aprobar. Lee con atención la naturaleza de cada certificado.')}
    <div class="grid grid--3">
      <div class="card reveal"><span class="card__bar"></span><h4>Certificado principal</h4><p style="font-size:.875rem">${esc(p.certificacion.principal)}</p></div>
      ${p.certificacion.adicionales.map(a => `<div class="card reveal"><span class="card__bar" style="background:var(--grad-cool)"></span><h4>${esc(a.nombre)}</h4><p style="font-size:.875rem">Certificación adicional de <strong>${a.horas} horas lectivas</strong>.</p></div>`).join('')}
    </div>
    <div class="note note--warn" style="margin-top:1rem">
      <div class="note__t">⚠️ Alcance real de la certificación</div>
      <p>${md(p.certificacion.naturaleza)} Consulta la sección <a href="#/certificacion">Certificación</a> para entender la diferencia entre un certificado de formación y un registro profesional de auditor.</p>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Los 8 módulos, con capa de auditor', 'Cada módulo incluye la competencia auditable, la evidencia objetiva esperada, la correlación ISO y el riesgo de auditoría asociado.')}
    ${MODULOS.map(m => `
      <details class="acc" id="${m.id}">
        <summary>
          <span class="acc__num" style="background:${m.color}22;color:${m.color}">M${m.orden}</span>
          <span class="acc__title">${esc(m.titulo)}</span>
          <span class="chip">${m.horas} h</span>
          <svg class="acc__caret" width="16" height="16" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </summary>
        <div class="acc__body">
          <p style="font-size:.9375rem">${esc(m.resumen)}</p>
          <div class="grid grid--2">
            <div>
              <div class="block block--intent"><p class="block__t">📋 Temario oficial</p><ul>${m.temario.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
              <div class="block block--q"><p class="block__t">🎯 Competencias auditables</p><ul>${m.competencias.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
            </div>
            <div>
              <div class="block block--evid"><p class="block__t">📁 Evidencia objetiva esperada</p><ul>${m.evidenciaAuditable.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>
              <div class="block block--trap"><p class="block__t">⚠️ Riesgo de auditoría</p><p>${esc(m.riesgoAuditoria)}</p></div>
            </div>
          </div>
          <div style="display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.6rem">
            ${m.isoRefs.map(r => `<span class="chip chip--accent">${esc(r)}</span>`).join('')}
          </div>
          ${m.horasFuente === 'estimado' ? '<p style="font-size:.75rem;color:var(--text-dim);margin-top:.6rem">Asignación horaria de referencia construida para este material; el brochure declara el total de 152 h y las 24 h de cada certificación ISO.</p>' : ''}
        </div>
      </details>`).join('')}
  </section>

  <section class="sect">
    ${sectionHead('Plana docente', 'Perfiles publicados en el brochure oficial. La programación por asignatura está sujeta a variación.')}
    <div class="grid grid--2 stagger">
      ${p.docentes.map(d => `
        <div class="card reveal">
          <div style="display:flex;gap:.8rem;align-items:flex-start">
            <div class="author__ring" style="width:44px;height:44px;flex-shrink:0">${esc(d.nombre.split(' ').map(n => n[0]).slice(0, 2).join(''))}</div>
            <div>
              <strong style="display:block">${esc(d.nombre)}</strong>
              <span style="font-size:.8125rem;color:var(--accent);font-weight:700">${esc(d.cargo)}</span>
              <p style="font-size:.8125rem;color:var(--text-soft);margin:.4rem 0 .2rem">${esc(d.trayectoria)}</p>
              <span class="chip">${esc(d.grado)}</span>
            </div>
          </div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Perfil de la cohorte y respaldo institucional')}
    <div class="grid grid--2">
      <div class="card reveal">
        <h4>Perfil de estudiantes UC — Ingeniería</h4>
        ${bars([
          { label: 'Sector privado', value: 80, color: 'var(--m7)', display: '80%' },
          { label: 'Sector público', value: 20, color: 'var(--m1)', display: '20%' },
          { label: 'Liderazgo', value: 42, color: 'var(--m3)', display: '42%' },
          { label: 'Analistas/asist.', value: 58, color: 'var(--m4)', display: '58%' },
          { label: 'Mujeres', value: 38, color: 'var(--m5)', display: '38%' },
          { label: 'Hombres', value: 62, color: 'var(--m8)', display: '62%' }
        ], { labelW: 120 })}
        <p style="font-size:.8125rem;color:var(--text-dim);margin-top:.6rem">Regiones con más participación: ${p.perfilEstudiantes.regiones.join(', ')}.</p>
      </div>
      <div class="card reveal">
        <h4>Acreditaciones</h4>
        <ul style="font-size:.875rem">${p.acreditaciones.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
        <h4 style="margin-top:1rem">Dirigido a</h4>
        ${chipList(p.dirigidoA.map(d => d.length > 68 ? d.slice(0, 65) + '…' : d))}
      </div>
    </div>
    <p style="font-size:.75rem;color:var(--text-dim);margin-top:1rem">${esc(DISTRIBUCION_HORAS.nota)}</p>
  </section>`;
}

export function ruta() {
  return `
  <div class="hero reveal" style="background:var(--grad-heat)">
    <span class="hero__eyebrow">🛣️ Trayectoria profesional</span>
    <h1>De especialista SSOMA a auditor registrado</h1>
    <p>Las cinco etapas reales de la ruta, con lo que entrega cada una y —sobre todo— lo que <strong>no</strong> entrega. La confusión más cara del sector es creer que un curso aprobado equivale a un auditor certificado.</p>
  </div>

  <section class="sect">
    <div class="tl">
      ${RUTA_PROFESIONAL.map(r => `
        <div class="tl__item reveal">
          <span class="tl__dot">${r.etapa}</span>
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.6rem;flex-wrap:wrap">
              <h3 style="margin:0;font-size:1.05rem">${esc(r.titulo)}</h3>
              <span class="chip ${r.estado === 'en-curso' ? 'chip--accent' : r.estado === 'siguiente' ? 'chip--warn' : ''}">${
                r.estado === 'en-curso' ? 'En curso' : r.estado === 'siguiente' ? 'Siguiente paso' : r.estado === 'objetivo' ? 'Objetivo' : 'Meta'
              }</span>
            </div>
            <p style="font-size:.9rem;margin:.4rem 0">${esc(r.descripcion)}</p>
            <div class="block block--evid" style="margin:0"><p class="block__t">Entrega</p><p>${esc(r.entrega)}</p></div>
            <span class="chip chip--info" style="margin-top:.5rem">${esc(r.nivel)}</span>
          </div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Las tres partes de la auditoría', 'Confundirlas es un error frecuente en exámenes y en la vida profesional.')}
    <div class="grid grid--3">
      ${[
        { t: 'Primera parte', s: 'Auditoría interna', d: 'La organización se audita a sí misma. Requisito §9.2 de ISO 45001. Documento guía: ISO 19011:2018. Exige objetividad e imparcialidad: nadie audita su propio proceso.', c: 'var(--m1)' },
        { t: 'Segunda parte', s: 'Auditoría a proveedores', d: 'La organización audita a sus contratistas y proveedores, o un cliente audita a su proveedor. También se guía por ISO 19011:2018. En el Perú se conecta con el art. 68 de la Ley 29783.', c: 'var(--m5)' },
        { t: 'Tercera parte', s: 'Certificación', d: 'Un organismo independiente y acreditado audita para otorgar el certificado. El documento con requisitos es ISO/IEC 17021-1, no ISO 19011. Prohíbe la consultoría al auditado.', c: 'var(--m2)' }
      ].map(x => `
        <div class="card reveal"><span class="card__bar" style="background:${x.c}"></span>
          <span class="chip" style="background:${x.c}1a;color:${x.c};border-color:${x.c}44">${x.t}</span>
          <h4 style="margin:.5rem 0 .3rem">${x.s}</h4>
          <p style="font-size:.8125rem;color:var(--text-soft);margin:0">${x.d}</p>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    <div class="note note--danger">
      <div class="note__t">🚩 El error que cuesta años</div>
      <p>Muchos profesionales aprueban un curso de Auditor Líder de 40 h, guardan el certificado y nunca postulan al registro. El certificado tiene una <strong>vigencia típica de 5 años</strong> como evidencia formativa. Si en ese plazo no acreditas la experiencia de auditoría exigida, vuelves al punto de partida. <strong>Desde tu primera auditoría, registra: fecha, duración en días, alcance, norma, rol en el equipo y datos del auditor líder.</strong> Ese registro es lo que más tiempo toma construir.</p>
    </div>
  </section>`;
}
