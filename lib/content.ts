export type Lang = "fr" | "en";

const contact = {
  email: "steveendongmo965@gmail.com",
  phone: "+237 650 344 138",
  phone2: "+237 687 086 885",
  linkedin: "https://linkedin.com/in/divinedongmo",
  location: "Ngousso, Yaoundé, Cameroun",
};

type Block = {
  nav: { about: string; skills: string; experience: string; projects: string; education: string; contact: string };
  hero: { hello: string; name: string; role: string; tagline: string; cta1: string; cta2: string; available: string; stats: { v: string; l: string }[]; scroll: string };
  about: { eyebrow: string; title: string; titleAccent: string; p1: string; p2: string; facts: { icon: string; l: string; v: string }[]; langsTitle: string; langs: { n: string; lvl: string; pct: number }[]; interestsTitle: string; interests: string[] };
  skills: { eyebrow: string; title: string; titleAccent: string; groups: { icon: string; title: string; items: string[] }[] };
  experience: { eyebrow: string; title: string; titleAccent: string; items: { company: string; role: string; period: string; place: string; summary?: string; points: string[]; tags: string[] }[] };
  projects: { eyebrow: string; title: string; titleAccent: string; items: { icon: string; title: string; desc: string; tags: string[] }[] };
  education: { eyebrow: string; title: string; titleAccent: string; items: { school: string; degree: string; period: string; note?: string }[] };
  contact: { eyebrow: string; title: string; titleAccent: string; intro: string; name: string; email: string; message: string; send: string; sent: string; info: string; availability: string };
  footer: { rights: string; built: string };
};

export type Content = Block & { contact_info: typeof contact };

const common = { contact_info: contact };

export const content: Record<Lang, Content> = {
  fr: {
    ...common,
    nav: { about: "À propos", skills: "Compétences", experience: "Expérience", projects: "Projets", education: "Formation", contact: "Contact" },
    hero: {
      hello: "Bonjour, je suis",
      name: "Steveen Dongmo",
      role: "Ingénieur Logiciel · Développeur Full-Stack .NET & Web",
      tagline: "Je conçois des plateformes robustes, scalables et maintenables : microservices .NET, cloud Azure et interfaces Angular / React / Next.js.",
      cta1: "Me contacter",
      cta2: "Voir mes projets",
      available: "Disponible pour de nouvelles opportunités",
      stats: [
        { v: "3", l: "pays déployés" },
        { v: "2", l: "projets critiques" },
        { v: "5+", l: "ans de formation tech" },
      ],
      scroll: "Défiler",
    },
    about: {
      eyebrow: "À propos",
      title: "Qui suis",
      titleAccent: "je ?",
      p1: "Ingénieur en Génie Informatique diplômé de l'École Nationale Supérieure Polytechnique de Yaoundé, spécialisé dans le développement backend .NET Core (C#) et l'architecture web full-stack.",
      p2: "Depuis octobre 2025, je contribue à une plateforme de bancassurance distribuée dans 3 pays et à l'ERP HELIOS pour l'assurance vie. Rigoureux et passionné par les bonnes pratiques (Clean Code, SOLID), je livre des solutions fiables.",
      facts: [
        { icon: "pi-map-marker", l: "Localisation", v: "Yaoundé, Cameroun" },
        { icon: "pi-briefcase", l: "Poste actuel", v: "Dév. .NET Full-Stack & Azure" },
        { icon: "pi-graduation-cap", l: "Diplôme", v: "Ingénieur · ENSPY" },
        { icon: "pi-building", l: "Domaine", v: "Assurance & Bancassurance" },
      ],
      langsTitle: "Langues",
      langs: [
        { n: "Français", lvl: "Langue maternelle", pct: 100 },
        { n: "Anglais", lvl: "Intermédiaire (B1)", pct: 55 },
      ],
      interestsTitle: "Centres d'intérêt",
      interests: ["Architecture logicielle", "Design Patterns", "Robotique & IoT", "Football", "Veille technologique"],
    },
    skills: {
      eyebrow: "Compétences",
      title: "Ma boîte à",
      titleAccent: "outils",
      groups: [
        { icon: "pi-server", title: "Backend & Architecture", items: [".NET 6/7/8", "C#", "ASP.NET Core Web API", "Django", "Node.js (Express)", "Spring Boot", "Clean Code", "SOLID", "Design Patterns", "Microservices"] },
        { icon: "pi-cloud", title: "Cloud & DevOps", items: ["Azure DevOps", "Azure Container Apps", "Azure Functions", "Azure Service Bus", "API Management", "Docker", "CI/CD", "Git / GitFlow"] },
        { icon: "pi-desktop", title: "Frontend", items: ["Angular", "React.js", "Next.js", "TypeScript", "JavaScript", "HTML / CSS", "APIs RESTful"] },
        { icon: "pi-database", title: "Bases de données & Outils", items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Entity Framework", "Figma", "Argile", "Trello", "Scrum / Agile"] },
      ],
    },
    experience: {
      eyebrow: "Parcours",
      title: "Expérience",
      titleAccent: "professionnelle",
      items: [
        {
          company: "Projets Assurance & Bancassurance", role: "Développeur .NET Full-Stack & Azure", period: "Oct. 2025 – Présent", place: "Douala / Yaoundé, Cameroun",
          summary: "Deux projets critiques déployés pour des filiales internationales.",
          points: [
            "Bancassurance distribuée (Guinée, RDC, Cameroun) : migration monolithe → microservices .NET (Souscription, Sinistres, Facturation).",
            "Communication asynchrone via Azure Service Bus, APIs REST sécurisées (Swagger/OpenAPI), gestion des accès avec Casbin.",
            "Docker + Azure Container Apps, Azure Functions (serverless), Azure API Management comme passerelle unique.",
            "ERP HELIOS (assurance vie) : modules Souscription, Polices, Sinistres, Facturation ; Design Patterns (Repository, Factory) et refactorisation.",
            "Interfaces Angular, React et Next.js ; maquettes Figma / Argile ; Scrum, revues de code, collaboration internationale.",
          ],
          tags: [".NET", "Azure", "Microservices", "Docker", "Angular", "React", "Next.js"],
        },
        {
          company: "IT Brains Consulting", role: "Développeur Full-Stack – Projet de fin d'études", period: "Mars – Août 2025", place: "Yaoundé",
          points: [
            "Plateforme de location immobilière avec module de Social Ranking (confiance bailleur/locataire).",
            "Backend Django REST Framework, frontend React.js (SPA), architecture MVC.",
            "Intégration d'APIs : paiement mobile, messagerie temps réel, cartographie. Gestion avec Trello, maquettes Figma.",
          ],
          tags: ["Django", "React", "REST", "Figma"],
        },
        {
          company: "Direction Générale des Douanes Camerounaises", role: "Développeur Full-Stack – Stage", period: "Juil. – Oct. 2024", place: "Yaoundé",
          points: [
            "Application de sécurisation et d'archivage de documents par QR Code.",
            "Backend Node.js, frontend Next.js — lutte contre la fraude documentaire en environnement institutionnel.",
          ],
          tags: ["Node.js", "Next.js", "QR Code"],
        },
        {
          company: "Genius Academy", role: "Enseignant – Mathématiques & Sciences Physiques", period: "Juin 2021 – Sep. 2023", place: "Cameroun",
          points: ["Préparation aux concours d'entrée dans les grandes écoles d'ingénieurs du Cameroun."],
          tags: ["Pédagogie", "Mathématiques"],
        },
      ],
    },
    projects: {
      eyebrow: "Réalisations",
      title: "Projets",
      titleAccent: "phares",
      items: [
        { icon: "pi-building-columns", title: "Bancassurance Distribuée", desc: "Plateforme multi-pays (Guinée, RDC, Cameroun) en microservices .NET, Azure Service Bus, Docker et API Management.", tags: [".NET", "Azure", "Microservices"] },
        { icon: "pi-shield", title: "ERP HELIOS", desc: "ERP métier pour l'assurance vie : souscription, polices, sinistres et facturation, déployé pour des filiales internationales.", tags: ["ASP.NET Core", "Angular", "React"] },
        { icon: "pi-home", title: "Location immobilière & Social Ranking", desc: "Plateforme de mise en relation bailleur/locataire avec score de confiance, paiement mobile, messagerie et cartes.", tags: ["Django", "React", "APIs"] },
        { icon: "pi-qrcode", title: "Sécurisation de documents par QR Code", desc: "Archivage et vérification de documents officiels pour lutter contre la fraude documentaire aux Douanes.", tags: ["Node.js", "Next.js"] },
        { icon: "pi-comments", title: "Messagerie temps réel", desc: "Application de chat type WhatsApp avec WebSockets.", tags: ["Node.js", "WebSockets"] },
        { icon: "pi-wifi", title: "Irrigation intelligente IoT", desc: "Arrosage automatique piloté depuis une application Android : ESP32 et React Native.", tags: ["ESP32", "React Native", "IoT"] },
      ],
    },
    education: {
      eyebrow: "Formation",
      title: "Parcours",
      titleAccent: "académique",
      items: [
        { school: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)", degree: "Diplôme d'Ingénieur de Conception – Génie Informatique", period: "2020 – 2025", note: "Mémoire : plateforme de location immobilière avec Social Ranking" },
        { school: "Université de Dschang", degree: "Licence 1 – Sciences Physiques", period: "2019 – 2020" },
        { school: "Lycée Classique de Dschang", degree: "Baccalauréat Scientifique", period: "2018 – 2019", note: "Mention Assez Bien" },
      ],
    },
    contact: {
      eyebrow: "Contact", title: "Travaillons", titleAccent: "ensemble",
      intro: "Un projet, une opportunité ou une simple question ? Écrivez-moi, je réponds rapidement.",
      name: "Votre nom", email: "Votre e-mail", message: "Votre message", send: "Envoyer le message",
      sent: "Votre client e-mail s'ouvre pour finaliser l'envoi.", info: "Coordonnées", availability: "Réponse sous 24 h",
    },
    footer: { rights: "Tous droits réservés.", built: "Conçu avec Next.js, PrimeReact & Three.js" },
  },

  en: {
    ...common,
    nav: { about: "About", skills: "Skills", experience: "Experience", projects: "Projects", education: "Education", contact: "Contact" },
    hero: {
      hello: "Hi, I'm",
      name: "Steveen Dongmo",
      role: "Software Engineer · Full-Stack .NET & Web Developer",
      tagline: "I build robust, scalable and maintainable platforms: .NET microservices, Azure cloud and Angular / React / Next.js interfaces.",
      cta1: "Get in touch",
      cta2: "See my work",
      available: "Open to new opportunities",
      stats: [
        { v: "3", l: "countries deployed" },
        { v: "2", l: "critical projects" },
        { v: "5+", l: "years of tech studies" },
      ],
      scroll: "Scroll",
    },
    about: {
      eyebrow: "About",
      title: "Who am",
      titleAccent: "I?",
      p1: "Computer Engineering graduate of the National Advanced School of Engineering of Yaoundé (ENSPY), specialised in .NET Core (C#) backend development and full-stack web architecture.",
      p2: "Since October 2025, I work on a bancassurance platform deployed in 3 countries and on HELIOS, the ERP for life insurance. Rigorous and passionate about best practices (Clean Code, SOLID), I deliver reliable solutions.",
      facts: [
        { icon: "pi-map-marker", l: "Location", v: "Yaoundé, Cameroon" },
        { icon: "pi-briefcase", l: "Current role", v: ".NET Full-Stack & Azure Dev" },
        { icon: "pi-graduation-cap", l: "Degree", v: "Engineer · ENSPY" },
        { icon: "pi-building", l: "Field", v: "Insurance & Bancassurance" },
      ],
      langsTitle: "Languages",
      langs: [
        { n: "French", lvl: "Native", pct: 100 },
        { n: "English", lvl: "Intermediate (B1)", pct: 55 },
      ],
      interestsTitle: "Interests",
      interests: ["Software architecture", "Design Patterns", "Robotics & IoT", "Football", "Tech watch"],
    },
    skills: {
      eyebrow: "Skills",
      title: "My",
      titleAccent: "toolbox",
      groups: [
        { icon: "pi-server", title: "Backend & Architecture", items: [".NET 6/7/8", "C#", "ASP.NET Core Web API", "Django", "Node.js (Express)", "Spring Boot", "Clean Code", "SOLID", "Design Patterns", "Microservices"] },
        { icon: "pi-cloud", title: "Cloud & DevOps", items: ["Azure DevOps", "Azure Container Apps", "Azure Functions", "Azure Service Bus", "API Management", "Docker", "CI/CD", "Git / GitFlow"] },
        { icon: "pi-desktop", title: "Frontend", items: ["Angular", "React.js", "Next.js", "TypeScript", "JavaScript", "HTML / CSS", "RESTful APIs"] },
        { icon: "pi-database", title: "Databases & Tools", items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Entity Framework", "Figma", "Argile", "Trello", "Scrum / Agile"] },
      ],
    },
    experience: {
      eyebrow: "Journey",
      title: "Professional",
      titleAccent: "experience",
      items: [
        {
          company: "Insurance & Bancassurance Projects", role: ".NET Full-Stack & Azure Developer", period: "Oct 2025 – Present", place: "Douala / Yaoundé, Cameroon",
          summary: "Two critical projects deployed for international subsidiaries.",
          points: [
            "Distributed bancassurance (Guinea, DRC, Cameroon): monolith → .NET microservices migration (Underwriting, Claims, Billing).",
            "Asynchronous messaging with Azure Service Bus, secured REST APIs (Swagger/OpenAPI), access management with Casbin.",
            "Docker + Azure Container Apps, Azure Functions (serverless), Azure API Management as a single gateway.",
            "HELIOS ERP (life insurance): Underwriting, Policies, Claims and Billing modules; Design Patterns (Repository, Factory) and legacy refactoring.",
            "Angular, React and Next.js interfaces; Figma / Argile mockups; Scrum, code reviews, international collaboration.",
          ],
          tags: [".NET", "Azure", "Microservices", "Docker", "Angular", "React", "Next.js"],
        },
        {
          company: "IT Brains Consulting", role: "Full-Stack Developer – Final-year project", period: "Mar – Aug 2025", place: "Yaoundé",
          points: [
            "Rental platform with a Social Ranking module (landlord/tenant trust).",
            "Django REST Framework backend, React.js SPA frontend, MVC architecture.",
            "API integrations: mobile payment, real-time messaging, maps. Managed with Trello, Figma mockups.",
          ],
          tags: ["Django", "React", "REST", "Figma"],
        },
        {
          company: "Cameroon Customs Directorate", role: "Full-Stack Developer – Internship", period: "Jul – Oct 2024", place: "Yaoundé",
          points: [
            "Document securing and archiving application using QR codes.",
            "Node.js backend, Next.js frontend — fighting document fraud in a real institutional setting.",
          ],
          tags: ["Node.js", "Next.js", "QR Code"],
        },
        {
          company: "Genius Academy", role: "Teacher – Mathematics & Physics", period: "Jun 2021 – Sep 2023", place: "Cameroon",
          points: ["Preparing students for entrance exams to Cameroon's top engineering schools."],
          tags: ["Teaching", "Mathematics"],
        },
      ],
    },
    projects: {
      eyebrow: "Work",
      title: "Featured",
      titleAccent: "projects",
      items: [
        { icon: "pi-building-columns", title: "Distributed Bancassurance", desc: "Multi-country platform (Guinea, DRC, Cameroon) built on .NET microservices, Azure Service Bus, Docker and API Management.", tags: [".NET", "Azure", "Microservices"] },
        { icon: "pi-shield", title: "HELIOS ERP", desc: "Business ERP for life insurance: underwriting, policies, claims and billing, deployed for international subsidiaries.", tags: ["ASP.NET Core", "Angular", "React"] },
        { icon: "pi-home", title: "Rentals & Social Ranking", desc: "Landlord/tenant platform with a trust score, mobile payment, messaging and maps.", tags: ["Django", "React", "APIs"] },
        { icon: "pi-qrcode", title: "QR Code Document Security", desc: "Archiving and verification of official documents to fight document fraud at Customs.", tags: ["Node.js", "Next.js"] },
        { icon: "pi-comments", title: "Real-time Messaging", desc: "WhatsApp-style chat application using WebSockets.", tags: ["Node.js", "WebSockets"] },
        { icon: "pi-wifi", title: "Smart IoT Irrigation", desc: "Automatic watering controlled from an Android app: ESP32 and React Native.", tags: ["ESP32", "React Native", "IoT"] },
      ],
    },
    education: {
      eyebrow: "Education",
      title: "Academic",
      titleAccent: "background",
      items: [
        { school: "National Advanced School of Engineering of Yaoundé (ENSPY)", degree: "Engineering Degree – Computer Engineering", period: "2020 – 2025", note: "Thesis: rental platform with Social Ranking" },
        { school: "University of Dschang", degree: "Bachelor Year 1 – Physical Sciences", period: "2019 – 2020" },
        { school: "Lycée Classique de Dschang", degree: "Scientific Baccalaureate", period: "2018 – 2019", note: "Good standing (Assez Bien)" },
      ],
    },
    contact: {
      eyebrow: "Contact", title: "Let's work", titleAccent: "together",
      intro: "A project, an opportunity or just a question? Drop me a line — I reply quickly.",
      name: "Your name", email: "Your email", message: "Your message", send: "Send message",
      sent: "Your email client is opening to finish sending.", info: "Details", availability: "Reply within 24h",
    },
    footer: { rights: "All rights reserved.", built: "Built with Next.js, PrimeReact & Three.js" },
  },
};
