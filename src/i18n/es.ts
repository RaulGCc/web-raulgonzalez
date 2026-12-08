import type { Content } from './types';

const es: Content = {
  lang: 'es',
  meta: {
    title: 'Raúl González · Desarrollador multiplataforma',
    description:
      'Portfolio de Raúl González Casis, desarrollador multiplataforma (DAM) en Logroño. Experiencia en apps en tiempo real, APIs en PHP, automatización con IA y sistemas. Disponible desde junio de 2027.',
  },
  nav: [
    { id: 'inicio', label: 'Inicio' },
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'estudios', label: 'Estudios' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'aficiones', label: 'Aficiones' },
    { id: 'contacto', label: 'Contacto' },
  ],
  ui: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    close: 'Cerrar',
    langLabel: 'Idioma',
    status: 'Disponible desde junio de 2027',
    role: 'Desarrollador multiplataforma',
    lead: 'Del hardware y las redes a las aplicaciones. Construyo software que trabaja en tiempo real y automatizo todo lo que se repite.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Hablemos',
    portraitHint: 'Pasa el ratón por el retrato',
    portraitAlt: 'Retrato de Raúl formado por partículas azules',
    pause: 'Pausar la cinta',
    play: 'Reanudar la cinta',
    seeAll: 'Ver todas',
    copy: 'Copiar email',
    copied: 'Email copiado',
    copyFail: 'No se pudo copiar el email',
    openProfile: 'Abrir perfil',
    seeCode: 'Ver código',
    egg: 'Has encontrado el easter egg',
    legal: 'Aviso legal y privacidad',
    builtWith: 'Hecha con Astro, TypeScript y GSAP',
    inProgress: 'En desarrollo',
    flip: 'Ver qué aprendí',
    flipBack: 'Volver',
    prev: 'Estudio anterior',
    next: 'Estudio siguiente',
    of: 'de',
    eduHint: 'Arrastra o usa las flechas · pulsa la carta para darle la vuelta',
    views: 'visualizaciones',
    videos: 'vídeos generados',
    flow: ['Sensores', 'API tiempo real', 'Reglas', 'Alerta'],
  },
  titles: {
    about: 'Sobre mí',
    tech: 'Con lo que trabajo',
    experience: 'Experiencia',
    education: 'Estudios',
    projects: 'Proyectos',
    hobbies: 'Fuera del código',
    contact: '¿Hablamos<em>?</em>',
  },
  about: {
    html: 'Soy <em>constante y autosuficiente</em>, aprendo rápido y me apasiona programar. Empecé en sistemas microinformáticos y redes, reparando equipos y gestionando inventarios, y ahora estudio <em>Desarrollo de Aplicaciones Multiplataforma</em> en Logroño. Me gusta convertir tareas repetitivas en sistemas que funcionan solos.',
    stats: [
      { value: 4, label: 'experiencias en empresa' },
      { value: 400, suffix: 'K', label: 'visualizaciones con vídeos IA' },
      { value: 2, label: 'ciclos de FP' },
      { value: 120, label: 'vídeos generados' },
    ],
  },
  techGroups: ['Lenguajes', 'Entornos y programas', 'Datos, sistemas y cloud', 'Control de versiones e IA'],
  experience: [
    {
      year: '2026', months: 'mar – jun', badge: 'WE', company: 'Welltech Electronics',
      role: 'Prácticas de grado superior', highlight: 'Datos en tiempo real',
      bullets: [
        'App web de monitorización de sensores de camas en tiempo real',
        'Alertas automáticas a familiares según los datos',
        'Reglas configurables sobre los valores recibidos',
      ],
    },
    {
      year: '2025', months: 'jul – sep', badge: 'JT', company: 'Joostech',
      role: 'Desarrollador', highlight: 'API en PHP',
      bullets: ['Desarrollo de una API en PHP', 'Mantenimiento de la web de la empresa'],
    },
    {
      year: '2025', months: 'abril', badge: 'IT', company: 'Itoo · Imola',
      role: 'Erasmus+ · Técnico de sistemas', highlight: 'Erasmus+ en Italia',
      bullets: ['Mantenimiento y reparación de equipos', 'Gestión del inventario total de la empresa'],
    },
    {
      year: '2025', months: 'mar – jun', badge: 'JT', company: 'Joostech',
      role: 'Prácticas de grado medio', highlight: 'Python + cámara con IA',
      bullets: ['Desarrollo de la página web', 'Scripts en Python para una cámara con IA', 'Mantenimiento de equipos'],
    },
  ],
  education: [
    {
      title: 'Desarrollo de Aplicaciones Multiplataforma', level: 'Grado superior · en curso', place: 'Sagrado Corazón – Jesuitas, Logroño · 2025 – actualidad', photoLabel: 'Foto · Jesuitas Logroño',
      details: 'Técnico Superior en curso. Programación orientada a objetos, apps Android y de escritorio, bases de datos y acceso a datos. Las prácticas las hago en Welltech con una app de monitorización en tiempo real.',
      skills: ['Java', 'Kotlin', 'Android', 'C#', 'SQL', 'XML'],
    },
    {
      title: 'Sistemas Microinformáticos y Redes', level: 'Grado medio', place: 'Salesianos Los Boscos, Logroño · 2023 – 2025', photoLabel: 'Foto · Los Boscos',
      details: 'Montaje y reparación de equipos, instalación y administración de sistemas operativos, redes locales, servidores y seguridad informática. De aquí salieron mis prácticas en Joostech y el Erasmus+ en Italia.',
      skills: ['Redes', 'Windows Server', 'Linux', 'Hardware', 'Servidores'],
    },
    {
      title: 'Prevención de riesgos laborales', level: 'Formación complementaria · 50 h', place: 'Los Boscos, Logroño · 2023 – 2024', photoLabel: 'Foto · curso de PRL',
      details: 'Curso de 50 horas sobre prevención de riesgos en el puesto de trabajo: identificar peligros, trabajar con seguridad y saber cómo actuar ante un accidente.',
      skills: ['Seguridad laboral', '50 horas'],
    },
    {
      title: 'Idiomas y otros', level: 'Español nativo · Inglés nivel medio', place: 'Permiso de conducir B', photoLabel: 'Erasmus en Imola', photo: 'itoo-imola.webp',
      details: 'Español nativo e inglés de nivel medio, que usé a diario trabajando en Italia durante el Erasmus+ en iToo. Tengo permiso de conducir B.',
      skills: ['Español nativo', 'Inglés medio', 'Erasmus+ Italia', 'Permiso B'],
    },
  ],
  projects: [
    {
      title: 'Fábrica de vídeos con IA', size: 'xl', kind: 'stats',
      description: 'Un sistema que escribe el guion, genera la voz con IA, anima las escenas y renderiza Shorts listos para subir. Sin tocar un editor.',
      stack: ['IA generativa', 'TTS', 'Remotion', 'three.js', 'Python'],
    },
    {
      title: 'Agente personal', size: 'n', kind: 'wip',
      description: 'Un asistente que me ayudará con mis tareas diarias: agenda, recordatorios y automatizaciones.',
      stack: ['LLM', 'Agentes'],
    },
    {
      title: 'Monitorización de camas · Welltech', size: 'w', kind: 'flow',
      description: 'Caso práctico de mis prácticas: sensores que envían datos en vivo, reglas configurables y avisos automáticos a la familia.',
      stack: ['Tiempo real', 'API', 'Alertas'],
    },
    {
      title: 'Segundo cerebro en Obsidian', size: 'w',
      description: 'Mi bóveda se rellena sola: un servidor con tareas programadas vuelca vídeos y documentación y los enlaza entre sí.',
      stack: ['Obsidian', 'Automatización', 'Servidor'],
    },
    {
      title: 'Esta web', size: 'n',
      description: 'Diseñada y programada por mí: animaciones con GSAP, bilingüe, accesible y rápida.',
      stack: ['Astro', 'TypeScript', 'GSAP'],
    },
    // TODO: sustituir por los proyectos reales del DAM
    { title: 'Proyecto DAM 1', size: 'n', kind: 'placeholder', description: 'Pendiente: nombre, qué hace y tecnología.', stack: ['Kotlin'] },
    { title: 'Proyecto DAM 2', size: 'n', kind: 'placeholder', description: 'Pendiente: nombre, qué hace y tecnología.', stack: ['Java'] },
  ],
  hobbies: [
    { title: 'Fútbol sala', caption: 'Jugador del ADL, el equipo de mi pueblo', photo: 'futbol-adl.webp', position: 'center 45%' },
    { title: 'Viajar', caption: 'Museo Ducati, Bolonia (Italia)', photo: 'viajar-ducati.webp', position: 'center 66%' },
    { title: 'Snow', caption: 'Temporada de nieve', photo: 'snow.webp', position: 'center 55%' },
  ],
};

export default es;
