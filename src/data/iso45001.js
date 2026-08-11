/**
 * iso45001.js — Interpretación cláusula por cláusula de ISO 45001:2018
 * escrita desde el asiento del auditor líder, no del alumno.
 *
 * NOTA DE DERECHOS: el texto de la norma ISO está protegido por derechos de autor.
 * Aquí NO se reproduce la norma: se parafrasea la intención de cada requisito y se
 * añade la interpretación auditora, la evidencia objetiva y las preguntas de campo.
 * Para el texto oficial, adquirir la norma en ISO o en INACAL.
 *
 * Estructura de Alto Nivel (Anexo SL / Apéndice 2 de las Directivas ISO):
 * 4 Contexto · 5 Liderazgo · 6 Planificación · 7 Apoyo · 8 Operación
 * 9 Evaluación del desempeño · 10 Mejora
 */

export const META_45001 = {
  norma: 'ISO 45001:2018',
  titulo: 'Sistemas de gestión de la seguridad y salud en el trabajo — Requisitos con orientación para su uso',
  publicacion: '12 de marzo de 2018',
  sustituye: 'OHSAS 18001:2007 (periodo de migración cerrado el 30 de septiembre de 2021)',
  estructura: 'Anexo SL — Estructura de Alto Nivel, idéntica en índice a ISO 9001:2015 e ISO 14001:2015',
  clausulasRequisito: '4 a 10 (las cláusulas 1, 2 y 3 no contienen requisitos auditables)',
  exclusiones: 'NO se admiten exclusiones de requisitos. A diferencia de ISO 9001:2015 §4.3, ISO 45001 no contempla la no aplicabilidad.',
  compraOficial: 'https://www.iso.org/standard/63787.html',
  compraPeru: 'https://www.inacal.gob.pe/',
  cambiosClaveVsOhsas: [
    'Contexto de la organización y partes interesadas (nuevo, cláusula 4)',
    'Liderazgo indelegable de la alta dirección; desaparece el "representante de la dirección" como figura obligatoria',
    'Consulta y participación de los trabajadores como requisito explícito y detallado (§5.4)',
    'Riesgos y oportunidades del sistema, además de los riesgos para la SST (§6.1)',
    'Gestión del cambio como requisito propio (§8.1.3)',
    'Compras, contratistas y contratación externa desagregados (§8.1.4)',
    '"Información documentada" sustituye a "documentos y registros"'
  ]
};

/**
 * Cada cláusula:
 *  id, num, titulo, tipo (requisito|marco), resumen (paráfrasis interpretativa),
 *  intencion (por qué existe), evidencia[], preguntas[] (guion de auditoría),
 *  hallazgos[] (con severidad sugerida), legal[] (correlación peruana),
 *  trampa (el error clásico), nivel (1|2|3 profundidad)
 */
export const CLAUSULAS_45001 = [
  // ───────────────────────────── 4. CONTEXTO ─────────────────────────────
  {
    id: '45001:4',
    num: '4',
    titulo: 'Contexto de la organización',
    tipo: 'marco',
    color: '#6D28D9',
    resumen: 'Obliga a mirar hacia afuera antes de diseñar el sistema: qué cuestiones internas y externas afectan la SST, quién tiene interés legítimo, hasta dónde llega el sistema y cómo se articula.',
    intencion: 'Evitar sistemas de gestión "de plantilla". Si el contexto no está entendido, el SGSST protege riesgos que no existen e ignora los que sí.',
    nivel: 1
  },
  {
    id: '45001:4.1',
    num: '4.1',
    titulo: 'Comprensión de la organización y de su contexto',
    tipo: 'requisito',
    padre: '45001:4',
    color: '#6D28D9',
    resumen: 'Determinar las cuestiones externas e internas pertinentes al propósito de la organización que afectan su capacidad de lograr los resultados previstos del SGSST.',
    intencion: 'Anclar el sistema a la realidad del negocio: sector, tecnología, cultura, clima laboral, cadena de suministro, marco regulatorio, comunidad.',
    evidencia: [
      'Análisis de contexto documentado (FODA, PESTEL, mapa de riesgos estratégico) con fecha y responsable',
      'Evidencia de revisión periódica del contexto (mínimo anual o ante cambios significativos)',
      'Trazabilidad: cuestión identificada → riesgo/oportunidad → acción en §6.1.4'
    ],
    preguntas: [
      '¿Qué cuestiones externas afectan hoy su capacidad de gestionar la SST y cómo lo determinaron?',
      'Muéstreme cómo una cuestión del contexto se convirtió en una acción concreta del sistema.',
      '¿Cuándo revisaron el contexto por última vez y qué cambió respecto a la versión anterior?',
      'La empresa abrió una operación nueva el año pasado, ¿cómo se reflejó eso en el análisis de contexto?'
    ],
    hallazgos: [
      { texto: 'Análisis de contexto genérico, idéntico a plantilla de consultora, sin referencia a los procesos ni a los peligros reales.', severidad: 'NC menor' },
      { texto: 'Contexto documentado pero sin ninguna conexión con los riesgos y oportunidades de §6.1.2.2.', severidad: 'NC menor' },
      { texto: 'No existe determinación del contexto.', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783'],
    trampa: 'La norma no exige que el análisis de contexto sea información documentada. Pero si no está documentado, el auditor solo podrá evaluarlo por entrevista, y en la práctica la organización no podrá demostrar la revisión. Documentarlo es una decisión de defensa, no un requisito literal.',
    nivel: 2
  },
  {
    id: '45001:4.2',
    num: '4.2',
    titulo: 'Comprensión de las necesidades y expectativas de los trabajadores y de otras partes interesadas',
    tipo: 'requisito',
    padre: '45001:4',
    color: '#6D28D9',
    resumen: 'Identificar a los trabajadores y demás partes interesadas pertinentes, sus necesidades y expectativas, y cuáles de ellas se convierten en requisitos legales u otros requisitos.',
    intencion: 'Los trabajadores están nombrados primero y por separado: en ISO 45001 no son "una parte interesada más", son el sujeto protegido del sistema.',
    evidencia: [
      'Matriz de partes interesadas: quién, qué necesita/espera, si es requisito legal, si se adopta como requisito propio, cómo se monitorea',
      'Vínculo explícito con la matriz de requisitos legales de §6.1.3',
      'Inclusión de contratistas, proveedores, visitantes, comunidad, SUNAFIL, EsSalud, sindicato y CSST'
    ],
    preguntas: [
      '¿Quiénes son sus partes interesadas pertinentes y por qué esas y no otras?',
      '¿Qué expectativa de una parte interesada adoptaron voluntariamente como requisito y dónde se ve?',
      '¿Cómo identificaron las necesidades de los trabajadores no directivos, incluidos los contratistas?'
    ],
    hallazgos: [
      { texto: 'La matriz de partes interesadas omite a los contratistas permanentes en planta, pese a que representan el 40 % de la dotación.', severidad: 'NC menor' },
      { texto: 'Se listan partes interesadas sin identificar sus necesidades ni determinar cuáles se convierten en requisitos.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: 'Confundir "partes interesadas pertinentes" con "todas las partes interesadas imaginables". Una matriz de 60 filas sin criterio de pertinencia es tan débil como una de 3.',
    nivel: 2
  },
  {
    id: '45001:4.3',
    num: '4.3',
    titulo: 'Determinación del alcance del sistema de gestión de la SST',
    tipo: 'requisito',
    padre: '45001:4',
    color: '#6D28D9',
    resumen: 'Definir los límites y la aplicabilidad del SGSST considerando el contexto (4.1), las partes interesadas (4.2) y las actividades relacionadas con el trabajo, planificadas o realizadas. Debe estar disponible como información documentada.',
    intencion: 'Impedir que la organización recorte el sistema para esconder las áreas de mayor riesgo.',
    evidencia: [
      'Declaración de alcance documentada, con sedes, procesos, actividades y personas cubiertas',
      'Coherencia entre el alcance declarado y el certificado, la nómina y los planos de las instalaciones',
      'Justificación de cualquier sede o actividad no incluida'
    ],
    preguntas: [
      'Muéstreme el alcance documentado. ¿Incluye la planta de Arequipa? Si no, ¿por qué?',
      '¿El alcance cubre a los trabajadores de la contratista de mantenimiento que operan dentro del área?',
      '¿Está el alcance disponible para las partes interesadas?'
    ],
    hallazgos: [
      { texto: 'El alcance excluye un almacén donde se manipulan sustancias peligrosas bajo control de la organización.', severidad: 'NC mayor' },
      { texto: 'El alcance no está disponible como información documentada.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783'],
    trampa: 'ISO 45001 no permite excluir REQUISITOS, pero sí delimitar el alcance por sedes/actividades. La línea es fina: se puede dejar fuera una sede; no se puede dejar fuera la cláusula 8.1.2.',
    nivel: 2
  },
  {
    id: '45001:4.4',
    num: '4.4',
    titulo: 'Sistema de gestión de la SST',
    tipo: 'requisito',
    padre: '45001:4',
    color: '#6D28D9',
    resumen: 'Establecer, implementar, mantener y mejorar continuamente el SGSST, incluidos los procesos necesarios y sus interacciones.',
    intencion: 'Exigir enfoque a procesos: no una carpeta de documentos, sino un conjunto de procesos con entradas, salidas, dueños e interacciones.',
    evidencia: ['Mapa de procesos del SGSST con interacciones', 'Caracterización de procesos con indicadores', 'Matriz de correlación cláusula ↔ proceso ↔ documento ↔ dueño'],
    preguntas: ['¿Cuáles son los procesos de su SGSST y cómo interactúan?', '¿Quién es el dueño del proceso de investigación de incidentes y qué indicador lo mide?'],
    hallazgos: [{ texto: 'El sistema existe como conjunto de documentos, sin procesos definidos ni interacciones establecidas.', severidad: 'NC menor' }],
    legal: ['ley-29783'],
    trampa: 'La cláusula 4.4 es la que sostiene la NC mayor de "sistema no implementado" cuando fallan varios procesos a la vez.',
    nivel: 3
  },

  // ───────────────────────────── 5. LIDERAZGO ─────────────────────────────
  {
    id: '45001:5',
    num: '5',
    titulo: 'Liderazgo y participación de los trabajadores',
    tipo: 'marco',
    color: '#DC2626',
    resumen: 'La cláusula que diferencia a ISO 45001 de OHSAS 18001. El liderazgo es indelegable y la participación de los trabajadores es un requisito con contenido específico y verificable.',
    intencion: 'Cerrar la puerta al SGSST delegado íntegramente al jefe de seguridad y desconocido por la gerencia.',
    nivel: 1
  },
  {
    id: '45001:5.1',
    num: '5.1',
    titulo: 'Liderazgo y compromiso',
    tipo: 'requisito',
    padre: '45001:5',
    color: '#DC2626',
    resumen: 'La alta dirección debe demostrar liderazgo y compromiso: asumir la responsabilidad de la prevención de lesiones y deterioro de la salud, proveer lugares de trabajo seguros, asegurar recursos, integrar el SGSST en los procesos de negocio, desarrollar una cultura que apoye el sistema, proteger a los trabajadores de represalias al reportar, y apoyar al comité de SST.',
    intencion: 'Convertir el compromiso en conductas observables y auditables, no en una declaración.',
    evidencia: [
      'Actas de comité de gerencia donde SST es punto de agenda con decisiones y presupuesto',
      'Presupuesto SSOMA aprobado y su ejecución',
      'Participación documentada de la alta dirección en recorridos, comités e investigaciones de eventos graves',
      'Política y procedimiento antirrepresalias con evidencia de casos gestionados',
      'Objetivos SST en la evaluación de desempeño de gerentes de línea'
    ],
    preguntas: [
      'Sr. Gerente General, ¿cuáles son los tres riesgos críticos de esta operación y qué decisión tomó usted sobre ellos este año?',
      '¿Cómo se asegura de que el SGSST esté integrado en los procesos de negocio y no sea un sistema paralelo?',
      '¿Qué mecanismo protege a un trabajador que reporta un peligro contra represalias, y ha sido usado?',
      'Muéstreme el presupuesto de SST del año y su ejecución real.'
    ],
    hallazgos: [
      { texto: 'La alta dirección no puede describir los riesgos críticos de SST ni los objetivos del sistema; el SGSST está íntegramente delegado en el jefe SSOMA.', severidad: 'NC mayor' },
      { texto: 'No existe mecanismo de protección contra represalias por reportar peligros.', severidad: 'NC menor' },
      { texto: 'El presupuesto de SST fue aprobado pero ejecutado al 22 %, con controles de riesgo alto postergados.', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: 'ISO 45001 eliminó la figura obligatoria del "representante de la dirección". Si la organización mantiene un representante, está bien; pero si la alta dirección lo usa como escudo para no responder, el hallazgo es contra §5.1.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:5.2',
    num: '5.2',
    titulo: 'Política de la SST',
    tipo: 'requisito',
    padre: '45001:5',
    color: '#DC2626',
    resumen: 'La alta dirección debe establecer una política que incluya al menos cinco compromisos: (a) proporcionar condiciones de trabajo seguras y saludables para la prevención de lesiones y deterioro de la salud, apropiada al propósito, tamaño, contexto y naturaleza específica de los riesgos y oportunidades; (b) proporcionar un marco de referencia para los objetivos; (c) cumplir los requisitos legales y otros requisitos; (d) eliminar los peligros y reducir los riesgos para la SST; (e) mejorar continuamente el SGSST; y (f) la consulta y participación de los trabajadores y sus representantes.',
    intencion: 'La política es el contrato público del sistema. Cada compromiso es auditable por separado.',
    evidencia: [
      'Política documentada, disponible, comunicada dentro de la organización y accesible a las partes interesadas',
      'Los 6 compromisos identificables uno a uno en el texto',
      'Evidencia de difusión y de comprensión (no solo publicación)',
      'Firma de la máxima autoridad y fecha (exigencia adicional del art. 22 de la Ley 29783)'
    ],
    preguntas: [
      'Señale en el texto de la política dónde está el compromiso de eliminar peligros y reducir riesgos.',
      '¿Dónde está el compromiso de consulta y participación de los trabajadores?',
      'Operador, ¿qué dice la política de SST de su empresa y qué significa para su trabajo?',
      '¿Cómo se hace accesible la política a las partes interesadas externas?'
    ],
    hallazgos: [
      { texto: 'La política omite el compromiso de consulta y participación de los trabajadores (§5.2.f).', severidad: 'NC menor' },
      { texto: 'La política está publicada pero 4 de 6 trabajadores entrevistados desconocen su contenido y cómo aplica a su puesto.', severidad: 'NC menor' },
      { texto: 'La política no está firmada por la máxima autoridad ni fechada (incumple además el art. 22 de la Ley 29783).', severidad: 'NC menor + hallazgo legal' }
    ],
    legal: ['ley-29783'],
    trampa: 'La política que dice "cumplir la legislación aplicable" y nada más es insuficiente: faltan los compromisos de eliminar peligros/reducir riesgos y de consulta y participación, que son específicos de ISO 45001 y no existían en OHSAS 18001.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:5.3',
    num: '5.3',
    titulo: 'Roles, responsabilidades y autoridades en la organización',
    tipo: 'requisito',
    padre: '45001:5',
    color: '#DC2626',
    resumen: 'La alta dirección debe asegurar que las responsabilidades y autoridades para los roles pertinentes se asignen y comuniquen, y se mantengan como información documentada. Los trabajadores de cada nivel asumen responsabilidad por los aspectos del SGSST sobre los que tienen control.',
    intencion: 'La SST es responsabilidad de línea, no del área de seguridad. La cláusula obliga a repartirla.',
    evidencia: ['Descripciones de puesto con responsabilidades de SST', 'Organigrama del SGSST', 'Matriz RACI de procesos críticos', 'Evidencia de comunicación de los roles'],
    preguntas: [
      'Supervisor de producción, ¿cuál es su responsabilidad formal en el SGSST?',
      '¿Dónde está documentada la responsabilidad del jefe de compras en la selección de contratistas?',
      '¿Quién tiene autoridad para detener un trabajo por riesgo inminente y está formalmente asignada?'
    ],
    hallazgos: [
      { texto: 'Las responsabilidades de SST solo están documentadas para el área SSOMA; las jefaturas de línea no tienen responsabilidad asignada.', severidad: 'NC menor' },
      { texto: 'La autoridad de parada de trabajo (stop work authority) se declara en charlas pero no está formalmente asignada ni comunicada.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: 'Una matriz de responsabilidades firmada pero desconocida por sus titulares es evidencia de comunicación fallida, no de cumplimiento. Siempre triangular documento + entrevista.',
    nivel: 2
  },
  {
    id: '45001:5.4',
    num: '5.4',
    titulo: 'Consulta y participación de los trabajadores',
    tipo: 'requisito',
    padre: '45001:5',
    color: '#DC2626',
    resumen: 'Establecer procesos para la consulta y la participación de los trabajadores en todos los niveles y funciones, incluidos los no directivos. Eliminar obstáculos o barreras (idioma, alfabetización, represalias, costo, tiempo). La norma lista expresamente en qué temas hay que CONSULTAR y en cuáles hay que hacer PARTICIPAR.',
    intencion: 'Distinguir consulta (buscar opiniones antes de decidir) de participación (involucrar en la toma de decisiones). Son verbos distintos con listas distintas.',
    detalleClave: {
      consultar: [
        'Determinación de las necesidades y expectativas de las partes interesadas',
        'Establecimiento de la política',
        'Asignación de roles, responsabilidades y autoridades',
        'Cómo cumplir los requisitos legales y otros requisitos',
        'Establecimiento de objetivos de SST y planificación para lograrlos',
        'Determinación de controles aplicables a contratación externa, compras y contratistas',
        'Determinación de qué necesita seguimiento, medición y evaluación',
        'Planificación, establecimiento, implementación y mantenimiento del programa de auditoría',
        'Aseguramiento de la mejora continua'
      ],
      participar: [
        'Determinación de los mecanismos de consulta y participación',
        'Identificación de peligros y evaluación de riesgos y oportunidades',
        'Determinación de acciones para eliminar peligros y reducir riesgos',
        'Determinación de los requisitos de competencia, necesidades de formación, formación y evaluación de la formación',
        'Determinación de qué se necesita comunicar y cómo',
        'Determinación de medidas de control y su implementación y uso eficaces',
        'Investigación de incidentes y no conformidades y determinación de acciones correctivas'
      ]
    },
    evidencia: [
      'Actas del CSST con temas de consulta y decisiones',
      'IPERC firmado por trabajadores del puesto evaluado',
      'Registros de investigación de incidentes con participación de trabajadores',
      'Encuestas, buzones, comités de mejora, reuniones de preturno con registro',
      'Evidencia de eliminación de barreras: material en idioma local, horarios dentro de jornada, sin costo'
    ],
    preguntas: [
      'Muéstreme un caso concreto donde la opinión de un trabajador no directivo cambió una decisión del sistema.',
      'Operador, ¿participó usted en la evaluación de riesgos de su puesto? ¿Cuándo y cómo?',
      '¿Qué barreras identificaron para la participación y qué hicieron con ellas?',
      '¿Fueron consultados los trabajadores sobre el programa de auditoría interna?'
    ],
    hallazgos: [
      { texto: 'El IPERC de las áreas de producción fue elaborado exclusivamente por el área SSOMA y una consultora; no hay evidencia de participación de los trabajadores de los puestos evaluados.', severidad: 'NC mayor' },
      { texto: 'Existe CSST pero no hay evidencia de consulta a los trabajadores sobre el establecimiento de los objetivos de SST.', severidad: 'NC menor' },
      { texto: 'El material de consulta está solo en español en una operación con 30 % de trabajadores quechuahablantes con baja alfabetización en castellano; no se identificó esa barrera.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr', 'ley-31246'],
    trampa: 'Tener CSST no equivale a cumplir §5.4. El CSST es un mecanismo entre varios, y su existencia no prueba la consulta y participación en TODOS los temas listados por la norma. Este es probablemente el hallazgo más frecuente en certificaciones ISO 45001 en el Perú.',
    nivel: 2,
    destacado: true
  },

  // ───────────────────────────── 6. PLANIFICACIÓN ─────────────────────────────
  {
    id: '45001:6',
    num: '6',
    titulo: 'Planificación',
    tipo: 'marco',
    color: '#EA580C',
    resumen: 'El "Planificar" del PHVA. Riesgos y oportunidades, requisitos legales, objetivos y planificación de cambios.',
    intencion: 'Que las acciones del sistema deriven de un análisis, no de la costumbre.',
    nivel: 1
  },
  {
    id: '45001:6.1.1',
    num: '6.1.1',
    titulo: 'Generalidades — Acciones para abordar riesgos y oportunidades',
    tipo: 'requisito',
    padre: '45001:6',
    color: '#EA580C',
    resumen: 'Al planificar el SGSST, considerar el contexto (4.1), las partes interesadas (4.2) y el alcance (4.3), y determinar los riesgos y oportunidades que es necesario abordar para asegurar los resultados previstos, prevenir efectos no deseados y lograr la mejora continua.',
    intencion: 'Introducir el pensamiento basado en riesgos a nivel de SISTEMA, además del riesgo para la SST a nivel de tarea.',
    evidencia: ['Matriz de riesgos y oportunidades del sistema (distinta del IPERC)', 'Registro de peligros, riesgos SST, riesgos del sistema y oportunidades'],
    preguntas: ['¿Cómo distinguen un riesgo para la SST de un riesgo para el sistema de gestión?', 'Deme un ejemplo de oportunidad de SST identificada y qué hicieron con ella.'],
    hallazgos: [{ texto: 'Solo existe IPERC; no se determinaron riesgos ni oportunidades del sistema de gestión.', severidad: 'NC menor' }],
    legal: ['ds-005-2012-tr'],
    trampa: 'Confundir "riesgo para la SST" (probabilidad × severidad de un daño a personas) con "riesgo del sistema" (por ejemplo, rotación del personal competente, obsolescencia normativa, dependencia de un solo proveedor de EPP).',
    nivel: 2
  },
  {
    id: '45001:6.1.2',
    num: '6.1.2',
    titulo: 'Identificación de peligros y evaluación de los riesgos y oportunidades',
    tipo: 'requisito',
    padre: '45001:6',
    color: '#EA580C',
    resumen: 'Proceso continuo y proactivo de identificación de peligros que considere: cómo se organiza el trabajo, factores sociales (carga de trabajo, horarios, victimización, acoso, intimidación), liderazgo y cultura; actividades y situaciones rutinarias y no rutinarias; incidentes pasados internos y externos; situaciones de emergencia; personas (incluidos trabajadores, contratistas, visitantes y personas cuyo lugar de trabajo no está bajo control de la organización); cambios reales o propuestos; cambios en el conocimiento sobre los peligros; y diseño de áreas, procesos, instalaciones, maquinaria, procedimientos y organización del trabajo.',
    intencion: 'Ampliar la identificación de peligros más allá de lo físico: la norma incorpora expresamente los factores psicosociales y organizacionales.',
    evidencia: [
      'IPERC vigente por puesto/proceso, con metodología declarada y aplicada consistentemente',
      'Evidencia de identificación de peligros psicosociales (carga de trabajo, jornadas, acoso)',
      'Consideración de situaciones no rutinarias y de emergencia',
      'Registro de competencia del equipo evaluador',
      'Evidencia de actualización tras incidentes, cambios y nuevos conocimientos'
    ],
    preguntas: [
      'Muéstreme dónde se identificaron peligros psicosociales y qué controles derivaron.',
      '¿Cómo se identificaron los peligros de las actividades no rutinarias, por ejemplo la parada de planta?',
      'Este incidente de marzo, ¿generó actualización del IPERC? Muéstreme la versión anterior y la actual.',
      '¿Se consideraron los peligros para los visitantes y para el personal de la contratista de limpieza?'
    ],
    hallazgos: [
      { texto: 'El IPERC no considera factores psicosociales ni de organización del trabajo, pese a que el monitoreo de riesgo psicosocial arrojó nivel alto en dos áreas.', severidad: 'NC menor' },
      { texto: 'El IPERC no fue actualizado tras el cambio de proceso de la línea 3, ejecutado hace 7 meses.', severidad: 'NC mayor' },
      { texto: 'La metodología declarada es la del Anexo 3 de la R.M. 050-2013-TR, pero la matriz aplica una escala 5×5 distinta sin justificación ni criterios documentados.', severidad: 'NC menor' }
    ],
    legal: ['ds-005-2012-tr', 'rm-050-2013-tr', 'ds-024-2016-em', 'rm-375-2008-tr'],
    trampa: 'La palabra clave es "continuo y proactivo". Un IPERC actualizado una vez al año, en la misma semana de la auditoría, contradice literalmente el requisito.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:6.1.3',
    num: '6.1.3',
    titulo: 'Determinación de los requisitos legales y otros requisitos',
    tipo: 'requisito',
    padre: '45001:6',
    color: '#EA580C',
    resumen: 'Establecer, implementar y mantener procesos para determinar y tener acceso a los requisitos legales y otros requisitos aplicables, determinar cómo aplican y qué se necesita comunicar, y tenerlos en cuenta al establecer, implementar, mantener y mejorar el SGSST. Mantener y conservar información documentada sobre ellos y asegurar su actualización.',
    intencion: 'Que el cumplimiento legal sea un proceso vivo, no una carpeta.',
    evidencia: [
      'Matriz de requisitos legales y otros requisitos: norma, artículo, obligación concreta, cómo aplica, área responsable, evidencia de cumplimiento, estado',
      'Mecanismo de vigilancia normativa (suscripción, asesor legal, alerta) con evidencia de operación',
      'Evidencia de comunicación de los requisitos a quienes deben cumplirlos',
      'Evaluación periódica del cumplimiento legal (§9.1.2) derivada de esta matriz'
    ],
    preguntas: [
      'Muéstreme su matriz legal. ¿Cuándo fue su última actualización y qué norma nueva incorporaron?',
      '¿Cómo se enteran de que una norma cambió?',
      'Esta fila dice "D.S. 009-2005-TR". ¿Está vigente esa norma?',
      '¿Cómo comunicaron a los supervisores el requisito de las 4 capacitaciones anuales?'
    ],
    hallazgos: [
      { texto: 'La matriz de requisitos legales cita el D.S. 009-2005-TR y la Ley 27314, ambas derogadas; no incorpora la Ley 31246 (2021).', severidad: 'NC mayor' },
      { texto: 'La matriz lista normas pero no identifica la obligación concreta, el responsable ni la evidencia de cumplimiento.', severidad: 'NC menor' },
      { texto: 'No existe evidencia del proceso de actualización: la matriz tiene la misma fecha desde hace 3 años.', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr', 'ds-019-2006-tr', 'ley-28806'],
    trampa: '"Otros requisitos" incluye compromisos voluntarios: convenios colectivos, requisitos de clientes corporativos, estándares del grupo, códigos sectoriales. Un auditor experimentado pide el convenio colectivo y busca cláusulas de SST no reflejadas en la matriz.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:6.1.4',
    num: '6.1.4',
    titulo: 'Planificación de acciones',
    tipo: 'requisito',
    padre: '45001:6',
    color: '#EA580C',
    resumen: 'Planificar acciones para abordar los riesgos y oportunidades, los requisitos legales y otros requisitos, y la preparación y respuesta ante emergencias; integrarlas en los procesos del SGSST o en otros procesos de negocio; y evaluar su eficacia. Al planificar, considerar la jerarquía de controles y las salidas del SGSST.',
    intencion: 'Cerrar el bucle: identificar sin planificar no sirve.',
    evidencia: ['Plan de acción con responsable, plazo, recurso e indicador de eficacia', 'Evidencia de evaluación de la eficacia de las acciones cerradas'],
    preguntas: ['¿Cómo evaluaron que esta acción fue eficaz y no solo que fue ejecutada?'],
    hallazgos: [{ texto: 'Las acciones se marcan como "cerradas" al ejecutarse, sin evaluación de eficacia.', severidad: 'NC menor' }],
    legal: ['ds-005-2012-tr'],
    trampa: 'Ejecutado ≠ eficaz. La eficacia se prueba con datos posteriores (reducción del riesgo residual, ausencia de recurrencia, verificación en campo), no con la firma del responsable.',
    nivel: 3
  },
  {
    id: '45001:6.2',
    num: '6.2',
    titulo: 'Objetivos de la SST y planificación para lograrlos',
    tipo: 'requisito',
    padre: '45001:6',
    color: '#EA580C',
    resumen: 'Establecer objetivos en las funciones y niveles pertinentes: coherentes con la política, medibles o evaluables en desempeño, considerando requisitos aplicables, resultados de la evaluación de riesgos y oportunidades, resultados de la consulta a trabajadores. Deben ser objeto de seguimiento, comunicados y actualizados. Para cada objetivo hay que planificar: qué se hará, qué recursos, quién es responsable, cuándo finaliza, cómo se evalúan los resultados y cómo se integran a los procesos de negocio.',
    intencion: 'Objetivos con plan, no aspiraciones.',
    evidencia: [
      'Objetivos documentados con línea base, meta, plazo, responsable e indicador',
      'Programa/plan por objetivo con los 6 elementos de planificación',
      'Evidencia de comunicación y de seguimiento periódico',
      'Balance entre indicadores reactivos (IF, IS) y proactivos (% IPERC actualizado, cumplimiento de inspecciones, reportes de casi-accidentes)'
    ],
    preguntas: [
      '¿Cuál es su objetivo de SST más importante y cuál es su avance real hoy?',
      '¿Qué recursos se asignaron a este objetivo y quién responde por él?',
      '¿Los trabajadores fueron consultados en la definición de estos objetivos?',
      'Este objetivo dice "reducir accidentes en 10 %". ¿Respecto a qué línea base y con qué acciones?'
    ],
    hallazgos: [
      { texto: 'Los objetivos son declaraciones sin línea base ni meta cuantificada ("mejorar la cultura de seguridad").', severidad: 'NC menor' },
      { texto: 'Todos los objetivos son indicadores reactivos de accidentabilidad; no existe ningún indicador proactivo.', severidad: 'Oportunidad de mejora' },
      { texto: 'No hay evidencia de consulta a los trabajadores en el establecimiento de los objetivos (§6.2.1 en relación con §5.4).', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: '"Cero accidentes" como único objetivo es un hallazgo esperando ocurrir: no es medible en avance (solo binario a fin de año), no es evaluable durante el ciclo y desincentiva el reporte.',
    nivel: 2
  },

  // ───────────────────────────── 7. APOYO ─────────────────────────────
  {
    id: '45001:7',
    num: '7',
    titulo: 'Apoyo',
    tipo: 'marco',
    color: '#CA8A04',
    resumen: 'Recursos, competencia, toma de conciencia, comunicación e información documentada.',
    intencion: 'Sin apoyo, la planificación es literatura.',
    nivel: 1
  },
  {
    id: '45001:7.1',
    num: '7.1',
    titulo: 'Recursos',
    tipo: 'requisito',
    padre: '45001:7',
    color: '#CA8A04',
    resumen: 'Determinar y proporcionar los recursos necesarios para establecer, implementar, mantener y mejorar continuamente el SGSST.',
    intencion: 'Volver auditable la suficiencia de recursos: personas, infraestructura, tecnología y presupuesto.',
    evidencia: ['Presupuesto SST aprobado y ejecutado', 'Dotación del área SSOMA vs. carga de trabajo', 'Infraestructura y equipos de emergencia'],
    preguntas: ['¿Los recursos asignados son suficientes? ¿Cómo lo determinaron?', '¿Qué acción quedó sin ejecutar por falta de recursos este año?'],
    hallazgos: [{ texto: 'Controles de riesgos clasificados como importantes fueron postergados por restricción presupuestal, sin análisis de riesgo ni aprobación de la alta dirección.', severidad: 'NC mayor' }],
    legal: ['ley-29783'],
    trampa: 'La ausencia de recursos casi nunca se declara: se detecta cruzando el programa anual con su ejecución real.',
    nivel: 3
  },
  {
    id: '45001:7.2',
    num: '7.2',
    titulo: 'Competencia',
    tipo: 'requisito',
    padre: '45001:7',
    color: '#CA8A04',
    resumen: 'Determinar la competencia necesaria de los trabajadores que afecte o pueda afectar el desempeño de la SST; asegurarla sobre la base de educación, formación o experiencia; cuando sea aplicable tomar acciones para adquirirla y evaluar su eficacia; y conservar información documentada como evidencia.',
    intencion: 'Competencia ≠ capacitación. La formación es un medio; la competencia es el resultado demostrado.',
    evidencia: [
      'Matriz de competencias por puesto (educación + formación + experiencia + habilitaciones)',
      'Legajos con certificados, licencias y habilitaciones vigentes (operadores de equipos, riggers, electricistas, brigadistas)',
      'Evaluaciones de eficacia de la formación (no solo asistencia)',
      'Las 4 capacitaciones anuales del D.S. 005-2012-TR como piso legal, no como techo'
    ],
    preguntas: [
      '¿Cómo determinaron la competencia necesaria para el puesto de operador de puente grúa?',
      'Muéstreme la evaluación de eficacia de esta capacitación, no la lista de asistencia.',
      '¿Está vigente la habilitación del médico ocupacional? ¿Y la del capacitador de trabajos en altura?'
    ],
    hallazgos: [
      { texto: 'Se conservan listas de asistencia pero no existe evaluación de la eficacia de la formación.', severidad: 'NC menor' },
      { texto: 'Dos operadores de montacargas no cuentan con evidencia de competencia ni autorización interna vigente.', severidad: 'NC mayor' },
      { texto: 'La matriz de competencias no incluye a los trabajadores de contratistas que ejecutan trabajos de alto riesgo.', severidad: 'NC menor' }
    ],
    legal: ['ds-005-2012-tr', 'ds-024-2016-em', 'rm-312-2011-minsa'],
    trampa: 'Un certificado de asistencia no prueba competencia. Prueba presencia. La evidencia de competencia es una evaluación con criterio de aprobación, una observación de tarea o una acreditación externa.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:7.3',
    num: '7.3',
    titulo: 'Toma de conciencia',
    tipo: 'requisito',
    padre: '45001:7',
    color: '#CA8A04',
    resumen: 'Los trabajadores deben ser sensibilizados sobre la política y objetivos de SST, su contribución a la eficacia del sistema, las implicaciones de no cumplir, los incidentes y sus resultados, los peligros y riesgos que les conciernen, y —requisito distintivo— la capacidad de alejarse de situaciones de trabajo que consideren que presentan un peligro inminente y serio, y las disposiciones que los protegen de consecuencias indebidas por hacerlo.',
    intencion: 'El derecho a retirarse sin represalia es un requisito ISO, no solo una buena práctica.',
    evidencia: ['Campañas y registros de sensibilización', 'Procedimiento de derecho a rehusarse / parada de trabajo con evidencia de uso', 'Entrevistas a trabajadores'],
    preguntas: [
      'Operador, si usted considera que una tarea es peligrosa, ¿qué puede hacer? ¿Qué le pasaría si la detiene?',
      '¿Ha ocurrido que un trabajador detenga un trabajo? ¿Qué pasó después?'
    ],
    hallazgos: [
      { texto: 'Los trabajadores entrevistados desconocen su derecho a alejarse de situaciones de peligro inminente y temen consecuencias por detener un trabajo.', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: 'Esta es la pregunta que más rápido revela la cultura real. Si el trabajador titubea o dice "avisaría al supervisor y él decide", el requisito no está implementado, aunque exista el procedimiento firmado.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:7.4',
    num: '7.4',
    titulo: 'Comunicación',
    tipo: 'requisito',
    padre: '45001:7',
    color: '#CA8A04',
    resumen: 'Determinar las comunicaciones internas y externas pertinentes: qué comunicar, cuándo, a quién (niveles y funciones internas, contratistas y visitantes, otras partes interesadas), cómo comunicar y quién comunica. Considerar aspectos de diversidad (género, idioma, cultura, alfabetización, discapacidad). Asegurar que se consideren los puntos de vista de partes interesadas externas.',
    intencion: 'Comunicar no es publicar. La cláusula exige diseño del proceso y consideración de la diversidad.',
    evidencia: ['Matriz/plan de comunicaciones con las 5 preguntas (qué, cuándo, a quién, cómo, quién)', 'Evidencia de comunicación en formatos accesibles', 'Registro de comunicaciones externas recibidas y su tratamiento'],
    preguntas: ['Muéstreme su matriz de comunicación.', '¿Cómo comunican a un trabajador con baja alfabetización?', '¿Qué hicieron con el último reclamo de la comunidad vecina?'],
    hallazgos: [
      { texto: 'No se conservó evidencia del tratamiento de comunicaciones externas relacionadas con SST.', severidad: 'NC menor' },
      { texto: 'La matriz de comunicaciones no considera a los contratistas ni a los visitantes.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ley-31246'],
    trampa: 'Los aspectos de diversidad (idioma, alfabetización, discapacidad) son requisito explícito de ISO 45001 y una realidad operativa en el Perú: operaciones con población quechua o aimarahablante deben demostrarlo.',
    nivel: 3
  },
  {
    id: '45001:7.5',
    num: '7.5',
    titulo: 'Información documentada',
    tipo: 'requisito',
    padre: '45001:7',
    color: '#CA8A04',
    resumen: 'El SGSST debe incluir la información documentada requerida por la norma y la que la organización determine necesaria. Debe crearse y actualizarse con identificación, formato y revisión/aprobación adecuados, y controlarse: disponible y adecuada donde se necesita, y protegida (confidencialidad, uso indebido, pérdida de integridad).',
    intencion: 'Sustituye la vieja dupla "documentos y registros" por un concepto único con reglas de control.',
    evidencia: ['Listado maestro de información documentada', 'Control de versiones y de obsoletos', 'Control de acceso a información sensible de salud', 'Copias de respaldo y recuperación'],
    preguntas: [
      '¿Cómo evitan que se use un procedimiento obsoleto en campo?',
      'Este documento en el área tiene versión 2; el sistema muestra versión 4. Explíquemelo.',
      '¿Quién tiene acceso a los resultados médicos y con qué base?'
    ],
    hallazgos: [
      { texto: 'En el área de mantenimiento se encontró en uso el PETS versión 2, cuando la versión vigente es la 4 aprobada hace 5 meses.', severidad: 'NC mayor' },
      { texto: 'Los resultados de exámenes médicos ocupacionales están en una carpeta compartida accesible a todo el personal de RR. HH. (incumple además la Ley 26842 y la Ley 29733).', severidad: 'NC mayor + hallazgo legal' }
    ],
    legal: ['ds-005-2012-tr', 'ley-26842', 'ley-29733'],
    trampa: 'ISO 45001 no exige un "manual del sistema". Exigirlo o pedir procedimientos documentados que la norma no requiere es un error del auditor, no de la organización. Los únicos documentos explícitamente requeridos son los que la norma menciona con "mantener/conservar información documentada".',
    nivel: 2
  },

  // ───────────────────────────── 8. OPERACIÓN ─────────────────────────────
  {
    id: '45001:8',
    num: '8',
    titulo: 'Operación',
    tipo: 'marco',
    color: '#0891B2',
    resumen: 'El "Hacer" del PHVA. Control operacional, jerarquía de controles, gestión del cambio, compras y contratistas, y preparación y respuesta ante emergencias.',
    intencion: 'Donde el sistema toca el trabajo real.',
    nivel: 1
  },
  {
    id: '45001:8.1.1',
    num: '8.1.1',
    titulo: 'Planificación y control operacional — Generalidades',
    tipo: 'requisito',
    padre: '45001:8',
    color: '#0891B2',
    resumen: 'Planificar, implementar, controlar y mantener los procesos necesarios: estableciendo criterios, implementando el control conforme a los criterios, manteniendo información documentada, y adaptando el trabajo a los trabajadores. En lugares de trabajo con múltiples empleadores, coordinar las partes pertinentes del SGSST.',
    intencion: '"Adaptar el trabajo a los trabajadores" es ergonomía elevada a requisito de sistema.',
    evidencia: ['Procedimientos/PETS/estándares con criterios operacionales', 'Evidencia de coordinación con otros empleadores en el mismo lugar de trabajo', 'Estudios ergonómicos con acciones implementadas'],
    preguntas: ['¿Cómo coordinan la SST con las tres contratistas que trabajan simultáneamente en la planta?', '¿Qué cambios hicieron para adaptar el puesto al trabajador y no al revés?'],
    hallazgos: [{ texto: 'No existe mecanismo formal de coordinación de SST entre los cuatro empleadores que operan simultáneamente en el mismo lugar de trabajo.', severidad: 'NC mayor' }],
    legal: ['ley-29783', 'ds-005-2012-tr', 'rm-375-2008-tr', 'ds-011-2019-tr'],
    trampa: 'El art. 68 de la Ley 29783 impone al empleador principal verificar la SST de contratistas: aquí ISO y ley peruana coinciden exactamente.',
    nivel: 2
  },
  {
    id: '45001:8.1.2',
    num: '8.1.2',
    titulo: 'Eliminar peligros y reducir riesgos para la SST — Jerarquía de controles',
    tipo: 'requisito',
    padre: '45001:8',
    color: '#0891B2',
    resumen: 'Establecer procesos para eliminar peligros y reducir riesgos usando la jerarquía en este orden: (a) eliminar el peligro; (b) sustituir por procesos, operaciones, materiales o equipos menos peligrosos; (c) utilizar controles de ingeniería y reorganización del trabajo; (d) utilizar controles administrativos, incluida la formación; (e) utilizar equipo de protección personal adecuado.',
    intencion: 'Ordenar la toma de decisiones sobre controles. El orden es normativo, no sugerido.',
    detalleClave: {
      jerarquia: [
        { nivel: 1, control: 'Eliminación', eficacia: 'Máxima', ejemplo: 'Suprimir la tarea de trabajo en altura mediante prefabricación a nivel de piso.', dependeDelHumano: 'No', color: '#059669' },
        { nivel: 2, control: 'Sustitución', eficacia: 'Muy alta', ejemplo: 'Reemplazar un solvente cancerígeno por uno de base acuosa.', dependeDelHumano: 'No', color: '#65A30D' },
        { nivel: 3, control: 'Ingeniería y reorganización del trabajo', eficacia: 'Alta', ejemplo: 'Guardas fijas, ventilación por extracción localizada, enclavamientos, rotación de puestos para reducir exposición.', dependeDelHumano: 'Parcialmente', color: '#CA8A04' },
        { nivel: 4, control: 'Administrativos', eficacia: 'Media-baja', ejemplo: 'Procedimientos, permisos de trabajo, señalización, capacitación, supervisión.', dependeDelHumano: 'Sí', color: '#EA580C' },
        { nivel: 5, control: 'Equipo de Protección Personal', eficacia: 'Última barrera', ejemplo: 'Arnés, respirador, protección auditiva.', dependeDelHumano: 'Totalmente', color: '#DC2626' }
      ]
    },
    evidencia: [
      'IPERC que evidencia el análisis de los cinco niveles antes de llegar a EPP',
      'Registros de decisiones de ingeniería (proyectos, órdenes de compra, planos)',
      'Justificación documentada cuando no es viable un control superior'
    ],
    preguntas: [
      'Para este riesgo alto el control es "uso de EPP y capacitación". ¿Qué análisis hicieron de eliminación, sustitución e ingeniería?',
      'Muéstreme un caso donde eliminaron un peligro en lugar de controlarlo.',
      '¿Quién aprueba que se descarte un control de ingeniería por costo?'
    ],
    hallazgos: [
      { texto: 'Para 12 de 15 riesgos clasificados como importantes, el único control determinado es EPP más capacitación, sin evidencia de haber evaluado los niveles superiores de la jerarquía.', severidad: 'NC mayor' },
      { texto: 'Se implementó una guarda de ingeniería pero se retira habitualmente en producción sin control ni autorización.', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr', 'ley-31246', 'ds-024-2016-em'],
    trampa: 'La jerarquía se audita en la MATRIZ y en el CAMPO. Una matriz impecable con guardas retiradas en la línea es peor que una matriz débil: demuestra que el sistema documental y la operación viven separados.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:8.1.3',
    num: '8.1.3',
    titulo: 'Gestión del cambio',
    tipo: 'requisito',
    padre: '45001:8',
    color: '#0891B2',
    resumen: 'Establecer procesos para la implementación y el control de los cambios planificados temporales y permanentes que impacten en el desempeño de la SST: nuevos productos, servicios, procesos o su modificación; cambios en requisitos legales; cambios en el conocimiento sobre peligros; y desarrollos en conocimiento y tecnología. Revisar las consecuencias de los cambios no previstos y tomar acciones para mitigar efectos adversos.',
    intencion: 'La mayoría de los accidentes graves ocurre durante o después de un cambio no gestionado.',
    evidencia: [
      'Procedimiento de gestión del cambio (MOC) con disparadores definidos',
      'Registros de MOC con evaluación de riesgos previa, controles, comunicación y cierre',
      'Evidencia de revisión de cambios no previstos'
    ],
    preguntas: [
      '¿Qué cambios hubo en los últimos 12 meses y dónde está el MOC de cada uno?',
      'Cambió el proveedor del insumo químico principal. ¿Se gestionó como cambio? ¿Se actualizó la hoja de datos de seguridad y el IPERC?',
      'La Ley 31246 modificó requisitos de EPP. ¿Se gestionó como cambio en requisitos legales?'
    ],
    hallazgos: [
      { texto: 'Se instaló una nueva línea de envasado hace 6 meses sin registro de gestión del cambio ni evaluación de riesgos previa a la puesta en marcha.', severidad: 'NC mayor' },
      { texto: 'El procedimiento de MOC solo contempla cambios de infraestructura; no incluye cambios organizacionales ni de requisitos legales.', severidad: 'NC menor' }
    ],
    legal: ['ds-005-2012-tr', 'ds-024-2016-em'],
    trampa: 'Cambio organizacional (reducción de dotación, cambio de turnos, nuevo esquema de remuneración por productividad) es cambio con impacto en SST. Casi nadie lo procesa como MOC, y es donde nacen los riesgos psicosociales y la fatiga.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:8.1.4',
    num: '8.1.4',
    titulo: 'Compras, contratistas y contratación externa',
    tipo: 'requisito',
    padre: '45001:8',
    color: '#0891B2',
    resumen: 'Controlar la compra de productos y servicios para asegurar su conformidad con el SGSST. Coordinar con los contratistas para identificar peligros y controlar riesgos derivados de sus actividades, de las de la organización sobre ellos y de las de ellos sobre otras partes interesadas. Aplicar criterios de SST en la selección de contratistas. Asegurar que las funciones y procesos contratados externamente estén controlados y que el control esté definido dentro del SGSST.',
    intencion: 'La cadena de suministro es una fuente de riesgo tan real como la operación propia — y en el Perú, con responsabilidad solidaria legal.',
    evidencia: [
      'Requisitos de SST en las bases de licitación y en los contratos',
      'Homologación de contratistas con criterio SST y su evaluación periódica',
      'Verificación documental: SCTR, EMO, capacitación, IPERC del contratista',
      'Requisitos SST en órdenes de compra (por ejemplo, fichas técnicas y certificación de EPP, hojas de datos de seguridad de químicos)',
      'Definición del control sobre procesos contratados externamente'
    ],
    preguntas: [
      '¿Qué criterios de SST usan para seleccionar contratistas y cómo se evidencian en la última licitación?',
      'Muéstreme el SCTR vigente de los trabajadores de esta contratista que están hoy en planta.',
      '¿Quién verifica que el EPP comprado cumple la norma técnica y dónde consta?',
      'El servicio de mantenimiento de calderos está contratado externamente. ¿Cómo se controla ese proceso dentro de su SGSST?'
    ],
    hallazgos: [
      { texto: 'Tres trabajadores de la contratista de mantenimiento ejecutan trabajos en caliente sin SCTR vigente ni evidencia de competencia verificada por la organización.', severidad: 'NC mayor + infracción muy grave' },
      { texto: 'Las bases de licitación no incluyen criterios de SST; la selección es exclusivamente por precio.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ley-26790', 'ds-005-2012-tr'],
    trampa: 'La distinción de la norma: contratistas trabajan en tu lugar de trabajo; la contratación externa (outsourcing) es una función o proceso entero que otra organización realiza. Ambos se controlan, pero con mecanismos distintos.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:8.2',
    num: '8.2',
    titulo: 'Preparación y respuesta ante emergencias',
    tipo: 'requisito',
    padre: '45001:8',
    color: '#0891B2',
    resumen: 'Establecer, implementar y mantener procesos para prepararse y responder ante situaciones de emergencia potenciales identificadas en 6.1.2: respuesta planificada incluidos primeros auxilios; provisión de formación; prueba periódica y ejercicio de la capacidad de respuesta planificada; evaluación del desempeño y revisión de los procesos, incluso después de las pruebas y de la ocurrencia de emergencias; comunicación y provisión de información a todos los trabajadores, contratistas, visitantes, servicios de respuesta ante emergencias, autoridades y comunidad local; y consideración de las necesidades y capacidades de todas las partes interesadas pertinentes.',
    intencion: 'Que el plan de emergencia sea una capacidad probada, no un documento archivado.',
    evidencia: [
      'Identificación de escenarios de emergencia derivada del IPERC',
      'Plan de respuesta con roles y brigadas',
      'Cronograma y actas de simulacros con evaluación crítica y lecciones aprendidas',
      'Registro de brigadistas con formación vigente',
      'Coordinación documentada con bomberos, PNP, hospital y comunidad',
      'Inventario y estado de equipos de emergencia'
    ],
    preguntas: [
      '¿Qué escenarios de emergencia identificaron y cómo derivan del IPERC?',
      'Muéstreme el informe del último simulacro. ¿Qué falló y qué corrigieron?',
      '¿Cómo informan a un visitante qué hacer en una emergencia?',
      '¿Los brigadistas del turno noche están formados y son suficientes?'
    ],
    hallazgos: [
      { texto: 'Los simulacros se ejecutan y registran, pero no se evalúa el desempeño ni se revisan los procesos a partir de sus resultados.', severidad: 'NC menor' },
      { texto: 'El turno noche no cuenta con brigadistas formados, pese a operar con el mismo nivel de riesgo que el turno día.', severidad: 'NC mayor' },
      { texto: 'El plan de emergencia no fue comunicado a la comunidad local pese a existir riesgo de fuga de amoniaco con alcance externo.', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: 'Simulacro registrado ≠ capacidad probada. El auditor pide el informe de evaluación: tiempos de evacuación, brechas detectadas, acciones y verificación. Un acta con firmas y fotos no cumple §8.2.',
    nivel: 2,
    destacado: true
  },

  // ───────────────────────────── 9. EVALUACIÓN ─────────────────────────────
  {
    id: '45001:9',
    num: '9',
    titulo: 'Evaluación del desempeño',
    tipo: 'marco',
    color: '#2563EB',
    resumen: 'El "Verificar" del PHVA: seguimiento y medición, evaluación del cumplimiento legal, auditoría interna y revisión por la dirección.',
    intencion: 'Sin medición, la mejora es opinión.',
    nivel: 1
  },
  {
    id: '45001:9.1.1',
    num: '9.1.1',
    titulo: 'Seguimiento, medición, análisis y evaluación del desempeño — Generalidades',
    tipo: 'requisito',
    padre: '45001:9',
    color: '#2563EB',
    resumen: 'Determinar qué necesita seguimiento y medición, los métodos para asegurar resultados válidos, los criterios de evaluación del desempeño, cuándo se realiza y cuándo se analizan y comunican los resultados. Asegurar que el equipo de seguimiento y medición se calibre o verifique y se utilice y mantenga según corresponda.',
    intencion: 'Medir lo correcto, con métodos válidos y equipos confiables.',
    evidencia: [
      'Plan de seguimiento y medición con parámetros, método, frecuencia y responsable',
      'Certificados de calibración vigentes de sonómetros, dosímetros, bombas de muestreo, luxómetros, detectores de gases',
      'Informes de monitoreo ocupacional por laboratorio acreditado INACAL',
      'Análisis de tendencias, no solo reporte de datos'
    ],
    preguntas: [
      'Muéstreme el certificado de calibración del detector de gases usado para el ingreso a espacio confinado.',
      '¿Qué le dicen sus indicadores sobre la tendencia del desempeño? ¿Qué decisión tomaron a partir de eso?',
      '¿El laboratorio que hizo el monitoreo de agentes químicos tiene ese ensayo en su alcance acreditado?'
    ],
    hallazgos: [
      { texto: 'El detector de gases de 4 gases utilizado para autorización de ingreso a espacios confinados tiene la calibración vencida hace 8 meses.', severidad: 'NC mayor' },
      { texto: 'Los resultados de monitoreo se archivan sin análisis de tendencia ni acciones derivadas.', severidad: 'NC menor' }
    ],
    legal: ['ds-005-2012-tr', 'rm-375-2008-tr', 'rm-312-2011-minsa'],
    trampa: 'Verificar el ALCANCE acreditado del laboratorio, no solo su acreditación. Un laboratorio acreditado para ruido no está acreditado para material particulado si ese ensayo no está en su alcance.',
    nivel: 2
  },
  {
    id: '45001:9.1.2',
    num: '9.1.2',
    titulo: 'Evaluación del cumplimiento',
    tipo: 'requisito',
    padre: '45001:9',
    color: '#2563EB',
    resumen: 'Establecer procesos para evaluar el cumplimiento de los requisitos legales y otros requisitos: determinar frecuencia y métodos, evaluar y tomar acciones si es necesario, mantener conocimiento y comprensión del estado de cumplimiento, y conservar información documentada de los resultados.',
    intencion: 'Es un requisito autónomo: distinto de la auditoría interna y distinto de la matriz legal.',
    evidencia: [
      'Informe de evaluación de cumplimiento legal con conclusión por requisito (cumple / no cumple / cumple parcialmente)',
      'Frecuencia definida y ejecutada',
      'Plan de acción para los incumplimientos identificados',
      'Entrada de esta evaluación a la revisión por la dirección'
    ],
    preguntas: [
      'Muéstreme su última evaluación de cumplimiento legal. ¿Cuál fue la conclusión y qué incumplimientos halló?',
      '¿Con qué frecuencia la realizan y por qué esa frecuencia?',
      '¿Quién la ejecuta y con qué competencia legal?'
    ],
    hallazgos: [
      { texto: 'Existe matriz de requisitos legales pero no se ha realizado la evaluación del cumplimiento: no hay conclusión sobre el estado real de cumplimiento.', severidad: 'NC mayor' },
      { texto: 'La evaluación de cumplimiento concluye "cumple" para todos los requisitos sin evidencia que respalde la conclusión en 6 de ellos.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ds-019-2006-tr'],
    trampa: 'Confusión frecuentísima: la auditoría interna (§9.2) evalúa el sistema contra ISO 45001; la evaluación de cumplimiento (§9.1.2) evalúa la organización contra la LEY. Son dos ejercicios distintos con evidencias distintas. Fusionarlos es hallazgo.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:9.2',
    num: '9.2',
    titulo: 'Auditoría interna',
    tipo: 'requisito',
    padre: '45001:9',
    color: '#2563EB',
    resumen: 'Realizar auditorías internas a intervalos planificados para determinar si el SGSST es conforme con los requisitos propios de la organización y con los de la norma, y si está implementado y mantenido eficazmente. Planificar, establecer, implementar y mantener un programa de auditoría (frecuencia, métodos, responsabilidades, consulta, requisitos de planificación e informe) considerando la importancia de los procesos y los resultados de auditorías previas. Definir criterios y alcance de cada auditoría; seleccionar auditores y realizar auditorías que aseguren objetividad e imparcialidad; asegurar el reporte a los directivos pertinentes y a los trabajadores; tomar acciones ante no conformidades y mejorar; y conservar información documentada.',
    intencion: 'La auditoría interna es el mecanismo de autocorrección del sistema. Si es complaciente, el sistema no aprende.',
    evidencia: [
      'Programa de auditoría basado en riesgos e importancia, con evidencia de consulta a trabajadores (§5.4)',
      'Plan de auditoría por evento, lista de verificación, informe con hallazgos y evidencias',
      'Declaración/registro de independencia e imparcialidad del auditor respecto al área auditada',
      'Competencia del auditor interno documentada',
      'Comunicación de resultados a la dirección y a los trabajadores/CSST'
    ],
    preguntas: [
      '¿Cómo determinaron la frecuencia y el alcance del programa de auditoría?',
      'El auditor que auditó el área de mantenimiento, ¿pertenece a esa área?',
      '¿Se comunicaron los resultados de la auditoría a los trabajadores y al CSST?',
      'La auditoría no reportó ninguna no conformidad. ¿Cómo se explica frente a los 3 incidentes del período?'
    ],
    hallazgos: [
      { texto: 'El auditor interno que auditó el proceso de gestión de contratistas es el responsable de ese proceso; no se aseguró la objetividad e imparcialidad.', severidad: 'NC mayor' },
      { texto: 'El programa de auditoría no considera los resultados de auditorías previas ni la importancia relativa de los procesos: todas las áreas se auditan con igual profundidad y frecuencia.', severidad: 'NC menor' },
      { texto: 'No hay evidencia de comunicación de los resultados de la auditoría a los trabajadores.', severidad: 'NC menor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: 'La Ley 29783 (art. 43) exige auditorías periódicas del SGSST realizadas por auditores independientes, y el registro de auditorías es uno de los 9 obligatorios. Cumplir §9.2 y no cumplir el requisito legal de auditoría (o viceversa) es posible: son marcos distintos y hay que verificar ambos.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:9.3',
    num: '9.3',
    titulo: 'Revisión por la dirección',
    tipo: 'requisito',
    padre: '45001:9',
    color: '#2563EB',
    resumen: 'La alta dirección debe revisar el SGSST a intervalos planificados. Entradas: estado de acciones previas; cambios en cuestiones externas e internas, requisitos legales, riesgos y oportunidades; grado de cumplimiento de la política y objetivos; información sobre el desempeño (incidentes, no conformidades y acciones correctivas, seguimiento y medición, evaluación del cumplimiento, resultados de auditoría, consulta y participación, riesgos y oportunidades); adecuación de recursos; comunicaciones pertinentes de partes interesadas; y oportunidades de mejora continua. Salidas: conclusiones sobre conveniencia, adecuación y eficacia; decisiones sobre oportunidades de mejora continua, necesidades de cambio, recursos, acciones necesarias, oportunidades de integración con otros procesos, e implicaciones para la dirección estratégica.',
    intencion: 'Es el momento en que el sistema se conecta con la estrategia del negocio.',
    evidencia: [
      'Acta de revisión por la dirección con TODAS las entradas requeridas tratadas',
      'Salidas con decisiones, responsables, plazos y recursos asignados',
      'Participación efectiva de la alta dirección (no delegada)',
      'Comunicación de los resultados a los trabajadores y al CSST'
    ],
    preguntas: [
      'Muéstreme el acta de la última revisión por la dirección. Recorramos las entradas una por una.',
      '¿Qué decisión estratégica se tomó a partir de la revisión?',
      '¿Asistió el gerente general o delegó?',
      '¿Se comunicaron los resultados a los trabajadores?'
    ],
    hallazgos: [
      { texto: 'El acta de revisión por la dirección no incluye la evaluación del cumplimiento legal ni los resultados de consulta y participación de los trabajadores como entradas.', severidad: 'NC menor' },
      { texto: 'La revisión por la dirección fue conducida por el jefe SSOMA sin participación de la alta dirección; las salidas no incluyen decisiones sobre recursos.', severidad: 'NC mayor' },
      { texto: 'No se realizó revisión por la dirección en el último ciclo (18 meses transcurridos).', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr'],
    trampa: 'La revisión por la dirección no es una presentación de resultados: es una REVISIÓN con decisiones. Un acta que solo describe indicadores sin decisiones ni asignación de recursos no cumple las salidas requeridas.',
    nivel: 2,
    destacado: true
  },

  // ───────────────────────────── 10. MEJORA ─────────────────────────────
  {
    id: '45001:10',
    num: '10',
    titulo: 'Mejora',
    tipo: 'marco',
    color: '#059669',
    resumen: 'El "Actuar" del PHVA: incidentes, no conformidades, acciones correctivas y mejora continua.',
    intencion: 'Convertir el fallo en aprendizaje del sistema.',
    nivel: 1
  },
  {
    id: '45001:10.1',
    num: '10.1',
    titulo: 'Generalidades',
    tipo: 'requisito',
    padre: '45001:10',
    color: '#059669',
    resumen: 'Determinar las oportunidades de mejora e implementar las acciones necesarias para lograr los resultados previstos del SGSST.',
    intencion: 'Mejorar no es solo corregir: es también capturar oportunidades.',
    evidencia: ['Registro de oportunidades de mejora con estado'],
    preguntas: ['¿Dónde registran las oportunidades de mejora que no provienen de una no conformidad?'],
    hallazgos: [{ texto: 'Las únicas acciones de mejora registradas derivan de no conformidades; no existe canal para oportunidades proactivas.', severidad: 'Oportunidad de mejora' }],
    legal: [],
    trampa: 'Sistema puramente reactivo: solo mejora cuando algo falla.',
    nivel: 3
  },
  {
    id: '45001:10.2',
    num: '10.2',
    titulo: 'Incidentes, no conformidades y acciones correctivas',
    tipo: 'requisito',
    padre: '45001:10',
    color: '#059669',
    resumen: 'Establecer procesos que incluyan el reporte, la investigación y la toma de acciones. Al ocurrir un incidente o una NC: reaccionar oportunamente (controlar, corregir, afrontar consecuencias); evaluar con la participación de los trabajadores y otras partes pertinentes la necesidad de acciones correctivas para eliminar la causa raíz, revisando y analizando el incidente/NC, determinando sus causas y determinando si existen o podrían ocurrir NC similares; revisar las evaluaciones de riesgos existentes; determinar e implementar acciones incluidas las correctivas conforme a la jerarquía de controles y a la gestión del cambio; evaluar los riesgos relacionados con peligros nuevos o modificados antes de tomar acciones; revisar la eficacia de las acciones correctivas; y si es necesario, hacer cambios al SGSST. Conservar información documentada de la naturaleza de los incidentes/NC, las acciones y sus resultados, y comunicarla a trabajadores, sus representantes y partes interesadas pertinentes.',
    intencion: 'Es la cláusula operativamente más densa de la norma: contiene ocho obligaciones encadenadas.',
    evidencia: [
      'Procedimiento de investigación con metodología de causa raíz (5 porqués, árbol de causas, TASC, Bird, TapRooT)',
      'Registros de investigación con participación de trabajadores',
      'Evidencia de revisión y actualización del IPERC tras el evento',
      'Acciones correctivas conforme a la jerarquía de controles',
      'Verificación de eficacia con criterio y fecha',
      'Comunicación de lecciones aprendidas'
    ],
    preguntas: [
      'Tomemos este accidente. Lléveme por la investigación: ¿cuál fue la causa raíz y cómo la determinaron?',
      '¿Participaron los trabajadores en la investigación? Muéstreme la evidencia.',
      '¿Se actualizó el IPERC tras este evento?',
      'La acción correctiva fue "reforzar la capacitación". ¿Qué nivel de la jerarquía de controles es y por qué no se optó por uno superior?',
      '¿Cómo verificaron que la acción fue eficaz?'
    ],
    hallazgos: [
      { texto: 'En 8 de 10 investigaciones revisadas, la causa raíz identificada es "acto subestándar del trabajador" y la acción correctiva es capacitación, sin análisis de causas básicas ni de fallas de control.', severidad: 'NC mayor' },
      { texto: 'Las acciones correctivas se cierran al ejecutarse; no existe verificación de eficacia.', severidad: 'NC menor' },
      { texto: 'Tras el accidente incapacitante de mayo no se revisó ni actualizó la evaluación de riesgos de la tarea.', severidad: 'NC mayor' }
    ],
    legal: ['ley-29783', 'ds-005-2012-tr', 'rm-050-2013-tr'],
    trampa: 'Corrección ≠ acción correctiva. Corrección es limpiar el derrame; acción correctiva es eliminar la causa por la que el sello falló. Confundirlas es la no conformidad más universal de todos los sistemas de gestión del mundo.',
    nivel: 2,
    destacado: true
  },
  {
    id: '45001:10.3',
    num: '10.3',
    titulo: 'Mejora continua',
    tipo: 'requisito',
    padre: '45001:10',
    color: '#059669',
    resumen: 'Mejorar continuamente la conveniencia, adecuación y eficacia del SGSST: mejorando el desempeño de la SST, promoviendo una cultura que apoye el sistema, promoviendo la participación de los trabajadores en la implementación de acciones, comunicando los resultados de la mejora continua y manteniendo información documentada como evidencia.',
    intencion: 'Cierra el PHVA y lo reinicia.',
    evidencia: ['Evidencia de tendencia positiva sostenida en indicadores', 'Programa de cultura de seguridad', 'Comunicación de resultados de mejora'],
    preguntas: ['¿En qué mejoró el sistema en los últimos 12 meses y con qué dato lo demuestra?'],
    hallazgos: [{ texto: 'No se conserva información documentada que evidencie la mejora continua del SGSST.', severidad: 'NC menor' }],
    legal: ['ley-29783'],
    trampa: 'Mejora continua se demuestra con TENDENCIA, no con actividad. Más capacitaciones no es mejora si el desempeño no cambia.',
    nivel: 3
  }
];

/** Términos y definiciones de la cláusula 3 más preguntados. */
export const DEFINICIONES_45001 = [
  { termino: 'Peligro', definicion: 'Fuente con un potencial de causar lesiones y deterioro de la salud.', matiz: 'El peligro EXISTE, no se calcula. Es una propiedad de la fuente.' },
  { termino: 'Riesgo para la SST', definicion: 'Combinación de la probabilidad de que ocurran eventos o exposiciones peligrosos relacionados con el trabajo y la severidad de la lesión y deterioro de la salud que pueden causar.', matiz: 'El riesgo se EVALÚA. Probabilidad × severidad.' },
  { termino: 'Incidente', definicion: 'Suceso que surge del trabajo o en el transcurso del trabajo que podría tener o tiene como resultado lesiones y deterioro de la salud.', matiz: 'En ISO 45001 el "accidente" es un incidente que SÍ tuvo como resultado lesión. Terminología distinta de la peruana: verificar siempre el marco que se aplica.' },
  { termino: 'Trabajador', definicion: 'Persona que realiza trabajo o actividades relacionadas con el trabajo que están bajo el control de la organización.', matiz: 'Incluye alta dirección, personal directivo y no directivo, y puede incluir contratistas, individuos, agencias de empleo temporal y otras personas.' },
  { termino: 'Lugar de trabajo', definicion: 'Lugar bajo el control de la organización donde una persona necesita estar o ir por razones de trabajo.', matiz: 'Con la Ley 31246 y el trabajo remoto, el domicilio del trabajador puede entrar en el alcance de la responsabilidad, aunque no esté bajo control físico de la organización.' },
  { termino: 'Participación', definicion: 'Acción y efecto de involucrar en la toma de decisiones.', matiz: 'Distinto de consulta.' },
  { termino: 'Consulta', definicion: 'Búsqueda de opiniones antes de tomar una decisión.', matiz: 'Consultar es preguntar; participar es decidir junto. §5.4 lista distintos temas para cada verbo.' },
  { termino: 'Contratar externamente (outsource)', definicion: 'Establecer un acuerdo mediante el cual una organización externa realiza parte de una función o proceso de una organización.', matiz: 'La organización externa está FUERA del alcance del SGSST, pero la función contratada está DENTRO.' },
  { termino: 'Información documentada', definicion: 'Información que una organización tiene que controlar y mantener, y el medio que la contiene.', matiz: 'Reemplaza "documentos" (mantener) y "registros" (conservar). El verbo de la norma indica cuál es.' },
  { termino: 'Eficacia', definicion: 'Grado en que se realizan las actividades planificadas y se logran los resultados planificados.', matiz: 'Eficacia (resultado) ≠ eficiencia (recurso). ISO 45001 exige eficacia; la eficiencia es decisión de negocio.' },
  { termino: 'No conformidad', definicion: 'Incumplimiento de un requisito.', matiz: 'Requisito de la norma, legal o propio de la organización. Todo lo demás es observación u oportunidad de mejora.' },
  { termino: 'Acción correctiva', definicion: 'Acción para eliminar la causa de una no conformidad o un incidente y prevenir que vuelva a ocurrir.', matiz: 'Atacar la CAUSA. La corrección ataca el efecto.' },
  { termino: 'Requisito legal y otros requisitos', definicion: 'Requisitos legales que una organización tiene que cumplir y otros requisitos que una organización tiene que cumplir o que elige cumplir.', matiz: 'El "elige cumplir" convierte un compromiso voluntario en requisito auditable.' }
];
