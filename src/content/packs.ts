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
    pourQui: "Toute la chaîne, de la demande au paiement.",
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
    pourQui: "Votre équipe commerciale, du devis au client fidèle.",
    annuel: 69,
    mensuel: 79,
    miseEnPlace: 6000,
    assistants: ["lea", "max", "nina", "jules", "sarah", "camille"],
    essentiel: [
      "6 assistants : devis, clients dormants, prospects, rendez-vous, fidélisation, ton",
      "Le cockpit 4 onglets, sur ordinateur et sur téléphone",
      "L'onglet Apport de valeur",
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
    pourQui: "Démarrer par ce qui rapporte le plus vite.",
    annuel: 39,
    mensuel: 49,
    miseEnPlace: 3900,
    assistants: ["lea", "max"],
    essentiel: [
      "Léa : chaque devis relancé à 3, 7 et 14 jours",
      "Max : les clients qui ralentissent, repérés et recontactés",
      "Le cockpit : Ma journée, Valider, Apport de valeur",
      "Premiers résultats 7 jours après vos exports",
      "3 revues pendant les 90 premiers jours",
    ],
    logiciel: ["Ma journée", "Valider", "Apport de valeur"],
    accompagnement: ["3 revues de résultats", "Assistance sous 4 heures ouvrées"],
    heures: "Le temps des relances de devis et des clients dormants",
  },
]

export const LIGNES_COMPARAISON: { label: string; valeurs: [string, string, string] }[] = [
  { label: "Assistants", valeurs: ["Les 11", "6", "2 (Léa et Max)"] },
  { label: "Relance des devis et clients dormants", valeurs: ["Oui", "Oui", "Oui"] },
  { label: "Suivi des prospects, brief avant rendez-vous, fidélisation", valeurs: ["Oui", "Oui", "Non"] },
  { label: "Accueil des demandes, documents, assistance client", valeurs: ["Oui", "Non", "Non"] },
  { label: "Encaissement des factures (Victor)", valeurs: ["Oui", "Non", "Non"] },
  { label: "Cockpit sur ordinateur", valeurs: ["4 onglets", "4 onglets", "3 onglets"] },
  { label: "Version mobile", valeurs: ["Oui", "Oui", "Non"] },
  { label: "Bureau 3D et modules de gestion", valeurs: ["Oui", "Non", "Non"] },
  { label: "Formation", valeurs: ["Par poste", "Équipe commerciale", "Non"] },
  { label: "Revues de valeur", valeurs: ["Chaque trimestre", "Chaque trimestre", "3 pendant 90 jours"] },
  { label: "Assistance", valeurs: ["Prioritaire : 4 h, 1 h si un envoi est bloqué", "4 heures ouvrées", "4 heures ouvrées"] },
  { label: "Mise en place (une fois)", valeurs: ["À partir de 8 000 €, selon les outils et les postes à brancher", "6 000 €", "3 900 €"] },
]
