/* Fil d'Ariane en données structurées (BreadcrumbList), lu par Google et par les moteurs de réponse. Rien n'est affiché. */
const BASE = "https://www.firmsup.fr"

export function FilAriane({ etapes }: { etapes: [nom: string, chemin: string][] }) {
  const donnees = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Accueil", ""] as [string, string], ...etapes].map(([name, chemin], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${BASE}${chemin}`,
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />
}
