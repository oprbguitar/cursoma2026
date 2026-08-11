/**
 * perfiles.js — Interpretación multi-perfil.
 *
 * El mismo requisito significa cosas distintas según quién lo lea. Este módulo
 * modela ocho perfiles profesionales reales y su lectura de los temas centrales
 * del programa. Estudiar así entrena el músculo que exige un auditor líder:
 * poder argumentar desde cualquier silla de la mesa.
 */

export const PERFILES = [
  {
    id: 'auditor-lider',
    nombre: 'Auditor Líder ISO 45001 (tercera parte)',
    rol: 'Certificación',
    avatar: '⚖️',
    color: '#6D28D9',
    lente: 'Evidencia objetiva, trazabilidad y conformidad con el requisito. Ni consultoría ni opinión.',
    preguntaFirma: '¿Con qué evidencia me demuestra que esto se cumple de manera sistemática y no solo el día de la auditoría?',
    sesgo: 'Puede confundir la ausencia de documento con la ausencia de control. Su antídoto es ir a campo.',
    fraseTipo: 'La organización no evidenció la aplicación de la jerarquía de controles previa a la determinación del EPP como control principal.'
  },
  {
    id: 'inspector-sunafil',
    nombre: 'Inspector de trabajo (SUNAFIL)',
    rol: 'Fiscalización laboral',
    avatar: '🛡️',
    color: '#DC2626',
    lente: 'Tipicidad. Cada hecho se contrasta contra un artículo del RLGIT: ¿es leve, grave o muy grave? ¿Cuántos trabajadores afectados?',
    preguntaFirma: '¿Dónde está el registro que la ley le obliga a llevar, y desde cuándo está incompleto?',
    sesgo: 'Su marco es legal, no de eficacia. Un sistema puede ser sancionable y eficaz, o impecable en papel y sancionado por un registro faltante.',
    fraseTipo: 'Se verifica que el empleador no cuenta con el registro de monitoreo de agentes, infracción grave tipificada en el art. 27 del D.S. 019-2006-TR.'
  },
  {
    id: 'jefe-ssoma',
    nombre: 'Jefe SSOMA / Prevencionista de campo',
    rol: 'Implementación',
    avatar: '🦺',
    color: '#EA580C',
    lente: 'Viabilidad operativa. Lo que no se puede ejecutar con la dotación y el presupuesto reales, no existe.',
    preguntaFirma: '¿Quién lo va a hacer, con qué tiempo y con qué plata?',
    sesgo: 'Tiende a normalizar desviaciones por presión de producción. Su antídoto es la auditoría externa.',
    fraseTipo: 'El control de ingeniería está aprobado pero la orden de compra lleva 5 meses sin liberarse; mientras tanto sostenemos el riesgo con permiso y supervisión.'
  },
  {
    id: 'medico-ocupacional',
    nombre: 'Médico ocupacional',
    rol: 'Vigilancia de la salud',
    avatar: '🩺',
    color: '#059669',
    lente: 'Relación exposición–efecto y confidencialidad. El protocolo del EMO debe derivar del riesgo real del puesto.',
    preguntaFirma: '¿A qué está expuesto realmente este trabajador y desde hace cuántos años?',
    sesgo: 'Puede quedar aislado del sistema si no recibe el IPERC ni los monitoreos de higiene.',
    fraseTipo: 'La audiometría muestra desplazamiento del umbral en 6 trabajadores del área de molienda; se requiere revisar el control de ruido, no solo cambiar el protector auditivo.'
  },
  {
    id: 'gerente-general',
    nombre: 'Gerente General / CFO',
    rol: 'Alta dirección',
    avatar: '📈',
    color: '#2563EB',
    lente: 'Riesgo, costo y continuidad del negocio. Traduce todo a exposición económica, reputacional y penal.',
    preguntaFirma: '¿Cuánto me cuesta hacerlo y cuánto me cuesta no hacerlo, incluyendo la probabilidad de que ocurra?',
    sesgo: 'Subestima riesgos de baja frecuencia y alta severidad. Su antídoto es el caso de negocio con costo total del accidente.',
    fraseTipo: 'Si esto se materializa: multa hasta 52.53 UIT por infracción, paralización, indemnización civil, prima de seguros al alza y art. 168-A del Código Penal sobre mi firma.'
  },
  {
    id: 'representante-trabajadores',
    nombre: 'Representante de los trabajadores / CSST',
    rol: 'Consulta y participación',
    avatar: '🤝',
    color: '#CA8A04',
    lente: 'Voz del que ejecuta la tarea. Detecta la brecha entre el procedimiento escrito y el trabajo real.',
    preguntaFirma: '¿A alguien le preguntaron a nosotros antes de decidir esto?',
    sesgo: 'Puede carecer de formación técnica para evaluar el riesgo; la ley y la norma le exigen ser consultado, no ser experto.',
    fraseTipo: 'El procedimiento dice que se usa la plataforma, pero la plataforma no entra por el pasillo; todos suben por la escalera y eso nunca se evaluó.'
  },
  {
    id: 'abogado-laboralista',
    nombre: 'Abogado laboralista / defensa',
    rol: 'Litigio y cumplimiento',
    avatar: '📜',
    color: '#7C3AED',
    lente: 'Carga de la prueba y trazabilidad. En un juicio, lo que no está documentado y fechado no ocurrió.',
    preguntaFirma: '¿Con qué documento fechado y firmado acredita usted que cumplió su deber de prevención?',
    sesgo: 'Puede empujar a documentar en exceso y a gestionar de menos. Documentar no previene; probar que se previno, sí.',
    fraseTipo: 'La entrega del EPP consta con cargo firmado, pero no hay evidencia de la capacitación en su uso: la defensa queda incompleta frente al art. 49 de la Ley 29783.'
  },
  {
    id: 'auditor-oefa',
    nombre: 'Supervisor ambiental (OEFA)',
    rol: 'Fiscalización ambiental',
    avatar: '🌱',
    color: '#16A34A',
    lente: 'Compromisos del instrumento de gestión ambiental. La obligación es objetiva: se cumplió o no se cumplió.',
    preguntaFirma: 'Muéstreme su matriz de compromisos del IGA y el sustento de cada uno del último año.',
    sesgo: 'Su foco es el compromiso formal; el desempeño ambiental real puede ser mejor o peor que lo comprometido.',
    fraseTipo: 'El titular no ejecutó el monitoreo de calidad de aire en el punto CA-03 en dos trimestres consecutivos, incumpliendo su EIA aprobado.'
  }
];

/**
 * Interpretaciones cruzadas: un mismo tema leído por varios perfiles.
 * Es el corazón del método de estudio: si puedes reconstruir las 4–6 lecturas,
 * dominas el tema a nivel de auditor líder.
 */
export const INTERPRETACIONES = [
  {
    id: 'int-epp',
    tema: 'El EPP como control de riesgo',
    contexto: 'Una matriz IPERC determina, para un riesgo de proyección de partículas clasificado como Importante, el control "uso obligatorio de lentes de seguridad + capacitación anual".',
    lecturas: [
      { perfil: 'auditor-lider', texto: 'No conformidad mayor contra §8.1.2. La norma fija un orden y el EPP es el último recurso. No hay registro del análisis de eliminación, sustitución ni ingeniería. El riesgo residual declarado como "aceptable" no sanea la omisión del proceso.' },
      { perfil: 'inspector-sunafil', texto: 'Verificaría primero la entrega con cargo, la certificación del EPP conforme a NTP (Ley 31246) y que no se descuente al trabajador. Si el EPP se entrega y está certificado, para mi marco puede no haber infracción, aunque el control sea el más débil de la jerarquía.' },
      { perfil: 'jefe-ssoma', texto: 'La guarda cuesta S/ 18 000 y no está en el presupuesto de este año. Mientras tanto sostengo con EPP y supervisión reforzada. Necesito que esto entre en la revisión por la dirección para que la decisión sea de la gerencia, no mía.' },
      { perfil: 'medico-ocupacional', texto: 'Si el control es EPP, la vigilancia médica debe reforzarse: evaluación oftalmológica en el protocolo del puesto y seguimiento de lesiones oculares menores como indicador centinela.' },
      { perfil: 'gerente-general', texto: 'La guarda son S/ 18 000 una vez. Una lesión ocular incapacitante son la multa, el reemplazo, la investigación, la caída de productividad, la prima de seguros y mi exposición personal. El caso de negocio se paga solo.' },
      { perfil: 'representante-trabajadores', texto: 'Los lentes se empañan en el turno de la mañana por el vapor. La gente se los sube a la frente para poder ver. Eso nadie lo evaluó y no está en ningún papel.' }
    ],
    sintesisAuditor:
      'El EPP no es un control incorrecto: es el control de último nivel. El hallazgo nunca es "usan EPP", sino "no se evidenció el análisis de los controles superiores". Y la observación del representante de los trabajadores —los lentes se empañan— convierte un control débil en un control inexistente: es exactamente el dato que §5.4 (participación) está diseñado para capturar y que §8.1.2 debería haber procesado.'
  },
  {
    id: 'int-capacitacion',
    tema: '"Se capacitó al personal" como acción correctiva',
    contexto: 'Tras un atrapamiento de mano en una cinta transportadora sin guarda, la acción correctiva registrada es "capacitación en el procedimiento de bloqueo y etiquetado a todo el personal de mantenimiento".',
    lecturas: [
      { perfil: 'auditor-lider', texto: 'NC mayor contra §10.2. La causa raíz no fue la falta de conocimiento sino la ausencia de una barrera física y de un enclavamiento. La acción correctiva debe ser coherente con la jerarquía de controles: capacitar es nivel 4 para un problema de nivel 3.' },
      { perfil: 'inspector-sunafil', texto: 'Verificaría si la máquina tenía guarda y si el empleador conocía el riesgo. Si había requerimiento previo, se activa la vía del art. 168-A del Código Penal. La infracción por no adoptar medidas ante riesgo grave e inminente es muy grave.' },
      { perfil: 'jefe-ssoma', texto: 'La guarda se retiró hace meses porque frenaba la limpieza del turno noche y nadie lo reportó. La verdadera causa raíz es que el diseño de la tarea de limpieza obliga a exponerse. Capacitar no cambia eso.' },
      { perfil: 'abogado-laboralista', texto: 'Ese registro de acción correctiva es prueba en contra: acredita que la organización conocía el riesgo y respondió con la medida más débil disponible. En un proceso indemnizatorio es demoledor.' },
      { perfil: 'representante-trabajadores', texto: 'Reportamos la guarda tres veces en el comité. Está en actas. Nadie hizo nada hasta que pasó.' }
    ],
    sintesisAuditor:
      'La cadena completa: peligro conocido → reporte en actas del CSST → sin acción → evento → acción correctiva de nivel 4. Cada eslabón es un hallazgo distinto contra §5.4, §6.1.2, §8.1.2 y §10.2, y en conjunto justifican una NC mayor de sistema. Esta es la trazabilidad hacia atrás (backward tracing) en su forma más pura.'
  },
  {
    id: 'int-csst',
    tema: '¿Tener CSST equivale a cumplir §5.4?',
    contexto: 'Una empresa de 180 trabajadores tiene CSST constituido, con actas mensuales completas de los últimos 24 meses.',
    lecturas: [
      { perfil: 'inspector-sunafil', texto: 'Cumple el art. 29 de la Ley 29783 y los arts. 42–43 del Reglamento. Verifico paridad, proceso electoral, acreditación y periodicidad. Con actas completas, no hay infracción en este punto.' },
      { perfil: 'auditor-lider', texto: 'Cumplir la ley no es cumplir §5.4. Reviso los nueve temas de consulta y los siete de participación. Si las actas no evidencian consulta sobre el programa de auditoría, sobre los objetivos ni sobre los controles de contratistas, hay NC menor aunque el comité funcione impecablemente.' },
      { perfil: 'representante-trabajadores', texto: 'En el comité nos informan lo que ya se decidió. Consultar sería preguntarnos antes.' },
      { perfil: 'gerente-general', texto: 'Yo veo un comité que sesiona y firma. Si el auditor me dice que eso no basta, necesito entender exactamente qué cambia en mi operación.' }
    ],
    sintesisAuditor:
      'El CSST es un mecanismo, §5.4 es un proceso. La prueba decisiva es pedir un caso donde la opinión de un trabajador no directivo haya modificado una decisión. Si no existe ese caso en 24 meses de actas, hay informe pero no consulta. Esta distinción es la NC más frecuente en certificaciones ISO 45001 en el Perú, precisamente porque las empresas creen tenerla resuelta.'
  },
  {
    id: 'int-eca-lmp',
    tema: 'Un ECA excedido en el aire de la comunidad vecina',
    contexto: 'El monitoreo de calidad de aire en el receptor sensible más cercano registra PM10 por encima del ECA. La chimenea de la planta cumple su LMP.',
    lecturas: [
      { perfil: 'auditor-oefa', texto: 'El ECA no se le imputa directamente al titular. Verifico si cumple sus LMP y sus compromisos del IGA. Pero un ECA excedido activa la evaluación de la calidad ambiental y puede derivar en exigencias más estrictas al renovar o modificar el instrumento.' },
      { perfil: 'auditor-lider', texto: 'Desde ISO 14001 §9.1.2, cumplir el LMP satisface el requisito legal. Pero §4.1 exige considerar las condiciones ambientales y §4.2 las expectativas de las partes interesadas: una comunidad afectada es una parte interesada con una expectativa legítima. Si el SGA no la procesó, hay debilidad en la cláusula 4.' },
      { perfil: 'gerente-general', texto: 'Legalmente estoy bien; socialmente estoy en riesgo de conflicto y paralización. El costo del conflicto social supera cualquier multa.' },
      { perfil: 'jefe-ssoma', texto: 'Hay otras fuentes en la zona: tránsito, quema agrícola, vías no asfaltadas. Necesito un estudio de aporte de fuentes antes de asumir responsabilidad.' }
    ],
    sintesisAuditor:
      'Distinción de examen: ECA = cuerpo receptor, no sancionable al titular; LMP = fuente, sí sancionable. Distinción de auditor maduro: el cumplimiento legal es el piso, no el techo. ISO 14001 obliga a procesar la expectativa de la comunidad aunque la ley no lo exija, y ese procesamiento es el que evita el conflicto.'
  },
  {
    id: 'int-emo',
    tema: 'El gerente pide ver los diagnósticos médicos de sus trabajadores',
    contexto: 'La gerencia solicita al área de RR. HH. el detalle de los resultados de los exámenes médicos ocupacionales para "tomar decisiones de personal".',
    lecturas: [
      { perfil: 'medico-ocupacional', texto: 'Improcedente. Al empleador se le informa la aptitud (apto, apto con restricciones, no apto, en observación), nunca el diagnóstico. La historia clínica ocupacional la custodia el servicio médico.' },
      { perfil: 'abogado-laboralista', texto: 'Art. 25 de la Ley 26842 (confidencialidad del acto médico) y Ley 29733 (datos sensibles, consentimiento expreso). Entregar diagnósticos expone a la empresa a sanción de la Autoridad de Protección de Datos y a demanda del trabajador.' },
      { perfil: 'auditor-lider', texto: 'Si encuentro diagnósticos accesibles en una carpeta compartida de RR. HH., es NC mayor contra §7.5.3 (protección de la información documentada) con incumplimiento legal asociado.' },
      { perfil: 'gerente-general', texto: 'Entiendo. Lo que necesito no es el diagnóstico sino la aptitud y las restricciones, para poder ubicar correctamente a la persona y no exponerla.' }
    ],
    sintesisAuditor:
      'Caso donde el requisito ISO, el requisito legal y la ética profesional convergen. La respuesta correcta no es negar información a la gerencia, sino entregar la información correcta: la aptitud y sus restricciones son plenamente comunicables y son justo lo que la gerencia necesita para decidir.'
  },
  {
    id: 'int-contratistas',
    tema: 'El contratista tuvo un accidente. ¿De quién es el problema?',
    contexto: 'Un trabajador de una contratista de mantenimiento sufre una caída de altura dentro de la planta del cliente.',
    lecturas: [
      { perfil: 'inspector-sunafil', texto: 'Art. 68 de la Ley 29783: el empleador principal responde por la coordinación y verificación de la SST de contratistas y subcontratistas. La responsabilidad puede ser solidaria. Reviso SCTR, EMO, capacitación, PETAR y la verificación que el principal debía hacer.' },
      { perfil: 'auditor-lider', texto: '§8.1.4 exige coordinar con contratistas para identificar peligros y controlar riesgos, y aplicar criterios de SST en su selección. §8.1.1 exige coordinación en lugares de trabajo con múltiples empleadores. El evento entra al alcance del SGSST del principal si el lugar está bajo su control.' },
      { perfil: 'jefe-ssoma', texto: 'Homologamos al contratista y le exigimos su plan. Pero el día del trabajo nadie verificó en campo el punto de anclaje. La homologación documental no reemplaza la verificación operativa.' },
      { perfil: 'gerente-general', texto: 'El accidente es de su empresa, pero la multa, la paralización, la nota de prensa y el proceso son míos también.' },
      { perfil: 'abogado-laboralista', texto: 'La defensa del principal se construye con evidencia de verificación efectiva, no con el contrato. Si solo hay contrato y homologación en papel, la solidaridad se aplica sin discusión.' }
    ],
    sintesisAuditor:
      'Regla operativa: si el lugar de trabajo está bajo control de la organización, el trabajador del contratista es "trabajador" a efectos de ISO 45001 (definición 3.3) y el evento es un incidente del SGSST del principal. Legal e ISO apuntan al mismo sitio: verificación en campo, no homologación documental.'
  },
  {
    id: 'int-cero-accidentes',
    tema: '"Meta: cero accidentes" como objetivo del sistema',
    contexto: 'El único objetivo de SST declarado para el año es "cero accidentes".',
    lecturas: [
      { perfil: 'auditor-lider', texto: '§6.2 exige objetivos medibles o evaluables en su desempeño y planificados con qué, quién, cuándo, recursos y evaluación. "Cero accidentes" no es evaluable en avance ni se puede planificar: es un resultado deseado, no un objetivo gestionable. NC menor.' },
      { perfil: 'jefe-ssoma', texto: 'Además tiene un efecto perverso: cuando el bono depende del cero, se deja de reportar. Prefiero medir reportes de casi-accidentes, cumplimiento de inspecciones y cierre de acciones.' },
      { perfil: 'representante-trabajadores', texto: 'El año pasado hubo compañeros que no reportaron una lesión para no romper el récord. Eso es peligroso.' },
      { perfil: 'gerente-general', texto: 'Necesito un indicador que me diga si vamos bien ANTES de que pase algo, no después.' },
      { perfil: 'medico-ocupacional', texto: 'El subregistro también oculta enfermedades ocupacionales de desarrollo lento, que no dan un evento visible pero sí un daño acumulado.' }
    ],
    sintesisAuditor:
      'La discusión "cero accidentes" separa a quien memoriza la norma de quien la entiende. Ningún auditor objeta la aspiración; lo que se objeta es usarla como el único objetivo del sistema. La respuesta madura es una batería mixta: indicadores reactivos (IF, IS) para el resultado y proactivos (reportes, inspecciones, cierre de acciones, cobertura de IPERC) para el proceso.'
  },
  {
    id: 'int-auditoria-interna',
    tema: 'La auditoría interna no encontró ninguna no conformidad',
    contexto: 'El informe de auditoría interna del SGSST reporta cero no conformidades. En el mismo período hubo 3 accidentes incapacitantes.',
    lecturas: [
      { perfil: 'auditor-lider', texto: 'Señal de alarma. Reviso competencia e independencia del auditor interno, el alcance real, la lista de verificación y el tiempo de auditoría. Si el auditor pertenece al área auditada, hay NC mayor contra §9.2. Si es competente e independiente y aun así no vio nada, el problema es de método.' },
      { perfil: 'jefe-ssoma', texto: 'La auditoría interna la hace mi propio equipo. Nadie va a reportar hallazgos que lo dejen mal ante la gerencia. Necesito auditoría cruzada o externa.' },
      { perfil: 'gerente-general', texto: 'Yo leía ese informe como buena noticia. Ahora entiendo que un informe sin hallazgos no me está diciendo que estoy bien: me está diciendo que no me están mirando.' },
      { perfil: 'inspector-sunafil', texto: 'La Ley 29783 exige auditorías del SGSST por auditores independientes. Un informe autoemitido sin hallazgos, con accidentes en el período, es indicio de incumplimiento del deber de prevención.' }
    ],
    sintesisAuditor:
      'Una auditoría interna sin hallazgos en un sistema con accidentes es, por sí sola, evidencia de que el proceso de §9.2 no es eficaz. El hallazgo no es "no encontraron NC": es "la auditoría interna no aseguró la objetividad e imparcialidad / no fue realizada con la competencia y profundidad necesarias para determinar la eficacia del sistema".'
  }
];

/** Escenarios de rol para practicar la argumentación desde cada perfil. */
export const ESCENARIOS_ROL = [
  {
    id: 'rol-1',
    titulo: 'Reunión de cierre tensa',
    situacion: 'Presentas una NC mayor por jerarquía de controles. El gerente de operaciones responde: "Llevamos 8 años sin accidentes en esa línea, su hallazgo es teórico".',
    tuRol: 'auditor-lider',
    claves: [
      'No discutas el resultado histórico: la ausencia de accidentes no evidencia control (falacia del sobreviviente).',
      'Reconduce a evidencia y requisito: el hallazgo no dice que ocurrirá un accidente, dice que no se evidenció el proceso exigido por §8.1.2.',
      'Ofrece la vía correcta sin consultar: "el plan de acción lo determina usted; yo verifico su eficacia".',
      'Registra la opinión divergente si no se resuelve (principio de presentación imparcial).'
    ],
    respuestaModelo:
      '"Entiendo el historial y lo valoro. Mi hallazgo no proyecta un accidente: constata que la matriz no evidencia el análisis de los controles superiores que la cláusula 8.1.2 requiere antes de determinar EPP. Si ese análisis existe y no lo vi, muéstremelo y retiro el hallazgo. Si no existe, la no conformidad se mantiene y usted define cómo cerrarla."'
  },
  {
    id: 'rol-2',
    titulo: 'La gerencia quiere certificar en 3 meses',
    situacion: 'Te contratan como consultor. La empresa quiere el certificado ISO 45001 antes del cierre del año fiscal para calificar a una licitación.',
    tuRol: 'jefe-ssoma',
    claves: [
      'El organismo certificador necesita ver el sistema OPERANDO: al menos un ciclo completo con auditoría interna y revisión por la dirección ejecutadas.',
      'La etapa 1 (revisión documental y preparación) y la etapa 2 (implementación) están separadas por un plazo que el organismo define.',
      'Prometer un certificado en 3 meses desde cero es, en el mejor caso, imprudente; en el peor, un sistema de papel que fallará en la primera auditoría de seguimiento.',
      'Alternativa honesta: plan de 9–12 meses con hitos, o certificación en un alcance reducido y bien implementado.'
    ],
    respuestaModelo:
      '"Puedo tener la documentación lista en 3 meses. Lo que no puedo fabricar es la evidencia de operación: el auditor va a pedir registros de al menos un ciclo, la auditoría interna ejecutada y la revisión por la dirección con decisiones. Le propongo un alcance acotado y un cronograma de 9 meses con auditoría de etapa 1 en el mes 6."'
  },
  {
    id: 'rol-3',
    titulo: 'Presión para no reportar',
    situacion: 'Un supervisor te pide no registrar una lesión menor "porque rompe el récord de días sin accidentes y se pierde el bono del área".',
    tuRol: 'representante-trabajadores',
    claves: [
      'El subregistro es una infracción legal (registro obligatorio del art. 33 del D.S. 005-2012-TR) y una NC contra §10.2.',
      'También vulnera §5.1: la alta dirección debe proteger a los trabajadores de represalias al reportar.',
      'El incentivo mal diseñado es la causa raíz: el bono atado a "cero" fabrica subregistro.',
      'Escalar al CSST y dejarlo en acta es el mecanismo formal disponible.'
    ],
    respuestaModelo:
      '"No puedo no registrarlo, y usted tampoco debería pedírmelo: es un registro obligatorio por ley. Lo que sí voy a hacer es llevar al comité el diseño del bono, porque el problema no es este caso, es un incentivo que nos empuja a todos a esconder información."'
  },
  {
    id: 'rol-4',
    titulo: 'Inspección SUNAFIL no anunciada',
    situacion: 'Llega un inspector sin aviso. Pide el libro de actas del CSST, los registros de capacitación y el IPERC. Faltan las actas de tres meses.',
    tuRol: 'abogado-laboralista',
    claves: [
      'No obstaculizar ni negar acceso: es infracción muy grave autónoma (Ley 28806).',
      'Entregar lo que existe; no fabricar documentos: la falsificación agrava y puede ser delito.',
      'Aprovechar la medida de requerimiento: si el inspector otorga plazo de subsanación, subsanar con evidencia fechada evita el acta de infracción.',
      'Documentar todo lo entregado y solicitar copia del acta de actuaciones inspectivas.'
    ],
    respuestaModelo:
      '"Entregamos todo lo disponible y dejamos constancia de lo que falta. Solicitamos la medida de requerimiento con plazo para regularizar las actas faltantes, y ejecutamos la subsanación documentada antes del vencimiento. Falsificar actas convertiría una infracción grave en un problema penal."'
  }
];
