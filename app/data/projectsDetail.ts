import projectDrinkando from '@/assets/images/project_drinkando.png'
import projectKingmaker from '@/assets/images/project_kingmaker.webp'
import projectCarAI from '@/assets/video/project_carai.mp4'
import projectStreetsAI from '@/assets/video/project_streetsai.mp4'
import posterCarAI from '@/assets/images/poster_carai.jpg'
import posterStreetsAI from '@/assets/images/poster_streetsai.jpg'
import projectPixelliniSbarazzini from '@/assets/images/project_pixellini_sbarazzini.webp'

export interface ProjectDetail {
  name: string
  tagline: string
  description: string
  media: string
  /** Poster frame shown while a video media loads. */
  poster?: string
  technologies: string[]
  features: string[]
  links?: {
    live?: string
    github?: string
    demo?: string
  }
  category: string
  date: string
}

export const projectsDetailData: Record<string, ProjectDetail> = {
  gestoide: {
    name: 'Gestoide',
    tagline: 'Gestione di contenuti multimediali',
    description:
      'Un’applicazione web per organizzare contenuti multimediali con Angular, Express e MongoDB.',
    media: '/gestoide.svg',
    category: 'Web app',
    date: '',
    technologies: ['Angular', 'Express.js', 'MongoDB', 'Bootstrap'],
    features: []
  },
  'pixellini-sbarazzini': {
    name: 'Pixellini Sbarazzini',
    tagline: 'Un’immagine fatta di particelle',
    description:
      'Ogni immagine viene scomposta in migliaia di particelle che si spostano quando avvicini il mouse o tocchi lo schermo. Quando ti allontani, tornano lentamente al loro posto.',
    media: projectPixelliniSbarazzini,
    category: 'Arte interattiva',
    date: '2024',
    technologies: ['TypeScript', 'Canvas API', 'Particle Systems', 'Physics Simulation', 'Vite'],
    features: [
      'Densità regolabile, con una distanza da 2 a 15 pixel.',
      'Simulazione con velocità, attrito e ritorno elastico.',
      'Controlli in tempo reale per raggio, intensità e dimensione delle particelle.',
      'Comandi per disperdere le particelle e ricomporre l’immagine.',
      'Animazione con requestAnimationFrame e classi Particle ed Effect.',
      'Supporto touch, pannello richiudibile e rilevamento dei temi chiaro e scuro.'
    ],
    links: {
      live: 'https://pixels.mirkobosetti.com',
      github: 'https://github.com/mirkobosetti/pixellini-sbarazzini'
    }
  },
  'portfolio-website': {
    name: 'Portfolio',
    tagline: 'Il sito che stai guardando',
    description:
      'Un portfolio realizzato con Nuxt e Vue. La funivia è disegnata in SVG e si muove in base alla posizione della pagina.',
    media: '/og.png',
    category: 'Sviluppo web',
    date: '2026',
    technologies: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Tailwind v4', 'Neon Postgres', 'Nitro'],
    features: [
      'Bacheca con editor di disegno in Canvas',
      'Console interattiva per navigare tra gli esperimenti',
      'Animazioni adattate alle preferenze di movimento del dispositivo',
      'Rendering lato server, dati strutturati e anteprime social'
    ],
    links: {
      github: 'https://github.com/mirkobosetti/portfolio'
    }
  },
  drinkando: {
    name: 'Drinkando',
    tagline: 'Un gioco per le serate tra amici',
    description:
      'Un gioco pensato per passarsi il telefono intorno al tavolo. Si scelgono i giocatori, le regole e la modalità della serata.',
    media: projectDrinkando,
    category: 'Intrattenimento',
    date: '2024',
    technologies: ['Vue.js', 'Pinia', 'Tailwind CSS'],
    features: [
      'Modalità e sfide diverse, con regole personalizzabili.',
      'Gestione dei giocatori con Pinia.',
      'Interfaccia per smartphone, animazioni ed effetti sonori.'
    ],
    links: {
      github: 'https://github.com/mirkobosetti/drinkando',
      live: 'https://drinkando.mirkobosetti.com'
    }
  },
  kingmaker: {
    name: 'Kingmaker',
    tagline: 'Un assistente per Pathfinder: Kingmaker',
    description:
      'Un’applicazione web che riunisce schede dei personaggi, dati del regno e riferimenti per i combattimenti durante una partita.',
    media: projectKingmaker,
    category: 'Strumenti di gioco',
    date: '2024',
    technologies: ['Vue.js', 'Pinia', 'MongoDB', 'Node.js'],
    features: [
      'Schede dei personaggi e statistiche del regno.',
      'Calcolatori di combattimento e ordine di iniziativa.',
      'Consultazione rapida di incantesimi e capacità.',
      'Salvataggio delle campagne online con MongoDB.'
    ],
    links: {
      live: 'https://kingmaker.mirkobosetti.com',
      github: 'https://github.com/mirkobosetti/kingmaker'
    }
  },
  carai: {
    name: 'CarAI',
    tagline: 'Reti neurali al volante',
    description:
      'Cento auto simulate affrontano il traffico. A ogni generazione un algoritmo genetico varia le reti neurali che guidano le auto e conserva quella più efficace.',
    media: projectCarAI,
    poster: posterCarAI,
    category: 'Simulazione',
    date: '2022',
    technologies: ['Typescript', 'Vite'],
    features: [
      'Sette raggi per rilevare gli ostacoli entro 150 pixel.',
      'Visualizzazione in tempo reale delle reti neurali.',
      'Simulazione del traffico, collisioni e penalità.',
      'Salvataggio del modello migliore nel browser.',
      'Pausa, ripresa, riavvio e velocità da 0,1× a 5×.'
    ],
    links: {
      live: 'https://mirkobosetti.github.io/CarAI/',
      github: 'https://github.com/mirkobosetti/carai'
    }
  },
  streetsai: {
    name: 'StreetsAI',
    tagline: 'Guida autonoma su mappe reali',
    description:
      'Un simulatore di guida in cui puoi costruire strade o importare una zona reale da OpenStreetMap. Le auto guidate da reti neurali imparano a muoversi tra traffico e ostacoli.',
    media: projectStreetsAI,
    poster: posterStreetsAI,
    category: 'Simulazione',
    date: '2024',
    technologies: ['TypeScript', 'Canvas API', 'Neural Networks', 'OpenStreetMap API'],
    features: [
      'Generazione di città, strade ed edifici.',
      'Editor della mappa, salvataggio e caricamento degli ambienti.',
      'Reti neurali addestrate con algoritmi evolutivi.',
      'Traffico simulato, segnaletica, collisioni e sensori.',
      'Più viste della scena, minimappa e dati in tempo reale.'
    ],
    links: {
      live: 'https://streetsai.mirkobosetti.com',
      github: 'https://github.com/mirkobosetti/StreetsAI'
    }
  }
}
