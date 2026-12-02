/* Sayance — contenu de la démo de l'application
   Missions et rewards repris de l'app Bubble (briqygor), complétés par les missions du deck.
   Les textes de détail sont des contenus de démonstration, à adapter avec chaque client. */

window.CATEGORIES = {
  'Environnement': '#4fd1a5',
  'Communication': '#f07fae',
  'Numérique': '#8fa8ff',
  'RH / Management': '#f2c35b',
  'Innovation': '#c39bff',
  'Performance': '#5fd0e8',
  'Partage des savoirs': '#ffb37a',
  'Développement commercial': '#b6e36b',
  'RSE et mécénat': '#ff8f8f'
};

window.MISSIONS = [
  {
    id: 'env-rse', cats: ['Environnement'], titre: 'Je contribue à la définition d’actions clés en matière de RSE',
    duree: '4h', briqs: 12, inscrits: 5, jours: 42, valide: ['Direction RSE'],
    contexte: 'L’entreprise prépare sa feuille de route RSE pour les trois prochaines années. La direction souhaite que les actions retenues partent des réalités de terrain de chaque métier.',
    objectifs: ['Proposer deux actions concrètes applicables dans votre service', 'Estimer leur impact et leur coût de mise en œuvre'],
    actions: ['Lire la synthèse du bilan carbone (15 min)', 'Participer à l’atelier de cadrage RSE (2h)', 'Déposer deux propositions d’action', 'Présenter vos propositions au référent RSE (30 min)'],
    savoir: 'Les propositions retenues seront intégrées à la feuille de route présentée au CSE.',
    livrables: 'Deux fiches action',
    ressources: ['Synthèse du bilan carbone', 'Modèle de fiche action', 'Rapport RSE de l’année précédente']
  },
  {
    id: 'com-talents', cats: ['Communication'], titre: 'Je mets mes talents au profit de l’entreprise (graphisme, vidéo, photo, rédactionnel…)',
    duree: '3h', briqs: 12, inscrits: 8, jours: 60, valide: ['Direction de la communication'],
    contexte: 'L’équipe communication produit chaque mois des contenus pour l’intranet, les réseaux sociaux et les événements internes. Elle fait appel aux compétences des collaborateurs pour montrer les métiers de l’intérieur.',
    objectifs: ['Produire un contenu publiable sur un canal interne ou externe', 'Faire connaître un métier ou un projet de l’entreprise'],
    actions: ['Proposer un sujet à l’équipe communication', 'Valider l’angle et le format lors d’un échange de 20 minutes', 'Réaliser le contenu (photo, vidéo, article ou visuel)', 'Transmettre le fichier final pour publication'],
    savoir: 'Les contenus suivent la charte graphique. Le droit à l’image des personnes filmées ou photographiées est recueilli avant la prise de vue.',
    livrables: 'Un contenu finalisé',
    ressources: ['Charte graphique', 'Formulaire de droit à l’image', 'Calendrier éditorial']
  },
  {
    id: 'num-ambassadeur', cats: ['Numérique'], titre: 'Je deviens ambassadeur interne de la diffusion d’un nouvel outil',
    duree: '6h', briqs: 20, inscrits: 3, jours: 28, valide: ['DSI', 'Manager direct'],
    contexte: 'Un nouvel outil collaboratif est déployé dans toutes les équipes ce trimestre. Les retours des précédents déploiements montrent que l’appui d’un collègue de proximité accélère la prise en main.',
    objectifs: ['Accompagner au moins cinq collègues dans leur prise en main', 'Faire remonter les difficultés rencontrées à l’équipe projet'],
    actions: ['Suivre la formation ambassadeur (2h)', 'Organiser une session de prise en main dans votre équipe (1h)', 'Répondre aux questions pendant les deux premières semaines', 'Remplir la fiche de retour d’usage'],
    savoir: 'Les ambassadeurs disposent d’un canal dédié avec l’équipe projet.',
    livrables: 'Fiche de retour d’usage',
    ressources: ['Guide de démarrage', 'Canal des ambassadeurs', 'FAQ de l’outil']
  },
  {
    id: 'rh-onboard', cats: ['RH / Management'], titre: 'J’onboarde de nouveaux collaborateurs de manière transverse',
    duree: '4h', briqs: 20, inscrits: 4, jours: 90, valide: ['Direction des ressources humaines'],
    contexte: 'Chaque mois, de nouveaux collaborateurs rejoignent l’entreprise sur plusieurs sites. Les nouveaux arrivants demandent davantage d’échanges avec des collègues d’autres services pendant leurs premières semaines.',
    objectifs: ['Présenter votre métier et vos projets à un groupe de nouveaux arrivants', 'Faciliter les premiers contacts entre services'],
    actions: ['S’inscrire sur une session d’intégration', 'Préparer une présentation de 15 minutes de votre service', 'Animer l’échange avec les nouveaux arrivants', 'Proposer un déjeuner ou une visite de site à l’un d’eux'],
    savoir: 'Les sessions d’intégration ont lieu le premier mardi de chaque mois.',
    livrables: 'Support de présentation',
    ressources: ['Livret d’accueil', 'Calendrier des sessions d’intégration', 'Trame de présentation']
  },
  {
    id: 'inno-offre', cats: ['Innovation'], titre: 'Je contribue en tant que personnalité qualifiée au développement d’une nouvelle offre',
    duree: '4h', briqs: 12, inscrits: 6, jours: 35, valide: ['Direction de l’innovation'],
    contexte: 'L’entreprise teste une nouvelle offre auprès de clients pilotes. L’équipe projet cherche des regards métiers pour mettre le modèle à l’épreuve avant le lancement.',
    objectifs: ['Apporter votre expertise sur un point précis de l’offre', 'Identifier les risques de mise en œuvre'],
    actions: ['Lire le dossier de présentation de l’offre', 'Participer à un atelier de revue (2h)', 'Rédiger vos recommandations', 'Échanger avec le chef de projet sur les suites données'],
    savoir: 'Le dossier de présentation est confidentiel jusqu’au lancement.',
    livrables: 'Une note de recommandations d’une page',
    ressources: ['Dossier de présentation de l’offre', 'Retours des clients pilotes']
  },
  {
    id: 'num-partage', cats: ['Numérique'], titre: 'Je partage mes compétences numériques avec d’autres collaborateurs',
    duree: '4h', briqs: 16, inscrits: 7, jours: 50, valide: ['Manager direct'],
    contexte: 'Les usages numériques varient fortement d’une équipe à l’autre. Les collaborateurs à l’aise avec un outil ou une méthode peuvent faire gagner du temps à leurs collègues.',
    objectifs: ['Animer un temps d’échange sur un usage numérique', 'Mettre à disposition un support réutilisable'],
    actions: ['Choisir un sujet (tableur, automatisation, outil collaboratif…)', 'Préparer un support court', 'Animer une session de 45 minutes', 'Partager le support sur l’intranet'],
    savoir: 'Les sessions peuvent se tenir sur site ou en visio.',
    livrables: 'Support de session',
    ressources: ['Modèle de support', 'Catalogue des formations internes']
  },
  {
    id: 'rh-simplif', cats: ['RH / Management'], titre: 'Je contribue à la mise en œuvre d’un programme de simplification de nos processus',
    duree: '4h', briqs: 12, inscrits: 9, jours: 70, valide: ['Direction de la transformation'],
    contexte: 'Le programme de simplification recense les processus internes jugés trop lourds par les équipes. Chaque chantier est porté par un binôme métier et transformation.',
    objectifs: ['Tester une procédure simplifiée dans votre service', 'Mesurer le temps gagné'],
    actions: ['Rejoindre un chantier du programme', 'Participer à l’atelier de cartographie du processus', 'Tester la nouvelle procédure pendant deux semaines', 'Partager votre retour au binôme pilote'],
    savoir: 'Les résultats de chaque chantier sont présentés en comité de direction.',
    livrables: 'Retour d’expérience',
    ressources: ['Liste des chantiers', 'Méthode de cartographie']
  },
  {
    id: 'env-circulaire', cats: ['Environnement', 'Innovation'], titre: 'Je participe à la mise en place de projets d’économie circulaire',
    duree: '8h', briqs: 12, inscrits: 3, jours: 386, valide: ['Super manager', 'Direction métier'],
    contexte: 'Depuis 2022, le groupe déploie une politique d’économie circulaire organisée en six axes. Elle va de la biodiversité et des écosystèmes nourriciers à la mixité sociale et l’insertion, en passant par les mobilités partagées, la résilience alimentaire et la lutte contre le gaspillage, le verdissement des chaînes de valeur et les activités culturelles.',
    objectifs: ['Construire des actions concrètes avec d’autres acteurs du territoire', 'Définir des indicateurs d’impact mesurables'],
    actions: ['Choisir l’axe sur lequel vous souhaitez agir', 'Rencontrer un acteur partenaire du territoire', 'Co-écrire une fiche projet', 'Proposer deux indicateurs d’impact'],
    savoir: 'Les actions de groupe sont définies par la communication interne.',
    livrables: 'Aucun livrable spécifique demandé',
    ressources: ['Entreprises locales partenaires', 'Projets des acteurs partenaires', 'Boîte à outils de l’impact', 'Rapport RSE']
  },
  {
    id: 'perf-simplif', cats: ['Performance'], titre: 'Identifier un levier de simplification', deck: true,
    resume: 'Je propose une solution pour simplifier un process, un outil ou une réunion chronophage.',
    duree: '2h', briqs: 12, inscrits: 12, jours: 30, valide: ['Manager direct'],
    contexte: 'Les équipes passent une part importante de leur temps sur des tâches à faible valeur ajoutée. Les pistes de simplification les plus utiles viennent de celles et ceux qui pratiquent le processus au quotidien.',
    objectifs: ['Repérer un irritant précis', 'Proposer une solution chiffrée en temps gagné'],
    actions: ['Décrire l’irritant en quelques lignes', 'Estimer le temps perdu par semaine', 'Proposer une solution testable', 'Présenter la proposition à votre manager (15 min)'],
    savoir: 'Les propositions validées sont suivies dans le programme de simplification.',
    livrables: 'Fiche de proposition',
    ressources: ['Modèle de fiche simplification', 'Exemples de simplifications réussies']
  },
  {
    id: 'savoir-transmettre', cats: ['Partage des savoirs'], titre: 'Transmettre une compétence stratégique', deck: true,
    resume: 'Je réalise un tutoriel ou une démonstration sur une pratique métier à forte valeur ajoutée.',
    duree: '5h', briqs: 20, inscrits: 4, jours: 45, valide: ['Référent métier'],
    contexte: 'Une partie des savoir-faire clés repose sur quelques personnes. Les départs en retraite et les mobilités internes rendent leur transmission prioritaire.',
    objectifs: ['Formaliser une pratique métier', 'La rendre accessible à un nouvel arrivant'],
    actions: ['Choisir la pratique à transmettre avec votre référent', 'Préparer le tutoriel (vidéo, fiche ou démonstration)', 'Tester le tutoriel avec un collègue', 'Publier le tutoriel dans la base de connaissances'],
    savoir: 'Le référent métier relit le tutoriel avant publication.',
    livrables: 'Tutoriel publié',
    ressources: ['Modèle de tutoriel', 'Base de connaissances']
  },
  {
    id: 'com-reussite', cats: ['Développement commercial'], titre: 'Partager une réussite client', deck: true,
    resume: 'Je documente une expérience client réussie pour qu’elle puisse être reprise par d’autres équipes.',
    duree: '3h', briqs: 16, inscrits: 5, jours: 40, valide: ['Direction commerciale'],
    contexte: 'Une réussite client reste souvent connue de la seule équipe qui l’a portée. Documentée, elle sert d’argumentaire aux autres équipes et inspire de nouvelles approches.',
    objectifs: ['Documenter un cas client réussi', 'Rendre l’approche réutilisable par d’autres équipes'],
    actions: ['Choisir le cas et obtenir l’accord du client si besoin', 'Rédiger le cas avec la trame proposée', 'Relire le cas avec votre manager', 'Présenter le cas lors d’une réunion commerciale'],
    savoir: 'Les cas publiés à l’externe passent par la direction de la communication.',
    livrables: 'Fiche cas client',
    ressources: ['Trame de cas client', 'Exemples de cas publiés']
  },
  {
    id: 'rh-parrain', cats: ['RH / Management'], tag: 'Intégration', titre: 'Je parraine un nouvel arrivant', deck: true,
    resume: 'J’accompagne une recrue pendant ses 30 premiers jours, avec un point par semaine et une présentation des réseaux internes.',
    duree: '6h', briqs: 20, inscrits: 2, jours: 30, valide: ['Direction des ressources humaines', 'Manager de la recrue'],
    contexte: 'Les premières semaines conditionnent l’intégration d’une recrue. Un parrain hors de son équipe lui ouvre les réseaux internes plus vite que le seul parcours d’accueil.',
    objectifs: ['Faciliter l’intégration d’une recrue', 'Lui présenter les réseaux internes utiles à son poste'],
    actions: ['Rencontrer la recrue dès sa première semaine', 'Faire un point chaque semaine pendant un mois', 'Présenter trois contacts clés hors de son service', 'Remplir le bilan de parrainage avec la recrue'],
    savoir: 'Le parrainage dure 30 jours et peut être prolongé à la demande de la recrue.',
    livrables: 'Bilan de parrainage',
    ressources: ['Guide du parrain', 'Livret d’accueil']
  },
  {
    id: 'savoir-relier', cats: ['Partage des savoirs'], tag: 'Partage de pratiques', titre: 'Je relie deux équipes', deck: true,
    resume: 'Je documente une pratique qui fonctionne dans mon équipe, mon site ou mon pays, pour qu’une autre entité puisse la reprendre.',
    duree: '4h', briqs: 16, inscrits: 6, jours: 55, valide: ['Managers des deux équipes'],
    contexte: 'Une bonne pratique d’une équipe, d’un site ou d’un pays reste souvent locale. Mettre deux équipes en relation permet de la reprendre sans repartir de zéro.',
    objectifs: ['Documenter une pratique qui fonctionne', 'Organiser sa reprise par une autre entité'],
    actions: ['Décrire la pratique et ses résultats', 'Identifier une équipe intéressée', 'Organiser un échange entre les deux équipes', 'Suivre la mise en place pendant un mois'],
    savoir: 'La fiche pratique rejoint la base de connaissances une fois la mission validée.',
    livrables: 'Fiche pratique',
    ressources: ['Modèle de fiche pratique', 'Annuaire des équipes']
  },
  {
    id: 'rse-asso', cats: ['RSE et mécénat'], titre: 'Je porte un projet associatif', deck: true,
    resume: 'Je présente une association à la fondation ou au comité RSE de l’entreprise, puis j’accompagne le projet retenu.',
    duree: '5h', briqs: 16, inscrits: 4, jours: 65, valide: ['Comité RSE'],
    contexte: 'La fondation de l’entreprise soutient chaque année des projets associatifs proposés par les collaborateurs.',
    objectifs: ['Présenter une association et son projet', 'Accompagner le projet retenu'],
    actions: ['Remplir le dossier de candidature', 'Présenter le projet au comité RSE', 'Organiser une rencontre entre l’association et vos collègues', 'Partager le bilan du projet'],
    savoir: 'Le comité RSE se réunit chaque trimestre.',
    livrables: 'Dossier de candidature',
    ressources: ['Règlement de la fondation', 'Projets soutenus l’an dernier']
  }
];

window.REWARDS = [
  { id: 'r-culture', cat: 'Évènement', type: 'Individuelle', briqs: 50, titre: 'Une invitation pour 2 personnes à un événement culturel',
    desc: 'Deux places pour un concert, un spectacle ou une exposition de la programmation partenaire, au choix.' },
  { id: 'r-codir', cat: 'Évènement', type: 'Individuelle', briqs: 60, palier: 150, limite: '2 places par trimestre', titre: 'Une place au CODIR pendant 2 semaines',
    desc: 'Vous assistez aux comités de direction pendant deux semaines, en observateur. La Direction Générale vous présente les dossiers en cours et échange avec vous à l’issue de chaque séance.' },
  { id: 'r-mecenat', cat: 'Projet RSE', type: 'Collective', briqs: 120, titre: 'L’action de mécénat de mon choix (voir catalogue) financée par l’entreprise',
    desc: 'L’entreprise finance l’action du catalogue de mécénat choisie par l’équipe.' },
  { id: 'r-arbres', cat: 'Projet RSE', type: 'Collective', briqs: 60, titre: '10 arbres plantés par l’entreprise',
    desc: 'L’entreprise plante 10 arbres avec un partenaire de reforestation. L’équipe reçoit la localisation de la parcelle.' },
  { id: 'r-ecran', cat: 'Matériel', type: 'Collective', briqs: 300, titre: 'Un téléviseur écran tactile pour mon équipe',
    desc: 'Un écran tactile pour les réunions et les ateliers de l’équipe, installé dans l’espace de votre choix.' },
  { id: 'r-portrait', cat: 'Distinction honorifique', type: 'Individuelle', briqs: 40, titre: 'Mon portrait dans le hall de l’entreprise pendant 6 mois',
    desc: 'Votre portrait et une phrase sur votre engagement sont affichés dans le hall d’accueil pendant six mois.' },
  { id: 'r-atelier', cat: 'Activité', type: 'Collective', briqs: 300, titre: 'Une activité créative avec toute mon équipe (20 personnes)',
    desc: 'Une demi-journée d’atelier créatif pour toute l’équipe, encadrée par un intervenant.' }
];

/* ce que montre chaque écran, relié aux leviers comportementaux du site */
/* paliers de progression, calculés sur le total de briqs gagnées (le total ne baisse jamais) */
window.PALIERS = [
  { nom: 'Contributeur', seuil: 0 },
  { nom: 'Engagé', seuil: 50 },
  { nom: 'Ambassadeur', seuil: 150 }
];

window.LEVIERS = {
  accueil: ['visibilite', 'Visibilité des opportunités', 'Une page d’accueil qui rend tous les défis accessibles et compréhensibles.'],
  missions: ['appartenance', 'Sentiment d’appartenance', 'Des défis directement reliés aux enjeux de l’entreprise.'],
  mission: ['action', 'Passage à l’action', 'Une liste simple et concrète pour chaque défi, qui facilite le premier pas.'],
  rewards: ['reconnaissance', 'Reconnaissance', 'Des récompenses qui valorisent l’engagement individuel et collectif.'],
  reward: ['emulation', 'Émulation collective', 'Des rewards collectifs que l’équipe finance ensemble avec ses briqs.'],
  profil: ['progression', 'Sentiment de progression', 'Un profil individuel pour suivre les missions réalisées.'],
  manager: ['gamification', 'Montée en compétence', 'Des défis structurés et validés par des référents métier.'],
  comment: ['recurrence', 'Récurrence', 'Des briqs accumulées qui matérialisent l’investissement dans la durée.']
};
