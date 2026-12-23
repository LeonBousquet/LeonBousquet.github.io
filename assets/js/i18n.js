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
    "I am mainly focused on Back-End technologies such as Java and PHP, but I also know a bit of Angular for Front-End.": "Je suis principalement orienté Back-End avec des technologies comme Java et PHP, mais je connais aussi un peu Angular pour le Front-End.",
    "I can work with Unix environment easily as I know all the basic commands and tricks.": "Je suis à l'aise dans un environnement Unix, dont je maîtrise les commandes de base et les astuces.",
    "I am a team player, always positive and looking forward to unlock new habilities.": "J'ai l'esprit d'équipe, je suis toujours positif et j'aime développer de nouvelles compétences.",
    "Date of birth:": "Date de naissance :",
    "1997/06/27": "27/06/1997",
    "City": "Ville",
    "E-mail:": "E-mail :",
    "Phone:": "Téléphone :",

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
    "Guide & script · Run the 2013 game on recent Mac systems": "Guide et script · Relancer le jeu de 2013 sur Mac récents",
    "Screenshot of the guide to run Pac the Man X on a recent Mac": "Capture d'écran du guide pour lancer Pac the Man X sur un Mac récent",
    "Portfolio Details": "Détails du projet",
    "Screenshot of the Snake game: a green snake chasing an apple": "Capture d'écran du jeu Snake : un serpent vert qui poursuit une pomme",
    "Thank you for visiting.": "Merci de votre visite.",

    // EMACK details
    "EMACK Project": "Projet EMACK",
    "Landing Page:": "Page d'accueil :",
    "EMACK is the name of the web application I co-created with two friends from my school. It is an application intended for teachers in higher education as a support for their courses. It proposes mini games allowing to practice computer science notions such as Python, Linux commands or SQL in a playful way. To do this, a Linux terminal and an IDE are directly integrated into the application.": "EMACK est l'application web que j'ai cofondée avec deux amis de mon école. Elle est destinée aux enseignants du supérieur comme support de cours. Elle propose des mini-jeux permettant de pratiquer de manière ludique des notions d'informatique comme Python, les commandes Linux ou SQL. Pour cela, un terminal Linux et un IDE sont directement intégrés à l'application.",
    "Technologies used for the application: PHP (Codeigniter framework), HTML/CSS, Javascript, JQuery, Python, Docker, SQL": "Technologies utilisées pour l'application : PHP (framework Codeigniter), HTML/CSS, Javascript, JQuery, Python, Docker, SQL",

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
