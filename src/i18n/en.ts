import type { Content } from './types';

const en: Content = {
  lang: 'en',
  meta: {
    title: 'Raúl González · Multiplatform developer',
    description:
      'Portfolio of Raúl González Casis, multiplatform developer based in Logroño, Spain. Real-time apps, PHP APIs, AI automation and IT systems. Available from June 2027.',
  },
  nav: [
    { id: 'inicio', label: 'Home' },
    { id: 'sobre-mi', label: 'About' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'estudios', label: 'Education' },
    { id: 'proyectos', label: 'Projects' },
    { id: 'aficiones', label: 'Hobbies' },
    { id: 'contacto', label: 'Contact' },
  ],
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    langLabel: 'Language',
    status: 'Available from June 2027',
    role: 'Multiplatform developer',
    lead: 'From hardware and networks to applications. I build software that works in real time and automate everything that repeats.',
    ctaProjects: 'See projects',
    ctaContact: "Let's talk",
    portraitHint: 'Hover over the portrait',
    portraitAlt: 'Portrait of Raúl made of blue particles',
    pause: 'Pause the ticker',
    play: 'Resume the ticker',
    seeAll: 'See all',
    copy: 'Copy email',
    copied: 'Email copied',
    copyFail: "Couldn't copy the email",
    openProfile: 'Open profile',
    seeCode: 'See code',
    egg: 'You found the easter egg',
    legal: 'Legal notice and privacy',
    builtWith: 'Built with Astro, TypeScript and GSAP',
    inProgress: 'In progress',
    flip: 'What I learned',
    flipBack: 'Back',
    prev: 'Previous study',
    next: 'Next study',
    of: 'of',
    eduHint: 'Drag or use the arrows · tap the card to flip it',
    views: 'views',
    videos: 'videos generated',
    flow: ['Sensors', 'Real-time API', 'Rules', 'Alert'],
  },
  titles: {
    about: 'About me',
    tech: 'What I work with',
    experience: 'Experience',
    education: 'Education',
    projects: 'Projects',
    hobbies: 'Off the keyboard',
    contact: "Let's <em>talk</em>",
  },
  about: {
    html: "I'm <em>consistent and self-driven</em>, I learn fast and I love programming. I started in IT systems and networks, repairing equipment and managing inventories, and I'm now studying <em>Multiplatform Application Development</em> in Logroño, Spain. I like turning repetitive work into systems that run on their own.",
    stats: [
      { value: 4, label: 'company experiences' },
      { value: 400, suffix: 'K', label: 'views on AI videos' },
      { value: 2, label: 'vocational degrees' },
      { value: 120, label: 'videos generated' },
    ],
  },
  techGroups: ['Languages', 'IDEs and tools', 'Data, systems and cloud', 'Version control and AI'],
  experience: [
    {
      year: '2026', months: 'Mar – Jun', badge: 'WE', company: 'Welltech Electronics',
      role: 'Internship · higher degree', highlight: 'Real-time data',
      bullets: [
        'Real-time web app monitoring bed sensors',
        'Automatic alerts to relatives based on the data',
        'Configurable rules over incoming values',
      ],
    },
    {
      year: '2025', months: 'Jul – Sep', badge: 'JT', company: 'Joostech',
      role: 'Developer', highlight: 'PHP API',
      bullets: ['Built a PHP API', 'Maintained the company website'],
    },
    {
      year: '2025', months: 'April', badge: 'IT', company: 'Itoo · Imola',
      role: 'Erasmus+ · IT technician', highlight: 'Erasmus+ in Italy',
      bullets: ['Hardware maintenance and repair', "Managed the company's full inventory"],
    },
    {
      year: '2025', months: 'Mar – Jun', badge: 'JT', company: 'Joostech',
      role: 'Internship · intermediate degree', highlight: 'Python + AI camera',
      bullets: ['Built the company website', 'Python scripts for an AI camera', 'Hardware maintenance'],
    },
  ],
  education: [
    {
      title: 'Multiplatform Application Development', level: 'Higher vocational degree · in progress', place: 'Sagrado Corazón – Jesuitas, Logroño · 2025 – present', photoLabel: 'Photo · Jesuitas Logroño',
      details: 'Higher vocational degree in progress. Object-oriented programming, Android and desktop apps, databases and data access. My internship is at Welltech, building a real-time monitoring app.',
      skills: ['Java', 'Kotlin', 'Android', 'C#', 'SQL', 'XML'],
    },
    {
      title: 'IT Systems and Networks', level: 'Intermediate vocational degree', place: 'Salesianos Los Boscos, Logroño · 2023 – 2025', photoLabel: 'Photo · Los Boscos',
      details: 'Building and repairing computers, installing and running operating systems, local networks, servers and IT security. It led to my internship at Joostech and my Erasmus+ in Italy.',
      skills: ['Networking', 'Windows Server', 'Linux', 'Hardware', 'Servers'],
    },
    {
      title: 'Occupational risk prevention', level: 'Complementary training · 50 h', place: 'Los Boscos, Logroño · 2023 – 2024', photoLabel: 'Photo · safety course',
      details: 'A 50-hour course on workplace risk prevention: spotting hazards, working safely and knowing how to act after an accident.',
      skills: ['Workplace safety', '50 hours'],
    },
    {
      title: 'Languages and more', level: 'Native Spanish · Intermediate English', place: 'Driving licence (B)', photoLabel: 'Erasmus in Imola', photo: 'itoo-imola.webp',
      details: 'Native Spanish and intermediate English, which I used every day working in Italy during my Erasmus+ at iToo. I hold a B driving licence.',
      skills: ['Native Spanish', 'Intermediate English', 'Erasmus+ Italy', 'B licence'],
    },
  ],
  projects: [
    {
      title: 'AI video factory', size: 'xl', kind: 'stats',
      description: 'A pipeline that writes the script, generates an AI voice, animates the scenes and renders Shorts ready to upload. No editor needed.',
      stack: ['Generative AI', 'TTS', 'Remotion', 'three.js', 'Python'],
    },
    {
      title: 'Personal agent', size: 'n', kind: 'wip',
      description: 'An assistant to help with my daily tasks: calendar, reminders and automations.',
      stack: ['LLM', 'Agents'],
    },
    {
      title: 'Bed monitoring · Welltech', size: 'w', kind: 'flow',
      description: 'Internship case study: sensors streaming live data, configurable rules and automatic alerts to relatives.',
      stack: ['Real time', 'API', 'Alerts'],
    },
    {
      title: 'Obsidian second brain', size: 'w',
      description: 'My vault fills itself: a server with scheduled jobs pushes videos and docs into it and links them together.',
      stack: ['Obsidian', 'Automation', 'Server'],
    },
    {
      title: 'This website', size: 'n',
      description: 'Designed and built by me: GSAP animations, bilingual, accessible and fast.',
      stack: ['Astro', 'TypeScript', 'GSAP'],
    },
    { title: 'DAM project 1', size: 'n', kind: 'placeholder', description: 'To fill in: name, what it does and stack.', stack: ['Kotlin'] },
    { title: 'DAM project 2', size: 'n', kind: 'placeholder', description: 'To fill in: name, what it does and stack.', stack: ['Java'] },
  ],
  hobbies: [
    { title: 'Futsal', caption: 'Player at ADL, my hometown team', photo: 'futbol-adl.webp', position: 'center 45%' },
    { title: 'Travel', caption: 'Ducati Museum, Bologna (Italy)', photo: 'viajar-ducati.webp', position: 'center 66%' },
    { title: 'Snowboarding', caption: 'Winter season', photo: 'snow.webp', position: 'center 55%' },
  ],
};

export default en;
