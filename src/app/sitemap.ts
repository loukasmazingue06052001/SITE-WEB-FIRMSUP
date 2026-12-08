import type { MetadataRoute } from "next"
import { ASSISTANTS } from "@/content/assistants"

const BASE = "https://www.firmsup.fr"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/assistants", "/cockpit", "/tarifs", "/diagnostic", "/about", "/contact", "/mentions-legales", "/politique-de-confidentialite", "/cgu"]
  return [...pages, ...ASSISTANTS.map((a) => `/assistants/${a.slug}`)].map((p) => ({ url: `${BASE}${p}`, lastModified: new Date() }))
}
