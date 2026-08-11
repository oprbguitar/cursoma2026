# SSOMA Lab — Plataforma de estudio nivel auditor

**Creado por Pierre R.**

Material de estudio interactivo construido sobre el **Programa de Especialización en Seguridad, Salud Ocupacional y Medioambiente (SSOMA)** de la Escuela de Posgrado de la Universidad Continental (152 horas lectivas, 8 módulos, triple certificación), ampliado hasta el nivel que exige un curso de **Auditor Líder CQI/IRCA de 40 horas**.

No es un resumen del curso. Es el curso reescrito desde el asiento del auditor: cada requisito con su intención, su evidencia objetiva, la pregunta con la que se verifica en campo, el hallazgo típico que genera y su correlación exacta con la ley peruana.

---

## Qué contiene

| Bloque | Contenido |
|---|---|
| **ISO 45001:2018** | 37 cláusulas y subcláusulas (4 a 10) con requisito, intención, evidencia objetiva, preguntas de auditoría, hallazgos frecuentes con severidad sugerida, correlación legal peruana y "la trampa" de cada una. Más los 13 términos de la cláusula 3 que deciden respuestas de examen. |
| **ISO 14001:2015** | Cláusulas clave analizadas *en contraste* con ISO 45001: doble materialidad, perspectiva de ciclo de vida, aspectos e impactos en las tres condiciones (normal/anormal/emergencia), control operacional extendido a compras y diseño. |
| **ISO 19011:2018** | Los 7 principios (incluido el nuevo enfoque basado en riesgos), las 6 fases del proceso, clasificación de hallazgos, anatomía de una no conformidad bien redactada, 7 técnicas de auditoría y competencia del auditor. Con la distinción frente a **ISO/IEC 17021-1**. |
| **Marco legal peruano SST** | 15 normas: Ley 29783 y sus modificatorias (Ley 30222, Ley 31246), D.S. 005-2012-TR y las suyas (D.S. 001-2021-TR, D.S. 006-2022-TR), R.M. 050-2013-TR, Ley 28806, D.S. 019-2006-TR con escala de multas actualizada a la UIT 2026, reglamentos sectoriales de construcción y minería, ergonomía, protocolos MINSA, SCTR y protección de datos. Incluye los **9 registros obligatorios** con plazos 20/10/5 y la clasificación legal de eventos. |
| **Marco legal ambiental** | 13 normas: Ley 28611, SEIA (Ley 27446 y su reglamento), SINEFA, SENACE, D. Leg. 1278, Ley de Recursos Hídricos, ECA de aire/agua/suelo/ruido. Más la institucionalidad completa y el procedimiento administrativo sancionador del OEFA en 8 etapas. |
| **IPERC** | Las tres modalidades (línea base, específico, continuo), el método de la R.M. 050-2013-TR Anexo 3 con ejemplo resuelto paso a paso, la matriz 5×5 del D.S. 024-2016-EM **con su escala invertida**, la jerarquía de controles con eficacia y dependencia humana por nivel, y un catálogo de 9 categorías de peligros. |
| **Investigación de accidentes** | Pirámides de Heinrich y Bird, modelo de causalidad de pérdidas, queso suizo de Reason, método TASC en 7 pasos e iceberg de costos. |
| **Evaluación** | 68 preguntas con explicación razonada y fuente verificable, en 4 formatos (única, múltiple, V/F, caso), 3 niveles de dificultad y 10 exámenes preconfigurados —incluido un simulacro de Auditor Líder solo con ítems de dificultad máxima. |
| **Glosario** | 83 términos ES/EN en 7 categorías, cada uno con su nota de auditor. |
| **Multi-perfil** | 8 perfiles profesionales (auditor líder, inspector SUNAFIL, jefe SSOMA, médico ocupacional, gerente general, representante de trabajadores, abogado laboralista, supervisor OEFA) y 8 interpretaciones cruzadas del mismo hecho, con síntesis del auditor. Más 4 escenarios de rol. |
| **Casos** | 2 casos de auditoría completos con evidencias de campo y no conformidades redactadas por un auditor. |
| **Planes** | Plan docente de 20 sesiones con competencias, actividades, evidencias y 2 rúbricas de evaluación. Plan del alumno de 12 semanas con método de estudio, hitos y señales de dominio. |
| **Certificación** | 7 organismos con cursos, horas, precios referenciales y enlaces; comparativa Lead Auditor CQI/IRCA vs. Trinorma; checklist de 9 puntos antes de matricularse; 18 fuentes oficiales enlazadas. |

---

## Funcionalidades

- **Buscador global** (`Ctrl/Cmd + K` o `/`) sobre un índice de ~250 entradas: cláusulas, artículos, normas, términos, preguntas e interpretaciones, con navegación por teclado y salto directo a la sección.
- **Motor de exámenes**: temporizador, mezcla aleatoria del banco, respuesta múltiple, explicación inmediata con fuente, desglose por módulo y revisión detallada ítem por ítem.
- **Tarjetas de repetición espaciada** con algoritmo **SM-2** (Wozniak & Gorzelanczyk, 1990): cada tarjeta reaparece justo antes del olvido previsto.
- **Videoteca YouTube**: coloca tu propia API key (se guarda solo en tu navegador), 16 búsquedas curadas por módulo. Sin clave también funciona, abriendo la búsqueda en YouTube.
- **Progreso persistente** en `localStorage`: radar de dominio por módulo, racha de estudio, historial de exámenes, checklists y notas. Exportable e importable en JSON.
- **Diagramas SVG animados** generados en código: ciclo PHVA mapeado a cláusulas, queso suizo, pirámide de Bird, matriz de riesgo 5×5, jerarquía de controles, radar, donut y sparklines.
- **Tema claro (por defecto) y oscuro**, responsive y mobile-first, accesible por teclado, `prefers-reduced-motion` respetado y hoja de impresión.

---

## Cómo ejecutarlo

No hay build, ni dependencias, ni backend. Es HTML + CSS + módulos ES nativos.

```bash
# Clonar
git clone https://github.com/oprbguitar/cursoma2026.git
cd cursoma2026

# Servir (los módulos ES requieren http://, no file://)
python3 -m http.server 8080
#   o: npx serve .
```

Abre `http://localhost:8080`.

### Publicar en GitHub Pages

El repositorio incluye `.github/workflows/pages.yml`. Activa Pages en **Settings → Pages → Source: GitHub Actions** y cada push a la rama publica el sitio automáticamente.

---

## Arquitectura

```
index.html                  Shell de la SPA
src/css/
  tokens.css                Design tokens: paleta, tipografía, sombras, temas
  base.css                  Reset, layout, navegación, responsive
  components.css            Tarjetas, acordeones, quiz, palette, tablas
  animations.css            Keyframes y utilidades de movimiento
src/js/
  app.js                    Router hash, tema, menú, command palette, índice de búsqueda
  core.js                   Utilidades, localStorage, progreso, motor SRS
  viz.js                    Gráficos y diagramas SVG sin dependencias
  views/
    panel.js                Inicio · programa · ruta profesional
    normas.js               ISO 45001 · 14001 · 19011 · legal SST · legal ambiental · IPERC · accidentes
    practica.js             Exámenes · tarjetas SRS · casos · multi-perfil
    recursos.js             Glosario · videoteca · certificación · plan docente · plan alumno
src/data/                   Capa de contenido — 11 módulos de datos, editables sin tocar la UI
```

**Añadir contenido** no requiere tocar la interfaz: cada archivo de `src/data/` es un módulo ES con estructuras documentadas. Agregar una pregunta al banco, una norma a la matriz legal o un término al glosario es añadir un objeto al array correspondiente.

---

## Referencias de implementación

La plataforma no carga librerías externas (funciona sin CDN y sin conexión una vez cargada), pero reimplementa patrones bien establecidos de proyectos abiertos:

- **SM-2 / SuperMemo** — algoritmo de repetición espaciada popularizado por [Anki](https://github.com/ankitects/anki) y [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs). Implementado en `core.js → reviewCard()`.
- **D3 / Chart.js** — el modelo de gráficos SVG declarativos (donut, radar, sparkline, barras) está reimplementado a mano en `viz.js` para evitar dependencias.
- **Mermaid** — la idea de diagramas de flujo generados desde datos inspira `viz.js → flow()` y los diagramas de proceso.
- **cmdk / kbar** — el patrón de command palette con búsqueda ponderada y navegación por teclado, reescrito en `app.js`.

---

## Advertencias importantes

> **Sobre las normas ISO.** Este material **parafrasea e interpreta** los requisitos con fines educativos. **No reproduce el texto de las normas**, protegido por derechos de autor. Para estudiar en serio necesitas el texto oficial: [ISO](https://www.iso.org/) o [INACAL](https://www.gob.pe/inacal).

> **Sobre la normativa peruana.** Contenido actualizado a **agosto de 2026**. La legislación cambia con frecuencia; cada ficha incluye el enlace a su fuente oficial. **Esto es material de estudio, no asesoría legal.**

> **Sobre precios y fechas de cursos.** Son **referenciales** a agosto de 2026 y cambian a menudo. Confirma siempre con el proveedor antes de decidir.

> **Sobre la certificación.** Aprobar un curso de Auditor Líder CQI/IRCA entrega el certificado que satisface el **requisito formativo** para postular al registro. **No convierte automáticamente a nadie en auditor certificado IRCA**: el registro exige además experiencia laboral y auditorías acreditadas. La sección *Certificación* de la plataforma desarrolla esta distinción.

> **Sobre tus datos.** Todo tu progreso —incluida la API key de YouTube— vive exclusivamente en el `localStorage` de tu navegador. No hay servidor, no hay analítica, no hay envío de datos a terceros. Las peticiones a la API de YouTube van directas de tu navegador a `googleapis.com`.

---

## Licencia y atribución

Material educativo de elaboración propia. El contenido curricular de referencia pertenece a la **Escuela de Posgrado de la Universidad Continental**; las normas ISO, a la **International Organization for Standardization**; y las normas legales citadas, al **Estado peruano**.

**Creado por Pierre R.** · 2026
