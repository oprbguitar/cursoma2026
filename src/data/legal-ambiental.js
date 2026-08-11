/**
 * legal-ambiental.js — Marco normativo ambiental peruano aplicable al módulo 7
 * (Legislación y fiscalización ambiental) y a la interpretación de ISO 14001:2015.
 *
 * Actualizado a agosto de 2026. Material de estudio; verificar vigencia en la fuente oficial.
 */

export const INSTITUCIONALIDAD_AMBIENTAL = [
  {
    sigla: 'MINAM',
    nombre: 'Ministerio del Ambiente',
    rol: 'Ente rector del Sistema Nacional de Gestión Ambiental (SNGA). Formula política, aprueba ECA y LMP, y conduce el SEIA.',
    web: 'https://www.gob.pe/minam',
    auditor: 'Cuando busques el estándar aplicable, la fuente primaria es MINAM. El SINIA es su repositorio normativo.'
  },
  {
    sigla: 'OEFA',
    nombre: 'Organismo de Evaluación y Fiscalización Ambiental',
    rol: 'Ente rector del SINEFA. Evalúa, supervisa, fiscaliza y sanciona. Dicta medidas administrativas (correctivas, cautelares) y multas.',
    web: 'https://www.gob.pe/oefa',
    auditor: 'El OEFA fiscaliza el cumplimiento del instrumento de gestión ambiental. Su primera pregunta siempre es: “muéstreme sus compromisos y el estado de cada uno”.'
  },
  {
    sigla: 'SENACE',
    nombre: 'Servicio Nacional de Certificación Ambiental para las Inversiones Sostenibles',
    rol: 'Revisa y aprueba los EIA detallados (EIA-d) de los proyectos de inversión de alcance nacional y multirregional, y administra la Ventanilla Única.',
    web: 'https://www.gob.pe/senace',
    auditor: 'Si el proyecto es EIA-d y de alcance nacional, la autoridad es SENACE, no el sector. Confundir la autoridad competente invalida el trámite.'
  },
  {
    sigla: 'ANA',
    nombre: 'Autoridad Nacional del Agua',
    rol: 'Otorga licencias de uso de agua, autorizaciones de vertimiento y reúso; fiscaliza recursos hídricos (Ley 29338).',
    web: 'https://www.gob.pe/ana',
    auditor: 'Licencia de uso ≠ autorización de vertimiento. Son dos títulos habilitantes distintos y ambos se auditan por separado.'
  },
  {
    sigla: 'SERFOR',
    nombre: 'Servicio Nacional Forestal y de Fauna Silvestre',
    rol: 'Gestiona el patrimonio forestal y de fauna silvestre (Ley 29763).',
    web: 'https://www.gob.pe/serfor',
    auditor: 'Aplica cuando el proyecto implica desbosque o afectación de fauna: se requiere autorización previa.'
  },
  {
    sigla: 'SERNANP',
    nombre: 'Servicio Nacional de Áreas Naturales Protegidas',
    rol: 'Administra las ANP y emite opinión técnica vinculante sobre proyectos en ANP o su zona de amortiguamiento.',
    web: 'https://www.gob.pe/sernanp',
    auditor: 'La opinión técnica vinculante del SERNANP es requisito de validez del IGA si el proyecto toca ANP o zona de amortiguamiento.'
  },
  {
    sigla: 'OSINERGMIN',
    nombre: 'Organismo Supervisor de la Inversión en Energía y Minería',
    rol: 'Supervisa la seguridad de las operaciones de energía y minería (la fiscalización ambiental de gran y mediana minería pasó al OEFA).',
    web: 'https://www.gob.pe/osinergmin',
    auditor: 'Reparto clásico: seguridad de infraestructura → OSINERGMIN; ambiente → OEFA; seguridad y salud laboral → SUNAFIL/MINEM según el caso.'
  },
  {
    sigla: 'INACAL',
    nombre: 'Instituto Nacional de Calidad',
    rol: 'Rector del Sistema Nacional para la Calidad. Aprueba las NTP y, mediante INACAL-DA, acredita laboratorios y organismos de certificación e inspección.',
    web: 'https://www.gob.pe/inacal',
    auditor: 'Todo informe de monitoreo ambiental u ocupacional debe provenir de un laboratorio acreditado por INACAL-DA con el ensayo específico en su alcance. Verificar el alcance, no solo el logo.'
  }
];

export const NORMAS_AMBIENTALES = [
  {
    id: 'ley-28611',
    tipo: 'Ley',
    numero: 'Ley N.° 28611',
    nombre: 'Ley General del Ambiente',
    publicacion: '15 de octubre de 2005',
    emisor: 'Congreso de la República',
    estado: 'Vigente',
    enlace: 'https://sinia.minam.gob.pe/normas/ley-general-ambiente',
    resumen:
      'Norma ordenadora del marco normativo legal para la gestión ambiental en el Perú. Establece principios, derechos y deberes, y los instrumentos de gestión ambiental.',
    articulosClave: [
      { art: 'Art. I y II Título Preliminar', titulo: 'Derecho y deber', contenido: 'Toda persona tiene el derecho irrenunciable a vivir en un ambiente saludable y el deber de contribuir a una efectiva gestión ambiental.', auditor: 'Base constitucional operativa (art. 2.22 de la Constitución) para las acciones de amparo ambiental.' },
      { art: 'Art. VI', titulo: 'Principio de prevención', contenido: 'La gestión ambiental tiene como objetivo prioritario prevenir, vigilar y evitar la degradación ambiental.', auditor: 'Espejo del deber de prevención del art. I de la Ley 29783: la lógica es la misma en SST y ambiente.' },
      { art: 'Art. VII', titulo: 'Principio precautorio', contenido: 'La falta de certeza absoluta no debe usarse como razón para postergar medidas eficaces y eficientes que impidan la degradación.', auditor: 'Argumento que la autoridad usa para exigir controles aun sin evidencia científica concluyente.' },
      { art: 'Art. IX', titulo: 'Responsabilidad ambiental', contenido: 'El causante de la degradación está obligado a adoptar medidas de restauración, rehabilitación o reparación, o a compensar en términos ambientales.', auditor: 'Sustento de las medidas correctivas del OEFA: la multa no sustituye la obligación de reparar.' },
      { art: 'Art. 24', titulo: 'SEIA', contenido: 'Toda actividad susceptible de generar impactos ambientales negativos significativos está sujeta al SEIA.', auditor: 'Operar sin certificación ambiental cuando corresponde es la infracción ambiental más grave posible: no admite subsanación posterior.' },
      { art: 'Art. 74–75', titulo: 'Responsabilidad del titular', contenido: 'El titular de operaciones es responsable por las emisiones, efluentes, descargas y demás impactos negativos que se generen sobre el ambiente, la salud y los recursos naturales.', auditor: 'Incluye lo generado por contratistas: la responsabilidad ambiental no se terceriza.' }
    ],
    iso: ['14001:4.2', '14001:6.1.3', '14001:8.1'],
    evidencia: ['Matriz de requisitos legales ambientales con evaluación de cumplimiento', 'Certificación ambiental vigente'],
    trampas: ['Confundir la Ley General del Ambiente (marco) con la norma sectorial aplicable (específica y más exigente).'],
    peso: 9
  },
  {
    id: 'ley-27446',
    tipo: 'Ley',
    numero: 'Ley N.° 27446',
    nombre: 'Ley del Sistema Nacional de Evaluación del Impacto Ambiental (SEIA)',
    publicacion: '23 de abril de 2001',
    emisor: 'Congreso de la República',
    estado: 'Vigente. Reglamento: D.S. N.° 019-2009-MINAM',
    enlace: 'https://sinia.minam.gob.pe/normas/ley-sistema-nacional-evaluacion-impacto-ambiental',
    resumen:
      'Crea el sistema único y coordinado de identificación, prevención, supervisión, control y corrección anticipada de los impactos ambientales negativos.',
    articulosClave: [
      { art: 'Art. 4', titulo: 'Categorías del SEIA', contenido: 'Categoría I: Declaración de Impacto Ambiental (DIA) — impactos leves. Categoría II: Estudio de Impacto Ambiental Semidetallado (EIA-sd) — impactos moderados. Categoría III: Estudio de Impacto Ambiental Detallado (EIA-d) — impactos significativos.', auditor: 'Las tres categorías son pregunta obligada. La categorización errónea (subclasificar para acelerar el permiso) es un riesgo legal mayor que el propio impacto.' },
      { art: 'Art. 3', titulo: 'Obligatoriedad', contenido: 'No podrá iniciarse la ejecución de proyectos ni actividades de servicios y comercio y ninguna autoridad podrá aprobarlos sin la certificación ambiental.', auditor: 'La certificación ambiental es previa. "Regularizar" después no existe como figura ordinaria.' },
      { art: 'Instrumentos complementarios', titulo: 'ITS, PAMA, IGA correctivos', contenido: 'Informe Técnico Sustentatorio (ITS) para modificaciones de impacto no significativo; instrumentos correctivos para actividades en curso.', auditor: 'El ITS tiene límites: usarlo para cambios que sí son significativos es una infracción frecuente y detectable comparando el ITS con el diseño real.' }
    ],
    iso: ['14001:6.1.2', '14001:6.1.3', '14001:8.1'],
    evidencia: ['Resolución de certificación ambiental', 'ITS y modificatorias aprobadas', 'Matriz de compromisos del IGA'],
    trampas: ['Tener la certificación ambiental y no haber trazado sus compromisos a un plan operativo verificable.'],
    peso: 9
  },
  {
    id: 'ds-019-2009-minam',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 019-2009-MINAM',
    nombre: 'Reglamento de la Ley del SEIA',
    publicacion: '25 de septiembre de 2009',
    emisor: 'MINAM',
    estado: 'Vigente',
    enlace: 'https://sinia.minam.gob.pe/normas/reglamento-ley-n-27446-ley-sistema-nacional-evaluacion-impacto',
    resumen: 'Detalla el procedimiento de certificación ambiental, contenidos mínimos de los estudios, participación ciudadana y seguimiento.',
    articulosClave: [
      { art: 'Anexo IV/V', titulo: 'Contenido mínimo de los estudios', contenido: 'Descripción del proyecto, línea base, identificación y evaluación de impactos, estrategia de manejo ambiental, plan de participación ciudadana, plan de cierre y plan de contingencias.', auditor: 'La "estrategia de manejo ambiental" es la fuente de los compromisos auditables. Es el documento que debes leer primero en una auditoría ambiental.' },
      { art: 'Participación ciudadana', titulo: 'Mecanismos', contenido: 'Talleres informativos, audiencias públicas, buzones de sugerencias, oficinas de información permanente.', auditor: 'La ausencia de evidencia de participación ciudadana puede invalidar el estudio, no solo generar multa.' }
    ],
    iso: ['14001:4.2', '14001:7.4'],
    evidencia: ['Actas de talleres y audiencias', 'Plan de manejo ambiental con responsables y frecuencias'],
    trampas: ['Tratar la participación ciudadana como un trámite: es un requisito de validez y una fuente de partes interesadas para §4.2.'],
    peso: 7
  },
  {
    id: 'ley-29325',
    tipo: 'Ley',
    numero: 'Ley N.° 29325',
    nombre: 'Ley del Sistema Nacional de Evaluación y Fiscalización Ambiental (SINEFA)',
    publicacion: '5 de marzo de 2009',
    emisor: 'Congreso de la República',
    estado: 'Vigente, modificada por la Ley 30011',
    enlace: 'https://sinia.minam.gob.pe/normas/ley-sistema-nacional-evaluacion-fiscalizacion-ambiental',
    resumen: 'Crea el SINEFA bajo rectoría del OEFA y define las funciones de evaluación, supervisión, fiscalización y sanción, y las medidas administrativas.',
    articulosClave: [
      { art: 'Art. 11', titulo: 'Funciones', contenido: 'Evaluación, supervisión directa, fiscalización y sanción, y aplicación de incentivos.', auditor: 'Cuatro funciones. Nota que "evaluación" (monitoreo del estado del ambiente) es distinta de "supervisión" (verificación del titular).' },
      { art: 'Art. 21–22', titulo: 'Medidas administrativas', contenido: 'Medidas preventivas, mandatos de carácter particular, medidas correctivas y medidas cautelares. Las multas llegan hasta 30 000 UIT.', auditor: 'El tope de 30 000 UIT (≈ S/ 165 millones con UIT 2026) es el dato que dimensiona el riesgo ambiental frente al laboral.' }
    ],
    iso: ['14001:6.1.3', '14001:9.1.2'],
    evidencia: ['Historial de supervisiones OEFA y estado de las medidas administrativas'],
    trampas: ['Cerrar una medida correctiva sin acreditar el resultado ambiental exigido: el cierre lo declara la autoridad, no el titular.'],
    peso: 8
  },
  {
    id: 'ley-29968',
    tipo: 'Ley',
    numero: 'Ley N.° 29968',
    nombre: 'Ley de creación del SENACE',
    publicacion: '20 de diciembre de 2012',
    emisor: 'Congreso de la República',
    estado: 'Vigente',
    enlace: 'https://www.gob.pe/senace',
    resumen: 'Crea el organismo público técnico especializado encargado de revisar y aprobar los EIA-d de proyectos de inversión de alcance nacional y multirregional.',
    articulosClave: [
      { art: 'Art. 3', titulo: 'Funciones', contenido: 'Aprobar EIA-d, implementar la Ventanilla Única de Certificación Ambiental y administrar el Registro Nacional de Consultoras Ambientales.', auditor: 'El Registro de Consultoras es auditable: contratar a una consultora no registrada invalida el estudio.' }
    ],
    iso: ['14001:6.1.3'],
    evidencia: ['Constancia de inscripción vigente de la consultora que elaboró el IGA'],
    trampas: ['Presentar un EIA-d ante el sector cuando la competencia ya fue transferida al SENACE.'],
    peso: 6
  },
  {
    id: 'dl-1278',
    tipo: 'Decreto Legislativo',
    numero: 'D. Leg. N.° 1278',
    nombre: 'Ley de Gestión Integral de Residuos Sólidos',
    publicacion: '23 de diciembre de 2016',
    emisor: 'Poder Ejecutivo',
    estado: 'Vigente. Reglamento: D.S. N.° 014-2017-MINAM. Deroga la Ley 27314.',
    enlace: 'https://sinia.minam.gob.pe/normas/decreto-legislativo-que-aprueba-ley-gestion-integral-residuos',
    resumen:
      'Reorienta la gestión de residuos hacia la economía circular: jerarquía de prevención, minimización, valorización y disposición final como última opción.',
    articulosClave: [
      { art: 'Art. 3', titulo: 'Jerarquía', contenido: 'Prevención y minimización → valorización material → valorización energética → disposición final.', auditor: 'Correlaciona con la perspectiva de ciclo de vida de ISO 14001 §6.1.2 y con la jerarquía de controles de ISO 45001 §8.1.2: la misma lógica de "elimina antes que trates".' },
      { art: 'Obligaciones del generador', titulo: 'Deberes', contenido: 'Segregar en la fuente, contar con Plan de Minimización y Manejo de Residuos Sólidos No Municipales, entregar residuos a EO-RS registrada, y declarar anualmente en SIGERSOL.', auditor: 'La declaración anual en SIGERSOL es una fecha dura: su omisión es infracción objetiva y de prueba inmediata.' },
      { art: 'Manifiesto de residuos peligrosos', titulo: 'Trazabilidad', contenido: 'Documento que acompaña el residuo peligroso desde el generador hasta la disposición final.', auditor: 'Debe cerrar el ciclo: copia devuelta y firmada por la instalación de disposición final. El manifiesto sin cierre es un residuo peligroso sin destino acreditado.' }
    ],
    iso: ['14001:6.1.2', '14001:8.1', '14001:8.2'],
    evidencia: ['Plan de Minimización y Manejo de RRSS', 'Manifiestos cerrados', 'Contrato y registro vigente de la EO-RS', 'Constancia SIGERSOL'],
    trampas: ['Entregar residuos peligrosos a un transportista sin registro vigente: la responsabilidad regresa al generador.'],
    peso: 8
  },
  {
    id: 'ds-014-2017-minam',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 014-2017-MINAM',
    nombre: 'Reglamento del D. Leg. 1278',
    publicacion: '21 de diciembre de 2017',
    emisor: 'MINAM',
    estado: 'Vigente',
    enlace: 'https://sinia.minam.gob.pe/normas/reglamento-decreto-legislativo-n-1278-decreto-legislativo-que',
    resumen: 'Detalla obligaciones del generador, clasificación de residuos, requisitos de almacenamiento central y de las EO-RS.',
    articulosClave: [
      { art: 'Almacenamiento central', titulo: 'Requisitos', contenido: 'Techado, piso impermeabilizado, señalizado, con contención secundaria para peligrosos, control de acceso y sistema contra incendio.', auditor: 'Inspección física rápida y de alto rendimiento: el almacén central revela el estado real del sistema ambiental en 5 minutos.' }
    ],
    iso: ['14001:8.1', '14001:8.2'],
    evidencia: ['Fotografías fechadas y checklist de inspección del almacén central'],
    trampas: ['Almacén "temporal" que en la práctica es permanente y sin las condiciones del central.'],
    peso: 6
  },
  {
    id: 'ley-29338',
    tipo: 'Ley',
    numero: 'Ley N.° 29338',
    nombre: 'Ley de Recursos Hídricos',
    publicacion: '31 de marzo de 2009',
    emisor: 'Congreso de la República',
    estado: 'Vigente. Reglamento: D.S. N.° 001-2010-AG',
    enlace: 'https://www.gob.pe/ana',
    resumen: 'Regula el uso y gestión integrada de los recursos hídricos. Crea el Sistema Nacional de Gestión de los Recursos Hídricos bajo rectoría de la ANA.',
    articulosClave: [
      { art: 'Derechos de uso', titulo: 'Títulos habilitantes', contenido: 'Licencia de uso de agua, permiso de uso y autorización de uso. Además, autorización de vertimiento de aguas residuales tratadas y autorización de reúso.', auditor: 'Cuatro títulos distintos. Muchos titulares tienen licencia de uso y vierten sin autorización de vertimiento: infracción independiente.' },
      { art: 'Art. 79–83', titulo: 'Vertimientos', contenido: 'Prohibición de verter aguas residuales sin tratamiento previo y sin autorización. Obligación de cumplir LMP y no transgredir los ECA del cuerpo receptor.', auditor: 'Aquí se cruzan LMP (obligación del titular) y ECA (calidad del cuerpo receptor). La autorización de vertimiento evalúa ambos.' }
    ],
    iso: ['14001:6.1.3', '14001:8.1', '14001:9.1.2'],
    evidencia: ['Licencia de uso de agua', 'Autorización de vertimiento', 'Reportes de monitoreo de efluentes'],
    trampas: ['Asumir que el cumplimiento de LMP exime del ECA: si el cuerpo receptor se degrada, la autoridad puede exigir cargas más estrictas.'],
    peso: 7
  },
  {
    id: 'ds-003-2017-minam',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 003-2017-MINAM',
    nombre: 'Estándares de Calidad Ambiental (ECA) para Aire',
    publicacion: '7 de junio de 2017',
    emisor: 'MINAM',
    estado: 'Vigente, complementado por el D.S. 011-2023-MINAM (ECA de cadmio, arsénico y cromo en PM10)',
    enlace: 'https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-aire-establecen-disposiciones',
    resumen:
      'Fija los ECA de aire para PM10, PM2.5, SO2, NO2, CO, O3, benceno, mercurio gaseoso total y plomo, con periodos de medición y criterios de cumplimiento.',
    articulosClave: [
      { art: 'Valores de referencia', titulo: 'Parámetros principales', contenido: 'PM2.5: 50 µg/m³ (24 h) y 25 µg/m³ (anual). PM10: 100 µg/m³ (24 h) y 50 µg/m³ (anual). SO2: 250 µg/m³ (24 h). NO2: 200 µg/m³ (1 h) y 100 µg/m³ (anual). CO: 30 000 µg/m³ (1 h) y 10 000 µg/m³ (8 h).', auditor: 'Verifica siempre el periodo de medición junto al valor: el mismo parámetro tiene umbrales distintos según se mida en 1 h, 8 h, 24 h o anual.' },
      { art: 'Naturaleza del ECA', titulo: 'Concepto', contenido: 'El ECA mide la concentración de sustancias en el ambiente (aire, agua, suelo) como cuerpo receptor. No es exigible directamente a una fuente individual como parámetro de sanción.', auditor: 'Distinción crítica de examen: ECA = calidad del ambiente; LMP = concentración en la emisión o efluente de la fuente. Al titular se le sanciona por LMP; el ECA orienta la gestión y puede endurecer permisos.' }
    ],
    iso: ['14001:6.1.3', '14001:9.1.1'],
    evidencia: ['Informes de monitoreo de calidad de aire por laboratorio acreditado', 'Estaciones y frecuencias conforme al IGA'],
    trampas: ['Reportar un ECA excedido como si fuera automáticamente una infracción del titular sin análisis de aporte de fuente.'],
    peso: 7
  },
  {
    id: 'ds-004-2017-minam',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 004-2017-MINAM',
    nombre: 'Estándares de Calidad Ambiental (ECA) para Agua',
    publicacion: '7 de junio de 2017',
    emisor: 'MINAM',
    estado: 'Vigente',
    enlace: 'https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-agua-establecen',
    resumen:
      'Compila y actualiza los ECA para agua en cuatro categorías: 1) poblacional y recreacional; 2) extracción, cultivo y otras actividades marino-costeras y continentales; 3) riego de vegetales y bebida de animales; 4) conservación del ambiente acuático.',
    articulosClave: [
      { art: 'Categorías', titulo: 'Clasificación', contenido: 'Cat. 1-A (agua potabilizable), 1-B (recreacional), Cat. 2 (actividades acuícolas y marino-costeras), Cat. 3 (riego y bebida animal), Cat. 4 (conservación del ambiente acuático: lagunas, ríos, ecosistemas costeros).', auditor: 'El ECA aplicable depende de la categoría asignada al cuerpo de agua por la ANA, no de la preferencia del titular.' }
    ],
    iso: ['14001:6.1.3', '14001:9.1.1'],
    evidencia: ['Clasificación del cuerpo receptor', 'Monitoreos aguas arriba y aguas abajo'],
    trampas: ['Monitorear solo aguas abajo: sin punto de control aguas arriba no se puede demostrar el aporte propio.'],
    peso: 6
  },
  {
    id: 'ds-011-2017-minam',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 011-2017-MINAM',
    nombre: 'Estándares de Calidad Ambiental (ECA) para Suelo',
    publicacion: '2 de diciembre de 2017',
    emisor: 'MINAM',
    estado: 'Vigente',
    enlace: 'https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-suelo',
    resumen: 'Fija los ECA de suelo por uso: agrícola, residencial/parques e industrial/extractivo, para parámetros orgánicos e inorgánicos.',
    articulosClave: [
      { art: 'Usos de suelo', titulo: 'Tres categorías', contenido: 'Suelo agrícola (más estricto), suelo residencial/parques y suelo comercial/industrial/extractivo (menos estricto).', auditor: 'El uso declarado condiciona el estándar. Un cambio de uso futuro (cierre de mina hacia uso agrícola) obliga a remediar contra el estándar más exigente.' }
    ],
    iso: ['14001:6.1.2', '14001:8.2'],
    evidencia: ['Caracterización de suelos', 'Plan de descontaminación de suelos cuando aplique'],
    trampas: ['Remediar contra el estándar industrial un terreno cuyo uso futuro comprometido es agrícola.'],
    peso: 5
  },
  {
    id: 'ds-085-2003-pcm',
    tipo: 'Decreto Supremo',
    numero: 'D.S. N.° 085-2003-PCM',
    nombre: 'Estándares Nacionales de Calidad Ambiental para Ruido',
    publicacion: '30 de octubre de 2003',
    emisor: 'Presidencia del Consejo de Ministros',
    estado: 'Vigente',
    enlace: 'https://sinia.minam.gob.pe/normas/reglamento-estandares-nacionales-calidad-ambiental-ruido',
    resumen: 'Establece los ECA de ruido por zona y horario, expresados en LAeqT.',
    articulosClave: [
      { art: 'Anexo 1', titulo: 'Valores por zona', contenido: 'Zona de protección especial: 50 dB día / 40 dB noche. Zona residencial: 60 / 50. Zona comercial: 70 / 60. Zona industrial: 80 / 70. Horario diurno 07:01–22:00; nocturno 22:01–07:00.', auditor: 'Tabla de memorización obligatoria. No confundir con los límites de exposición ocupacional a ruido (85 dB para 8 h, con criterio de duplicación de dosis), que pertenecen a SST, no a ambiente.' }
    ],
    iso: ['14001:6.1.3', '45001:6.1.2'],
    evidencia: ['Monitoreo de ruido ambiental en receptores sensibles', 'Monitoreo de ruido ocupacional (dosimetría) en puestos'],
    trampas: ['Presentar un monitoreo ambiental de ruido como evidencia de cumplimiento ocupacional: son normas, métodos y umbrales distintos.'],
    peso: 6
  },
  {
    id: 'ley-27314',
    tipo: 'Referencia histórica',
    numero: 'Ley N.° 27314',
    nombre: 'Ley General de Residuos Sólidos (derogada)',
    publicacion: '2000',
    emisor: 'Congreso de la República',
    estado: 'DEROGADA por el D. Leg. 1278',
    enlace: 'https://sinia.minam.gob.pe/',
    resumen: 'Se incluye como control de calidad de matrices legales: su presencia en una matriz vigente evidencia falta de actualización del proceso de §6.1.3.',
    articulosClave: [
      { art: '—', titulo: 'Uso en auditoría', contenido: 'Buscar la Ley 27314 en la matriz legal es un test rápido de vigencia documental.', auditor: 'Junto con el D.S. 009-2005-TR, son los dos "fósiles normativos" que más rápido delatan una matriz legal copiada y no mantenida.' }
    ],
    iso: ['14001:6.1.3'],
    evidencia: [],
    trampas: ['Citarla como norma vigente en un informe técnico.'],
    peso: 2
  }
];

/** ECA vs LMP — el concepto que más se pregunta y más se confunde. */
export const ECA_VS_LMP = {
  eca: {
    nombre: 'Estándar de Calidad Ambiental (ECA)',
    mide: 'Concentración de sustancias, parámetros físicos, químicos y biológicos presentes en el AIRE, AGUA o SUELO como cuerpo receptor.',
    sujeto: 'El ambiente (no una fuente específica).',
    exigible: 'No es exigible directamente a un titular como parámetro de sanción; es referente obligatorio para el diseño de instrumentos de gestión ambiental y de políticas públicas.',
    ejemplo: 'PM2.5 en aire ambiente: 50 µg/m³ en 24 h (D.S. 003-2017-MINAM).',
    color: '#0EA5E9'
  },
  lmp: {
    nombre: 'Límite Máximo Permisible (LMP)',
    mide: 'Concentración de elementos, sustancias o parámetros en las EMISIONES, EFLUENTES o descargas de una actividad, medidos en la fuente.',
    sujeto: 'La fuente/el titular de la actividad.',
    exigible: 'Sí. Su exceso es fiscalizable y sancionable directamente por la autoridad ambiental competente.',
    ejemplo: 'LMP de efluentes líquidos de actividades minero-metalúrgicas (D.S. 010-2010-MINAM).',
    color: '#F97316'
  },
  reglaMnemotecnica:
    'ECA = calidad del AMBIENTE que recibimos todos → no se multa al titular por el ECA. LMP = lo que SALE de tu chimenea o tu tubería → sí se multa. Si el examen dice "en el cuerpo receptor", es ECA; si dice "en el punto de descarga", es LMP.'
};

/** Flujo del procedimiento administrativo sancionador ambiental (OEFA). */
export const PAS_OEFA = [
  { paso: 1, etapa: 'Supervisión', detalle: 'Acción de supervisión directa (regular o especial). Se levanta acta con hallazgos y se pueden dictar medidas preventivas o mandatos de carácter particular.', plazo: 'Variable' },
  { paso: 2, etapa: 'Informe de supervisión', detalle: 'La Dirección de Supervisión evalúa y remite el informe con presuntas infracciones.', plazo: 'Variable' },
  { paso: 3, etapa: 'Inicio del PAS', detalle: 'Notificación de imputación de cargos por la autoridad instructora.', plazo: '—' },
  { paso: 4, etapa: 'Descargos', detalle: 'El administrado presenta descargos y ofrece medios probatorios.', plazo: '5 días hábiles prorrogables' },
  { paso: 5, etapa: 'Informe final de instrucción', detalle: 'La autoridad instructora concluye si hay o no responsabilidad y propone sanción y medidas correctivas.', plazo: '—' },
  { paso: 6, etapa: 'Resolución de primera instancia', detalle: 'La Dirección de Fiscalización y Aplicación de Incentivos resuelve: archiva, amonesta, multa y/o dicta medida correctiva.', plazo: '—' },
  { paso: 7, etapa: 'Apelación', detalle: 'Recurso ante el Tribunal de Fiscalización Ambiental (TFA).', plazo: '15 días hábiles' },
  { paso: 8, etapa: 'Agotamiento de la vía', detalle: 'Resuelto el TFA, procede la demanda contencioso-administrativa ante el Poder Judicial.', plazo: '3 meses' }
];
