// ═══════════════════════════════════════════════════════
// PORTFOLIO CONTENT — Toutes les données centralisées 
// ═══════════════════════════════════════════════════════

export interface Project {
  id: string
  number: string
  title: string
  category: string
  tags: string[]
  shortDescription: string
  fullDescription: string
  techStack: string[]
  year: string
  links: {
    live?: string
    github?: string
    case?: string
  }
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string[]
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  period: string
  description: string
}

export interface SkillCategory {
  id: string
  name: string
  skills: string[]
}

export interface SocialLink {
  name: string
  url: string
  href: string
  icon: string
}

// ═══════════════════════════════════════════════════════
// PERSONAL INFO
// ═══════════════════════════════════════════════════════

export const personalInfo = {
  firstName: 'HONORE', 
  lastName: 'Teremana', 
  tagline: '',
  email: 'teremanahonore.29@gmail.com', 
  location: 'Brest, France', 
  timezone: 'CET',
  availability: 'Ouvert aux opportunités',
}

// ═══════════════════════════════════════════════════════
// ABOUT SECTION
// ═══════════════════════════════════════════════════════

export const aboutContent = {
  bio: `Je développe des systèmes intelligents à la croisée de la donnée, de l’intelligence artificielle et des technologies web modernes. Mon parcours mi‑chemin entre le BUT MMI spécialisation développement web et le baccalauréat en informatique me permet de penser à la fois le back‑end, le front‑end et la logique des données. Je combine rigueur d’ingénieur, curiosité pour l’IA et sens de l’UX pour construire des solutions techniques solides, efficaces et pensées pour l’utilisateur.`, // TODO: Replace with your bio
  bioSecondary: `Des flux de données aux applications web intelligentes, je transforme des problématiques complexes en expériences claires et utilisables. Mon parcours en développement web et informatique me permet de jongler entre back‑end, front‑end, données et IA. Aujourd’hui, je me concentre sur le développement full‑stack et l’exploration de systèmes d’IA assistée.`, // TODO: Replace
  stats: [
    { value: '3+', label: "années d'expérience" }, 
    { value: '15+', label: 'projets livrés' }, 
    { value: '10', label: 'langages maîtrisés' }, 
  ],
}

// ═══════════════════════════════════════════════════════
// TECHNICAL SKILLS
// ═══════════════════════════════════════════════════════

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Langages',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML/CSS', 'PHP', 'Java', 'Kotlin', 'C#', 'SASS'],
  },
  {
    id: 'frameworks',
    name: 'Frameworks',
    skills: ['React', 'Next.js', 'Vite', 'VueJS', 'FastAPI', 'Node.js', 'Flask', 'Pewee', 'Boostrap', 'Shadcn', 'DaisyUI', 'Symphony'],
  },
  {
    id: 'ai-ml',
    name: 'IA / ML',
    skills: ['PyTorch', 'Claude API', 'Embeddings', 'TAL', 'Gradient Boosting', 'Forest', 'Statsmodel', 'Panda', 'Sk-learn', 'Seaborn', 'Matplolib'],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    skills: ['Docker', 'AWS', 'Vercel', 'CI/CD', 'Kubernetes', 'Terraform', 'Azure', 'GitLab'],
  },
  {
    id: 'tools',
    name: 'Outils & Méthodes',
    skills: ['Git', 'Figma', 'Agile', 'API REST'],
  },
]

// ═══════════════════════════════════════════════════════
// EXPERIENCE
// ═══════════════════════════════════════════════════════

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'Stagiaire en Intelligence Artificielle / Machine Learning', 
    role: 'Data Scientist',
    period: 'janvier - Avril 2026',
    location: 'LaReMGO, Chicoutimi ',
    description: [
      "Lectures et implémentations Python d'algorithmes de machine learning", 
      'Nettoyage, visualisation et préparation de données pour modélisation statistique',
      'Implémentation de modèles supervisés : régressions (simple/multiple), ACP, régression logistique, arbres de décision, random forest, gradient boosting.',
      'Utilisation de multiples librairies : Matplolib, Seaborn, statsmodel, sk-learn, panda',
    ],
  },
  {
    id: 'exp-2',
    company: 'Intégrateur web', 
    role: 'Développeur Web',
    period: 'février - avril 2025',
    location: 'SHOP APPLICATION, Brest',
    description: [
      'Collaboration avec les équipes de design, mise en œuvre des solutions SEO pour améliorer la visibilité en ligne.', 
      'Intégration de maquettes web responsive pour divers projets clients.',
      'Utilisation du SASS, SCSS et de GitLab pour le versionning',
    ],
  },
]

// ═══════════════════════════════════════════════════════
// PROJECTS
// ═══════════════════════════════════════════════════════

export const projects: Project[] = [
  {
    id: 'project-1',
    number: '001',
    title: 'ANYTIME',
    category: 'Web Game',
    tags: ['Web Game', 'Historique', 'Culture'],
    shortDescription: 'Anytime est un jeu permettant de tester sa culture générale en alignant des évènements dans le bon ordre chronologique.', 
    fullDescription: `Une application web de "gamification" haute performance développée avec Next.js, conçue pour tester la culture générale via un moteur d'ordonnancement dynamique. Le système exploite le Server-Side Rendering (SSR) pour une indexation optimale des thématiques et une gestion d'états fluide, permettant de transformer des données historiques brutes en défis interactifs complexes.

L'architecture repose sur des API Routes optimisées pour le traitement du scoring en temps réel, où chaque réponse est évaluée par un algorithme pondérant la précision chronologique et la vélocité de saisie. L'interface utilisateur, bâtie sur des composants réutilisables, intègre une logique de manipulation d'états rigoureuse pour assurer un retour visuel instantané lors du classement des événements, minimisant ainsi la latence perçue durant les sessions de jeu.

Le déploiement utilise les fonctionnalités de Vercel pour une mise à l'échelle automatique, avec une couche de persistance de données (via Prisma ou Supabase) gérant les classements mondiaux et les profils utilisateurs. La structure du projet a été pensée pour supporter une montée en charge fluide tout en garantissant un First Contentful Paint (FCP) minimal, essentiel pour l'engagement des joueurs.`, 
    techStack: ['NextJS', 'Shadcn', 'Prisma'],
    year: '2025',
    links: {
      github: 'https://github.com/waraiauyo/anytime-cli', 
    },
  },
  {
    id: 'project-2',
    number: '002',
    title: 'BABYPING',
    category: 'Mobile Android',
    tags: ['Android', 'Application', 'Guide'],
    shortDescription: 'Application mobile qui accompagne les nouveaux parents dans la gestion de leur bébé.', 
    fullDescription: `Une solution d'assistance parentale intelligente architecturée avec Jetpack Compose et Room Database pour la gestion proactive des routines pédiatriques. Le système synchronise les flux de données via une architecture MVVM, traite les opérations CRUD en temps réel avec Coroutines & Flow, et expose une interface réactive permettant le suivi rigoureux des soins du nourrisson. La plateforme intègre une persistance locale robuste avec gestion automatique des conflits, un moteur de suggestions contextuelles pour la réduction de la charge mentale, et une segmentation visuelle par catégories facilitant la prise de décision immédiate.

Les fonctionnalités clés incluent une interface utilisateur réactive basée sur Kotlin Multiplatform concepts, une gestion de base de données hors-ligne avec Room (SQLite), et une architecture MVVM (Model-View-ViewModel) garantissant une séparation nette entre la logique métier et l'UI. La plateforme intègre des composants de design personnalisés comme des gradients dynamiques, des menus contextuels pour la suppression de données, et un système de suggestions intelligentes basé sur l'état des routines.

La stack technique repose sur Jetpack Compose pour le rendu déclaratif, Coroutines & Flow pour le traitement asynchrone des données, et Android Jetpack Lifecycle pour une stabilité optimale, réduisant les erreurs de synchronisation de 100% lors des interactions CRUD.`,
    techStack: ['Jetpack Compose', 'Kotlin', 'Flow', 'ROOM'],
    year: '2026',
    links: {
      github: 'https://github.com/OussamaMaaroufi11/BabyPing',
    },
  },
  {
    id: 'project-3',
    number: '003',
    title: 'WORLDPRIVACY',
    category: 'Web Full Stack',
    tags: ['Web App', 'Design System', 'World-map'],
    shortDescription: 'Site web permettant de montrer le niveau de protection de données personnelles dans le monde.', // TODO: Replace
    fullDescription: `WorldPrivacy est une plateforme d intelligence juridique conçue pour démocratiser l accès aux réglementations mondiales sur la protection de la vie privée. À une époque où la souveraineté numérique est devenue un enjeu géopolitique majeur, le site offre une vue d ensemble clarifiée des différents cadres législatifs, comme le RGPD ou le CCPA. L objectif est de transformer des textes de loi denses et complexes en une ressource visuelle accessible, permettant aux utilisateurs de comprendre instantanément le niveau de risque ou de protection associé à chaque territoire.

L'architecture de la plateforme repose sur une cartographie interactive dynamique qui sert d interface de navigation principale. Les utilisateurs peuvent explorer le globe en temps réel, où chaque pays est coloré selon un indice de protection rigoureux, facilitant une analyse comparative immédiate entre les régions. En cliquant sur une zone, des panneaux latéraux contextuels affichent les fiches détaillées incluant les lois en vigueur, les autorités de régulation compétentes et les liens directs vers les sites officiels des instances de contrôle locales.

Développé avec React.js, le projet exploite une stack moderne optimisée pour la fluidité et la rapidité d affichage des données géospatiales. La manipulation des fichiers GeoJSON est gérée par des librairies de visualisation performantes, garantissant un rendu fluide des frontières et des interactions, même sur mobile. L application est déployée sur l infrastructure Vercel, utilisant des protocoles de sécurité SSL automatiques et un réseau de distribution mondial pour assurer une haute disponibilité et une protection constante des données de navigation.`,
    techStack: ['Next.js', 'Shadcn', 'Vercel'],
    year: '2025',
    links: {
      live: 'https://worldprivacy-front.vercel.app/',
      github: 'https://github.com/worldprivacy/worldprivacy-front/tree/main/worldfront',
    },
  },
  {
    id: 'project-4',
    number: '004',
    title: 'PALETRONICS',
    category: 'Mobile Application',
    tags: ['Application', 'Game', 'Palet'],
    shortDescription: 'Jeu mobile sur palet le but étant de marquer contre son adversaire.', // TODO: Replace
    fullDescription: `A next-generation collaborative workspace that combines the flexibility of Notion with AI-powered productivity features. Built from the ground up with a custom design system, real-time multiplayer editing, and an integrated AI assistant.

The application features conflict-free replicated data types (CRDTs) for seamless collaboration, an extensible block-based editor, and smart features like auto-tagging, semantic search, and AI-generated summaries.

Special attention was given to performance optimization, achieving 60fps interactions even with complex documents, and accessibility compliance following WCAG 2.1 AA standards.`,
    techStack: ['Java', 'ROOM'],
    year: '2025',
    links: {
      live: 'https://worldprivacy-front.vercel.app/',
      github: 'https://github.com/worldprivacy/worldprivacy-front/tree/main/worldfront',
    },
  },
  {
    id: 'project-5',
    number: '005',
    title: 'MSTRfinder',
    category: 'Web Full Stack',
    tags: ['Web App', 'Administration', 'API'],
    shortDescription: 'Platforme de candidature pour les masters partout en France.', // TODO: Replace
    fullDescription: `Un moteur de recherche et de comparaison de Masters conçu pour simplifier le parcours de candidature nationale. La plateforme centralise les données de l'offre de formation française en exploitant une architecture orientée services, permettant aux étudiants de naviguer à travers des milliers de cursus via une interface de data-visualisation intuitive et performante.

Le système intègre un pipeline de consommation d'API REST pour synchroniser les statistiques clés en temps réel (taux d'accès, capacités d'accueil, débouchés professionnels). Grâce à une logique de filtrage avancée développée sous Next.js, l'application permet une analyse multi-critères croisée, transformant des jeux de données hétérogènes en indicateurs de performance lisibles, facilitant ainsi l'évaluation stratégique des chances d'admission pour chaque candidat.

Côté infrastructure, le projet utilise des stratégies de mise en cache intelligente pour optimiser les appels API et garantir une fluidité de navigation maximale. L'interface, pensée "mobile-first", repose sur un système de gestion d'états robuste pour la sauvegarde des favoris et la simulation de dossiers de candidature, offrant une expérience personnalisée et persistante malgré la volatilité des sources de données externes.`,
    techStack: ['Next.js', 'Shadcn', 'Vercel'],
    year: '2025',
    links: {
      live: 'https://worldprivacy-front.vercel.app/',
      github: 'https://github.com/worldprivacy/worldprivacy-front/tree/main/worldfront',
    },
  }
]

// ═══════════════════════════════════════════════════════
// EDUCATION
// ═══════════════════════════════════════════════════════

export const education: Education[] = [
  {
    id: 'edu-1',
    school: 'UQAC', 
    degree: 'Baccalauréat Informatique',
    field: 'Informatique',
    period: '2025 — 2026',
    description: 'Formation en informatique mobile, technologies web avancées, Unity et stage en IA.', 
  },
  {
    id: 'edu-2',
    school: 'IUT de Laval', 
    degree: "BUT MMI (Métiers du Multimédia et de l'Internet",
    field: 'Parcours Développement Web et dispositifs Interactifs',
    period: '2023 — 2026',
    description: "Formation complète en développement web, Back-end, front-end et bases de données",
  },
]

// ═══════════════════════════════════════════════════════
// SOCIAL LINKS
// ═══════════════════════════════════════════════════════

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/Wheelee', 
    icon: 'github',
    href: '',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/teremana-honore-1747032b8/', 
    icon: 'linkedin',
    href: '',
  },
  {
    name: 'Retour',
    icon: 'back',
    href: '#',
    url: '#', 
  },
]

// ═══════════════════════════════════════════════════════
// MARQUEE CONTENT
// ═══════════════════════════════════════════════════════

export const marqueeContent = [
  'FULL STACK',
  'GRADIENT BOOSTING',
  'KOTLIN',
  'MACHINE LEARNING',
  'WEB ARCHITECTURE',
  'LLM',
  'RAG',
  'PYTHON',
  'TYPESCRIPT',
  'REACT',
]

// ═══════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════

export const navigation = {
  topLeft: {
    label: 'HONORE Teremana',
    subtitle: '© 2026',
  },
  topRight: {
    location: 'BREST, FR',
    status: 'DISPONIBLE',
  },
  bottomLeft: [
    { label: 'PROJETS', href: '#projects' },
    { label: 'CONTACT', href: '#contact' },
  ],
  bottomRight: {
    label: "MAIL",
    href: '#contact',
  },
}
