/**
 * views/normas.js — ISO 45001, ISO 14001, ISO 19011 y marco legal peruano.
 */

import { esc, md, sectionHead, chipList } from '../core.js';
import { flow, riskMatrix, hierarchyChart, swissCheese, pyramidBird, bars } from '../viz.js';
import { META_45001, CLAUSULAS_45001, DEFINICIONES_45001 } from '../../data/iso45001.js';
import { META_14001, CLAUSULAS_14001, META_19011, PRINCIPIOS_AUDITORIA, PROCESO_AUDITORIA, TIPOS_HALLAZGO, ANATOMIA_NC, TECNICAS_AUDITORIA, COMPETENCIA_AUDITOR } from '../../data/iso14001.js';
import { NORMAS_SST, JERARQUIA_NORMATIVA, REGISTROS_OBLIGATORIOS, CLASIFICACION_EVENTOS, INDICES_SST } from '../../data/legal-sst.js';
import { NORMAS_AMBIENTALES, INSTITUCIONALIDAD_AMBIENTAL, ECA_VS_LMP, PAS_OEFA } from '../../data/legal-ambiental.js';
import { TIPOS_IPERC, METODO_RM050, METODO_MINERIA, JERARQUIA_CONTROLES, ASPECTOS_AMBIENTALES, MODELOS_CAUSALIDAD, CATALOGO_PELIGROS } from '../../data/iperc.js';

const caret = `<svg class="acc__caret" width="16" height="16" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function sevClass(s = '') {
  const t = s.toLowerCase();
  if (t.includes('mayor')) return 'sev-mayor';
  if (t.includes('menor')) return 'sev-menor';
  if (t.includes('oportunidad')) return 'sev-om';
  return 'sev-obs';
}

function clauseAcc(c) {
  const isMarco = c.tipo === 'marco';
  return `
  <details class="acc" id="${esc(c.id.replace(/[:.]/g, '-'))}" ${c.destacado ? 'data-key="1"' : ''}>
    <summary>
      <span class="acc__num" style="background:${c.color}1f;color:${c.color}">${esc(c.num)}</span>
      <span class="acc__title">${esc(c.titulo)}</span>
      ${c.destacado ? '<span class="chip chip--danger">Alta frecuencia</span>' : ''}
      ${isMarco ? '<span class="chip">Marco</span>' : ''}
      ${caret}
    </summary>
    <div class="acc__body">
      <p style="font-size:.9375rem"><strong>Qué exige.</strong> ${esc(c.resumen)}</p>
      ${c.intencion ? `<div class="block block--intent"><p class="block__t">🎯 Intención del requisito</p><p>${esc(c.intencion)}</p></div>` : ''}
      ${c.diferencia45001 ? `<div class="block block--intent"><p class="block__t">🔀 Diferencia frente a ISO 45001</p><p>${esc(c.diferencia45001)}</p></div>` : ''}
      ${c.detalleClave?.consultar ? `
        <div class="grid grid--2" style="margin-bottom:1rem">
          <div class="card card--flat"><h4 style="font-size:.9rem;color:var(--m5)">🗣️ Temas de CONSULTA (buscar opinión antes de decidir)</h4><ul style="font-size:.8125rem;margin:0">${c.detalleClave.consultar.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <div class="card card--flat"><h4 style="font-size:.9rem;color:var(--m2)">🤝 Temas de PARTICIPACIÓN (involucrar en la decisión)</h4><ul style="font-size:.8125rem;margin:0">${c.detalleClave.participar.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        </div>` : ''}
      ${c.detalleClave?.jerarquia ? `<div style="margin-bottom:1rem">${hierarchyChart(c.detalleClave.jerarquia.map(j => ({ nivel: j.nivel, nombre: j.control, color: j.color, eficacia: [100, 85, 70, 40, 25][j.nivel - 1], dependenciaHumana: [0, 10, 25, 80, 100][j.nivel - 1] })))}</div>` : ''}
      ${c.detalleClave?.condiciones ? `<div class="tablewrap" style="margin-bottom:1rem"><table><thead><tr><th>Condición</th><th>Descripción</th><th>Ejemplo</th></tr></thead><tbody>${c.detalleClave.condiciones.map(x => `<tr><td><strong>${esc(x.tipo)}</strong></td><td>${esc(x.descripcion)}</td><td>${esc(x.ejemplo)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      ${c.detalleClave?.cicloVida ? `<div class="block block--intent"><p class="block__t">♻️ Etapas del ciclo de vida a considerar</p>${chipList(c.detalleClave.cicloVida)}</div>` : ''}
      ${c.evidencia?.length ? `<div class="block block--evid"><p class="block__t">📁 Evidencia objetiva</p><ul>${c.evidencia.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
      ${c.preguntas?.length ? `<div class="block block--q"><p class="block__t">❓ Preguntas de auditoría</p><ul>${c.preguntas.map(q => `<li><em>“${esc(q)}”</em></li>`).join('')}</ul></div>` : ''}
      ${c.hallazgos?.length ? `<div class="block block--find"><p class="block__t">🚩 Hallazgos frecuentes</p>${c.hallazgos.map(h => `<div class="finding"><span class="finding__sev ${sevClass(h.severidad)}">${esc(h.severidad)}</span><span>${esc(h.texto)}</span></div>`).join('')}</div>` : ''}
      ${c.legal?.length ? `<div class="block block--legal"><p class="block__t">⚖️ Correlación legal peruana</p>${chipList(c.legal.map(l => l.toUpperCase().replace(/-/g, ' ')), 'chip--warn')}</div>` : ''}
      ${c.trampa ? `<div class="block block--trap"><p class="block__t">🪤 La trampa</p><p>${esc(c.trampa)}</p></div>` : ''}
    </div>
  </details>`;
}

/* ─────────────────────── ISO 45001 ─────────────────────── */
export function iso45001() {
  const m = META_45001;
  return `
  <div class="hero reveal" style="background:linear-gradient(120deg,#EA580C,#DC2626 60%,#7C3AED)">
    <span class="hero__eyebrow">📘 Norma certificable</span>
    <h1>ISO 45001:2018</h1>
    <p>${esc(m.titulo)}. Recorrido cláusula por cláusula con la lente del auditor: qué exige, qué evidencia lo prueba, qué preguntar y dónde está el hallazgo.</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>4–10</b><span>Cláusulas con requisitos</span></div>
      <div class="hero__stat"><b>0</b><span>Exclusiones permitidas</span></div>
      <div class="hero__stat"><b>${CLAUSULAS_45001.filter(c => c.destacado).length}</b><span>Cláusulas de alta frecuencia</span></div>
    </div>
  </div>

  <div class="note note--danger">
    <div class="note__t">📕 Sobre el texto de la norma</div>
    <p>Este material <strong>parafrasea e interpreta</strong> los requisitos con fines educativos; no reproduce el texto de la norma, protegido por derechos de autor. Para estudiar en serio necesitas el texto oficial: <a href="${m.compraOficial}" target="_blank" rel="noopener">ISO</a> o <a href="${m.compraPeru}" target="_blank" rel="noopener">INACAL</a>. Estudiar solo con resúmenes de terceros es la causa número uno de interpretaciones erróneas.</p>
  </div>

  <section class="sect">
    ${sectionHead('Lo que cambió frente a OHSAS 18001', 'Si aprendiste con OHSAS, estos son los siete puntos donde tu conocimiento previo te puede traicionar.')}
    <div class="grid grid--2">
      ${m.cambiosClaveVsOhsas.map(x => `<div class="card card--flat reveal" style="padding:.85rem 1rem"><p style="margin:0;font-size:.875rem">✅ ${esc(x)}</p></div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Cláusulas 4 a 10', 'Despliega cada una. Las marcadas como “alta frecuencia” concentran la mayoría de las no conformidades reales en certificaciones peruanas.')}
    <div class="filterbar" id="f45">
      <span class="chip" role="button" tabindex="0" data-f="all" aria-pressed="true">Todas</span>
      <span class="chip" role="button" tabindex="0" data-f="key" aria-pressed="false">🔥 Alta frecuencia</span>
      ${[4, 5, 6, 7, 8, 9, 10].map(n => `<span class="chip" role="button" tabindex="0" data-f="${n}" aria-pressed="false">Cláusula ${n}</span>`).join('')}
    </div>
    <div id="list45">${CLAUSULAS_45001.map(clauseAcc).join('')}</div>
  </section>

  <section class="sect">
    ${sectionHead('Términos que deciden respuestas', 'La cláusula 3 no se audita, pero es donde se ganan o pierden las preguntas de examen.')}
    <div class="deflist">
      ${DEFINICIONES_45001.map(d => `
        <div class="defitem reveal">
          <dt>${esc(d.termino)}</dt>
          <dd>${esc(d.definicion)}${d.matiz ? `<span class="nota">💡 ${esc(d.matiz)}</span>` : ''}</dd>
        </div>`).join('')}
    </div>
  </section>`;
}

/* ─────────────────────── ISO 14001 ─────────────────────── */
export function iso14001() {
  const m = META_14001;
  return `
  <div class="hero reveal" style="background:linear-gradient(120deg,#16A34A,#0891B2 60%,#2563EB)">
    <span class="hero__eyebrow">🌱 Norma certificable</span>
    <h1>ISO 14001:2015</h1>
    <p>${esc(m.titulo)}. Se estudia en contraste con ISO 45001: misma arquitectura, objeto protegido distinto y tres exigencias propias que casi nadie implementa completas.</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>3</b><span>Resultados previstos</span></div>
      <div class="hero__stat"><b>6</b><span>Cambios clave vs. 2004</span></div>
      <div class="hero__stat"><b>${CLAUSULAS_14001.length}</b><span>Cláusulas analizadas</span></div>
    </div>
  </div>

  <section class="sect">
    ${sectionHead('Resultados previstos y cambios clave')}
    <div class="grid grid--2">
      <div class="card reveal"><h4>🎯 Resultados previstos del SGA</h4><ul style="font-size:.875rem">${m.resultadosPrevistos.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
      <div class="card reveal"><h4>🔄 Cambios frente a ISO 14001:2004</h4><ul style="font-size:.875rem">${m.cambiosClaveVs2004.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('ECA vs. LMP', 'La distinción ambiental más preguntada del Perú, y la que más se confunde en campo.')}
    <div class="grid grid--2">
      ${[ECA_VS_LMP.eca, ECA_VS_LMP.lmp].map(x => `
        <div class="card reveal"><span class="card__bar" style="background:${x.color}"></span>
          <h3 style="color:${x.color}">${esc(x.nombre)}</h3>
          <p style="font-size:.875rem"><strong>Mide:</strong> ${esc(x.mide)}</p>
          <p style="font-size:.875rem"><strong>Sujeto:</strong> ${esc(x.sujeto)}</p>
          <p style="font-size:.875rem"><strong>¿Exigible al titular?</strong> ${esc(x.exigible)}</p>
          <div class="block block--evid" style="margin:0"><p class="block__t">Ejemplo</p><p>${esc(x.ejemplo)}</p></div>
        </div>`).join('')}
    </div>
    <div class="note note--ok" style="margin-top:1rem"><div class="note__t">🧠 Regla mnemotécnica</div><p>${esc(ECA_VS_LMP.reglaMnemotecnica)}</p></div>
  </section>

  <section class="sect">
    ${sectionHead('Cláusulas clave de ISO 14001:2015')}
    ${CLAUSULAS_14001.map(clauseAcc).join('')}
  </section>

  <section class="sect">
    ${sectionHead('Aspectos e impactos ambientales', esc(ASPECTOS_AMBIENTALES.relacion))}
    <div class="tablewrap">
      <table><thead><tr><th>Actividad</th><th>Aspecto (causa)</th><th>Impacto (efecto)</th><th>Condición</th><th>Control</th></tr></thead>
      <tbody>${ASPECTOS_AMBIENTALES.ejemplos.map(e => `<tr><td>${esc(e.actividad)}</td><td><strong>${esc(e.aspecto)}</strong></td><td>${esc(e.impacto)}</td><td><span class="chip ${e.condicion === 'Emergencia' ? 'chip--danger' : e.condicion === 'Anormal' ? 'chip--warn' : 'chip--ok'}">${esc(e.condicion)}</span></td><td>${esc(e.control)}</td></tr>`).join('')}</tbody></table>
    </div>
    <div class="grid grid--2" style="margin-top:1rem">
      <div class="card reveal"><h4>Criterios de significancia</h4><ul style="font-size:.875rem">${ASPECTOS_AMBIENTALES.criteriosSignificancia.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="note note--warn" style="margin:0"><div class="note__t">🪤 Tip de auditor</div><p>${esc(ASPECTOS_AMBIENTALES.tipAuditor)}</p></div>
    </div>
  </section>`;
}

/* ─────────────────────── ISO 19011 ─────────────────────── */
export function iso19011() {
  const m = META_19011;
  return `
  <div class="hero reveal" style="background:linear-gradient(120deg,#2563EB,#7C3AED 55%,#EC4899)">
    <span class="hero__eyebrow">🔍 Directrices de auditoría</span>
    <h1>ISO 19011:2018</h1>
    <p>${esc(m.titulo)}. El puente entre saber la norma y saber auditarla. Aquí se aprende el oficio.</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>7</b><span>Principios</span></div>
      <div class="hero__stat"><b>6</b><span>Fases del proceso</span></div>
      <div class="hero__stat"><b>${TECNICAS_AUDITORIA.length}</b><span>Técnicas</span></div>
    </div>
  </div>

  <div class="note note--info">
    <div class="note__t">📌 Naturaleza del documento</div>
    <p>${esc(m.naturaleza)} <strong>${esc(m.noAplica)}</strong></p>
  </div>

  <section class="sect">
    ${sectionHead('Los 7 principios de auditoría', 'El séptimo —enfoque basado en riesgos— se incorporó en la edición 2018. Cada principio incluye cómo se ve cuando falla.')}
    <div class="grid grid--2 stagger">
      ${PRINCIPIOS_AUDITORIA.map(p => `
        <div class="card reveal"><span class="card__bar" style="background:${p.color}"></span>
          <div style="display:flex;align-items:center;gap:.55rem;margin-bottom:.3rem">
            <span style="width:26px;height:26px;border-radius:50%;background:${p.color};color:#fff;display:grid;place-items:center;font-weight:850;font-size:.78rem">${p.n}</span>
            <h4 style="margin:0">${esc(p.nombre)}</h4>
          </div>
          <p style="font-size:.8125rem;color:var(--text-soft)">${esc(p.descripcion)}</p>
          <div class="block block--find" style="margin:0"><p class="block__t">Cuando falla</p><p>${esc(p.enFalla)}</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Las 6 fases del proceso de auditoría', 'Cláusula 6 de ISO 19011. Cada fase con su entregable y el error que la arruina.')}
    ${PROCESO_AUDITORIA.map(f => `
      <details class="acc">
        <summary><span class="acc__num">§${esc(f.clausula)}</span><span class="acc__title">${f.fase}. ${esc(f.nombre)}</span>${caret}</summary>
        <div class="acc__body">
          <div class="block block--intent"><p class="block__t">Actividades</p><ul>${f.actividades.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
          <div class="block block--evid"><p class="block__t">Entregable</p><p>${esc(f.entregable)}</p></div>
          <div class="block block--trap"><p class="block__t">💡 Tip</p><p>${esc(f.tip)}</p></div>
        </div>
      </details>`).join('')}
  </section>

  <section class="sect">
    ${sectionHead('Clasificación de hallazgos', 'La decisión que más se discute en una reunión de cierre.')}
    <div class="grid grid--2 stagger">
      ${TIPOS_HALLAZGO.map(h => `
        <div class="card reveal"><span class="card__bar" style="background:${h.color}"></span>
          <h4 style="color:${h.color}">${esc(h.tipo)}</h4>
          <p style="font-size:.8125rem">${esc(h.definicion)}</p>
          <div class="block block--legal" style="margin:.5rem 0"><p class="block__t">Consecuencia</p><p>${esc(h.consecuencia)}</p></div>
          <div class="block block--evid" style="margin:0"><p class="block__t">Ejemplo</p><p>${esc(h.ejemplo)}</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Anatomía de una no conformidad', esc(ANATOMIA_NC.formula))}
    <div class="grid grid--3">
      ${ANATOMIA_NC.componentes.map((c, i) => `
        <div class="card reveal"><span class="card__bar" style="background:${['var(--m1)', 'var(--m6)', 'var(--m2)'][i]}"></span>
          <h4>${i + 1}. ${esc(c.parte)}</h4>
          <p style="font-size:.8125rem">${esc(c.descripcion)}</p>
          <div class="block block--evid" style="margin:0"><p class="block__t">Ejemplo</p><p style="font-family:var(--mono);font-size:.75rem">${esc(c.ejemplo)}</p></div>
        </div>`).join('')}
    </div>
    <div class="grid grid--2" style="margin-top:1rem">
      <div class="note note--danger" style="margin:0"><div class="note__t">❌ Mala práctica</div><ul style="font-size:.8125rem;margin:0;padding-left:1.1em;list-style:none">${ANATOMIA_NC.malaPractica.map(x => `<li style="margin:.3rem 0">${esc(x)}</li>`).join('')}</ul></div>
      <div class="note note--ok" style="margin:0"><div class="note__t">✅ Buena práctica</div><p style="font-family:var(--mono);font-size:.75rem;line-height:1.6">${esc(ANATOMIA_NC.buenaPractica)}</p></div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Técnicas de auditoría', 'Cómo se recoge la evidencia realmente, y qué riesgo tiene cada técnica.')}
    <div class="tablewrap">
      <table><thead><tr><th>Técnica</th><th>Para qué sirve</th><th>Cómo se hace bien</th><th>Riesgo</th></tr></thead>
      <tbody>${TECNICAS_AUDITORIA.map(t => `<tr><td><strong>${esc(t.tecnica)}</strong></td><td>${esc(t.uso)}</td><td>${esc(t.tip)}</td><td style="color:var(--danger)">${esc(t.riesgo)}</td></tr>`).join('')}</tbody></table>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Competencia del auditor', esc(COMPETENCIA_AUDITOR.base))}
    <div class="grid grid--3">
      <div class="card reveal"><h4>Atributos personales</h4>${chipList(COMPETENCIA_AUDITOR.atributos, 'chip--accent')}</div>
      <div class="card reveal"><h4>Conocimientos y habilidades</h4><ul style="font-size:.8125rem">${COMPETENCIA_AUDITOR.conocimientos.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="card reveal"><h4>Métodos de evaluación</h4>${chipList(COMPETENCIA_AUDITOR.evaluacion, 'chip--info')}<p style="font-size:.8125rem;margin-top:.6rem;color:var(--text-soft)">${esc(COMPETENCIA_AUDITOR.liderEquipo)}</p></div>
    </div>
  </section>`;
}

/* ─────────────────────── Legal SST ─────────────────────── */
function normaAcc(n) {
  return `
  <details class="acc" id="${esc(n.id)}">
    <summary>
      <span class="acc__num" style="min-width:auto;padding:.2rem .55rem">${esc(n.tipo === 'Referencia histórica' ? '⛔' : n.tipo.slice(0, 3).toUpperCase())}</span>
      <span class="acc__title"><strong>${esc(n.numero)}</strong> — ${esc(n.nombre)}</span>
      ${n.estado.startsWith('DEROG') ? '<span class="chip chip--danger">Derogada</span>' : '<span class="chip chip--ok">Vigente</span>'}
      ${caret}
    </summary>
    <div class="acc__body">
      <div class="chips" style="margin-bottom:.7rem">
        <span class="chip">📅 ${esc(n.publicacion)}</span>
        <span class="chip">🏛️ ${esc(n.emisor)}</span>
        ${n.enlace ? `<a class="chip chip--accent" href="${esc(n.enlace)}" target="_blank" rel="noopener">🔗 Fuente oficial</a>` : ''}
        ${n.enlaceConsolidado ? `<a class="chip chip--info" href="${esc(n.enlaceConsolidado)}" target="_blank" rel="noopener">📄 Texto consolidado</a>` : ''}
      </div>
      <p style="font-size:.9375rem">${esc(n.resumen)}</p>
      ${n.ambito ? `<div class="block block--intent"><p class="block__t">Ámbito de aplicación</p><p>${esc(n.ambito)}</p></div>` : ''}
      ${n.modificatorias?.length ? `<div class="block block--legal"><p class="block__t">Modificatorias</p><ul>${n.modificatorias.map(m => `<li><strong>${esc(m.norma)}</strong>: ${esc(m.efecto)}</li>`).join('')}</ul></div>` : ''}
      ${n.articulosClave?.length ? `
        <p class="block__t" style="margin:1rem 0 .4rem">📜 Artículos clave con lectura de auditor</p>
        ${n.articulosClave.map(a => `
          <div class="card card--flat reveal" style="padding:.75rem .9rem;margin-bottom:.5rem">
            <div style="display:flex;gap:.5rem;align-items:baseline;flex-wrap:wrap">
              <span class="chip chip--accent">${esc(a.art)}</span><strong style="font-size:.875rem">${esc(a.titulo)}</strong>
            </div>
            <p style="font-size:.8125rem;margin:.4rem 0 .3rem">${esc(a.contenido)}</p>
            <p style="font-size:.8125rem;margin:0;padding-left:.6rem;border-left:3px solid var(--accent);color:var(--text-soft)"><strong>Auditor:</strong> ${esc(a.auditor)}</p>
          </div>`).join('')}` : ''}
      ${n.tablaMultas ? `
        <p class="block__t" style="margin:1rem 0 .4rem">💰 Escala de multas (UIT ${n.tablaMultas.uit2026 ? 'S/ ' + n.tablaMultas.uit2026 : ''})</p>
        <div class="tablewrap"><table><thead><tr><th>Gravedad</th><th>Microempresa</th><th>Pequeña empresa</th><th>No MYPE</th></tr></thead>
        <tbody>${n.tablaMultas.filas.map(f => `<tr><td><strong>${esc(f.gravedad)}</strong></td><td>${esc(f.micro)}</td><td>${esc(f.pequena)}</td><td>${esc(f.noMype)}</td></tr>`).join('')}</tbody></table></div>
        <p style="font-size:.75rem;color:var(--text-dim);margin-top:.4rem">${esc(n.tablaMultas.nota)}</p>` : ''}
      ${n.sancion ? `<div class="block block--find"><p class="block__t">⚖️ Régimen sancionador</p><p>${esc(n.sancion)}</p></div>` : ''}
      ${n.evidencia?.length ? `<div class="block block--evid"><p class="block__t">📁 Evidencia de cumplimiento</p><ul>${n.evidencia.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
      ${n.trampas?.length ? `<div class="block block--trap"><p class="block__t">🪤 Trampas frecuentes</p><ul>${n.trampas.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
      ${n.iso?.length ? `<div class="block block--q"><p class="block__t">🔗 Correlación ISO</p>${chipList(n.iso, 'chip--accent')}</div>` : ''}
    </div>
  </details>`;
}

export function legalSST() {
  return `
  <div class="hero reveal" style="background:linear-gradient(120deg,#DC2626,#EA580C 55%,#F59E0B)">
    <span class="hero__eyebrow">⚖️ Marco normativo peruano</span>
    <h1>Seguridad y Salud en el Trabajo</h1>
    <p>Ley 29783, su Reglamento y todo el entramado que SUNAFIL revisa en una inspección. Cada norma con sus artículos clave, la evidencia que la prueba y la trampa en la que caen las empresas.</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>${NORMAS_SST.length}</b><span>Normas analizadas</span></div>
      <div class="hero__stat"><b>9</b><span>Registros obligatorios</span></div>
      <div class="hero__stat"><b>S/ 288,915</b><span>Multa máxima 2026</span></div>
    </div>
  </div>

  <div class="note note--warn">
    <div class="note__t">⏱️ Vigencia</div>
    <p>Material actualizado a <strong>agosto de 2026</strong>. La normativa peruana cambia con frecuencia: cada ficha incluye el enlace a la fuente oficial. Este material es de estudio, no asesoría legal.</p>
  </div>

  <section class="sect">
    ${sectionHead('Jerarquía normativa', 'Ante conflicto, la norma superior prevalece; ante igual rango, la especial prevalece sobre la general y la posterior sobre la anterior.')}
    <div style="display:flex;flex-direction:column;gap:.3rem">
      ${JERARQUIA_NORMATIVA.map((j, i) => `
        <div class="reveal" style="transition-delay:${i * 60}ms;display:flex;align-items:center;gap:.7rem;background:${j.color};color:#fff;border-radius:var(--r-sm);padding:.6rem .9rem;width:${100 - i * 5}%">
          <span style="width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center;font-weight:850;font-size:.72rem;flex-shrink:0">${j.nivel}</span>
          <div style="min-width:0"><strong style="font-size:.8125rem;display:block">${esc(j.rango)}</strong><small style="opacity:.9;font-size:.7rem">${esc(j.ejemplo)}</small></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Los 9 registros obligatorios', 'La lista con la que abre casi toda inspección SUNAFIL. Memoriza los plazos: 20 / 10 / 5 años.')}
    <div class="tablewrap">
      <table><thead><tr><th>#</th><th>Registro</th><th>Conservación</th><th>Contenido mínimo</th></tr></thead>
      <tbody>${REGISTROS_OBLIGATORIOS.map(r => `<tr><td><strong>${r.n}</strong></td><td>${r.critico ? '🔴 ' : ''}${esc(r.nombre)}</td><td><span class="chip ${r.conservacion.includes('20') ? 'chip--danger' : r.conservacion.includes('10') ? 'chip--warn' : ''}">${esc(r.conservacion)}</span></td><td style="font-size:.8125rem;color:var(--text-soft)">${esc(r.campos)}</td></tr>`).join('')}</tbody></table>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Clasificación legal de eventos', 'De esta clasificación dependen el plazo de notificación y las obligaciones asociadas.')}
    <div class="grid grid--2 stagger">
      ${CLASIFICACION_EVENTOS.map(e => `
        <div class="card reveal"><span class="card__bar" style="background:${e.color}"></span>
          <h4 style="color:${e.color};font-size:.95rem">${esc(e.tipo)}</h4>
          <p style="font-size:.8125rem">${esc(e.definicion)}</p>
          <div class="block block--legal" style="margin:0"><p class="block__t">Notificación</p><p>${esc(e.notificacion)}</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Índices estadísticos obligatorios')}
    <div class="grid grid--2">
      ${INDICES_SST.map(i => `
        <div class="card card--flat reveal">
          <h4 style="font-size:.9rem">${esc(i.nombre)}</h4>
          <p style="font-family:var(--mono);font-size:.8125rem;background:var(--surface-3);padding:.5rem .7rem;border-radius:var(--r-sm)">${esc(i.formula)}</p>
          <p style="font-size:.8125rem;color:var(--text-soft);margin:0">${esc(i.lectura)}</p>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Fichas normativas', 'Ordenadas por peso en una auditoría legal. Las derogadas se incluyen a propósito: buscarlas en una matriz legal es una técnica de auditoría.')}
    <div class="filterbar" id="fsst">
      <span class="chip" role="button" tabindex="0" data-f="all" aria-pressed="true">Todas</span>
      <span class="chip" role="button" tabindex="0" data-f="Ley" aria-pressed="false">Leyes</span>
      <span class="chip" role="button" tabindex="0" data-f="Decreto" aria-pressed="false">Decretos supremos</span>
      <span class="chip" role="button" tabindex="0" data-f="Resolución" aria-pressed="false">Resoluciones</span>
      <span class="chip" role="button" tabindex="0" data-f="Referencia" aria-pressed="false">⛔ Derogadas</span>
    </div>
    <div id="listsst">${[...NORMAS_SST].sort((a, b) => b.peso - a.peso).map(normaAcc).join('')}</div>
  </section>`;
}

/* ─────────────────────── Legal ambiental ─────────────────────── */
export function legalAmbiental() {
  return `
  <div class="hero reveal" style="background:linear-gradient(120deg,#16A34A,#0891B2 55%,#2563EB)">
    <span class="hero__eyebrow">🌍 Marco normativo peruano</span>
    <h1>Legislación y fiscalización ambiental</h1>
    <p>SEIA, ECA y LMP, residuos, agua y el procedimiento sancionador del OEFA. El riesgo ambiental peruano llega hasta 30 000 UIT: más de 500 veces el techo de una multa laboral.</p>
    <div class="hero__stats">
      <div class="hero__stat"><b>${NORMAS_AMBIENTALES.length}</b><span>Normas</span></div>
      <div class="hero__stat"><b>3</b><span>Categorías SEIA</span></div>
      <div class="hero__stat"><b>30 000</b><span>UIT: multa máxima</span></div>
    </div>
  </div>

  <section class="sect">
    ${sectionHead('Quién es quién', 'Identificar la autoridad competente es el primer paso de cualquier análisis ambiental — y el error que invalida trámites completos.')}
    <div class="grid grid--2 stagger">
      ${INSTITUCIONALIDAD_AMBIENTAL.map(i => `
        <div class="card reveal">
          <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.3rem">
            <span class="chip chip--ok" style="font-size:.75rem;font-weight:850">${esc(i.sigla)}</span>
            <strong style="font-size:.875rem">${esc(i.nombre)}</strong>
          </div>
          <p style="font-size:.8125rem;margin:.3rem 0">${esc(i.rol)}</p>
          <div class="block block--q" style="margin:.4rem 0 .5rem"><p class="block__t">Lectura de auditor</p><p>${esc(i.auditor)}</p></div>
          <a class="chip chip--accent" href="${esc(i.web)}" target="_blank" rel="noopener">🔗 Sitio oficial</a>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Procedimiento administrativo sancionador del OEFA', 'Ocho etapas. Conocerlas permite defender y, sobre todo, prevenir.')}
    ${flow(PAS_OEFA.map(p => ({ t: p.etapa, d: `${p.detalle} ${p.plazo !== '—' ? '· Plazo: ' + p.plazo : ''}` })), '#16A34A')}
  </section>

  <section class="sect">
    ${sectionHead('Fichas normativas ambientales')}
    <div class="filterbar" id="famb">
      <span class="chip" role="button" tabindex="0" data-f="all" aria-pressed="true">Todas</span>
      <span class="chip" role="button" tabindex="0" data-f="Ley" aria-pressed="false">Leyes</span>
      <span class="chip" role="button" tabindex="0" data-f="Decreto" aria-pressed="false">Decretos</span>
      <span class="chip" role="button" tabindex="0" data-f="Referencia" aria-pressed="false">⛔ Derogadas</span>
    </div>
    <div id="listamb">${[...NORMAS_AMBIENTALES].sort((a, b) => b.peso - a.peso).map(normaAcc).join('')}</div>
  </section>`;
}

/* ─────────────────────── IPERC ─────────────────────── */
export function iperc() {
  const rm = METODO_RM050;
  return `
  <div class="hero reveal" style="background:linear-gradient(120deg,#CA8A04,#EA580C 55%,#DC2626)">
    <span class="hero__eyebrow">⚠️ Motor técnico del sistema</span>
    <h1>IPERC y jerarquía de controles</h1>
    <p>Identificación de peligros, evaluación de riesgos y determinación de controles. Dos metodologías peruanas con escalas <strong>inversas</strong> entre sí, y la jerarquía de controles que decide si tu matriz sobrevive a una auditoría.</p>
  </div>

  <section class="sect">
    ${sectionHead('Las tres modalidades de IPERC', 'No son alternativas: son complementarias y las tres se auditan.')}
    <div class="grid grid--3">
      ${TIPOS_IPERC.map(t => `
        <div class="card reveal"><span class="card__bar" style="background:${t.color}"></span>
          <h4 style="color:${t.color}">${esc(t.tipo)}</h4>
          <p style="font-size:.8125rem"><strong>Cuándo:</strong> ${esc(t.cuando)}</p>
          <p style="font-size:.8125rem"><strong>Alcance:</strong> ${esc(t.alcance)}</p>
          <p style="font-size:.8125rem"><strong>Responsable:</strong> ${esc(t.responsable)}</p>
          <div class="block block--evid" style="margin:0"><p class="block__t">Salida</p><p>${esc(t.salida)}</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Método R.M. 050-2013-TR — Anexo 3', esc(rm.formula))}
    <div class="grid grid--2">
      <div class="card reveal">
        <h4>Índice de probabilidad (IP = A+B+C+D, rango 4–12)</h4>
        ${rm.indiceProbabilidad.factores.map(f => `
          <div style="margin-bottom:.7rem">
            <strong style="font-size:.8125rem">${f.letra}. ${esc(f.nombre)}</strong>
            <ul style="font-size:.78rem;margin:.2rem 0 0;padding-left:1.1em">${f.escala.map(e => `<li><strong>${e.v}</strong> — ${esc(e.d)}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
      <div class="card reveal">
        <h4>Índice de severidad (IS, 1–3)</h4>
        <ul style="font-size:.8125rem">${rm.indiceSeveridad.map(s => `<li><strong>${s.v} — ${esc(s.nivel)}:</strong> ${esc(s.d)}</li>`).join('')}</ul>
        <h4 style="margin-top:1rem">Niveles de riesgo</h4>
        ${rm.niveles.map(n => `
          <div style="display:flex;align-items:center;gap:.6rem;padding:.4rem .6rem;border-radius:var(--r-sm);background:${n.color}1a;margin-bottom:.3rem">
            <span style="background:${n.color};color:#fff;border-radius:5px;padding:.1rem .45rem;font-weight:850;font-size:.72rem;white-space:nowrap">${esc(n.rango)}</span>
            <div style="min-width:0"><strong style="font-size:.8125rem;color:${n.color}">${esc(n.nivel)}</strong><p style="font-size:.75rem;margin:0;color:var(--text-soft)">${esc(n.accion)}</p></div>
          </div>`).join('')}
      </div>
    </div>
    <div class="card reveal" style="margin-top:1rem">
      <h4>🧮 Ejemplo resuelto</h4>
      <p style="font-size:.875rem"><strong>Peligro:</strong> ${esc(rm.ejemploResuelto.peligro)}<br><strong>Riesgo:</strong> ${esc(rm.ejemploResuelto.riesgo)}</p>
      <p style="font-size:.8125rem;font-family:var(--mono);background:var(--surface-3);padding:.6rem .8rem;border-radius:var(--r-sm)">${esc(rm.ejemploResuelto.calculo)}</p>
      <p style="font-size:.9375rem;font-weight:800;color:var(--orange-600)">${esc(rm.ejemploResuelto.resultado)}</p>
      <p style="font-size:.8125rem">${esc(rm.ejemploResuelto.decision)}</p>
      <div class="note note--warn" style="margin:.6rem 0 0"><p>${esc(rm.ejemploResuelto.leccion)}</p></div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Método D.S. 024-2016-EM — Anexo 7 (minería)', esc(METODO_MINERIA.advertencia))}
    <div class="grid grid--2">
      <div>
        ${riskMatrix({
          title: 'Matriz 5×5 minera — el número BAJO es el riesgo ALTO',
          rows: METODO_MINERIA.ejes.severidad,
          cols: METODO_MINERIA.ejes.probabilidad,
          cell: (r, c) => {
            const v = r + c * 5 + 1;
            const color = v <= 8 ? '#DC2626' : v <= 16 ? '#F97316' : '#22C55E';
            return { text: String(v), color, title: v <= 8 ? 'ALTO — 0 a 24 h' : v <= 16 ? 'MEDIO — 0 a 72 h' : 'BAJO — 1 mes' };
          }
        })}
      </div>
      <div class="card reveal">
        <h4>Niveles y plazos de corrección</h4>
        ${METODO_MINERIA.niveles.map(n => `
          <div style="display:flex;align-items:center;gap:.6rem;padding:.5rem .7rem;border-radius:var(--r-sm);background:${n.color}1a;margin-bottom:.4rem">
            <span style="background:${n.color};color:#fff;border-radius:5px;padding:.15rem .5rem;font-weight:850;font-size:.75rem">${esc(n.rango)}</span>
            <strong style="color:${n.color};font-size:.875rem">${esc(n.nivel)}</strong>
            <span style="margin-left:auto;font-size:.78rem;color:var(--text-soft)">${esc(n.plazo)}</span>
          </div>`).join('')}
        <div class="note note--danger" style="margin:.8rem 0 0"><div class="note__t">🪤 El error que más se comete</div><p>${esc(METODO_MINERIA.comparacion)}</p></div>
      </div>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Jerarquía de controles (ISO 45001 §8.1.2)', 'El orden es normativo, no una sugerencia. Cada nivel con su eficacia y su dependencia del comportamiento humano.')}
    ${hierarchyChart(JERARQUIA_CONTROLES)}
    <div class="grid grid--2" style="margin-top:1rem">
      ${JERARQUIA_CONTROLES.map(j => `
        <div class="card card--flat reveal" style="border-left:4px solid ${j.color}">
          <h4 style="font-size:.9rem;color:${j.color}">${j.nivel}. ${esc(j.nombre)}</h4>
          <p style="font-size:.8125rem">${esc(j.definicion)}</p>
          <ul style="font-size:.78rem;color:var(--text-soft)">${j.ejemplos.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
          <div class="block block--q" style="margin:0"><p class="block__t">Pregunta del auditor</p><p>${esc(j.preguntaAuditor)}</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Catálogo de peligros', 'Las 9 categorías. Un IPERC que solo cubre las tres primeras está incompleto — y §6.1.2 exige expresamente los factores psicosociales y de organización del trabajo.')}
    <div class="grid grid--3 stagger">
      ${CATALOGO_PELIGROS.map(c => `
        <div class="card card--flat reveal" style="border-top:3px solid ${c.color}">
          <h4 style="font-size:.9rem;color:${c.color}">${esc(c.categoria)}</h4>
          <ul style="font-size:.78rem;margin:0;color:var(--text-soft)">${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
        </div>`).join('')}
    </div>
  </section>`;
}

/* ─────────────────────── Investigación de accidentes ─────────────────────── */
export function accidentes() {
  const bird = MODELOS_CAUSALIDAD.find(m => m.id === 'bird-causalidad');
  const reason = MODELOS_CAUSALIDAD.find(m => m.id === 'reason');
  const tasc = MODELOS_CAUSALIDAD.find(m => m.id === 'tasc');
  const costos = MODELOS_CAUSALIDAD.find(m => m.id === 'costos');
  return `
  <div class="hero reveal" style="background:linear-gradient(120deg,#0891B2,#2563EB 55%,#7C3AED)">
    <span class="hero__eyebrow">🔬 Módulo 5</span>
    <h1>Investigación de accidentes e incidentes</h1>
    <p>Del hecho a la causa raíz, y de la causa raíz al sistema. La acción correctiva que dice “se capacitó al personal” es la no conformidad más repetida del mundo ISO.</p>
  </div>

  <section class="sect">
    ${sectionHead('Pirámides de accidentabilidad', 'La base de la pirámide es donde se aprende barato. Los ratios son conceptuales, no predicciones numéricas.')}
    ${pyramidBird()}
    <div class="grid grid--2" style="margin-top:1rem">
      ${MODELOS_CAUSALIDAD.filter(m => ['heinrich', 'bird'].includes(m.id)).map(m => `
        <div class="card reveal"><span class="card__bar" style="background:${m.color}"></span>
          <h4>${esc(m.nombre)} <span class="chip">${esc(m.ratio)}</span></h4>
          <p style="font-size:.8125rem">${esc(m.lectura)}</p>
          <div class="block block--evid"><p class="block__t">Aporte</p><p>${esc(m.aporte)}</p></div>
          <div class="block block--find" style="margin:0"><p class="block__t">Crítica actual</p><p>${esc(m.critica)}</p></div>
        </div>`).join('')}
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Modelo de causalidad de pérdidas de Bird', 'Cinco eslabones. Una investigación que se detiene en las causas inmediatas está incompleta.')}
    ${flow(bird.detalle.map(d => ({ t: d.etapa, d: d.ejemplo })), '#DC2626')}
    <div class="tablewrap" style="margin-top:1rem">
      <table><thead><tr><th>Etapa</th><th>Qué contiene</th><th>Ejemplo</th></tr></thead>
      <tbody>${bird.detalle.map(d => `<tr><td><strong>${esc(d.etapa)}</strong></td><td>${esc(d.descripcion)}</td><td style="color:var(--text-soft)">${esc(d.ejemplo)}</td></tr>`).join('')}</tbody></table>
    </div>
  </section>

  <section class="sect">
    ${sectionHead('Modelo del queso suizo — James Reason', esc(reason.lectura))}
    <div class="card reveal" style="display:grid;place-items:center">${swissCheese()}</div>
    <div class="grid grid--2" style="margin-top:1rem">
      ${reason.conceptos.map(c => `<div class="card card--flat reveal"><h4 style="font-size:.9rem">${esc(c.termino)}</h4><p style="font-size:.8125rem;margin:0">${esc(c.definicion)}</p></div>`).join('')}
    </div>
    <div class="note note--info" style="margin-top:1rem"><p>${esc(reason.aporte)}</p></div>
  </section>

  <section class="sect">
    ${sectionHead('Método TASC — los 7 pasos', 'Traduce el modelo de Bird a un procedimiento operable en campo.')}
    ${flow(tasc.pasos.map(p => ({ t: p.paso, d: p.detalle })), '#7C3AED')}
  </section>

  <section class="sect">
    ${sectionHead('Iceberg de costos', esc(costos.ratio))}
    <div class="grid grid--2">
      <div class="card reveal" style="border-top:4px solid var(--info)">
        <h4>💧 Costos visibles (asegurados)</h4>
        <ul style="font-size:.875rem">${costos.visible.map(v => `<li>${esc(v)}</li>`).join('')}</ul>
      </div>
      <div class="card reveal" style="border-top:4px solid var(--danger)">
        <h4>🧊 Costos ocultos (no asegurados)</h4>
        <ul style="font-size:.8125rem">${costos.oculto.map(v => `<li>${esc(v)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="note note--ok" style="margin-top:1rem"><div class="note__t">💼 Uso profesional</div><p>${esc(costos.usoAuditor)}</p></div>
  </section>

  <section class="sect">
    ${sectionHead('Clasificación legal y notificación', 'Ver también la sección de normativa SST para el detalle de plazos.')}
    ${bars(CLASIFICACION_EVENTOS.map((e, i) => ({ label: e.tipo.split('—')[0].trim(), value: 100 - i * 12, color: e.color, display: e.notificacion.includes('24') ? '24 h' : e.notificacion.includes('mensual') ? 'Mensual' : 'Interno' })), { labelW: 160 })}
  </section>`;
}
