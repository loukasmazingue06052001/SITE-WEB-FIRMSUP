// Articles de la page /ressources. Le fond vient des réponses de Loukas (entretien du 18/12/2026).
// Aucun chiffre externe non sourcé. Les cas sont fictifs et marqués comme tels.

export type Bloc =
  | { type: "p"; texte: string }
  | { type: "liste"; items: string[] }
  | { type: "etapes"; libelle?: string; items: { titre: string; texte: string }[] }
  | { type: "cas"; entreprise: string; avant: string; apres: string }

export type Article = {
  slug: string
  assistant: { slug: string; prenom: string; poste: string } // assistant présenté en fin d'article
  sources?: { nom: string; url: string }[]
  titre: string
  titreSeo: string
  descriptionSeo: string
  resume: string
  date: string // AAAA-MM-JJ
  lecture: string
  auteur: string
  enBref: string[]
  sections: { titre: string; blocs: Bloc[] }[]
  questions: { q: string; r: string }[]
}

export const ARTICLES: Article[] = [
  {
    slug: "adv-plus-de-commandes-sans-recruter",
    assistant: { slug: "paul", prenom: "Paul", poste: "documents" },
    titre: "Absorber plus de commandes sans recruter à l'administration des ventes",
    titreSeo: "Administration des ventes débordée : absorber plus de commandes sans recruter",
    descriptionSeo:
      "Avant de recruter un second poste à l'administration des ventes, mesurez une semaine de travail, supprimez ce qui ne sert pas, simplifiez le reste et prévenez les appels au lieu de les subir. La méthode en cinq étapes.",
    resume:
      "Les commandes augmentent, l'administration des ventes ne suit plus, et le premier réflexe est de recruter. Mais une bonne partie du temps de ce poste part dans des tâches qui peuvent disparaître ou être simplifiées. Voici comment le vérifier en une semaine, et dégager de la capacité avant d'embaucher.",
    date: "2026-12-31",
    lecture: "6 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Mesurez d'abord une semaine de travail réel du poste, tâche par tâche. Les surprises sont fréquentes.",
      "Appliquez l'ordre suivant : questionner, supprimer, simplifier, accélérer, puis seulement automatiser.",
      "Les appels « où en est ma commande ? » se réduisent en prévenant le client avant qu'il appelle.",
      "Recruter reste la bonne réponse quand le temps restant, une fois le travail inutile retiré, dépasse vraiment la capacité du poste.",
    ],
    sections: [
      {
        titre: "Pourquoi le réflexe du recrutement coûte cher",
        blocs: [
          { type: "p", texte: "Quand l'administration des ventes est débordée, les signes sont connus : commandes saisies avec retard, accusés de réception qui tardent, clients qui appellent pour connaître leur date de livraison, heures supplémentaires en fin de mois. Le dirigeant pense à un second poste." },
          { type: "p", texte: "Recruter prend du temps et n'est pas garanti. Selon l'enquête Besoins en main-d'œuvre 2026 de France Travail, les employeurs jugeaient difficiles 43,8 % de leurs projets de recrutement. Une fois la personne trouvée, il faut encore la former à vos produits, à vos clients et à votre logiciel de gestion." },
          { type: "p", texte: "Surtout, un recrutement ajoute de la capacité sans changer la façon de travailler. Si une partie du temps du poste part dans des ressaisies et des réponses à des questions évitables, le second poste en héritera aussi." },
        ],
      },
      {
        titre: "La méthode en cinq étapes",
        blocs: [
          {
            type: "etapes",
            libelle: "Étape",
            items: [
              { titre: "Mesurer une semaine réelle", texte: "Pendant cinq jours, la personne note ce qu'elle fait par tranches de quinze minutes : saisie de commande, accusé de réception, appel client, relance fournisseur, correction de facture, recherche d'information. Une semaine ordinaire suffit, pas une semaine de fin d'exercice." },
              { titre: "Questionner chaque tâche", texte: "Pour chaque ligne, posez la question : pourquoi cette tâche existe-t-elle, et qui utilise ce qu'elle produit ? Un tableau de suivi tenu à la main que personne ne lit, une validation demandée par habitude, un double contrôle sur des commandes de faible montant." },
              { titre: "Supprimer ce qui ne sert pas", texte: "Ce qui n'a pas d'utilisateur s'arrête. C'est l'étape la plus rentable, et la plus souvent oubliée : il ne sert à rien d'accélérer une tâche qui ne devrait pas exister." },
              { titre: "Simplifier et accélérer le reste", texte: "Modèles d'accusé de réception et de réponse, une seule saisie au lieu de deux, relances fournisseurs regroupées une fois par jour plutôt qu'au fil de l'eau, informations rangées à un seul endroit." },
              { titre: "Automatiser en dernier", texte: "Une fois le travail allégé, ce qui reste de répétitif peut être confié à un outil. Automatiser une tâche mal conçue ne fait que produire des erreurs plus vite." },
            ],
          },
        ],
      },
      {
        titre: "Les trois gisements de temps les plus courants",
        blocs: [
          { type: "p", texte: "Dans les PME qui vendent sur devis, trois familles de tâches reviennent souvent en tête du relevé." },
          {
            type: "liste",
            items: [
              "La ressaisie. Une commande reçue en pièce jointe est recopiée à la main dans le logiciel de gestion, parfois dans un tableau en plus. Chaque ressaisie prend du temps et crée un risque d'erreur.",
              "Les questions des clients sur les délais. Chaque appel « où en est ma commande ? » interrompt le travail et demande une recherche. Prévenir le client dès qu'un retard est connu, avec une nouvelle date, supprime une partie de ces appels.",
              "La recherche d'informations. Date promise par le commercial, version du plan, conditions particulières du client : quand ces informations sont dispersées entre plusieurs boîtes e-mail, chaque réponse commence par une enquête.",
            ],
          },
          {
            type: "cas",
            entreprise: "Un fabricant de pièces plastiques de 35 salariés",
            avant: "L'assistante de l'administration des ventes fait des heures supplémentaires chaque fin de mois. Le dirigeant prépare une offre d'emploi. Le relevé d'une semaine montre qu'environ un tiers de son temps part en ressaisies et en réponses à des appels sur les délais.",
            apres: "Un modèle de message pour prévenir les clients des retards et la fin d'un tableau de suivi tenu en double suffisent à passer la période chargée sans heures supplémentaires. Le recrutement est reporté et réexaminé six mois plus tard, chiffres en main.",
          },
        ],
      },
      {
        titre: "Du temps gagné au chiffre d'affaires",
        blocs: [
          { type: "p", texte: "Le temps libéré à l'administration des ventes a une valeur directe. C'est de la capacité pour traiter plus de commandes avec la même équipe, des accusés de réception envoyés le jour même, des clients prévenus avant de s'impatienter. Pour une PME de 20 à 50 salariés, notre modèle de calcul retient environ 11 h 48 rendues par semaine sur ce poste dans le scénario moyen, avec une fourchette de 4 h 36 à 18 h 30 selon l'organisation de départ. Le détail de la méthode figure sur notre page consacrée à l'administration des ventes." },
          { type: "p", texte: "Le chiffre qui compte reste le vôtre : le relevé d'une semaine vous dit combien d'heures partent dans des tâches à supprimer ou à simplifier, et donc combien de commandes supplémentaires votre équipe actuelle peut absorber." },
        ],
      },
      {
        titre: "Quand recruter quand même",
        blocs: [
          { type: "p", texte: "La méthode ne remplace pas un recrutement nécessaire. Si, une fois les tâches inutiles retirées et le reste simplifié, la charge dépasse encore durablement la capacité du poste, il faut renforcer l'équipe. La différence est que vous recrutez pour un poste allégé, mieux décrit, et que la nouvelle personne apprend une organisation déjà propre." },
        ],
      },
      {
        titre: "Ce que vous pouvez lancer dès lundi",
        blocs: [
          {
            type: "liste",
            items: [
              "Préparez une grille de relevé par tranches de quinze minutes, avec les cinq ou six familles de tâches du poste.",
              "Expliquez à la personne concernée que le but est d'alléger son travail, pas de la contrôler.",
              "À la fin de la semaine, classez chaque tâche : à supprimer, à simplifier, à garder telle quelle.",
              "Rédigez un modèle de message pour prévenir un client d'un retard, avec la nouvelle date.",
              "Refaites le relevé un mois plus tard pour mesurer le temps réellement gagné.",
            ],
          },
          { type: "p", texte: "C'est une partie de ce travail que Paul, notre assistant des documents, prend en charge à l'administration des ventes. Il lit les commandes, bons de livraison et certificats reçus, en extrait les champs utiles et les présente pour vérification, sans ressaisie. Il ne modifie jamais un document d'origine et ne crée jamais de facture." },
        ],
      },
    ],
    questions: [
      { q: "Comment soulager une administration des ventes débordée sans recruter ?", r: "En mesurant une semaine de travail réel, en supprimant les tâches sans utilité, en simplifiant le reste (modèles, saisie unique, relances regroupées) et en prévenant les clients des retards avant qu'ils appellent. L'automatisation vient en dernier." },
      { q: "Comment savoir s'il faut recruter à l'administration des ventes ?", r: "Quand la charge dépasse encore durablement la capacité du poste une fois les tâches inutiles retirées et les autres simplifiées. Le relevé d'une semaine donne la réponse chiffrée." },
      { q: "Quelles tâches font perdre le plus de temps à l'administration des ventes ?", r: "Le plus souvent : la ressaisie des commandes reçues, les appels des clients sur les délais et la recherche d'informations dispersées entre plusieurs boîtes e-mail." },
      { q: "Faut-il automatiser l'administration des ventes ?", r: "Oui, mais en dernier : après avoir supprimé et simplifié. Automatiser une tâche mal conçue reproduit ses défauts plus vite." },
    ],
    sources: [
      { nom: "France Travail, enquête Besoins en main-d'œuvre 2026", url: "https://www.francetravail.fr/candidat/decouvrir-le-marche-du-travail/besoins-en-main-doeuvre.html" },
      { nom: "Firms'up, heures rendues à l'administration des ventes : méthode de calcul", url: "https://www.firmsup.fr/postes/adv" },
    ],
  },
  {
    slug: "mesurer-satisfaction-client",
    assistant: { slug: "sarah", prenom: "Sarah", poste: "accueil et fidélisation" },
    titre: "Mesurer la satisfaction client après une livraison : deux questions, et un appel",
    titreSeo: "Mesurer la satisfaction client en PME : deux questions suffisent",
    descriptionSeo:
      "Une note de 0 à 10, une question ouverte, envoyées une semaine après la livraison. Puis un appel le jour même pour chaque note basse. La méthode simple pour repérer les clients à risque avant qu'ils partent.",
    resume:
      "Les questionnaires de satisfaction longs restent sans réponse, et les réponses obtenues dorment dans un tableur. Une PME qui vend sur devis a besoin d'autre chose : savoir vite quel client est déçu, et pourquoi, pour le rappeler avant qu'il ne consulte un concurrent. Voici une méthode en deux questions.",
    date: "2026-12-30",
    lecture: "5 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Deux questions suffisent : une note de 0 à 10, et « qu'est-ce qui justifie cette note ? ».",
      "Le message part une semaine après la livraison ou la fin du chantier, envoyé au nom de la personne qui suit le client.",
      "La valeur de la mesure est dans ce qui suit : chaque note de 6 ou moins entraîne un appel le jour même.",
      "La note sert à repérer les clients à risque. Elle ne remplace ni le chiffre d'affaires ni les réclamations comme indicateurs.",
    ],
    sections: [
      {
        titre: "Pourquoi les questionnaires de satisfaction ne servent à rien",
        blocs: [
          { type: "p", texte: "Le questionnaire classique compte quinze questions, arrive une fois par an et mesure une moyenne. Les clients qui répondent sont souvent les plus satisfaits ou les plus en colère. Les résultats sont présentés en réunion des semaines plus tard, quand plus personne ne peut agir sur la livraison concernée." },
          { type: "p", texte: "Dans une PME qui vend sur devis, chaque client compte. Ce qui est utile n'est pas une moyenne, c'est la liste des clients déçus cette semaine, avec la raison. Un client mécontent d'un délai qui reçoit un appel dans la journée garde une bonne image de l'entreprise. Le même client qui n'a aucune nouvelle consulte ailleurs pour la commande suivante." },
          {
            type: "cas",
            entreprise: "Un fabricant de menuiseries industrielles de 40 salariés",
            avant: "Un questionnaire de douze questions est envoyé chaque année en janvier à tous les clients. Une quinzaine répondent. Un client qui a reçu en octobre une livraison incomplète donne 3 sur 10. Personne ne le rappelle : le résultat est lu en mars, en moyenne.",
            apres: "Avec une question envoyée une semaine après la livraison d'octobre, la note de 3 serait arrivée le jour même, avec le motif. Un appel du chargé d'affaires aurait réglé la pièce manquante et évité que le client consulte un concurrent pour sa commande de printemps.",
          },
        ],
      },
      {
        titre: "Les deux questions, et le bon moment",
        blocs: [
          {
            type: "etapes",
            libelle: "Étape",
            items: [
              { titre: "Une semaine après la livraison : envoyer le message", texte: "Assez tôt pour que la livraison soit présente à l'esprit, assez tard pour que le client ait utilisé ou posé ce qu'il a reçu. Le message part au nom de la personne qui suit le client, pas d'une adresse générique." },
              { titre: "Première question : la note", texte: "« Sur une échelle de 0 à 10, dans quelle mesure recommanderiez-vous notre entreprise à un confrère ? » C'est la question du Net Promoter Score. Vous pouvez aussi demander « êtes-vous satisfait de cette commande ? » sur la même échelle. L'essentiel est de garder la même question dans le temps." },
              { titre: "Deuxième question : la raison", texte: "« Qu'est-ce qui justifie cette note ? » C'est la réponse la plus utile. Elle vous dit sur quoi agir : délai, qualité, prix, contact, facturation." },
            ],
          },
          { type: "p", texte: "Pas de troisième question. Chaque question ajoutée fait baisser le nombre de réponses, et vous n'aurez pas le temps de traiter les réponses à quinze questions chaque semaine." },
        ],
      },
      {
        titre: "Ce qu'il faut faire de chaque réponse",
        blocs: [
          { type: "p", texte: "La mesure ne vaut que par ce qui la suit. Fixez à l'avance ce que déclenche chaque niveau de note, et qui s'en charge." },
          {
            type: "liste",
            items: [
              "De 0 à 6 : un appel le jour même par le responsable du client. L'objectif est de comprendre et de proposer une solution, pas de se justifier. Notez le motif et ce qui a été convenu.",
              "7 ou 8 : un message de remerciement. Si la raison donnée signale un point à améliorer, transmettez-la au service concerné.",
              "9 ou 10 : un message de remerciement personnel. C'est le bon moment pour demander si le client accepterait de recommander l'entreprise à un confrère.",
              "Une fois par mois, regroupez les motifs des notes basses. Le même motif qui revient (délai, emballage, facture erronée) désigne le problème à régler en priorité.",
              "Pas de réponse : ne relancez pas plus d'une fois. Le silence n'est pas un signal fiable dans un sens ou dans l'autre.",
            ],
          },
        ],
      },
      {
        titre: "Ce que la note dit, et ce qu'elle ne dit pas",
        blocs: [
          { type: "p", texte: "Le Net Promoter Score a été présenté en 2003 dans la Harvard Business Review par Frederick Reichheld, de Bain, comme lié à la croissance des entreprises. Une étude publiée en 2007 dans le Journal of Marketing a contesté ce point : sur les données examinées, il ne prédisait pas mieux la croissance que d'autres mesures de satisfaction." },
          { type: "p", texte: "La conclusion pratique pour une PME est simple. La note n'est pas un indicateur de performance à suivre à la décimale près. C'est un outil de détection : elle signale rapidement quel client est déçu et pourquoi. Le chiffre d'affaires par client, les réclamations et les clients qui cessent de commander restent les indicateurs qui comptent." },
        ],
      },
      {
        titre: "Ce que vous pouvez mettre en place dès la semaine prochaine",
        blocs: [
          {
            type: "liste",
            items: [
              "Rédigez le message avec les deux questions, et un lien vers un formulaire gratuit ou une simple réponse par e-mail.",
              "Chaque lundi, sortez la liste des livraisons de la semaine précédente et envoyez le message aux clients concernés.",
              "Nommez qui appelle en cas de note de 6 ou moins, et dans quel délai.",
              "Tenez un tableau simple : client, date, note, motif, action menée.",
              "Faites le point des motifs chaque mois avec la production et l'administration des ventes.",
            ],
          },
          { type: "p", texte: "C'est ce travail que Sarah, notre assistante d'accueil et de fidélisation, fait après chaque livraison. Elle envoie la mesure de satisfaction, lit les réponses et signale chaque client à risque avec son motif, pour un rappel le jour même. Elle ne sollicite jamais un client mécontent pour autre chose que régler son problème, et chaque message d'accueil est validé par votre équipe." },
        ],
      },
    ],
    questions: [
      { q: "Comment mesurer la satisfaction client dans une PME ?", r: "Avec deux questions envoyées une semaine après chaque livraison : une note de 0 à 10 et la raison de cette note. Chaque note basse entraîne un appel le jour même." },
      { q: "Quand envoyer un questionnaire de satisfaction à un client professionnel ?", r: "Environ une semaine après la livraison ou la fin de la prestation, quand le client a pu utiliser ce qu'il a reçu, plutôt qu'une fois par an." },
      { q: "Que faire d'une mauvaise note de satisfaction ?", r: "Appeler le client le jour même, comprendre le motif et proposer une solution. Noter le motif, puis regrouper chaque mois les motifs qui reviennent." },
      { q: "Le Net Promoter Score est-il fiable ?", r: "Son lien avec la croissance est discuté par la recherche. Il reste utile comme outil de détection des clients déçus, à condition de lire la raison donnée et d'agir sur chaque note basse." },
    ],
    sources: [
      { nom: "Reichheld, « The One Number You Need to Grow », Harvard Business Review, 2003", url: "https://hbr.org/2003/12/the-one-number-you-need-to-grow" },
      { nom: "Keiningham, Cooil, Andreassen et Aksoy, « A Longitudinal Examination of Net Promoter and Firm Revenue Growth », Journal of Marketing, 2007", url: "https://www.ipsos.com/en-us/net-promoter-debate" },
    ],
  },
  {
    slug: "organiser-boite-mail-commune",
    assistant: { slug: "alex", prenom: "Alex", poste: "chef de bureau" },
    titre: "La boîte e-mail commune de l'entreprise : qui lit quoi, et quand",
    titreSeo: "Boîte e-mail commune en PME : comment l'organiser",
    descriptionSeo:
      "Six familles d'e-mails, un responsable par famille, deux passages par jour et une règle simple pour savoir qui a répondu. L'organisation d'une adresse contact@ sans changer d'outil.",
    resume:
      "L'adresse contact@ reçoit tout : demandes de devis, commandes, réclamations, factures de fournisseurs, sollicitations commerciales. Plusieurs personnes la lisent, et personne n'en est vraiment responsable. Voici comment l'organiser avec votre messagerie actuelle, sans acheter d'outil.",
    date: "2026-12-29",
    lecture: "5 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Une boîte lue par tout le monde n'est sous la responsabilité de personne. Chaque famille d'e-mails a un responsable nommé.",
      "Six familles suffisent dans une PME qui vend sur devis. Le tri se fait par un dossier ou une étiquette, pas par la mémoire.",
      "La boîte se traite à heures fixes, deux fois par jour, avec une remplaçante en cas d'absence.",
      "Un e-mail traité change d'état. Personne ne doit se demander si quelqu'un d'autre a déjà répondu.",
    ],
    sections: [
      {
        titre: "Le problème n'est pas le volume, c'est la responsabilité",
        blocs: [
          { type: "p", texte: "L'e-mail occupe une part importante du temps de travail. Une étude du McKinsey Global Institute publiée en 2012 estimait que les salariés américains dont le métier repose sur les échanges consacraient environ 28 % de leur semaine de travail à gérer leurs e-mails. Le chiffre est ancien et américain, mais il donne un ordre de grandeur." },
          { type: "p", texte: "Dans une PME, la boîte commune ajoute un problème particulier. Trois ou quatre personnes y ont accès. Chacune l'ouvre quand elle a un moment, lit ce qui la concerne et laisse le reste. Un e-mail lu par tout le monde paraît traité. Une réclamation reste sans réponse parce que chacun pense qu'un collègue s'en est chargé." },
          {
            type: "cas",
            entreprise: "Une entreprise de chaudronnerie de 28 salariés",
            avant: "L'adresse contact@ est lue par l'assistante, le dirigeant et deux commerciaux. Un client y signale un défaut sur une livraison. Le message est ouvert trois fois, puis oublié. Le client relance au bout de dix jours, directement auprès du dirigeant, sur un ton nettement plus froid.",
            apres: "Avec une famille « réclamations » confiée à une personne nommée, le message aurait été transmis le jour même au responsable qualité, et le client aurait reçu une réponse dans la journée.",
          },
        ],
      },
      {
        titre: "Six familles d'e-mails et leurs responsables",
        blocs: [
          { type: "p", texte: "La plupart des e-mails reçus par une PME qui vend sur devis entrent dans six familles. Créez un dossier ou une étiquette pour chacune dans votre messagerie, et nommez un responsable." },
          {
            type: "etapes",
            libelle: "Famille",
            items: [
              { titre: "Demandes de devis et nouveaux prospects", texte: "Responsable : le commercial de permanence ou le responsable commercial. Ce sont les e-mails les plus urgents : une demande qui attend perd de sa valeur d'heure en heure." },
              { titre: "Commandes et confirmations", texte: "Responsable : l'administration des ventes. Chaque commande est comparée au devis puis saisie dans le logiciel de gestion." },
              { titre: "Réclamations et questions de clients", texte: "Responsable : la personne chargée de l'assistance ou de la qualité. Une réclamation reçoit au moins un accusé de réception le jour même." },
              { titre: "Factures et relances de fournisseurs", texte: "Responsable : la comptabilité. Elles sont transférées ou classées directement, sans attendre." },
              { titre: "Administration et partenaires", texte: "Banque, assurances, organismes sociaux, expert-comptable. Responsable : le dirigeant ou la personne qui gère l'administratif." },
              { titre: "Sollicitations non demandées", texte: "Offres commerciales, lettres d'information, prospection reçue. Personne n'en est responsable : elles sont archivées sans réponse, ou désinscrites une fois pour toutes." },
            ],
          },
        ],
      },
      {
        titre: "Les règles qui évitent les oublis",
        blocs: [
          {
            type: "liste",
            items: [
              "Une personne trie la boîte à heures fixes, par exemple à 9 h et à 14 h. Une remplaçante est nommée pour les absences et les congés.",
              "Trier, c'est classer chaque e-mail dans sa famille et prévenir son responsable. Celui qui trie ne répond pas à la place du responsable.",
              "Un e-mail traité est classé ou marqué comme fait. Un e-mail qui reste dans la boîte de réception n'est pas traité.",
              "Le responsable qui répond met la boîte commune en copie ou répond depuis elle. Ses collègues voient que la réponse est partie.",
              "Un e-mail qui ne rentre dans aucune famille remonte au dirigeant. S'il en arrive souvent du même type, c'est qu'il manque une famille.",
              "Les messageries courantes permettent des règles de classement automatique. Utilisez-les pour les factures de fournisseurs et les lettres d'information, dont l'expéditeur est toujours le même.",
            ],
          },
        ],
      },
      {
        titre: "Ce que vous pouvez faire cette semaine",
        blocs: [
          {
            type: "liste",
            items: [
              "Comptez les e-mails reçus sur la boîte commune pendant une journée et rangez-les dans les six familles. Vous saurez où va le volume.",
              "Créez les six dossiers ou étiquettes dans votre messagerie.",
              "Écrivez sur une page qui est responsable de chaque famille, qui trie et à quelle heure, et qui remplace en cas d'absence. Envoyez-la à l'équipe.",
              "Videz la boîte de réception actuelle une première fois, en classant tout ce qui y traîne. Repérez les e-mails restés sans réponse.",
              "Au bout de deux semaines, faites le point : quels e-mails ont encore attendu, et pourquoi.",
            ],
          },
          { type: "p", texte: "C'est ce travail qu'Alex, notre chef de bureau, fait en continu. Il trie chaque e-mail entrant, le confie à l'assistant ou à la personne concernée et prépare chaque matin la liste des priorités de chacun. Alex n'écrit jamais à un client ni à un prospect : il organise, votre équipe répond." },
        ],
      },
    ],
    questions: [
      { q: "Comment organiser une boîte e-mail partagée en entreprise ?", r: "En classant les e-mails en quelques familles (demandes de devis, commandes, réclamations, factures de fournisseurs, administration, sollicitations), avec un responsable par famille, un tri à heures fixes et une règle claire pour marquer un e-mail comme traité." },
      { q: "Qui doit lire l'adresse contact@ d'une PME ?", r: "Une personne désignée qui la trie à heures fixes, avec une remplaçante. Les autres membres de l'équipe reçoivent les e-mails qui les concernent, sans avoir à parcourir toute la boîte." },
      { q: "Comment savoir si un collègue a déjà répondu à un e-mail de la boîte commune ?", r: "En répondant depuis la boîte commune ou en la mettant en copie, et en classant chaque e-mail traité. Un e-mail encore dans la boîte de réception est considéré comme non traité." },
      { q: "Faut-il un logiciel pour gérer une boîte e-mail commune ?", r: "Pas pour commencer. Des dossiers ou des étiquettes, des règles de classement automatique et une répartition écrite des responsabilités suffisent dans la plupart des PME." },
    ],
    sources: [
      { nom: "McKinsey Global Institute, « The social economy: Unlocking value and productivity through social technologies », 2012 (données américaines)", url: "https://www.mckinsey.com/industries/high-tech/our-insights/the-social-economy" },
    ],
  },
  {
    slug: "verifier-commande-client",
    assistant: { slug: "paul", prenom: "Paul", poste: "documents" },
    titre: "Commande reçue : les six points à comparer au devis avant de lancer la production",
    titreSeo: "Commande client : les points à vérifier avant de la lancer",
    descriptionSeo:
      "Référence, quantité, prix, délai, conditions de paiement, conditions générales du client : les six points à comparer entre la commande et le devis, puis l'accusé de réception qui fixe l'accord.",
    resume:
      "La commande du client ne reprend pas toujours le devis à l'identique. Une quantité arrondie, un ancien tarif, un délai raccourci ou des conditions d'achat glissées en bas de page : l'écart se découvre à la livraison ou à la facture. Voici les six points à comparer, et le message qui fixe l'accord avant de lancer quoi que ce soit.",
    date: "2026-12-28",
    lecture: "5 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Chaque commande se compare au devis, ligne à ligne, avant d'être saisie dans le logiciel de gestion.",
      "Six points suffisent : références, quantités, prix, délai, conditions de paiement, conditions générales du client.",
      "Un écart ne se corrige pas en silence. Il se signale au client par écrit, avant le lancement.",
      "L'accusé de réception de commande reprend ce qui a été convenu. Il sert de référence écrite en cas de désaccord.",
    ],
    sections: [
      {
        titre: "Pourquoi la commande diffère du devis",
        blocs: [
          { type: "p", texte: "Le client ne recopie pas votre devis. Son service achats saisit la commande dans son propre logiciel, avec ses propres références, parfois à partir d'une version précédente du devis. Le bon de commande arrive en pièce jointe, et la personne qui le reçoit chez vous le ressaisit dans votre logiciel de gestion." },
          { type: "p", texte: "Les écarts naissent à ces deux étapes. Ils passent inaperçus parce que la ressaisie se fait vite, souvent entre deux appels, et que personne ne compare la commande au devis. L'écart se découvre plus tard, quand il coûte le plus : à la livraison, quand le client refuse une quantité, ou à la facturation, quand il conteste un prix." },
          {
            type: "cas",
            entreprise: "Un atelier d'usinage de 30 salariés",
            avant: "Le devis porte sur 500 pièces à 14,20 €, avec un délai de six semaines. La commande du client indique 500 pièces à 13,80 €, le prix d'un devis précédent, et une livraison en quatre semaines. Elle est saisie telle quelle.",
            apres: "L'atelier livre en retard selon la commande et facture au prix du devis. Le client conteste les deux. Une vérification à réception aurait permis de corriger le prix et de négocier le délai avant de lancer la production.",
          },
        ],
      },
      {
        titre: "Les six points à comparer",
        blocs: [
          {
            type: "etapes",
            libelle: "Point",
            items: [
              { titre: "Les références et les désignations", texte: "Chaque ligne de la commande correspond-elle à une ligne du devis ? Vérifiez l'indice du plan ou la version du cahier des charges : une pièce commandée sur un plan plus récent que celui chiffré n'est pas la même pièce." },
              { titre: "Les quantités", texte: "Les quantités sont-elles celles du devis ? Un client qui commande moins que la quantité chiffrée ne bénéficie pas forcément du même prix unitaire. Un client qui commande plus attend parfois une remise." },
              { titre: "Les prix", texte: "Le prix unitaire et le total correspondent-ils au devis en vigueur, et le devis est-il encore dans sa durée de validité ? Un client qui reprend un ancien tarif le fait rarement exprès, mais l'écart reste à votre charge s'il n'est pas relevé." },
              { titre: "Le délai et le lieu de livraison", texte: "La date demandée est-elle compatible avec le délai annoncé dans le devis et avec la charge actuelle de l'atelier ? L'adresse de livraison est-elle la bonne, notamment pour un client qui a plusieurs sites ?" },
              { titre: "Les conditions de paiement", texte: "Le délai de paiement et le mode de règlement sont-ils ceux du devis ? Un client qui impose un délai plus long change votre trésorerie, même si le prix est juste." },
              { titre: "Les conditions générales du client", texte: "Le bon de commande renvoie-t-il à des conditions générales d'achat ? Lisez au moins les clauses de pénalités de retard, de garantie et de propriété des outillages. En cas de doute sur leur portée, demandez conseil avant d'accepter." },
            ],
          },
        ],
      },
      {
        titre: "Quand vous trouvez un écart",
        blocs: [
          { type: "p", texte: "Un écart ne se corrige jamais en silence, ni dans un sens ni dans l'autre. Saisir votre prix à la place de celui de la commande, ou accepter un délai que vous savez intenable, prépare un litige." },
          {
            type: "liste",
            items: [
              "Signalez l'écart par écrit au client, le jour même, en citant la ligne concernée, la valeur de la commande et celle du devis.",
              "Proposez une solution : maintien du prix du devis, nouveau délai, livraison partielle.",
              "Mettez la commande en attente dans votre logiciel tant que l'écart n'est pas réglé, pour qu'elle ne parte pas en production par erreur.",
              "Une fois l'accord trouvé, demandez une commande rectifiée ou confirmez le point dans l'accusé de réception.",
            ],
          },
        ],
      },
      {
        titre: "L'accusé de réception de commande",
        blocs: [
          { type: "p", texte: "L'accusé de réception de commande est le document qui confirme au client ce que vous allez livrer, à quel prix et quand. Il reprend chaque ligne de la commande telle qu'elle a été acceptée, la date de livraison confirmée, les conditions de paiement et la référence de vos conditions générales de vente." },
          { type: "p", texte: "Envoyé sous 48 heures, il donne au client une dernière occasion de signaler un désaccord avant la production, et il sert de référence écrite si un désaccord apparaît à la livraison ou à la facture." },
        ],
      },
      {
        titre: "Ce que vous pouvez mettre en place dès demain",
        blocs: [
          {
            type: "liste",
            items: [
              "Imprimez ou affichez la liste des six points à côté du poste qui saisit les commandes.",
              "Ouvrez le devis à côté de la commande, à l'écran, avant toute saisie. Cochez chaque point.",
              "Rédigez un modèle de message de signalement d'écart, avec la ligne, la valeur commandée et la valeur du devis.",
              "Envoyez un accusé de réception pour chaque commande, y compris pour les clients réguliers.",
              "Notez chaque écart trouvé pendant un mois. Si le même client revient souvent, parlez-en avec son service achats.",
            ],
          },
          { type: "p", texte: "C'est ce travail que Paul, notre assistant des documents, prépare. Il lit le bon de commande reçu en pièce jointe, en extrait les champs utiles et les présente à côté du devis, en signalant les écarts. Votre équipe vérifie chaque champ d'un coup d'œil avant la saisie. Paul ne modifie jamais un document d'origine et ne crée jamais de facture." },
        ],
      },
    ],
    questions: [
      { q: "Que faut-il vérifier à la réception d'une commande client ?", r: "Six points, en comparant la commande au devis : les références et leur version, les quantités, les prix et la validité du devis, le délai et le lieu de livraison, les conditions de paiement, et les conditions générales d'achat du client." },
      { q: "Que faire si la commande ne correspond pas au devis ?", r: "Signaler l'écart par écrit au client le jour même, proposer une solution et mettre la commande en attente jusqu'à l'accord. Ne jamais corriger l'écart sans le dire." },
      { q: "À quoi sert un accusé de réception de commande ?", r: "Il confirme au client ce qui sera livré, à quel prix, à quelle date et à quelles conditions. Il sert de référence en cas de désaccord à la livraison ou à la facturation." },
      { q: "Faut-il lire les conditions générales d'achat du client ?", r: "Oui, au moins les clauses de pénalités de retard, de garantie et de propriété des outillages. En cas de doute sur leur portée, demandez conseil avant d'accepter la commande." },
    ],
  },
  {
    slug: "preparer-rendez-vous-client",
    assistant: { slug: "jules", prenom: "Jules", poste: "brief avant rendez-vous" },
    titre: "Préparer un rendez-vous client : la fiche d'une page à remplir la veille",
    titreSeo: "Préparer un rendez-vous client : la fiche à remplir la veille",
    descriptionSeo:
      "Devis ouverts, factures en retard, réclamations, dernières commandes, objectif du rendez-vous : la fiche d'une page qui évite les mauvaises surprises chez un client que vous connaissez déjà.",
    resume:
      "Les conseils pour préparer un rendez-vous parlent surtout de nouveaux prospects. Dans une PME qui vend sur devis, la plupart des rendez-vous se passent chez des clients existants, et le risque est ailleurs : découvrir sur place une facture impayée, une réclamation en cours ou un devis oublié. Voici la fiche à remplir la veille.",
    date: "2026-12-24",
    lecture: "5 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Chez un client existant, les informations utiles sont déjà dans votre entreprise : devis, factures, commandes, réclamations, échanges.",
      "La fiche tient sur une page : la situation du client, ce qui peut fâcher, ce qui peut se vendre, et un objectif.",
      "Elle se prépare la veille, pas dans la voiture. Quinze minutes suffisent quand les informations sont au même endroit.",
      "Après le rendez-vous, trois lignes de compte rendu le jour même, rattachées au client.",
    ],
    sections: [
      {
        titre: "La mauvaise surprise vient de chez vous",
        blocs: [
          { type: "p", texte: "Un commercial qui rend visite à un client régulier connaît l'entreprise, l'interlocuteur et les produits. Ce qu'il ne connaît pas toujours, c'est ce qui s'est passé depuis sa dernière visite : une livraison en retard gérée par l'atelier, une facture que la comptabilité relance, un devis envoyé par un collègue, une réclamation reçue par l'assistance." },
          { type: "p", texte: "Ces informations existent, mais elles sont dispersées entre le logiciel de gestion, la messagerie et la mémoire de chacun. Le client, lui, les a toutes en tête. Quand il les découvre avant vous en rendez-vous, vous perdez la main sur l'échange." },
          {
            type: "cas",
            entreprise: "Une entreprise de maintenance industrielle de 45 salariés",
            avant: "Le commercial arrive chez un client pour proposer un contrat annuel. Dès les premières minutes, le responsable de site lui parle de deux interventions en retard et d'une facture contestée depuis un mois. Le commercial n'en savait rien.",
            apres: "Le rendez-vous se passe à s'excuser et à promettre de se renseigner. Le contrat annuel n'est pas abordé. Une fiche préparée la veille lui aurait permis d'arriver avec les dates des interventions et une réponse sur la facture.",
          },
        ],
      },
      {
        titre: "La fiche d'une page",
        blocs: [
          { type: "p", texte: "La fiche n'est pas un dossier complet. Elle rassemble ce qui peut changer le cours du rendez-vous, en quatre blocs." },
          {
            type: "etapes",
            libelle: "Bloc",
            items: [
              { titre: "La situation du client", texte: "Chiffre d'affaires des douze derniers mois comparé à l'année précédente, date et contenu des dernières commandes, interlocuteurs et changements de poste connus. En un coup d'œil, vous savez si le client progresse, se maintient ou ralentit." },
              { titre: "Ce qui peut fâcher", texte: "Factures en retard ou contestées, réclamations ouvertes, livraisons en retard, devis restés sans réponse de votre part. Pour chaque point, notez où il en est et ce que vous pouvez répondre." },
              { titre: "Ce qui peut se vendre", texte: "Devis ouverts et leur montant, produits que le client achetait et n'achète plus, besoins évoqués lors des derniers échanges. Une ou deux pistes suffisent." },
              { titre: "L'objectif du rendez-vous", texte: "Une phrase : ce que vous voulez avoir obtenu en sortant. Un accord sur un devis, une date de décision, un rendez-vous avec un autre décideur. Sans objectif écrit, le rendez-vous se termine souvent sur « on se rappelle »." },
            ],
          },
        ],
      },
      {
        titre: "Où trouver chaque information",
        blocs: [
          {
            type: "liste",
            items: [
              "Logiciel de gestion : chiffre d'affaires par période, commandes, factures et leur état de paiement, devis ouverts.",
              "Messagerie : derniers échanges avec le client, y compris ceux reçus par vos collègues. Une recherche sur le nom de domaine du client les fait tous apparaître.",
              "Comptabilité : factures relancées, litiges en cours, promesses de paiement.",
              "Atelier ou service technique : livraisons et interventions en retard, réclamations qualité.",
              "Le profil professionnel de votre interlocuteur et le site du client : changement de poste, nouvelle implantation, rachat.",
            ],
          },
          { type: "p", texte: "Si la préparation prend plus de quinze minutes, ce n'est pas un problème de méthode : c'est que les informations ne sont pas rassemblées. Notez celles qui vous ont pris le plus de temps à trouver. C'est la première chose à organiser." },
        ],
      },
      {
        titre: "Après le rendez-vous : trois lignes le jour même",
        blocs: [
          { type: "p", texte: "Le compte rendu est la préparation du rendez-vous suivant. Écrit le soir même, il tient en trois lignes rattachées à la fiche du client : ce qui a été dit d'important, ce qui a été promis et par qui, et la prochaine étape avec sa date." },
          { type: "p", texte: "Les promesses faites en rendez-vous sont les plus faciles à oublier, parce qu'elles ne passent par aucun outil. Un client qui attend un échantillon ou un rappel promis, et qui ne voit rien venir, s'en souviendra au rendez-vous suivant." },
        ],
      },
      {
        titre: "Ce que vous pouvez faire dès votre prochain rendez-vous",
        blocs: [
          {
            type: "liste",
            items: [
              "Copiez les quatre blocs de la fiche dans un modèle de document ou de note.",
              "Bloquez quinze minutes la veille de chaque rendez-vous client dans votre agenda.",
              "Demandez à la comptabilité et à l'atelier de vous signaler, sur simple message, tout point ouvert chez le client.",
              "Fixez un objectif écrit en une phrase avant de partir.",
              "Rédigez les trois lignes de compte rendu avant de quitter le bureau le soir même.",
            ],
          },
          { type: "p", texte: "C'est ce travail que Jules, notre assistant de brief avant rendez-vous, fait pour chaque commercial. La veille à 17 h, il rassemble les devis, les factures et les échanges du client et envoie un brief d'une page. Le brief reste interne : Jules n'écrit jamais au client et ne touche pas à votre agenda." },
        ],
      },
    ],
    questions: [
      { q: "Comment préparer un rendez-vous avec un client existant ?", r: "En rassemblant la veille, sur une page, la situation du client, ce qui peut fâcher (factures, réclamations, retards), ce qui peut se vendre (devis ouverts, besoins évoqués) et un objectif écrit pour le rendez-vous." },
      { q: "Combien de temps faut-il pour préparer un rendez-vous client ?", r: "Environ quinze minutes la veille, à condition que les informations du client soient accessibles. Au-delà, c'est le signe qu'elles sont trop dispersées." },
      { q: "Que mettre dans un compte rendu de rendez-vous commercial ?", r: "Trois lignes le jour même : ce qui a été dit d'important, ce qui a été promis et par qui, et la prochaine étape avec sa date." },
      { q: "Pourquoi vérifier les factures avant un rendez-vous commercial ?", r: "Pour ne pas découvrir en rendez-vous une facture impayée ou contestée. Le client y pensera, et vous devez pouvoir y répondre avant de parler d'une nouvelle affaire." },
    ],
  },
  {
    slug: "repondre-demande-de-devis",
    assistant: { slug: "hugo", prenom: "Hugo", poste: "accueil des demandes" },
    titre: "Demande de devis : répondre dans l'heure, même sans le prix",
    titreSeo: "Demande de devis : en combien de temps répondre ?",
    descriptionSeo:
      "Une demande de devis se refroidit en quelques heures. Accusé de réception dans l'heure, un responsable nommé, trois questions et une date de remise du devis : la méthode pour ne plus perdre de demandes.",
    resume:
      "Le délai qui compte n'est pas celui du devis, c'est celui de la première réponse. Une demande reçue le vendredi soir et vue le mardi est souvent déjà partie chez un concurrent. Voici comment répondre dans l'heure sans avoir encore chiffré quoi que ce soit.",
    date: "2026-12-23",
    lecture: "5 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Répondez dans l'heure, même si le devis demandera plusieurs jours. La première réponse n'a pas besoin du prix.",
      "Chaque demande a un responsable nommé le jour même. Une demande que tout le monde voit n'est traitée par personne.",
      "La première réponse pose trois questions et annonce une date de remise du devis. Puis cette date est tenue.",
      "Toutes les demandes arrivent au même endroit, et quelqu'un le regarde deux fois par jour.",
    ],
    sections: [
      {
        titre: "Le délai qui compte est celui de la première réponse",
        blocs: [
          { type: "p", texte: "Un acheteur qui cherche un fournisseur envoie rarement une seule demande. Il en envoie plusieurs, et il avance avec ceux qui répondent en premier. Le fournisseur qui revient trois jours plus tard, même avec un meilleur prix, arrive quand l'acheteur a déjà échangé avec deux concurrents." },
          { type: "p", texte: "Les données publiées sur le sujet sont américaines, mais elles sont nettes. Dans une étude publiée par la Harvard Business Review en 2011, les auteurs ont envoyé une demande par le formulaire du site de 2 241 entreprises. 37 % ont répondu dans l'heure, 24 % après plus de 24 heures, et 23 % n'ont jamais répondu. Sur 1,25 million de demandes analysées dans 42 entreprises, celles contactées dans l'heure avaient environ sept fois plus de chances d'aboutir à un échange avec un décideur que celles contactées une heure plus tard." },
          { type: "p", texte: "Dans une PME qui vend sur devis, la cause est presque toujours la même. Les demandes arrivent par le formulaire du site, l'adresse générale, le téléphone ou directement chez un commercial. Elles se mélangent aux autres e-mails, et personne n'est chargé de les voir arriver." },
          {
            type: "cas",
            entreprise: "Un atelier de découpe laser de 25 salariés",
            avant: "Une demande arrive par le formulaire du site un vendredi à 17 h : 200 pièces en acier, plan joint. Elle tombe dans l'adresse générale, lue le lundi par l'assistante, qui la transfère au commercial en déplacement. Il répond le mercredi.",
            apres: "Le prospect avait reçu un premier appel d'un concurrent le lundi matin, avec une question sur la tolérance et une date de devis. Il a confié le travail à ce concurrent sans attendre le chiffrage des autres.",
          },
        ],
      },
      {
        titre: "Répondre sans avoir le prix",
        blocs: [
          { type: "p", texte: "Le frein le plus courant est de penser qu'il faut répondre avec un devis. C'est faux. Le chiffrage peut prendre plusieurs jours. La première réponse, elle, doit seulement montrer que la demande est prise en charge, par qui, et quand le devis arrivera." },
          {
            type: "etapes",
            libelle: "Étape",
            items: [
              { titre: "Dans l'heure : accuser réception", texte: "Un message court et personnel, signé par la personne qui suivra le dossier. Il confirme la réception, reprend l'objet de la demande en une ligne et annonce un appel ou une date de devis." },
              { titre: "Le jour même : nommer un responsable", texte: "Une seule personne suit la demande jusqu'au devis. Son nom est dans l'accusé de réception. Le prospect sait qui appeler, et vous savez à qui demander où en est le dossier." },
              { titre: "Sous 24 heures : poser les trois questions", texte: "Pour quand avez-vous besoin de la réponse et de la livraison ? Quelles quantités, et est-ce une commande ponctuelle ou régulière ? Qui décide, et sur quels critères ? Ces réponses servent au chiffrage et vous disent quelle demande traiter en premier." },
              { titre: "À la date annoncée : envoyer le devis", texte: "La date promise est tenue. Si le chiffrage prend plus de temps que prévu, prévenez avant la date, pas après. Un retard annoncé reste une marque de sérieux, un silence non." },
            ],
          },
          {
            type: "cas",
            entreprise: "Modèle d'accusé de réception",
            avant: "« Bonjour Monsieur Durand, nous avons bien reçu votre demande pour 200 pièces en acier selon votre plan. Je suis Sophie Lambert, chargée d'affaires, et je suivrai votre dossier. Je vous appelle demain matin pour préciser vos délais et vos quantités, et vous recevrez notre devis au plus tard jeudi. »",
            apres: "Trois lignes, un nom, une date. Le prospect sait que sa demande est entre de bonnes mains, et il a moins de raisons d'en relancer d'autres.",
          },
        ],
      },
      {
        titre: "Ne plus perdre de demandes",
        blocs: [
          { type: "p", texte: "La plupart des demandes perdues ne sont pas refusées. Elles sont oubliées : restées dans une boîte de réception, transférées à quelqu'un en congés, notées sur un papier après un appel. Quelques règles simples règlent l'essentiel." },
          {
            type: "liste",
            items: [
              "Une seule adresse pour toutes les demandes, y compris le formulaire du site. Les commerciaux y transfèrent celles qu'ils reçoivent en direct.",
              "Une personne la regarde à heures fixes, au moins le matin et en début d'après-midi, et une remplaçante est désignée pour les absences.",
              "Une liste des demandes ouvertes, avec la date d'arrivée, le responsable et la date de devis annoncée. Une demande en sort seulement quand le devis est envoyé ou la demande refusée.",
              "Les demandes reçues par téléphone sont saisies dans la même liste, le jour même.",
              "Une demande que vous ne traiterez pas reçoit quand même une réponse polie. Le prospect s'en souviendra pour la suivante.",
            ],
          },
        ],
      },
      {
        titre: "Ce que vous pouvez faire dès demain",
        blocs: [
          {
            type: "liste",
            items: [
              "Envoyez une demande de devis à votre propre entreprise par le formulaire du site, un soir, et mesurez le délai de réponse.",
              "Rédigez l'accusé de réception type et donnez-le à chaque personne qui reçoit des demandes.",
              "Désignez la personne qui surveille l'adresse des demandes, et sa remplaçante.",
              "Ouvrez la liste des demandes en cours et reprenez celles des deux dernières semaines restées sans réponse.",
            ],
          },
          { type: "p", texte: "C'est ce travail qu'Hugo, notre assistant d'accueil des demandes, fait en continu. Il repère chaque nouvelle demande, l'évalue selon votre barème, la confie au bon commercial le jour même et envoie l'accusé de réception. Il ne promet jamais un prix, un délai ou une faisabilité : cela reste le rôle de votre équipe." },
        ],
      },
    ],
    questions: [
      { q: "En combien de temps faut-il répondre à une demande de devis ?", r: "Dans l'heure pour la première réponse, qui accuse réception et nomme le responsable du dossier. Le devis lui-même peut prendre plusieurs jours, à condition d'annoncer une date et de la tenir." },
      { q: "Que mettre dans la première réponse à une demande de devis ?", r: "La confirmation de réception, l'objet de la demande en une ligne, le nom de la personne qui suit le dossier et la date à laquelle le devis sera envoyé." },
      { q: "Quelles questions poser avant de chiffrer un devis ?", r: "Le délai souhaité, les quantités et leur régularité, et la personne qui décide avec ses critères de choix." },
      { q: "Comment éviter de perdre des demandes de devis ?", r: "En les regroupant toutes à une seule adresse, surveillée à heures fixes par une personne désignée, et en tenant une liste des demandes ouvertes jusqu'à l'envoi du devis." },
    ],
    sources: [
      { nom: "Oldroyd, McElheran et Elkington, « The Short Life of Online Sales Leads », Harvard Business Review, 2011 (données américaines)", url: "https://scholarsarchive.byu.edu/facpub/9711" },
    ],
  },
  {
    slug: "reconquerir-clients-dormants",
    assistant: { slug: "max", prenom: "Max", poste: "clients dormants" },
    titre: "Reconquérir les clients qui ne commandent plus",
    titreSeo: "Client qui ne commande plus : le repérer et le reconquérir",
    descriptionSeo:
      "Repérer les clients dormants à partir de leur propre rythme d'achat, écarter ceux qu'il ne faut pas contacter, comprendre pourquoi ils sont partis et leur écrire un message qui obtient une réponse.",
    resume:
      "Dans une PME qui vend sur devis, un client régulier qui cesse de commander ne prévient pas. Personne ne s'en aperçoit avant le bilan annuel. Voici comment repérer ces clients chaque semaine dans votre logiciel de gestion, et comment reprendre contact sans passer pour un vendeur insistant.",
    date: "2026-12-22",
    lecture: "6 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Un client est dormant par rapport à son propre rythme d'achat, pas après une durée fixe identique pour tous.",
      "Avant tout contact, écartez les clients en retard de paiement, en litige ou qui ont demandé à ne plus être sollicités.",
      "Cherchez la raison du silence avant d'écrire. Elle décide du message.",
      "Un message court, écrit par la personne qui connaît le client, avec une seule question. Puis un appel une semaine plus tard.",
    ],
    sections: [
      {
        titre: "Pourquoi personne ne voit partir ces clients",
        blocs: [
          { type: "p", texte: "Un client qui part avec fracas, après une réclamation, se remarque. Un client qui cesse simplement de commander ne fait aucun bruit. Il ne demande plus de devis, ne répond plus aux e-mails généraux, et son absence n'apparaît dans aucun tableau de bord au quotidien." },
          { type: "p", texte: "Les commerciaux, eux, sont occupés par les demandes qui arrivent. Ils traitent ce qui est devant eux. Personne n'a pour mission de regarder ce qui n'arrive plus. Le constat tombe à la clôture de l'exercice, quand le chiffre d'affaires d'un client a fondu, souvent parce qu'il est parti chez un concurrent qui l'a sollicité au bon moment." },
          {
            type: "cas",
            entreprise: "Un fabricant de mobilier technique de 35 salariés",
            avant: "Un client hospitalier commandait chaque mois depuis quatre ans. Après le départ à la retraite de son acheteur, plus aucune commande. Le chargé d'affaires s'en rend compte neuf mois plus tard, en préparant le bilan.",
            apres: "La nouvelle acheteuse ne connaissait pas l'entreprise et avait consulté trois autres fournisseurs. Un appel dans le premier mois de silence aurait suffi à se présenter à elle avant ses concurrents.",
          },
        ],
      },
      {
        titre: "Repérer un client dormant à partir de son propre rythme",
        blocs: [
          { type: "p", texte: "Une règle unique, comme « sans commande depuis douze mois », ne fonctionne pas. Un client qui commandait chaque mois et ne commande plus depuis trois mois est déjà en train de partir. Un client qui commande une fois par an n'est pas dormant au bout de dix mois." },
          { type: "p", texte: "La règle la plus simple consiste à comparer le délai depuis la dernière commande au délai habituel entre deux commandes de ce client. Quand le silence dépasse le double de son rythme habituel, le client mérite un contact." },
          {
            type: "etapes",
            libelle: "Étape",
            items: [
              { titre: "Exporter les ventes par client", texte: "Depuis votre logiciel de gestion, exportez les factures des trois dernières années : client, date et montant. Un tableur suffit pour la suite." },
              { titre: "Calculer le rythme de chaque client", texte: "Pour chaque client, notez la date de la dernière commande, le nombre de commandes sur la période et le délai moyen entre deux commandes. Ne gardez que les clients qui ont commandé au moins trois fois : en dessous, il n'y a pas de rythme à comparer." },
              { titre: "Repérer les silences anormaux", texte: "Marquez chaque client dont le délai depuis la dernière commande dépasse le double de son délai moyen. Classez-les par chiffre d'affaires annuel passé. Les dix premiers de la liste sont ceux à traiter cette semaine." },
            ],
          },
          { type: "p", texte: "Regardez aussi les clients qui ralentissent sans s'arrêter : des commandes plus espacées ou plus petites qu'avant. C'est souvent le signe qu'un concurrent a obtenu une partie des achats." },
        ],
      },
      {
        titre: "Les clients à ne pas contacter",
        blocs: [
          { type: "p", texte: "Une reprise de contact maladroite fait plus de tort que le silence. Avant d'écrire, retirez de la liste :" },
          {
            type: "liste",
            items: [
              "les clients qui ont une facture en retard de paiement : la relance de la facture passe d'abord, par la personne qui en a la charge ;",
              "les clients en litige ou dont la dernière réclamation n'a pas été soldée ;",
              "les clients qui ont demandé à ne plus être sollicités ;",
              "les entreprises fermées ou rachetées, à vérifier sur l'Annuaire des entreprises de l'État avant tout envoi.",
            ],
          },
        ],
      },
      {
        titre: "Chercher la raison avant d'écrire",
        blocs: [
          { type: "p", texte: "Le silence d'un client a presque toujours une cause que vous pouvez retrouver en dix minutes : un devis perdu sur le prix, un retard de livraison, une réclamation, un interlocuteur qui a changé de poste ou quitté l'entreprise, un projet terminé. Relisez les derniers échanges, les notes du commercial et le dernier devis non signé." },
          { type: "p", texte: "Cette raison compte. Une étude publiée en 2015 dans le Journal of Marketing, sur les clients d'un opérateur de télécommunications américain, montre que les clients partis à cause d'un service insatisfaisant étaient plus rentables une fois reconquis que ceux partis pour le prix, et que les clients qui recommandaient l'entreprise acceptaient plus facilement de revenir. Le contexte est différent d'une PME industrielle, mais la leçon tient : un client déçu ne se reconquiert pas comme un client parti pour quelques euros." },
          {
            type: "liste",
            items: [
              "Problème de service ou de délai : reconnaissez-le, expliquez ce qui a changé depuis.",
              "Prix : ne proposez pas de remise d'emblée. Demandez si le besoin existe toujours et sur quels critères le choix se fait aujourd'hui.",
              "Nouvel interlocuteur : présentez-vous, rappelez ce que vous faisiez pour son entreprise, proposez un rendez-vous court.",
              "Raison inconnue : posez la question simplement.",
            ],
          },
        ],
      },
      {
        titre: "Le message de reprise de contact",
        blocs: [
          { type: "p", texte: "Le message part de la personne qui connaissait le client, pas d'une adresse générique. Il est court, cite un fait précis et pose une seule question. Il ne contient ni catalogue, ni offre promotionnelle, ni pièce jointe." },
          {
            type: "cas",
            entreprise: "Modèle de message de reprise de contact",
            avant: "« Bonjour Madame Leroy, nous avons fabriqué pour vous les supports inox de la ligne 3 en 2025, et je n'ai plus eu de demande de votre part depuis le printemps. Avez-vous toujours ce type de besoin, ou vos projets ont-ils changé ? Je reste à votre disposition. Thomas Martin, chargé d'affaires. »",
            apres: "Sans réponse une semaine plus tard, Thomas appelle. Il note la réponse, même négative, et la date à laquelle reprendre contact si le besoin revient plus tard.",
          },
        ],
      },
      {
        titre: "Ce que vous pouvez mettre en place dès cette semaine",
        blocs: [
          {
            type: "liste",
            items: [
              "Faites l'export des ventes et la liste des clients dont le silence dépasse le double de leur rythme habituel.",
              "Retirez les clients en retard de paiement, en litige ou qui ont demandé à ne plus être sollicités.",
              "Confiez à chaque commercial les clients qu'il connaît, cinq par semaine au maximum, avec la raison probable du silence.",
              "Réservez 30 minutes fixes chaque semaine aux messages, et notez chaque réponse dans la fiche du client.",
              "Refaites la liste chaque mois : un client qui ralentit aujourd'hui est le client dormant de l'an prochain.",
            ],
          },
          { type: "p", texte: "C'est ce travail que Max, notre assistant des clients dormants, fait chaque jour. Il repère les clients qui ont cessé de commander ou ralentissent, écarte ceux qu'il ne faut pas contacter et prépare un message de reprise de contact dans le ton de votre entreprise. Votre commercial valide chaque message avant son envoi." },
        ],
      },
    ],
    questions: [
      { q: "À partir de quand un client est-il considéré comme dormant ?", r: "Quand le délai depuis sa dernière commande dépasse le double de son délai habituel entre deux commandes. Une durée fixe identique pour tous les clients ne tient pas compte de leur rythme d'achat." },
      { q: "Comment relancer un client qui ne commande plus ?", r: "Par un message court, envoyé par la personne qui le connaissait, qui cite un fait précis et pose une seule question sur son besoin actuel. Sans réponse, un appel une semaine plus tard." },
      { q: "Faut-il proposer une remise pour faire revenir un client ?", r: "Pas d'emblée. Cherchez d'abord la raison de son silence. Une remise ne règle pas un problème de délai ou un changement d'interlocuteur." },
      { q: "Quels clients ne faut-il pas recontacter ?", r: "Les clients en retard de paiement, en litige, qui ont demandé à ne plus être sollicités, ou dont l'entreprise a fermé." },
    ],
    sources: [
      { nom: "Kumar, Bhagwat et Zhang, « Regaining \"Lost\" Customers: The Predictive Power of First-Lifetime Behavior, the Reason for Defection, and the Nature of the Win-Back Offer », Journal of Marketing, 2015", url: "https://www.eurekalert.org/news-releases/744825" },
      { nom: "Annuaire des entreprises, service public de l'État", url: "https://annuaire-entreprises.data.gouv.fr" },
    ],
  },
  {
    slug: "relancer-facture-impayee",
    assistant: { slug: "victor", prenom: "Victor", poste: "relance des factures" },
    titre: "Relancer une facture impayée sans abîmer la relation client",
    titreSeo: "Relancer une facture impayée sans froisser le client",
    descriptionSeo:
      "Un rappel avant l'échéance, des relances à 7, 15 et 30 jours, un appel au bon moment et un traitement à part des litiges. La méthode pour se faire payer sans perdre le client.",
    resume:
      "Le client en retard est souvent un bon client. C'est pour cela que la relance est repoussée, puis faite trop tard et sur un ton tendu. Voici un calendrier simple, ce que dit chaque message, et la façon de traiter une contestation sans bloquer le reste.",
    date: "2026-12-21",
    lecture: "6 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Le premier message part trois jours avant l'échéance. Il évite une partie des retards sans aucune tension.",
      "Après l'échéance : un e-mail à 7 jours, un appel avec l'e-mail de 15 jours, un dernier écrit à 30 jours qui fixe une date.",
      "Une facture contestée sort du circuit de relance. Le litige se règle à part, et le reste de la facture peut être payé.",
      "Chaque message reprend le numéro, le montant, l'échéance et le moyen de paiement. Une relance précise est payée plus vite.",
    ],
    sections: [
      {
        titre: "Pourquoi la relance des factures est repoussée",
        blocs: [
          { type: "p", texte: "Les retards de paiement ne sont pas une exception. Selon Altares, seules 45,2 % des entreprises françaises payaient leurs fournisseurs à l'heure au premier semestre 2025, avec un retard moyen de 14,1 jours. La Banque de France estime que les PME et les TPE disposeraient de 13 milliards d'euros de trésorerie en plus si les délais de paiement étaient respectés." },
          { type: "p", texte: "Dans une PME qui vend sur devis, la relance des factures n'a souvent pas de responsable clair. La comptabilité constate le retard, mais c'est le commercial qui connaît le client. Chacun attend l'autre. Le dirigeant finit par s'en charger quand la trésorerie se tend, c'est-à-dire tard, et avec un ton qui s'en ressent." },
          { type: "p", texte: "La crainte la plus répandue est de froisser un client fidèle. Elle repose sur une confusion : ce qui abîme la relation, c'est le ton et la surprise, pas la relance. Un client qui reçoit un rappel courtois et prévisible le vit comme une marque de sérieux. Un client relancé brutalement après deux mois de silence le vit comme un reproche." },
        ],
      },
      {
        titre: "Un calendrier connu d'avance",
        blocs: [
          { type: "p", texte: "Le principe est d'annoncer le rythme et de s'y tenir. Le client sait ce qui va arriver, votre équipe aussi, et personne n'a à décider au cas par cas s'il est temps de relancer." },
          {
            type: "etapes",
            libelle: "Étape",
            items: [
              { titre: "3 jours avant l'échéance : le rappel", texte: "Un message court et neutre. Vous rappelez le numéro de facture, le montant, la date d'échéance et les coordonnées bancaires. Beaucoup de retards viennent d'une facture restée dans une boîte de réception ou non transmise au service qui paie. Ce rappel les évite sans aucune tension, puisque rien n'est encore en retard." },
              { titre: "7 jours après l'échéance : le constat", texte: "Vous constatez que le paiement n'est pas arrivé et vous demandez s'il y a un obstacle : facture non reçue, bon de commande manquant, question sur une ligne. La formulation laisse au client la possibilité d'un oubli. Joignez de nouveau la facture." },
              { titre: "15 jours après l'échéance : l'appel", texte: "L'e-mail est doublé d'un appel. Au téléphone, vous obtenez ce qu'un écrit n'obtient pas : la raison réelle du retard et une date de paiement. Notez cette date et confirmez-la par écrit le jour même." },
              { titre: "30 jours après l'échéance : la date limite", texte: "Un dernier écrit, plus ferme, toujours courtois. Il rappelle les relances précédentes, fixe une date limite précise et indique ce qui suivra : l'application des pénalités prévues à vos conditions générales, puis une mise en demeure. C'est le dirigeant qui décide de cette étape, pas l'assistant ni le comptable seul." },
            ],
          },
          { type: "p", texte: "La précision compte autant que le rythme. Dans une expérience publiée en 2021 dans la revue Management Science, des lettres de rappel qui indiquaient des étapes précises et une date limite ont fait rentrer nettement plus d'argent que les lettres habituelles, et plus vite. L'expérience portait sur des déclarations et des impôts en retard au Canada, mais le mécanisme est le même : un message clair est plus facile à traiter qu'un message vague." },
        ],
      },
      {
        titre: "Quand le client conteste la facture",
        blocs: [
          { type: "p", texte: "Un client qui ne paie pas parce qu'il conteste une livraison, une quantité ou une prestation n'est pas un mauvais payeur. Le relancer comme tel est l'erreur qui abîme le plus la relation. La facture contestée sort donc du calendrier de relance dès que le désaccord est connu." },
          {
            type: "liste",
            items: [
              "Notez précisément ce qui est contesté : quelle ligne, quel montant, pour quelle raison.",
              "Confiez le point au commercial ou au chargé d'affaires qui a suivi la commande. C'est lui qui peut vérifier et proposer une solution.",
              "Proposez le paiement de la partie non contestée. Un désaccord sur une ligne ne justifie pas le blocage de toute la facture.",
              "Fixez une date de réponse sur le point contesté, puis reprenez le calendrier normal pour le solde une fois l'accord trouvé, avec un avoir si nécessaire.",
            ],
          },
          {
            type: "cas",
            entreprise: "Un fabricant de pièces mécaniques de 40 salariés",
            avant: "Une facture de 12 600 € reste impayée depuis cinq semaines. La comptabilité envoie une troisième relance au ton sec. Le client répond, agacé, que deux pièces sur trente étaient hors tolérance et qu'il l'a signalé au commercial dès la livraison.",
            apres: "Avec un circuit séparé, la réclamation aurait été transmise au commercial dès le premier échange. Un avoir sur les deux pièces, le paiement du solde sous huit jours, et la relation n'aurait pas été entamée.",
          },
        ],
      },
      {
        titre: "Ce que dit la loi, et comment s'en servir",
        blocs: [
          { type: "p", texte: "Entre professionnels, le délai de paiement est en principe de 30 jours après la livraison ou la prestation. Il peut être porté par contrat à 60 jours après l'émission de la facture, ou à 45 jours fin de mois. Le délai retenu doit figurer sur la facture." },
          { type: "p", texte: "En cas de retard, deux sommes sont dues sans rappel ni mise en demeure : les pénalités de retard prévues à vos conditions générales, et une indemnité forfaitaire de 40 € pour frais de recouvrement par facture. Encore faut-il que ces mentions figurent sur vos conditions générales et sur vos factures." },
          { type: "p", texte: "Dans la pratique, la plupart des PME n'appliquent pas ces pénalités à un client régulier. Les mentionner dans le message de 30 jours suffit souvent à faire passer la facture en tête de la pile du client. Vérifiez dès aujourd'hui que vos factures portent bien le délai de paiement, le taux des pénalités et l'indemnité de 40 €." },
        ],
      },
      {
        titre: "Ce que vous pouvez mettre en place dès cette semaine",
        blocs: [
          {
            type: "liste",
            items: [
              "Désignez une personne responsable des relances, et une seule. Elle prévient le commercial avant chaque appel à un client qu'il suit.",
              "Préparez quatre modèles de message, un par étape, avec le numéro de facture, le montant, l'échéance et le moyen de paiement à compléter.",
              "Chaque lundi, sortez la liste des factures qui arrivent à échéance dans la semaine et de celles en retard, triée par montant.",
              "Notez pour chaque client la date de paiement promise au téléphone, et vérifiez-la le lendemain.",
              "Gardez une colonne « litige » : une facture qui y figure ne reçoit plus de relance automatique.",
            ],
          },
          { type: "p", texte: "C'est ce suivi que Victor, notre assistant de relance des factures, prépare chaque jour. Il envoie le rappel avant l'échéance et la relance à 7 jours, prépare celles de 15 et 30 jours pour validation, et ne relance jamais une facture payée ou en litige. Il n'envoie jamais de mise en demeure : cette décision reste la vôtre." },
        ],
      },
    ],
    questions: [
      { q: "Quand faut-il relancer une facture impayée ?", r: "Un premier rappel trois jours avant l'échéance, puis une relance à 7 jours après l'échéance, un appel à 15 jours et un dernier écrit avec une date limite à 30 jours." },
      { q: "Comment relancer un client sans le froisser ?", r: "En suivant un calendrier annoncé, avec un ton courtois et des informations exactes : numéro de facture, montant, échéance et moyen de paiement. Le premier message laisse au client la possibilité d'un oubli." },
      { q: "Que faire si le client conteste la facture ?", r: "Arrêter les relances sur la partie contestée, confier le point au commercial qui a suivi la commande et proposer le paiement de la partie non contestée. Le calendrier reprend pour le solde une fois l'accord trouvé." },
      { q: "Les pénalités de retard sont-elles dues sans relance ?", r: "Oui. Entre professionnels, les pénalités prévues aux conditions générales et l'indemnité forfaitaire de 40 € par facture sont dues dès le lendemain de l'échéance, sans rappel ni mise en demeure, à condition d'être mentionnées sur les conditions générales et les factures." },
      { q: "Quand envoyer une mise en demeure ?", r: "Après l'échec des relances amiables, en général au-delà de 30 jours de retard. C'est une décision du dirigeant, prise en tenant compte du montant et de la relation avec le client." },
    ],
    sources: [
      { nom: "Altares, comportements de paiement en France, 1er semestre 2025", url: "https://www.altares.com/wp-content/uploads/ALTARES_Etude-Comportements-de-paiement-France-et-Europe_S12025.pdf" },
      { nom: "Banque de France, rapport annuel 2025 de l'Observatoire des délais de paiement", url: "https://www.banque-france.fr/fr/communiques-de-presse/le-rapport-annuel-2025-de-lobservatoire-des-delais-de-paiement-des-resultats-contrastes-selon-les" },
      { nom: "Robitaille, House et Mazar, « Effectiveness of Planning Prompts on Organizations' Likelihood to File Their Overdue Taxes: A Multi-Wave Field Experiment », Management Science, 2021", url: "https://doi.org/10.1287/mnsc.2020.3744" },
      { nom: "Entreprendre.Service-Public.gouv.fr, délais de paiement entre professionnels et pénalités de retard", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33343" },
    ],
  },
  {
    slug: "relancer-ses-devis",
    assistant: { slug: "lea", prenom: "Léa", poste: "relance des devis" },
    titre: "Relancer ses devis sans y passer ses soirées",
    titreSeo: "Relancer ses devis : quand, comment, quand arrêter",
    descriptionSeo:
      "Trois relances à 3, 7 et 14 jours ouvrés, un ton courtois, des informations exactes, puis un appel. La méthode de relance des devis que nous appliquons dans les PME.",
    resume:
      "Dans une PME, la relance des devis repose sur les commerciaux, qui la font quand il leur reste du temps. Voici le rythme que nous appliquons, ce que dit chaque message et le moment où il faut s'arrêter.",
    date: "2026-12-18",
    lecture: "5 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Trois relances suffisent : à 3, 7 et 14 jours ouvrés après l'envoi du devis.",
      "Chaque relance apporte une raison de répondre différente. Elle ne répète pas la précédente.",
      "Après la troisième relance sans réponse, un appel, puis une reprise de contact plus tard.",
      "Une demande d'arrêt du client met fin aux relances, aussitôt.",
    ],
    sections: [
      {
        titre: "Qui relance les devis dans une PME",
        blocs: [
          { type: "p", texte: "Dans les PME que nous rencontrons, la relance des devis revient aux commerciaux ou aux chargés d'affaires. Ce sont aussi eux qui visitent les clients, répondent aux demandes et préparent les devis suivants." },
          { type: "p", texte: "La relance passe donc après le reste. Elle est faite de manière irrégulière, souvent en retard, et parfois elle n'est pas faite. Le devis, lui, a demandé du temps de chiffrage qui n'est jamais récupéré s'il reste sans réponse." },
          { type: "cas", entreprise: "Un atelier de chaudronnerie de 30 salariés", avant: "Un devis de 18 000 € part un mardi. Le chargé d'affaires enchaîne deux semaines de chantier et ne rappelle le client que trois semaines plus tard.", apres: "Le client avait une question sur le délai. Sans nouvelles, il a signé entre-temps avec un autre fournisseur, qui l'avait rappelé dans la semaine." },
        ],
      },
      {
        titre: "Pourquoi 3, 7 et 14 jours",
        blocs: [
          { type: "p", texte: "Pendant les deux semaines qui suivent l'envoi, le devis est encore présent à l'esprit de votre interlocuteur. Il se souvient de sa demande, du prix et de la personne qui lui a répondu. C'est la période où une relance est utile." },
          { type: "p", texte: "Au-delà de 14 jours ouvrés sans réponse, un message de plus apporte peu. Le plus souvent, le besoin est reporté ou le client a choisi une autre voie. Insister par écrit dégrade alors la relation." },
          {
            type: "etapes",
            items: [
              { titre: "3 jours ouvrés : s'assurer que le devis est arrivé", texte: "Un message court. Vous vérifiez que le devis a bien été reçu et vous proposez de répondre aux questions. Il ne contient aucune pression." },
              { titre: "7 jours ouvrés : apporter une information utile", texte: "Vous rappelez le délai de réalisation, la durée de validité du prix ou un point technique du devis. Votre interlocuteur a une raison concrète de répondre." },
              { titre: "14 jours ouvrés : demander une réponse simple", texte: "Vous demandez où en est la décision, en laissant la porte ouverte : le projet est-il maintenu, reporté ou abandonné ? Une réponse négative vous est aussi utile qu'un accord." },
            ],
          },
        ],
      },
      {
        titre: "Les trois erreurs les plus fréquentes",
        blocs: [
          {
            type: "liste",
            items: [
              "Le ton. Un message sec ou insistant donne l'impression d'un reproche. Une relance reste courtoise, du premier au dernier mot.",
              "Les informations. Un numéro de devis absent, un montant inexact ou un mauvais interlocuteur obligent le client à chercher. Il ne répond pas.",
              "Le retard. Une première relance envoyée trois semaines après le devis arrive quand la décision est déjà prise.",
            ],
          },
        ],
      },
      {
        titre: "Quand arrêter de relancer",
        blocs: [
          { type: "p", texte: "Deux cas mettent fin aux relances. Le premier est une demande du client : elle s'applique aussitôt. Le second est la troisième relance restée sans réponse." },
          { type: "p", texte: "Arrêter les relances ne signifie pas abandonner le client. Après la troisième relance, un appel du commercial clôt le sujet. Si le projet est reporté, la reprise de contact se programme plus tard, à une date notée." },
        ],
      },
      {
        titre: "Ce que vous pouvez faire dès lundi, sans outil",
        blocs: [
          { type: "p", texte: "Une relance régulière tient d'abord à une organisation stricte. Elle demande de la rigueur et du temps réservé chaque semaine." },
          {
            type: "liste",
            items: [
              "Tenez une liste unique des devis ouverts, avec la date d'envoi et l'interlocuteur.",
              "Inscrivez les trois dates de relance dès l'envoi du devis.",
              "Réservez deux créneaux fixes par semaine, consacrés uniquement aux relances.",
              "Notez chaque réponse, y compris les refus et leur raison.",
            ],
          },
          { type: "p", texte: "C'est ce travail que Léa, notre assistante de relance des devis, prépare chaque matin. Elle rédige les trois relances dans le ton de votre entreprise, s'arrête dès que le client répond et crée une tâche d'appel après 14 jours. Votre commercial valide chaque message avant son envoi." },
        ],
      },
    ],
    questions: [
      { q: "Combien de fois faut-il relancer un devis ?", r: "Trois fois par écrit, à 3, 7 et 14 jours ouvrés après l'envoi. Sans réponse après la troisième relance, un appel est préférable à un quatrième message." },
      { q: "Quand faut-il arrêter de relancer un devis ?", r: "Dès que le client le demande, ou après la troisième relance restée sans réponse. Une reprise de contact peut être programmée plus tard si le projet est reporté." },
      { q: "Que faut-il écrire dans une relance de devis ?", r: "Le numéro du devis, son objet, son montant et une raison concrète de répondre : confirmation de réception, délai de réalisation, validité du prix ou état de la décision. Le ton reste courtois." },
      { q: "Qui doit relancer les devis dans une PME ?", r: "Le commercial ou le chargé d'affaires qui connaît le client. La préparation des messages peut être confiée à un assistant, à condition que le commercial valide chaque envoi." },
    ],
  },
]

export const article = (slug: string) => ARTICLES.find((a) => a.slug === slug)
export const dateLongue = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
