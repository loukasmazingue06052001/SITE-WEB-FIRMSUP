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
