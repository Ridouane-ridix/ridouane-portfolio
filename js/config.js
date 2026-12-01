export const CONFIG = {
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

  availability: {
    enabled: true,
    type: "opportunities"
  },

  contact: {
    email: "ridouanesalifou106@gmail.com",
    cv: "/assets/cv/RIDOUANE-CV.pdf",
    socials: {
      github: "https://github.com/ridouane-ridix",
      linkedin: "https://www.linkedin.com/in/ridouane-salifou/"
    }
  },

  i18n: {
    defaultLocale: "fr",
    supportedLocales: ["fr", "en"],
    storageKey: "ridouane-locale"
  },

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
    "React", "Node.js", "Python", "Next.js", "TypeScript"
  ],

  projects: [
    {
      id: "ridix-marketplace",
      title: "RIDIX Marketplace",
      category: "E-commerce / Entrepreneurship",
      description: {
        fr: "Plateforme e-commerce conçue pour rapprocher vendeurs et acheteurs au sein d'un écosystème numérique unifié.",
        en: "E-commerce platform designed to bring sellers and buyers together within a unified digital ecosystem."
      },
      status: "in-progress",
      tech: ["HTML", "CSS", "JavaScript"],
      links: { github: null, demo: null }
    },
    {
      id: "ridix-elixir",
      title: "RIDIX Élixir",
      category: "Business / Digital Management",
      description: {
        fr: "Marque de parfumerie artisanale alliant savoir-faire traditionnel et outils numériques modernes.",
        en: "Artisanal perfumery brand blending traditional craftsmanship with modern digital tools."
      },
      status: "in-progress",
      tech: ["HTML", "CSS", "JavaScript"],
      links: { github: null, demo: null }
    },
    {
      id: "roubina-ai",
      title: "ROUBINA AI",
      category: "Artificial Intelligence / Software",
      description: {
        fr: "Projet personnel d'intelligence artificielle locale et hybride.",
        en: "Personal project for local and hybrid artificial intelligence."
      },
      status: "idea",
      tech: ["Python", "AI"],
      links: { github: null, demo: null }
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
      links: { github: null, demo: null }
    }
  ],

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
      year: "2025",
      title: "Bac Professionnel Informatique & Gestion — CET Assni",
      description: {
        fr: "Obtention du Baccalauréat Professionnel en Informatique et Gestion au Centre d'Enseignement Technique Assni.",
        en: "Obtained the Professional Baccalaureate in Computer Science and Management at CET Assni."
      }
    },
    {
      year: "2026",
      title: "Licence en Génie Logiciel",
      description: {
        fr: "Début de la formation universitaire en génie logiciel.",
        en: "Start of university studies in software engineering."
      }
    }
  ],

  ventures: [
    {
      id: "ridix-marketplace",
      name: "RIDIX Marketplace",
      category: "E-Commerce & Digital Innovation",
      status: "In Development",
      description: {
        fr: "RIDIX Marketplace est un projet de plateforme e-commerce conçu pour rapprocher vendeurs, fournisseurs et acheteurs au sein d'un écosystème numérique unifié. Ma vision : construire une infrastructure digitale évolutive capable de connecter les marchés locaux au monde.",
        en: "RIDIX Marketplace is an e-commerce platform designed to bring sellers, suppliers, and buyers together within a unified digital ecosystem. My vision: to build scalable digital infrastructure connecting local markets to the world."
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
        fr: "RIDIX Élixir est une marque de parfumerie artisanale soutenue par des outils numériques destinés à organiser la production, gérer les stocks et accompagner le développement. Ma vision : faire évoluer une activité artisanale vers une entreprise moderne et durable.",
        en: "RIDIX Élixir is an artisanal perfumery brand supported by digital tools designed to organize production, manage inventory, and support business development. My vision: to transform an artisanal activity into a modern, sustainable business."
      },
      vision: {
        fr: "L'art du parfum. La précision du numérique. L'ambition d'entreprendre.",
        en: "The art of fragrance. The precision of technology. The ambition to build."
      }
    }
  ],

  insights: []
};