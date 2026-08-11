/**
 * legal-sst.js — Marco normativo peruano de Seguridad y Salud en el Trabajo.
 *
 * Cada norma se documenta con la lente del auditor: qué obliga, qué evidencia
 * objetiva prueba el cumplimiento, cómo se cae en el hallazgo y qué cuesta.
 *
 * ADVERTENCIA DE VIGENCIA: la normativa peruana se modifica con frecuencia.
 * Este material está actualizado a agosto de 2026 y es material de estudio,
 * no asesoría legal. Verificar siempre el texto vigente en el enlace oficial.
 */

export const JERARQUIA_NORMATIVA = [
  { nivel: 1, rango: 'Constitución Política del Perú', ejemplo: 'Art. 2.22 (ambiente equilibrado), art. 7 (salud), art. 23 (protección al trabajador)', color: '#4C1D95' },
  { nivel: 2, rango: 'Tratados y convenios internacionales', ejemplo: 'Convenio OIT 187 (marco promocional de SST), Convenio OIT 176 (minas), C155', color: '#5B21B6' },
  { nivel: 3, rango: 'Leyes y decretos legislativos', ejemplo: 'Ley 29783, Ley 28806, Ley 28611, D. Leg. 1278', color: '#6D28D9' },
  { nivel: 4, rango: 'Decretos supremos (reglamentos)', ejemplo: 'D.S. 005-2012-TR, D.S. 011-2019-TR, D.S. 024-2016-EM', color: '#7C3AED' },
  { nivel: 5, rango: 'Resoluciones ministeriales / directorales', ejemplo: 'R.M. 050-2013-TR, R.M. 375-2008-TR, R.M. 312-2011-MINSA', color: '#8B5CF6' },
  { nivel: 6, rango: 'Normas técnicas y protocolos sectoriales', ejemplo: 'NTP INACAL, protocolos SUNAFIL, guías OEFA', color: '#A78BFA' },
  { nivel: 7, rango: 'Normativa interna de la organización', ejemplo: 'RISST, política SSOMA, procedimientos, estándares, PETS', color: '#C4B5FD' }
];

export const NORMAS_SST = [
  {
    id: 'ley-29783',
    tipo: 'Ley',
    numero: 'Ley N.° 29783',
    nombre: 'Ley de Seguridad y Salud en el Trabajo',
    publicacion: '20 de agosto de 2011',
    emisor: 'Congreso de la República',
    ambito: 'Todos los sectores económicos y de servicios. Empleadores y trabajadores del régimen privado, del sector público, FF. AA., PNP y trabajadores por cuenta propia.',
    estado: 'Vigente, con modificatorias',
    modificatorias: [
      { norma: 'Ley N.° 30222 (08/07/2014)', efecto: 'Flexibiliza la implementación: permite que la auditoría del SGSST sea realizada por auditores registrados, modifica el art. 49 (exámenes médicos cada 2 años en actividades de riesgo, a cargo del empleador) y atenúa temporalmente el régimen sancionador; modifica el art. 168-A del Código Penal exigiendo el "peligro inminente" y la notificación previa de la autoridad.' },
      { norma: 'Ley N.° 31246 (25/06/2021)', efecto: 'Modifica los arts. 49 y 60: protección ante riesgo epidemiológico y sanitario, cobertura al trabajo remoto y presencial en sectores público y privado, y EPP conforme a normas técnicas peruanas con costo íntegro a cargo del empleador, sin retención salarial alguna.' }
    ],
    enlace: 'https://busquedas.elperuano.pe/dispositivo/NL/1923867-3',
    enlaceConsolidado: 'https://lpderecho.pe/ley-seguridad-salud-trabajo-ley-29783-actualizado/',
    resumen:
      'Norma matriz del SGSST en el Perú. Establece el deber de prevención del empleador, los principios rectores, la participación de los trabajadores, el sistema nacional de SST y el régimen de responsabilidades (administrativa, civil y penal).',
    articulosClave: [
      { art: 'I–IX (Título Preliminar)', titulo: 'Los 9 principios', contenido: 'Prevención · Responsabilidad · Cooperación · Información y capacitación · Gestión integral · Atención integral de la salud · Consulta y participación · Primacía de la realidad · Protección.', auditor: 'Los principios no son decorativos: SUNAFIL y los jueces los usan como criterio interpretativo. "Primacía de la realidad" implica que lo que se hace en campo vence a lo que dice el procedimiento.' },
      { art: 'Art. 17', titulo: 'Sistema de gestión', contenido: 'El empleador debe adoptar un enfoque de sistema de gestión en SST conforme a los instrumentos y directrices internacionales y la legislación vigente.', auditor: 'Es la puerta legal por la que entra ISO 45001: la ley no obliga a certificar, pero sí a gestionar sistémicamente.' },
      { art: 'Art. 19', titulo: 'Participación de los trabajadores', contenido: 'Participación en la identificación de peligros, en la investigación de accidentes y en los cambios que afecten la SST.', auditor: 'Correlaciona con ISO 45001 §5.4. Sin firmas de trabajadores del puesto en el IPERC, hay hallazgo tanto legal como ISO.' },
      { art: 'Art. 22', titulo: 'Política del SGSST', contenido: 'Debe ser específica, apropiada, concisa, redactada con claridad, fechada y firmada por la máxima autoridad, y difundida y accesible.', auditor: 'Verificar los 6 atributos uno por uno. La ausencia de fecha o de firma del máximo nivel es hallazgo directo.' },
      { art: 'Art. 26', titulo: 'Liderazgo del SGSST', contenido: 'El SGSST es responsabilidad del empleador, quien asume el liderazgo y compromiso. El empleador delega funciones, pero NO la responsabilidad.', auditor: 'Frase decisiva ante la alta dirección: el jefe SSOMA no absorbe la responsabilidad legal del titular.' },
      { art: 'Art. 28', titulo: 'Registros del SGSST', contenido: 'Obligación de mantener registros y documentación actualizada, a disposición de trabajadores y autoridad.', auditor: 'Ver los 9 registros obligatorios del art. 33 del Reglamento.' },
      { art: 'Art. 29–38', titulo: 'Comité de SST', contenido: 'Con 20 o más trabajadores: Comité paritario de SST y RISST. Con menos: supervisor de SST elegido por los trabajadores.', auditor: 'Comprobar paridad, proceso electoral, acreditación y periodicidad de sesiones (mensual ordinaria).' },
      { art: 'Art. 49', titulo: 'Obligaciones del empleador', contenido: 'Garantizar la SST, desarrollar acciones permanentes, practicar exámenes médicos ocupacionales (cada 2 años en actividades de riesgo, gratuitos y a cargo del empleador), y garantizar EPP conforme a normas técnicas peruanas sin costo para el trabajador.', auditor: 'Modificado por Ley 30222 y Ley 31246. El examen de retiro procede a solicitud del trabajador o del empleador.' },
      { art: 'Art. 53', titulo: 'Indemnización por daños', contenido: 'El incumplimiento del deber de prevención genera la obligación de pagar indemnizaciones a las víctimas o sus derechohabientes.', auditor: 'Base de las demandas civiles por daño. La carga probatoria del cumplimiento recae en el empleador.' },
      { art: 'Art. 79', titulo: 'Obligaciones del trabajador', contenido: 'Cumplir normas, usar EPP, no operar equipos sin autorización, reportar incidentes, someterse a exámenes médicos.', auditor: 'Sostiene la disciplina progresiva: sin obligación documentada y difundida, la sanción al trabajador es impugnable.' },
      { art: 'Art. 82–92', titulo: 'Investigación de accidentes y notificación', contenido: 'Notificación de accidentes mortales e incidentes peligrosos al MTPE dentro de las 24 horas; accidentes de trabajo no mortales y enfermedades ocupacionales, hasta el último día hábil del mes siguiente.', auditor: 'Plazo distinto según gravedad. Es el error de fechas más frecuente en registros peruanos.' }
    ],
    sancion:
      'Régimen sancionador vía SUNAFIL (Ley 28806 y su Reglamento D.S. 019-2006-TR, modificado por D.S. 008-2020-TR). Adicionalmente responsabilidad penal: art. 168-A del Código Penal (pena privativa de libertad no menor de 1 ni mayor de 4 años; si se produce muerte o lesión grave y el resultado era previsible, no menor de 4 ni mayor de 8 años).',
    iso: ['45001:5.1', '45001:5.2', '45001:5.4', '45001:6.1.3', '45001:7.2', '45001:9.1.2', '45001:10.2'],
    evidencia: [
      'Política SST fechada, firmada por la máxima autoridad y con evidencia de difusión',
      'Actas de constitución y sesiones del CSST',
      'RISST entregado con cargo firmado (≥20 trabajadores)',
      'Los 9 registros obligatorios completos y actualizados',
      'Programa anual y plan anual de SST aprobados',
      'Constancias de las 4 capacitaciones anuales mínimas por trabajador'
    ],
    trampas: [
      'Creer que basta con tener el documento: la ley exige difusión y comprensión verificable.',
      'Confundir "plan anual" con "programa anual": el plan define el qué y el porqué; el programa, el cuándo, quién y con qué recurso.',
      'Asumir que los contratistas están fuera del alcance. El art. 68 obliga al empleador principal a verificar la SST de contratistas, subcontratistas y trabajadores en régimen de intermediación.'
    ],
    peso: 10
  },
  {
    id: 'ds-005-2012-tr',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 005-2012-TR',
    nombre: 'Reglamento de la Ley N.° 29783',
    publicacion: '25 de abril de 2012',
    emisor: 'Ministerio de Trabajo y Promoción del Empleo',
    ambito: 'Reglamenta la Ley 29783 para todos los empleadores del país.',
    estado: 'Vigente, con modificatorias',
    modificatorias: [
      { norma: 'D.S. 006-2014-TR', efecto: 'Adecuación a la Ley 30222.' },
      { norma: 'D.S. 016-2016-TR', efecto: 'Modifica disposiciones sobre exámenes médicos ocupacionales.' },
      { norma: 'D.S. 020-2019-TR', efecto: 'Ajustes en materia de registros y documentación.' },
      { norma: 'D.S. 001-2021-TR (23/01/2021)', efecto: 'Modifica los arts. 42, 49, 56, 102 y 103, e incorpora los arts. 27-A y 44-A: refuerza capacitación, participación del CSST y protección frente a riesgos sanitarios.' },
      { norma: 'D.S. 006-2022-TR (28/04/2022)', efecto: 'Modifica el art. 112 (procedimiento vinculado a la fiscalización y el reintegro/traslado de trabajadores).' }
    ],
    enlace: 'https://www.gob.pe/institucion/presidencia/normas-legales/462577-005-2012-tr',
    enlaceConsolidado: 'https://lpderecho.pe/reglamento-ley-seguridad-salud-trabajo-ley-decreto-supremo-005-2012-tr-actualizado/',
    resumen:
      'Operativiza la Ley: define registros obligatorios, plazos de conservación, composición y funcionamiento del CSST, contenido del RISST, exámenes médicos, y el detalle de la investigación de accidentes.',
    articulosClave: [
      { art: 'Art. 32', titulo: 'Documentación obligatoria del SGSST', contenido: 'Política y objetivos; RISST; IPERC y mapa de riesgos; planificación de la actividad preventiva; Programa Anual de SST.', auditor: 'Los 5 documentos mínimos. Ausencia de cualquiera es infracción grave verificable en 10 minutos de auditoría documental.' },
      { art: 'Art. 33', titulo: 'Los 9 registros obligatorios', contenido: '1) accidentes de trabajo, enfermedades ocupacionales, incidentes peligrosos y otros incidentes con las medidas correctivas; 2) exámenes médicos ocupacionales; 3) monitoreo de agentes físicos, químicos, biológicos, psicosociales y factores de riesgo disergonómico; 4) inspecciones internas de SST; 5) estadísticas de SST; 6) equipos de seguridad o emergencia; 7) inducción, capacitación, entrenamiento y simulacros de emergencia; 8) auditorías; 9) (para el sector correspondiente) registros específicos.', auditor: 'Memorízalos: es la lista de verificación con la que abre casi toda inspección SUNAFIL. Pueden llevarse en medios físicos o digitales.' },
      { art: 'Art. 35', titulo: 'Conservación de registros', contenido: 'Registro de enfermedades ocupacionales: 20 años. Registros de accidentes de trabajo e incidentes peligrosos: 10 años posteriores al suceso. Demás registros: 5 años posteriores al suceso.', auditor: '20 / 10 / 5 años. Pregunta de examen casi garantizada, y hallazgo real cuando la empresa depura archivos por política de TI.' },
      { art: 'Art. 42', titulo: 'Funciones del CSST', contenido: 'Conocer documentos e informes de SST, aprobar el Programa Anual, participar en la elaboración del RISST, promover el cumplimiento, investigar causas de accidentes, hacer inspecciones periódicas y reunirse mensualmente en forma ordinaria.', auditor: 'Modificado por el D.S. 001-2021-TR. Verificar que las actas evidencien decisiones, no solo asistencia.' },
      { art: 'Art. 43', titulo: 'Reuniones del CSST', contenido: 'Ordinarias: una vez al mes. Extraordinarias: a convocatoria del presidente, a solicitud de al menos dos miembros, o en caso de accidente mortal.', auditor: 'Accidente mortal ⇒ reunión extraordinaria. Es un cruce documental inmediato entre el registro de accidentes y el libro de actas.' },
      { art: 'Art. 74–77', titulo: 'Capacitación', contenido: 'No menos de 4 capacitaciones al año en materia de SST, dentro de la jornada de trabajo y sin costo para el trabajador.', auditor: '4 capacitaciones/año/trabajador. Verificar registro de asistencia, contenido, duración, evaluación y competencia del capacitador.' },
      { art: 'Art. 101–103', titulo: 'Exámenes médicos ocupacionales', contenido: 'De ingreso, periódicos y de retiro. A cargo y costo del empleador. Los resultados se comunican al trabajador; al empleador solo la condición de aptitud.', auditor: 'Modificados por el D.S. 001-2021-TR. La confidencialidad del diagnóstico es un requisito legal, no una cortesía: exigir el diagnóstico completo es una infracción.' },
      { art: 'Art. 88–89', titulo: 'Mapa de riesgos', contenido: 'Elaborado con participación del CSST y exhibido en lugar visible.', auditor: 'Debe ser legible, actualizado y coherente con el IPERC vigente. Un mapa de riesgos que no coincide con la matriz IPERC es hallazgo de consistencia.' }
    ],
    sancion: 'Las infracciones se tipifican en el D.S. 019-2006-TR (RLGIT). En SST, la mayoría son graves o muy graves.',
    iso: ['45001:7.2', '45001:7.5', '45001:9.1', '45001:5.4', '45001:6.1.2'],
    evidencia: [
      'Los 9 registros con el formato mínimo de la R.M. 050-2013-TR o formato propio equivalente o superior',
      'Libro de actas del CSST con reuniones mensuales',
      'Constancias de 4 capacitaciones anuales por trabajador',
      'Mapa de riesgos publicado y coherente con el IPERC',
      'Certificados de aptitud médica ocupacional vigentes'
    ],
    trampas: [
      'Usar los formatos de la R.M. 050-2013-TR creyendo que son obligatorios: son referenciales, pero el CONTENIDO mínimo sí es exigible.',
      'Conservar todos los registros 5 años: enfermedades ocupacionales son 20 años y accidentes 10.',
      'Actas del CSST firmadas en bloque a fin de año: la fecha cierta se contrasta con correos, convocatorias y temas tratados.'
    ],
    peso: 10
  },
  {
    id: 'ley-30222',
    tipo: 'Ley',
    numero: 'Ley N.° 30222',
    nombre: 'Ley que modifica la Ley 29783',
    publicacion: '11 de julio de 2014',
    emisor: 'Congreso de la República',
    ambito: 'Modifica arts. 13, 26, 28, 32, 49, 76 y la Cuarta Disposición Complementaria Modificatoria de la Ley 29783.',
    estado: 'Vigente (integrada al texto de la Ley 29783)',
    enlace: 'https://natlex.ilo.org/dyn/natlex2/natlex2/files/download/98217/PER98217.pdf',
    resumen:
      'Ley de "facilitación": reduce cargas formales, admite que la documentación del SGSST se lleve en medios físicos o digitales, ajusta la periodicidad de los exámenes médicos y modifica el tipo penal del art. 168-A.',
    articulosClave: [
      { art: 'Modificación art. 49', titulo: 'Exámenes médicos', contenido: 'En actividades de riesgo, exámenes cada dos años a cargo del empleador. El examen de retiro es facultativo y procede a solicitud del empleador o del trabajador.', auditor: 'Antes eran anuales. Cuidado: normativa sectorial (minería, construcción) puede exigir mayor frecuencia y prevalece por especialidad.' },
      { art: 'Modificación art. 168-A CP', titulo: 'Atentado contra las condiciones de seguridad', contenido: 'Exige que el empleador, estando legalmente obligado y habiendo sido notificado previamente por la autoridad competente, no adopte medidas y ponga en peligro inminente la vida, salud o integridad física.', auditor: 'La notificación previa se volvió elemento del tipo: sin requerimiento previo de la autoridad, la vía penal se dificulta, pero subsiste la civil y la administrativa.' }
    ],
    iso: ['45001:7.5', '45001:9.1'],
    evidencia: ['Programa de vigilancia médica alineado a la periodicidad legal aplicable al sector'],
    trampas: ['Aplicar los 2 años en un sector cuya norma especial exige anualidad (p. ej., minería bajo D.S. 024-2016-EM).'],
    peso: 6
  },
  {
    id: 'ley-31246',
    tipo: 'Ley',
    numero: 'Ley N.° 31246',
    nombre: 'Ley que modifica la Ley 29783 para garantizar la SST ante riesgo epidemiológico y sanitario',
    publicacion: '25 de junio de 2021',
    emisor: 'Congreso de la República',
    ambito: 'Modifica los arts. 49 y 60 de la Ley 29783.',
    estado: 'Vigente — última modificación de la Ley 29783',
    enlace: 'https://busquedas.elperuano.pe/dispositivo/NL/1966676-1',
    resumen:
      'Extiende la protección al trabajo remoto y presencial, en los sectores público y privado, sin distinción de régimen laboral o modalidad, y refuerza el estándar de los EPP.',
    articulosClave: [
      { art: 'Modificación art. 49', titulo: 'Riesgo epidemiológico', contenido: 'El empleador debe garantizar la SST de los trabajadores ante riesgos epidemiológicos y sanitarios, indistintamente del régimen laboral y de la modalidad presencial o remota.', auditor: 'El trabajo remoto entra al alcance del SGSST: IPERC de puesto en casa, ergonomía y riesgo psicosocial dejan de ser opcionales.' },
      { art: 'Modificación art. 60', titulo: 'EPP', contenido: 'Los EPP deben cumplir las normas técnicas peruanas y su costo es asumido íntegramente por el empleador, sin generar costo ni retención salarial de ningún tipo.', auditor: 'Solicitar fichas técnicas y certificados de conformidad con NTP/normas equivalentes; el descuento por EPP en boleta es infracción directa.' }
    ],
    iso: ['45001:6.1.2', '45001:8.1.2', '45001:7.3'],
    evidencia: ['Fichas técnicas y certificados de EPP', 'IPERC de trabajo remoto', 'Boletas sin descuentos por EPP'],
    trampas: ['Excluir del SGSST a los trabajadores remotos o a los CAS del sector público.'],
    peso: 7
  },
  {
    id: 'rm-050-2013-tr',
    tipo: 'Resolución Ministerial',
    numero: 'R.M. N.° 050-2013-TR',
    nombre: 'Formatos referenciales de los registros obligatorios del SGSST',
    publicacion: '14 de marzo de 2013',
    emisor: 'MTPE',
    ambito: 'Aprueba 3 anexos: (1) formatos referenciales de los registros obligatorios, (2) guía básica sobre SGSST y (3) modelos de IPERC y metodologías.',
    estado: 'Vigente',
    enlace: 'https://www.gob.pe/institucion/mtpe/normas-legales/',
    resumen:
      'Es la caja de herramientas operativa. El Anexo 3 contiene la metodología IPERC de 5 niveles más usada en el Perú y la Guía Básica del Anexo 2 orienta la implementación paso a paso.',
    articulosClave: [
      { art: 'Anexo 1', titulo: 'Formatos referenciales', contenido: 'Modelos de los registros de accidentes, exámenes médicos, monitoreo, inspecciones, estadísticas, equipos de emergencia, capacitación y auditorías.', auditor: 'Referenciales, no obligatorios en su forma. Pero si tu formato omite un campo del modelo, debes poder justificar por qué ese dato no aplica.' },
      { art: 'Anexo 2', titulo: 'Guía básica sobre SGSST', contenido: 'Lista de verificación de lineamientos del SGSST, con criterios de cumplimiento por bloque.', auditor: 'Excelente base para construir el checklist de auditoría interna legal. Muchos auditores SUNAFIL trabajan sobre esta estructura.' },
      { art: 'Anexo 3', titulo: 'IPERC — método de 5 niveles', contenido: 'Índice de probabilidad = personas expuestas + procedimientos existentes + capacitación + exposición al riesgo (cada uno de 1 a 3). Probabilidad total 4–12. Severidad 1–3. Riesgo = Probabilidad × Severidad, con niveles Trivial (4), Tolerable (5–8), Moderado (9–16), Importante (17–24) e Intolerable (25–36).', auditor: 'Domina esta tabla: es la más citada en exámenes y en matrices peruanas reales. El nivel Importante exige no iniciar el trabajo hasta reducir el riesgo; el Intolerable, no iniciar ni continuar.' }
    ],
    iso: ['45001:6.1.2', '45001:7.5'],
    evidencia: ['Matriz IPERC con la metodología declarada y aplicada consistentemente', 'Checklist de autoevaluación del Anexo 2'],
    trampas: ['Declarar la metodología del Anexo 3 y luego aplicar una escala distinta sin justificarlo: es inconsistencia auditada como NC.'],
    peso: 8
  },
  {
    id: 'ley-28806',
    tipo: 'Ley',
    numero: 'Ley N.° 28806',
    nombre: 'Ley General de Inspección del Trabajo',
    publicacion: '22 de julio de 2006',
    emisor: 'Congreso de la República',
    ambito: 'Regula el Sistema de Inspección del Trabajo, hoy ejercido por SUNAFIL (creada por Ley 29981) y los gobiernos regionales.',
    estado: 'Vigente',
    enlace: 'https://www.sunafil.gob.pe/normatividad.html',
    resumen:
      'Define facultades del inspector, el procedimiento inspectivo (actuaciones inspectivas → medidas de requerimiento → acta de infracción) y el procedimiento administrativo sancionador.',
    articulosClave: [
      { art: 'Art. 5', titulo: 'Facultades inspectivas', contenido: 'Entrar libremente en cualquier momento y sin previo aviso a los centros de trabajo, requerir información, practicar diligencias y tomar declaraciones.', auditor: 'La inspección no se anuncia. La preparación no puede ser reactiva: el sistema se audita solo si está vivo todos los días.' },
      { art: 'Art. 14', titulo: 'Medida de requerimiento', contenido: 'El inspector requiere la subsanación de la infracción en un plazo determinado.', auditor: 'La subsanación oportuna puede evitar el acta de infracción. Documentar la subsanación con evidencia fechada es la diferencia entre 0 y 50 UIT.' },
      { art: 'Art. 45–49', titulo: 'Procedimiento sancionador', contenido: 'Acta de infracción → descargos (5 días hábiles) → resolución de primera instancia → apelación (15 días hábiles) → resolución de segunda instancia. Agotada la vía, procede acción contencioso-administrativa.', auditor: 'Plazos perentorios. Perder el plazo de descargos convierte una defensa técnica sólida en una multa firme.' }
    ],
    sancion: 'Ver el D.S. 019-2006-TR para tipificación y escala.',
    iso: ['45001:6.1.3', '45001:9.1.2'],
    evidencia: ['Expedientes de inspecciones previas', 'Evidencia de subsanación de requerimientos anteriores'],
    trampas: ['Impedir u obstaculizar la labor inspectiva: es infracción muy grave autónoma, además de la infracción sustantiva.'],
    peso: 7
  },
  {
    id: 'ds-019-2006-tr',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 019-2006-TR',
    nombre: 'Reglamento de la Ley General de Inspección del Trabajo (RLGIT)',
    publicacion: '29 de octubre de 2006',
    emisor: 'MTPE',
    ambito: 'Tipifica las infracciones laborales y de SST y fija la escala de multas.',
    estado: 'Vigente, modificado — principalmente por el D.S. 008-2020-TR',
    modificatorias: [
      { norma: 'D.S. 008-2020-TR', efecto: 'Restablece y actualiza la escala de multas por tipo de empresa (microempresa, pequeña empresa, no MYPE) y número de trabajadores afectados.' }
    ],
    enlace: 'https://www.sunafil.gob.pe/normatividad.html',
    resumen:
      'Arts. 25, 26 y 27: infracciones leves, graves y muy graves en materia de SST. Art. 48: escala de multas en UIT.',
    articulosClave: [
      { art: 'Art. 25', titulo: 'Infracciones MUY GRAVES en SST', contenido: 'No adoptar medidas de prevención ante riesgo grave e inminente; incumplir la obligación de realizar exámenes médicos; no notificar accidentes mortales o incidentes peligrosos; exponer a menores o gestantes a trabajos prohibidos; designar trabajadores a puestos incompatibles con su estado de salud.', auditor: 'Casi todo lo que involucra riesgo a la vida cae aquí. Una sola muy grave con muchos trabajadores afectados dispara la multa al tope.' },
      { art: 'Art. 27', titulo: 'Infracciones GRAVES en SST', contenido: 'No llevar los registros obligatorios; no constituir el CSST; no elaborar el IPERC ni el mapa de riesgos; no capacitar; no entregar EPP.', auditor: 'La franja donde vive el 80 % de los hallazgos reales de una PYME peruana.' },
      { art: 'Art. 48', titulo: 'Escala de multas', contenido: 'Multa en UIT según gravedad × número de trabajadores afectados × régimen empresarial. Con UIT 2026 = S/ 5,500 (D.S. 301-2025-EF), el tope aplicable a empresas no MYPE llega a 52.53 UIT ≈ S/ 288,915 por infracción.', auditor: 'Las multas son acumulativas: tres infracciones en una misma visita se suman. Ese es el argumento económico que convence a una gerencia general.' }
    ],
    iso: ['45001:6.1.3'],
    evidencia: ['Matriz de identificación y evaluación del cumplimiento legal con la tipificación asociada a cada requisito'],
    trampas: ['Presupuestar el cumplimiento contra una sola multa. El cálculo correcto es multa × número de infracciones × trabajadores afectados, más el costo del daño y el litigio.'],
    peso: 8,
    tablaMultas: {
      uit2026: 5500,
      fuenteUIT: 'D.S. N.° 301-2025-EF',
      filas: [
        { gravedad: 'Leve', micro: '0.045 – 0.23 UIT', pequena: '0.09 – 0.90 UIT', noMype: '0.26 – 17.25 UIT' },
        { gravedad: 'Grave', micro: '0.11 – 0.45 UIT', pequena: '0.45 – 4.50 UIT', noMype: '1.57 – 26.12 UIT' },
        { gravedad: 'Muy grave', micro: '0.23 – 0.68 UIT', pequena: '0.77 – 7.65 UIT', noMype: '2.63 – 52.53 UIT' }
      ],
      nota: 'Escala referencial del D.S. 019-2006-TR modificado por el D.S. 008-2020-TR. El monto exacto depende del número de trabajadores afectados. Verificar la tabla vigente antes de cualquier uso profesional.'
    }
  },
  {
    id: 'ds-011-2019-tr',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 011-2019-TR',
    nombre: 'Reglamento de SST para el sector Construcción',
    publicacion: '2019',
    emisor: 'MTPE',
    ambito: 'Actividades de construcción civil, incluidas obras públicas y privadas.',
    estado: 'Vigente',
    enlace: 'https://www.gob.pe/institucion/mtpe/normas-legales/',
    resumen:
      'Norma sectorial que complementa la Ley 29783 en construcción: plan de SST de obra, prevencionista, protección contra caídas, excavaciones, andamios, izaje y trabajos en caliente.',
    articulosClave: [
      { art: 'Plan de SST de la obra', titulo: 'Documento maestro', contenido: 'Cada obra debe contar con un Plan de SST específico, con presupuesto asignado y aprobado antes del inicio.', auditor: 'Verificar que el presupuesto de SST esté en el expediente técnico y sea trazable a la valorización.' },
      { art: 'Profesional responsable', titulo: 'Prevencionista', contenido: 'Presencia de profesional de SST según magnitud de obra y número de trabajadores.', auditor: 'Contrastar con la norma técnica G.050 (Seguridad durante la construcción) del RNE.' }
    ],
    iso: ['45001:8.1', '45001:8.1.4'],
    evidencia: ['Plan de SST de obra aprobado', 'Registro de charlas de 5 minutos', 'ATS/AST diarios', 'Permisos de trabajo de alto riesgo'],
    trampas: ['Aplicar solo el D.S. 005-2012-TR en obra e ignorar la G.050 y el reglamento sectorial.'],
    peso: 6
  },
  {
    id: 'ds-024-2016-em',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 024-2016-EM',
    nombre: 'Reglamento de Seguridad y Salud Ocupacional en Minería',
    publicacion: '28 de julio de 2016',
    emisor: 'Ministerio de Energía y Minas',
    ambito: 'Actividad minera y actividades conexas.',
    estado: 'Vigente, modificado por el D.S. 023-2017-EM',
    modificatorias: [{ norma: 'D.S. 023-2017-EM', efecto: 'Modifica diversos artículos, entre ellos los referidos a IPERC, gestión de contratistas y capacitación.' }],
    enlace: 'https://www.gob.pe/institucion/minem/normas-legales/',
    resumen:
      'El reglamento sectorial más exigente del país. Introduce IPERC de línea base / específico / continuo, PETS, PETAR, estándares, gestión de contratistas mineros y capacitación obligatoria por anexo.',
    articulosClave: [
      { art: 'Anexo 7', titulo: 'Matriz IPERC 5×5', contenido: 'Matriz de probabilidad × severidad con clasificación de riesgo Alto (1–8), Medio (9–16) y Bajo (17–25) y plazos de corrección: 0–24 h, 0–72 h y 1 mes respectivamente.', auditor: 'Ojo: la numeración de esta matriz es INVERSA a la de la R.M. 050-2013-TR. Confundirlas es el error conceptual más común entre profesionales peruanos.' },
      { art: 'PETS y PETAR', titulo: 'Procedimientos y permisos', contenido: 'Procedimiento Escrito de Trabajo Seguro para tareas rutinarias; Permiso Escrito para Trabajo de Alto Riesgo para tareas críticas (espacios confinados, trabajos en caliente, altura, energía).', auditor: 'El PETAR sin firma del supervisor del área y sin verificación en campo es papel: cruzar con el registro de asistencia y el turno.' },
      { art: 'Anexo 6 / capacitación', titulo: 'Capacitación mínima', contenido: 'Programa anual de capacitación con horas mínimas por puesto y temas obligatorios.', auditor: 'Contrastar horas ejecutadas contra el mínimo por puesto, no contra el promedio de la planta.' }
    ],
    iso: ['45001:6.1.2', '45001:7.2', '45001:8.1.2', '45001:8.1.4'],
    evidencia: ['IPERC línea base + específico + continuo', 'PETS vigentes y firmados', 'PETAR del día', 'Programa anual de capacitación del Anexo con horas cumplidas'],
    trampas: ['Usar la escala de riesgo de la R.M. 050-2013-TR en una operación minera fiscalizada por OSINERGMIN/SUNAFIL bajo el D.S. 024-2016-EM.'],
    peso: 7
  },
  {
    id: 'rm-375-2008-tr',
    tipo: 'Resolución Ministerial',
    numero: 'R.M. N.° 375-2008-TR',
    nombre: 'Norma Básica de Ergonomía y de Procedimiento de Evaluación de Riesgo Disergonómico',
    publicacion: '30 de noviembre de 2008',
    emisor: 'MTPE',
    ambito: 'Todos los sectores.',
    estado: 'Vigente',
    enlace: 'https://www.gob.pe/institucion/mtpe/normas-legales/',
    resumen:
      'Fija límites de manipulación manual de cargas, posturas, equipos con pantalla de visualización de datos y organización del trabajo, y el procedimiento de evaluación disergonómica.',
    articulosClave: [
      { art: 'Manipulación manual de carga', titulo: 'Límites', contenido: 'Referencia general: 25 kg para varones y 15 kg para mujeres en condiciones ideales; para transporte frecuente y condiciones desfavorables los límites se reducen.', auditor: 'Dato memorizable y muy preguntado. Verificar además la evaluación del puesto, no solo el peso nominal.' },
      { art: 'Evaluación disergonómica', titulo: 'Métodos', contenido: 'Aplicación de métodos reconocidos (REBA, RULA, OWAS, NIOSH, Check List OCRA) según el tipo de tarea.', auditor: 'El informe debe indicar método, evaluador competente, puestos evaluados, nivel de riesgo y plan de acción con verificación.' }
    ],
    iso: ['45001:6.1.2', '45001:8.1'],
    evidencia: ['Informe de evaluación disergonómica por puesto', 'Plan de acción ergonómico con seguimiento'],
    trampas: ['Presentar un "monitoreo ergonómico" que solo mide iluminación y mobiliario, sin evaluación de carga postural ni de repetitividad.'],
    peso: 5
  },
  {
    id: 'rm-312-2011-minsa',
    tipo: 'Resolución Ministerial',
    numero: 'R.M. N.° 312-2011/MINSA',
    nombre: 'Protocolos de Exámenes Médico Ocupacionales y Guías de Diagnóstico de los Exámenes Médicos Obligatorios por Actividad',
    publicacion: '25 de abril de 2011',
    emisor: 'Ministerio de Salud',
    ambito: 'Servicios de salud ocupacional y empleadores de todo sector.',
    estado: 'Vigente, con modificatorias',
    modificatorias: [
      { norma: 'R.M. 571-2014/MINSA', efecto: 'Modifica el documento técnico, ajustando protocolos y contenido de los exámenes.' },
      { norma: 'R.M. 004-2014/MINSA', efecto: 'Modificación previa de protocolos.' }
    ],
    enlace: 'https://www.gob.pe/institucion/minsa/normas-legales/',
    resumen:
      'Define qué evaluaciones componen el EMO de ingreso, periódico y de retiro, y los protocolos por factor de riesgo (ruido, polvo, químicos, altura geográfica, trabajo en altura estructural, espacios confinados).',
    articulosClave: [
      { art: 'Ficha ocupacional', titulo: 'Contenido mínimo', contenido: 'Anamnesis, antecedentes laborales, examen físico completo y exámenes auxiliares según factor de riesgo.', auditor: 'El protocolo debe derivar del IPERC. Si el trabajador está expuesto a ruido y no tiene audiometría, hay NC de sistema y exposición legal por hipoacusia.' },
      { art: 'Aptitud', titulo: 'Categorías', contenido: 'Apto, apto con restricciones, no apto, en observación.', auditor: 'Verificar que las restricciones consignadas se hayan implementado realmente en el puesto. La restricción escrita e ignorada es la peor evidencia posible en un litigio.' }
    ],
    iso: ['45001:6.1.2', '45001:8.1', '45001:9.1.1'],
    evidencia: ['Certificados de aptitud', 'Protocolo por puesto derivado del IPERC', 'Habilitación vigente del médico ocupacional y del centro médico'],
    trampas: ['Comprar un "paquete" estándar de EMO para toda la planta sin diferenciar exposición por puesto.'],
    peso: 6
  },
  {
    id: 'ley-26790',
    tipo: 'Ley',
    numero: 'Ley N.° 26790 y D.S. N.° 009-97-SA / D.S. N.° 003-98-SA',
    nombre: 'Seguro Complementario de Trabajo de Riesgo (SCTR)',
    publicacion: '1997–1998',
    emisor: 'Congreso / Ministerio de Salud',
    ambito: 'Empleadores con trabajadores en actividades de alto riesgo del Anexo 5 del D.S. 009-97-SA.',
    estado: 'Vigente',
    enlace: 'https://www.gob.pe/institucion/minsa/normas-legales/',
    resumen:
      'Cobertura obligatoria de salud y pensión por accidente de trabajo y enfermedad profesional. Dos pólizas independientes: SCTR Salud (EsSalud o EPS) y SCTR Pensión (ONP o compañía de seguros).',
    articulosClave: [
      { art: 'Anexo 5 D.S. 009-97-SA', titulo: 'Actividades de riesgo', contenido: 'Listado de actividades económicas con obligación de contratar SCTR: minería, construcción, industria manufacturera de riesgo, electricidad, transporte, pesca, entre otras.', auditor: 'La obligación es por ACTIVIDAD, no por cargo. Un contador que ingresa a planta bajo un CIIU cubierto puede requerir cobertura.' },
      { art: 'D.S. 003-98-SA', titulo: 'Normas técnicas', contenido: 'Define accidente de trabajo, enfermedad profesional, prestaciones, invalidez y las exclusiones de cobertura.', auditor: 'Documento fuente para determinar si un evento es o no cubierto. Cruzar con la calificación del evento en el registro de accidentes.' }
    ],
    iso: ['45001:6.1.3', '45001:8.1.4'],
    evidencia: ['Constancias mensuales de SCTR salud y pensión', 'Padrón de asegurados cotejado contra la planilla y contra el ingreso de contratistas'],
    trampas: [
      'Tener SCTR Salud y olvidar SCTR Pensión (o viceversa): son dos coberturas distintas y ambas obligatorias.',
      'No exigir SCTR vigente a contratistas: la responsabilidad solidaria alcanza al empleador principal.'
    ],
    peso: 7
  },
  {
    id: 'ley-26842',
    tipo: 'Ley',
    numero: 'Ley N.° 26842',
    nombre: 'Ley General de Salud',
    publicacion: '20 de julio de 1997',
    emisor: 'Congreso de la República',
    ambito: 'Marco general de salud, incluida la salud ocupacional y ambiental.',
    estado: 'Vigente',
    enlace: 'https://www.gob.pe/institucion/minsa/normas-legales/',
    resumen: 'Establece el deber de los titulares de actividades de proteger la salud de trabajadores y de terceros, y el derecho a la confidencialidad de la información clínica.',
    articulosClave: [
      { art: 'Art. 100', titulo: 'Deber del empleador', contenido: 'Quienes conduzcan actividades deben adoptar medidas para garantizar la protección de la salud y seguridad de trabajadores y terceros.', auditor: '"Y de terceros": visitantes, comunidad y contratistas entran en el alcance de la protección.' },
      { art: 'Art. 25', titulo: 'Confidencialidad', contenido: 'Toda información relativa al acto médico es reservada.', auditor: 'Sustento legal de por qué el empleador no accede al diagnóstico, solo a la aptitud.' }
    ],
    iso: ['45001:7.5.3', '45001:8.2'],
    evidencia: ['Política de confidencialidad de datos de salud', 'Custodia de historias clínicas ocupacionales por el servicio médico'],
    trampas: ['Archivar historias clínicas en RR. HH. con acceso abierto: infracción de confidencialidad y de protección de datos (Ley 29733).'],
    peso: 5
  },
  {
    id: 'ley-29733',
    tipo: 'Ley',
    numero: 'Ley N.° 29733',
    nombre: 'Ley de Protección de Datos Personales',
    publicacion: '3 de julio de 2011',
    emisor: 'Congreso de la República',
    ambito: 'Todo tratamiento de datos personales, incluidos datos sensibles de salud.',
    estado: 'Vigente (Reglamento D.S. 003-2013-JUS)',
    enlace: 'https://www.gob.pe/institucion/minjus/normas-legales/',
    resumen: 'Los datos de salud son datos sensibles: requieren consentimiento expreso, escrito y previo, y medidas de seguridad reforzadas.',
    articulosClave: [
      { art: 'Art. 2.5 y 13.5', titulo: 'Datos sensibles', contenido: 'Los datos de salud son sensibles y su tratamiento exige consentimiento expreso y por escrito.', auditor: 'Verificar el consentimiento informado del EMO y el banco de datos inscrito ante la Autoridad Nacional de Protección de Datos.' }
    ],
    iso: ['45001:7.5.3'],
    evidencia: ['Consentimientos informados', 'Registro del banco de datos personales'],
    trampas: ['Compartir resultados médicos con jefaturas por correo sin base legal.'],
    peso: 4
  },
  {
    id: 'ds-009-2005-tr',
    tipo: 'Referencia histórica',
    numero: 'D.S. N.° 009-2005-TR',
    nombre: 'Reglamento de Seguridad y Salud en el Trabajo (derogado)',
    publicacion: '2005',
    emisor: 'MTPE',
    ambito: 'Antecesor del régimen actual.',
    estado: 'DEROGADO — sustituido por la Ley 29783 y el D.S. 005-2012-TR',
    enlace: 'https://www.gob.pe/institucion/mtpe/normas-legales/',
    resumen: 'Se incluye solo como referencia histórica: aún aparece citado en documentos internos de empresas que no han actualizado su matriz legal.',
    articulosClave: [
      { art: '—', titulo: 'Uso en auditoría', contenido: 'Su cita en una matriz de requisitos legales vigente es en sí misma un hallazgo.', auditor: 'Buscar normas derogadas en la matriz legal es una técnica rápida y de alto rendimiento para evaluar si el proceso de §6.1.3 está vivo.' }
    ],
    iso: ['45001:6.1.3'],
    evidencia: [],
    trampas: ['Matrices legales copiadas de plantillas de 2010 que siguen citando el D.S. 009-2005-TR.'],
    peso: 2
  }
];

/** Los 9 registros obligatorios — tarjeta de estudio dedicada. */
export const REGISTROS_OBLIGATORIOS = [
  { n: 1, nombre: 'Accidentes de trabajo, enfermedades ocupacionales, incidentes peligrosos y otros incidentes', conservacion: 'Accidentes e incidentes peligrosos: 10 años. Enfermedades ocupacionales: 20 años.', critico: true, campos: 'Datos del empleador, del trabajador, investigación, causas, medidas correctivas, responsables y fecha de verificación.' },
  { n: 2, nombre: 'Exámenes médicos ocupacionales', conservacion: '5 años (la historia clínica ocupacional se rige por normativa de salud)', critico: true, campos: 'Tipo de examen, fecha, aptitud, médico responsable.' },
  { n: 3, nombre: 'Monitoreo de agentes físicos, químicos, biológicos, psicosociales y factores de riesgo disergonómico', conservacion: '5 años', critico: true, campos: 'Agente, método, equipo calibrado, resultados vs. LMP, conclusiones y recomendaciones.' },
  { n: 4, nombre: 'Inspecciones internas de SST', conservacion: '5 años', critico: false, campos: 'Área inspeccionada, responsable, hallazgos, acciones y verificación.' },
  { n: 5, nombre: 'Estadísticas de SST', conservacion: '5 años', critico: false, campos: 'Índices de frecuencia, severidad y accidentabilidad por periodo.' },
  { n: 6, nombre: 'Equipos de seguridad o emergencia', conservacion: '5 años', critico: false, campos: 'Inventario, ubicación, fecha de inspección y vencimiento.' },
  { n: 7, nombre: 'Inducción, capacitación, entrenamiento y simulacros de emergencia', conservacion: '5 años', critico: true, campos: 'Tema, fecha, duración, expositor, asistentes con firma y evaluación.' },
  { n: 8, nombre: 'Auditorías', conservacion: '5 años', critico: true, campos: 'Alcance, equipo auditor, hallazgos, plan de acción y verificación de cierre.' },
  { n: 9, nombre: 'Registros específicos del sector (cuando aplique)', conservacion: 'Según norma sectorial', critico: false, campos: 'Definidos por el reglamento sectorial correspondiente.' }
];

/** Clasificación legal de eventos — base de la investigación y la notificación. */
export const CLASIFICACION_EVENTOS = [
  { tipo: 'Incidente', definicion: 'Suceso acaecido en el curso del trabajo o en relación con el trabajo, en el que la persona afectada no sufre lesiones corporales, o solo requiere cuidados de primeros auxilios.', notificacion: 'Registro interno; no notificable al MTPE salvo que sea peligroso.', color: '#0EA5E9' },
  { tipo: 'Incidente peligroso', definicion: 'Suceso potencialmente riesgoso que pudo causar lesiones o enfermedades graves, o la muerte, a las personas en su trabajo o a la población.', notificacion: 'Notificación al MTPE dentro de las 24 horas.', color: '#F59E0B' },
  { tipo: 'Accidente leve', definicion: 'Suceso cuya lesión, resultado de la evaluación médica, genera en el accidentado un descanso breve con retorno máximo al día siguiente a sus labores habituales.', notificacion: 'Registro y reporte mensual (hasta el último día hábil del mes siguiente).', color: '#84CC16' },
  { tipo: 'Accidente incapacitante — total temporal', definicion: 'La lesión genera imposibilidad de utilizar el organismo; se otorga tratamiento hasta su plena recuperación.', notificacion: 'Reporte mensual al MTPE.', color: '#F97316' },
  { tipo: 'Accidente incapacitante — parcial permanente', definicion: 'La lesión genera la pérdida parcial de un miembro u órgano o de las funciones del mismo.', notificacion: 'Reporte mensual al MTPE.', color: '#EF4444' },
  { tipo: 'Accidente incapacitante — total permanente', definicion: 'La lesión genera la pérdida anatómica o funcional total de un miembro u órgano, o de las funciones del mismo. Se considera a partir de la pérdida del dedo meñique.', notificacion: 'Reporte mensual al MTPE.', color: '#DC2626' },
  { tipo: 'Accidente mortal', definicion: 'Suceso cuyas lesiones producen la muerte del trabajador. Para efectos estadísticos debe considerarse la fecha del deceso.', notificacion: 'Notificación al MTPE dentro de las 24 horas. Reunión extraordinaria del CSST. Investigación obligatoria.', color: '#7F1D1D' }
];

/** Índices estadísticos obligatorios. */
export const INDICES_SST = [
  { nombre: 'Índice de Frecuencia (IF)', formula: 'IF = (N.º de accidentes × 1 000 000) / Horas-hombre trabajadas', lectura: 'Accidentes por millón de horas-hombre. Es el indicador reactivo estándar internacional.' },
  { nombre: 'Índice de Severidad (IS)', formula: 'IS = (N.º de días perdidos × 1 000 000) / Horas-hombre trabajadas', lectura: 'Gravedad acumulada. Un IF bajo con IS alto indica pocos eventos pero muy severos: falla de barreras críticas.' },
  { nombre: 'Índice de Accidentabilidad (IA)', formula: 'IA = (IF × IS) / 1000', lectura: 'Indicador compuesto usado en la normativa peruana, especialmente en minería.' },
  { nombre: 'TRIFR (referencia internacional)', formula: 'TRIFR = (Lesiones registrables totales × 1 000 000) / HH', lectura: 'Estándar usado por corporaciones globales; útil para benchmarking con ISO 45001.' }
];
