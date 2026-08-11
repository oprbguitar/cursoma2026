/**
 * iperc.js — Identificación de Peligros, Evaluación de Riesgos y Controles.
 * Metodologías peruanas comparadas, jerarquía de controles, aspectos ambientales
 * y modelos de causalidad de accidentes.
 */

export const TIPOS_IPERC = [
  {
    tipo: 'IPERC de Línea Base',
    cuando: 'Al inicio del sistema, ante nuevas operaciones o instalaciones, y con revisión periódica planificada (típicamente anual).',
    alcance: 'Todos los procesos, actividades y puestos de la organización.',
    responsable: 'Equipo multidisciplinario con participación de trabajadores de cada puesto.',
    salida: 'Matriz maestra de riesgos, mapa de riesgos y base para el programa anual.',
    color: '#6D28D9'
  },
  {
    tipo: 'IPERC Específico',
    cuando: 'Antes de tareas no rutinarias, trabajos de alto riesgo, cambios de proceso, proyectos y paradas de planta.',
    alcance: 'Una tarea o proyecto concreto.',
    responsable: 'Supervisor del trabajo + ejecutantes + área SSOMA.',
    salida: 'Análisis de riesgos de la tarea, base del PETAR/permiso de trabajo.',
    color: '#DC2626'
  },
  {
    tipo: 'IPERC Continuo (ATS / AST / Check de 5 min)',
    cuando: 'Al inicio de cada turno o tarea, en el punto de trabajo.',
    alcance: 'La tarea del día, con las condiciones reales del momento.',
    responsable: 'El propio equipo ejecutante, liderado por el supervisor.',
    salida: 'Registro diario firmado por los ejecutantes.',
    color: '#EA580C'
  }
];

/** Método R.M. 050-2013-TR, Anexo 3 — el más usado en el régimen general peruano. */
export const METODO_RM050 = {
  nombre: 'R.M. 050-2013-TR — Anexo 3 (método de índices)',
  ambito: 'Régimen general. Referencial pero ampliamente adoptado.',
  formula: 'Nivel de Riesgo = Índice de Probabilidad (IP) × Índice de Severidad (IS)',
  indiceProbabilidad: {
    descripcion: 'IP = A + B + C + D, con cada factor valorado de 1 a 3 (rango total 4–12).',
    factores: [
      { letra: 'A', nombre: 'Personas expuestas', escala: [{ v: 1, d: 'De 1 a 3' }, { v: 2, d: 'De 4 a 12' }, { v: 3, d: 'Más de 12' }] },
      { letra: 'B', nombre: 'Procedimientos existentes', escala: [{ v: 1, d: 'Existen, son satisfactorios y suficientes' }, { v: 2, d: 'Existen parcialmente y no son satisfactorios o suficientes' }, { v: 3, d: 'No existen' }] },
      { letra: 'C', nombre: 'Capacitación', escala: [{ v: 1, d: 'Personal entrenado, conoce el peligro y lo previene' }, { v: 2, d: 'Personal parcialmente entrenado, conoce el peligro pero no toma acciones de control' }, { v: 3, d: 'Personal no entrenado, no conoce el peligro, no toma acciones de control' }] },
      { letra: 'D', nombre: 'Exposición al riesgo', escala: [{ v: 1, d: 'Al menos una vez al año (esporádicamente)' }, { v: 2, d: 'Al menos una vez al mes (eventualmente)' }, { v: 3, d: 'Al menos una vez al día (permanentemente)' }] }
    ]
  },
  indiceSeveridad: [
    { v: 1, nivel: 'Ligeramente dañino', d: 'Lesión sin incapacidad (pequeños cortes o magulladuras, irritación ocular por polvo). Molestias e incomodidad (dolor de cabeza, disconfort).' },
    { v: 2, nivel: 'Dañino', d: 'Lesión con incapacidad temporal (fracturas menores). Daño a la salud reversible (sordera, dermatitis, asma, trastornos musculoesqueléticos).' },
    { v: 3, nivel: 'Extremadamente dañino', d: 'Lesión con incapacidad permanente (amputaciones, fracturas mayores) o muerte. Daño a la salud irreversible (intoxicaciones, lesiones múltiples, lesiones fatales).' }
  ],
  niveles: [
    { rango: '4', nivel: 'Trivial (T)', color: '#22C55E', accion: 'No se necesita adoptar ninguna acción.' },
    { rango: '5 – 8', nivel: 'Tolerable (TO)', color: '#84CC16', accion: 'No se necesita mejorar la acción preventiva; se requieren comprobaciones periódicas para asegurar la eficacia de las medidas de control.' },
    { rango: '9 – 16', nivel: 'Moderado (M)', color: '#EAB308', accion: 'Se deben hacer esfuerzos para reducir el riesgo, determinando las inversiones precisas. Las medidas se implantan en un periodo determinado.' },
    { rango: '17 – 24', nivel: 'Importante (IM)', color: '#F97316', accion: 'NO debe comenzarse el trabajo hasta que se haya reducido el riesgo. Si el trabajo se está realizando, debe remediarse el problema en un tiempo inferior al de los riesgos moderados.' },
    { rango: '25 – 36', nivel: 'Intolerable (IT)', color: '#DC2626', accion: 'NO debe comenzar ni continuar el trabajo hasta que se reduzca el riesgo. Si no es posible reducirlo, incluso con recursos ilimitados, debe prohibirse el trabajo.' }
  ],
  ejemploResuelto: {
    peligro: 'Trabajo en altura sobre andamio a 4.5 m para mantenimiento de luminarias',
    riesgo: 'Caída a distinto nivel',
    calculo: 'A=1 (2 personas expuestas) + B=2 (procedimiento existe pero no cubre el montaje del andamio) + C=2 (personal conoce el peligro pero no verifica el arriostre) + D=2 (tarea mensual) = IP 7. IS = 3 (caída de 4.5 m puede ser fatal).',
    resultado: 'Nivel de riesgo = 7 × 3 = 21 → IMPORTANTE (IM)',
    decision: 'No debe iniciarse el trabajo hasta reducir el riesgo. Aplicando jerarquía: ¿se puede eliminar (bajar la luminaria con sistema descolgable)? Si no, ¿sustituir el andamio por plataforma elevadora? Si no, ingeniería (línea de vida certificada y puntos de anclaje calculados) antes de recurrir a procedimiento + arnés.',
    leccion: 'Nota que el EPP (arnés) aparece al final y solo como complemento. Un IPERC que salta directo a "uso de arnés" con nivel Importante es la NC del §8.1.2.'
  }
};

/** Método D.S. 024-2016-EM, Anexo 7 — minería. Numeración INVERSA. */
export const METODO_MINERIA = {
  nombre: 'D.S. 024-2016-EM — Anexo 7 (matriz 5×5)',
  ambito: 'Actividad minera y conexas.',
  advertencia: '⚠️ La numeración es INVERSA a la R.M. 050-2013-TR: aquí el número BAJO es el riesgo ALTO. Confundirlas es el error conceptual más frecuente entre profesionales peruanos.',
  ejes: {
    severidad: ['Catastrófico (1)', 'Fatalidad (2)', 'Permanente (3)', 'Temporal (4)', 'Menor (5)'],
    probabilidad: ['Común (A)', 'Ha sucedido (B)', 'Podría suceder (C)', 'Raro que suceda (D)', 'Prácticamente imposible (E)']
  },
  niveles: [
    { rango: '1 – 8', nivel: 'ALTO', color: '#DC2626', plazo: 'Corrección en 0–24 horas' },
    { rango: '9 – 16', nivel: 'MEDIO', color: '#F97316', plazo: 'Corrección en 0–72 horas' },
    { rango: '17 – 25', nivel: 'BAJO', color: '#22C55E', plazo: 'Corrección en un mes' }
  ],
  comparacion: 'R.M. 050: riesgo 25–36 = Intolerable (número alto = peligro alto). D.S. 024: riesgo 1–8 = Alto (número bajo = peligro alto). Siempre verifica qué escala declara la matriz antes de interpretar un número.'
};

export const JERARQUIA_CONTROLES = [
  {
    nivel: 1,
    nombre: 'Eliminación',
    definicion: 'Suprimir físicamente el peligro. El riesgo desaparece porque desaparece su fuente.',
    eficacia: 100,
    dependenciaHumana: 0,
    color: '#059669',
    ejemplos: ['Prefabricar a nivel de piso para suprimir el trabajo en altura', 'Automatizar la toma de muestra para eliminar el ingreso a espacio confinado', 'Rediseñar el proceso para eliminar el uso de un químico'],
    preguntaAuditor: '¿Se evaluó eliminar la tarea o el peligro? ¿Dónde consta ese análisis?'
  },
  {
    nivel: 2,
    nombre: 'Sustitución',
    definicion: 'Reemplazar el material, proceso o equipo por otro de menor peligrosidad.',
    eficacia: 85,
    dependenciaHumana: 10,
    color: '#65A30D',
    ejemplos: ['Solvente de base acuosa en lugar de uno con benceno', 'Herramienta neumática de menor vibración', 'Pintura sin plomo'],
    preguntaAuditor: '¿Existe alternativa menos peligrosa en el mercado y se evaluó su viabilidad técnica y económica?'
  },
  {
    nivel: 3,
    nombre: 'Controles de ingeniería y reorganización del trabajo',
    definicion: 'Aislar a la persona del peligro mediante diseño, o reorganizar el trabajo para reducir la exposición.',
    eficacia: 70,
    dependenciaHumana: 25,
    color: '#CA8A04',
    ejemplos: ['Guardas fijas y enclavamientos', 'Extracción localizada', 'Encerramiento acústico', 'Barandas y líneas de vida certificadas', 'Rotación de puestos para reducir dosis de exposición'],
    preguntaAuditor: '¿La barrera puede ser retirada sin autorización? ¿Existe registro de su verificación periódica?'
  },
  {
    nivel: 4,
    nombre: 'Controles administrativos',
    definicion: 'Modificar la conducta mediante reglas, procedimientos, permisos, señalización, capacitación y supervisión.',
    eficacia: 40,
    dependenciaHumana: 80,
    color: '#EA580C',
    ejemplos: ['PETS y PETAR', 'Señalización y demarcación', 'Capacitación y entrenamiento', 'Programas de inspección', 'Límites de jornada y descansos'],
    preguntaAuditor: '¿Se verifica el cumplimiento en campo o solo se emite el documento? ¿Qué pasa cuando la producción presiona?'
  },
  {
    nivel: 5,
    nombre: 'Equipo de Protección Personal (EPP)',
    definicion: 'Última barrera entre la energía peligrosa y la persona. No reduce el peligro: reduce la consecuencia.',
    eficacia: 25,
    dependenciaHumana: 100,
    color: '#DC2626',
    ejemplos: ['Arnés de cuerpo completo', 'Respirador con cartucho específico', 'Protección auditiva', 'Guantes anticorte', 'Calzado dieléctrico'],
    preguntaAuditor: '¿El EPP cumple norma técnica (Ley 31246)? ¿Fue seleccionado según el agente específico? ¿Se capacitó en su uso, limpieza y límite de vida útil? ¿Se usa realmente durante toda la exposición?'
  }
];

/** Aspectos ambientales — el equivalente ambiental del IPERC. */
export const ASPECTOS_AMBIENTALES = {
  definicion: 'Elemento de las actividades, productos o servicios de una organización que interactúa o puede interactuar con el medio ambiente.',
  impacto: 'Cambio en el medio ambiente, adverso o beneficioso, resultante total o parcialmente de los aspectos ambientales de una organización.',
  relacion: 'Aspecto = CAUSA (lo que yo hago). Impacto = EFECTO (lo que le pasa al ambiente). El aspecto se controla; el impacto se mide.',
  ejemplos: [
    { actividad: 'Operación de caldero', aspecto: 'Emisión de gases de combustión', impacto: 'Deterioro de la calidad del aire', condicion: 'Normal', control: 'Mantenimiento, monitoreo de emisiones, cumplimiento de LMP' },
    { actividad: 'Lavado de equipos', aspecto: 'Generación de efluente industrial', impacto: 'Contaminación del cuerpo receptor', condicion: 'Normal', control: 'PTAR, autorización de vertimiento, monitoreo' },
    { actividad: 'Almacenamiento de combustible', aspecto: 'Derrame potencial de hidrocarburo', impacto: 'Contaminación de suelo y agua subterránea', condicion: 'Emergencia', control: 'Contención secundaria, plan de contingencia, kit antiderrame' },
    { actividad: 'Arranque de planta', aspecto: 'Emisión elevada de material particulado', impacto: 'Deterioro temporal de la calidad del aire', condicion: 'Anormal', control: 'Procedimiento de arranque, secuencia de encendido, monitoreo reforzado' },
    { actividad: 'Mantenimiento', aspecto: 'Generación de residuos peligrosos (trapos, aceite usado, filtros)', impacto: 'Contaminación del suelo y riesgo a la salud', condicion: 'Normal', control: 'Segregación, almacén central, EO-RS registrada, manifiestos, SIGERSOL' },
    { actividad: 'Uso de agua en proceso', aspecto: 'Consumo de recurso hídrico', impacto: 'Agotamiento del recurso en cuenca con estrés hídrico', condicion: 'Normal', control: 'Licencia ANA, medición, metas de reducción, reúso' }
  ],
  criteriosSignificancia: [
    'Magnitud del impacto (cantidad, concentración)',
    'Severidad / gravedad del daño',
    'Frecuencia o probabilidad de ocurrencia',
    'Alcance o extensión (puntual, local, regional)',
    'Reversibilidad',
    'Existencia de requisito legal aplicable (criterio que por sí solo suele volver significativo el aspecto)',
    'Preocupación de las partes interesadas'
  ],
  tipAuditor:
    'Un criterio de significancia debe ser reproducible: dos evaluadores distintos con la misma información deben llegar al mismo resultado. Si el criterio es "a juicio del evaluador", el proceso no es auditable y hay hallazgo.'
};

/** Modelos de causalidad de accidentes — módulo 5. */
export const MODELOS_CAUSALIDAD = [
  {
    id: 'heinrich',
    nombre: 'Pirámide de Heinrich (1931)',
    ratio: '1 : 29 : 300',
    lectura: 'Por cada accidente grave hay 29 leves y 300 incidentes sin lesión.',
    aporte: 'Fundó la idea de que actuar sobre la base de la pirámide previene la cúspide.',
    critica: 'Su tesis del "88 % de actos inseguros" alimentó décadas de culpabilización del trabajador. La investigación moderna (Reason, Dekker, Hollnagel) demuestra que el error humano es consecuencia de fallas del sistema, no su causa.',
    color: '#94A3B8'
  },
  {
    id: 'bird',
    nombre: 'Pirámide de Frank Bird (1969)',
    ratio: '1 : 10 : 30 : 600',
    lectura: '1 lesión grave o incapacitante : 10 lesiones menores : 30 daños a la propiedad : 600 incidentes sin lesión ni daño visible.',
    aporte: 'Incorporó el daño a la propiedad y los cuasi-accidentes. Base del reporte de casi-accidentes como indicador proactivo.',
    critica: 'Los ratios varían por industria; usarlos como predicción numérica es un error. Su valor es conceptual: la base es donde se aprende barato.',
    color: '#0891B2'
  },
  {
    id: 'bird-causalidad',
    nombre: 'Modelo de causalidad de pérdidas de Bird',
    secuencia: ['Falta de control', 'Causas básicas', 'Causas inmediatas', 'Incidente', 'Pérdida'],
    detalle: [
      { etapa: 'Falta de control', descripcion: 'Programas inadecuados, estándares inadecuados, cumplimiento inadecuado de los estándares. Es el nivel gerencial.', ejemplo: 'No existe programa de inspección de guardas.' },
      { etapa: 'Causas básicas', descripcion: 'Factores personales (falta de conocimiento, habilidad, motivación, capacidad física/mental) y factores del trabajo (diseño inadecuado, mantenimiento deficiente, herramientas inadecuadas, estándares deficientes, desgaste, abuso).', ejemplo: 'La tarea de limpieza obliga a acceder a la zona de la cinta sin detenerla.' },
      { etapa: 'Causas inmediatas', descripcion: 'Actos subestándar y condiciones subestándar. Son los síntomas visibles.', ejemplo: 'Guarda retirada; operario introduce la mano con la cinta en movimiento.' },
      { etapa: 'Incidente', descripcion: 'Contacto con una fuente de energía por encima de la capacidad límite del cuerpo o estructura.', ejemplo: 'Atrapamiento de la mano entre polea y banda.' },
      { etapa: 'Pérdida', descripcion: 'Daño a las personas, la propiedad, el proceso o el ambiente.', ejemplo: 'Amputación parcial; 45 días perdidos; paro de línea; investigación SUNAFIL.' }
    ],
    aporte: 'Obliga a remontar de la causa inmediata a la falta de control. Toda investigación que se detiene en la causa inmediata está incompleta.',
    color: '#DC2626'
  },
  {
    id: 'reason',
    nombre: 'Modelo del queso suizo de James Reason (1990)',
    lectura: 'Las defensas del sistema son lonjas de queso con agujeros. Los agujeros son fallas latentes (decisiones organizacionales, diseño, presión de producción) y fallas activas (errores y violaciones en la línea de fuego). El accidente ocurre cuando los agujeros se alinean.',
    conceptos: [
      { termino: 'Fallas activas', definicion: 'Actos inseguros cometidos por quienes están en contacto directo con el sistema. Efecto inmediato y visible.' },
      { termino: 'Condiciones latentes', definicion: 'Patologías residentes en el sistema, creadas por decisiones de diseño, procedimientos y gestión. Pueden permanecer dormidas durante años.' },
      { termino: 'Error vs. violación', definicion: 'El error es no intencional (desliz, lapsus, equivocación). La violación es una desviación deliberada de un procedimiento, casi siempre para lograr el trabajo bajo condiciones imposibles.' },
      { termino: 'Violación rutinaria', definicion: 'Desviación normalizada por el grupo porque el procedimiento oficial no permite hacer el trabajo. Señal de un procedimiento mal diseñado, no de trabajadores indisciplinados.' }
    ],
    aporte: 'Desplaza la investigación del "quién falló" al "por qué falló el sistema de defensas". Es el fundamento conceptual de §10.2 de ISO 45001.',
    color: '#EAB308'
  },
  {
    id: 'tasc',
    nombre: 'Método TASC (Técnica de Análisis Sistemático de Causas)',
    pasos: [
      { n: 1, paso: 'Recopilar información', detalle: 'Personas, posiciones, partes, papeles (las 4 P). Preservar la escena, entrevistar por separado y sin culpabilizar.' },
      { n: 2, paso: 'Establecer la secuencia de eventos', detalle: 'Línea de tiempo con hechos verificados, sin interpretación.' },
      { n: 3, paso: 'Identificar causas inmediatas', detalle: 'Actos y condiciones subestándar observables.' },
      { n: 4, paso: 'Identificar causas básicas', detalle: 'Factores personales y factores del trabajo detrás de cada causa inmediata.' },
      { n: 5, paso: 'Identificar la falta de control', detalle: '¿Qué elemento del sistema de gestión falló o no existía?' },
      { n: 6, paso: 'Determinar acciones correctivas', detalle: 'Conforme a la jerarquía de controles, con responsable, plazo y criterio de eficacia.' },
      { n: 7, paso: 'Verificar eficacia', detalle: 'Evidencia posterior de que la causa fue eliminada y no hay recurrencia.' }
    ],
    aporte: 'Es el método que enseña el módulo 5 del programa y traduce el modelo de Bird a un procedimiento operable.',
    color: '#7C3AED'
  },
  {
    id: 'costos',
    nombre: 'Modelo del iceberg de costos (Bird)',
    visible: ['Costos médicos', 'Indemnizaciones cubiertas por el seguro'],
    oculto: [
      'Tiempo perdido del accidentado y de los compañeros que asisten',
      'Tiempo de investigación y de gestión (supervisión, RR. HH., legal)',
      'Daño a equipos, herramientas, producto e instalaciones',
      'Producción perdida, retrabajo y penalidades contractuales',
      'Reemplazo, selección y capacitación del sustituto',
      'Sobretiempo para recuperar el retraso',
      'Multas administrativas y costos de defensa legal',
      'Aumento de primas de seguro',
      'Daño reputacional y pérdida de clientes o licitaciones',
      'Deterioro del clima laboral y rotación'
    ],
    ratio: 'Los costos ocultos suelen estimarse entre 4 y 50 veces los costos asegurados, según el tipo de evento y el sector.',
    usoAuditor: 'Es el argumento que convierte una discusión técnica en una decisión gerencial. Ante un CFO, el iceberg pesa más que la cláusula.',
    color: '#0EA5E9'
  }
];

/** Peligros por categoría — base para construir un IPERC completo. */
export const CATALOGO_PELIGROS = [
  { categoria: 'Físicos', color: '#3B82F6', items: ['Ruido', 'Vibración (mano-brazo y cuerpo entero)', 'Temperaturas extremas', 'Radiación ionizante y no ionizante', 'Iluminación deficiente o excesiva', 'Presión anormal', 'Humedad'] },
  { categoria: 'Químicos', color: '#F59E0B', items: ['Polvos y material particulado (sílice, carbón)', 'Humos metálicos', 'Gases y vapores', 'Nieblas y rocíos', 'Líquidos corrosivos', 'Sustancias cancerígenas, mutagénicas y tóxicas para la reproducción'] },
  { categoria: 'Biológicos', color: '#10B981', items: ['Virus', 'Bacterias', 'Hongos', 'Parásitos', 'Vectores', 'Fluidos corporales', 'Material orgánico en descomposición'] },
  { categoria: 'Mecánicos', color: '#EF4444', items: ['Atrapamiento por o entre objetos', 'Golpes por objetos', 'Corte y punción', 'Proyección de partículas o fluidos', 'Caída de objetos', 'Superficies calientes', 'Vehículos y equipo móvil'] },
  { categoria: 'Eléctricos', color: '#EAB308', items: ['Contacto directo', 'Contacto indirecto', 'Arco eléctrico', 'Electricidad estática', 'Energía almacenada'] },
  { categoria: 'Locativos', color: '#8B5CF6', items: ['Trabajo en altura', 'Caída al mismo nivel', 'Espacios confinados', 'Almacenamiento inadecuado', 'Superficies irregulares', 'Falta de orden y limpieza', 'Vías de evacuación obstruidas'] },
  { categoria: 'Disergonómicos', color: '#EC4899', items: ['Manipulación manual de cargas', 'Posturas forzadas y prolongadas', 'Movimientos repetitivos', 'Trabajo con pantallas de visualización', 'Diseño inadecuado del puesto', 'Fuerza excesiva'] },
  { categoria: 'Psicosociales', color: '#06B6D4', items: ['Carga mental y sobrecarga de trabajo', 'Jornadas prolongadas y trabajo nocturno', 'Fatiga y privación de sueño', 'Hostigamiento y acoso laboral', 'Violencia de terceros', 'Falta de control sobre la tarea', 'Inseguridad laboral', 'Aislamiento (trabajo remoto)'] },
  { categoria: 'Naturales', color: '#84CC16', items: ['Sismo', 'Inundación', 'Deslizamiento', 'Tormenta eléctrica', 'Altura geográfica (hipoxia)', 'Radiación solar UV'] }
];
