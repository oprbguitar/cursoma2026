/**
 * viz.js — gráficos y diagramas SVG generados sin dependencias externas.
 * Patrones tomados de la práctica habitual en D3/Chart.js y reimplementados
 * como SVG estático + CSS para mantener la plataforma sin build ni CDN.
 */

import { esc } from './core.js';

const TAU = Math.PI * 2;
const pol = (cx, cy, r, a) => [cx + r * Math.cos(a - Math.PI / 2), cy + r * Math.sin(a - Math.PI / 2)];

/* ───────── Donut / anillo de puntaje ───────── */
export function donut(pct, label, color = 'url(#gradBrand)', size = 150) {
  const r = 62, c = TAU * r, off = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
  return `<svg viewBox="0 0 150 150" width="${size}" height="${size}" role="img" aria-label="${esc(label)}: ${pct}%">
    <defs>
      <linearGradient id="gradBrand" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#7C3AED"/><stop offset="55%" stop-color="#EC4899"/><stop offset="100%" stop-color="#F59E0B"/>
      </linearGradient>
    </defs>
    <circle cx="75" cy="75" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".13" stroke-width="13"/>
    <circle cx="75" cy="75" r="${r}" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round"
      stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 75 75)">
      <animate attributeName="stroke-dashoffset" from="${c.toFixed(1)}" to="${off.toFixed(1)}" dur="1s" fill="freeze" calcMode="spline" keySplines="0.22 0.9 0.28 1"/>
    </circle>
    <text x="75" y="72" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor">${pct}%</text>
    <text x="75" y="92" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6" letter-spacing="1">${esc(label)}</text>
  </svg>`;
}

/* ───────── Radar de dominio por módulo ───────── */
export function radar(items, size = 320) {
  const cx = size / 2, cy = size / 2, R = size / 2 - 46;
  const n = items.length;
  if (!n) return '';
  const rings = [0.25, 0.5, 0.75, 1].map(f =>
    `<polygon points="${items.map((_, i) => pol(cx, cy, R * f, (i / n) * TAU).map(v => v.toFixed(1)).join(',')).join(' ')}"
      fill="none" stroke="currentColor" stroke-opacity=".14"/>`).join('');
  const spokes = items.map((_, i) => {
    const [x, y] = pol(cx, cy, R, (i / n) * TAU);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity=".12"/>`;
  }).join('');
  const pts = items.map((it, i) => pol(cx, cy, R * (Math.max(4, it.value) / 100), (i / n) * TAU).map(v => v.toFixed(1)).join(',')).join(' ');
  const dots = items.map((it, i) => {
    const [x, y] = pol(cx, cy, R * (Math.max(4, it.value) / 100), (i / n) * TAU);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${it.color || '#7C3AED'}"><title>${esc(it.label)}: ${it.value}%</title></circle>`;
  }).join('');
  const labels = items.map((it, i) => {
    const [x, y] = pol(cx, cy, R + 22, (i / n) * TAU);
    const anchor = x < cx - 8 ? 'end' : x > cx + 8 ? 'start' : 'middle';
    return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" font-size="10" font-weight="700" fill="currentColor" opacity=".75">${esc(it.short || it.label)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" style="max-width:${size}px" role="img" aria-label="Radar de dominio">
    ${rings}${spokes}
    <polygon points="${pts}" fill="#7C3AED" fill-opacity=".22" stroke="#7C3AED" stroke-width="2">
      <animate attributeName="fill-opacity" from="0" to=".22" dur=".8s" fill="freeze"/>
    </polygon>
    ${dots}${labels}
  </svg>`;
}

/* ───────── Barras horizontales ───────── */
export function bars(items, opts = {}) {
  const max = opts.max || Math.max(...items.map(i => i.value), 1);
  return `<div class="bars">${items.map((it, idx) => `
    <div class="prog-row">
      <span style="flex:0 0 ${opts.labelW || 130}px;font-size:.8125rem;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(it.label)}</span>
      <span class="prog"><span class="prog__fill" style="width:${((it.value / max) * 100).toFixed(1)}%;background:${it.color || 'var(--grad-brand)'};transition-delay:${idx * 60}ms"></span></span>
      <b>${it.display != null ? esc(it.display) : it.value}</b>
    </div>`).join('')}</div>`;
}

/* ───────── Línea de evolución ───────── */
export function sparkline(values, w = 300, h = 70, color = '#7C3AED') {
  if (!values.length) return '';
  const max = Math.max(...values, 100), min = Math.min(...values, 0);
  const rng = max - min || 1;
  const step = values.length > 1 ? w / (values.length - 1) : w;
  const pts = values.map((v, i) => [i * step, h - ((v - min) / rng) * (h - 8) - 4]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = `${d} L${w},${h} L0,${h} Z`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="none" role="img" aria-label="Evolución de resultados">
    <defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${color}" stop-opacity=".28"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    <path d="${area}" fill="url(#spg)"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="${color}"/>`).join('')}
  </svg>`;
}

/* ───────── Diagrama PHVA animado ───────── */
export function phva() {
  const seg = [
    { t: 'PLANIFICAR', s: 'Cláusula 6', c: '#7C3AED', a: 0 },
    { t: 'HACER', s: 'Cláusulas 7 y 8', c: '#EC4899', a: 90 },
    { t: 'VERIFICAR', s: 'Cláusula 9', c: '#F59E0B', a: 180 },
    { t: 'ACTUAR', s: 'Cláusula 10', c: '#16A34A', a: 270 }
  ];
  const cx = 170, cy = 170, rO = 132, rI = 74;
  const arc = (a0, a1) => {
    const [x0, y0] = pol(cx, cy, rO, a0 * Math.PI / 180), [x1, y1] = pol(cx, cy, rO, a1 * Math.PI / 180);
    const [x2, y2] = pol(cx, cy, rI, a1 * Math.PI / 180), [x3, y3] = pol(cx, cy, rI, a0 * Math.PI / 180);
    return `M${x0.toFixed(1)},${y0.toFixed(1)} A${rO},${rO} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} A${rI},${rI} 0 0 0 ${x3.toFixed(1)},${y3.toFixed(1)} Z`;
  };
  return `<svg viewBox="0 0 340 340" width="100%" style="max-width:340px;margin:0 auto" class="svg-anim" role="img" aria-label="Ciclo PHVA y su correspondencia con las cláusulas de ISO 45001">
    ${seg.map((s, i) => {
      const [lx, ly] = pol(cx, cy, (rO + rI) / 2, (s.a + 42) * Math.PI / 180);
      return `<g>
        <path d="${arc(s.a + 4, s.a + 86)}" fill="${s.c}" opacity=".9">
          <animate attributeName="opacity" from="0" to=".9" dur=".5s" begin="${i * 0.14}s" fill="freeze"/>
        </path>
        <text x="${lx.toFixed(1)}" y="${(ly - 3).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">${s.t}</text>
        <text x="${lx.toFixed(1)}" y="${(ly + 12).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" opacity=".9">${s.s}</text>
      </g>`;
    }).join('')}
    <circle cx="${cx}" cy="${cy}" r="${rI - 6}" fill="var(--surface)" stroke="currentColor" stroke-opacity=".12"/>
    <text x="${cx}" y="${cy - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">Cláusulas 4 y 5</text>
    <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="9.5" fill="currentColor" opacity=".7">Contexto</text>
    <text x="${cx}" y="${cy + 17}" text-anchor="middle" font-size="9.5" fill="currentColor" opacity=".7">Liderazgo</text>
    <text x="${cx}" y="${cy + 32}" text-anchor="middle" font-size="8" fill="currentColor" opacity=".5">enmarcan todo el ciclo</text>
  </svg>`;
}

/* ───────── Queso suizo de Reason ───────── */
export function swissCheese() {
  const slices = [
    { x: 40, label: 'Decisiones organizacionales', holes: [[60, 40]] },
    { x: 110, label: 'Supervisión', holes: [[120, 92], [56, 30]] },
    { x: 180, label: 'Precondiciones', holes: [[95, 62]] },
    { x: 250, label: 'Actos y barreras', holes: [[130, 105], [50, 34]] }
  ];
  return `<svg viewBox="0 0 360 200" width="100%" style="max-width:520px" class="svg-anim" role="img" aria-label="Modelo del queso suizo de Reason">
    <defs><marker id="arrH" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#DC2626"/></marker></defs>
    ${slices.map((s, i) => `
      <g opacity="0"><animate attributeName="opacity" from="0" to="1" dur=".45s" begin="${i * 0.16}s" fill="freeze"/>
        <rect x="${s.x}" y="26" width="34" height="140" rx="7" fill="#FBBF24" fill-opacity=".28" stroke="#F59E0B" stroke-width="1.6"/>
        ${s.holes.map(h => `<ellipse cx="${s.x + 17}" cy="${h[0]}" rx="11" ry="9" fill="var(--surface)" stroke="#F59E0B" stroke-opacity=".55"/>`).join('')}
        <text x="${s.x + 17}" y="180" text-anchor="middle" font-size="6.4" fill="currentColor" opacity=".75" font-weight="700">${esc(s.label)}</text>
      </g>`).join('')}
    <path d="M14 96 L300 96" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#arrH)" opacity="0">
      <animate attributeName="opacity" from="0" to="1" dur=".5s" begin="1s" fill="freeze"/>
    </path>
    <text x="315" y="92" font-size="8.5" font-weight="800" fill="#DC2626">Pérdida</text>
    <text x="14" y="18" font-size="8.5" font-weight="700" fill="currentColor" opacity=".7">Peligro / energía</text>
  </svg>`;
}

/* ───────── Pirámide de Bird ───────── */
export function pyramidBird() {
  const rows = [
    { n: '1', t: 'Lesión grave o incapacitante', c: '#DC2626', w: 24 },
    { n: '10', t: 'Lesiones menores', c: '#F97316', w: 46 },
    { n: '30', t: 'Daños a la propiedad', c: '#F59E0B', w: 68 },
    { n: '600', t: 'Incidentes sin lesión ni daño visible', c: '#22C55E', w: 92 }
  ];
  return `<div class="pyr" style="max-width:520px;margin:0 auto">
    ${rows.map((r, i) => `<div class="pyr__lvl reveal" style="background:${r.c};width:${r.w}%;transition-delay:${i * 90}ms">
      <span class="pyr__n">${r.n}</span><span style="font-size:.8125rem">${esc(r.t)}</span>
    </div>`).join('')}
  </div>`;
}

/* ───────── Flujo genérico de proceso ───────── */
export function flow(steps, color = '#7C3AED') {
  return `<div style="display:flex;flex-wrap:wrap;gap:.4rem;align-items:stretch">
    ${steps.map((s, i) => `
      <div class="reveal" style="flex:1 1 150px;min-width:140px;transition-delay:${i * 70}ms">
        <div style="background:var(--surface);border:1px solid var(--border);border-top:3px solid ${color};border-radius:var(--r-sm);padding:.65rem .75rem;height:100%">
          <div style="font-size:.62rem;font-weight:850;color:${color};letter-spacing:.08em">PASO ${i + 1}</div>
          <strong style="display:block;font-size:.84rem;line-height:1.3;margin:.15rem 0">${esc(s.t || s)}</strong>
          ${s.d ? `<span style="font-size:.75rem;color:var(--text-dim);line-height:1.4;display:block">${esc(s.d)}</span>` : ''}
        </div>
      </div>`).join('')}
  </div>`;
}

/* ───────── Matriz de riesgo 5×5 interactiva ───────── */
export function riskMatrix(config) {
  const { rows, cols, cell, title } = config;
  return `<div class="tablewrap"><table style="min-width:420px">
    <caption style="caption-side:top;text-align:left;padding:.6rem .8rem;font-weight:800;font-size:.8125rem">${esc(title)}</caption>
    <thead><tr><th style="background:transparent"></th>${cols.map(c => `<th style="text-align:center;font-size:.66rem">${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r, ri) => `<tr>
      <th style="font-size:.66rem;white-space:nowrap">${esc(r)}</th>
      ${cols.map((_, ci) => {
        const v = cell(ri, ci);
        return `<td style="text-align:center;background:${v.color};color:#fff;font-weight:800;font-size:.78rem;border:2px solid var(--surface)" title="${esc(v.title || '')}">${esc(v.text)}</td>`;
      }).join('')}
    </tr>`).join('')}</tbody>
  </table></div>`;
}

/* ───────── Barras apiladas de jerarquía de controles ───────── */
export function hierarchyChart(levels) {
  return `<div style="display:flex;flex-direction:column;gap:.4rem">
    ${levels.map((l, i) => `
      <div class="reveal" style="transition-delay:${i * 80}ms">
        <div style="display:flex;align-items:center;gap:.6rem;margin-bottom:.2rem">
          <span style="width:24px;height:24px;border-radius:50%;background:${l.color};color:#fff;display:grid;place-items:center;font-size:.72rem;font-weight:850;flex-shrink:0">${l.nivel}</span>
          <strong style="font-size:.875rem;flex:1">${esc(l.nombre)}</strong>
          <span style="font-size:.7rem;color:var(--text-dim);font-weight:700">Eficacia ${l.eficacia}% · Depende del humano ${l.dependenciaHumana}%</span>
        </div>
        <div style="display:flex;gap:3px;height:9px">
          <span style="flex:${l.eficacia};background:${l.color};border-radius:4px 0 0 4px"></span>
          <span style="flex:${100 - l.eficacia};background:var(--surface-3);border-radius:0 4px 4px 0"></span>
        </div>
      </div>`).join('')}
  </div>`;
}
