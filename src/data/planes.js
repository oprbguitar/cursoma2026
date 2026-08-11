/**
 * planes.js — Plan docente (sílabo operativo) y plan del alumno (ruta de estudio).
 */

export const PLAN_DOCENTE = {
  meta: {
    curso: 'Programa de Especialización en SSOMA — capa complementaria de estudio autónomo',
    horasPresenciales: 152,
    horasAutonomasSugeridas: 96,
    modeloPedagogico: 'Aprendizaje basado en evidencia + estudio de casos + simulación de auditoría',
    evaluacion: 'Formativa continua (60 %) + sumativa por módulo (40 %)',
    autor: 'Pierre R.'
  },
  competenciaGeneral:
    'Diseñar, implementar, evaluar y auditar un sistema de gestión SSOMA conforme a ISO 45001:2018, ISO 14001:2015 y el marco normativo peruano vigente, sustentando técnica y legalmente cada decisión ante la alta dirección, la autoridad fiscalizadora y los trabajadores.',
  competenciasEspecificas: [
    { cod: 'CE1', texto: 'Interpretar el marco normativo peruano de SST y ambiental, identificando la obligación concreta, la evidencia que la acredita y la consecuencia de su incumplimiento.', modulos: ['m2', 'm7'], nivel: 'Análisis' },
    { cod: 'CE2', texto: 'Interpretar los requisitos de ISO 45001:2018 e ISO 14001:2015 y traducirlos a evidencia objetiva verificable.', modulos: ['m3', 'm8'], nivel: 'Comprensión / Aplicación' },
    { cod: 'CE3', texto: 'Aplicar metodologías de IPERC y de evaluación de aspectos ambientales, determinando controles conforme a la jerarquía normativa.', modulos: ['m4'], nivel: 'Aplicación' },
    { cod: 'CE4', texto: 'Investigar incidentes hasta la causa raíz y determinar acciones correctivas eficaces y verificables.', modulos: ['m5'], nivel: 'Análisis / Evaluación' },
    { cod: 'CE5', texto: 'Integrar la vigilancia de la salud ocupacional con la evaluación de riesgos y el monitoreo de higiene.', modulos: ['m6'], nivel: 'Aplicación' },
    { cod: 'CE6', texto: 'Planificar y ejecutar una auditoría conforme a ISO 19011:2018, redactando hallazgos con la estructura requisito–evidencia–desviación.', modulos: ['m8'], nivel: 'Síntesis' },
    { cod: 'CE7', texto: 'Argumentar decisiones SSOMA ante distintos interlocutores (dirección, autoridad, trabajadores) desde la perspectiva propia de cada uno.', modulos: ['m1', 'm2', 'm3'], nivel: 'Evaluación' }
  ],
  sesiones: [
    { n: 1, modulo: 'm1', titulo: 'Del negocio al sistema: contexto, estrategia y PHVA', horas: 4, contenidos: ['Gerencia estratégica aplicada a SSOMA', 'Ciclo PHVA y su mapeo a las cláusulas 4–10', 'FODA/PESTEL del contexto SSOMA'], actividad: 'Construir el análisis de contexto de una organización real o simulada.', evidencia: 'Matriz de contexto con al menos 8 cuestiones internas y externas trazadas a riesgos.', evaluacion: 'Rúbrica de pertinencia y trazabilidad.' },
    { n: 2, modulo: 'm1', titulo: 'Partes interesadas, política y objetivos', horas: 4, contenidos: ['Matriz de partes interesadas', 'Los 6 compromisos de la política (§5.2)', 'Objetivos SMART e indicadores proactivos vs. reactivos'], actividad: 'Auditar una política real: marcar cuáles de los 6 compromisos están y cuáles faltan.', evidencia: 'Política redactada y tablero de 5 KPI con línea base y meta.', evaluacion: 'Lista de verificación de los 6 compromisos.' },
    { n: 3, modulo: 'm2', titulo: 'Ley 29783: principios, deber de prevención y responsabilidades', horas: 4, contenidos: ['Los 9 principios', 'Arts. 17, 19, 22, 26, 49, 53, 79', 'Responsabilidad administrativa, civil y penal'], actividad: 'Caso: accidente mortal — mapear las tres vías de responsabilidad.', evidencia: 'Informe de exposición legal de un caso.', evaluacion: 'Examen de 10 ítems.' },
    { n: 4, modulo: 'm2', titulo: 'D.S. 005-2012-TR: registros, CSST, RISST y programa anual', horas: 4, contenidos: ['Los 9 registros y sus plazos 20/10/5', 'CSST: constitución, funciones y actas', 'RISST y Programa Anual'], actividad: 'Auditoría documental simulada sobre un legajo con errores sembrados.', evidencia: 'Informe de hallazgos legales con tipificación.', evaluacion: 'Precisión en la tipificación (art. 25/26/27 del RLGIT).' },
    { n: 5, modulo: 'm2', titulo: 'Fiscalización SUNAFIL y régimen sancionador', horas: 4, contenidos: ['Ley 28806 y D.S. 019-2006-TR', 'Procedimiento inspectivo y plazos', 'Escala de multas y acumulación'], actividad: 'Simulación de inspección no anunciada con medida de requerimiento.', evidencia: 'Estrategia de subsanación documentada.', evaluacion: 'Role-play evaluado con rúbrica.' },
    { n: 6, modulo: 'm3', titulo: 'ISO 45001 — cláusulas 4 y 5', horas: 4, contenidos: ['Contexto, partes interesadas, alcance', 'Liderazgo, política, roles', 'Consulta y participación: las dos listas de §5.4'], actividad: 'Distinguir los 9 temas de consulta de los 7 de participación.', evidencia: 'Matriz de mecanismos de consulta y participación por tema.', evaluacion: 'Examen de 10 ítems, dificultad 2–3.' },
    { n: 7, modulo: 'm3', titulo: 'ISO 45001 — cláusulas 6 y 7', horas: 4, contenidos: ['Riesgos y oportunidades vs. riesgos SST', 'Requisitos legales (§6.1.3)', 'Competencia vs. capacitación', 'Toma de conciencia y derecho a retirarse'], actividad: 'Construir una matriz legal auditable con 15 requisitos y su evidencia.', evidencia: 'Matriz de requisitos legales operativa.', evaluacion: 'Rúbrica: obligación concreta, responsable, evidencia, estado.' },
    { n: 8, modulo: 'm3', titulo: 'ISO 45001 — cláusulas 8, 9 y 10', horas: 4, contenidos: ['Jerarquía de controles', 'Gestión del cambio', 'Contratistas y contratación externa', 'Auditoría interna vs. evaluación del cumplimiento', 'Incidentes y acción correctiva'], actividad: 'Clasificar 12 hallazgos como NC mayor, menor, observación u OM.', evidencia: 'Set de hallazgos clasificados y justificados.', evaluacion: 'Coincidencia con la clasificación experta.' },
    { n: 9, modulo: 'm4', titulo: 'IPERC: metodologías peruanas comparadas', horas: 4, contenidos: ['R.M. 050-2013-TR Anexo 3', 'D.S. 024-2016-EM Anexo 7', 'Línea base / específico / continuo'], actividad: 'Evaluar el mismo peligro con ambas escalas y explicar la diferencia de lectura.', evidencia: 'Matriz IPERC de 10 peligros con ambas metodologías.', evaluacion: 'Corrección del cálculo y de la interpretación del nivel.' },
    { n: 10, modulo: 'm4', titulo: 'Jerarquía de controles y aspectos ambientales', horas: 4, contenidos: ['Los 5 niveles y su eficacia relativa', 'Aspecto vs. impacto', 'Condiciones normal, anormal y de emergencia', 'Criterios de significancia'], actividad: 'Reescribir controles de nivel 5 subiéndolos de nivel con justificación técnica y económica.', evidencia: 'Propuesta de controles con caso de negocio.', evaluacion: 'Viabilidad y coherencia con la jerarquía.' },
    { n: 11, modulo: 'm5', titulo: 'Modelos de causalidad', horas: 4, contenidos: ['Heinrich, Bird, Conoco-Phillips, UK', 'Modelo de causalidad de pérdidas', 'Queso suizo de Reason', 'Error vs. violación'], actividad: 'Reanalizar una investigación real que concluyó "acto subestándar".', evidencia: 'Reinvestigación con causas básicas y falta de control.', evaluacion: 'Profundidad del análisis causal.' },
    { n: 12, modulo: 'm5', titulo: 'Método TASC, costos y clasificación legal', horas: 4, contenidos: ['Los 7 pasos del TASC', 'Iceberg de costos', 'Clasificación de eventos y plazos de notificación', 'Índices IF, IS, IA'], actividad: 'Calcular el costo total de un accidente y presentarlo a "gerencia".', evidencia: 'Caso de negocio de prevención.', evaluacion: 'Presentación de 5 minutos ante panel.' },
    { n: 13, modulo: 'm6', titulo: 'Vigilancia médica y exámenes ocupacionales', horas: 4, contenidos: ['R.M. 312-2011/MINSA y modificatorias', 'Protocolo derivado del IPERC', 'Aptitud y confidencialidad', 'SCTR'], actividad: 'Diseñar el protocolo de EMO de 3 puestos a partir de su IPERC.', evidencia: 'Protocolos por puesto justificados por agente de exposición.', evaluacion: 'Correspondencia exposición ↔ examen.' },
    { n: 14, modulo: 'm6', titulo: 'Enfermedades ocupacionales prevalentes', horas: 4, contenidos: ['Neumoconiosis', 'Hipoacusia inducida por ruido', 'Indicadores de vigilancia', 'Primeros auxilios y promoción de la salud'], actividad: 'Cruce nómina × SCTR × EMO en un caso con brechas sembradas.', evidencia: 'Informe de brechas y plan de cierre.', evaluacion: 'Detección completa de las brechas.' },
    { n: 15, modulo: 'm7', titulo: 'Marco ambiental peruano y SEIA', horas: 4, contenidos: ['Ley 28611 y principios', 'SEIA y sus 3 categorías', 'SENACE, OEFA, ANA, SERFOR, SERNANP', 'Participación ciudadana'], actividad: 'Categorizar 5 proyectos en el SEIA y justificar.', evidencia: 'Fichas de categorización.', evaluacion: 'Corrección de la categoría y de la autoridad competente.' },
    { n: 16, modulo: 'm7', titulo: 'ECA, LMP, residuos, agua y fiscalización', horas: 4, contenidos: ['ECA vs. LMP', 'D. Leg. 1278 y jerarquía de residuos', 'Ley 29338 y títulos habilitantes', 'PAS del OEFA'], actividad: 'Construir la matriz de compromisos de un IGA y su verificación.', evidencia: 'Matriz de 20 compromisos con evidencia asociada.', evaluacion: 'Trazabilidad compromiso → evidencia → responsable.' },
    { n: 17, modulo: 'm8', titulo: 'ISO 14001: contexto, aspectos y control operacional', horas: 4, contenidos: ['Doble materialidad de §4.1', 'Perspectiva de ciclo de vida', 'Control operacional extendido a compras y diseño', 'Emergencias ambientales'], actividad: 'Matriz de aspectos con las 3 condiciones y criterios reproducibles.', evidencia: 'Matriz de aspectos e impactos completa.', evaluacion: 'Reproducibilidad del criterio de significancia.' },
    { n: 18, modulo: 'm8', titulo: 'ISO 19011: principios y proceso de auditoría', horas: 4, contenidos: ['Los 7 principios', 'Las 6 fases del proceso', 'Técnicas: entrevista, observación, trazabilidad, muestreo, triangulación', 'Competencia del auditor'], actividad: 'Elaborar un plan de auditoría y una lista de verificación basada en riesgos.', evidencia: 'Plan + checklist de 30 ítems.', evaluacion: 'Enfoque de riesgos aplicado en la asignación de tiempos.' },
    { n: 19, modulo: 'm8', titulo: 'Redacción y clasificación de hallazgos', horas: 4, contenidos: ['Requisito + evidencia + desviación', 'Mayor, menor, observación, OM', 'Errores de redacción', 'Ética: la línea entre auditar y consultar'], actividad: 'Redactar 6 NC a partir de un caso con evidencias dadas.', evidencia: 'Set de NC redactadas.', evaluacion: 'Rúbrica de redacción de hallazgos.' },
    { n: 20, modulo: 'transversal', titulo: 'Simulacro integral de auditoría', horas: 4, contenidos: ['Reunión de apertura', 'Recolección de evidencia', 'Reunión de cierre con resistencia del auditado', 'Informe'], actividad: 'Auditoría simulada por equipos con roles rotativos.', evidencia: 'Informe de auditoría completo.', evaluacion: 'Evaluación cruzada + rúbrica integral.' }
  ],
  rubricas: [
    {
      nombre: 'Rúbrica — Redacción de hallazgos',
      criterios: [
        { criterio: 'Identificación del requisito', excelente: 'Cita cláusula/artículo exactos y también el documento interno aplicable.', bueno: 'Cita la cláusula correcta.', enProceso: 'Cita la cláusula general (p. ej. "cláusula 8").', insuficiente: 'No cita requisito o cita uno incorrecto.' },
        { criterio: 'Evidencia objetiva', excelente: 'Trazable y reproducible: qué, dónde, cuándo, documento, versión, cantidad de la muestra.', bueno: 'Verificable pero incompleta en algún dato.', enProceso: 'Genérica ("se observó desorden").', insuficiente: 'Ausente o basada en percepción.' },
        { criterio: 'Desviación', excelente: 'Explica con precisión por qué la evidencia incumple el requisito, sin juicios.', bueno: 'Explica el incumplimiento.', enProceso: 'Repite la evidencia sin explicar la desviación.', insuficiente: 'Emite juicio sobre personas o recomienda soluciones.' },
        { criterio: 'Clasificación', excelente: 'Mayor/menor correctamente justificada con criterio de sistematicidad o riesgo.', bueno: 'Clasificación correcta sin justificación explícita.', enProceso: 'Clasificación discutible.', insuficiente: 'Clasificación incorrecta.' }
      ]
    },
    {
      nombre: 'Rúbrica — Matriz IPERC',
      criterios: [
        { criterio: 'Identificación de peligros', excelente: 'Cubre las 9 categorías incluidos psicosociales y disergonómicos, en condiciones rutinarias y no rutinarias.', bueno: 'Cubre las categorías físicas, químicas y mecánicas.', enProceso: 'Solo peligros evidentes.', insuficiente: 'Peligros confundidos con riesgos.' },
        { criterio: 'Evaluación', excelente: 'Metodología declarada y aplicada consistentemente; cálculo correcto y reproducible.', bueno: 'Cálculo correcto.', enProceso: 'Inconsistencias en la aplicación de la escala.', insuficiente: 'Escalas mezcladas o valores sin sustento.' },
        { criterio: 'Controles', excelente: 'Evidencia el recorrido completo de la jerarquía con justificación cuando se descarta un nivel superior.', bueno: 'Controles coherentes con el nivel de riesgo.', enProceso: 'Predomina EPP con alguna medida administrativa.', insuficiente: 'Solo EPP y capacitación para riesgos altos.' },
        { criterio: 'Participación', excelente: 'Firmas de trabajadores del puesto y registro del equipo evaluador competente.', bueno: 'Firmas del equipo evaluador.', enProceso: 'Solo firma el área SSOMA.', insuficiente: 'Sin evidencia de participación.' }
      ]
    }
  ],
  bibliografia: [
    'ISO 45001:2018 — Sistemas de gestión de la SST. Requisitos con orientación para su uso.',
    'ISO 14001:2015 — Sistemas de gestión ambiental. Requisitos con orientación para su uso.',
    'ISO 19011:2018 — Directrices para la auditoría de los sistemas de gestión.',
    'ISO/IEC 17021-1 — Requisitos para los organismos que realizan auditoría y certificación de sistemas de gestión.',
    'Ley 29783 y su Reglamento D.S. 005-2012-TR, con modificatorias (Ley 30222, Ley 31246, D.S. 001-2021-TR, D.S. 006-2022-TR).',
    'R.M. 050-2013-TR — Formatos referenciales, guía básica del SGSST y metodologías de IPERC.',
    'D.S. 019-2006-TR — Reglamento de la Ley General de Inspección del Trabajo, modificado por D.S. 008-2020-TR.',
    'Ley 28611 — Ley General del Ambiente; Ley 27446 — SEIA; Ley 29325 — SINEFA; D. Leg. 1278 — Residuos sólidos.',
    'Bird, F. & Germain, G. — Practical Loss Control Leadership.',
    'Reason, J. — Human Error (1990) y Managing the Risks of Organizational Accidents (1997).',
    'Hollnagel, E. — Safety-I and Safety-II (2014).',
    'Dekker, S. — The Field Guide to Understanding Human Error.'
  ]
};

export const PLAN_ALUMNO = {
  filosofia:
    'No estudies para aprobar el módulo: estudia para poder sostener una reunión de cierre. Toda la ruta está diseñada hacia una sola pregunta: ¿puedes defender tu conclusión con evidencia frente a alguien que no quiere oírla?',
  metodo: [
    { nombre: 'Recuperación activa', desc: 'Cierra el material y reconstruye de memoria antes de releer. Releer se siente productivo y no lo es.', aplicacion: 'Usa el módulo de exámenes ANTES de estudiar el tema, no solo después.' },
    { nombre: 'Repetición espaciada', desc: 'Repasa en intervalos crecientes: 1 día, 3 días, 7 días, 16 días, 35 días.', aplicacion: 'El motor de tarjetas de esta plataforma implementa SM-2 y programa tus repasos automáticamente.' },
    { nombre: 'Intercalado', desc: 'Alterna temas en lugar de bloquear uno solo. Cuesta más y retiene más.', aplicacion: 'Mezcla preguntas de módulos distintos en cada sesión de práctica.' },
    { nombre: 'Elaboración', desc: 'Explica el concepto con tus palabras y conéctalo con un caso vivido.', aplicacion: 'Por cada cláusula, escribe un hallazgo que hayas visto o podrías ver en tu propia empresa.' },
    { nombre: 'Perspectiva múltiple', desc: 'Reconstruye cada tema desde 4 perfiles distintos.', aplicacion: 'El módulo de Perfiles está diseñado exactamente para eso.' },
    { nombre: 'Práctica deliberada', desc: 'Trabaja específicamente en lo que fallas, no en lo que dominas.', aplicacion: 'El panel muestra tus temas débiles: ataca esos primero cada semana.' }
  ],
  ruta12Semanas: [
    { semana: 1, foco: 'Diagnóstico y arquitectura', modulos: ['m1', 'm3'], tareas: ['Examen diagnóstico (15 ítems)', 'Mapear el PHVA contra las cláusulas 4–10', 'Leer el brochure y ubicar los 8 módulos en el mapa'], entregable: 'Mapa personal de cláusulas ISO ↔ módulos del programa', horas: 6 },
    { semana: 2, foco: 'Ley 29783: principios y deberes', modulos: ['m2'], tareas: ['Memorizar los 9 principios', 'Arts. 17, 19, 22, 26, 49, 53', 'Tarjetas de repetición espaciada del bloque legal'], entregable: 'Resumen de una página del deber de prevención', horas: 8 },
    { semana: 3, foco: 'D.S. 005-2012-TR: los 9 registros', modulos: ['m2'], tareas: ['Memorizar los 9 registros y los plazos 20/10/5', 'CSST: constitución, funciones y periodicidad', 'Examen del módulo 2'], entregable: 'Checklist de auditoría legal de 25 ítems', horas: 8 },
    { semana: 4, foco: 'ISO 45001 cláusulas 4 y 5', modulos: ['m3'], tareas: ['Los 6 compromisos de la política', 'Las dos listas de §5.4 (consulta / participación)', 'Auditar una política real'], entregable: 'Política SSOMA redactada con los 6 compromisos marcados', horas: 8 },
    { semana: 5, foco: 'ISO 45001 cláusulas 6 y 7', modulos: ['m3'], tareas: ['§6.1.3 matriz legal', 'Competencia vs. capacitación', 'Derecho a retirarse (§7.3.e)'], entregable: 'Matriz de requisitos legales de 15 filas con evidencia', horas: 8 },
    { semana: 6, foco: 'IPERC y jerarquía de controles', modulos: ['m4'], tareas: ['R.M. 050 Anexo 3: calcular 10 riesgos', 'D.S. 024 Anexo 7: la escala inversa', 'Subir de nivel 5 controles'], entregable: 'Matriz IPERC de 15 peligros con jerarquía evidenciada', horas: 10 },
    { semana: 7, foco: 'ISO 45001 cláusulas 8, 9 y 10', modulos: ['m3'], tareas: ['Gestión del cambio', 'Contratistas', '§9.1.2 vs. §9.2', 'Corrección vs. acción correctiva'], entregable: 'Set de 6 hallazgos redactados y clasificados', horas: 10 },
    { semana: 8, foco: 'Investigación de accidentes', modulos: ['m5'], tareas: ['Bird y Reason', 'Método TASC', 'Clasificación legal y plazos de notificación', 'Índices IF/IS/IA'], entregable: 'Reinvestigación de un caso real hasta la falta de control', horas: 8 },
    { semana: 9, foco: 'Salud ocupacional', modulos: ['m6'], tareas: ['Protocolo de EMO derivado del IPERC', 'Confidencialidad y aptitud', 'SCTR: cruce nómina × padrón × EMO'], entregable: 'Programa de vigilancia médica de 3 puestos', horas: 8 },
    { semana: 10, foco: 'Legislación ambiental', modulos: ['m7'], tareas: ['SEIA y categorías', 'ECA vs. LMP', 'D. Leg. 1278 y trazabilidad de residuos', 'PAS del OEFA'], entregable: 'Matriz de compromisos de un IGA con 20 filas', horas: 8 },
    { semana: 11, foco: 'ISO 14001 e integración', modulos: ['m8'], tareas: ['Doble materialidad', 'Perspectiva de ciclo de vida', 'Aspectos en 3 condiciones', 'Integración con ISO 45001'], entregable: 'Matriz de aspectos e impactos con criterio reproducible', horas: 8 },
    { semana: 12, foco: 'ISO 19011 y simulacro final', modulos: ['m8', 'transversal'], tareas: ['Los 7 principios', 'Las 6 fases', 'Técnicas y triangulación', 'Simulacro Auditor Líder (20 ítems de dificultad 3)'], entregable: 'Plan de auditoría + checklist + informe simulado', horas: 10 }
  ],
  hitosEvaluacion: [
    { hito: 'Semana 1', prueba: 'Examen diagnóstico', meta: 'Establecer línea base (sin nota mínima)' },
    { hito: 'Semana 3', prueba: 'Examen módulo 2 (legal peruano)', meta: '≥ 70 %' },
    { hito: 'Semana 5', prueba: 'Examen módulo 3 (ISO 45001)', meta: '≥ 70 %' },
    { hito: 'Semana 7', prueba: 'Set de hallazgos evaluado con rúbrica', meta: '≥ 3 de 4 criterios en nivel Bueno o superior' },
    { hito: 'Semana 10', prueba: 'Examen módulo 7 (ambiental)', meta: '≥ 70 %' },
    { hito: 'Semana 12', prueba: 'Simulacro Auditor Líder + examen integral', meta: '≥ 70 % en ambos' }
  ],
  senalesDeDominio: [
    'Puedes citar la cláusula y el artículo peruano aplicables a un hallazgo sin consultar.',
    'Distingues sin dudar: peligro/riesgo, corrección/acción correctiva, consulta/participación, ECA/LMP, §9.1.2/§9.2, mantener/conservar.',
    'Redactas una NC con requisito, evidencia y desviación en menos de 3 minutos.',
    'Puedes sostener el mismo hallazgo desde la silla del auditor, del jefe SSOMA, del gerente y del trabajador.',
    'Sabes cuándo un hallazgo es mayor y puedes justificar por qué frente a la resistencia del auditado.',
    'Detectas normas derogadas en una matriz legal en menos de un minuto.'
  ],
  erroresComunes: [
    { error: 'Memorizar la norma sin practicar auditoría', consecuencia: 'Sabes qué dice §8.1.2 pero no puedes encontrar su incumplimiento en una matriz real.', antidoto: 'Por cada cláusula estudiada, redacta un hallazgo. Sin excepción.' },
    { error: 'Estudiar solo ISO y descuidar la ley peruana', consecuencia: 'Un sistema certificado puede ser multado por SUNAFIL el mismo día. Son marcos distintos.', antidoto: 'Estudia siempre en paralelo: cláusula ISO ↔ artículo peruano.' },
    { error: 'Confundir las escalas de IPERC', consecuencia: 'Interpretar "riesgo 5" como bajo cuando en minería es Alto.', antidoto: 'Antes de leer un número, verifica qué metodología declara la matriz.' },
    { error: 'Releer en lugar de recuperar', consecuencia: 'Sensación de dominio sin retención real.', antidoto: 'Cierra el material y reconstruye. Usa los exámenes como herramienta de estudio, no de medición.' },
    { error: 'Tratar la certificación como el objetivo final', consecuencia: 'Curso aprobado sin experiencia acreditada: el registro CQI/IRCA no llega.', antidoto: 'Desde hoy, registra cada auditoría en la que participes: fecha, días, alcance, rol.' }
  ]
};

/** Configuración del algoritmo de repetición espaciada (SM-2 simplificado). */
export const SRS_CONFIG = {
  algoritmo: 'SM-2 (SuperMemo 2, Wozniak & Gorzelanczyk 1990) — implementación simplificada',
  calidades: [
    { valor: 0, etiqueta: 'De nuevo', desc: 'No lo recordé.', color: '#DC2626' },
    { valor: 3, etiqueta: 'Difícil', desc: 'Lo recordé con mucho esfuerzo.', color: '#EA580C' },
    { valor: 4, etiqueta: 'Bien', desc: 'Lo recordé tras una pausa.', color: '#2563EB' },
    { valor: 5, etiqueta: 'Fácil', desc: 'Respuesta inmediata.', color: '#059669' }
  ],
  intervalosIniciales: [1, 6],
  factorInicial: 2.5,
  factorMinimo: 1.3
};
