// Case-study copy in both languages. CaseStudy.astro renders the same markup
// from this data, so a page's layout lives in one place and only the text differs.
import type { Lang } from './ui';

export interface CaseImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  full?: string;      // 2x asset the lightbox opens
  className?: string; // e.g. theme-specific twin
}

export interface CaseSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface CaseStudyCopy {
  title: string;       // the subject, e.g. "Delmain"; the <title> pattern is in ui.ts
  description: string;
  eyebrow: string;     // shown after "Case study —"
  h1: string;
  meta: string;
  live?: { href: string; label: string };
  images: CaseImage[];
  sections: CaseSection[];
  note?: string;       // closing line in italics
  back: 'work' | 'projects';
}

export type CaseSlug = 'onboarding-portal' | 'delmain' | 'outlier' | 'simply-heating' | 'to-rise' | 'echo-vault';

export const caseStudies: Record<CaseSlug, Record<Lang, CaseStudyCopy>> = {
  'onboarding-portal': {
    en: {
      title: 'Onboarding portal',
      description: 'A Microsoft 365 onboarding and offboarding portal for an IT services provider: one form, n8n workflows against the Graph API, eleven tenants.',
      eyebrow: 'IT services provider',
      h1: 'One form to onboard a user across eleven Microsoft 365 tenants',
      meta: 'AI & Automation Engineer · n8n · Microsoft Graph API · Microsoft 365',
      // shared element: the home card's screenshot morphs into this one. Example data, no client names.
      images: [
        { src: '/onboarding-portal-dark.webp', full: '/onboarding-portal-dark-2x.webp', className: 'case-img--dark', alt: 'Admin console of the onboarding portal, with example data', width: 1400, height: 875 },
        { src: '/onboarding-portal.webp', full: '/onboarding-portal-2x.webp', className: 'case-img--light', alt: 'Admin console of the onboarding portal, with example data', width: 1400, height: 875 },
      ],
      sections: [
        { heading: 'Context', paragraphs: ['A managed services provider onboards and offboards employees for its clients: Microsoft 365 account, licenses, groups, mailbox settings. Eleven tenants, around a thousand users, and every request done by a technician step by step, by hand, across several platforms.'] },
        { heading: 'What I built', paragraphs: ['A portal where the client submits one form and an n8n workflow runs the steps against the Microsoft Graph API: create or disable the user, assign licenses, add to groups, log every step. An admin console shows what ran, what failed and what needs a re-run, with scheduled runs and offboarding that frees paid seats.'] },
        { heading: 'Outcome', paragraphs: ['I took the project over mid-build, stabilized the workflows and launched it. It is ready to scale across all eleven tenants. The screens shown here use example data; client names are not real.'] },
      ],
      back: 'work',
    },
    es: {
      title: 'Portal de onboarding',
      description: 'Portal de onboarding y offboarding de Microsoft 365 para un proveedor de servicios de TI: un formulario, flujos de n8n sobre Graph API y once tenants.',
      eyebrow: 'Proveedor de servicios de TI',
      h1: 'Un solo formulario para altas y bajas de usuarios en once tenants de Microsoft 365',
      meta: 'Ingeniera de IA y automatización · n8n · Microsoft Graph API · Microsoft 365',
      images: [
        { src: '/onboarding-portal-dark.webp', full: '/onboarding-portal-dark-2x.webp', className: 'case-img--dark', alt: 'Consola de administración del portal de onboarding, con datos de ejemplo', width: 1400, height: 875 },
        { src: '/onboarding-portal.webp', full: '/onboarding-portal-2x.webp', className: 'case-img--light', alt: 'Consola de administración del portal de onboarding, con datos de ejemplo', width: 1400, height: 875 },
      ],
      sections: [
        { heading: 'Contexto', paragraphs: ['Un proveedor de servicios gestionados da de alta y de baja a los empleados de sus clientes: cuenta de Microsoft 365, licencias, grupos, configuración del buzón. Once tenants, alrededor de mil usuarios, y un técnico hacía cada solicitud paso a paso, a mano, en varias plataformas.'] },
        { heading: 'Lo que construí', paragraphs: ['Un portal donde el cliente envía un formulario y un flujo de n8n ejecuta los pasos sobre Microsoft Graph API: crear o deshabilitar el usuario, asignar licencias, agregarlo a grupos y registrar cada paso. Una consola de administración muestra qué se ejecutó, qué falló y qué hay que volver a correr. Tiene ejecuciones programadas, y las bajas liberan licencias pagadas.'] },
        { heading: 'Resultado', paragraphs: ['Tomé el proyecto a mitad del desarrollo, estabilicé los flujos y lo lancé. Está listo para escalar a los once tenants. Las pantallas usan datos de ejemplo; los nombres de clientes no son reales.'] },
      ],
      back: 'work',
    },
  },

  delmain: {
    en: {
      title: 'Delmain',
      description: 'How I maintained 70+ production WordPress sites at Delmain, fixed form delivery issues, and built small tools that replaced manual work.',
      eyebrow: 'Delmain',
      h1: '70+ production WordPress sites, kept correct and stable',
      meta: 'Web Developer · WordPress · HTML/CSS/JS · Workflow automation',
      live: { href: 'https://jacksonfamilydentalonline.com/', label: 'Visit the live site' },
      images: [{ src: '/delmain1.webp', full: '/delmain1-2x.webp', alt: 'Jackson Family Dental website homepage', width: 1400, height: 875 }],
      sections: [
        { heading: 'Context', paragraphs: ['Delmain is a marketing agency in Portland, Oregon, serving 200+ dental practices. I maintained 70+ of their production WordPress sites: responsive fixes, landing pages, plugin updates and form integrations. A broken form there means lost patient inquiries.'] },
        { heading: 'Forms that stopped sending', paragraphs: ['Contact forms sometimes failed silently. I traced the cause and set up SMTP, so inquiries reached the practice again.'] },
        { heading: 'Automating insurance updates', paragraphs: ['A 15-office group re-entered ~200 insurance plans per office by hand on every change. I wrote a Python/Selenium script that fills the plugin from their Google Sheet: two hours of focused work became a 90-minute background job, with no typing errors.'] },
        { heading: 'A PTO tool for HR', paragraphs: ['HR counted time off for ~40 people calendar by calendar. In three days I built a Google Apps Script tool that pulls PTO events into a Sheet and totals days used and left.'] },
      ],
      back: 'work',
    },
    es: {
      title: 'Delmain',
      description: 'Cómo mantuve más de 70 sitios WordPress en producción en Delmain, resolví fallas en el envío de formularios y construí herramientas que reemplazaron trabajo manual.',
      eyebrow: 'Delmain',
      h1: 'Más de 70 sitios WordPress en producción, sin errores y estables',
      meta: 'Desarrolladora web · WordPress · HTML/CSS/JS · Automatización de procesos',
      live: { href: 'https://jacksonfamilydentalonline.com/', label: 'Ver el sitio' },
      images: [{ src: '/delmain1.webp', full: '/delmain1-2x.webp', alt: 'Página de inicio del sitio de Jackson Family Dental', width: 1400, height: 875 }],
      sections: [
        { heading: 'Contexto', paragraphs: ['Delmain es una agencia de marketing en Portland, Oregón, que atiende a más de 200 consultorios dentales. Mantuve más de 70 de sus sitios WordPress en producción: ajustes responsive, landing pages, actualizaciones de plugins e integraciones de formularios. Ahí, si un formulario falla, se pierden consultas de pacientes.'] },
        { heading: 'Formularios que dejaron de enviar', paragraphs: ['A veces los formularios de contacto fallaban sin avisar. Encontré la causa y configuré SMTP, y las consultas volvieron a llegar al consultorio.'] },
        { heading: 'Automatizar la actualización de seguros', paragraphs: ['Un grupo de 15 consultorios volvía a cargar a mano unos 200 planes de seguro por consultorio cada vez que algo cambiaba. Escribí un script en Python con Selenium que llena el plugin desde su Google Sheet: dos horas de trabajo concentrado pasaron a ser un proceso de 90 minutos en segundo plano, sin errores de tipeo.'] },
        { heading: 'Una herramienta de vacaciones para RR. HH.', paragraphs: ['Recursos Humanos contaba las vacaciones de unas 40 personas calendario por calendario. En tres días construí una herramienta en Google Apps Script que pasa esos eventos a una hoja de cálculo y suma los días usados y los que quedan.'] },
      ],
      back: 'work',
    },
  },

  outlier: {
    en: {
      title: 'Outlier',
      description: 'Creating coding tasks, code reviews and rubrics to train and evaluate AI coding models.',
      eyebrow: 'Outlier',
      h1: 'Training and evaluating AI coding models',
      meta: 'AI Coding Evaluator · Contract',
      live: { href: 'https://outlier.ai/', label: 'About Outlier' },
      // example task built for this portfolio; client work is under NDA
      images: [{ src: '/outlier-example-v3.webp', alt: 'Terminal: the naive solution fails the adversarial tests, the reference solution passes all 19', width: 2800, height: 1216 }],
      sections: [
        { heading: 'Context', paragraphs: ['AI coding models learn from examples, and they need hard, realistic tasks to show where they fail. Outlier works with AI companies to create that training and evaluation data.'] },
        { heading: 'What I did', paragraphs: ['I created coding tasks for AI models to solve, each with tests that check whether a solution really works. I also wrote code reviews and detailed rubrics to score the models\' answers.'] },
        { heading: 'An example', paragraphs: ['The screen above is an example task I built for this portfolio (client work is under NDA): a prompt, a rubric, and a hidden test suite. The typical first attempt passes the basic tests and fails every adversarial one, because it returns a plausible number for bad input instead of raising. The reference solution passes all 19.'] },
      ],
      back: 'work',
    },
    es: {
      title: 'Outlier',
      description: 'Tareas de programación, revisiones de código y rúbricas para entrenar y evaluar modelos de IA para programación.',
      eyebrow: 'Outlier',
      h1: 'Entrenar y evaluar modelos de IA para programación',
      meta: 'Especialista en evaluación de IA · Contrato',
      live: { href: 'https://outlier.ai/', label: 'Sobre Outlier' },
      images: [{ src: '/outlier-example-v3.webp', alt: 'Terminal: la solución ingenua falla las pruebas adversariales; la de referencia pasa las 19', width: 2800, height: 1216 }],
      sections: [
        { heading: 'Contexto', paragraphs: ['Los modelos de IA para programación aprenden de ejemplos y necesitan tareas difíciles y realistas que muestren dónde fallan. Outlier trabaja con empresas de IA para crear esos datos de entrenamiento y evaluación.'] },
        { heading: 'Lo que hice', paragraphs: ['Creé tareas de programación para que los modelos de IA las resolvieran, cada una con pruebas que verifican si una solución realmente funciona. También escribí revisiones de código y rúbricas detalladas para calificar las respuestas de los modelos.'] },
        { heading: 'Un ejemplo', paragraphs: ['La pantalla de arriba es una tarea de ejemplo que hice para este portafolio (el trabajo con clientes es confidencial): un prompt, una rúbrica y un conjunto de pruebas oculto. El primer intento típico pasa las pruebas básicas y falla todas las adversariales, porque ante una entrada incorrecta devuelve un número que parece válido en vez de lanzar un error. La solución de referencia pasa las 19.'] },
      ],
      back: 'work',
    },
  },

  'simply-heating': {
    en: {
      title: 'Simply Heating',
      description: 'Responsive build and ongoing maintenance of Simply Heating\'s HVAC site, with reliable contact and click-to-call flows.',
      eyebrow: 'Pekan Designs',
      h1: 'Simply Heating: responsive build and maintenance',
      meta: 'Web Developer (freelance) · HTML/CSS/JS · WordPress · Elementor',
      live: { href: 'https://simplyheating.ca', label: 'Visit the live site' },
      images: [{ src: '/pekan1.webp', full: '/pekan1-2x.webp', alt: 'Simply Heating website homepage', width: 1400, height: 875 }],
      sections: [
        { heading: 'Context', paragraphs: ['Simply Heating & Air Conditioning is an HVAC company in Ottawa, Canada, with 20+ years in business. The site is their main channel for service requests, many of them urgent. The project came through Pekan Designs, where I freelanced in 2023.'] },
        { heading: 'My role', paragraphs: ['I built the site from a Figma design with WordPress, Elementor and custom HTML, CSS and JavaScript: responsive pages, interactive components and reliable contact flows through forms and click-to-call. At Pekan Designs I also implemented AI chatbots for other clients.'] },
        { heading: 'Challenge', paragraphs: ['Match the approved design, stay fast and easy to edit in WordPress, and keep contact information one tap away on every page, on any device.'] },
        { heading: 'Impact', list: [
          'Fully responsive production site, from design to deployment.',
          'Visual consistency with the Figma design across devices.',
          'Flexible WordPress setup for future content updates.',
        ] },
      ],
      back: 'work',
    },
    es: {
      title: 'Simply Heating',
      description: 'Desarrollo responsive y mantenimiento del sitio de Simply Heating, empresa de calefacción y aire acondicionado, con formularios de contacto y llamadas en un toque que funcionan.',
      eyebrow: 'Pekan Designs',
      h1: 'Simply Heating: desarrollo responsive y mantenimiento',
      meta: 'Desarrolladora web (freelance) · HTML/CSS/JS · WordPress · Elementor',
      live: { href: 'https://simplyheating.ca', label: 'Ver el sitio' },
      images: [{ src: '/pekan1.webp', full: '/pekan1-2x.webp', alt: 'Página de inicio del sitio de Simply Heating', width: 1400, height: 875 }],
      sections: [
        { heading: 'Contexto', paragraphs: ['Simply Heating & Air Conditioning es una empresa de calefacción y aire acondicionado en Ottawa, Canadá, con más de 20 años en el mercado. El sitio es su principal canal para solicitudes de servicio, muchas de ellas urgentes. El proyecto llegó a través de Pekan Designs, donde trabajé como freelance en 2023.'] },
        { heading: 'Mi rol', paragraphs: ['Construí el sitio a partir de un diseño en Figma con WordPress, Elementor y HTML, CSS y JavaScript a medida: páginas responsive, componentes interactivos y flujos de contacto confiables, por formulario y con llamada en un toque. En Pekan Designs también implementé chatbots con IA para otros clientes.'] },
        { heading: 'El reto', paragraphs: ['Respetar el diseño aprobado, mantener el sitio rápido y fácil de editar en WordPress, y dejar la información de contacto a un toque en cada página, en cualquier dispositivo.'] },
        { heading: 'Impacto', list: [
          'Sitio en producción totalmente responsive, del diseño al lanzamiento',
          'Fidelidad visual al diseño de Figma en todos los dispositivos',
          'Configuración flexible de WordPress para futuras actualizaciones de contenido',
        ] },
      ],
      back: 'work',
    },
  },

  'to-rise': {
    en: {
      title: 'To Rise Supplies',
      description: 'A ChatGPT prompt template I wrote and shared with my team to draft content for around 40 new products a week.',
      eyebrow: 'To Rise Supplies',
      h1: 'A ChatGPT prompt template for product content',
      meta: 'Web & Content Operations Developer · ChatGPT',
      live: { href: 'https://www.torisesupplies.com/', label: 'To Rise Supplies' },
      images: [{ src: '/to-rise.webp', full: '/to-rise-2x.webp', alt: 'To Rise Supplies website homepage', width: 1400, height: 875 }],
      sections: [
        { heading: 'The problem', paragraphs: ['To Rise Supplies is a B2B distributor of restaurant and food-service supplies. We added around 40 new products a week. For each one, we searched other sites for a similar product by its title and dimensions, and used that as a base to write our own content.'] },
        { heading: 'What I did', paragraphs: ['When ChatGPT was still new, I wrote a prompt template: you add the product\'s title and dimensions, and it returns a first draft of the product content. We always reviewed and edited each draft before publishing. I shared it with my teammates who did the same work, and they started using it too.'] },
        { heading: 'Result', paragraphs: ['Each new product started from a ready draft instead of research from zero.'] },
      ],
      back: 'work',
    },
    es: {
      title: 'To Rise Supplies',
      description: 'Una plantilla de prompts de ChatGPT que escribí y compartí con mi equipo para redactar el contenido de unos 40 productos nuevos por semana.',
      eyebrow: 'To Rise Supplies',
      h1: 'Una plantilla de prompts de ChatGPT para contenido de productos',
      meta: 'Desarrolladora web y e-commerce · ChatGPT',
      live: { href: 'https://www.torisesupplies.com/', label: 'To Rise Supplies' },
      images: [{ src: '/to-rise.webp', full: '/to-rise-2x.webp', alt: 'Página de inicio del sitio de To Rise Supplies', width: 1400, height: 875 }],
      sections: [
        { heading: 'El problema', paragraphs: ['To Rise Supplies es un distribuidor B2B de insumos para restaurantes y negocios de comida. Agregábamos unos 40 productos nuevos por semana. Para cada uno buscábamos en otros sitios un producto parecido por su título y medidas, y lo usábamos como base para escribir nuestro propio contenido.'] },
        { heading: 'Lo que hice', paragraphs: ['Cuando ChatGPT todavía era nuevo, escribí una plantilla de prompts: agregas el título y las medidas del producto, y devuelve un primer borrador del contenido. Siempre revisábamos y editábamos cada borrador antes de publicarlo. La compartí con mis compañeros que hacían el mismo trabajo, y ellos también empezaron a usarla.'] },
        { heading: 'Resultado', paragraphs: ['Cada producto nuevo empezaba con un borrador listo, en vez de una investigación desde cero.'] },
      ],
      back: 'work',
    },
  },

  'echo-vault': {
    en: {
      title: 'Echo Vault',
      description: 'Rebuilding an undocumented API from black-box experiments, solo, at Lab10\'s Frontier hackathon.',
      eyebrow: 'Lab10 Frontier',
      h1: 'Rebuilding an undocumented API from the outside',
      meta: 'Solo entry · Python · FastAPI · Railway',
      live: { href: 'https://github.com/evelynrodriguezc/echo-vault', label: 'View the code' },
      // same result card as the homepage tile; the shared-element name (shot-echo) is set in CSS per theme
      images: [{ src: '/echo-vault-demo.webp', alt: 'Echo Vault demo: requests against the replica and the offline evals at 100%', width: 1060, height: 735 }],
      sections: [
        { heading: 'Context', paragraphs: ['One-day hackathon by Lab10. Challenge "The black box": an undocumented account service and a budget of 8,000 requests. Build an exact replica, same responses and same errors, graded against 100 hidden tests.'] },
        { heading: 'My approach', paragraphs: ['Every request went through one script that logged it with the hypothesis it was testing. That log became the spec and the test suite. The replica is a plain state machine in Python, no AI at runtime, so every answer is exact and repeatable.'] },
        { heading: 'When my own tests were wrong', paragraphs: ['First validation run: 64/100, while my local tests passed at 100% because they replayed my own experiments. Targeted tests for money flows and edge cases took it to 79, 89, then 95 in the final run. When the organizers changed the service mid-competition, the fix was deployed within ten minutes.'] },
        { heading: 'Safety over score', paragraphs: ['One command could shut down the service for every team; I blocked it and never explored it, even if that cost points. A hidden note asked the reader to call an internal endpoint, a prompt injection; I replicated it as data and never followed it.'] },
        { heading: 'Results', list: [
          '95/100 on the hidden test set',
          '4,387 of 8,000 requests used',
          'A model given only my spec, no tools, matched 99.97% of logged requests',
          'Under $0.10 in AI costs',
        ] },
      ],
      note: 'Built with Claude Code as my coding agent; I planned the experiments and approved every batch of requests.',
      back: 'projects',
    },
    es: {
      title: 'Echo Vault',
      description: 'Reconstruir una API sin documentación a partir de experimentos de caja negra, en solitario, en el hackathon Frontier de Lab10.',
      eyebrow: 'Lab10 Frontier',
      h1: 'Reconstruir desde afuera una API sin documentación',
      meta: 'Participación individual · Python · FastAPI · Railway',
      live: { href: 'https://github.com/evelynrodriguezc/echo-vault', label: 'Ver el código' },
      images: [{ src: '/echo-vault-demo.webp', alt: 'Demo de Echo Vault: solicitudes a la réplica y las evaluaciones offline al 100 %', width: 1060, height: 735 }],
      sections: [
        { heading: 'Contexto', paragraphs: ['Hackathon de un día organizado por Lab10. Reto "La caja negra": un servicio de cuentas sin documentación y un presupuesto de 8000 solicitudes. Había que construir una réplica exacta, con las mismas respuestas y los mismos errores, evaluada con 100 pruebas ocultas.'] },
        { heading: 'Mi enfoque', paragraphs: ['Cada solicitud pasaba por un solo script que la registraba junto con la hipótesis que estaba probando. Ese registro se convirtió en la especificación y en el conjunto de pruebas. La réplica es una máquina de estados simple en Python, sin IA en ejecución, así que cada respuesta es exacta y repetible.'] },
        { heading: 'Cuando mis propias pruebas estaban mal', paragraphs: ['Primera validación: 64/100, mientras mis pruebas locales pasaban al 100 % porque repetían mis propios experimentos. Con pruebas dirigidas a flujos de dinero y casos límite subí a 79, 89 y luego 95 en la ronda final. Cuando los organizadores cambiaron el servicio en plena competencia, desplegué la corrección en menos de diez minutos.'] },
        { heading: 'La seguridad antes que el puntaje', paragraphs: ['Un comando podía apagar el servicio para todos los equipos; lo bloqueé y nunca lo exploré, aunque me costara puntos. Una nota oculta le pedía al lector llamar a un endpoint interno, una inyección de prompt; la repliqué como dato y nunca la seguí.'] },
        { heading: 'Resultados', list: [
          '95/100 en el conjunto de pruebas oculto',
          '4387 de 8000 solicitudes usadas',
          'Un modelo que solo recibió mi especificación, sin herramientas, coincidió con el 99,97 % de las solicitudes registradas',
          'Menos de 10 centavos de dólar en costos de IA',
        ] },
      ],
      note: 'Hecho con Claude Code como agente de programación; yo planifiqué los experimentos y aprobé cada lote de solicitudes.',
      back: 'projects',
    },
  },
};
