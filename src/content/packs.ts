// Les trois packs, validés par Loukas le 16/12/2026. Prix hors taxes, par utilisateur et par mois.
// Prix alignés le 17/12/2026 sur la grille voulue par Loukas (790, 1 090 et 1 400 € par mois selon la taille) :
// à 99 € par utilisateur, 8, 11 et 14 utilisateurs donnent 792, 1 089 et 1 386 €.

export type Pack = {
  slug: string
  nom: string
  pourQui: string
  recommande?: boolean
  annuel: number
  mensuel: number
  miseEnPlace: number
  // Vrai quand le prix de mise en place est un point de départ (selon les outils et les postes à brancher)
  aPartirDe?: boolean
  assistants: string[]
  essentiel: string[]
  logiciel: string[]
  accompagnement: string[]
  heures: string
}

export const MINIMUM_UTILISATEURS = 3
export const DIAGNOSTIC = 2000

export const PACKS: Pack[] = [
  {
    slug: "complet",
    nom: "Firms'up complet",
    pourQui: "Toute la chaîne, de la demande au paiement, réglée sur vos process.",
    recommande: true,
    annuel: 99,
    mensuel: 119,
    // Décision de Loukas du 18/12/2026 : « à partir de 8 000 €, selon les outils et postes à brancher »
    miseEnPlace: 8000,
    aPartirDe: true,
    assistants: ["alex", "hugo", "paul", "lea", "max", "nina", "jules", "sarah", "victor", "ines", "camille"],
    essentiel: [
      "Les 11 assistants, du tri des e-mails à l'encaissement",
      "Le cockpit complet, sur ordinateur et sur téléphone",
      "Le bureau 3D et l'onglet Apport de valeur",
      "Les modules de gestion, activables selon vos besoins",
      "Branché sur votre logiciel de gestion, votre messagerie, votre CRM et vos logiciels spécifiques",
      "La formation de votre équipe, par poste",
      "Une revue de valeur chaque trimestre",
    ],
    logiciel: ["Cockpit 4 onglets", "Bureau 3D", "Version mobile", "Apport de valeur", "Modules de gestion"],
    accompagnement: ["Formation par poste", "Revue trimestrielle", "Assistance prioritaire : 4 h ouvrées, 1 h si un envoi est bloqué"],
    heures: "Environ 35 heures par semaine pour une PME de 20 à 50 salariés (scénario moyen)",
  },
  {
    slug: "commercial",
    nom: "Commercial",
    pourQui: "Le développement commercial, du devis au client fidèle.",
    annuel: 69,
    mensuel: 79,
    miseEnPlace: 6000,
    assistants: ["lea", "max", "nina", "jules", "sarah", "camille"],
    essentiel: [
      "6 assistants : devis, clients dormants, prospects, rendez-vous, fidélisation, ton",
      "Le cockpit 4 onglets, sur ordinateur et sur téléphone",
      "L'onglet Apport de valeur",
      "Branché sur votre logiciel de gestion, votre messagerie, votre CRM et votre agenda",
      "La formation de l'équipe commerciale",
      "Une revue de valeur chaque trimestre",
    ],
    logiciel: ["Cockpit 4 onglets", "Version mobile", "Apport de valeur"],
    accompagnement: ["Formation de l'équipe commerciale", "Revue trimestrielle", "Assistance sous 4 heures ouvrées"],
    heures: "Environ 7 heures par commercial et par semaine",
  },
  {
    slug: "relance",
    nom: "Relance",
    pourQui: "Vos deux plus grosses pertes : devis sans réponse et clients inactifs.",
    annuel: 39,
    mensuel: 49,
    miseEnPlace: 3900,
    assistants: ["lea", "max"],
    essentiel: [
      "Léa : chaque devis relancé à 3, 7 et 14 jours",
      "Max : les clients qui ralentissent, repérés et recontactés",
      "Le cockpit : Ma journée, Valider, Apport de valeur",
      "Branché sur votre logiciel de gestion et votre messagerie",
      "Premiers résultats 7 jours après vos exports",
      "3 revues pendant les 90 premiers jours",
    ],
    logiciel: ["Ma journée", "Valider", "Apport de valeur"],
    accompagnement: ["3 revues de résultats", "Assistance sous 4 heures ouvrées"],
    heures: "Le temps des relances de devis et des clients dormants",
  },
]

export type LigneComparaison = { label: string; valeurs: [string, string, string] }

// Tableau détaillé, par rubrique. La sécurité et les garanties sont les mêmes dans les trois packs (pages /securite et offre.ts).
export const GROUPES_COMPARAISON: { titre: string; lignes: LigneComparaison[] }[] = [
  {
    titre: "Les assistants",
    lignes: [
      { label: "Assistants", valeurs: ["Les 11", "6", "2 (Léa et Max)"] },
      { label: "Relance des devis et clients dormants", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Suivi des prospects, brief avant rendez-vous, fidélisation", valeurs: ["Oui", "Oui", "Non"] },
      { label: "Réglage du ton de vos messages (Camille)", valeurs: ["Oui", "Oui", "Non"] },
      { label: "Accueil des demandes, documents, assistance client", valeurs: ["Oui", "Non", "Non"] },
      { label: "Encaissement des factures (Victor)", valeurs: ["Oui", "Non", "Non"] },
      { label: "Tri des e-mails et priorités du matin (Alex)", valeurs: ["Oui", "Non", "Non"] },
    ],
  },
  {
    titre: "Le logiciel",
    lignes: [
      { label: "Cockpit sur ordinateur", valeurs: ["4 onglets", "4 onglets", "3 onglets"] },
      { label: "Onglet Apport de valeur : marge récupérée et temps gagné", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Version mobile", valeurs: ["Oui", "Oui", "Non"] },
      { label: "Bureau 3D et modules de gestion", valeurs: ["Oui", "Non", "Non"] },
      { label: "Journal de chaque action : qui, quoi, quand", valeurs: ["Oui", "Oui", "Oui"] },
    ],
  },
  {
    titre: "Les branchements",
    lignes: [
      { label: "Votre logiciel de gestion (devis, commandes), en connexion directe ou par export", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Votre messagerie (Gmail ou Outlook)", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Votre CRM et votre agenda", valeurs: ["Oui", "Oui", "Non"] },
      { label: "Factures, documents reçus et boîte des demandes", valeurs: ["Oui", "Non", "Non"] },
      { label: "Intégrations à vos logiciels spécifiques", valeurs: ["Oui, chiffrées au diagnostic", "Sur demande", "Sur demande"] },
    ],
  },
  {
    titre: "Sécurité et données",
    lignes: [
      { label: "Validation humaine de tout envoi", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Une instance isolée par client", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Données hébergées en Europe, sur des serveurs Hetzner", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Connexion protégée par double authentification", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Vos outils lus, jamais modifiés", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Données exportables à tout moment", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Dossier de sécurité pour votre prestataire informatique", valeurs: ["Oui", "Oui", "Oui"] },
    ],
  },
  {
    titre: "Accompagnement et garanties",
    lignes: [
      { label: "Formation", valeurs: ["Par poste", "Équipe commerciale", "Non"] },
      { label: "Revues de valeur", valeurs: ["Chaque trimestre", "Chaque trimestre", "3 pendant 90 jours"] },
      { label: "Assistance", valeurs: ["Prioritaire : 4 h, 1 h si un envoi est bloqué", "4 heures ouvrées", "4 heures ouvrées"] },
      { label: "Les 90 premiers jours mesurés face à un groupe témoin", valeurs: ["Oui", "Oui", "Oui"] },
      { label: "Les trois garanties", valeurs: ["Oui", "Oui", "Oui"] },
    ],
  },
  {
    titre: "Le prix",
    lignes: [
      { label: "Par utilisateur et par mois, à l'année", valeurs: ["99 €", "69 €", "39 €"] },
      { label: "Mise en place (une fois)", valeurs: ["À partir de 8 000 €, selon les outils et les postes à brancher", "6 000 €", "3 900 €"] },
    ],
  },
]
