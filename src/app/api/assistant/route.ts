import Anthropic from "@anthropic-ai/sdk"
import { findUnsupportedFigures } from "@/lib/assistant/guard"
import {
  ALLOWED_FIGURES,
  SYSTEM_PROMPT,
  fallbackReply,
  languageInstruction,
  unavailableReply,
  visitorLimitReply,
  type Lang,
} from "@/lib/assistant/prompt"
import { consume, visitorKey } from "@/lib/assistant/rate-limit"

/* ═══════════════════════════════════════════════════════════
   ASSISTANT FAQ - route serveur POST /api/assistant

   👉 La clé ANTHROPIC_API_KEY n'est lue qu'ici, côté serveur :
   .env.local en local, variables d'environnement chez l'hébergeur.
   Ne jamais la préfixer par NEXT_PUBLIC_ (elle serait envoyée au
   navigateur).

   Aucune conversation n'est enregistrée : l'historique vit dans le
   navigateur du visiteur, et on ne journalise jamais le contenu des
   messages - seulement des compteurs et des codes d'erreur.
   ═══════════════════════════════════════════════════════════ */

const MODEL = "claude-haiku-4-5-20251001"
const MAX_USER_CHARS = 500
const MAX_ASSISTANT_CHARS = 3000
const MAX_TURNS = 20 // 10 derniers échanges
const MAX_BODY_CHARS = 40_000

let client: Anthropic | null = null

function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null
  client ??= new Anthropic({ timeout: 20_000, maxRetries: 1 })
  return client
}

function reply(text: string, status = 200) {
  return Response.json({ reply: text }, { status })
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin")
  if (!origin) return true // requête same-origin sans en-tête Origin
  try {
    return new URL(origin).host === request.headers.get("host")
  } catch {
    return false
  }
}

// Valide et nettoie l'historique envoyé par le navigateur
function parseBody(body: unknown): { messages: Anthropic.MessageParam[]; lang: Lang } | null {
  if (!body || typeof body !== "object") return null
  const { messages, lang } = body as { messages?: unknown; lang?: unknown }
  if (!Array.isArray(messages) || messages.length === 0) return null

  const clean: Anthropic.MessageParam[] = []
  for (const message of messages.slice(-MAX_TURNS)) {
    if (!message || typeof message !== "object") return null
    const { role, content } = message as { role?: unknown; content?: unknown }
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null
    const text = content.trim()
    if (!text) return null
    if (role === "user" && text.length > MAX_USER_CHARS) return null
    clean.push({ role, content: text.slice(0, MAX_ASSISTANT_CHARS) })
  }
  // L'API exige un premier message visiteur, et on répond au dernier
  while (clean[0] && clean[0].role !== "user") clean.shift()
  if (clean.at(-1)?.role !== "user") return null

  return { messages: clean, lang: lang === "en" ? "en" : "fr" }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 })

  const raw = await request.text()
  if (raw.length > MAX_BODY_CHARS) return Response.json({ error: "too_large" }, { status: 413 })
  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 })
  }
  const parsed = parseBody(body)
  if (!parsed) return Response.json({ error: "invalid" }, { status: 400 })
  const { messages, lang } = parsed

  const limit = consume(visitorKey(request))
  if (!limit.ok) {
    if (limit.reason === "global") console.warn("[assistant] plafond global quotidien atteint")
    return reply(limit.reason === "visitor" ? visitorLimitReply(lang) : unavailableReply(lang), 429)
  }

  const anthropic = getClient()
  if (!anthropic) {
    console.error("[assistant] ANTHROPIC_API_KEY absente : assistant indisponible")
    return reply(unavailableReply(lang), 503)
  }

  try {
    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 700,
      temperature: 0.2,
      system: [
        { type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } },
        { type: "text", text: languageInstruction(lang) },
      ],
      messages,
    })

    if (process.env.NODE_ENV !== "production") {
      // Jetons uniquement, jamais le contenu : permet de vérifier le cache
      const { input_tokens, cache_creation_input_tokens, cache_read_input_tokens, output_tokens } = response.usage
      console.info("[assistant] usage", { input_tokens, cache_creation_input_tokens, cache_read_input_tokens, output_tokens })
    }

    const text = response.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("\n")
      .trim()
    if (response.stop_reason === "refusal" || !text) return reply(fallbackReply(lang))

    if (findUnsupportedFigures(text, ALLOWED_FIGURES).length > 0) {
      console.warn("[assistant] réponse bloquée : chiffre absent du contenu du site")
      return reply(fallbackReply(lang))
    }
    return reply(text)
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) console.error("[assistant] clé API invalide")
    else if (error instanceof Anthropic.RateLimitError) console.error("[assistant] limite de débit Anthropic atteinte")
    else if (error instanceof Anthropic.APIError) console.error(`[assistant] erreur API ${error.status}`)
    else console.error("[assistant] erreur inattendue")
    return reply(unavailableReply(lang), 502)
  }
}
