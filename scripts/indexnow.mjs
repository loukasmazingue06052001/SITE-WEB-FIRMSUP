// Prévient Bing et les moteurs compatibles IndexNow après chaque mise en production.
// Lancé après le build, uniquement sur la production Vercel. Un échec n'arrête jamais le déploiement.
import { readFileSync } from "node:fs"

const HOTE = "www.firmsup.fr"
const CLE = "730914ddd4a8fa7fbd33378e4fa2f43a"

if (process.env.VERCEL_ENV !== "production") {
  console.log("IndexNow : ignoré hors production.")
  process.exit(0)
}
try {
  const xml = readFileSync(".next/server/app/sitemap.xml.body", "utf8")
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOTE, key: CLE, keyLocation: `https://${HOTE}/${CLE}.txt`, urlList }),
  })
  console.log(`IndexNow : ${urlList.length} adresses envoyées, réponse ${r.status}.`)
} catch (e) {
  console.log("IndexNow : envoi non abouti, sans effet sur le site.", e?.message ?? e)
}
