// Add projects here. All text pairs are [French, English]. Empty URLs stay hidden.
window.siteConfig = {
  github: "https://github.com/AliSuharto",
  linkedin: "https://www.linkedin.com/in/suharto-ali/",
  formEndpoint: "",
  cvAvailable: true,
};
window.projects = [
  {
    id: "markets",
    year: "2025–2026",
    type: "pro",
    categories: ["web"],
    org: "Commune Urbaine de Diego Suarez",
    title: ["Gestion des marchés communaux", "Municipal market management"],
    description: [
      "Application web/mobile pour attribuer les places et numériser la gestion des marchands.",
      "Web/mobile application for stall allocation and digital merchant management.",
    ],
    tags: ["Web", "Mobile"],
    problem: [
      "Numériser la gestion des marchés et l’attribution des places.",
      "Digitise market management and stall allocation.",
    ],
    role: [
      "Développeur full-stack : analyse terrain, coordination avec les acteurs municipaux, conception et déploiement.",
      "Full-stack developer: field analysis, stakeholder coordination, design and deployment.",
    ],
    solution: [
      "Espaces dédiés à l’ordonnateur, au directeur et au percepteur, gestion des places et des marchands.",
      "Dedicated workspaces for the authorising officer, director and revenue collector, with stall and merchant management.",
    ],
    result: [
      "Système complet et opérationnel livré.",
      "Complete operational system delivered.",
    ],
    stack: [
      "Application web/mobile ; Next js, SpringBoot, React native, SQLite.",
      "Web/mobile application; Next js, SpringBoot, React native, SQLite.",
    ],
    code: "",
    demo: "",
    images: [
        {
    src: "assets/img/Ecran.png",
    alt: [
      "Tableau de bord principal",
      "Main dashboard"
    ],
  },
   {
    src: "assets/img/mobile.jpeg",
    alt: [
      "App mobile",
      "App mobile"
    ],
  },
    ],
  },
  {
    id: "students",
    year: "2024–2025",
    type: "pro",
    categories: [],
    org: "ESP Antsiranana",
    title: [
      "Digitalisation des services étudiants",
      "Student services digitisation",
    ],
    description: [
      "Automatisation des cartes étudiantes, cartes de bibliothèque et certificats de scolarité.",
      "Automated student cards, library cards and enrolment certificates.",
    ],
    tags: ["Python"],
    problem: [
      "Automatiser la production et faciliter la vérification des documents étudiants.",
      "Automate document production and simplify verification.",
    ],
    role: [
      "Développeur, coordination de l’équipe et pilotage technique de bout en bout.",
      "Developer, team coordination and end-to-end technical leadership.",
    ],
    solution: [
      "Génération de documents avec Python et intégration de QR codes pour l’identification et la vérification.",
      "Python document generation and QR codes for identification and verification.",
    ],
    result: [
      "Génération automatisée des trois types de documents et vérification par QR code.",
      "Automated generation of three document types and QR code verification.",
    ],
    stack: ["Python, QR codes", "Python, QR codes"],
    code: "",
    demo: "",
    images: [
      {
    src: "assets/img/qrscan.avif",
    alt: [
      "Illustration",
      "Illustration"
      
    ],
  }
    ],
  },
  {
    id: "mail",
    year: "2025",
    type: "academic",
    categories: ["systems"],
    org: "ESP Antsiranana",
    title: ["Serveur mail automatisé", "Automated mail server"],
    description: [
      "Installation et configuration automatisées d’un serveur de messagerie Debian conteneurisé.",
      "Automated installation and configuration of a containerised Debian mail server.",
    ],
    tags: ["Debian", "Docker", "Postfix", "Dovecot", "Roundcube", "TLS/SSL"],
    problem: [
      "Automatiser la configuration d’un service de messagerie sécurisé.",
      "Automate secure mail service configuration.",
    ],
    role: [
      "Installation et configuration dans le cadre d’un projet académique.",
      "Installation and configuration as part of an academic project.",
    ],
    solution: [
      "Postfix, Dovecot et Roundcube, sécurisation TLS/SSL et conteneurisation Docker.",
      "Postfix, Dovecot and Roundcube, TLS/SSL security and Docker containers.",
    ],
    result: [
      "Installation et configuration automatisées ; mesures de validation [à compléter].",
      "Automated installation and configuration; validation metrics [to complete].",
    ],
    stack: [
      "Debian, Docker, Postfix, Dovecot, Roundcube, TLS/SSL",
      "Debian, Docker, Postfix, Dovecot, Roundcube, TLS/SSL",
    ],
    code: "",
    demo: "",
    images: [
      {
    src: "assets/img/mail.png",
    alt: [
      "Illustration",
      "Illustration"
      
    ],
  }
    ],
  },
  {
    id: "forum",
    year: "2024",
    type: "academic",
    categories: ["web"],
    org: "ESP Antsiranana",
    title: ["Forum web interactif", "Interactive web forum"],
    description: [
      "Gestion des utilisateurs, authentification et publications avec persistance des données.",
      "User management, authentication and posts with data persistence.",
    ],
    tags: ["Web", "CRUD"],
    problem: [
      "Permettre aux utilisateurs de publier et gérer des contenus.",
      "Allow users to publish and manage content.",
    ],
    role: [
      "Développement dans le cadre d’un projet académique.",
      "Development as part of an academic project.",
    ],
    solution: [
      "Authentification, gestion des utilisateurs, opérations CRUD et base de données.",
      "Authentication, user management, CRUD operations and database.",
    ],
    result: [
      "Forum interactif ;",
      "Interactive forum;",
    ],
    stack: [
      "Web, CRUD, base de données ; PHP, MySQL.",
      "Web, CRUD, database; PHP, MySQL.",
    ],
    code: "",
    demo: "",
    images: [
        {
    src: "assets/img/php.webp",
    alt: [
      "Illustration",
      "Illustration"
      
    ],
  }
    ],
  },
  {
    id: "iot",
    year: "2023",
    type: "academic",
    categories: ["iot"],
    org: "ESP Antsiranana",
    title: ["Système IoT d’éclairage intelligent", "Smart IoT lighting system"],
    description: [
      "Étude, modélisation, simulation Proteus et réalisation avec Arduino Uno.",
      "Study, modelling, Proteus simulation and implementation with Arduino Uno.",
    ],
    tags: ["Arduino Uno", "Proteus", "IoT"],
    problem: [
      "Étudier et réaliser un système d’éclairage intelligent.",
      "Study and implement a smart lighting system.",
    ],
    role: [
      "Étude, modélisation, simulation et réalisation dans le cadre du projet de licence.",
      "Study, modelling, simulation and implementation for the bachelor’s project.",
    ],
    solution: [
      "Simulation sous Proteus et réalisation avec Arduino Uno.",
      "Proteus simulation and Arduino Uno implementation.",
    ],
    result: [
      "Système réalisé ;",
      "System implemented;",
    ],
    stack: ["Proteus, Arduino Uno", "Proteus, Arduino Uno"],
    code: "",
    demo: "",
    images: [
        {
    src: "assets/img/licence2.jpg",
    alt: [
      "Maquette",
      "Maquette"
      
    ],
  },
  {
    src: "assets/img/licence1.jpg",
    alt: [
      "Essaie",
      "Trial"
    ],
  },
    ],
  },
];
