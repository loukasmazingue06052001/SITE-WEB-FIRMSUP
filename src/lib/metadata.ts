import type { Metadata } from "next"

// Titre + description propres à une page, recopiés dans Open Graph.
// Next fusionne les métadonnées de façon superficielle : un `openGraph`
// défini ici remplace entièrement celui du layout racine, d'où la
// répétition de type/locale/siteName.
export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "fr_FR",
      siteName: "Firmsup",
    },
  }
}
