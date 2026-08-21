import type { DiagnosticModule } from '@/types/diagnosis'

export const diagnosticModules: DiagnosticModule[] = [
  {
    id: 'motivacion', shortName: 'Motivación', name: 'Necesidades y motivación', color: '#4f46e5',
    description: 'Analiza las condiciones que impulsan el compromiso, el esfuerzo y la satisfacción laboral.',
    questions: [
      { id: 'mot-1', text: 'Los logros y esfuerzos de los integrantes son reconocidos oportunamente.', variable: 'Reconocimiento', theory: 'Factores motivacionales de Herzberg', weight: 1, rationale: 'El reconocimiento fortalece la satisfacción y la motivación intrínseca.' },
      { id: 'mot-2', text: 'Los integrantes cuentan con condiciones y recursos adecuados para realizar su trabajo.', variable: 'Condiciones laborales', theory: 'Factores higiénicos de Herzberg', weight: 1, rationale: 'La ausencia de condiciones adecuadas puede producir insatisfacción.' },
      { id: 'mot-3', text: 'Cada integrante percibe que su esfuerzo puede producir un buen desempeño.', variable: 'Relación esfuerzo-desempeño', theory: 'Teoría de las expectativas de Vroom', weight: 1, rationale: 'La expectativa de lograr resultados influye en la intensidad del esfuerzo.' },
      { id: 'mot-4', text: 'El liderazgo confía en que las personas pueden asumir responsabilidades y desarrollarse.', variable: 'Confianza y autonomía', theory: 'Teoría Y de McGregor', weight: 1, rationale: 'Una visión basada en la Teoría Y favorece responsabilidad y participación.' },
      { id: 'mot-5', text: 'Los incentivos o consecuencias se aplican de forma clara y relacionada con las conductas observadas.', variable: 'Retroalimentación conductual', theory: 'Condicionamiento operante de Skinner', weight: 1, rationale: 'Las consecuencias consistentes refuerzan conductas laborales deseables.' },
    ],
  },
  {
    id: 'dinamica', shortName: 'Dinámica', name: 'Dinámica del grupo', color: '#0f766e',
    description: 'Evalúa cohesión, roles, pertenencia, relaciones y madurez del equipo.',
    questions: [
      { id: 'din-1', text: 'Los integrantes conocen y aceptan el rol que desempeñan dentro del equipo.', variable: 'Claridad de roles', theory: 'Roles y estatus grupal', weight: 1, rationale: 'La claridad reduce conflictos, duplicidad e incertidumbre.' },
      { id: 'din-2', text: 'Existe unión y disposición para colaborar cuando aparece una dificultad.', variable: 'Cohesión', theory: 'Cohesión grupal', weight: 1, rationale: 'La cohesión permite coordinar esfuerzos y sostener el desempeño.' },
      { id: 'din-3', text: 'El equipo puede cuestionar ideas sin convertir las diferencias en conflictos personales.', variable: 'Manejo del cuestionamiento', theory: 'Etapas de desarrollo grupal', weight: 1, rationale: 'Gestionar el desacuerdo muestra avance hacia aceptación y realización.' },
      { id: 'din-4', text: 'Las decisiones del equipo consideran criterios éticos y el efecto sobre otras personas.', variable: 'Conciencia grupal', theory: 'Ética y moral del grupo', weight: 1, rationale: 'La conciencia colectiva orienta conductas responsables.' },
      { id: 'din-5', text: 'Los integrantes sienten que pertenecen al equipo y valoran sus relaciones interpersonales.', variable: 'Pertenencia', theory: 'Madurez y relaciones afectivas', weight: 1, rationale: 'La pertenencia fortalece estabilidad, apoyo y compromiso.' },
    ],
  },
  {
    id: 'comunicacion', shortName: 'Comunicación', name: 'Comunicación', color: '#0369a1',
    description: 'Identifica la claridad y apertura de los flujos de información del equipo.',
    questions: [
      { id: 'com-1', text: 'Las instrucciones y objetivos se comunican de manera clara y comprensible.', variable: 'Claridad', theory: 'Comunicación efectiva', weight: 1, rationale: 'La claridad disminuye errores y permite coordinar el trabajo.' },
      { id: 'com-2', text: 'Los integrantes pueden comunicar inquietudes y propuestas a sus responsables.', variable: 'Comunicación ascendente', theory: 'Flujos de comunicación', weight: 1, rationale: 'El flujo ascendente permite conocer necesidades y propuestas del equipo.' },
      { id: 'com-3', text: 'Los responsables comparten decisiones e información necesaria en el momento adecuado.', variable: 'Comunicación descendente', theory: 'Flujos de comunicación', weight: 1, rationale: 'El flujo descendente oportuno orienta y da certidumbre.' },
      { id: 'com-4', text: 'Las personas de áreas o funciones similares intercambian información directamente.', variable: 'Comunicación lateral', theory: 'Flujos de comunicación', weight: 1, rationale: 'La comunicación lateral agiliza la coordinación entre pares.' },
      { id: 'com-5', text: 'La comunicación informal complementa el trabajo sin generar rumores o información contradictoria.', variable: 'Comunicación informal', theory: 'Comunicación formal e informal', weight: 1, rationale: 'Un uso sano de canales informales fortalece relaciones sin distorsionar mensajes.' },
    ],
  },
  {
    id: 'liderazgo', shortName: 'Liderazgo', name: 'Liderazgo', color: '#7e22ce',
    description: 'Reconoce prácticas de dirección, participación, empatía, autoridad y desarrollo.',
    questions: [
      { id: 'lid-1', text: 'El líder consulta al equipo antes de tomar decisiones que afectan su trabajo.', variable: 'Participación', theory: 'Liderazgo participativo', weight: 1, rationale: 'La consulta incrementa compromiso y calidad de las decisiones.' },
      { id: 'lid-2', text: 'El líder adapta su nivel de dirección según la situación y la madurez del equipo.', variable: 'Flexibilidad directiva', theory: 'Estilos autocrático, participativo y rienda suelta', weight: 1, rationale: 'Ningún estilo es adecuado para todas las situaciones.' },
      { id: 'lid-3', text: 'El líder muestra interés por las necesidades y emociones de los integrantes.', variable: 'Empatía', theory: 'Liderazgo y empatía', weight: 1, rationale: 'La empatía facilita confianza, comunicación y apoyo.' },
      { id: 'lid-4', text: 'La autoridad se utiliza para orientar y facilitar el trabajo, no para imponer de forma innecesaria.', variable: 'Poder y autoridad', theory: 'Poder y autoridad', weight: 1, rationale: 'El uso legítimo de la autoridad favorece cooperación.' },
      { id: 'lid-5', text: 'El líder delega responsabilidades y acompaña el desarrollo de nuevas capacidades.', variable: 'Desarrollo', theory: 'Empowerment y coaching', weight: 1, rationale: 'Delegar con acompañamiento aumenta autonomía y aprendizaje.' },
    ],
  },
  {
    id: 'manejo', shortName: 'Manejo', name: 'Manejo de grupos', color: '#c2410c',
    description: 'Valora la capacidad para seleccionar técnicas de intervención acordes con cada situación.',
    questions: [
      { id: 'man-1', text: 'Cuando existe un tema controvertido, se crean espacios ordenados para contrastar argumentos.', variable: 'Discusión estructurada', theory: 'Debate dirigido y foro', weight: 1, rationale: 'Estas técnicas organizan la participación y el análisis de ideas.' },
      { id: 'man-2', text: 'El equipo utiliza actividades que fortalecen la convivencia y reducen tensiones.', variable: 'Integración', theory: 'Actividades recreativas', weight: 1, rationale: 'Las actividades recreativas favorecen cohesión y relaciones.' },
      { id: 'man-3', text: 'Se practican situaciones laborales para comprender distintos puntos de vista.', variable: 'Perspectiva y práctica', theory: 'Role-Playing y sociodrama', weight: 1, rationale: 'La representación permite ensayar conductas y desarrollar empatía.' },
      { id: 'man-4', text: 'Antes de implementar cambios, se exploran opiniones y percepciones de los integrantes.', variable: 'Exploración cualitativa', theory: 'Focus Group', weight: 1, rationale: 'El grupo focal permite profundizar en experiencias y necesidades.' },
      { id: 'man-5', text: 'El equipo recibe retroalimentación sobre la forma en que interactúa y se comunica.', variable: 'Aprendizaje interpersonal', theory: 'Grupos T', weight: 1, rationale: 'La observación de la interacción favorece conciencia y cambio grupal.' },
    ],
  },
  {
    id: 'clima', shortName: 'Clima', name: 'Clima laboral', color: '#be123c',
    description: 'Mide confianza, reconocimiento, colaboración y calidad de las relaciones laborales.',
    questions: [
      { id: 'cli-1', text: 'Las personas pueden expresar ideas o errores sin temor a burlas o represalias.', variable: 'Confianza', theory: 'Seguridad y confianza laboral', weight: 1, rationale: 'La confianza facilita aprendizaje, comunicación y colaboración.' },
      { id: 'cli-2', text: 'Los conflictos interpersonales se atienden de manera respetuosa y oportuna.', variable: 'Relaciones interpersonales', theory: 'Clima y relaciones laborales', weight: 1, rationale: 'El manejo respetuoso evita que los conflictos deterioren el ambiente.' },
      { id: 'cli-3', text: 'La distribución del trabajo se percibe como justa y equilibrada.', variable: 'Equidad', theory: 'Percepción del clima laboral', weight: 1, rationale: 'La percepción de justicia influye en satisfacción y compromiso.' },
      { id: 'cli-4', text: 'Los integrantes reciben reconocimiento por sus aportaciones al resultado colectivo.', variable: 'Reconocimiento', theory: 'Motivación y clima laboral', weight: 1, rationale: 'El reconocimiento refuerza valoración y disposición para contribuir.' },
      { id: 'cli-5', text: 'Predomina la colaboración sobre la competencia negativa entre integrantes.', variable: 'Colaboración', theory: 'Clima de apoyo', weight: 1, rationale: 'La colaboración permite compartir recursos y alcanzar metas comunes.' },
    ],
  },
  {
    id: 'rendimiento', shortName: 'Alto rendimiento', name: 'Equipo de alto rendimiento', color: '#15803d',
    description: 'Determina qué tan cerca se encuentra el grupo de operar como un equipo de alto rendimiento.',
    questions: [
      { id: 'ren-1', text: 'Todos conocen el propósito, las metas y el plan de trabajo del equipo.', variable: 'Propósito y plan', theory: 'Características de equipos de alto rendimiento', weight: 1, rationale: 'Un propósito compartido orienta prioridades y esfuerzos.' },
      { id: 'ren-2', text: 'Los roles, responsabilidades y reglas de funcionamiento están definidos.', variable: 'Estructura', theory: 'Características de equipos de alto rendimiento', weight: 1, rationale: 'La estructura clara facilita coordinación y rendición de cuentas.' },
      { id: 'ren-3', text: 'El equipo mide su desempeño y utiliza los resultados para corregirse.', variable: 'Medición y autocorrección', theory: 'Características de equipos de alto rendimiento', weight: 1, rationale: 'La medición convierte resultados en aprendizaje y mejora.' },
      { id: 'ren-4', text: 'Las decisiones y los problemas se atienden mediante mecanismos conocidos por todos.', variable: 'Decisión y solución de problemas', theory: 'Características de equipos de alto rendimiento', weight: 1, rationale: 'Los mecanismos compartidos mejoran consistencia y velocidad.' },
      { id: 'ren-5', text: 'Existe interdependencia, comunicación abierta y confianza entre los integrantes.', variable: 'Interdependencia y confianza', theory: 'Características de equipos de alto rendimiento', weight: 1, rationale: 'Estas condiciones permiten aprovechar la diversidad y cooperar.' },
    ],
  },
]

export const answerOptions = [
  { value: 1, label: 'Nunca' },
  { value: 2, label: 'Casi nunca' },
  { value: 3, label: 'Algunas veces' },
  { value: 4, label: 'Casi siempre' },
  { value: 5, label: 'Siempre' },
] as const
