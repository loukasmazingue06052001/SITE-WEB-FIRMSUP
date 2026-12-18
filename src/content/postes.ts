// Heures rendues par poste : scénario moyen d'une PME de 20 à 50 salariés.
// Source : modèle « gain-temps-par-role-et-taille.xlsx » du 12/12/2026 (hypothèses, mesurées pendant le pilote).
// Le temps de validation par l'humain (30 secondes par proposition) est déjà déduit.

export type Poste = {
  slug: string
  nom: string
  parSemaine: number // heures rendues par personne et par semaine
  fourchette: string // scénario bas à haut, par semaine
  coutHoraire: number // coût horaire chargé retenu (€/h), hypothèse du modèle
  effectifType: number // personnes à ce poste dans une PME de 20 à 50 salariés (hypothèse)
  assistants: string[]
  taches: string[]
}

export const SEMAINES_PAR_AN = 45

export const POSTES: Poste[] = [
  {
    slug: "adv",
    nom: "Administration des ventes",
    parSemaine: 11.8,
    fourchette: "4 h 36 à 18 h 30",
    coutHoraire: 32,
    effectifType: 1,
    assistants: ["paul", "ines", "alex"],
    taches: [
      "Saisie des commandes, bons de livraison et certificats reçus",
      "Accusés de réception et dates promises reportées sur l'affaire",
      "Relance des fournisseurs en retard",
      "Réponses aux questions des clients sur les délais",
      "Client prévenu d'un retard avant qu'il n'appelle",
    ],
  },
  {
    slug: "commercial",
    nom: "Commercial",
    parSemaine: 7.4,
    fourchette: "3 h 06 à 11 h 06",
    coutHoraire: 45,
    effectifType: 2,
    assistants: ["lea", "max", "nina", "jules", "sarah"],
    taches: [
      "Relance de chaque devis à 3, 7 et 14 jours",
      "Clients qui ralentissent repérés et recontactés",
      "Suivi des prospects qui ne sont pas prêts aujourd'hui",
      "Note de préparation reçue la veille de chaque rendez-vous",
      "Accueil des nouveaux clients et demandes d'avis",
    ],
  },
  {
    slug: "chiffreur",
    nom: "Chiffreur",
    parSemaine: 3.7,
    fourchette: "1 h 36 à 5 h 30",
    coutHoraire: 40,
    effectifType: 1,
    assistants: ["hugo", "paul"],
    taches: [
      "Demande de prix lue et fiche de pré-chiffrage préparée",
      "Prix déjà faits pour la même référence retrouvés",
      "Portails acheteurs surveillés, échéances signalées",
    ],
  },
  {
    slug: "comptabilite",
    nom: "Comptabilité",
    parSemaine: 2.7,
    fourchette: "1 h 12 à 4 h",
    coutHoraire: 35,
    effectifType: 1,
    assistants: ["victor"],
    taches: [
      "Relance de chaque facture avant et après l'échéance",
      "Litiges suivis, sans relance automatique pendant le litige",
      "Acomptes non payés rappelés",
      "Livraisons non facturées signalées",
    ],
  },
  {
    slug: "direction",
    nom: "Direction",
    parSemaine: 1.9,
    fourchette: "1 h 06 à 2 h 24",
    coutHoraire: 80,
    effectifType: 1,
    assistants: ["alex", "camille"],
    taches: [
      "Priorités du jour préparées chaque matin",
      "Synthèse du lundi : devis, encaissements, alertes",
      "Réponses aux avis Google préparées",
      "Tous les messages rédigés dans le ton de l'entreprise",
    ],
  },
]

// Heures rendues pour toute une PME de 20 à 50 salariés, scénario moyen (modèle du 12/12/2026)
export const HEURES_ENTREPRISE_SEMAINE = 35

// Les durées se lisent en heures et minutes (3 h 42), jamais en heures décimales (3,7 h) : demande de Loukas, 18/12/2026.
export const formatHeures = (h: number) => {
  const minutes = Math.round(h * 60)
  const reste = minutes % 60
  return reste === 0 ? `${Math.floor(minutes / 60)}\u00a0h` : `${Math.floor(minutes / 60)}\u00a0h\u00a0${String(reste).padStart(2, "0")}`
}
export const formatEuros = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`
