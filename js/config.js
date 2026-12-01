/**
 * ============================================================
 * RIDOUANE — CONFIGURATION CENTRALE DU SITE
 * ============================================================
 * ⚠️ TOUS les contenus "réels" se modifient ICI.
 * Les valeurs entre [CROCHETS] sont des placeholders à remplacer.
 * Ne jamais inventer de fausses infos sans le marquer [PLACEHOLDER].
 * ============================================================
 */

export const CONFIG = {
    /* ---------- IDENTITÉ ---------- */
  identity: {
    firstName: "Ridouane",
    lastName: "Salifou",
    displayName: "RIDOUANE",
    signature: "Technology. Vision. Execution.",
    tagline: {
      fr: "Je ne me contente pas d'imaginer le futur. Je construis les solutions qui le rendent possible.",
      en: "I don't just imagine the future. I build the solutions that make it possible."
    },
    role: {
      fr: "Étudiant en génie logiciel · Développeur · Entrepreneur",
      en: "Software Engineering Student · Developer · Entrepreneur"
    },
    location: "Niger",
    portrait: "/assets/images/portrait.jpg"
  },

  /* ---------- CONTACT & RÉSEAUX ---------- */
  contact: {
    email: "ridouanesalifou106@gmail.com",
    cv: "/assets/cv/RIDOUANE-CV.pdf",
    socials: {
      github: "https://github.com/ridouane-ridix",
      linkedin: "https://www.linkedin.com/in/ridouane-salifou/"
    }
  },
  /* ---------- SEO ---------- */
  seo: {
    siteUrl: "https://ridouane-portfolio.vercel.app",
    defaultTitle: {
      fr: "RIDOUANE — Software Engineering · Technology · Entrepreneurship",
      en: "RIDOUANE — Software Engineering · Technology · Entrepreneurship"
    },
    defaultDescription: {
      fr: "Portfolio personnel de RIDOUANE, étudiant en génie logiciel, développeur et entrepreneur technologique.",
      en: "Personal portfolio of RIDOUANE, software engineering student, developer and technology entrepreneur."
    },
    ogImage: "/assets/images/og-image.jpg"
  },

  /* ---------- LANGUE ---------- */
  i18n: {
    defaultLocale: "fr",
    supportedLocales: ["fr", "en"],
    storageKey: "ridouane-locale"
  },

  /* ---------- EXPERTISE ---------- */
  skills: {
    frontend: [
      { name: "HTML5", level: "advanced" },
      { name: "CSS3", level: "advanced" },
      { name: "JavaScript", level: "intermediate" },
      { name: "Responsive Design", level: "intermediate" },
      { name: "Tailwind CSS", level: "intermediate" }
    ],
    software: [
      { name: "Algorithmique", level: "intermediate" },
      { name: "Modélisation UML", level: "intermediate" },
      { name: "Conception logicielle", level: "intermediate" },
      { name: "Architecture applicative", level: "learning" },
      { name: "MySQL", level: "intermediate" },
      { name: "PostgreSQL", level: "learning" }
    ],
    tools: [
      { name: "Git", level: "intermediate" },
      { name: "GitHub", level: "intermediate" },
      { name: "VS Code", level: "advanced" },
      { name: "Figma", level: "learning" },
      { name: "Canva", level: "advanced" },
      { name: "WordPress", level: "intermediate" }
    ]
  },

  currentlyLearning: [
    "React",
    "Node.js",
    "Python",
    "Next.js",
    "TypeScript"
  ],

  /* ---------- PROJETS ---------- */
  projects: [
    {
      id: "ridix-marketplace",
      title: "RIDIX Marketplace",
      category: "E-commerce / Entrepreneurship",
      description: {
        fr: "[Description du projet — à compléter]",
        en: "[Project description — to complete]"
      },
      status: "in-progress",
      tech: ["[Tech 1]", "[Tech 2]"],
      links: { github: null, demo: null },
      image: "/assets/images/projects/ridix-marketplace.jpg"
    },
    {
      id: "ridix-elixir",
      title: "RIDIX Élixir",
      category: "Business / Digital Management",
      description: {
        fr: "[Description du projet — à compléter]",
        en: "[Project description — to complete]"
      },
      status: "in-progress",
      tech: ["[Tech 1]"],
      links: { github: null, demo: null },
      image: "/assets/images/projects/ridix-elixir.jpg"
    },
    {
      id: "roubina-ai",
      title: "ROUBINA AI",
      category: "Artificial Intelligence / Software",
      description: {
        fr: "[Description du projet — à compléter]",
        en: "[Project description — to complete]"
      },
      status: "idea",
      tech: ["[Tech 1]"],
      links: { github: null, demo: null },
      image: "/assets/images/projects/roubina-ai.jpg"
    },
    {
      id: "portfolio",
      title: "Portfolio & Experiments",
      category: "Web Development / Learning",
      description: {
        fr: "Expérimentations personnelles, développement web et apprentissage technique.",
        en: "Personal experiments, web development and technical learning."
      },
      status: "in-progress",
      tech: ["HTML", "CSS", "JavaScript"],
      links: { github: null, demo: null },
      image: "/assets/images/projects/portfolio.jpg"
    }
  ],

  /* ---------- JOURNEY ---------- */
  journey: [
    {
      year: "2022",
      title: "BEPC — CSP Assifa",
      description: {
        fr: "Obtention du Brevet d'Études du Premier Cycle au Collège Scolaire Privé Assifa.",
        en: "Obtained the BEPC (lower secondary certificate) at CSP Assifa."
      }
    },
    {
      year: "2024-2025",
      title: "Bac Professionnel Informatique & Gestion — CET Asni",
      description: {
        fr: "Obtention du Baccalauréat Professionnel en Informatique et Gestion au Centre d'Enseignement Technique Asni.",
        en: "Obtained the Professional Baccalaureate in Computer Science and Management at CET Asni."
      }
    },
    {
      year: "2025-2026",
      title: "Licence en Génie Logiciel",
      description: {
        fr: "Début de la formation universitaire en génie logiciel, avec pour objectif de devenir développeur et entrepreneur technologique.",
        en: "Start of university studies in software engineering, aiming to become a developer and technology entrepreneur."
      }
    }
  ],

  /* ---------- VENTURES ---------- */
  ventures: [
    {
      id: "ridix-marketplace",
      name: "RIDIX Marketplace",
      category: "E-Commerce & Digital Innovation",
      status: "In Development",
      description: {
        fr: "RIDIX Marketplace est un projet de plateforme e-commerce conçu pour rapprocher vendeurs, fournisseurs et acheteurs au sein d'un écosystème numérique unifié. Pensée pour répondre aux réalités du marché africain tout en intégrant des standards internationaux, la plateforme ambitionne de simplifier le commerce, faciliter l'accès aux produits et ouvrir de nouvelles opportunités commerciales. Ma vision : construire une infrastructure digitale évolutive capable de connecter les marchés locaux au monde.",
        en: "RIDIX Marketplace is an e-commerce platform designed to bring sellers, suppliers, and buyers together within a unified digital ecosystem. Built around the realities of African markets while embracing international standards, the platform aims to simplify commerce, improve product accessibility, and unlock new business opportunities. My vision: to build scalable digital infrastructure connecting local markets to the world."
      },
      vision: {
        fr: "Connecter les marchés. Simplifier le commerce. Ouvrir des opportunités.",
        en: "Connecting markets. Simplifying commerce. Unlocking opportunities."
      }
    },
    {
      id: "ridix-elixir",
      name: "RIDIX Élixir",
      category: "Artisanal Perfumery & Business Technology",
      status: "In Development",
      description: {
        fr: "RIDIX Élixir est une marque de parfumerie artisanale qui associe créativité, identité de marque et savoir-faire dans l'univers du parfum. Au-delà de la création de fragrances, je développe une approche entrepreneuriale structurée, soutenue par des outils numériques destinés à organiser la production, gérer les stocks, suivre les ventes et accompagner le développement commercial. Ma vision : faire évoluer une activité artisanale vers une entreprise moderne, organisée et capable de grandir durablement.",
        en: "RIDIX Élixir is an artisanal perfumery brand combining creativity, brand identity, and craftsmanship in the fragrance industry. Beyond creating fragrances, I am building a structured entrepreneurial approach supported by digital tools designed to organize production, manage inventory, track sales, and support business development. My vision: to transform an artisanal activity into a modern, well-organized business built for sustainable growth."
      },
      vision: {
        fr: "L'art du parfum. La précision du numérique. L'ambition d'entreprendre.",
        en: "The art of fragrance. The precision of technology. The ambition to build."
      }
    }
  ],

  /* ---------- INSIGHTS ---------- */
  insights: [
    // { id, date, title: { fr, en }, excerpt: { fr, en }, url }
  ]
};