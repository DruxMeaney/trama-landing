/* Instrumento sintético para demostración de interfaz. No validado. */
(() => {
  const unknown = ['No sabe', 'Prefiere no responder'];
  const frequency = ['Nunca', 'Rara vez', 'Algunas veces', 'Con frecuencia', 'Siempre'];
  const level = ['Ninguna', 'Leve', 'Moderada', 'Alta', 'Muy alta'];
  const yes = ['Sí', 'No', 'No aplica'];
  const q = (text, options, type = 'single', note = '') => ({text, options: [...options, ...unknown], type, note});
  const modules = [
    { name: 'Apertura de la entrevista', short: 'Apertura', icon: 'phone', description: 'Contexto de la llamada y condiciones del encuentro ficticio.', script: 'Explique que está ensayando una entrevista con un caso inventado. No solicite identidad ni consentimiento de una persona real.', questions: [
      q('¿Cómo se establece el contacto en este escenario?', ['Llamada atendida directamente', 'Llamada devuelta', 'Contacto previamente acordado']),
      q('¿El personaje dispone de tiempo para conversar?', ['Sí, ahora', 'Sólo unos minutos', 'Prefiere otro momento']),
      q('¿En qué tipo de espacio se encuentra el personaje?', ['Espacio privado', 'Espacio compartido', 'En traslado']),
      q('¿Cómo se percibe la calidad del audio?', ['Clara', 'Con interrupciones leves', 'Con interrupciones frecuentes']),
      q('¿Qué idioma elige el personaje para esta práctica?', ['Español', 'Otro idioma simulado']),
      q('¿Qué ritmo de lectura prefiere?', ['Pausado', 'Intermedio', 'Ágil']),
      q('¿Solicita que las opciones se repitan?', ['En cada pregunta', 'Sólo cuando lo solicite', 'No lo solicita']),
      q('¿Qué apoyo de comunicación se simula?', ['Lectura más lenta', 'Pausas adicionales', 'Repetición de opciones', 'Ninguno'], 'multi'),
      q('¿El personaje comprende que puede dejar preguntas pendientes?', yes),
      q('¿Cómo prefiere organizar el recorrido?', ['Los nueve módulos seguidos', 'Con una pausa intermedia', 'En varios momentos'])
    ]},
    { name: 'Perfil del caso', short: 'Perfil', icon: 'user', description: 'Características generales inventadas, sin datos identificables.', script: 'Use exclusivamente características inventadas. Las categorías son ejemplos de diseño y no criterios de selección.', questions: [
      q('¿En qué intervalo de edad se sitúa el personaje adulto?', ['18–29 años', '30–44 años', '45–59 años', '60 años o más'], 'select'),
      q('¿Con qué descripción se identifica el personaje?', ['Mujer', 'Hombre', 'Persona no binaria', 'Otra descripción ficticia']),
      q('¿Qué tipo de localidad se imagina para este caso?', ['Urbana', 'Semiurbana', 'Rural']),
      q('¿Cuál es su actividad cotidiana principal?', ['Trabajo', 'Estudio', 'Cuidados del hogar', 'Retiro', 'Otra actividad ficticia']),
      q('¿Cómo se distribuye su horario habitual?', ['Principalmente diurno', 'Principalmente nocturno', 'Variable', 'Sin horario fijo']),
      q('¿Con quién vive el personaje?', ['A solas', 'Con familia', 'Con otras personas']),
      q('¿Qué nivel de estudios se asigna al caso?', ['Básico', 'Medio', 'Superior', 'Otro nivel ficticio'], 'select'),
      q('¿Qué medios de comunicación utiliza el personaje?', ['Teléfono', 'Mensajería', 'Correo electrónico', 'Comunicación presencial', 'Ninguno'], 'multi'),
      q('¿Qué tan familiarizado está con formularios?', ['Nada familiarizado', 'Poco familiarizado', 'Algo familiarizado', 'Muy familiarizado']),
      q('¿Qué franja horaria prefiere para una siguiente llamada?', ['Mañana', 'Mediodía', 'Tarde', 'Sin preferencia'])
    ]},
    { name: 'Rutinas y contexto', short: 'Rutinas', icon: 'calendar', description: 'Actividades y hábitos de una semana completamente imaginaria.', script: 'Sitúe todas las respuestas en una semana inventada. Lea las opciones sin sugerir una respuesta.', questions: [
      q('¿Qué tan regular fue el horario de descanso del personaje?', frequency),
      q('¿En qué intervalo se ubica su descanso nocturno imaginario?', ['Menos de 5 horas', '5–6 horas', '7–8 horas', 'Más de 8 horas'], 'select'),
      q('¿Con qué frecuencia realizó alguna actividad al aire libre?', frequency),
      q('¿Qué actividades recreativas formaron parte de su semana?', ['Lectura', 'Música', 'Paseos', 'Actividades creativas', 'Ninguna'], 'multi'),
      q('¿Con qué frecuencia hizo pausas durante sus actividades?', frequency),
      q('¿Qué tan predecible fue su rutina?', ['Nada predecible', 'Poco predecible', 'Bastante predecible', 'Muy predecible']),
      q('¿Qué medios de transporte aparecen en el caso?', ['A pie', 'Bicicleta', 'Transporte público', 'Automóvil', 'Ninguno'], 'multi'),
      q('¿Con qué frecuencia compartió actividades con otras personas?', frequency),
      q('¿Qué demanda cotidiana predominó?', ['Trabajo o estudio', 'Cuidados', 'Tareas domésticas', 'Sin demanda predominante']),
      q('¿Cómo valoraría el equilibrio de su rutina inventada?', ['1 · Muy bajo', '2 · Bajo', '3 · Intermedio', '4 · Alto', '5 · Muy alto'], 'scale')
    ]},
    { name: 'Bienestar cotidiano', short: 'Bienestar', icon: 'heart', description: 'Percepciones ficticias; sin puntuación ni interpretación clínica.', script: 'Estas preguntas no pertenecen a una escala validada. Registre la opción inventada, sin interpretarla ni hacer recomendaciones.', questions: [
      q('¿Cómo describiría el personaje su energía cotidiana?', ['Muy baja', 'Baja', 'Intermedia', 'Alta', 'Muy alta']),
      q('¿Con qué frecuencia se sintió descansado en la semana imaginaria?', frequency),
      q('¿Qué facilidad tuvo para concentrarse en una actividad?', ['Mucha dificultad', 'Alguna dificultad', 'Sin dificultad', 'No aplica']),
      q('¿Cómo describiría su estado de ánimo imaginario?', ['Muy variable', 'Algo variable', 'Estable', 'No puede describirlo']),
      q('¿Con qué frecuencia disfrutó sus actividades recreativas?', frequency),
      q('¿Qué tan acompañado se sintió el personaje?', ['Nada acompañado', 'Poco acompañado', 'Algo acompañado', 'Muy acompañado']),
      q('¿Qué actividades asocia con una sensación de bienestar?', ['Conversar', 'Descansar', 'Caminar', 'Crear algo', 'Ninguna'], 'multi'),
      q('¿Con qué frecuencia tuvo tiempo para sí mismo?', frequency),
      q('¿Cómo valoraría la comodidad de su entorno cotidiano?', ['1 · Muy baja', '2 · Baja', '3 · Media', '4 · Alta', '5 · Muy alta'], 'scale'),
      q('¿Cómo describiría su bienestar general en este relato?', ['Muy desfavorable', 'Desfavorable', 'Intermedio', 'Favorable', 'Muy favorable'])
    ]},
    { name: 'Molestias del escenario', short: 'Molestias', icon: 'pulse', description: 'Situaciones clínicas inventadas para ensayar el registro estructurado.', script: 'Responda sólo sobre el personaje. Si el escenario no incluye molestias, elija «No aplica» cuando corresponda. No se realiza una valoración médica.', questions: [
      q('¿El relato ficticio incluye alguna molestia?', yes),
      q('¿Qué tipos de molestias aparecen en el relato?', ['Cansancio', 'Tensión muscular', 'Malestar digestivo', 'Dificultad para descansar', 'Ninguna'], 'multi'),
      q('¿En qué momento se sitúa la molestia principal?', ['Al despertar', 'Durante el día', 'Al final del día', 'Variable', 'No aplica']),
      q('¿Qué intensidad se asigna a la molestia del relato?', [...level, 'No aplica']),
      q('¿Qué frecuencia se asigna a esa molestia?', [...frequency, 'No aplica']),
      q('¿Cuánto dura cada episodio en el escenario?', ['Unos minutos', 'Menos de una hora', 'Varias horas', 'Variable', 'No aplica'], 'select'),
      q('¿Qué interferencia imaginaria tuvo con las actividades?', [...level, 'No aplica']),
      q('¿Qué actividades se vieron afectadas en el relato?', ['Descanso', 'Trabajo o estudio', 'Recreación', 'Tareas cotidianas', 'Ninguna'], 'multi'),
      q('¿Cómo evolucionó la molestia dentro de la semana inventada?', ['Disminuyó', 'Se mantuvo', 'Aumentó', 'Fluctuó', 'No aplica']),
      q('¿El personaje comentó esa molestia con alguien?', ['Con un profesional', 'Con alguien cercano', 'Con ambos', 'No la comentó', 'No aplica'])
    ]},
    { name: 'Atención y apoyos', short: 'Apoyos', icon: 'medical', description: 'Acceso, acompañamiento y recursos ficticios del personaje.', script: 'No anote nombres de profesionales, instituciones ni tratamientos reales. Las respuestas sólo representan posibilidades del escenario.', questions: [
      q('¿El caso incluye contacto con un servicio de salud imaginario?', yes),
      q('¿Qué modalidad de atención aparece en el relato?', ['Presencial', 'A distancia', 'Mixta', 'No aplica']),
      q('¿Qué tipo de apoyo recibió el personaje?', ['Información general', 'Acompañamiento', 'Seguimiento ficticio', 'Orientación administrativa', 'Ninguno'], 'multi'),
      q('¿Qué tan fácil fue acceder al recurso imaginario?', ['Muy difícil', 'Difícil', 'Fácil', 'Muy fácil', 'No aplica']),
      q('¿Qué barreras se incluyen en el escenario?', ['Horario', 'Distancia', 'Dificultades de comunicación', 'Disponibilidad', 'Ninguna'], 'multi'),
      q('¿Cómo percibió la claridad de las explicaciones?', ['Muy baja', 'Baja', 'Alta', 'Muy alta', 'No aplica']),
      q('¿Tuvo oportunidad de plantear dudas en el relato?', yes),
      q('¿De quién recibió acompañamiento cotidiano?', ['Familia', 'Amistades', 'Una red comunitaria ficticia', 'Nadie'], 'multi'),
      q('¿Cómo prefiere recibir información el personaje?', ['Explicación verbal', 'Material escrito', 'Material visual', 'Combinación de formatos']),
      q('¿Qué continuidad tuvo ese apoyo imaginario?', ['Un solo encuentro', 'Encuentros periódicos', 'Cuando lo solicitó', 'No aplica'])
    ]},
    { name: 'Experiencia simulada', short: 'Experiencia', icon: 'layers', description: 'Uso de un recurso A inexistente, sin productos ni indicaciones reales.', script: 'El «recurso A» es un elemento narrativo inexistente. No representa un medicamento, una dosis o una recomendación. Todas las situaciones son inventadas.', questions: [
      q('¿El personaje ha utilizado el recurso A del relato?', ['Sí, actualmente', 'Sí, en el pasado', 'Nunca']),
      q('¿Cómo conoció el recurso A imaginario?', ['Por un personaje profesional', 'Por alguien cercano', 'Por un material ficticio', 'No aplica']),
      q('¿Qué motivaciones se le atribuyen al personaje?', ['Curiosidad', 'Una expectativa personal', 'Sugerencia en el relato', 'Explorar una rutina', 'Ninguna'], 'multi'),
      q('¿Durante cuánto tiempo aparece ese recurso en el relato?', ['Menos de una semana', 'Varias semanas', 'Varios meses', 'No aplica'], 'select'),
      q('¿Con qué regularidad lo utilizó el personaje?', ['De manera ocasional', 'En algunos días', 'Con regularidad', 'No aplica']),
      q('¿Qué tan claras eran las instrucciones imaginarias?', ['Nada claras', 'Poco claras', 'Bastante claras', 'Muy claras', 'No aplica']),
      q('¿Qué dificultades de uso aparecen en el escenario?', ['Recordar la rutina', 'Organizar el horario', 'Comprender instrucciones', 'Acceder al recurso', 'Ninguna'], 'multi'),
      q('¿Cambió su rutina de uso dentro del relato?', ['La aumentó', 'La redujo', 'La suspendió', 'La mantuvo', 'No aplica']),
      q('¿Se menciona acompañamiento durante esa experiencia?', ['Sí, continuo', 'Sí, ocasional', 'No', 'No aplica']),
      q('¿Qué tan fácil fue incorporar el recurso a la rutina ficticia?', ['1 · Muy difícil', '2 · Difícil', '3 · Intermedio', '4 · Fácil', '5 · Muy fácil', 'No aplica'], 'scale')
    ]},
    { name: 'Cambios percibidos', short: 'Cambios', icon: 'chart', description: 'Percepciones narrativas sin atribuir causas ni estimar eficacia.', script: 'Un cambio en el relato no demuestra que el recurso A lo haya causado. Registre percepciones sin inferencias clínicas.', questions: [
      q('¿Qué cambio global se describe en el escenario?', ['Mejoría percibida', 'Sin cambio', 'Empeoramiento percibido', 'Cambios variables', 'No aplica']),
      q('¿En qué aspectos se describen cambios?', ['Descanso', 'Energía', 'Actividades', 'Comodidad', 'Ninguno'], 'multi'),
      q('¿En qué momento del relato se notaron esos cambios?', ['Al inicio', 'Más adelante', 'De forma intermitente', 'No aplica']),
      q('¿Qué magnitud se atribuye al cambio imaginario?', ['Pequeña', 'Intermedia', 'Grande', 'No puede distinguirla', 'No aplica']),
      q('¿El relato incluye alguna experiencia incómoda?', yes),
      q('¿Qué tipo de incomodidad se inventó para el personaje?', ['Cansancio', 'Molestia inespecífica', 'Alteración de la rutina', 'Inconveniente práctico', 'Ninguna'], 'multi'),
      q('¿Cómo respondió el personaje a esa incomodidad?', ['La comentó', 'Hizo una pausa', 'Continuó la rutina', 'No realizó cambios', 'No aplica']),
      q('¿Qué otros cambios de contexto ocurrieron al mismo tiempo?', ['Cambio de horario', 'Cambio de actividades', 'Más acompañamiento', 'Más descanso', 'Ninguno'], 'multi'),
      q('¿Qué tan seguro está el personaje de recordar la secuencia?', ['Nada seguro', 'Poco seguro', 'Bastante seguro', 'Muy seguro', 'No aplica']),
      q('¿Cómo resume el personaje su experiencia imaginaria?', ['Muy desfavorable', 'Desfavorable', 'Intermedia', 'Favorable', 'Muy favorable', 'No aplica'])
    ]},
    { name: 'Cierre y valoración', short: 'Cierre', icon: 'check', description: 'Comprensión, experiencia de entrevista y cierre de la práctica.', script: 'Agradezca la participación en el ensayo. Recuerde que finalizar esta demo no crea un registro clínico ni una participación en investigación.', questions: [
      q('¿Cómo percibió el personaje la extensión de la entrevista?', ['Muy breve', 'Adecuada', 'Algo larga', 'Muy larga']),
      q('¿Qué tan claras fueron las preguntas del ensayo?', ['Nada claras', 'Poco claras', 'Bastante claras', 'Muy claras']),
      q('¿Qué formatos le resultaron más fáciles de responder?', ['Una opción', 'Varias opciones', 'Listas desplegables', 'Escalas descriptivas', 'Ninguno'], 'multi'),
      q('¿En qué partes necesitó más pausas el personaje?', ['Al inicio', 'En los módulos intermedios', 'Al final', 'Ninguna'], 'multi'),
      q('¿Las opciones reflejaron la historia inventada?', ['Siempre', 'Casi siempre', 'Algunas veces', 'Nunca']),
      q('¿El personaje desea revisar alguna respuesta del ensayo?', yes),
      q('¿Qué tan cómodo resultó el formato telefónico imaginario?', ['1 · Nada cómodo', '2 · Poco cómodo', '3 · Intermedio', '4 · Cómodo', '5 · Muy cómodo'], 'scale'),
      q('¿Qué mejora de interfaz elegiría para esta práctica?', ['Más pausas', 'Preguntas más cortas', 'Opciones más claras', 'Más contexto', 'Ninguna']),
      q('¿Cómo prefiere cerrar la llamada ficticia?', ['Con un resumen', 'Con una despedida breve', 'Con espacio para dudas imaginarias']),
      q('¿Se ha explicado que esta práctica no genera una valoración clínica?', yes)
    ]}
  ];
  let index = 0;
  modules.forEach((module, mi) => {module.id = mi; module.questions.forEach((question, qi) => {
    question.id = `q${String(++index).padStart(2, '0')}`;
    question.number = index; question.module = mi; question.position = qi;
    question.max = question.type === 'multi' ? 3 : 1;
  });});
  window.TRAMA_DATA = {modules, questions: modules.flatMap(m => m.questions)};
})();
