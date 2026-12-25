/**
 * Language switcher (English / French)
 *
 * Pages are written in English. Every text node and translatable attribute
 * whose English text appears in the FR dictionary below is translated in place,
 * so adding a translation only requires adding a line here.
 * The chosen language is remembered (localStorage) and shared by all pages.
 */
(function() {
  "use strict";

  const FR = {
    // Navigation
    "Home": "Accueil",
    "About me": "À propos",
    "Projects": "Projets",

    // Hero
    "Software engineer, IT enthusiast, Entrepreneur, Team player": "Ingénieur logiciel, Passionné d'informatique, Entrepreneur, Esprit d'équipe",

    // About
    "Software Engineer": "Ingénieur logiciel",
    "I am mainly focused on Back-End technologies such as Java, PHP and Node.js, but I also know a bit of Angular for Front-End.": "Je suis principalement orienté Back-End avec des technologies comme Java, PHP et Node.js, mais je connais aussi un peu Angular pour le Front-End.",
    "I can work with Unix environment easily as I know all the basic commands and tricks.": "Je suis à l'aise dans un environnement Unix, dont je maîtrise les commandes de base et les astuces.",
    "I am a team player, always positive and looking forward to unlock new habilities.": "J'ai l'esprit d'équipe, je suis toujours positif et j'aime développer de nouvelles compétences.",
    "City": "Ville",
    "E-mail:": "E-mail :",

    // Resume - education
    "Education": "Formation",
    "Software Engineer Apprenticeship": "Ingénieur logiciel en alternance",
    "Software Engineering Degree": "Diplôme d'ingénieur en informatique",
    "English TOEIC : 945/990 (C1)": "Anglais TOEIC : 945/990 (C1)",
    "Computer Science 2-year technical degree": "DUT Informatique",
    "Scientific preparatory class (2 years)": "Classe préparatoire scientifique (2 ans)",
    "University of Technology of Belfort Montbéliard (UTBM), Belfort": "Université de Technologie de Belfort-Montbéliard (UTBM), Belfort",
    "Scientific Baccalaureate": "Baccalauréat scientifique",
    "Jean Vilar High School, Villeneuve Les Avignon": "Lycée Jean Vilar, Villeneuve-lès-Avignon",
    "With Honours": "Mention",

    // Resume - experiences
    "Professional experiences": "Expériences professionnelles",
    "February 2024 - June 2026": "Février 2024 - Juin 2026",
    "Working for client Partecis (joint venture)": "Pour le client Partecis (coentreprise)",
    "Bank and electronic banking fields": "Secteur bancaire et monétique",
    "Java programming": "Développement Java",
    "Founder": "Fondateur",
    "February 2023 - February 2024": "Février 2023 - Février 2024",
    "Web application that allows students in preparatory classes to train on IT subjects : Python, SQL & Linux command lines": "Application web permettant aux élèves de classes préparatoires de s'entraîner en informatique : Python, SQL et lignes de commande Linux",
    "Compliant with official curriculum and courses provided by teachers": "Conforme au programme officiel et aux cours fournis par les enseignants",
    "Educational content already available on the application": "Contenu pédagogique déjà disponible dans l'application",
    "No installation nor configuration required": "Aucune installation ni configuration nécessaire",
    "Skills : Entrepreneurship, E-learning, Software Engineering, Innovation": "Compétences : Entrepreneuriat, E-learning, Génie logiciel, Innovation",
    "September 2022 - January 2023": "Septembre 2022 - Janvier 2023",
    "For the french client DocaPoste": "Pour le client DocaPoste",
    "Java coding": "Développement Java",
    "Public liability insurance": "Assurance responsabilité civile",
    "Apprentice Software Engineer": "Ingénieur logiciel en alternance",
    "For the National Social Welfare": "Pour la Caisse Nationale des Allocations Familiales",
    "Agile methodology": "Méthodologie Agile",
    "Java Spring coding": "Développement Java Spring",
    "Unit testing with JUnit": "Tests unitaires avec JUnit",
    "Automated tests with Micro Focus UFT": "Tests automatisés avec Micro Focus UFT",
    "Technical support via ClearQuest tickets": "Support technique via des tickets ClearQuest",
    "Website manager": "Responsable du site web",
    "Meuh Folle music festival, Alès": "Festival de musique Meuh Folle, Alès",
    "Music festival organised by students of my school Mines d'Alès": "Festival de musique organisé par les étudiants de mon école, les Mines d'Alès",
    "18th edition in 2021 was online via a repeat broadcast available on the website.": "La 18e édition, en 2021, s'est tenue en ligne via une rediffusion disponible sur le site.",
    "Complete rebuilding of the website for the 2021 edition (design, architecture, content)": "Refonte complète du site pour l'édition 2021 (design, architecture, contenu)",
    "Technologies used: HTML5, PHP, CSS3, Bootstrap, JavaScript, JQuery": "Technologies utilisées : HTML5, PHP, CSS3, Bootstrap, JavaScript, JQuery",
    "End of 2-year technical degree internship": "Stage de fin de DUT",
    "G2eLab Lab, Grenoble": "Laboratoire G2eLab, Grenoble",
    "10 weeks": "10 semaines",
    "Coding of a website for the researchers' intranet allowing to create forms to organize events.": "Développement d'un site pour l'intranet des chercheurs permettant de créer des formulaires pour organiser des événements.",
    "Technologies : PHP (CodeIgniter), MySQL, JavaScript, Jquery": "Technologies : PHP (CodeIgniter), MySQL, JavaScript, Jquery",

    // Projects
    "Web Application": "Application web",
    "Snake Game": "Jeu Snake",
    "JavaScript Game · Canvas, Web Audio, desktop & mobile": "Jeu JavaScript · Canvas, Web Audio, ordinateur et mobile",
    "Pac the Man X on a recent Mac": "Pac the Man X sur un Mac récent",
    "3-step guide & one-command script · Play again on Apple Silicon or Intel, macOS 10.15+": "Guide en 3 étapes et commande unique · Rejouer sur Apple Silicon ou Intel, macOS 10.15 et plus",
    "Screenshot of the guide to run Pac the Man X on a recent Mac": "Capture d'écran du guide pour lancer Pac the Man X sur un Mac récent",
    "Portfolio Details": "Détails du projet",
    "Screenshot of the Snake game: a green snake chasing an apple": "Capture d'écran du jeu Snake : un serpent vert qui poursuit une pomme",
    "Thank you for visiting.": "Merci de votre visite.",

    // EMACK details
    "EMACK Project": "Projet EMACK",
    "Website:": "Site web :",
    "Type:": "Type :",
    "SaaS platform for computer science teachers": "Plateforme SaaS pour les professeurs d'informatique",
    "Role:": "Rôle :",
    "Co-founder, then sole developer of the current version": "Cofondateur, puis seul développeur de la version actuelle",
    "Period:": "Période :",
    "2023 - today": "2023 - aujourd'hui",
    "EMACK is a web platform for computer science teachers. Students practice Linux, Python, Java, PHP and SQL directly in the browser, with nothing to install: they receive a link by e-mail and each one gets an isolated environment with a real terminal and a code editor. The teacher follows the progress of every student live and can step in when someone gets stuck.": "EMACK est une plateforme web pour les professeurs d'informatique. Les élèves pratiquent Linux, Python, Java, PHP et SQL directement dans le navigateur, sans rien installer : ils reçoivent un lien par e-mail et chacun dispose d'un environnement isolé, avec un vrai terminal et un éditeur de code. Le professeur suit en direct la progression de chaque élève et peut intervenir dès que quelqu'un bloque.",
    "Features": "Fonctionnalités",
    "More than 160 ready-to-use practical labs, organized in 15 learning paths (three levels per technology), each ending with a final project": "Plus de 160 TP prêts à l'emploi, organisés en 15 parcours (trois niveaux par technologie), chacun terminé par un projet final",
    "Isolated environment for each student: terminal and editor with file tree, syntax highlighting and one-click run, stopped automatically at the end of the lab": "Un environnement isolé pour chaque élève : terminal et éditeur avec arborescence de fichiers, coloration syntaxique et exécution en un clic, arrêté automatiquement à la fin du TP",
    "Automatic validation of each step: file created, expected content, command that succeeds, correct output, Git commits": "Validation automatique de chaque étape : fichier créé, contenu attendu, commande qui réussit, sortie correcte, commits Git",
    "Teacher dashboard with live progress, and a terminal shared with the student to watch or help": "Tableau de bord du professeur avec la progression en direct, et un terminal partagé avec l'élève pour observer ou l'aider",
    "Emi, an AI assistant for the teacher: it generates complete labs from a description and explains where a student is stuck": "Emi, une assistante IA pour le professeur : elle génère des TP complets à partir d'une description et explique où bloque un élève",
    "Encrypted instant messaging between teacher and students, with announcements to a whole group": "Messagerie instantanée chiffrée entre le professeur et ses élèves, avec des annonces à tout un groupe",
    "Exam mode: timed, auto-graded exams with different data for each student and no internet access": "Mode examen : examens chronométrés et corrigés automatiquement, avec des données différentes pour chaque élève et sans accès à internet",
    "Student portfolio with badges and the history of completed labs": "Portfolio élève avec badges et historique des TP réalisés",
    "History": "Historique",
    "I co-founded EMACK in 2023 with two friends from my school. The first version, built with PHP (CodeIgniter), offered mini games to practice Python, Linux commands and SQL, aligned with the official curriculum of preparatory classes, with a Linux terminal and an IDE integrated into the application.": "J'ai cofondé EMACK en 2023 avec deux amis de mon école. La première version, développée en PHP (CodeIgniter), proposait des mini-jeux pour pratiquer Python, les commandes Linux et SQL, conformes au programme officiel des classes préparatoires, avec un terminal Linux et un IDE intégrés à l'application.",
    "Since April 2026, I have been rebuilding the platform from scratch on my own, with a new architecture based on ephemeral Docker containers and a much wider catalog of languages and labs.": "Depuis avril 2026, je reconstruis seul la plateforme de zéro, avec une nouvelle architecture fondée sur des conteneurs Docker éphémères et un catalogue de langages et de TP bien plus large.",
    "Technologies": "Technologies",
    "Current version:": "Version actuelle :",
    "Node.js, Express, PostgreSQL, Redis, Docker, WebSocket, xterm.js, CodeMirror, Claude API, Stripe": "Node.js, Express, PostgreSQL, Redis, Docker, WebSocket, xterm.js, CodeMirror, API Claude, Stripe",
    "First version:": "Première version :",
    "PHP (CodeIgniter), HTML/CSS, JavaScript, jQuery, Python, Docker, SQL": "PHP (CodeIgniter), HTML/CSS, JavaScript, jQuery, Python, Docker, SQL",

    // Snake
    "Sound (M)": "Son (M)",
    "Toggle sound": "Activer / couper le son",
    "Game": "Jeu",
    "Length": "Longueur",
    "Best": "Record",
    "Snake game board": "Plateau du jeu Snake",
    "New record!": "Nouveau record !",
    "Play": "Jouer",
    "Pause": "Pause",
    "Direction pad": "Pavé directionnel",
    "Up": "Haut",
    "Left": "Gauche",
    "Right": "Droite",
    "Down": "Bas",
    "Speed": "Vitesse",
    "Classic": "Classique",
    "No walls": "Sans murs",
    "Maze": "Labyrinthe",
    "Slow": "Lent",
    "Fast": "Rapide",
    "Faster = more points per apple. The snake speeds up as it grows.": "Plus rapide = plus de points par pomme. Le serpent accélère en grandissant.",
    "Skin": "Apparence",
    "Green": "Vert",
    "Red": "Rouge",
    "Blue": "Bleu",
    "Party time": "C'est la fête",
    "Party time! (with music)": "C'est la fête ! (avec musique)",
    "Party time comes with music 🎉": "La fête, c'est avec musique 🎉",
    "Controls": "Commandes",
    "Move": "Déplacer",
    "Space": "Espace",
    "Start / pause": "Démarrer / pause",
    "Sound": "Son",
    "Golden stars appear every 5 apples: grab them before they fade!": "Une étoile dorée apparaît toutes les 5 pommes : attrapez-la avant qu'elle ne disparaisse !",
    "Walls are deadly. The original experience.": "Les murs sont mortels. L'expérience originale.",
    "Go through an edge to come out the other side.": "Traversez un bord pour ressortir de l'autre côté.",
    "Walls plus obstacles. Watch your turns!": "Des murs et des obstacles. Attention aux virages !",
    "Paused": "En pause",
    "Press Space to resume": "Appuyez sur Espace pour reprendre",
    "You win!": "Gagné !",
    "Game over": "Perdu !",
    "Play again": "Rejouer",
    "Press Space to play again": "Appuyez sur Espace pour rejouer",
    "Eat the apples, grow longer, and don’t bite your own tail.": "Mangez les pommes, grandissez et ne vous mordez pas la queue.",
    "Swipe on the board or use the pad": "Glissez sur le plateau ou utilisez le pavé",
    "Press Space or an arrow key to start": "Appuyez sur Espace ou une flèche pour commencer",
  };

  // "Resume" means "Parcours" in the portfolio but "Reprendre" in the Snake game
  const PAGE_OVERRIDES = {
    "snake": { "Resume": "Reprendre" },
    "default": { "Resume": "Parcours" },
  };

  const ATTRIBUTES = ["title", "alt", "aria-label", "data-typed-items"];
  const STORAGE_KEY = "lang";

  const page = document.body.dataset.page || "default";
  const dict = Object.assign({}, FR, PAGE_OVERRIDES[page] || PAGE_OVERRIDES.default);

  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();

  const normalize = (s) => s.replace(/\s+/g, " ").trim();

  const readStoredLang = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  };

  let lang = readStoredLang() || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en");

  /**
   * Translates an English string for code that builds text dynamically
   */
  const t = (en) => (lang === "fr" && dict[en] !== undefined) ? dict[en] : en;

  const translateTextNode = (node) => {
    const original = originalText.has(node) ? originalText.get(node) : node.nodeValue;
    const translation = dict[normalize(original)];
    if (translation === undefined) return;

    originalText.set(node, original);
    if (lang === "fr") {
      // keep the surrounding whitespace so inline spacing is preserved
      const lead = original.match(/^\s*/)[0];
      const trail = original.match(/\s*$/)[0];
      node.nodeValue = lead + translation + trail;
    } else {
      node.nodeValue = original;
    }
  };

  const translateAttributes = (el) => {
    let originals = originalAttrs.get(el);
    ATTRIBUTES.forEach((attr) => {
      if (!el.hasAttribute(attr)) return;
      const original = originals && attr in originals ? originals[attr] : el.getAttribute(attr);
      const translation = dict[normalize(original)];
      if (translation === undefined) return;

      if (!originals) {
        originals = {};
        originalAttrs.set(el, originals);
      }
      originals[attr] = original;
      el.setAttribute(attr, lang === "fr" ? translation : original);
    });
  };

  const translatePage = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const tag = node.parentNode.nodeName;
        return (tag === "SCRIPT" || tag === "STYLE") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) translateTextNode(walker.currentNode);

    document.querySelectorAll("body *").forEach(translateAttributes);
  };

  /**
   * Updates the language toggles so they offer the other language
   */
  const updateToggles = () => {
    const target = lang === "fr" ? "en" : "fr";
    document.querySelectorAll(".lang-toggle").forEach((toggle) => {
      const label = toggle.querySelector(".lang-label");
      const code = toggle.querySelector(".lang-code");
      if (label) label.textContent = target === "fr" ? "Français" : "English";
      if (code) code.textContent = target.toUpperCase();
      toggle.setAttribute("lang", target);
      toggle.setAttribute("aria-label", target === "fr" ? "Afficher le site en français" : "View the site in English");
      toggle.setAttribute("title", target === "fr" ? "Français" : "English");
    });
  };

  const setLang = (newLang) => {
    lang = newLang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // storage unavailable: the choice only lasts for this page
    }
    apply();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  const apply = () => {
    document.documentElement.lang = lang;
    translatePage();
    updateToggles();
  };

  document.addEventListener("click", (e) => {
    const toggle = e.target.closest(".lang-toggle");
    if (!toggle) return;
    e.preventDefault();
    setLang(lang === "fr" ? "en" : "fr");
  });

  apply();

  window.I18N = {
    t,
    setLang,
    get lang() { return lang; }
  };
})();
