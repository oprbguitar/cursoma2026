/**
 * certificacion.js — Rutas de certificación, organismos y enlaces verificables.
 *
 * ⚠️ PRECIOS Y FECHAS: son referenciales a agosto de 2026 y cambian con frecuencia.
 * Confirmar SIEMPRE con el proveedor antes de decidir. Cada ficha incluye el enlace
 * oficial para verificar en la fuente.
 */

export const ACLARACION_CERTIFICACION = {
  titulo: 'Curso aprobado ≠ auditor certificado',
  cuerpo: [
    'Aprobar un curso de **Auditor Líder ISO 45001 certificado por CQI/IRCA** te entrega el certificado del curso: la evidencia de que cumples el REQUISITO FORMATIVO del esquema. Es un paso, no el destino.',
    'La **certificación profesional / registro ante CQI/IRCA** es una solicitud individual posterior que exige además: experiencia laboral general, experiencia laboral específica en sistemas de gestión, un número mínimo de auditorías completas registradas (en días y como miembro del equipo auditor), y desarrollo profesional continuo.',
    'Los grados del registro IRCA escalan así: **Provisional Auditor → Auditor → Lead Auditor → Principal Auditor**.',
    'El certificado de curso tiene una **vigencia típica de 5 años** para efectos de postular al registro. Si dejas pasar ese plazo sin postular, el curso caduca como evidencia formativa.',
    'Para **auditar en nombre de un organismo de certificación** (tercera parte) se requiere además la calificación técnica por sector/código IAF del propio organismo y la testificación en campo, bajo ISO/IEC 17021-1.'
  ],
  posicionUC:
    'El certificado de **Interpretación de la norma ISO 45001:2018 (24 h)** de la Universidad Continental es formación en requisitos de la norma. Varios organismos exigen conocimiento previo de ISO 45001 "mediante un curso reconocido o equivalente" antes de un Lead Auditor: ese certificado suele servir como evidencia de conocimiento previo, pero la aceptación definitiva la decide el proveedor del curso de auditor. Confírmalo por escrito antes de matricularte.'
};

export const ORGANISMOS = [
  {
    id: 'sgs',
    nombre: 'SGS Academy Perú',
    tipo: 'Organismo de certificación + formación',
    pais: 'Perú',
    cursos: [
      { nombre: 'Auditor Líder IRCA ISO 45001:2018', horas: 40, modalidad: 'Presencial / virtual en vivo', precio: 'Bajo cotización', esquema: 'CQI/IRCA', nota: 'Incluye examen y evaluación continua. El certificado sirve para postular al registro CQI/IRCA.' },
      { nombre: 'Auditor Interno ISO 45001', horas: 16, modalidad: 'e-learning', precio: 'Referencial S/ 590 (IGV incl.)', esquema: 'Propio SGS', nota: 'Certificado SGS al aprobar con ≥ 80 %.' }
    ],
    web: 'https://sgsacademy.pe/producto/ecu-auditorlider-irca-45001/',
    webGeneral: 'https://www.sgs.com/es-pe',
    fortaleza: 'Marca global de certificación con presencia directa en Perú; el mismo organismo que audita, forma.',
    consideracion: 'Verificar cupos y fechas; los cursos IRCA suelen abrirse por convocatoria.'
  },
  {
    id: 'bureau-veritas',
    nombre: 'Bureau Veritas',
    tipo: 'Organismo de certificación + formación',
    pais: 'Perú / internacional (virtual)',
    cursos: [
      { nombre: 'Certificación Internacional de Auditor Líder ISO 45001:2018 (PR357)', horas: 40, modalidad: 'Online en vivo — 10 sesiones de 4 h (18:00–22:00)', precio: 'Consultar Perú', esquema: 'CQI/IRCA', nota: 'La sede Perú suele añadir una sesión bonus de 2 h sobre temas legales.' },
      { nombre: 'Auditor Líder ISO 14001:2015 (PR315)', horas: 40, modalidad: 'Online en vivo', precio: 'Referencia Perú ~ S/ 3,000', esquema: 'CQI/IRCA', nota: '' }
    ],
    web: 'https://capacitaciones.bureauveritas.com.pe/online/certificacion-internacional-de-auditor-lider-iso-450012018-pr357',
    webGeneral: 'https://www.bureauveritasformacion.com/irca.aspx',
    fortaleza: 'Horario nocturno compatible con jornada laboral completa; convocatorias frecuentes y también acceso al catálogo internacional en español.',
    consideracion: 'Confirmar si la convocatoria es la peruana o la europea: cambia el precio, la moneda y el huso horario.'
  },
  {
    id: 'tuv',
    nombre: 'TÜV Rheinland Perú',
    tipo: 'Organismo de certificación + formación',
    pais: 'Perú',
    cursos: [
      { nombre: 'Auditor Líder IRCA ISO 45001', horas: 40, modalidad: 'Presencial / virtual', precio: 'Bajo cotización', esquema: 'CQI/IRCA', nota: '' }
    ],
    web: 'https://www.tuv.com/peru/es/',
    webGeneral: 'https://www.tuv.com/peru/es/',
    fortaleza: 'Fuerte reconocimiento en sectores industrial y energético.',
    consideracion: 'La oferta de fechas en Perú es más espaciada; planificar con anticipación.'
  },
  {
    id: 'aenor',
    nombre: 'AENOR Perú',
    tipo: 'Organismo de certificación + formación',
    pais: 'Perú',
    cursos: [
      { nombre: 'Auditor Líder ISO 45001', horas: 40, modalidad: 'Presencial / virtual', precio: 'Referencial S/ 2,500 (impuestos incl.)', esquema: 'Propio AENOR / ISO 19011', nota: 'Formación específica de auditor líder alineada a ISO 19011.' },
      { nombre: 'Auditor Líder Trinorma ISO 9001 + ISO 14001 + ISO 45001', horas: 40, modalidad: 'Presencial / virtual', precio: 'Referencial S/ 3,500', esquema: 'Reconocimiento IQNet', nota: 'Cubre calidad, ambiente y SST en un solo programa.' }
    ],
    web: 'https://www.aenor.pe/',
    webGeneral: 'https://www.aenor.com/formacion',
    fortaleza: 'Mejor relación costo/horas del mercado peruano y la opción trinorma con reconocimiento IQNet.',
    consideracion: 'Verificar si el curso específico está certificado por CQI/IRCA o es reconocimiento propio/IQNet: cambia la ruta hacia el registro internacional.'
  },
  {
    id: 'cqi-irca',
    nombre: 'CQI / IRCA',
    tipo: 'Esquema de certificación profesional de auditores',
    pais: 'Reino Unido (alcance global)',
    cursos: [{ nombre: 'Registro profesional de auditores (no es un curso)', horas: null, modalidad: 'Solicitud individual', precio: 'Cuota anual de membresía', esquema: 'CQI/IRCA', nota: 'Aquí se postula tras aprobar un curso certificado y acreditar experiencia.' }],
    web: 'https://www.quality.org/',
    webGeneral: 'https://www.quality.org/irca-certificated-auditor',
    fortaleza: 'El registro de auditores con mayor reconocimiento internacional en sistemas de gestión.',
    consideracion: 'Requiere mantener desarrollo profesional continuo y pagar membresía para conservar el grado.'
  },
  {
    id: 'inacal',
    nombre: 'INACAL — Instituto Nacional de Calidad',
    tipo: 'Organismo nacional de normalización y acreditación',
    pais: 'Perú',
    cursos: [{ nombre: 'Cursos de normalización, metrología y calidad; venta oficial de normas técnicas', horas: null, modalidad: 'Variable', precio: 'Variable', esquema: 'Nacional', nota: 'Fuente oficial para adquirir el texto de las normas ISO en el Perú.' }],
    web: 'https://www.gob.pe/inacal',
    webGeneral: 'https://www.gob.pe/inacal',
    fortaleza: 'INACAL-DA acredita a los laboratorios y organismos de certificación que operan en el país.',
    consideracion: 'Consultar el directorio de acreditados para verificar el alcance de cualquier laboratorio que emita informes de monitoreo.'
  },
  {
    id: 'iso',
    nombre: 'ISO — International Organization for Standardization',
    tipo: 'Organismo internacional de normalización',
    pais: 'Suiza (global)',
    cursos: [{ nombre: 'Venta oficial de las normas', horas: null, modalidad: 'Online', precio: 'Por norma', esquema: '—', nota: 'ISO 45001:2018, ISO 14001:2015 e ISO 19011:2018.' }],
    web: 'https://www.iso.org/standard/63787.html',
    webGeneral: 'https://www.iso.org/',
    fortaleza: 'Texto oficial y actualizado de las normas.',
    consideracion: 'Estudiar con resúmenes de terceros y sin el texto oficial es la causa número uno de interpretaciones erróneas.'
  }
];

export const FUENTES_OFICIALES = [
  { nombre: 'SUNAFIL — Normatividad', url: 'https://www.sunafil.gob.pe/normatividad.html', desc: 'Normas, protocolos de inspección y directivas de fiscalización laboral.', cat: 'SST' },
  { nombre: 'MTPE — Normas legales', url: 'https://www.gob.pe/mtpe', desc: 'Ley 29783, D.S. 005-2012-TR, R.M. 050-2013-TR y modificatorias.', cat: 'SST' },
  { nombre: 'El Peruano — Búsqueda de normas', url: 'https://busquedas.elperuano.pe/', desc: 'Diario oficial: texto original de toda norma publicada.', cat: 'Legal' },
  { nombre: 'LP Derecho — Ley 29783 actualizada', url: 'https://lpderecho.pe/ley-seguridad-salud-trabajo-ley-29783-actualizado/', desc: 'Texto consolidado con modificatorias incorporadas. Útil para estudio; verificar contra la fuente oficial.', cat: 'Legal' },
  { nombre: 'LP Derecho — D.S. 005-2012-TR actualizado', url: 'https://lpderecho.pe/reglamento-ley-seguridad-salud-trabajo-ley-decreto-supremo-005-2012-tr-actualizado/', desc: 'Reglamento consolidado con modificatorias.', cat: 'Legal' },
  { nombre: 'SINIA — MINAM', url: 'https://sinia.minam.gob.pe/normas', desc: 'Sistema Nacional de Información Ambiental: repositorio normativo ambiental.', cat: 'Ambiental' },
  { nombre: 'OEFA', url: 'https://www.gob.pe/oefa', desc: 'Fiscalización ambiental, resoluciones del TFA y guías de supervisión.', cat: 'Ambiental' },
  { nombre: 'SENACE', url: 'https://www.gob.pe/senace', desc: 'Certificación ambiental, EIA-d y Registro Nacional de Consultoras Ambientales.', cat: 'Ambiental' },
  { nombre: 'MINAM — Calidad ambiental', url: 'https://www.minam.gob.pe/calidadambiental/normativa/', desc: 'ECA y LMP vigentes por componente.', cat: 'Ambiental' },
  { nombre: 'ANA', url: 'https://www.gob.pe/ana', desc: 'Licencias de uso de agua y autorizaciones de vertimiento.', cat: 'Ambiental' },
  { nombre: 'MINSA — Normas legales', url: 'https://www.gob.pe/minsa', desc: 'R.M. 312-2011/MINSA y protocolos de exámenes médico-ocupacionales.', cat: 'Salud' },
  { nombre: 'INACAL — Directorio de acreditados', url: 'https://www.gob.pe/inacal', desc: 'Verificación del alcance acreditado de laboratorios y organismos de certificación.', cat: 'Calidad' },
  { nombre: 'ISO — ISO 45001:2018', url: 'https://www.iso.org/standard/63787.html', desc: 'Texto oficial de la norma.', cat: 'ISO' },
  { nombre: 'ISO — ISO 14001:2015', url: 'https://www.iso.org/standard/60857.html', desc: 'Texto oficial de la norma.', cat: 'ISO' },
  { nombre: 'ISO — ISO 19011:2018', url: 'https://www.iso.org/standard/70017.html', desc: 'Directrices para la auditoría de los sistemas de gestión.', cat: 'ISO' },
  { nombre: 'CQI/IRCA — Auditor certificado', url: 'https://www.quality.org/irca-certificated-auditor', desc: 'Requisitos y grados del registro profesional de auditores.', cat: 'Certificación' },
  { nombre: 'OIT — NATLEX Perú', url: 'https://natlex.ilo.org/', desc: 'Base de datos de legislación laboral y de SST de la OIT.', cat: 'Internacional' },
  { nombre: 'EPG Universidad Continental', url: 'https://posgrado.ucontinental.edu.pe/', desc: 'Programa de Especialización SSOMA y repositorio de webinars.', cat: 'Formación' }
];

export const COMPARATIVA_RUTAS = {
  titulo: '¿Lead Auditor ISO 45001 (CQI/IRCA) o Auditor Líder Trinorma?',
  criterios: [
    { criterio: 'Reconocimiento internacional', irca: 'Alto: el registro CQI/IRCA es el más reconocido globalmente en sistemas de gestión.', trinorma: 'Medio-alto: reconocimiento IQNet, sólido en Iberoamérica y en el mercado peruano.' },
    { criterio: 'Amplitud temática', irca: 'Profundidad en un solo esquema (SST).', trinorma: 'Amplitud en tres esquemas (calidad + ambiente + SST) en las mismas 40 h.' },
    { criterio: 'Costo referencial', irca: 'Mayor. En Perú, típicamente bajo cotización; referencias internacionales del orden de € 1,000.', trinorma: 'Referencial S/ 3,500 (AENOR Perú), ~ S/ 1,000 sobre el ISO 45001 individual.' },
    { criterio: 'Ruta al registro profesional', irca: 'Directa: el certificado del curso es el requisito formativo para postular a CQI/IRCA.', trinorma: 'Indirecta: verificar si el curso específico está certificado por CQI/IRCA; si no, no habilita ese registro.' },
    { criterio: 'Encaje con perfil de Ing. Industrial', irca: 'Especialización profunda; ideal si el objetivo es auditar SST o trabajar para un organismo de certificación.', trinorma: 'Mayor versatilidad; ideal para jefaturas de sistemas integrados de gestión (SIG) en empresa.' },
    { criterio: 'Profundidad por norma', irca: '40 h dedicadas a una sola norma: mayor densidad de práctica de auditoría.', trinorma: '40 h repartidas en tres normas: cobertura amplia, menor profundidad por norma.' }
  ],
  recomendacion:
    'Si el objetivo es EJERCER como auditor (organismo de certificación, consultoría de auditoría, carrera internacional): Lead Auditor ISO 45001 certificado CQI/IRCA. Si el objetivo es LIDERAR sistemas integrados dentro de una empresa peruana y maximizar amplitud curricular por sol invertido: Auditor Líder Trinorma. Ambas rutas son compatibles con la base de 24 h de interpretación ISO 45001 que entrega el programa de la Universidad Continental — y ninguna de las dos sustituye la experiencia de auditoría, que es el requisito que más tiempo toma acreditar.'
};

export const CHECKLIST_ANTES_DE_MATRICULARSE = [
  { pregunta: '¿El curso está certificado por CQI/IRCA?', porQue: 'Solo los cursos certificados satisfacen el requisito formativo del registro internacional. "Reconocido", "avalado" o "internacional" no equivalen a certificado.', critico: true },
  { pregunta: '¿Cuál es el número de referencia del curso en el registro CQI/IRCA?', porQue: 'Un curso certificado tiene un número verificable. Pídelo y compruébalo en la web del CQI.', critico: true },
  { pregunta: '¿Incluye examen y evaluación continua?', porQue: 'El esquema CQI/IRCA exige ambos. Un curso "sin examen" no es un Lead Auditor certificado.', critico: true },
  { pregunta: '¿Se exige conocimiento previo de la norma y mi certificado de interpretación lo satisface?', porQue: 'Pídelo por escrito antes de pagar. La aceptación del prerrequisito la decide el proveedor.', critico: true },
  { pregunta: '¿Cuántas horas son y cómo se distribuyen?', porQue: 'El estándar es 40 h. Un curso de 24 h no es un Lead Auditor, es un Auditor Interno.', critico: true },
  { pregunta: '¿Cuál es la vigencia del certificado para postular al registro?', porQue: 'Típicamente 5 años. Planifica la acreditación de experiencia dentro de ese plazo.', critico: false },
  { pregunta: '¿El instructor es Lead Auditor en ejercicio o solo docente?', porQue: 'La diferencia entre aprender la norma y aprender a auditar está en la experiencia real del instructor.', critico: false },
  { pregunta: '¿Qué porcentaje del curso es práctica de auditoría (casos, role-play, redacción de NC)?', porQue: 'Un buen Lead Auditor es 50 % o más de práctica. Si es exposición de diapositivas, estás pagando por un curso de interpretación caro.', critico: false },
  { pregunta: '¿Emiten factura y el certificado indica horas, esquema y número de registro?', porQue: 'Un certificado sin horas ni esquema no sirve para acreditar nada ante un tercero.', critico: false }
];
