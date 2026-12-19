/**
 * Text-only site data shared between the app and the Nitro server routes
 * (sitemap.xml, llms.txt). No asset imports allowed here — server routes
 * can't process them. Keep in sync with app/data/portfolio.ts.
 */

export const profile = {
  name: 'Mirko Bosetti',
  title: 'Full Stack Web Developer',
  location: 'Trento, Italy',
  yearsExperience: '7+',
  description:
    'Mirko Bosetti, full stack developer a Trento. Sviluppo gestionali su misura, applicazioni web, siti e landing page per aziende e professionisti.'
}

export const socials = {
  github: 'https://github.com/mirkobosetti',
  linkedin: 'https://www.linkedin.com/in/mirkobosetti',
  email: 'mirkobosetti1998@gmail.com'
}

export const products = [
  {
    slug: 'tavoola',
    title: 'Tavoola',
    category: 'Ristorazione',
    description: 'Un unico menu per il QR al tavolo, la carta e il sito del locale.',
    body: [
      'Se un piatto cambia prezzo, il ristoratore lo aggiorna in un solo posto. Il nuovo prezzo compare nel menu digitale e sul sito, e il file per la prossima stampa è già pronto.',
      'Tavoola aiuta anche a capire quali piatti passano inosservati. Analizza posizione, descrizioni e prezzi e suggerisce come dare risalto alle proposte che rendono di più. Il ristoratore sceglie quali modifiche applicare.'
    ],
    url: 'https://tavoola.menu/'
  },
  {
    slug: 'rizes',
    title: 'Rizes',
    category: 'Sito e landing page',
    description: 'Il sito del Centro Olistico Rizes di Rovereto.',
    body: [
      'Ho progettato il percorso dalla scoperta dei trattamenti al contatto con il centro, con una pagina dedicata alla stanza di sale e una sezione per conoscere il team.',
      'Tra le foglie dell’albero, i sassi e i cristalli di sale ho lasciato qualche sorpresa. Le candele si spengono al tocco con un filo di fumo. Toccale di nuovo e torna la luce.'
    ],
    url: 'https://rizes.it/'
  },
  {
    slug: 'crm-nutrizionista',
    title: 'CRM e Gestionale per nutrizionista',
    category: 'Nutrizione',
    description: 'Un’applicazione su misura per uno studio di nutrizione.',
    body: [
      'Ho realizzato un gestionale che riunisce in un solo ambiente il lavoro dello studio e la gestione dei rapporti con i pazienti.'
    ]
  },
  {
    slug: 'rcs-fatturazione',
    title: 'RCS Fatturazione',
    category: 'Amministrazione',
    description: 'Dal primo contatto con un cliente alla fattura del progetto.',
    body: [
      'Ho sviluppato RCS per gestire clienti, progetti e fatture insieme. Per ogni incarico si può tenere traccia del lavoro, del cliente a cui fa riferimento e della relativa fatturazione.'
    ]
  }
] as const

/** Slugs with a detail page under /projects/ (keys of projectsDetailData). */
export const projectSlugs = [
  ...products.map((product) => product.slug),
  'gestoide',
  'pixellini-sbarazzini',
  'portfolio-website',
  'drinkando',
  'kingmaker',
  'carai',
  'streetsai'
] as const
export type ProjectSlug = (typeof projectSlugs)[number]

/** Slugs served by /experiences/ (derived from company names). */
export const experienceSlugs = ['daze', 'cving', 'oripan'] as const
export type ExperienceSlug = (typeof experienceSlugs)[number]

/** Short summaries used to generate /llms.txt. */
export const siteSummary = {
  projects: [
    ...products,
    { slug: 'gestoide', title: 'Gestoide', description: 'An Angular web app for managing media.' },
    {
      slug: 'pixellini-sbarazzini',
      title: 'Pixellini Sbarazzini',
      description: 'Interactive particle image effect built with TypeScript and the Canvas API.'
    },
    {
      slug: 'portfolio-website',
      title: 'Portfolio Website',
      description:
        'Portfolio Nuxt con una funivia interattiva, una console e una bacheca di disegni.'
    },
    {
      slug: 'drinkando',
      title: 'Drinkando',
      description: 'Mobile-first party drinking game built with Vue.js and Pinia.'
    },
    {
      slug: 'kingmaker',
      title: 'Kingmaker',
      description: 'Companion app for the Pathfinder: Kingmaker RPG (Vue.js, MongoDB).'
    },
    {
      slug: 'carai',
      title: 'CarAI',
      description:
        'Self-driving car simulation with neural networks and genetic algorithms in TypeScript.'
    },
    {
      slug: 'streetsai',
      title: 'StreetsAI',
      description: 'AI city and self-driving simulator with real-world OpenStreetMap integration.'
    }
  ],
  experiences: [
    {
      slug: 'daze',
      company: 'Daze (Daze Technology s.r.l.)',
      role: 'Full Stack Web Developer',
      period: '01/2026 - Present',
      description: 'E-mobility / EV charging platforms — React, MUI and .NET APIs, Scrum with Jira.'
    },
    {
      slug: 'cving',
      company: 'Cving',
      role: 'Front-end Developer',
      period: '02/2022 - 01/2026',
      description:
        'Recruiting platform — Vue 2/3, Nuxt, back-office dashboard and a WebRTC video interview system.'
    },
    {
      slug: 'oripan',
      company: 'Oripan',
      role: 'Software Developer',
      period: '08/2019 - 02/2022',
      description:
        'Enterprise software — Vue.js, jQuery and ASP.NET Core, warehouse management systems.'
    }
  ]
}
