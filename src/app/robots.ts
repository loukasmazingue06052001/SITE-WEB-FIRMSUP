import type { MetadataRoute } from "next"

// Moteurs de recherche et moteurs de réponse (ChatGPT, Perplexity, Claude) explicitement autorisés
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User"], allow: "/" },
    ],
    sitemap: "https://www.firmsup.fr/sitemap.xml",
    host: "https://www.firmsup.fr",
  }
}
