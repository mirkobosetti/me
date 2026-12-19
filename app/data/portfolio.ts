import logoDaze from '@/assets/images/logo_daze.svg'
import logoCving from '@/assets/images/logo_cving.png'
import logoOripan from '@/assets/images/logo_oripan.png'
import avatar from '@/assets/images/avatar.png'
import projectDrinkando from '@/assets/images/project_drinkando.png'
import projectKingmaker from '@/assets/images/project_kingmaker.webp'
import projectCarAI from '@/assets/images/project_carai.webp'
import projectStreetsAI from '@/assets/images/project_streetsai.webp'
import projectPixelliniSbarazzini from '@/assets/images/project_pixellini_sbarazzini.webp'
import type { workExperience } from '../types'

export const personalInfo = {
  name: 'Mirko Bosetti',
  title: 'Full Stack Web Developer',
  location: 'Trento, Italy',
  yearsExperience: '7+',
  availability: 'Available for Opportunities',
  avatar: avatar,
  hero: {
    greeting: "Hi, I'm",
    name: 'MIRKO',
    subtitle: "I'm a Full Stack Web Developer",
    icon: 'lucide:laptop'
  },
  about: {
    summary: [
      'Full Stack Web Developer with <strong>7+ years of experience</strong> building modern, scalable web applications. Expert in the <strong>Vue.js ecosystem</strong> (Vue 2/3, Nuxt.js), now also working with <strong>React</strong> and <strong>.NET</strong> APIs, with a strong focus on performance optimization, user experience, and clean code architecture.',
      'Currently at <strong>Daze</strong>, an Italian e-mobility company, building web platforms for EV charging with React, MUI and .NET. Previously at <strong>Cving</strong> I built a back-office dashboard, the candidate platform, and a real-time video interview system using <strong>WebRTC</strong> and <strong>Socket.io</strong>.',
      'On the side I am co-founder of <strong>Rhaeticon</strong>, where I design and ship production web projects end to end.'
    ],
    strengths: [
      {
        boldText: 'Problem Solver',
        text: 'I approach challenges methodically and find elegant solutions'
      },
      {
        boldText: 'Team Player',
        text: 'Experience collaborating in agile environments'
      },
      {
        boldText: 'Scalability Focused',
        text: 'Strong believer in project organization and scalable architecture'
      },
      {
        boldText: 'Fast Learner',
        text: 'Quick to adapt to new technologies and frameworks'
      }
    ],
    hobbies: [
      {
        icon: 'mdi:weight-lifter',
        text: 'Gym enthusiast - training 3-4 times a week with a focus on clean eating',
        iconColor: 'text-yellow-500'
      },
      {
        icon: 'mdi:code-braces-box',
        text: 'Exploring new web technologies and open source frameworks',
        iconColor: 'text-blue-500'
      },
      {
        icon: 'mdi:food-turkey',
        text: 'Cooking and experimenting with new recipes',
        iconColor: 'text-green-500'
      },
      {
        icon: 'mdi:gamepad-variant',
        text: 'Gaming and hardware tinkering',
        iconColor: 'text-purple-500'
      }
    ],
    opportunities: {
      title: 'Open to Opportunities',
      description:
        "I'm currently open to <strong>full stack and frontend roles</strong>, <strong>remote positions</strong>, and <strong>exciting projects</strong> where I can contribute my Vue.js and React expertise and grow as a developer. Particularly interested in <strong>product-focused companies</strong> and <strong>innovative startups</strong>."
    }
  }
}

export const workExperiences: workExperience[] = [
  {
    step: 1,
    company: {
      name: 'Daze',
      location: 'Bergamo, Italia',
      description:
        'Daze progetta sistemi di ricarica per veicoli elettrici e sviluppa il software per gestirli.',
      linkedin: 'https://www.linkedin.com/company/dazetechnology/'
    },
    location: 'Bergamo, Italia',
    remote: true,
    logo: logoDaze,
    period: '01/2026 – oggi',
    title: 'Full Stack Web Developer',
    description:
      'Building web platforms for the e-mobility world, working across the stack with React on the frontend and .NET APIs on the backend.',
    contributions: [
      {
        description: 'Sviluppo le interfacce delle piattaforme di ricarica con React e Material UI.'
      },
      { description: 'Progetto e mantengo le API REST in .NET.' },
      {
        description:
          'Collaboro con il team in Scrum, dalle attività su Jira alle revisioni del codice.'
      },
      { description: 'Uso Claude Code come supporto allo sviluppo.' }
    ],
    technologies: [
      'React',
      'TypeScript',
      'MUI (Material UI)',
      '.NET',
      'C#',
      'REST APIs',
      'Git',
      'Jira',
      'Scrum',
      'Claude Code'
    ]
  },
  {
    step: 2,
    company: {
      name: 'CVing',
      location: 'Milano, Italia',
      description: 'CVing mette in contatto aziende e candidati, dalla candidatura al colloquio.',
      linkedin: 'https://www.linkedin.com/company/cving/'
    },
    location: 'Milano, Italia',
    remote: true,
    logo: logoCving,
    period: '02/2022 - 01/2026',
    title: 'Front-end Developer',
    description: 'Working on building and maintaining web applications using Vue.js and Nuxt.js.',
    contributions: [
      {
        description:
          'Ho creato la dashboard in Vue 3 e Tailwind per gestire recruiter, candidati, aziende e campagne.'
      },
      { description: 'Ho curato prestazioni e SEO del sito dei candidati in Nuxt 2.' },
      {
        description:
          'Ho sviluppato nuove funzionalità e corretto problemi nella piattaforma in Vue 2 per i recruiter.'
      },
      {
        description:
          'Ho realizzato il sistema di videocolloqui con Vue 3, WebRTC, Socket.IO ed Express, lavorando sia sul client sia sul server.'
      }
    ],
    technologies: [
      'Vue.js 2/3',
      'Nuxt.js 2/3',
      'TypeScript',
      'Tailwind CSS',
      'WebRTC',
      'Socket.io',
      'Express.js',
      'Vite',
      'Pinia',
      'Vuex',
      'Vue Router',
      'Git',
      'REST APIs',
      'HTML5',
      'CSS3'
    ],
    milestones: [
      {
        title: 'Back-Office Dashboard Launch',
        description:
          'Successfully launched comprehensive dashboard improving internal workflow efficiency'
      },
      {
        title: 'Video Interview Platform',
        description:
          'Built complete video interview platform enabling seamless calls between candidates and recruiters'
      },
      {
        title: 'Performance Optimization',
        description: 'Improved SEO and performance on the main candidate-facing website'
      }
    ]
  },
  {
    step: 3,
    company: {
      name: 'Oripan',
      location: 'Tione di Trento, Italia',
      description:
        'Oripan sviluppa software per i processi produttivi e la logistica delle aziende.',
      linkedin: 'https://www.linkedin.com/company/oripan/'
    },
    location: 'Tione di Trento, Italia',
    remote: false,
    logo: logoOripan,
    period: '08/2019 - 02/2022',
    title: 'Software Developer',
    description: 'Developed and maintained web applications JQuery, Vue.js and ASP.NET Core.',
    contributions: [
      {
        description:
          'Ho riscritto per il web applicazioni Visual Basic usando ASP.NET Core e DevExtreme.'
      },
      { description: 'Ho sviluppato la nuova versione del gestionale di linea con Vue 2.' },
      { description: 'Ho ottimizzato le prestazioni delle applicazioni.' },
      {
        description:
          'Ho riprogettato la gestione del magazzino per i lettori di codici a barre Falcon e Zebra, adattando l’interfaccia ai palmari.'
      }
    ],
    technologies: [
      'Vue.js',
      'jQuery',
      'ASP.NET Core',
      'C#',
      'DevExtreme',
      'SQL Server',
      'Visual Studio',
      'Git',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap'
    ],
    milestones: [
      {
        title: 'Legacy Migration',
        description: 'Converted old Visual Basic applications to modern web applications'
      },
      {
        title: 'Product Line Software',
        description: 'Developed new version using Vue2 improving user experience'
      },
      {
        title: 'Warehouse System Redesign',
        description: 'Complete redesign for mobile scanning devices with optimized performance'
      }
    ]
  }
]

export const education = {
  degree: {
    title: 'Technical Diploma in Computer Science and Telecommunications',
    institution: 'ITT M.Buonarroti, Trento, Italy',
    period: '2019',
    description:
      'Acquired a solid foundation in computer science principles, programming languages, and telecommunications technologies. Fundamentals of Object-Oriented Programming (OOP) and Database Design'
  },
  certifications: [
    'The Vue.js Master Class 2024 Edition',
    'COMAU Certification: "Use and Programming"'
  ]
}

export const projects = [
  {
    slug: 'pixellini-sbarazzini',
    title: 'Pixellini Sbarazzini',
    description: 'Immagini di particelle',
    image: projectPixelliniSbarazzini,
    technologies: ['TypeScript', 'Canvas API', 'Particle Systems', 'Physics Simulation']
  },
  {
    slug: 'streetsai',
    title: 'StreetsAI',
    description: 'Guida autonoma su mappe reali',
    image: projectStreetsAI,
    technologies: ['TypeScript', 'Canvas API', 'Neural Networks', 'OpenStreetMap API']
  },
  {
    slug: 'kingmaker',
    title: 'Kingmaker',
    description: 'Assistente di gioco',
    image: projectKingmaker,
    technologies: ['Vue.js', 'Pinia', 'MongoDB', 'Desktop Only']
  },
  {
    slug: 'carai',
    title: 'CarAI',
    description: 'Reti neurali al volante',
    image: projectCarAI,
    technologies: ['Typescript', 'Vite']
  },
  {
    slug: 'portfolio-website',
    title: 'Portfolio',
    description: 'Portfolio interattivo in Nuxt.',
    image: '/og.png',
    technologies: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Tailwind v4', 'Neon Postgres']
  },
  {
    slug: 'gestoide',
    title: 'Gestoide',
    description: 'Gestione di contenuti multimediali',
    image: '/gestoide.svg',
    technologies: ['Angular', 'Express.js', 'MongoDB', 'Bootstrap']
  },
  {
    slug: 'drinkando',
    title: 'Drinkando',
    description: 'Gioco da tavolo tra amici',
    image: projectDrinkando,
    technologies: ['Vue.js', 'Pinia', 'Mobile Only']
  }
]

export const skills = {
  frontend: [
    'Vue.js',
    'Nuxt.js',
    'React',
    'TypeScript',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'MUI (Material UI)',
    'Pinia',
    'Vuex',
    'Shadcn UI',
    'Sass/SCSS',
    'PDFTron'
  ],
  tools: [
    'Git',
    'GitHub',
    'Bitbucket',
    'Jira',
    'Claude Code',
    'Vite',
    'WebRTC',
    'Socket.io',
    'REST APIs',
    'ESLint',
    'npm/yarn',
    'Postman'
  ],
  backend: ['MongoDB', 'PostgreSQL', 'Node.js', 'Express.js', '.NET', 'ASP.NET Core', 'C#'],
  soft: ['Agile/Scrum Methodology', 'Team Collaboration', 'Problem Solving', 'Code Review']
}

export const socialLinks = {
  github: 'https://github.com/mirkobosetti',
  linkedin: 'https://www.linkedin.com/in/mirkobosetti',
  email: 'mirkobosetti1998@gmail.com'
}
