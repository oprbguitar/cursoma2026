/**
 * programa.js — Estructura curricular del Programa de Especialización en
 * Seguridad, Salud Ocupacional y Medioambiente (SSOMA)
 * Escuela de Posgrado — Universidad Continental (152 horas lectivas, 8 módulos).
 *
 * Fuente primaria: brochure oficial del programa (P_brochuredigitalssoma.pdf).
 * Cada módulo se enriquece con la capa de auditor: competencia auditable,
 * evidencia objetiva esperada y correlación con cláusulas ISO y normativa peruana.
 */

export const PROGRAMA = {
  nombre: 'Programa de Especialización en Seguridad, Salud Ocupacional y Medioambiente (SSOMA)',
  casaEstudios: 'Escuela de Posgrado — Universidad Continental',
  horasTotales: 152,
  modalidad: 'Clases a distancia en tiempo real',
  campus: ['Huancayo', 'Lima (Miraflores / Los Olivos)', 'Arequipa', 'Cusco', 'Ica', 'Ayacucho'],
  certificacion: {
    principal: 'Certificado de Especialista en Seguridad, Salud Ocupacional y Medioambiente (EPG Universidad Continental)',
    adicionales: [
      { nombre: 'Interpretación de la norma ISO 45001:2018', horas: 24 },
      { nombre: 'Interpretación de la norma ISO 14001:2015', horas: 24 }
    ],
    naturaleza: 'Certificación académica universitaria (formación). NO equivale a certificación de auditor de tercera parte ni a registro CQI/IRCA.'
  },
  acreditaciones: [
    'Universidad licenciada por SUNEDU',
    '1.ª universidad en Latinoamérica en acreditar su Sistema de Garantía Interna de Calidad ante ANECA (España)',
    '1.ª universidad peruana con 5 estrellas QS Stars en "Aprendizaje en línea" (2020, mantenido en 2022)',
    '3.ª universidad privada del país en el indicador Investigación — Scimago Institutions Ranking 2022'
  ],
  dirigidoA: [
    'Ingenieros civiles, industriales, químicos, agrónomos, forestales, de minas y de seguridad e higiene industrial',
    'Profesionales de producción, mantenimiento mecánico/eléctrico, mecatrónica y servicios generales',
    'Profesionales de gestión ambiental, responsabilidad social, servicio médico y recursos humanos',
    'Técnicos egresados o universitarios de últimos ciclos en áreas afines'
  ],
  docentes: [
    {
      nombre: 'Roberto Talledo Vilela',
      cargo: 'Consultor minero internacional',
      trayectoria: '+14 años como gerente de SSOMA a nivel regional en Famesa Explosivos, Orosur Mining y Shougang Hierro Perú.',
      grado: 'Maestría en Seguridad Minera (UTO, Bolivia). Ingeniero de minas.'
    },
    {
      nombre: 'Dario Vivanco Huaytara',
      cargo: 'Ingeniero principal de VALE — operaciones Atlántico Norte (Canadá)',
      trayectoria: 'Supervisor de operaciones en Atlas Copco Perú (Cerro Lindo), ingeniero de planeamiento estratégico en Las Bambas, supervisor de seguridad en Cía. Minera San Valentín.',
      grado: 'PMP. Ingeniero de minas.'
    },
    {
      nombre: 'Eliana Otiniano Plasencia',
      cargo: 'Gerenta general de Olati Consulting',
      trayectoria: 'Especialista en sistemas de gestión de calidad, riesgos, medioambiente y SST. Sierra Metals, Cía. de Minas Buenaventura, Cía. Minera Atacocha.',
      grado: 'Magíster en Dirección de Empresas (UDEP). Ingeniera metalúrgica.'
    },
    {
      nombre: 'Isabel Nathaly Cama Mamani',
      cargo: 'Asesora técnica y consultora en implementación de SGSST',
      trayectoria: 'Jefaturas SST en los sectores minero-metalúrgico, construcción civil y eléctrico.',
      grado: 'Magíster en Administración y Dirección de Empresas (UPT). Ingeniera metalúrgica.'
    },
    {
      nombre: 'Luisa Fernanda Coronado Quiroz',
      cargo: 'Asesora ejecutiva especialista en SST',
      trayectoria: 'Exdirectora de la Oficina de Recursos Humanos del SENAMHI. +13 años en RR. HH. y salud ocupacional.',
      grado: 'Magíster en Sistemas Integrados de Gestión de Calidad, Ambiente, Seguridad y RSC (UNT).'
    }
  ],
  perfilEstudiantes: {
    genero: { Mujeres: 38, Hombres: 62 },
    sector: { Privado: 80, Público: 20 },
    cargo: { 'Liderazgo (gerentes, jefes)': 42, 'Otros (analistas, asistentes)': 58 },
    regiones: ['Junín', 'Lima', 'Arequipa', 'Cusco', 'Puno']
  },
  diferenciadores: [
    { titulo: 'Metodología activa y participativa', detalle: 'Trabajo colaborativo con asesoramiento permanente del facilitador.' },
    { titulo: 'Ecosistema digital para el aprendizaje', detalle: 'Aula virtual y biblioteca con herramientas de vanguardia.' },
    { titulo: 'Propuesta educativa actualizada', detalle: 'Alineada a las tendencias SSOMA de los sectores extractivos e industriales.' },
    { titulo: 'Excelencia docente', detalle: 'Especialistas que ocupan puestos estratégicos gestionando SSOMA en empresas reconocidas.' }
  ]
};

/**
 * Los 8 módulos. `horas` es una distribución de referencia sobre las 152 h lectivas
 * (el brochure declara el total y las 24 h de cada certificación ISO; el resto se
 * prorratea de forma proporcional y está marcado como estimación docente).
 */
export const MODULOS = [
  {
    id: 'm1',
    orden: 1,
    codigo: 'DIR-EST',
    titulo: 'Dirección estratégica de seguridad, salud ocupacional y medioambiente',
    horas: 20,
    horasFuente: 'estimado',
    color: '#6D28D9',
    icono: 'compass',
    resumen:
      'Traduce la gestión SSOMA al lenguaje de la alta dirección: contexto de negocio, estrategia, objetivos e indicadores. Es el módulo que sostiene la cláusula 4 y 5 de ISO 45001/14001 y el artículo 22 de la Ley 29783 (política del SGSST).',
    temario: [
      'Gerencia estratégica',
      'Ciclo PDCA (Plan, Do, Check, Act)',
      'Misión, visión y valores en el negocio',
      'Análisis interno y externo del contexto del negocio',
      'Estrategias, objetivos y KPI'
    ],
    competencias: [
      'Formular la política SSOMA firmada por el máximo nivel y coherente con el contexto (ISO 45001 §5.2 / Ley 29783 art. 22)',
      'Construir el mapa de partes interesadas y sus requisitos legales aplicables (§4.2)',
      'Definir objetivos SMART con indicadores proactivos y reactivos (§6.2)'
    ],
    evidenciaAuditable: [
      'Política SSOMA vigente, fechada, firmada por el representante legal y difundida (registro de difusión)',
      'Matriz FODA/PESTEL o equivalente con cuestiones internas y externas revisadas en el último ciclo',
      'Matriz de partes interesadas con necesidades, expectativas y cuáles se adoptan como requisito legal',
      'Tablero de KPI con línea base, meta, frecuencia, responsable y evidencia de revisión por la dirección'
    ],
    isoRefs: ['45001:4.1', '45001:4.2', '45001:5.1', '45001:5.2', '45001:6.2', '14001:4.1', '14001:5.2'],
    legalRefs: ['ley-29783', 'ds-005-2012-tr'],
    riesgoAuditoria:
      'Hallazgo clásico: política genérica descargada de internet, sin compromiso de consulta y participación de los trabajadores (§5.2.d) y sin referencia a los peligros reales de la organización. Es NC menor si es aislada; mayor si además no está difundida ni disponible a las partes interesadas.'
  },
  {
    id: 'm2',
    orden: 2,
    codigo: 'SGSST-LEY',
    titulo: 'Sistema de Gestión de Seguridad y Salud en el Trabajo (Ley 29783)',
    horas: 24,
    horasFuente: 'estimado',
    color: '#DC2626',
    icono: 'shield',
    resumen:
      'Núcleo legal peruano. Construye el SGSST exigido por la Ley 29783 y el D.S. 005-2012-TR: principios, política, organización, comité, RISST, programa anual, plan de capacitación y mejora continua. Es el módulo que más se audita en una inspección SUNAFIL.',
    temario: [
      'Ley 29783 — Ley de Seguridad y Salud en el Trabajo y su Reglamento (D.S. N.° 005-2012-TR)',
      'Principios, política y organización del SGSST',
      'Organización y comités de seguridad y salud en el trabajo',
      'Reglamento interno de seguridad (RISST), plan y programa anual del SGSST y plan de capacitaciones',
      'Planificación y aplicación del SGSST',
      'Acciones de mejora continua del sistema de gestión',
      'Derechos y obligaciones del empleador y de los trabajadores'
    ],
    competencias: [
      'Determinar la obligación de constituir CSST o designar supervisor según número de trabajadores (art. 29 Ley 29783)',
      'Verificar los 9 principios de la Ley (prevención, responsabilidad, cooperación, información y capacitación, gestión integral, atención integral de la salud, consulta y participación, primacía de la realidad, protección)',
      'Auditar los registros obligatorios del SGSST y su conservación (art. 35 D.S. 005-2012-TR)',
      'Cuantificar la exposición sancionadora ante SUNAFIL de cada incumplimiento'
    ],
    evidenciaAuditable: [
      'Acta de constitución/elección del CSST con proceso electoral documentado y paridad empleador–trabajadores',
      'Actas mensuales del CSST de los últimos 12 meses con acuerdos y seguimiento',
      'RISST aprobado, entregado a cada trabajador con cargo de recepción (obligatorio con ≥20 trabajadores)',
      'Programa Anual de SST aprobado por el CSST antes del inicio del ejercicio',
      'Los registros obligatorios: accidentes, enfermedades ocupacionales, exámenes médicos, monitoreos de agentes, inspecciones internas, estadísticas, EPP, inducción y capacitación, auditorías'
    ],
    isoRefs: ['45001:5.4', '45001:7.2', '45001:7.5', '45001:9.1', '45001:10.2'],
    legalRefs: ['ley-29783', 'ds-005-2012-tr', 'ley-30222', 'ley-31246', 'rm-050-2013-tr', 'ley-28806', 'ds-019-2006-tr'],
    riesgoAuditoria:
      'La Ley 29783 tiene sanción penal: el art. 168-A del Código Penal castiga con pena privativa de libertad al empleador que, infringiendo las normas de SST y estando legalmente obligado, ponga en peligro inminente la vida, salud o integridad de sus trabajadores. La responsabilidad no se delega en el jefe de seguridad.'
  },
  {
    id: 'm3',
    orden: 3,
    codigo: 'ISO45001',
    titulo: 'Interpretación de los requisitos de la norma ISO 45001:2018',
    horas: 24,
    horasFuente: 'brochure',
    color: '#EA580C',
    icono: 'certificate',
    resumen:
      'Certificación adicional #1 (24 h lectivas). Recorrido cláusula por cláusula de ISO 45001:2018 bajo Estructura de Alto Nivel (Anexo SL). Este módulo es el prerrequisito de conocimiento que los organismos CQI/IRCA exigen antes de un curso de Auditor Líder.',
    temario: [
      'Términos y definiciones',
      'Contexto de la organización',
      'Determinación del alcance del SGSST',
      'Liderazgo y participación de los trabajadores',
      'Roles, responsabilidades y autoridades en la organización',
      'Acciones para abordar riesgos y oportunidades (IPER)',
      'Objetivos de la SST y la planificación para lograrlos',
      'Recursos, competencias, conciencia, información y comunicación',
      'Documentación',
      'Implementación del Sistema de Gestión de Seguridad y Salud en el Trabajo'
    ],
    competencias: [
      'Interpretar cada requisito "debe" (shall) y traducirlo a evidencia objetiva verificable',
      'Diferenciar requisito normativo de buena práctica (Anexo A es orientación, no requisito)',
      'Redactar no conformidades con la estructura: requisito + evidencia + desviación'
    ],
    evidenciaAuditable: [
      'Manual o mapa de correlación cláusula ISO ↔ proceso ↔ documento ↔ dueño',
      'Alcance del SGSST documentado, con exclusiones justificadas (ISO 45001 NO admite exclusión de requisitos)',
      'Información documentada controlada: versión, aprobación, distribución y retiro de obsoletos'
    ],
    isoRefs: ['45001:4', '45001:5', '45001:6', '45001:7', '45001:8', '45001:9', '45001:10'],
    legalRefs: ['ley-29783', 'ds-005-2012-tr'],
    riesgoAuditoria:
      'Error frecuente en el examen y en campo: creer que ISO 45001 permite "no aplica" en alguna cláusula. No lo permite —a diferencia de ISO 9001:2015 §4.3—. Si un requisito no se ejecuta, es una no conformidad, no una exclusión.'
  },
  {
    id: 'm4',
    orden: 4,
    codigo: 'IPERC',
    titulo: 'Peligros, riesgos, aspectos ambientales y medidas de control',
    horas: 20,
    horasFuente: 'estimado',
    color: '#CA8A04',
    icono: 'alert',
    resumen:
      'Motor técnico del sistema. Identificación de peligros, evaluación de riesgos y determinación de controles (IPERC) e identificación/evaluación de aspectos ambientales, con jerarquía de controles y equipo evaluador competente.',
    temario: [
      'Definiciones',
      'El peligro',
      'El riesgo',
      'Los aspectos ambientales',
      'El equipo evaluador',
      'La tabla IPERC. Componentes',
      'Gestión de controles'
    ],
    competencias: [
      'Aplicar la matriz IPERC de 5 niveles (índice de probabilidad × índice de severidad) del Anexo 3 de la RM 050-2013-TR',
      'Distinguir IPERC de línea base, IPERC específico e IPERC continuo (ATS/AST)',
      'Aplicar rigurosamente la jerarquía de controles (§8.1.2): eliminar → sustituir → controles de ingeniería/reorganización → controles administrativos → EPP',
      'Evaluar aspectos ambientales bajo condiciones normales, anormales y de emergencia, y ciclo de vida (ISO 14001 §6.1.2)'
    ],
    evidenciaAuditable: [
      'Matriz IPERC vigente, con participación documentada de trabajadores del puesto evaluado',
      'Registro de competencia del equipo evaluador',
      'Trazabilidad: riesgo significativo → control → objetivo/programa → verificación de eficacia',
      'Matriz de aspectos e impactos ambientales con criterio de significancia documentado y reproducible'
    ],
    isoRefs: ['45001:6.1.1', '45001:6.1.2', '45001:8.1.2', '14001:6.1.2', '14001:8.1'],
    legalRefs: ['ds-005-2012-tr', 'rm-050-2013-tr', 'rm-375-2008-tr', 'ds-024-2016-em'],
    riesgoAuditoria:
      'La trampa más común: la matriz IPERC prescribe EPP como control principal para riesgos altos, saltándose eliminación, sustitución e ingeniería. Eso es NC contra §8.1.2 aunque el riesgo residual figure "aceptable" en el papel.'
  },
  {
    id: 'm5',
    orden: 5,
    codigo: 'INV-ACC',
    titulo: 'Investigación de accidentes e incidentes',
    horas: 20,
    horasFuente: 'estimado',
    color: '#0891B2',
    icono: 'search',
    resumen:
      'Del hecho a la causa raíz y de la causa raíz al sistema. Modelos de causalidad, costos, método TASC y la disciplina progresiva como control administrativo, no como castigo.',
    temario: [
      'Causas de la repetitividad',
      'Definiciones: accidente, incidente y pérdida',
      'Características de un accidente',
      'Triángulos de accidentes (Bird, Conoco-Phillips, Heinrich y UK). Significado',
      'Modelo de causalidad de F. Bird',
      'Modelo del error humano de J. Reason',
      'Costos de los accidentes',
      'Efectos de los accidentes',
      'Método TASC para investigación de accidentes',
      'La disciplina progresiva'
    ],
    competencias: [
      'Clasificar el evento según el D.S. 005-2012-TR (incidente, incidente peligroso, accidente leve, incapacitante —total temporal, parcial permanente, total permanente— y mortal)',
      'Ejecutar la notificación obligatoria al MTPE dentro del plazo legal',
      'Llegar a causas básicas y falta de control, no detenerse en el acto subestándar',
      'Verificar eficacia de la acción correctiva (§10.2) y cierre en el registro estadístico'
    ],
    evidenciaAuditable: [
      'Registro de investigación con: descripción, causas inmediatas, causas básicas, falta de control, acciones con responsable y plazo, y verificación de eficacia',
      'Cargo de notificación al MTPE vía el sistema oficial dentro del plazo',
      'Participación del CSST en la investigación (art. 42 D.S. 005-2012-TR)',
      'Estadísticas de accidentabilidad con índices de frecuencia, severidad y accidentabilidad'
    ],
    isoRefs: ['45001:10.2', '45001:9.1', '45001:5.4'],
    legalRefs: ['ley-29783', 'ds-005-2012-tr', 'rm-050-2013-tr'],
    riesgoAuditoria:
      'La acción correctiva que dice "se capacitó al personal" sin análisis de por qué falló el control previo es la no conformidad más repetida del mundo ISO. Capacitar no es corregir la causa raíz si la causa raíz fue un diseño de tarea o una ausencia de barrera física.'
  },
  {
    id: 'm6',
    orden: 6,
    codigo: 'SALUD-OCUP',
    titulo: 'Salud ocupacional',
    horas: 20,
    horasFuente: 'estimado',
    color: '#059669',
    icono: 'health',
    resumen:
      'La mitad "salud" que casi todo sistema descuida. Vigilancia médica, exámenes ocupacionales, enfermedades relacionadas al trabajo y las dos enfermedades ocupacionales prevalentes del Perú: neumoconiosis e hipoacusia inducida por ruido.',
    temario: [
      'Conceptos básicos: salud y medicina ocupacional, prevención de riesgos, vigilancia de la salud, daño laboral e incapacidad laboral',
      'Examen médico ocupacional e historia laboral: formatos, ambiente laboral, sustancia peligrosa, exposición laboral, medidas de protección y aptitud laboral',
      'Enfermedad relacionada al trabajo y accidente laboral: definiciones, investigación clínica, investigación laboral, causalidad y compensación',
      'Gestión de la prevención: etapas, indicadores de desempeño, promoción de la salud y atención de primeros auxilios',
      'Enfermedades ocupacionales prevalentes en el país: neumoconiosis e hipoacusia inducida por ruido'
    ],
    competencias: [
      'Determinar la periodicidad legal de los EMO y quién asume el costo (siempre el empleador, art. 101 D.S. 005-2012-TR)',
      'Verificar que el protocolo del EMO derive del IPERC del puesto y no de un paquete comercial genérico',
      'Correlacionar monitoreo de agentes (ruido, polvo, químicos) con la vigilancia médica y el SCTR',
      'Custodiar la confidencialidad de la historia clínica ocupacional: al empleador solo llega la aptitud, no el diagnóstico'
    ],
    evidenciaAuditable: [
      'Programa de vigilancia médico-ocupacional firmado por médico ocupacional con habilitación vigente',
      'Certificados de aptitud (ingreso, periódico, retiro) y evidencia de entrega de resultados al trabajador',
      'Informes de monitoreo ocupacional (ruido, iluminación, material particulado, agentes químicos, ergonómico y psicosocial) por laboratorio acreditado ante INACAL',
      'Póliza SCTR salud + pensión vigente para todo trabajador en actividad de riesgo del Anexo 5 del D.S. 009-97-SA, incluidos contratistas'
    ],
    isoRefs: ['45001:6.1.2', '45001:8.1', '45001:9.1.1', '45001:7.5.3'],
    legalRefs: ['ley-26842', 'rm-312-2011-minsa', 'rm-571-2014-minsa', 'ley-26790', 'ds-003-98-sa', 'rm-375-2008-tr'],
    riesgoAuditoria:
      'Auditoría de alto valor: cruzar la nómina contra el padrón SCTR y contra los EMO. La brecha entre esas tres listas es donde aparece la exposición legal más cara y menos visible de una empresa peruana.'
  },
  {
    id: 'm7',
    orden: 7,
    codigo: 'LEG-AMB',
    titulo: 'Legislación y fiscalización ambiental',
    horas: 20,
    horasFuente: 'estimado',
    color: '#2563EB',
    icono: 'leaf',
    resumen:
      'El brazo ambiental del cumplimiento: SEIA, SENACE, certificación ambiental, ECA y LMP, autorizaciones sectoriales y el ciclo de supervisión y fiscalización del OEFA.',
    temario: [
      'Derecho al medio ambiente, legislación peruana, principios ambientales y administrativos del Tribunal Constitucional',
      'Estándares de calidad ambiental (ECA) y límites máximos permisibles (LMP)',
      'Participación ciudadana, aspectos legales y regulación vigente',
      'Sistema Nacional de Evaluación de Impacto Ambiental (SEIA): políticas, planes y programas',
      'Servicio Nacional de Certificación Ambiental (SENACE): funciones y participación en los EIA',
      'Certificación y estudios ambientales',
      'Autorizaciones del MINEM y Osinergmin, licencias y autorización de recursos: hídricos, flora y fauna',
      'Sector minero, hidrocarburos y regulación ambiental',
      'Supervisión y fiscalización ambiental',
      'Planificación para lograr licencias, autorizaciones y elaboración de expedientes'
    ],
    competencias: [
      'Distinguir ECA (calidad del ambiente, no fiscalizable directamente al titular) de LMP (efluente/emisión, sí fiscalizable y sancionable)',
      'Clasificar un proyecto en la categoría SEIA correcta: DIA (I), EIA-sd (II) o EIA-d (III)',
      'Trazar los compromisos del instrumento de gestión ambiental hacia el programa de monitoreo y los reportes a la autoridad',
      'Anticipar el procedimiento administrativo sancionador del OEFA y las medidas administrativas (correctivas, cautelares)'
    ],
    evidenciaAuditable: [
      'Certificación ambiental vigente (DIA/EIA-sd/EIA-d) y sus modificatorias / ITS',
      'Matriz de compromisos ambientales del IGA con estado de cumplimiento y evidencia por compromiso',
      'Informes de monitoreo ambiental por laboratorio acreditado INACAL, dentro de frecuencia comprometida',
      'Manifiestos de residuos peligrosos, contrato con EO-RS registrada ante MINAM y declaración anual en SIGERSOL',
      'Licencia de uso de agua (ANA), autorización de vertimiento y permisos sectoriales aplicables'
    ],
    isoRefs: ['14001:6.1.3', '14001:9.1.2', '14001:8.1'],
    legalRefs: ['ley-28611', 'ley-27446', 'ds-019-2009-minam', 'ley-29325', 'ley-29968', 'dl-1278', 'ds-014-2017-minam', 'ley-29338', 'ds-003-2017-minam', 'ds-004-2017-minam', 'ds-011-2017-minam', 'ds-085-2003-pcm'],
    riesgoAuditoria:
      'El incumplimiento ambiental más sancionado en Perú no es exceder un LMP: es no ejecutar el monitoreo comprometido o no reportarlo. La obligación de hacer y reportar es objetiva y se prueba con un solo documento faltante.'
  },
  {
    id: 'm8',
    orden: 8,
    codigo: 'ISO14001',
    titulo: 'Interpretación de los requisitos de la norma ISO 14001:2015',
    horas: 24,
    horasFuente: 'brochure',
    color: '#16A34A',
    icono: 'globe',
    resumen:
      'Certificación adicional #2 (24 h lectivas). ISO 14001:2015 cláusula por cláusula, cerrando con las directrices de auditoría de sistemas de gestión de la ISO 19011:2018 — el puente formal hacia el rol de auditor.',
    temario: [
      'Términos y definiciones',
      'Liderazgo y compromiso',
      'Política ambiental',
      'Roles, responsabilidades y autoridades en la organización',
      'Riesgos y oportunidades',
      'Objetivos ambientales: planificación para lograrlos',
      'Recursos, competencia y toma de conciencia',
      'Comunicación e información documentada',
      'Planificación y control operacional y preparación y respuesta ante emergencias',
      'Seguimiento, medición, análisis y evaluación',
      'Auditoría interna y revisión por la dirección',
      'No conformidades, acciones correctivas y de mejora',
      'Directrices para la auditoría de los sistemas de gestión bajo la norma ISO 19011:2018'
    ],
    competencias: [
      'Interpretar la perspectiva de ciclo de vida (§6.1.2) sin confundirla con un Análisis de Ciclo de Vida completo',
      'Auditar el control operacional sobre procesos contratados externamente (§8.1)',
      'Aplicar los 7 principios de auditoría de ISO 19011:2018 y planificar una auditoría basada en riesgos',
      'Determinar competencia del auditor y del equipo auditor (ISO 19011 cláusula 7)'
    ],
    evidenciaAuditable: [
      'Programa de auditoría interna multianual basado en riesgos, importancia y resultados previos',
      'Plan de auditoría, lista de verificación, informe y evidencia de independencia del auditor',
      'Registros de revisión por la dirección con las 10 entradas y las salidas requeridas',
      'Ciclo completo de una NC: descripción, corrección, análisis de causa, acción correctiva, verificación de eficacia'
    ],
    isoRefs: ['14001:4', '14001:5', '14001:6', '14001:7', '14001:8', '14001:9', '14001:10', '19011:5', '19011:6', '19011:7'],
    legalRefs: ['ley-28611', 'ley-29325'],
    riesgoAuditoria:
      'Un auditor interno que audita su propio proceso rompe el principio de independencia (ISO 19011 §4.e) y anula el valor de la auditoría. En empresas pequeñas la salida legítima es auditoría cruzada entre áreas o auditor externo contratado, nunca autoauditoría.'
  }
];

export const RUTA_PROFESIONAL = [
  {
    etapa: 1,
    titulo: 'Base normativa y de gestión',
    descripcion: 'Programa de Especialización SSOMA (152 h) — Universidad Continental.',
    entrega: 'Certificado de especialista + 2 certificados de interpretación ISO (24 h c/u)',
    nivel: 'Formación',
    estado: 'en-curso'
  },
  {
    etapa: 2,
    titulo: 'Auditor Interno',
    descripcion: 'Curso de Auditor Interno ISO 45001 / ISO 14001 (16–24 h). Habilita para el programa de auditorías internas de la propia organización (§9.2).',
    entrega: 'Certificado de auditor interno emitido por organismo de certificación o casa formadora',
    nivel: 'Primera parte',
    estado: 'siguiente'
  },
  {
    etapa: 3,
    titulo: 'Auditor Líder / Lead Auditor (40 h, CQI/IRCA)',
    descripcion: 'Curso certificado CQI/IRCA de 40 h con examen y evaluación continua. El certificado del curso satisface el requisito FORMATIVO para postular al registro IRCA.',
    entrega: 'Certificado de curso CQI/IRCA (validez típica de 5 años para efectos de postulación)',
    nivel: 'Tercera parte — formación',
    estado: 'objetivo'
  },
  {
    etapa: 4,
    titulo: 'Registro profesional CQI/IRCA',
    descripcion: 'Solicitud individual ante CQI/IRCA acreditando: curso aprobado + experiencia laboral + experiencia de auditoría (auditorías completas registradas en días y en calidad de miembro del equipo) + desarrollo profesional continuo.',
    entrega: 'Grado IRCA: Provisional Auditor → Auditor → Lead Auditor → Principal Auditor',
    nivel: 'Registro profesional internacional',
    estado: 'meta'
  },
  {
    etapa: 5,
    titulo: 'Auditor de organismo de certificación',
    descripcion: 'Incorporación a un organismo acreditado bajo ISO/IEC 17021-1. Requiere calificación técnica por código IAF/NACE del sector y testificación en campo.',
    entrega: 'Auditor calificado por esquema y sector ante el organismo de acreditación (INACAL-DA en Perú)',
    nivel: 'Ejercicio profesional',
    estado: 'meta'
  }
];

/** Distribución de horas verificada contra el brochure. */
export const DISTRIBUCION_HORAS = {
  total: 152,
  declaradasBrochure: 48, // 24 h ISO 45001 + 24 h ISO 14001
  prorrateadas: 104,
  nota:
    'El brochure declara 152 horas lectivas totales y especifica 24 h para cada certificación de interpretación ISO. La asignación horaria de los 6 módulos restantes es una distribución de referencia construida para este material de estudio; confirmar con la malla oficial al momento de la matrícula.'
};
