import { CONFIG } from './config.js';

const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      expertise: "Expertise",
      projects: "Projets",
      journey: "Parcours",
      ventures: "Ventures",
      insights: "Insights",
      contact: "Contact"
    },
    hero: {
      eyebrow: "PROFIL TECHNOLOGIQUE INDÉPENDANT",
      title1: "CONSTRUIRE",
      title2: "DES IDÉES EN",
      title3: "réalité",
      subtitle: "Je suis Ridouane, passionné de technologie, étudiant en génie logiciel et entrepreneur.",
      ctaPrimary: "Explorer mes projets",
      ctaSecondary: "Télécharger mon CV",
      portraitCaption: "RIDOUANE · LOCALISATION"
    },
    home: {
      strip: "Je ne me contente pas d'imaginer le futur. Je construis les solutions qui le rendent possible.",
      expertiseEyebrow: "01 — Expertise",
      expertiseTitle: "Mon univers technique.",
      projectsEyebrow: "02 — Projets sélectionnés",
      projectsTitle: "Des idées en mouvement.",
      ctaTitle: "Construisons quelque chose de significatif.",
      ctaButton: "Me contacter"
    },
    about: {
      eyebrow: "01 — About",
      title: "Au-delà du code.",
      philosophy: "Ma philosophie",
      motivation: "Ce qui me motive",
      p1: "Je suis Ridouane, étudiant en génie logiciel et passionné par les technologies numériques. Mon parcours est né d'une curiosité profonde pour l'informatique et d'une envie constante de comprendre comment les outils numériques fonctionnent. Au fil de mon apprentissage, cette curiosité s'est transformée en véritable passion pour la programmation, la conception de logiciels et la création de solutions technologiques. Aujourd'hui, je construis progressivement mes compétences avec une ambition claire : devenir un acteur capable de transformer des idées en produits concrets.",
      p2: "Pour moi, la technologie ne se limite pas au code : elle représente un moyen de résoudre des problèmes, de simplifier le quotidien et de créer de nouvelles possibilités. J'aime analyser les défis, comprendre les besoins et imaginer des solutions utiles, accessibles et évolutives. Chaque ligne de code est une occasion d'apprendre, d'expérimenter et de progresser. Je crois particulièrement en une technologie pensée pour les personnes, construite avec rigueur et guidée par une vision claire.",
      p3: "Au-delà du développement logiciel, je m'intéresse profondément à l'entrepreneuriat et à la création de projets innovants. À travers des initiatives comme RIDIX Marketplace, RIDIX Élixir et ROUBINA AI, je cherche à explorer différentes façons de transformer des idées en réalisations concrètes. Mon ambition est de développer une expertise solide, de collaborer avec des talents du monde entier et de participer à des projets technologiques ayant un impact réel, depuis le Niger jusqu'à l'international.",
      p4: "Je suis animé par la curiosité, l'envie d'apprendre et la volonté de repousser constamment mes limites. J'aime découvrir de nouvelles technologies, expérimenter, relever des défis et comprendre ce qui se cache derrière les innovations. Je considère chaque difficulté comme une occasion de devenir meilleur et chaque projet comme une nouvelle expérience. Je ne prétends pas tout savoir : je suis en construction, mais je sais où je veux aller. Mon objectif est simple : apprendre sans cesse, créer avec intention et laisser une empreinte positive à travers ce que je construis."
    },
    expertise: {
      eyebrow: "03 — Expertise",
      title: "Mon univers technique.",
      frontend: "Frontend",
      software: "Génie logiciel",
      tools: "Outils",
      learning: "En apprentissage actuel"
    },
    projects: {
      eyebrow: "04 — Projets sélectionnés",
      title: "Des idées en mouvement.",
      all: "Tous",
      viewProject: "Voir le projet",
      status: {
        idea: "Idée",
        "in-progress": "En cours",
        mvp: "MVP",
        launched: "Lancé"
      },
      modal: {
        tech: "Technologies",
        description: "Description"
      }
    },
    journey: {
      eyebrow: "05 — Parcours",
      title: "Le parcours continue."
    },
    ventures: {
      eyebrow: "06 — Ventures",
      title: "Construire au-delà de la technologie."
    },
    insights: {
      eyebrow: "07 — Insights",
      title: "Réflexions, idées & perspectives.",
      empty: "Les articles arrivent bientôt. Cette section est prête à recevoir du contenu."
    },
    contact: {
      eyebrow: "08 — Contact",
      title: "Construisons quelque chose de significatif.",
      name: "Nom",
      email: "Adresse e-mail",
      subject: "Sujet",
      message: "Message",
      send: "Envoyer",
      required: "Ce champ est requis.",
      invalidEmail: "Adresse e-mail invalide.",
      fixErrors: "Merci de corriger les champs en rouge.",
      success: "Merci ! Votre message a bien été pris en compte.",
      demoNote: " (Démo — configurez un service pour l'envoi réel.)",
      categories: {
        job: "Opportunités professionnelles",
        freelance: "Freelance",
        partnership: "Partenariats",
        tech: "Projets technologiques"
      }
    },
    availability: {
      opportunities: "Ouvert aux opportunités",
      freelance: "Disponible en freelance",
      both: "Ouvert aux opportunités & freelance",
      closed: "Non disponible actuellement"
    },
    error: {
      title: "Page introuvable.",
      text: "La page que vous cherchez n'existe pas ou a été déplacée.",
      back: "Retour à l'accueil"
    },
    footer: {
      rights: "Tous droits réservés."
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      expertise: "Expertise",
      projects: "Projects",
      journey: "Journey",
      ventures: "Ventures",
      insights: "Insights",
      contact: "Contact"
    },
    hero: {
      eyebrow: "INDEPENDENT TECHNOLOGY PROFILE",
      title1: "BUILDING",
      title2: "IDEAS INTO",
      title3: "reality",
      subtitle: "I'm Ridouane, a technology enthusiast, software engineering student and entrepreneur.",
      ctaPrimary: "Explore my work",
      ctaSecondary: "Download my CV",
      portraitCaption: "RIDOUANE · LOCATION"
    },
    home: {
      strip: "I don't just imagine the future. I build the solutions that make it possible.",
      expertiseEyebrow: "01 — Expertise",
      expertiseTitle: "My technical universe.",
      projectsEyebrow: "02 — Selected projects",
      projectsTitle: "Ideas in motion.",
      ctaTitle: "Let's build something meaningful.",
      ctaButton: "Get in touch"
    },
    about: {
      eyebrow: "01 — About",
      title: "Beyond the code.",
      philosophy: "My philosophy",
      motivation: "What drives me",
      p1: "I am Ridouane, a software engineering student with a deep passion for digital technologies. My journey began with a profound curiosity for computer science and a constant desire to understand how digital tools work. Over time, this curiosity grew into a genuine passion for programming, software design and building technology solutions. Today, I am progressively building my skills with a clear ambition: to become someone capable of turning ideas into concrete products.",
      p2: "For me, technology is not limited to code: it is a means to solve problems, simplify daily life and create new possibilities. I enjoy analyzing challenges, understanding needs and imagining useful, accessible and scalable solutions. Every line of code is an opportunity to learn, experiment and grow. I particularly believe in technology designed for people, built with rigor and guided by a clear vision.",
      p3: "Beyond software development, I am deeply interested in entrepreneurship and creating innovative projects. Through initiatives like RIDIX Marketplace, RIDIX Élixir and ROUBINA AI, I seek to explore different ways of turning ideas into tangible achievements. My ambition is to develop solid expertise, collaborate with talents from around the world and take part in technology projects with real impact — from Niger to the international stage.",
      p4: "I am driven by curiosity, the desire to learn and the will to constantly push my limits. I love discovering new technologies, experimenting, taking on challenges and understanding what lies behind innovation. I see every difficulty as an opportunity to become better, and every project as a new experience. I don't claim to know everything: I am still building myself, but I know where I want to go. My goal is simple: learn continuously, create with intention and leave a positive mark through what I build."
    },
    expertise: {
      eyebrow: "03 — Expertise",
      title: "My technical universe.",
      frontend: "Frontend",
      software: "Software Engineering",
      tools: "Tools",
      learning: "Currently learning"
    },
    projects: {
      eyebrow: "04 — Selected projects",
      title: "Ideas in motion.",
      all: "All",
      viewProject: "View project",
      status: {
        idea: "Idea",
        "in-progress": "In progress",
        mvp: "MVP",
        launched: "Launched"
      },
      modal: {
        tech: "Technologies",
        description: "Description"
      }
    },
    journey: {
      eyebrow: "05 — Journey",
      title: "The journey continues."
    },
    ventures: {
      eyebrow: "06 — Ventures",
      title: "Building beyond technology."
    },
    insights: {
      eyebrow: "07 — Insights",
      title: "Thoughts, ideas & perspectives.",
      empty: "Articles are coming soon. This section is ready for content."
    },
    contact: {
      eyebrow: "08 — Contact",
      title: "Let's build something meaningful.",
      name: "Name",
      email: "Email address",
      subject: "Subject",
      message: "Message",
      send: "Send",
      required: "This field is required.",
      invalidEmail: "Invalid email address.",
      fixErrors: "Please fix the fields in red.",
      success: "Thank you! Your message has been received.",
      demoNote: " (Demo — configure a service for real sending.)",
      categories: {
        job: "Job opportunities",
        freelance: "Freelance",
        partnership: "Partnerships",
        tech: "Technology projects"
      }
    },
    availability: {
      opportunities: "Open to opportunities",
      freelance: "Available for freelance",
      both: "Open to opportunities & freelance",
      closed: "Currently unavailable"
    },
    error: {
      title: "Page not found.",
      text: "The page you are looking for doesn't exist or has been moved.",
      back: "Back to home"
    },
    footer: {
      rights: "All rights reserved."
    }
  }
};

let currentLocale = CONFIG.i18n.defaultLocale;

export function getLocale() {
  const stored = localStorage.getItem(CONFIG.i18n.storageKey);
  if (stored && CONFIG.i18n.supportedLocales.includes(stored)) return stored;
  return CONFIG.i18n.defaultLocale;
}

export function setLocale(locale) {
  if (!CONFIG.i18n.supportedLocales.includes(locale)) return;
  currentLocale = locale;
  localStorage.setItem(CONFIG.i18n.storageKey, locale);
  document.documentElement.lang = locale;
  applyTranslations();
  window.dispatchEvent(new CustomEvent('localechange', { detail: { locale } }));
}

export function t(path) {
  const keys = path.split('.');
  let value = translations[currentLocale];
  for (const k of keys) {
    if (value == null) return path;
    value = value[k];
  }
  return value ?? path;
}

export function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const spec = el.getAttribute('data-i18n-attr');
    const [attr, key] = spec.split(':');
    const val = t(key);
    if (typeof val === 'string') el.setAttribute(attr, val);
  });
}

export function initI18n() {
  currentLocale = getLocale();
  document.documentElement.lang = currentLocale;
  applyTranslations();
}