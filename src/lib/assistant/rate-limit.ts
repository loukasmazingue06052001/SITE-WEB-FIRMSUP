import { createHash, randomBytes } from "node:crypto"

/* ═══════════════════════════════════════════════════════════
   LIMITES DE L'ASSISTANT FAQ - en mémoire du serveur
   Par visiteur (empreinte hachée de l'IP, jamais l'IP en clair) et un
   plafond global qui sert de fusible sur le coût. Seuls des compteurs
   sont gardés, effacés au bout de 24 h ; aucune conversation.

   ⚠️ Sur un hébergement serverless (Vercel…), chaque instance a sa
   propre mémoire : les limites deviennent approximatives. Passer alors
   à un stockage partagé de compteurs, hébergé dans l'UE.
   ═══════════════════════════════════════════════════════════ */

const LIMITS = { perHour: 15, perDay: 40, globalPerDay: 1000 }
const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR

// Sel propre au processus : l'empreinte ne permet pas de retrouver l'IP
const SALT = randomBytes(16).toString("hex")

interface Window {
  count: number
  resetAt: number
}

const visitors = new Map<string, { hour: Window; day: Window }>()
let global: Window = { count: 0, resetAt: Date.now() + DAY }

export function visitorKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  const ip = forwarded || request.headers.get("x-real-ip") || "inconnu"
  return createHash("sha256").update(SALT + ip).digest("hex").slice(0, 32)
}

export type LimitResult = { ok: true } | { ok: false; reason: "visitor" | "global" }

// Compte un message ; refuse si le visiteur ou le site a atteint sa limite
export function consume(key: string, now = Date.now()): LimitResult {
  if (now >= global.resetAt) global = { count: 0, resetAt: now + DAY }
  if (global.count >= LIMITS.globalPerDay) return { ok: false, reason: "global" }

  let visitor = visitors.get(key)
  if (!visitor) {
    visitor = { hour: { count: 0, resetAt: now + HOUR }, day: { count: 0, resetAt: now + DAY } }
    visitors.set(key, visitor)
  }
  if (now >= visitor.hour.resetAt) visitor.hour = { count: 0, resetAt: now + HOUR }
  if (now >= visitor.day.resetAt) visitor.day = { count: 0, resetAt: now + DAY }
  if (visitor.hour.count >= LIMITS.perHour || visitor.day.count >= LIMITS.perDay) {
    return { ok: false, reason: "visitor" }
  }

  visitor.hour.count++
  visitor.day.count++
  global.count++
  if (visitors.size > 10_000) prune(now)
  return { ok: true }
}

function prune(now: number) {
  for (const [key, visitor] of visitors) {
    if (now >= visitor.day.resetAt) visitors.delete(key)
  }
}
