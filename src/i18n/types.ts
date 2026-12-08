export type Lang = 'es' | 'en';

export interface Experience {
  year: string;
  months: string;
  badge: string;
  company: string;
  role: string;
  bullets: string[];
  highlight: string;
}

export interface Study {
  title: string;
  level: string;
  place: string;
  photoLabel: string;
  /** Texto que aparece al dar la vuelta a la carta */
  details: string;
  skills: string[];
  /** Nombre del archivo en src/assets/ (sin ruta). Vacío = hueco para foto. */
  photo?: string;
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  size: 'xl' | 'w' | 'n';
  kind?: 'stats' | 'flow' | 'wip' | 'placeholder' | 'award';
  /** Etiqueta arriba de la tarjeta (p. ej. «Competición · 2026») */
  status?: string;
  /** Cifras destacadas para las tarjetas de logro */
  figures?: { value: string; label: string }[];
}

export interface Hobby {
  title: string;
  caption: string;
  photo: string;
  position: string;
}

export interface Content {
  lang: Lang;
  meta: { title: string; description: string };
  nav: { id: string; label: string }[];
  ui: {
    skip: string;
    menu: string;
    close: string;
    langLabel: string;
    status: string;
    role: string;
    lead: string;
    ctaProjects: string;
    ctaContact: string;
    portraitHint: string;
    portraitAlt: string;
    pause: string;
    play: string;
    seeAll: string;
    copy: string;
    copied: string;
    copyFail: string;
    openProfile: string;
    seeCode: string;
    egg: string;
    legal: string;
    builtWith: string;
    inProgress: string;
    flip: string;
    flipBack: string;
    prev: string;
    next: string;
    of: string;
    eduHint: string;
    views: string;
    videos: string;
    flow: [string, string, string, string];
  };
  titles: {
    about: string;
    tech: string;
    experience: string;
    education: string;
    projects: string;
    hobbies: string;
    contact: string;
  };
  about: {
    html: string;
    lookingTitle: string;
    lookingStatus: string;
    lookingText: string;
    lookingTags: string[];
    pathTitle: string;
    path: { when: string; title: string; text: string }[];
    skillsTitle: string;
    skills: { icon: 'bolt' | 'team' | 'spark' | 'search'; title: string; text: string }[];
  };
  /** Eslogan antes de contacto: `lead` en blanco y `accent` en cian */
  slogan: { lead: string; accent: string };
  techGroups: string[];
  experience: Experience[];
  education: Study[];
  projects: Project[];
  hobbies: Hobby[];
}
