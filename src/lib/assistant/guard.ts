/* ═══════════════════════════════════════════════════════════
   GARDE-FOU DE L'ASSISTANT FAQ
   Aucune réponse ne doit contenir un prix, un pourcentage ou une durée
   absents du contenu du site. On repère chaque nombre suivi d'une unité
   (€, %, heures, minutes, jours, semaines, mois, ans) et on vérifie que
   le même couple nombre + unité existe dans la base de connaissances.
   En cas de doute on bloque : mieux vaut renvoyer vers l'audit
   qu'afficher un chiffre inventé.
   ═══════════════════════════════════════════════════════════ */

const NUMBER_WORDS: Record<string, string> = {
  // français
  un: "1", une: "1", premier: "1", première: "1", deux: "2", deuxième: "2",
  trois: "3", troisième: "3", quatre: "4", cinq: "5", six: "6", sept: "7",
  huit: "8", neuf: "9", dix: "10", onze: "11", douze: "12", quinze: "15",
  vingt: "20", trente: "30", quarante: "40", cinquante: "50", soixante: "60",
  cent: "100", mille: "1000",
  // anglais
  one: "1", first: "1", two: "2", second: "2", three: "3", third: "3",
  four: "4", five: "5", seven: "7", eight: "8", nine: "9", ten: "10",
  eleven: "11", twelve: "12", fifteen: "15", twenty: "20", thirty: "30",
  forty: "40", fifty: "50", sixty: "60", hundred: "100", thousand: "1000",
}

const WORDS_RE = new RegExp(`(?<![\\p{L}\\d])(${Object.keys(NUMBER_WORDS).join("|")})(?![\\p{L}\\d])`, "giu")

// Nombre (ou fourchette « 2 à 4 », « 24-48 ») suivi d'une unité
const FIGURE_RE =
  /(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|à|to|ou|or)\s*(\d+(?:[.,]\d+)?))?\s*(€|euros?|eur|%|pour ?cent|percent|heures?|hours?|hrs?|h|minutes?|mins?|jours?|days?|semaines?|weeks?|mois|months?|années?|ans?|years?)(?!\p{L})/giu

function normalize(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[  ]/g, " ")
      .replace(WORDS_RE, (word) => NUMBER_WORDS[word] ?? word)
      // Séparateurs de milliers : « 1 000 », « 12 000 », « 1,000 »
      .replace(/(?<![\d.,])(\d{1,3})((?:[ ,]\d{3})+)(?!\d)/g, (_, head: string, rest: string) => head + rest.replace(/[ ,]/g, ""))
  )
}

function canonicalUnit(unit: string): string {
  if (unit === "€" || unit.startsWith("eur")) return "€"
  if (unit === "%" || unit.startsWith("pour") || unit === "percent") return "%"
  if (unit.startsWith("min")) return "min"
  if (unit === "h" || unit.startsWith("heure") || unit.startsWith("hour") || unit.startsWith("hr")) return "h"
  if (unit.startsWith("jour") || unit.startsWith("day")) return "jour"
  if (unit.startsWith("semaine") || unit.startsWith("week")) return "semaine"
  if (unit === "mois" || unit.startsWith("month")) return "mois"
  return "an"
}

// Ensemble des couples « nombre unité » présents dans un texte, ex. « 1000 € », « 12 mois »
export function extractFigures(text: string): Set<string> {
  const figures = new Set<string>()
  const normalized = normalize(text)
  for (const [, first, second, rawUnit = ""] of normalized.matchAll(FIGURE_RE)) {
    const unit = canonicalUnit(rawUnit)
    for (const value of [first, second]) {
      if (value) figures.add(`${Number(value.replace(",", "."))} ${unit}`)
    }
  }
  // Symbole avant le montant, usage anglais : « €1,000 »
  for (const [, value = ""] of normalized.matchAll(/€\s*(\d+(?:[.,]\d+)?)/gu)) {
    figures.add(`${Number(value.replace(",", "."))} €`)
  }
  return figures
}

// Chiffres de la réponse introuvables dans le contenu du site (vide = réponse acceptée)
export function findUnsupportedFigures(answer: string, allowed: Set<string>): string[] {
  return [...extractFigures(answer)].filter((figure) => !allowed.has(figure))
}
