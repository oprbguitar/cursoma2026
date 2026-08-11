/**
 * iso14001.js — Interpretación de ISO 14001:2015 desde el asiento del auditor,
 * con foco en lo que la diferencia de ISO 45001 y en su anclaje al marco ambiental peruano.
 *
 * Paráfrasis interpretativa. No reproduce el texto de la norma (protegido por derechos de autor).
 */

export const META_14001 = {
  norma: 'ISO 14001:2015',
  titulo: 'Sistemas de gestión ambiental — Requisitos con orientación para su uso',
  publicacion: '15 de septiembre de 2015',
  sustituye: 'ISO 14001:2004 (migración cerrada el 15 de septiembre de 2018)',
  estructura: 'Anexo SL — misma arquitectura 4–10 que ISO 45001 e ISO 9001',
  compraOficial: 'https://www.iso.org/standard/60857.html',
  compraPeru: 'https://www.inacal.gob.pe/',
  resultadosPrevistos: [
    'Mejora del desempeño ambiental',
    'Cumplimiento de los requisitos legales y otros requisitos',
    'Logro de los objetivos ambientales'
  ],
  cambiosClaveVs2004: [
    'Contexto y partes interesadas (cláusula 4)',
    'Liderazgo con compromiso indelegable; desaparece el representante de la dirección obligatorio',
    'Perspectiva de ciclo de vida en la determinación de aspectos ambientales (§6.1.2)',
    'Riesgos y oportunidades, incluidas las condiciones ambientales que afectan a la organización (no solo el impacto de la organización sobre el ambiente)',
    'Comunicación externa reforzada (§7.4.3)',
    'Protección del medio ambiente ampliada más allá de la prevención de la contaminación (recursos sostenibles, mitigación y adaptación al cambio climático, biodiversidad)'
  ]
};

export const CLAUSULAS_14001 = [
  {
    id: '14001:4.1',
    num: '4.1',
    titulo: 'Comprensión de la organización y de su contexto',
    color: '#16A34A',
    resumen: 'Determinar las cuestiones externas e internas pertinentes al propósito que afectan la capacidad de lograr los resultados previstos del SGA, incluidas las CONDICIONES AMBIENTALES capaces de afectar o de verse afectadas por la organización.',
    diferencia45001: 'Doble materialidad: ISO 14001 exige mirar el impacto de la organización sobre el ambiente Y el impacto del ambiente sobre la organización (estrés hídrico, El Niño, deslizamientos, cambio climático).',
    evidencia: ['Análisis de contexto que incluya condiciones ambientales del entorno (clima, disponibilidad hídrica, calidad de aire de la cuenca atmosférica, ANP cercanas)'],
    preguntas: ['¿Qué condiciones ambientales del entorno pueden afectar su operación y cómo se reflejan en el sistema?', '¿Consideraron el riesgo hídrico y el fenómeno de El Niño?'],
    hallazgos: [{ texto: 'El análisis de contexto solo considera el impacto de la organización sobre el ambiente, omitiendo las condiciones ambientales que pueden afectarla.', severidad: 'NC menor' }],
    legal: ['ley-28611'],
    trampa: 'La mayoría de organizaciones copia el contexto de su SGC y olvida la mitad ambiental de la doble materialidad.'
  },
  {
    id: '14001:5.2',
    num: '5.2',
    titulo: 'Política ambiental',
    color: '#16A34A',
    resumen: 'La alta dirección debe establecer una política apropiada al propósito y contexto, incluida la naturaleza, magnitud e impactos ambientales de sus actividades, productos y servicios, con tres compromisos mínimos: protección del medio ambiente (incluida la prevención de la contaminación y otros compromisos específicos pertinentes al contexto), cumplimiento de los requisitos legales y otros requisitos, y mejora continua del SGA para mejorar el desempeño ambiental.',
    diferencia45001: 'ISO 14001 abre "protección del medio ambiente" a compromisos específicos: uso sostenible de recursos, mitigación y adaptación al cambio climático, protección de la biodiversidad y los ecosistemas. ISO 45001 no tiene equivalente.',
    evidencia: ['Política con los 3 compromisos identificables', 'Compromisos específicos coherentes con el contexto (si opera en cuenca con estrés hídrico, debe aparecer el agua)'],
    preguntas: ['¿Dónde está el compromiso de protección del medio ambiente más allá de la prevención de la contaminación?', '¿Por qué eligieron estos compromisos específicos y no otros?'],
    hallazgos: [{ texto: 'La política ambiental no incluye compromisos específicos pertinentes al contexto pese a operar en una zona de estrés hídrico severo.', severidad: 'NC menor' }],
    legal: ['ley-28611'],
    trampa: 'Política ambiental idéntica a la de una empresa de otro sector: señal inmediata de que no derivó del contexto ni de los aspectos significativos.'
  },
  {
    id: '14001:6.1.2',
    num: '6.1.2',
    titulo: 'Aspectos ambientales',
    color: '#16A34A',
    resumen: 'Determinar los aspectos ambientales de sus actividades, productos y servicios que puede controlar y aquellos sobre los que puede influir, y sus impactos ambientales asociados, desde una PERSPECTIVA DE CICLO DE VIDA. Considerar cambios (desarrollos nuevos o planificados, actividades nuevas o modificadas), condiciones anormales y situaciones de emergencia razonablemente previsibles. Determinar los aspectos significativos mediante criterios establecidos, y comunicarlos entre los diferentes niveles y funciones.',
    diferencia45001: 'Es el análogo del IPERC, pero el objeto protegido es el ambiente, no la persona. Y añade dos exigencias que ISO 45001 no tiene: perspectiva de ciclo de vida y la distinción explícita entre lo que se CONTROLA y lo que se INFLUYE.',
    detalleClave: {
      condiciones: [
        { tipo: 'Normal', descripcion: 'Operación rutinaria en régimen estable.', ejemplo: 'Consumo de agua en proceso de lavado.' },
        { tipo: 'Anormal', descripcion: 'Arranques, paradas, mantenimiento, sobrecarga: previsible pero no rutinario.', ejemplo: 'Emisión elevada durante el arranque del caldero.' },
        { tipo: 'Emergencia', descripcion: 'Situación no planificada y razonablemente previsible.', ejemplo: 'Derrame de hidrocarburo por rotura de línea.' }
      ],
      cicloVida: [
        'Adquisición de materias primas',
        'Diseño y desarrollo',
        'Producción / prestación del servicio',
        'Transporte y entrega',
        'Uso por el cliente',
        'Tratamiento al final de la vida útil y disposición final'
      ]
    },
    evidencia: [
      'Matriz de aspectos e impactos por proceso, con condición (normal/anormal/emergencia)',
      'Criterios de significancia documentados, objetivos y reproducibles',
      'Evidencia de consideración del ciclo de vida (al menos entradas aguas arriba y destino aguas abajo)',
      'Vínculo entre aspecto significativo y control operacional, objetivo o requisito legal'
    ],
    preguntas: [
      '¿Cuáles son sus aspectos ambientales significativos y con qué criterio los determinaron?',
      'Muéstreme cómo consideraron la perspectiva de ciclo de vida.',
      '¿Qué aspectos identificaron para condiciones de emergencia?',
      'Este aspecto es significativo: ¿dónde está su control operacional?'
    ],
    hallazgos: [
      { texto: 'La matriz de aspectos considera únicamente condiciones normales de operación; no incluye condiciones anormales ni situaciones de emergencia.', severidad: 'NC mayor' },
      { texto: 'No hay evidencia de consideración de la perspectiva de ciclo de vida.', severidad: 'NC menor' },
      { texto: 'Tres aspectos determinados como significativos no tienen control operacional, objetivo ni seguimiento asociado.', severidad: 'NC mayor' }
    ],
    legal: ['ley-28611', 'dl-1278', 'ley-29338'],
    trampa: 'Perspectiva de ciclo de vida NO es Análisis de Ciclo de Vida (ISO 14040/14044). La norma no exige un ACV completo; exige considerar las etapas del ciclo de vida sobre las que se tiene control o influencia. Exigir un ACV es un error del auditor.'
  },
  {
    id: '14001:6.1.3',
    num: '6.1.3',
    titulo: 'Requisitos legales y otros requisitos',
    color: '#16A34A',
    resumen: 'Determinar y tener acceso a los requisitos legales y otros requisitos relacionados con sus aspectos ambientales, determinar cómo aplican y tenerlos en cuenta al establecer, implementar, mantener y mejorar continuamente el SGA.',
    diferencia45001: 'Estructuralmente idéntico a §6.1.3 de ISO 45001, pero el universo normativo es otro: SEIA, ECA/LMP, residuos, agua, aire, suelo, biodiversidad, y sobre todo los COMPROMISOS DEL INSTRUMENTO DE GESTIÓN AMBIENTAL.',
    evidencia: [
      'Matriz legal ambiental por aspecto',
      'Matriz de compromisos del IGA (EIA/DIA/PAMA/ITS) con estado de cumplimiento y evidencia',
      'Títulos habilitantes vigentes: certificación ambiental, licencia de uso de agua, autorización de vertimiento, registro de generador, autorizaciones sectoriales'
    ],
    preguntas: [
      'Muéstreme la matriz de compromisos de su instrumento de gestión ambiental y el estado de cada uno.',
      '¿Su autorización de vertimiento está vigente? ¿Y la licencia de uso de agua?',
      '¿Cómo incorporaron el D. Leg. 1278 y su reglamento?'
    ],
    hallazgos: [
      { texto: 'La matriz legal cita la Ley 27314, derogada por el D. Leg. 1278.', severidad: 'NC menor' },
      { texto: 'Los compromisos del EIA no están trazados a un responsable ni a evidencia de cumplimiento.', severidad: 'NC mayor' }
    ],
    legal: ['ley-28611', 'ley-27446', 'dl-1278', 'ley-29338', 'ley-29325'],
    trampa: 'En el Perú, los compromisos del IGA son "otros requisitos" de cumplimiento obligatorio y son lo primero que fiscaliza el OEFA. Un SGA que no los tiene mapeados uno por uno está desconectado de su principal fuente de riesgo legal.'
  },
  {
    id: '14001:8.1',
    num: '8.1',
    titulo: 'Planificación y control operacional',
    color: '#16A34A',
    resumen: 'Establecer, implementar, controlar y mantener los procesos necesarios: estableciendo criterios de operación y controlando conforme a ellos; controlando los cambios planificados y revisando las consecuencias de los no previstos; asegurando el control o influencia sobre los procesos contratados externamente; y, de forma coherente con la perspectiva de ciclo de vida, estableciendo controles en el diseño, determinando requisitos ambientales para la compra de productos y servicios, comunicando requisitos ambientales pertinentes a proveedores incluidos los contratistas, y considerando la necesidad de suministrar información sobre impactos potenciales asociados al transporte, uso, tratamiento al fin de la vida útil y disposición final.',
    diferencia45001: 'ISO 14001 lleva el control operacional hasta el diseño, las compras y la información al usuario final. Es un alcance de cadena de valor que ISO 45001 no tiene.',
    evidencia: [
      'Procedimientos e instructivos operativos con criterios ambientales',
      'Requisitos ambientales en órdenes de compra y contratos',
      'Comunicación de requisitos ambientales a proveedores y contratistas',
      'Programa de monitoreo ambiental ejecutado según el IGA',
      'Gestión de residuos: segregación, almacén central, manifiestos, EO-RS, SIGERSOL'
    ],
    preguntas: [
      '¿Qué requisitos ambientales incluyen en sus contratos con proveedores?',
      '¿Cómo controlan el proceso de transporte de residuos peligrosos que está contratado externamente?',
      'Muéstreme los manifiestos cerrados de los últimos 3 meses.'
    ],
    hallazgos: [
      { texto: 'Los manifiestos de residuos peligrosos de los últimos 4 embarques no cuentan con la copia de cierre firmada por la instalación de disposición final.', severidad: 'NC mayor' },
      { texto: 'No se comunican requisitos ambientales a los proveedores pese a que dos aspectos significativos se originan aguas arriba.', severidad: 'NC menor' }
    ],
    legal: ['dl-1278', 'ds-014-2017-minam', 'ley-29338', 'ley-27446'],
    trampa: 'Auditar el almacén central de residuos es el atajo más rápido y más honesto para leer la madurez real de un SGA. Lo que está en el patio no se puede maquillar el día antes.'
  },
  {
    id: '14001:8.2',
    num: '8.2',
    titulo: 'Preparación y respuesta ante emergencias',
    color: '#16A34A',
    resumen: 'Establecer, implementar y mantener los procesos necesarios para prepararse y responder a situaciones potenciales de emergencia identificadas en 6.1.2: preparar la respuesta para prevenir o mitigar impactos ambientales adversos; responder a las emergencias reales; tomar acciones para prevenir o mitigar las consecuencias apropiadas a la magnitud de la emergencia y al impacto ambiental potencial; probar periódicamente las acciones de respuesta planificadas cuando sea factible; revisar y modificar periódicamente los procesos y las acciones, en particular después de la ocurrencia de emergencias o de las pruebas; y proporcionar información y formación pertinentes a las partes interesadas pertinentes, incluidas las personas que trabajan bajo su control.',
    diferencia45001: 'Mismo esqueleto que §8.2 de ISO 45001, pero el objetivo es prevenir o mitigar el IMPACTO AMBIENTAL, no la lesión. Un mismo escenario (derrame) se planifica dos veces con objetivos distintos.',
    evidencia: ['Plan de contingencias ambiental', 'Kits antiderrame verificados y ubicados', 'Simulacros ambientales con evaluación', 'Registro de emergencias reales y su revisión posterior'],
    preguntas: ['¿Cuándo fue el último simulacro de derrame y qué se corrigió después?', '¿El kit antiderrame de esta zona está completo y quién lo verifica?'],
    hallazgos: [{ texto: 'El plan de contingencias no fue revisado tras el derrame ocurrido en enero.', severidad: 'NC mayor' }],
    legal: ['ley-28611', 'ley-29325'],
    trampa: 'Un solo simulacro "integral" que se registra como cumplimiento simultáneo de ISO 45001 §8.2 e ISO 14001 §8.2 es aceptable solo si el informe evalúa ambos objetivos por separado. Si el informe solo mide tiempo de evacuación, el requisito ambiental no está cubierto.'
  },
  {
    id: '14001:9.1.2',
    num: '9.1.2',
    titulo: 'Evaluación del cumplimiento',
    color: '#16A34A',
    resumen: 'Establecer, implementar y mantener los procesos necesarios para evaluar el cumplimiento de los requisitos legales y otros requisitos: determinar la frecuencia; evaluar y emprender acciones si es necesario; mantener el conocimiento y la comprensión de su estado de cumplimiento; y conservar información documentada como evidencia.',
    diferencia45001: 'Idéntico en estructura a ISO 45001 §9.1.2. En el Perú la diferencia práctica es el peso: el incumplimiento ambiental puede llegar a 30 000 UIT (Ley 29325), muy por encima del techo laboral.',
    evidencia: ['Informe de evaluación de cumplimiento legal ambiental', 'Conclusión explícita sobre el estado de cumplimiento', 'Plan de acción por incumplimiento'],
    preguntas: ['¿Cuál es hoy su estado de cumplimiento legal ambiental y cómo lo sabe?'],
    hallazgos: [{ texto: 'No se ha evaluado el cumplimiento de los compromisos del instrumento de gestión ambiental.', severidad: 'NC mayor' }],
    legal: ['ley-29325', 'ley-28611'],
    trampa: 'Un "cumple" declarado sin evidencia por requisito es una conclusión sin sustento: el auditor debe muestrear y pedir el respaldo de al menos los requisitos de mayor riesgo.'
  },
  {
    id: '14001:10.2',
    num: '10.2',
    titulo: 'No conformidad y acción correctiva',
    color: '#16A34A',
    resumen: 'Al ocurrir una no conformidad: reaccionar y, según aplique, tomar acciones para controlarla y corregirla y hacer frente a las consecuencias, incluida la mitigación de los impactos ambientales adversos; evaluar la necesidad de acciones para eliminar las causas y evitar que vuelva a ocurrir; implementar las acciones; revisar su eficacia; y hacer cambios al SGA si es necesario.',
    diferencia45001: 'ISO 14001 §10.2 añade expresamente "mitigar los impactos ambientales adversos": la reacción no termina en controlar el evento, incluye reparar el daño ambiental.',
    evidencia: ['Registro de NC con corrección, análisis de causa, acción correctiva y verificación de eficacia', 'Evidencia de mitigación del impacto (remediación, limpieza, restauración)'],
    preguntas: ['Tras el derrame, ¿qué acciones de mitigación del impacto ambiental ejecutaron y cómo verificaron su suficiencia?'],
    hallazgos: [{ texto: 'Se controló el derrame pero no se evaluó ni remedió la afectación del suelo.', severidad: 'NC mayor' }],
    legal: ['ley-28611', 'ds-011-2017-minam', 'ley-29325'],
    trampa: 'En el Perú, la obligación de reparar es independiente de la multa (art. IX de la Ley 28611). Cerrar una NC ambiental sin remediación deja viva la responsabilidad.'
  }
];

/** ─────────────── ISO 19011:2018 — el puente hacia la auditoría ─────────────── */

export const META_19011 = {
  norma: 'ISO 19011:2018',
  titulo: 'Directrices para la auditoría de los sistemas de gestión',
  publicacion: '2018 (3.ª edición)',
  naturaleza: 'Es una guía, NO una norma certificable ni de requisitos. Aplica a auditorías internas (primera parte) y a auditorías a proveedores (segunda parte).',
  noAplica: 'Para las auditorías de certificación (tercera parte) el documento aplicable es ISO/IEC 17021-1, que sí contiene requisitos para los organismos de certificación.',
  compraOficial: 'https://www.iso.org/standard/70017.html',
  novedad2018: 'Incorpora el enfoque basado en riesgos en todo el proceso de auditoría y añade el séptimo principio: enfoque basado en riesgos.'
};

export const PRINCIPIOS_AUDITORIA = [
  { n: 1, nombre: 'Integridad', descripcion: 'El fundamento de la profesionalidad: desempeñarse con honestidad, diligencia y responsabilidad; observar y cumplir los requisitos legales; demostrar competencia; ser imparcial; ser sensible a cualquier influencia sobre el juicio.', enFalla: 'Un auditor que negocia el hallazgo a cambio del contrato del próximo año destruye el valor de toda la cadena de certificación.', color: '#6D28D9' },
  { n: 2, nombre: 'Presentación imparcial', descripcion: 'Obligación de informar con veracidad y exactitud: los hallazgos, conclusiones e informes reflejan con veracidad las actividades de auditoría; se informan los obstáculos significativos y las opiniones divergentes no resueltas.', enFalla: 'Suavizar una NC mayor a menor por presión del cliente. Es la falta ética más común y la más difícil de detectar.', color: '#DC2626' },
  { n: 3, nombre: 'Debido cuidado profesional', descripcion: 'Aplicación de diligencia y juicio al auditar: los auditores actúan conforme a la importancia de la tarea y a la confianza depositada por el cliente y otras partes interesadas.', enFalla: 'Auditar 3 días lo que requiere 8 y firmar conformidad. La insuficiencia de tiempo de auditoría es un riesgo estructural del negocio de la certificación.', color: '#EA580C' },
  { n: 4, nombre: 'Confidencialidad', descripcion: 'Seguridad de la información: discreción en el uso y protección de la información adquirida; no usarla para beneficio personal ni de forma que perjudique los intereses legítimos del auditado.', enFalla: 'Comentar la debilidad de un auditado con su competidor. Fin de la carrera profesional.', color: '#CA8A04' },
  { n: 5, nombre: 'Independencia', descripcion: 'La base de la imparcialidad y de la objetividad de las conclusiones. Los auditores son independientes de la actividad auditada siempre que sea factible, y están libres de sesgo y conflicto de intereses.', enFalla: 'Auditar el proceso del que uno es responsable. En organizaciones pequeñas se resuelve con auditoría cruzada o auditor externo, nunca con autoauditoría.', color: '#059669' },
  { n: 6, nombre: 'Enfoque basado en la evidencia', descripcion: 'El método racional para alcanzar conclusiones fiables y reproducibles en un proceso sistemático. La evidencia es verificable y se basa en muestras de la información disponible.', enFalla: 'Redactar un hallazgo por percepción, sin evidencia trazable. El hallazgo cae en la primera apelación.', color: '#2563EB' },
  { n: 7, nombre: 'Enfoque basado en riesgos', descripcion: 'Considerar los riesgos y las oportunidades a lo largo de todo el proceso de auditoría: en la planificación, la ejecución y el informe, para asegurar que la auditoría se centre en lo importante para el cliente.', enFalla: 'Auditar con la misma profundidad el proceso de archivo y el proceso de trabajos en caliente. Es el principio nuevo de la edición 2018.', color: '#0891B2' }
];

export const PROCESO_AUDITORIA = [
  {
    fase: 1,
    nombre: 'Inicio de la auditoría',
    clausula: '6.2',
    actividades: ['Establecer contacto con el auditado', 'Determinar la viabilidad de la auditoría (información suficiente, cooperación, tiempo y recursos)'],
    entregable: 'Confirmación de viabilidad',
    tip: 'Si la auditoría no es viable, decirlo ANTES. Una auditoría inviable ejecutada igual es una auditoría inválida.'
  },
  {
    fase: 2,
    nombre: 'Preparación de las actividades',
    clausula: '6.3',
    actividades: ['Revisión de la información documentada', 'Planificación de la auditoría con enfoque de riesgos', 'Asignación de tareas al equipo auditor', 'Preparación de la información documentada de trabajo (listas de verificación, planes de muestreo)'],
    entregable: 'Plan de auditoría + listas de verificación',
    tip: 'El plan de auditoría se acuerda con el auditado, no se le impone. Los cambios se renegocian y se documentan.'
  },
  {
    fase: 3,
    nombre: 'Realización de las actividades',
    clausula: '6.4',
    actividades: ['Reunión de apertura', 'Comunicación durante la auditoría', 'Disponibilidad y acceso a la información', 'Revisión de información documentada mientras se audita', 'Recopilación y verificación de la información', 'Generación de hallazgos', 'Determinación de conclusiones', 'Reunión de cierre'],
    entregable: 'Hallazgos con evidencia y conclusiones',
    tip: 'Regla de oro: ningún hallazgo debe sorprender al auditado en la reunión de cierre. Todo se comunica cuando se detecta.'
  },
  {
    fase: 4,
    nombre: 'Preparación y distribución del informe',
    clausula: '6.5',
    actividades: ['Preparación del informe', 'Distribución del informe'],
    entregable: 'Informe de auditoría',
    tip: 'El informe es propiedad del cliente de la auditoría y su distribución debe estar acordada. Un informe filtrado es una falta de confidencialidad.'
  },
  {
    fase: 5,
    nombre: 'Finalización de la auditoría',
    clausula: '6.6',
    actividades: ['Cierre formal', 'Conservación o disposición de documentos', 'Lecciones aprendidas'],
    entregable: 'Auditoría cerrada',
    tip: 'La auditoría termina cuando se cumplen las actividades del plan y se distribuye el informe, no cuando se cierran las acciones correctivas.'
  },
  {
    fase: 6,
    nombre: 'Seguimiento de la auditoría',
    clausula: '6.7',
    actividades: ['Verificación de la implementación y eficacia de las correcciones y acciones correctivas'],
    entregable: 'Evidencia de cierre eficaz',
    tip: 'El seguimiento puede ser parte de una auditoría posterior. La verificación de eficacia exige evidencia nueva, no la promesa del plan de acción.'
  }
];

export const TIPOS_HALLAZGO = [
  {
    tipo: 'No conformidad mayor',
    definicion: 'Ausencia total de un requisito, falla sistémica en su implementación, o un conjunto de no conformidades menores sobre el mismo requisito que evidencian una falla del sistema. También cuando la desviación implica un riesgo significativo de que el producto/servicio no cumpla o de daño grave.',
    consecuencia: 'En certificación: impide la recomendación de certificación hasta su cierre verificado. Suele exigir verificación in situ.',
    ejemplo: 'No existe proceso de investigación de incidentes, o existe pero ninguno de los 12 incidentes del período fue investigado.',
    color: '#DC2626'
  },
  {
    tipo: 'No conformidad menor',
    definicion: 'Desviación aislada o puntual respecto de un requisito, que no evidencia falla sistémica y no compromete la capacidad del sistema para lograr los resultados previstos.',
    consecuencia: 'Requiere corrección, análisis de causa y acción correctiva con plan aceptado, normalmente verificable documentalmente.',
    ejemplo: 'De 20 registros de capacitación revisados, 2 carecen de la evaluación de eficacia.',
    color: '#EA580C'
  },
  {
    tipo: 'Observación',
    definicion: 'Situación que, sin constituir incumplimiento actual de un requisito, podría derivar en no conformidad si no se atiende. Es una alerta temprana.',
    consecuencia: 'No exige acción correctiva formal, pero se documenta y se revisa en la siguiente auditoría.',
    ejemplo: 'El indicador de cumplimiento de inspecciones viene descendiendo tres meses consecutivos sin haber incumplido aún la meta.',
    color: '#CA8A04'
  },
  {
    tipo: 'Oportunidad de mejora',
    definicion: 'Sugerencia para incrementar la eficacia o eficiencia del sistema, sin relación con un incumplimiento.',
    consecuencia: 'Su adopción es decisión del auditado. El auditor de tercera parte NO puede consultar ni prescribir la solución (ISO/IEC 17021-1).',
    ejemplo: 'Integrar la matriz IPERC y la de aspectos ambientales en una sola herramienta reduciría la duplicidad de mantenimiento.',
    color: '#0891B2'
  },
  {
    tipo: 'Conformidad / Fortaleza',
    definicion: 'Cumplimiento demostrado, o práctica que excede el requisito y merece ser destacada y replicada.',
    consecuencia: 'Se documenta en el informe. Sostiene la credibilidad del auditor: un informe sin fortalezas es tan sospechoso como uno sin hallazgos.',
    ejemplo: 'El programa de reporte de casi-accidentes alcanza 4.2 reportes por trabajador/año con 91 % de cierre, muy por encima del referente sectorial.',
    color: '#059669'
  }
];

export const ANATOMIA_NC = {
  titulo: 'Anatomía de una no conformidad bien redactada',
  formula: 'REQUISITO + EVIDENCIA OBJETIVA + DESVIACIÓN',
  componentes: [
    { parte: 'Requisito', descripcion: 'Cita exacta de la cláusula, artículo o documento interno incumplido.', ejemplo: 'ISO 45001:2018 §8.1.2 y procedimiento PR-SST-04 v3, ítem 5.2.' },
    { parte: 'Evidencia objetiva', descripcion: 'Hecho verificable, trazable y reproducible: qué, dónde, cuándo, cuál documento, quién.', ejemplo: 'En la matriz IPERC-PROD v5 del 12/03/2026, los riesgos R-014, R-019 y R-023, clasificados como Importantes, tienen como único control determinado "uso de EPP y capacitación".' },
    { parte: 'Desviación', descripcion: 'Explicación de por qué eso incumple el requisito. Sin juicios sobre personas.', ejemplo: 'No se evidenció la aplicación de la jerarquía de controles: no existe registro del análisis de eliminación, sustitución ni controles de ingeniería previo a la determinación del control administrativo y de EPP.' }
  ],
  malaPractica: [
    '❌ "El IPERC está mal hecho." → Juicio, no hallazgo.',
    '❌ "Se recomienda contratar un especialista." → Consultoría prohibida en auditoría de tercera parte.',
    '❌ "El supervisor Juan Pérez no capacitó a su personal." → Persona señalada; el hallazgo es del sistema, no del individuo.',
    '❌ "Faltan registros." → Sin especificar cuáles, dónde ni contra qué requisito.'
  ],
  buenaPractica:
    '✅ "Requisito: ISO 45001:2018 §7.2. Evidencia: de 20 legajos de personal revisados en el área de mantenimiento, los legajos 04, 09 y 17 —correspondientes a operadores de equipos de izaje— no contienen evidencia de evaluación de competencia ni autorización interna vigente. Desviación: la organización no aseguró la competencia de trabajadores cuyas actividades afectan el desempeño de la SST."'
};

export const TECNICAS_AUDITORIA = [
  { tecnica: 'Entrevista', uso: 'Verificar comprensión, conciencia y práctica real.', tip: 'Preguntas abiertas primero ("cuénteme cómo hace…"), cerradas para confirmar. Nunca preguntas que sugieran la respuesta.', riesgo: 'Sesgo de deseabilidad: el entrevistado dice lo que cree que quieres oír. Triangular siempre con documento y observación.' },
  { tecnica: 'Observación en campo', uso: 'Contrastar lo escrito con lo hecho.', tip: 'Observar sin anunciar el foco. Mirar guardas, EPP en uso real, orden, señalización, permisos vigentes en el punto de trabajo.', riesgo: 'Efecto Hawthorne: la conducta cambia al ser observada. Mirar también los rastros (desgaste, atajos marcados en el piso, guardas con marcas de retiro).' },
  { tecnica: 'Revisión documental', uso: 'Verificar existencia, vigencia, aprobación y coherencia.', tip: 'Muestreo dirigido a riesgo, no aleatorio puro. Pedir el documento y luego su evidencia de uso.', riesgo: 'Documentitis: confundir carpeta ordenada con sistema eficaz.' },
  { tecnica: 'Trazabilidad hacia adelante (forward tracing)', uso: 'Partir de un requisito o peligro y seguirlo hasta su control y verificación.', tip: 'Peligro → IPERC → control → procedimiento → capacitación → supervisión → registro.', riesgo: 'Consume tiempo; reservarla para procesos críticos.' },
  { tecnica: 'Trazabilidad hacia atrás (backward tracing)', uso: 'Partir de un registro o un evento y remontarse a su origen.', tip: 'Accidente → investigación → causa → acción → actualización del IPERC → capacitación derivada.', riesgo: 'Es la técnica más reveladora de sistemas rotos: casi siempre se corta en algún eslabón.' },
  { tecnica: 'Muestreo', uso: 'Alcanzar conclusiones razonables sin auditar el 100 %.', tip: 'Documentar el criterio y el tamaño de la muestra. Estratificar por turno, área, contratista y riesgo.', riesgo: 'Muestra que el auditado elige. Selecciona tú los ítems, siempre.' },
  { tecnica: 'Triangulación', uso: 'Confirmar un hallazgo desde tres fuentes independientes.', tip: 'Documento + entrevista + observación. Si las tres coinciden, el hallazgo es inatacable.', riesgo: 'Sin triangulación, el hallazgo cae en la reunión de cierre.' }
];

export const COMPETENCIA_AUDITOR = {
  base: 'ISO 19011:2018 cláusula 7 — Competencia y evaluación de los auditores',
  atributos: ['Ético', 'De mentalidad abierta', 'Diplomático', 'Observador', 'Perceptivo', 'Versátil', 'Tenaz', 'Decidido', 'Seguro de sí mismo', 'Abierto a la mejora', 'Culturalmente sensible', 'Colaborador'],
  conocimientos: [
    'Principios, procedimientos y métodos de auditoría',
    'Normas de sistemas de gestión y documentos de referencia',
    'Contexto organizacional del auditado',
    'Requisitos legales y contractuales aplicables',
    'Disciplina y sector específicos (para ISO 45001: peligros, riesgos, jerarquía de controles, factores humanos, legislación de SST)'
  ],
  evaluacion: ['Revisión de registros', 'Retroalimentación', 'Entrevista', 'Observación', 'Examen', 'Revisión posterior a la auditoría'],
  liderEquipo: 'El líder del equipo auditor necesita competencia adicional para gestionar el proceso, dirigir al equipo, resolver conflictos, tomar decisiones sobre hallazgos y representar al equipo ante el auditado.'
};
