/* ═══════════════════════════════════════════════════════════
   GÉNÈRE src/lib/assistant/site-content.ts
   Texte des pages du site, lu par l'assistant FAQ. La FAQ n'y figure
   pas : l'assistant la lit directement dans src/content/faq.ts.

   Usage : lancer le site (npm run dev), puis `npm run knowledge`.
   À relancer après toute modification du texte d'une page listée ici.
   ═══════════════════════════════════════════════════════════ */

import { writeFileSync } from "node:fs"

const BASE = process.env.SITE_URL ?? "http://localhost:3000"
const OUT = "src/lib/assistant/site-content.ts"

// Exclues volontairement : le simulateur (/ce-que-ca-vous-rapporte), dont
// les chiffres sont des valeurs de curseurs et non des engagements, et les
// pages légales.
const PAGES = [
  ["/", "Accueil (page /)"],
  ["/produits", "Les 9 systèmes (page /produits)"],
  ["/comment-ca-marche", "Comment ça marche (page /comment-ca-marche)"],
  ["/tarifs", "Tarifs (page /tarifs)"],
  ["/audit", "L'audit (page /audit)"],
  ["/about", "À propos (page /about)"],
  ["/demo", "Démo (page /demo)"],
  ["/contact", "Contact (page /contact)"],
]

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }

function decode(text) {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const hex = entity[1].toLowerCase() === "x"
      return String.fromCodePoint(parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10))
    }
    return ENTITIES[entity.toLowerCase()] ?? match
  })
}

function pageText(html, path) {
  const main = html.match(/<main[\s\S]*<\/main>/i)
  if (!main) throw new Error(`Pas de <main> sur ${path}`)
  const text = main[0]
    // Code, formulaires et boutons : du bruit pour l'assistant
    .replace(/<(script|style|noscript|svg|form|select|button|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<h[1-3]\b[^>]*>/gi, "\n## ")
    .replace(/<\/h[1-3]>/gi, "\n")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<\/(p|div|section|article|details|summary|li|h[4-6]|tr|ul|ol)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
  return decode(text)
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line, i, all) => line && line !== "-" && line !== "##" && line !== all[i - 1])
    .join("\n")
}

try {
  const sections = []
  for (const [path, title] of PAGES) {
    const res = await fetch(BASE + path)
    if (!res.ok) throw new Error(`${path} : HTTP ${res.status}`)
    sections.push(`# ${title}\n${pageText(await res.text(), path)}`)
  }
  const content = sections.join("\n\n")
  writeFileSync(
    OUT,
    "// Généré par scripts/build-knowledge.mjs - ne pas modifier à la main.\n" +
      "// Relancer `npm run knowledge` (site lancé) après toute modification d'une page.\n\n" +
      `export const SITE_CONTENT = ${JSON.stringify(content)}\n`,
  )
  console.log(`${OUT} : ${PAGES.length} pages, ${content.length} caractères`)
} catch (error) {
  console.error(`Échec : ${error.message}`)
  console.error(`Le site doit tourner sur ${BASE} (npm run dev).`)
  process.exit(1)
}
