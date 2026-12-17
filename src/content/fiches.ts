// Détail des fiches de poste : déclencheurs, étapes, sources, livrables, relais et un cas illustratif par assistant.
// Source : fiches de poste du projet (08/12/2026). Les cas sont fictifs et présentés comme tels sur le site.

export type Fiche = {
  ton: string
  soulage: string
  declencheurs: string[]
  etapes: string[]
  lit: string
  produit: string
  relais: string
  cas: { entreprise: string; avant: string; avec: string; resultat: string }
}

export const FICHES: Record<string, Fiche> = {
  alex: {
    ton: "Calme et synthétique",
    soulage: "Le dirigeant et les responsables d'équipe",
    declencheurs: ["Un e-mail arrive dans une boîte connectée", "Un client répond à un message envoyé", "Chaque matin, à l'ouverture"],
    etapes: [
      "Lit chaque e-mail une seule fois et le remet au bon assistant",
      "Repère les réponses et arrête aussitôt la séquence en cours",
      "Repère les demandes de désinscription et les messages d'absence, et met le contact en pause",
      "Prépare l'écran Ma journée de chaque personne",
      "Envoie la synthèse du lundi et les alertes, sans doublon",
      "Range les e-mails sans contact connu dans un dossier à part, pour que rien ne disparaisse",
    ],
    lit: "Votre messagerie (Gmail ou Outlook), l'agenda, l'état de chaque contact",
    produit: "L'écran Ma journée, sur ordinateur et sur téléphone, et la synthèse du lundi",
    relais: "Il confie chaque e-mail à l'assistant concerné : Hugo pour une demande, Inès pour une question client, Léa pour une réponse à un devis.",
    cas: {
      entreprise: "Un négoce de matériaux de 35 salariés",
      avant: "Le dirigeant ouvre sa journée par 80 e-mails non lus et consacre près d'une heure à les trier avant de travailler.",
      avec: "À 8 heures, Ma journée affiche 5 relances à valider, 2 appels à passer et 1 facture en retard. Le reste est déjà distribué.",
      resultat: "Environ 45 minutes rendues chaque matin, et plus aucun e-mail oublié au fond de la boîte.",
    },
  },
  hugo: {
    ton: "Poli, rapide et rassurant",
    soulage: "Les commerciaux et l'accueil",
    declencheurs: ["Un formulaire du site est rempli", "Un e-mail de demande arrive", "Un appel est saisi par votre équipe"],
    etapes: [
      "Crée ou met à jour la fiche du contact",
      "Évalue la demande avec votre barème, sans interprétation : prioritaire, à suivre ou à mûrir",
      "Confie la demande au bon commercial, selon vos règles de répartition",
      "Envoie un accusé de réception au demandeur",
      "Crée la tâche « à contacter » ; une demande encore trop tôt part chez Nina",
    ],
    lit: "Le formulaire du site, la boîte de réception, votre barème",
    produit: "La fiche du contact, sa priorité et la tâche « à contacter »",
    relais: "Il transmet les demandes à mûrir à Nina et les pièces jointes à Paul.",
    cas: {
      entreprise: "Une entreprise de menuiserie de 28 salariés",
      avant: "Une demande de devis arrivée le vendredi à 17 h reste sans réponse jusqu'au mardi. Le client a déjà consulté ailleurs.",
      avec: "L'accusé de réception part dans l'heure ouvrée, la demande est notée prioritaire et confiée au commercial du secteur.",
      resultat: "Un délai de première réponse ramené de 3 jours à moins d'une heure ouvrée, et aucune demande sans responsable.",
    },
  },
  paul: {
    ton: "Précis et factuel",
    soulage: "Le chiffrage et l'administration des ventes",
    declencheurs: ["Un e-mail arrive avec des pièces jointes", "Un membre de l'équipe dicte une demande"],
    etapes: [
      "Lit les pièces jointes : plans, bons de commande, cahiers des charges, documents qualité",
      "Extrait les champs utiles : références, quantités, délais, adresses",
      "Présente chaque champ à vérifier, côte à côte avec le document d'origine",
      "Range la fiche validée dans le dossier du client",
      "Prépare la fiche de pré-chiffrage, base du devis",
    ],
    lit: "Les pièces jointes, les dictées, les dossiers clients",
    produit: "Des fiches rangées et une fiche de pré-chiffrage prête pour le devis",
    relais: "Il reçoit les documents d'Alex et de Hugo, et prépare le terrain pour le chiffrage puis pour Léa.",
    cas: {
      entreprise: "Un bureau d'études de 22 salariés",
      avant: "Chaque bon de commande est recopié à la main dans le logiciel de gestion, 15 minutes par document, avec une erreur de quantité de temps en temps.",
      avec: "Les 12 champs sont extraits en quelques secondes. Seuls les 2 champs incertains sont signalés pour relecture.",
      resultat: "Pour 120 documents par mois, près de 25 heures de ressaisie évitées, et des erreurs repérées avant le devis.",
    },
  },
  lea: {
    ton: "Courtois, jamais insistant",
    soulage: "Les commerciaux et les chiffreurs",
    declencheurs: [
      "Un devis est envoyé, lu dans votre logiciel de gestion ou saisi",
      "Pendant les 90 premiers jours, une moitié des devis tirée au sort n'est pas relancée et sert de groupe témoin",
    ],
    etapes: [
      "Suit chaque devis ouvert, son montant et son interlocuteur",
      "Rédige les relances à 3, 7 et 14 jours ouvrés après l'envoi",
      "S'arrête dès que le client répond",
      "Après 14 jours sans réponse, crée une tâche « appeler » pour le commercial",
      "Devis accepté : passe le relais à Sarah. Devis perdu : passe le relais à Max",
    ],
    lit: "Les devis envoyés et les réponses reçues, transmises par Alex",
    produit: "Les relances prêtes à valider, les tâches « appeler » et le tableau des devis dès le lendemain du démarrage",
    relais: "Camille rédige ses messages avec votre ton. Sarah prend la suite des devis signés, Max celle des devis perdus.",
    cas: {
      entreprise: "Un installateur de chauffage de 45 salariés",
      avant: "40 devis partent chaque mois. Faute de temps, seuls les plus gros sont relancés, quand quelqu'un y pense.",
      avec: "Chaque devis reçoit ses trois relances, validées en deux minutes le matin. Le commercial n'appelle que les clients restés silencieux.",
      resultat: "Dans cet exemple, 2 devis de plus signés par mois à 6 000 € en moyenne, soit 144 000 € de chiffre d'affaires sur un an.",
    },
  },
  max: {
    ton: "Chaleureux, celui d'une reprise de contact",
    soulage: "Les commerciaux et la direction",
    declencheurs: ["Vos historiques de commandes sont importés", "Un client ne commande plus depuis la durée que vous fixez", "Un devis est perdu"],
    etapes: [
      "Calcule chaque jour une note par client inactif : chiffre d'affaires passé, marge, date de la dernière commande",
      "Choisit les clients à recontacter aujourd'hui",
      "Avec une adresse e-mail : prépare une séquence de reprise de contact. Sans adresse : crée une tâche d'appel",
      "Alerte dès qu'un bon client commande moins qu'à son habitude",
      "Sans réponse, programme une nouvelle tentative 12 mois plus tard",
    ],
    lit: "L'historique des commandes et des factures, en lecture seule",
    produit: "La liste du jour, les séquences de reprise de contact, les tâches d'appel et les alertes de baisse",
    relais: "Il confie les reprises de contact à Nina et ne sollicite jamais un client que Victor ou Inès signale en difficulté.",
    cas: {
      entreprise: "Un grossiste en fournitures de 60 salariés",
      avant: "Sur 400 clients au fichier, 90 n'ont rien commandé depuis plus d'un an. Personne n'en tient la liste.",
      avec: "Chaque matin, Max propose 3 clients à rappeler, classés par potentiel, avec un message de reprise de contact prêt.",
      resultat: "Dans cet exemple, 5 clients réactivés à 12 000 € par an chacun, soit 60 000 € de chiffre d'affaires retrouvé.",
    },
  },
  nina: {
    ton: "Utile, jamais pesant",
    soulage: "Les commerciaux",
    declencheurs: [
      "Hugo lui confie une demande à mûrir",
      "Max lui confie une reprise de contact",
      "Sarah lui confie une proposition à adresser au bon moment",
      "Un contrat d'entretien arrive à renouvellement",
    ],
    etapes: [
      "Déroule la séquence d'e-mails prévue, au rythme que vous fixez",
      "Crée les actions LinkedIn sous forme de tâches, réalisées par un membre de l'équipe",
      "Classe chaque réponse : intéressé, plus tard, non, mauvais interlocuteur",
      "Intéressé : passe le relais au commercial le jour même",
      "Sans réponse en fin de séquence : passe le relais à Max",
    ],
    lit: "Les séquences demandées et les réponses reçues",
    produit: "Les e-mails de suivi, les tâches LinkedIn et les réponses classées",
    relais: "Elle reçoit ses contacts de Hugo, Max et Sarah, et rend la main au commercial dès qu'un prospect se déclare.",
    cas: {
      entreprise: "Une agence de maintenance informatique de 25 salariés",
      avant: "Un prospect répond « recontactez-moi dans six mois ». Six mois plus tard, personne ne s'en souvient.",
      avec: "Nina reprend contact à la date dite, avec un message utile, puis prévient le commercial dès que le prospect répond.",
      resultat: "Aucun « plus tard » perdu : chaque prospect mis en attente est recontacté à la date convenue.",
    },
  },
  jules: {
    ton: "Synthétique, comme une note de bureau",
    soulage: "Les commerciaux et le dirigeant",
    declencheurs: ["Un rendez-vous apparaît dans l'agenda, lu sans jamais être modifié"],
    etapes: [
      "Lit toute la fiche du client : devis, factures, retards, demandes d'assistance, satisfaction, derniers échanges",
      "Rédige une note d'une page avec les points à aborder et les sujets sensibles",
      "Envoie la note au commercial la veille à 17 h",
      "Envoie un rappel 2 heures avant le rendez-vous",
    ],
    lit: "L'agenda et la fiche complète du contact",
    produit: "Une note de préparation la veille à 17 h et un rappel 2 heures avant",
    relais: "Il rassemble ce que Léa, Victor, Inès et Sarah savent du client, sur une seule page.",
    cas: {
      entreprise: "Un fabricant d'emballages de 80 salariés",
      avant: "Le commercial découvre en rendez-vous que le client attend un avoir depuis trois semaines. L'entretien tourne court.",
      avec: "La veille, la note signale la facture en litige, le devis en attente de 18 000 € et la dernière note de satisfaction.",
      resultat: "Vingt minutes de préparation rendues par rendez-vous, et aucun sujet sensible découvert devant le client.",
    },
  },
  sarah: {
    ton: "Chaleureux et attentionné",
    soulage: "L'administration des ventes et les commerciaux",
    declencheurs: ["Un devis est accepté, et l'acceptation est confirmée par un membre de l'équipe"],
    etapes: [
      "Lance le parcours d'accueil du nouveau client, en 7 étapes",
      "Envoie une question de satisfaction à 30 jours, puis tous les 6 mois",
      "Note de 0 à 6 : signale un client à risque à son responsable",
      "Note de 9 ou 10 : propose de demander un avis, puis une offre complémentaire au bon moment",
      "Suspend toute proposition si Victor ou Inès signale un problème en cours",
    ],
    lit: "Les devis acceptés, les notes de satisfaction, les signaux de Victor et d'Inès",
    produit: "Le parcours d'accueil, les enquêtes de satisfaction et les alertes sur les clients à risque",
    relais: "Elle reçoit les devis signés de Léa et confie à Nina les propositions à adresser plus tard.",
    cas: {
      entreprise: "Une société de nettoyage industriel de 120 salariés",
      avant: "Un client mécontent ne dit rien, ne renouvelle pas son contrat, et l'entreprise l'apprend à l'échéance.",
      avec: "À 30 jours, le client donne 4 sur 10 et cite les horaires de passage. Son responsable est alerté le jour même.",
      resultat: "Le problème est traité en une semaine au lieu d'être découvert à la résiliation.",
    },
  },
  victor: {
    ton: "Ferme et courtois",
    soulage: "La comptabilité",
    declencheurs: ["Une facture approche de son échéance ou la dépasse. La facture est lue dans votre outil, jamais créée ni modifiée"],
    etapes: [
      "Envoie un rappel courtois 3 jours avant l'échéance et une relance 7 jours après",
      "Prépare les relances à 15 et 30 jours de retard, que vous validez",
      "Note le motif si le client conteste, et suspend les relances",
      "Signale le client comme « en retard », ce qui suspend les propositions commerciales",
      "Vérifie juste avant chaque envoi que la facture n'a pas été payée entre-temps",
    ],
    lit: "Les factures et les règlements, en lecture seule",
    produit: "Les relances, la liste des retards et les motifs de litige",
    relais: "Il prévient Sarah et Max, qui cessent toute proposition tant que le retard n'est pas réglé.",
    cas: {
      entreprise: "Une entreprise de transport de 70 salariés",
      avant: "La comptable relance quand elle en a le temps, en fin de mois. Les factures sont payées avec 20 jours de retard en moyenne.",
      avec: "Chaque facture reçoit son rappel avant l'échéance et sa relance après. La comptable ne valide que les cas sensibles.",
      resultat: "Dans cet exemple, 8 jours de retard en moins sur 250 000 € facturés par mois, soit environ 65 000 € de trésorerie libérée.",
    },
  },
  ines: {
    ton: "Patient et clair",
    soulage: "L'administration des ventes et le service client",
    declencheurs: ["Un e-mail arrive sur la boîte du service client, remis par Alex"],
    etapes: [
      "Ouvre une demande par conversation et la classe par sujet",
      "Prépare une réponse tirée de votre base de connaissances",
      "Suit les délais et alerte avant tout dépassement",
      "Demande une note de satisfaction à la clôture",
      "Note basse ou demandes répétées : prévient Sarah",
    ],
    lit: "La boîte du service client, votre base de connaissances, votre logiciel de gestion en lecture seule",
    produit: "Les demandes classées, les réponses préparées et les alertes de délai",
    relais: "Elle reçoit les questions d'Alex et prévient Sarah quand un client montre des signes de mécontentement.",
    cas: {
      entreprise: "Un distributeur de pièces détachées de 40 salariés",
      avant: "Trois personnes répondent aux mêmes questions de délai de livraison, chacune dans sa boîte, sans suivi commun.",
      avec: "Chaque question devient une demande suivie, avec une réponse préparée à partir de la date de livraison réelle.",
      resultat: "Un délai de réponse ramené de 2 jours à 4 heures ouvrées dans cet exemple, et aucune question sans suite.",
    },
  },
  camille: {
    ton: "Le vôtre",
    soulage: "Toutes les personnes qui écrivent aux clients",
    declencheurs: ["Un assistant a un message à rédiger", "Vous corrigez un message dans l'onglet Valider"],
    etapes: [
      "Rédige avec votre profil de ton et 3 à 5 messages proches que vous avez déjà validés",
      "Mesure chaque correction que vous apportez dans Valider",
      "Ajoute les messages validés à ses exemples",
      "Chaque mois, propose des réglages du profil de ton, à accepter d'un clic",
    ],
    lit: "Vos messages validés et vos corrections",
    produit: "Les brouillons de toute l'équipe, publications LinkedIn comprises, et les réglages mensuels",
    relais: "Elle écrit pour Léa, Max, Nina, Sarah, Victor et Inès. Aucun message ne part sans elle, ni sans vous.",
    cas: {
      entreprise: "Un cabinet de conseil en sécurité de 30 salariés",
      avant: "Les premiers messages préparés sont corrects mais trop formels. L'équipe en réécrit un sur deux.",
      avec: "Après un mois de corrections, les messages reprennent les tournures de la maison et le tutoiement réservé aux clients historiques.",
      resultat: "Dans cet exemple, 7 messages sur 10 validés sans retouche le deuxième mois, contre 5 sur 10 le premier.",
    },
  },
}

// Ce que chaque assistant consulte, découpé en pastilles pour le schéma « Ce qui entre, ce qui sort » (mêmes éléments que `lit`).
export const SOURCES: Record<string, string[]> = {
  alex: ["Votre messagerie (Gmail ou Outlook)", "L'agenda", "L'état de chaque contact"],
  hugo: ["Le formulaire du site", "La boîte de réception", "Votre barème"],
  paul: ["Les pièces jointes", "Les dictées", "Les dossiers clients"],
  lea: ["Les devis envoyés", "Les réponses reçues, transmises par Alex"],
  max: ["L'historique des commandes, en lecture seule", "L'historique des factures, en lecture seule"],
  nina: ["Les séquences demandées", "Les réponses reçues"],
  jules: ["L'agenda", "La fiche complète du contact"],
  sarah: ["Les devis acceptés", "Les notes de satisfaction", "Les signaux de Victor et d'Inès"],
  victor: ["Les factures, en lecture seule", "Les règlements, en lecture seule"],
  ines: ["La boîte du service client", "Votre base de connaissances", "Votre logiciel de gestion, en lecture seule"],
  camille: ["Vos messages validés", "Vos corrections"],
}
