// Contenu des pages /postes/[slug] : une page par métier, écrite pour répondre aux questions que se pose ce poste.
// Les heures viennent de postes.ts (scénario moyen, hypothèses). Aucun chiffre externe non sourcé.

export type PagePoste = {
  slug: string
  titreSeo: string
  descriptionSeo: string
  accroche: string
  intro: string
  journee: { avant: string; avec: string }[]
  questions: { q: string; r: string }[]
}

export const PAGES_POSTES: PagePoste[] = [
  {
    slug: "adv",
    titreSeo: "Administration des ventes : moins de saisie, plus de suivi",
    descriptionSeo:
      "Commandes, accusés de réception, retards fournisseurs : les assistants Firms'up préparent la saisie et les relances de l'ADV. Environ 11,8 heures rendues par semaine.",
    accroche: "Moins de ressaisie, plus de temps pour vos clients.",
    intro:
      "L'administration des ventes passe une grande partie de sa semaine à recopier des documents et à courir après des informations. Paul, Inès et Alex reprennent cette part répétitive. Votre ADV relit, corrige si besoin et valide.",
    journee: [
      { avant: "Chaque bon de commande reçu est recopié à la main dans le logiciel de gestion.", avec: "Paul extrait les champs du document. Votre ADV relit seulement les points incertains." },
      { avant: "Les dates promises par les fournisseurs se perdent dans les e-mails.", avec: "Chaque accusé de réception est rattaché à l'affaire, avec la date promise." },
      { avant: "Le client appelle pour savoir où en est sa commande.", avec: "Inès prépare la réponse et prévient le client d'un retard avant qu'il n'appelle." },
      { avant: "La matinée commence par le tri de dizaines d'e-mails.", avec: "Alex distribue le courrier et prépare les priorités du jour." },
    ],
    questions: [
      { q: "Mon ADV va-t-elle être remplacée ?", r: "Non. Les assistants retirent la ressaisie et les relances répétitives. Votre ADV garde la relation client, les arbitrages et la validation de tout ce qui part." },
      { q: "Et si un document est mal lu ?", r: "Les champs incertains sont signalés et ne sont jamais enregistrés sans relecture. Rien n'est modifié dans votre logiciel de gestion sans validation." },
      { q: "Faut-il changer de logiciel de gestion ?", r: "Non. Firms'up se branche sur votre logiciel actuel, par connexion directe quand elle existe, par export sinon." },
    ],
  },
  {
    slug: "commercial",
    titreSeo: "Commerciaux : chaque devis relancé, chaque rendez-vous préparé",
    descriptionSeo:
      "Relance des devis à 3, 7 et 14 jours, clients dormants, prospects, brief avant rendez-vous : environ 7,4 heures rendues par commercial et par semaine avec Firms'up.",
    accroche: "Vendre, plutôt que relancer et préparer.",
    intro:
      "Un commercial relance les gros devis quand il y pense, prépare ses rendez-vous dans la voiture et découvre trop tard qu'un client a cessé de commander. Léa, Max, Nina, Jules et Sarah s'en occupent. Le commercial garde la relation et décide.",
    journee: [
      { avant: "Seuls les plus gros devis sont relancés, quand il reste du temps.", avec: "Léa prépare la relance de chaque devis à 3, 7 et 14 jours, dans votre ton." },
      { avant: "Un client régulier qui ralentit passe inaperçu.", avec: "Max le repère et propose une reprise de contact, les meilleurs clients d'abord." },
      { avant: "Le rendez-vous se prépare en relisant l'historique sur le parking.", avec: "Jules envoie la veille une note d'une page : devis ouverts, incidents, interlocuteurs." },
      { avant: "Les prospects pas prêts aujourd'hui sont oubliés.", avec: "Nina les suit et vous dit quand les rappeler." },
    ],
    questions: [
      { q: "Mes clients vont-ils recevoir des messages de robot ?", r: "Non. Chaque message est rédigé dans le ton de votre entreprise et validé par un commercial avant de partir. Une réponse du client arrête aussitôt la séquence." },
      { q: "Mes commerciaux vont-ils se sentir surveillés ?", r: "Le cockpit compte le travail des assistants, pas celui des personnes. Il sert à décider quoi valider et qui appeler." },
      { q: "Combien de temps faut-il pour valider ?", r: "Environ 30 secondes par proposition. Ce temps est déjà déduit des heures rendues indiquées." },
    ],
  },
  {
    slug: "chiffreur",
    titreSeo: "Chiffreur : pré-chiffrage préparé, prix passés retrouvés",
    descriptionSeo:
      "Demandes de prix lues, fiche de pré-chiffrage, prix déjà faits pour la même référence, portails acheteurs surveillés : environ 3,7 heures rendues par semaine au chiffreur.",
    accroche: "Chiffrer, plutôt que chercher.",
    intro:
      "Le chiffreur perd du temps à relire des demandes incomplètes et à retrouver ce qui a déjà été chiffré. Hugo et Paul préparent le terrain. Le prix reste l'affaire du chiffreur.",
    journee: [
      { avant: "Une demande de prix arrive en pièce jointe, avec des informations manquantes.", avec: "Hugo la lit, prépare une fiche de pré-chiffrage et liste les questions à poser au client." },
      { avant: "Le prix fait il y a deux ans pour la même pièce est introuvable.", avec: "Paul retrouve les devis passés pour la même référence ou une référence proche." },
      { avant: "Une consultation sur un portail acheteur expire sans qu'on l'ait vue.", avec: "Les portails sont surveillés et les échéances signalées." },
    ],
    questions: [
      { q: "L'assistant fixe-t-il les prix ?", r: "Jamais. Il prépare les informations. Le prix est fixé et validé par votre chiffreur." },
      { q: "Nos plans et nos prix sont confidentiels.", r: "Chaque client dispose d'une instance isolée. Vos documents ne sont pas mélangés à ceux d'une autre entreprise et restent exportables à tout moment." },
      { q: "Cela fonctionne-t-il avec nos formats de demandes ?", r: "Le diagnostic recense vos formats réels. Les assistants sont réglés dessus pendant la mise en place." },
    ],
  },
  {
    slug: "comptabilite",
    titreSeo: "Comptabilité : relance des factures impayées, sans gêne",
    descriptionSeo:
      "Relance avant et après échéance, litiges suivis, acomptes rappelés, livraisons non facturées signalées : environ 2,7 heures rendues par semaine à la comptabilité.",
    accroche: "Des factures payées à l'heure, sans relance gênante.",
    intro:
      "Relancer un bon client gêne, alors la relance attend. Victor s'en charge au bon moment et sur le bon ton, et s'arrête dès qu'un litige est ouvert. Votre comptable valide.",
    journee: [
      { avant: "Les relances partent quand quelqu'un a le temps, souvent tard.", avec: "Victor prépare un rappel courtois avant l'échéance, puis des relances graduées après." },
      { avant: "Un client en litige reçoit une relance et le ton monte.", avec: "Pendant un litige, aucune relance automatique. Le litige est suivi à part." },
      { avant: "Une livraison partie n'a jamais été facturée.", avec: "Les livraisons non facturées et les acomptes non payés sont signalés." },
    ],
    questions: [
      { q: "Les factures sont-elles émises par Firms'up ?", r: "Non. Elles restent émises par votre logiciel de gestion. Le cockpit les affiche en lecture seule." },
      { q: "Le commercial est-il prévenu ?", r: "Oui. Un retard de paiement ou un litige apparaît dans la note préparée avant chaque rendez-vous avec ce client." },
      { q: "Pourquoi relancer avant l'échéance ?", r: "Un rappel courtois quelques jours avant l'échéance évite souvent l'oubli. En Hauts-de-France, le retard moyen de paiement était de 13,9 jours au 1er semestre 2025 (Altares)." },
    ],
  },
  {
    slug: "direction",
    titreSeo: "Dirigeant de PME : vos priorités prêtes chaque matin",
    descriptionSeo:
      "Priorités du jour, synthèse du lundi, réponses aux avis, ton de l'entreprise : environ 1,9 heure rendue par semaine au dirigeant, et une vue claire sur la marge récupérée.",
    accroche: "Une vue claire, chaque matin, sans tableau à remplir.",
    intro:
      "Le dirigeant trie son courrier, cherche où en sont les devis et apprend les mauvaises nouvelles en réunion. Alex et Camille lui préparent l'essentiel. L'onglet Apport de valeur montre ce que l'équipe a gagné.",
    journee: [
      { avant: "La journée commence par une boîte de réception pleine.", avec: "Alex prépare les priorités du jour : quoi valider, qui appeler." },
      { avant: "Savoir où en sont les devis demande trois appels.", avec: "La synthèse du lundi réunit devis, encaissements et alertes sur une page." },
      { avant: "Les avis Google restent sans réponse.", avec: "Camille prépare une réponse dans le ton de l'entreprise, à valider." },
    ],
    questions: [
      { q: "Comment savoir si cela rapporte ?", r: "L'onglet Apport de valeur compte le temps gagné et la marge récupérée, assistant par assistant. Les 90 premiers jours sont comparés à un groupe témoin." },
      { q: "Combien de temps la mise en place me demande-t-elle ?", r: "Le diagnostic demande environ 2 heures d'entretien. Ensuite, nous faisons la mise en place pour vous." },
      { q: "Et si nous arrêtons ?", r: "Vous exportez vos données. Vos outils n'ont pas été modifiés : rien n'est à défaire." },
    ],
  },
]

export const pagePoste = (slug: string) => PAGES_POSTES.find((p) => p.slug === slug)
