import type { MetadataRoute } from "next"
import { ASSISTANTS } from "@/content/assistants"
import { POSTES } from "@/content/postes"

const BASE = "https://www.firmsup.fr"
const MAJ = new Date("2026-12-16")

export default function sitemap(): MetadataRoute.Sitemap {
  const principales = ["", "/tarifs", "/assistants", "/postes", "/cockpit", "/rentabilite", "/methode", "/securite", "/diagnostic"]
  const secondaires = ["/about", "/contact", "/mentions-legales", "/politique-de-confidentialite", "/cgu"]
  return [
    ...principales.map((p) => ({ url: `${BASE}${p}`, lastModified: MAJ, priority: p === "" ? 1 : 0.8 })),
    ...POSTES.map((p) => ({ url: `${BASE}/postes/${p.slug}`, lastModified: MAJ, priority: 0.8 })),
    ...ASSISTANTS.map((a) => ({ url: `${BASE}/assistants/${a.slug}`, lastModified: MAJ, priority: 0.7 })),
    ...secondaires.map((p) => ({ url: `${BASE}${p}`, lastModified: MAJ, priority: 0.3 })),
  ]
}
