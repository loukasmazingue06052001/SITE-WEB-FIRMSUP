// Pages par secteur et pages comparatives (étape 3 du plan SEO/GEO).
// Règles : vocabulaire valorisant, aucun chiffre externe non sourcé, aucun concurrent nommé ni dénigré.

export type PageSecteur = {
  slug: string
  nom: string
  titreSeo: string
  descriptionSeo: string
  titre: string
  intro: string
  situations: { titre: string; texte: string; assistants: string[] }[]
  questions: { q: string; r: string }[]
}

export const SECTEURS: PageSecteur[] = [
  {
    slug: "industrie",
    nom: "Industrie et sous-traitance",
    titreSeo: "Sous-traitance industrielle : relance des devis et ADV",
    descriptionSeo:
      "Pour les sous-traitants industriels : chaque devis relancé, demandes de prix préparées, accusés de réception suivis, portails acheteurs surveillés. Firms'up s'adapte à votre ERP.",
    titre: "Pour les sous-traitants industriels qui chiffrent beaucoup.",
    intro:
      "Mécanique, usinage, tôlerie, plasturgie, électronique : vous chiffrez des dizaines de demandes chaque mois, avec des plans, des quantités et des délais différents. Firms'up suit chaque devis, prépare le chiffrage et tient l'administration des ventes à jour.",
    situations: [
      { titre: "Des demandes de prix sur plans", texte: "Hugo lit la demande, prépare la fiche de pré-chiffrage et retrouve les prix déjà faits pour la même référence.", assistants: ["hugo", "paul"] },
      { titre: "Des devis qui restent sans réponse", texte: "Léa relance chaque devis à 3, 7 et 14 jours, dans le ton de vos acheteurs, et s'arrête dès que le client répond.", assistants: ["lea"] },
      { titre: "Des donneurs d'ordre qui ralentissent", texte: "Max repère un client régulier qui commande moins et prépare la reprise de contact.", assistants: ["max"] },
      { titre: "Des accusés de réception à suivre", texte: "Paul rattache chaque accusé de réception à l'affaire, avec la date promise. Inès prévient le client d'un retard.", assistants: ["paul", "ines"] },
    ],
    questions: [
      { q: "Firms'up fonctionne-t-il avec notre ERP industriel ?", r: "Oui. Nous nous branchons sur votre ERP par connexion directe quand elle existe, par export sinon. Votre ERP n'est pas modifié." },
      { q: "Nos acheteurs passent par des portails.", r: "Les portails acheteurs sont surveillés et les échéances de consultation signalées, pour ne plus en laisser passer." },
    ],
  },
  {
    slug: "batiment",
    nom: "Bâtiment et second œuvre",
    titreSeo: "Entreprises du bâtiment : relance des devis et des factures",
    descriptionSeo:
      "Pour les entreprises du bâtiment : devis relancés, rendez-vous préparés, acomptes et situations suivis, factures relancées sans gêne. Firms'up se branche sur votre logiciel de devis.",
    titre: "Pour les entreprises du bâtiment qui vivent de leurs devis.",
    intro:
      "Électricité, plomberie, menuiserie, couverture, aménagement : les devis partent le soir, les relances attendent, et les acomptes se perdent entre deux chantiers. Firms'up suit tout cela pendant que vos équipes sont sur le terrain.",
    situations: [
      { titre: "Des devis envoyés après le chantier", texte: "Léa relance chaque devis au bon moment, même quand l'équipe est sur un chantier toute la semaine.", assistants: ["lea"] },
      { titre: "Des visites à préparer", texte: "Jules envoie la veille une note avec l'historique du client, les devis ouverts et les points d'attention.", assistants: ["jules"] },
      { titre: "Des acomptes et des situations à encaisser", texte: "Victor rappelle les acomptes non payés et relance les factures avant et après l'échéance.", assistants: ["victor"] },
      { titre: "Des avis clients à obtenir", texte: "Sarah demande un avis à chaque client satisfait. Camille prépare les réponses aux avis Google.", assistants: ["sarah", "camille"] },
    ],
    questions: [
      { q: "Nous utilisons un logiciel de devis du bâtiment.", r: "Firms'up lit vos devis et vos factures dans votre logiciel actuel, sans le modifier. Les factures restent émises par votre logiciel." },
      { q: "Nos clients sont des particuliers et des professionnels.", r: "Les assistants sont réglés sur chaque type de client : délais de relance, ton des messages et interlocuteurs." },
    ],
  },
  {
    slug: "negoce",
    nom: "Négoce et distribution",
    titreSeo: "Négoce et distribution : clients dormants et relance des devis",
    descriptionSeo:
      "Pour le négoce B2B : clients qui ralentissent repérés, devis relancés, commandes saisies, questions sur les délais traitées. Firms'up rend du temps à vos commerciaux sédentaires.",
    titre: "Pour les négociants qui suivent des centaines de clients.",
    intro:
      "Quand le portefeuille compte des centaines de comptes, personne ne voit un client qui commande un peu moins chaque mois. Firms'up surveille chaque compte, relance les devis et saisit les commandes reçues.",
    situations: [
      { titre: "Des clients qui commandent moins", texte: "Max compare le rythme de commande de chaque client et alerte dès qu'un compte ralentit, les plus rentables d'abord.", assistants: ["max"] },
      { titre: "Des commandes reçues par e-mail", texte: "Paul extrait les lignes de commande. Votre équipe relit seulement les points incertains.", assistants: ["paul"] },
      { titre: "Des questions sur les délais", texte: "Inès prépare la réponse avec la date promise, avant que le client ne rappelle.", assistants: ["ines"] },
      { titre: "Des devis à relancer", texte: "Léa relance chaque devis ouvert, jusqu'à une réponse.", assistants: ["lea"] },
    ],
    questions: [
      { q: "Nous avons beaucoup de petites commandes.", r: "C'est là que la saisie coûte le plus. Les assistants sont réglés sur vos formats de commande pendant la mise en place." },
      { q: "Nos commerciaux ont déjà un CRM.", r: "Firms'up lit votre CRM sans le modifier. Le cockpit sert à valider et à appeler les bons clients au bon moment." },
    ],
  },
  {
    slug: "services",
    nom: "Services aux entreprises",
    titreSeo: "Services B2B : propositions commerciales suivies, factures payées",
    descriptionSeo:
      "Pour les entreprises de services B2B : propositions relancées, prospects suivis, rendez-vous préparés, factures encaissées à temps. Firms'up s'adapte à votre cycle de vente.",
    titre: "Pour les entreprises de services qui vendent sur proposition.",
    intro:
      "Maintenance, nettoyage, sécurité, transport, ingénierie, conseil : chaque contrat passe par une proposition, souvent longue à signer. Firms'up suit chaque proposition et chaque prospect jusqu'à la décision.",
    situations: [
      { titre: "Des propositions en attente", texte: "Léa relance chaque proposition à 3, 7 et 14 jours, puis vous propose d'appeler.", assistants: ["lea"] },
      { titre: "Des prospects pas prêts aujourd'hui", texte: "Nina les suit dans la durée et vous indique quand les rappeler.", assistants: ["nina"] },
      { titre: "Des renouvellements de contrat", texte: "Sarah prépare le point avec le client avant l'échéance du contrat.", assistants: ["sarah"] },
      { titre: "Des factures récurrentes", texte: "Victor suit chaque échéance et relance au bon moment, sans gêner la relation.", assistants: ["victor"] },
    ],
    questions: [
      { q: "Notre cycle de vente dure plusieurs mois.", r: "Les délais de relance sont réglés sur votre cycle. Nina garde le contact avec les prospects jusqu'au bon moment." },
      { q: "Nous signons des contrats annuels.", r: "Les échéances de renouvellement sont suivies et préparées à l'avance." },
    ],
  },
]

export type PageComparatif = {
  slug: string
  alternative: string
  titreSeo: string
  descriptionSeo: string
  titre: string
  intro: string
  lignes: { critere: string; firmsup: string; autre: string }[]
  quandAutre: string
  conclusion: string
}

export const COMPARATIFS: PageComparatif[] = [
  {
    slug: "embaucher-une-adv",
    alternative: "Embaucher à l'administration des ventes",
    titreSeo: "Firms'up ou embaucher une ADV : comparatif pour une PME",
    descriptionSeo:
      "Embaucher une personne à l'administration des ventes ou équiper l'équipe actuelle de Firms'up : coût, délai, disponibilité, suivi. Le comparatif pour décider.",
    titre: "Firms'up ou une embauche à l'administration des ventes ?",
    intro:
      "Quand les relances et la saisie débordent, le premier réflexe est d'embaucher. C'est parfois la bonne réponse. Voici comment comparer les deux, sur des critères concrets.",
    lignes: [
      { critere: "Délai pour démarrer", firmsup: "Premiers résultats 7 jours après vos exports", autre: "Recrutement puis formation, souvent plusieurs mois" },
      { critere: "Coût", firmsup: "Prix par utilisateur affiché, mise en place une fois", autre: "Salaire chargé, recrutement, poste de travail" },
      { critere: "Disponibilité", firmsup: "Chaque jour ouvré, sans congés ni absences", autre: "Congés, absences, départ possible" },
      { critere: "Volume", firmsup: "Chaque devis et chaque facture, quel que soit le volume", autre: "Limité par le temps disponible" },
      { critere: "Relation client", firmsup: "Préparée par les assistants, tenue par votre équipe", autre: "Tenue par la personne embauchée" },
      { critere: "Mesure du résultat", firmsup: "Onglet Apport de valeur, groupe témoin à 90 jours", autre: "À construire" },
    ],
    quandAutre: "Une embauche reste le bon choix si le besoin porte surtout sur la relation humaine, le téléphone ou des arbitrages complexes.",
    conclusion: "Les deux se combinent : Firms'up retire la saisie et les relances répétitives, et la personne déjà en poste se consacre à vos clients.",
  },
  {
    slug: "logiciel-de-relance",
    alternative: "Un logiciel de relance",
    titreSeo: "Firms'up ou un logiciel de relance de devis et factures",
    descriptionSeo:
      "Logiciel de relance automatique ou équipe d'assistants spécialisés : différence de périmètre, de mise en place et de résultat. Le comparatif Firms'up.",
    titre: "Firms'up ou un logiciel de relance ?",
    intro:
      "Un logiciel de relance envoie des rappels selon un calendrier. Firms'up couvre toute la chaîne commerciale, de la demande entrante à l'encaissement, et se règle sur vos process.",
    lignes: [
      { critere: "Périmètre", firmsup: "Devis, clients dormants, documents, rendez-vous, factures, assistance", autre: "Le plus souvent, les relances de factures ou de devis" },
      { critere: "Mise en place", firmsup: "Faite pour vous, après un diagnostic de vos process", autre: "À configurer soi-même" },
      { critere: "Messages", firmsup: "Rédigés dans votre ton, à partir de l'affaire réelle", autre: "Modèles fixes" },
      { critere: "Arrêt automatique", firmsup: "Dès que le client répond, commande ou conteste", autre: "Selon les réglages" },
      { critere: "Validation", firmsup: "Votre équipe valide chaque envoi pendant le rodage", autre: "Envoi automatique" },
      { critere: "Accompagnement", firmsup: "Formation par poste, revue de valeur chaque trimestre", autre: "Assistance de l'éditeur" },
    ],
    quandAutre: "Un logiciel de relance suffit si votre seul besoin est d'envoyer des rappels de factures, sans adaptation à vos process.",
    conclusion: "Firms'up commence par le pack Relance si vous voulez démarrer simplement, puis s'étend au reste de la chaîne.",
  },
  {
    slug: "employe-ia",
    alternative: "Un employé IA généraliste",
    titreSeo: "Firms'up ou un employé IA généraliste pour sa PME",
    descriptionSeo:
      "Employé IA généraliste à configurer soi-même ou assistants spécialisés du processus commercial, réglés sur vos process : le comparatif pour une PME qui vend sur devis.",
    titre: "Firms'up ou un employé IA généraliste ?",
    intro:
      "Les employés IA généralistes savent tout faire un peu, à condition de les configurer. Firms'up est une équipe spécialisée dans le processus commercial des PME qui vendent sur devis, mise en place pour vous.",
    lignes: [
      { critere: "Spécialité", firmsup: "Le processus commercial, de la demande à l'encaissement", autre: "Tâches générales, à définir par vous" },
      { critere: "Configuration", firmsup: "Faite pour vous, après un diagnostic de vos process", autre: "À faire soi-même" },
      { critere: "Branchement", firmsup: "Sur votre logiciel de gestion et votre messagerie, en lecture", autre: "Selon les connecteurs disponibles" },
      { critere: "Contrôle", firmsup: "Rien d'irréversible sans validation humaine", autre: "Selon les réglages" },
      { critere: "Mesure", firmsup: "Temps et marge comptés par assistant, groupe témoin à 90 jours", autre: "À construire" },
      { critere: "Accompagnement", firmsup: "Une équipe française, revue de valeur chaque trimestre", autre: "Variable" },
    ],
    quandAutre: "Un employé IA généraliste convient si vous avez le temps de le configurer et des besoins éloignés du processus commercial.",
    conclusion: "Firms'up s'adresse aux dirigeants qui veulent un résultat mesuré sur leurs devis et leurs factures, sans projet informatique à mener.",
  },
]
