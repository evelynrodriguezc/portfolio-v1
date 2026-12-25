// All site copy lives here, one dictionary per language. Pages read from it
// instead of hardcoding text, so the same template renders both versions.

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;

// Pages that already exist in Spanish. Links and hreflang tags only point to
// /es/... for these, so nothing links to a Spanish page before it's built.
export const translatedPaths = new Set<string>([
  '/',
  '/work/onboarding-portal',
  '/work/delmain',
  '/work/outlier',
  '/work/simply-heating',
  '/work/to-rise',
  '/work/echo-vault',
]);

// "/es" or "/es/..." is Spanish; everything else is English
export function getLang(url: URL): Lang {
  return /^\/es(\/|$)/.test(url.pathname) ? 'es' : 'en';
}

// "/es/work/delmain" -> "/work/delmain", "/es" -> "/"
export function stripLang(pathname: string): string {
  // also drops a trailing slash: static builds give "/work/delmain/"
  const path = pathname.replace(/^\/es(?=\/|$)/, '').replace(/(.)\/$/, '$1');
  return path || '/';
}

// "/work/delmain" -> "/es/work/delmain" when Spanish and that page is translated
export function localizePath(lang: Lang, path: string): string {
  if (lang === 'en') return path;
  const [base, hash] = path.split('#');
  const page = base || '/';
  if (!translatedPaths.has(page)) return path;
  return '/es' + (page === '/' ? '' : page) + (hash ? `#${hash}` : '');
}

const en = {
  // layout
  'meta.description': 'Evelyn Rodríguez, software engineer. Frontend with HTML, CSS, JavaScript and React. 70+ production WordPress sites maintained and extended, plus workflow automation. Available for remote work.',
  'meta.ogAlt': 'Evelyn Rodríguez, software engineer portfolio',
  'nav.theme': 'Toggle color theme',
  'nav.switchLang': 'Ver en español',
  'common.close': 'Close',
  'lightbox.label': 'Image preview',

  // home: hero
  'home.title': 'Evelyn Rodríguez · Software Engineer',
  'hero.status': 'Portfolio 2026',
  'hero.h1': 'Software engineer<br />building <span class="accent-word">useful</span><br />tools for<br />real teams',
  'hero.h1Short': 'Building <span class="accent-word">useful</span> tools',
  'hero.sub': 'Frontend, WordPress and automation, plus experience training and evaluating AI coding models.',
  'hero.subShort': 'Frontend, automation<br />and AI.',
  'hero.ctaWork': 'Explore selected work',
  'hero.ctaContact': 'Get in touch',
  'hero.availability': 'Open to remote contract or full-time roles',
  'hero.proofSites': 'production websites',
  'hero.proofSitesShort': 'websites',
  'hero.proofYears': '4+ yrs',
  'hero.proofYearsLabel': 'experience',
  'hero.avatarAlt': 'Evelyn, 3D avatar illustration',

  // home: interstitials
  'inter.1': 'Not every project starts from scratch. Most require understanding, improving, and maintaining <span class="accent-word">existing systems</span>.',
  'inter.1Short': 'Real projects evolve. That\'s where I enjoy <span class="accent-word">building</span>.',
  'inter.2': 'Client work shows what <span class="accent-word">ships</span>. Side projects are where I try new things.',
  'inter.2Short': 'Side projects are where I <span class="accent-word">experiment</span>.',

  // home: shared link labels
  'link.caseStudy': 'Case study',
  'link.liveSite': 'Live site',
  'link.viewLive': 'View live',
  'link.live': 'Live',
  'link.read': 'Read',

  // home: client work
  'work.section': 'client work',
  'work.portal.agency': 'IT services provider',
  'work.portal.title': 'M365 onboarding portal',
  'work.portal.desc': 'One form onboards or offboards users across eleven Microsoft 365 tenants.',
  'work.portal.alt': 'Admin console of the onboarding portal, with example data',
  'work.delmain.desc': 'One of 70+ dental sites I kept running, plus scripts that replaced manual data entry.',
  'work.delmain.descShort': '70+ dental sites kept running, plus scripts that replaced manual data entry',
  'work.delmain.alt': 'Jackson Family Dental website',
  'work.more': 'More work',
  'work.outlier.desc': 'Coding tasks, code reviews and rubrics to train AI models',
  'work.outlier.descShort': 'Tasks and rubrics to train AI models',
  'work.simply.desc': 'Responsive WordPress build from a Figma design for an HVAC company',
  'work.simply.descShort': 'Responsive build from a Figma design',
  'work.torise.desc': 'A ChatGPT prompt template for around 40 new products a week',
  'work.torise.descShort': 'Prompt template for about 40 products a week',

  // home: side projects
  'projects.section': 'side projects',
  'projects.nova.desc': 'Spots what\'s about to go wrong across a team\'s tasks, code and calendars. Plain rules, no AI model. Try it with your GitHub.',
  'projects.nova.alt': 'Nova project management dashboard',
  'projects.echo.agency': 'Lab10 · Frontier hackathon',
  'projects.echo.desc': 'Rebuilt an undocumented API from 4,387 black-box experiments. 95/100 on the hidden test set.',
  'projects.echo.alt': 'Echo Vault demo: requests against the replica and the offline evals at 100%',
  'projects.smarthome.desc': 'Product site for a home automation platform. Responsive multi-page build: Bootstrap, HTML, vanilla JavaScript.',
  'projects.smarthome.descShort': 'Product site for a home automation platform',
  'projects.smarthome.alt': 'SmartHome product site',
  'projects.more': 'More projects',
  'projects.controlla.desc': 'Private web app to monitor and control my Mac from my iPhone: Python server, Face ID sign-in, reachable only over Tailscale, with a fixed list of allowed actions and an audit log',
  'projects.controlla.descShort': 'Secure iPhone remote for my Mac',
  'projects.dextra.desc': 'Learning tool for surgical residents, in progress',
  'projects.dextra.descShort': 'Tool for surgical residents',
  'projects.ops.desc': 'Read-only dashboard for a private AI operations system: typed data contracts, automated data checks, and missing values never shown as $0',
  'projects.ops.descShort': 'Dashboard for a private AI operations system',
  'projects.equestrian.name': 'Equestrian Website',
  'projects.equestrian.desc': 'Site for an equestrian business',

  // home: about
  'about.section': 'how i work',
  'about.text': 'I enjoy building things people actually use: websites, interfaces, and small tools that make daily work easier. I care about clear design, fast pages, and code that keeps working long after launch.',
  'about.degree': 'Bachelor\'s Degree in Computer Science and Engineering',
  'about.languages': 'English C1 / Spanish Native',
  'about.remote': 'Remote, international teams',
  'about.cv': 'View my resume',
  'about.cvFile': '/cv.pdf',

  // home: contact
  'contact.section': 'contact',
  'contact.heading': 'Let\'s work <span class="accent-word">together.</span>',
  'contact.sub': 'Available for remote contract or full-time roles: frontend, WordPress, workflow automation, AI evaluation.',
  'contact.backTop': 'Back to top',

  // home: modals
  'cv.title': 'Resume',
  'cv.download': 'Download',
  'cv.pdfLabel': 'Resume PDF',
  'form.title': 'Send a message',
  'form.name': 'Name',
  'form.email': 'Email',
  'form.message': 'Message',
  'form.send': 'Send',

  // case studies (shared chrome; each page's copy is in work.ts)
  'case.label': 'Case study',
  'case.titlePattern': '{name} case study · Evelyn R.',
  'case.cta': 'Work with me',
  'case.backWork': 'Back to work',
  'case.backProjects': 'Back to projects',
} as const;

// Record<keyof typeof en, string>: TypeScript errors if Spanish misses a key
const es: Record<keyof typeof en, string> = {
  'meta.description': 'Evelyn Rodríguez, ingeniera de software. Frontend con HTML, CSS, JavaScript y React. Más de 70 sitios WordPress en producción mantenidos y ampliados, además de automatización de procesos. Disponible para trabajo remoto.',
  'meta.ogAlt': 'Evelyn Rodríguez, portafolio de ingeniera de software',
  'nav.theme': 'Cambiar tema de color',
  'nav.switchLang': 'View in English',
  'common.close': 'Cerrar',
  'lightbox.label': 'Vista previa de imagen',

  'home.title': 'Evelyn Rodríguez · Ingeniera de software',
  'hero.status': 'Portafolio 2026',
  'hero.h1': 'Ingeniera de software<br />que crea herramientas<br /><span class="accent-word">útiles</span> para<br />equipos reales',
  'hero.h1Short': 'Creo herramientas <span class="accent-word">útiles</span> para equipos',
  'hero.sub': 'Frontend, WordPress y automatización, además de experiencia entrenando y evaluando modelos de IA para programación.',
  'hero.subShort': 'Frontend, IA<br />y automatización.',
  'hero.ctaWork': 'Ver mi trabajo',
  'hero.ctaContact': 'Contáctame',
  'hero.availability': 'Disponible para trabajo remoto',
  'hero.proofSites': 'sitios web en producción',
  'hero.proofSitesShort': 'sitios',
  'hero.proofYears': '4+ años',
  'hero.proofYearsLabel': 'experiencia',
  'hero.avatarAlt': 'Evelyn, ilustración de avatar 3D',

  'inter.1': 'No todos los proyectos empiezan de cero. La mayoría requiere entender, mejorar y mantener <span class="accent-word">sistemas existentes</span>.',
  'inter.1Short': 'Los proyectos reales evolucionan. Ahí es donde me gusta <span class="accent-word">construir</span>.',
  'inter.2': 'Los proyectos para clientes muestran lo que <span class="accent-word">llega a producción</span>. En los personales pruebo cosas nuevas.',
  'inter.2Short': 'En los proyectos personales <span class="accent-word">experimento</span>.',

  'link.caseStudy': 'Caso de estudio',
  'link.liveSite': 'Ver sitio',
  'link.viewLive': 'Ver sitio',
  'link.live': 'Ver sitio',
  'link.read': 'Leer',

  'work.section': 'proyectos para clientes',
  'work.portal.agency': 'Proveedor de servicios de TI',
  'work.portal.title': 'Portal de onboarding de M365',
  'work.portal.desc': 'Un solo formulario da de alta o de baja a usuarios en once tenants de Microsoft 365.',
  'work.portal.alt': 'Consola de administración del portal de onboarding, con datos de ejemplo',
  'work.delmain.desc': 'Uno de los más de 70 sitios de clínicas dentales que mantuve en producción, además de scripts que reemplazaron la carga manual de datos.',
  'work.delmain.descShort': 'Más de 70 sitios de clínicas dentales, además de scripts que reemplazaron la carga manual de datos',
  'work.delmain.alt': 'Sitio web de Jackson Family Dental',
  'work.more': 'Otros trabajos',
  'work.outlier.desc': 'Tareas de programación, revisiones de código y rúbricas para entrenar modelos de IA',
  'work.outlier.descShort': 'Tareas y rúbricas para entrenar modelos de IA',
  'work.simply.desc': 'Sitio WordPress responsive a partir de un diseño en Figma para una empresa de calefacción y aire acondicionado',
  'work.simply.descShort': 'Sitio responsive a partir de un diseño en Figma',
  'work.torise.desc': 'Una plantilla de prompts de ChatGPT para unos 40 productos nuevos por semana',
  'work.torise.descShort': 'Plantilla de prompts para unos 40 productos por semana',

  'projects.section': 'proyectos personales',
  'projects.nova.desc': 'Detecta lo que está por salir mal en las tareas, el código y los calendarios de un equipo. Reglas simples, sin modelo de IA. Pruébalo con tu GitHub.',
  'projects.nova.alt': 'Dashboard de gestión de proyectos de Nova',
  'projects.echo.agency': 'Lab10 · Hackathon Frontier',
  'projects.echo.desc': 'Reconstruí una API sin documentación a partir de 4387 experimentos de caja negra. 95/100 en el conjunto de pruebas oculto.',
  'projects.echo.alt': 'Demo de Echo Vault: solicitudes a la réplica y las evaluaciones offline al 100 %',
  'projects.smarthome.desc': 'Sitio de producto para una plataforma de domótica. Responsive y de varias páginas: Bootstrap, HTML y JavaScript puro.',
  'projects.smarthome.descShort': 'Sitio de producto para una plataforma de domótica',
  'projects.smarthome.alt': 'Sitio de producto de SmartHome',
  'projects.more': 'Más proyectos',
  'projects.controlla.desc': 'App web privada para monitorear y controlar mi Mac desde el iPhone: servidor en Python, acceso con Face ID, solo por Tailscale, con una lista fija de acciones permitidas y registro de auditoría',
  'projects.controlla.descShort': 'Control remoto seguro de mi Mac desde el iPhone',
  'projects.dextra.desc': 'Herramienta de aprendizaje para residentes de cirugía, en desarrollo',
  'projects.dextra.descShort': 'Herramienta para residentes de cirugía',
  'projects.ops.desc': 'Dashboard de solo lectura para un sistema privado de operaciones con IA: contratos de datos tipados, validaciones automáticas y valores faltantes que nunca se muestran como $0',
  'projects.ops.descShort': 'Dashboard para un sistema privado de operaciones con IA',
  'projects.equestrian.name': 'Sitio ecuestre',
  'projects.equestrian.desc': 'Sitio para un negocio ecuestre',

  'about.section': 'cómo trabajo',
  'about.text': 'Me gusta construir cosas que la gente usa de verdad: sitios web, interfaces y pequeñas herramientas que facilitan el trabajo diario. Me importan el diseño claro, las páginas rápidas y el código que sigue funcionando mucho después del lanzamiento.',
  'about.degree': 'Ingeniería de Sistemas y Computación',
  'about.languages': 'Inglés C1 / Español nativo',
  'about.remote': 'Equipos remotos e internacionales',
  'about.cv': 'Ver mi hoja de vida',
  'about.cvFile': '/cv-es.pdf',

  'contact.section': 'contacto',
  'contact.heading': 'Trabajemos <span class="accent-word">juntos.</span>',
  'contact.sub': 'Disponible para trabajo remoto, por contrato o de tiempo completo: frontend, WordPress, automatización de procesos y evaluación de IA.',
  'contact.backTop': 'Volver arriba',

  'cv.title': 'Hoja de vida',
  'cv.download': 'Descargar',
  'cv.pdfLabel': 'Hoja de vida en PDF',
  'form.title': 'Enviar un mensaje',
  'form.name': 'Nombre',
  'form.email': 'Correo',
  'form.message': 'Mensaje',
  'form.send': 'Enviar',

  'case.label': 'Caso de estudio',
  'case.titlePattern': 'Caso de estudio: {name} · Evelyn R.',
  'case.cta': 'Trabajemos juntos',
  'case.backWork': 'Volver a mi trabajo',
  'case.backProjects': 'Volver a proyectos',
};

export const ui = { en, es };

export function useTranslations(lang: Lang) {
  return (key: keyof typeof en): string => ui[lang][key];
}

// Strings the browser scripts need (form validation, status messages). Kept
// separate so the client bundle only ships these, not the whole dictionary.
export const clientStrings = {
  en: {
    nameRequired: 'Please enter your name.',
    emailRequired: 'Please enter your email.',
    emailInvalid: 'Please enter a valid email address.',
    messageRequired: 'Please enter a message.',
    sending: 'Sending…',
    sent: 'Thanks. Your message is on its way.',
    sendFailed: 'Could not send. Please email me directly instead.',
    pdfFailed: 'Unable to display the PDF here.',
    openNewTab: 'Open in new tab',
    imageFallback: 'Image',
    openLarger: 'open larger',
  },
  es: {
    nameRequired: 'Escribe tu nombre.',
    emailRequired: 'Escribe tu correo.',
    emailInvalid: 'Escribe un correo válido.',
    messageRequired: 'Escribe un mensaje.',
    sending: 'Enviando…',
    sent: 'Gracias. Tu mensaje va en camino.',
    sendFailed: 'No se pudo enviar. Escríbeme directamente por correo.',
    pdfFailed: 'No se puede mostrar el PDF aquí.',
    openNewTab: 'Abrir en otra pestaña',
    imageFallback: 'Imagen',
    openLarger: 'ver más grande',
  },
} satisfies Record<Lang, Record<string, string>>;

// read the page's <html lang> so scripts speak the same language as the page
export const clientLang = (): Lang =>
  document.documentElement.lang === 'es' ? 'es' : 'en';
