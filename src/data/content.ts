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
    skills: ['PyTorch', 'RAG', 'LLM', 'Claude API', 'Embeddings', 'TAL', 'Gradient Boosting', 'Forest', 'Statsmodel', 'Panda', 'Sk-learn', 'Seaborn', 'Matplolib'],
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
    title: 'NEURAL PIPELINE',
    category: 'AI / ML',
    tags: ['LLM', 'RAG', 'Production'],
    shortDescription: 'Enterprise RAG system with multi-modal retrieval and intelligent caching for sub-100ms responses.', 
    fullDescription: `A production-grade Retrieval-Augmented Generation system designed for enterprise document intelligence. Features multi-modal retrieval combining dense and sparse embeddings, intelligent query routing, and a sophisticated caching layer that achieves sub-100ms P95 latency.

The system processes documents across multiple formats (PDF, DOCX, HTML) using custom extraction pipelines, generates hierarchical embeddings for improved retrieval precision, and employs a novel re-ranking strategy that combines semantic similarity with business relevance scoring.

Built with LangChain for orchestration, FastAPI for the serving layer, and deployed on AWS with auto-scaling capabilities handling 10k+ concurrent users.`, 
    techStack: ['Python', 'LangChain', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'AWS'],
    year: '2024',
    links: {
      github: '#', 
      live: '#',
    },
  },
  {
    id: 'project-2',
    number: '002',
    title: 'DATASTREAM',
    category: 'Data Engineering',
    tags: ['Pipeline', 'Real-time', 'Scale'],
    shortDescription: 'Real-time data platform processing 5M+ events daily with end-to-end observability.', 
    fullDescription: `A comprehensive data platform architected for high-throughput event processing with real-time analytics capabilities. The system ingests data from 20+ sources, applies complex transformations, and serves insights through a unified API layer.

Core features include exactly-once processing guarantees, automatic schema evolution, data quality monitoring with anomaly detection, and a self-service analytics interface. The pipeline achieves 99.9% uptime with built-in failover mechanisms.

The observability stack provides end-to-end lineage tracking, performance metrics, and intelligent alerting that has reduced incident response time by 70%.`,
    techStack: ['Apache Spark', 'Airflow', 'dbt', 'PostgreSQL', 'Kafka', 'Grafana'],
    year: '2024',
    links: {
      github: '#',
      case: '#',
    },
  },
  {
    id: 'project-3',
    number: '003',
    title: 'INTERFACE_01',
    category: 'Full Stack',
    tags: ['Web App', 'Design System', 'Real-time'],
    shortDescription: 'Collaborative workspace with real-time sync, AI assistance, and a custom design system.', // TODO: Replace
    fullDescription: `A next-generation collaborative workspace that combines the flexibility of Notion with AI-powered productivity features. Built from the ground up with a custom design system, real-time multiplayer editing, and an integrated AI assistant.

The application features conflict-free replicated data types (CRDTs) for seamless collaboration, an extensible block-based editor, and smart features like auto-tagging, semantic search, and AI-generated summaries.

Special attention was given to performance optimization, achieving 60fps interactions even with complex documents, and accessibility compliance following WCAG 2.1 AA standards.`,
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'TipTap', 'Tailwind', 'Vercel'],
    year: '2023',
    links: {
      live: 'https://worldprivacy-front.vercel.app/',
      github: 'https://github.com/worldprivacy/worldprivacy-front/tree/main/worldfront',
    },
  },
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
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/teremana-honore-1747032b8/', 
    icon: 'linkedin',
  },
  {
    name: 'Twitter',
    url: '#', 
    icon: 'twitter',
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
