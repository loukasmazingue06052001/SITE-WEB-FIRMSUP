"use client"

import { Fragment, useEffect, useRef, useState } from "react"
import { CONTACT_EMAIL } from "@/lib/forms"

/* ═══════════════════════════════════════════════════════════
   ASSISTANT FAQ - panneau de chat
   L'historique ne vit que dans cet état React : rien n'est enregistré,
   ni sur le serveur ni dans le navigateur (pas de localStorage). Il
   disparaît au rechargement de la page.
   ═══════════════════════════════════════════════════════════ */

export type AssistantLang = "fr" | "en"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
  local?: boolean // message d'erreur affiché localement, jamais renvoyé à l'API
}

const MAX_CHARS = 500

const TEXT = {
  fr: {
    title: "Assistant Firmsup",
    badge: "IA",
    close: "Fermer l'assistant",
    intro: "Bonjour, je suis l'assistant IA de Firmsup. Je réponds à vos questions à partir des informations de ce site. Merci de ne pas indiquer d'informations personnelles.",
    suggestions: ["Combien ça coûte ?", "Combien de temps avant que ça tourne ?", "Il faut former mes équipes ?"],
    label: "Votre question",
    placeholder: "Posez votre question…",
    send: "Envoyer",
    typing: "L'assistant rédige sa réponse…",
    offline: `Je ne peux pas répondre pour le moment. Écrivez-nous à ${CONTACT_EMAIL}, ou réservez un audit sur /audit.`,
    write: "Écrire à Firmsup",
    book: "Réserver un audit",
    disclaimer: "Réponses générées par une IA à partir du contenu du site.",
  },
  en: {
    title: "Firmsup assistant",
    badge: "AI",
    close: "Close the assistant",
    intro: "Hello, I'm Firmsup's AI assistant. I answer your questions using the information on this website. Please don't share any personal information.",
    suggestions: ["How much does it cost?", "How long before it's up and running?", "Do my teams need training?"],
    label: "Your question",
    placeholder: "Ask your question…",
    send: "Send",
    typing: "The assistant is writing…",
    offline: `I can't answer right now. Email us at ${CONTACT_EMAIL}, or book an audit at /audit.`,
    write: "Email Firmsup",
    book: "Book an audit",
    disclaimer: "AI-generated answers based on the website content.",
  },
} as const

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

// Rend cliquables les pages du site et l'email de contact cités dans une réponse
const LINK_RE = new RegExp(
  `(\\/(?:audit|tarifs|faq|produits|comment-ca-marche|ce-que-ca-vous-rapporte|contact|about|demo)(?![\\w-])|${escapeRegExp(CONTACT_EMAIL)})`,
  "g",
)

function withLinks(text: string) {
  return text.split(LINK_RE).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={part.includes("@") ? `mailto:${part}` : part}>{part}</a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

const STYLES = `
  .fs-assistant {
    position: fixed; right: 20px; bottom: 84px; z-index: 960;
    width: min(380px, calc(100vw - 40px)); height: min(600px, calc(100dvh - 120px));
    display: flex; flex-direction: column; overflow: hidden;
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(18px) saturate(160%); -webkit-backdrop-filter: blur(18px) saturate(160%);
    border: 1px solid #E2DFF5; border-radius: 20px;
    box-shadow: 0 24px 64px rgba(22,17,58,0.18), 0 1px 0 rgba(255,255,255,0.9) inset;
    font-family: var(--font-poppins), sans-serif; color: #16113A;
    animation: fsAssistantIn 0.22s cubic-bezier(0.23,1,0.32,1) both;
  }
  .fs-assistant[hidden] { display: none; }
  @keyframes fsAssistantIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @media (max-width: 640px) {
    .fs-assistant { inset: 0; width: 100%; height: 100dvh; border-radius: 0; border: none; z-index: 1100; }
  }

  .fs-assistant-head { display: flex; align-items: center; gap: 10px; padding: 14px 14px 14px 18px; border-bottom: 1px solid #EDE8FC; }
  .fs-assistant-title { flex: 1; margin: 0; font-family: var(--font-texgyre), sans-serif; font-weight: 700; font-size: 16px; }
  .fs-assistant-badge { display: inline-block; margin-left: 6px; padding: 2px 7px; border-radius: 999px; background: #EDE8FC; color: #4A22B0; font-family: var(--font-poppins), sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; vertical-align: 2px; }
  .fs-assistant-close { width: 36px; height: 36px; border-radius: 10px; border: none; background: transparent; color: #16113A; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .fs-assistant-close:hover { background: #F6F5FC; }

  .fs-assistant-log { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; overscroll-behavior: contain; }
  .fs-msg { margin: 0; max-width: 88%; padding: 10px 14px; border-radius: 14px; font-size: 14.5px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }
  .fs-msg-assistant { align-self: flex-start; background: #F6F5FC; border: 1px solid #EDE8FC; border-bottom-left-radius: 4px; }
  .fs-msg-user { align-self: flex-end; background: #6C3CE1; color: #FFFFFF; border-bottom-right-radius: 4px; }
  .fs-msg a { color: #6C3CE1; font-weight: 600; }

  .fs-chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .fs-chip { border: 1px solid #E2DFF5; background: #FFFFFF; color: #4A22B0; border-radius: 999px; padding: 7px 12px; font-family: inherit; font-size: 13px; font-weight: 500; cursor: pointer; transition: background 0.18s ease, border-color 0.18s ease; }
  .fs-chip:hover { background: #EDE8FC; border-color: #D5CBF7; }

  .fs-typing { display: inline-flex; gap: 4px; align-items: center; padding: 14px 16px; }
  .fs-dot { width: 6px; height: 6px; border-radius: 50%; background: #9B8FC4; animation: fsDot 1.2s ease-in-out infinite; }
  .fs-dot:nth-child(2) { animation-delay: 0.15s; }
  .fs-dot:nth-child(3) { animation-delay: 0.3s; }
  @keyframes fsDot { 0%, 80%, 100% { opacity: 0.35; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }

  .fs-assistant-form { display: flex; align-items: flex-end; gap: 8px; padding: 12px 14px 8px; border-top: 1px solid #EDE8FC; }
  .fs-assistant-input { flex: 1; resize: none; max-height: 120px; padding: 10px 14px; border-radius: 12px; border: 1px solid #E2DFF5; background: #FFFFFF; color: #16113A; font-family: inherit; font-size: 14.5px; line-height: 1.45; field-sizing: content; }
  .fs-assistant-input:focus { outline: 2px solid #6C3CE1; outline-offset: 1px; border-color: transparent; }
  .fs-assistant-send { width: 40px; height: 40px; flex-shrink: 0; border-radius: 12px; border: none; background: #6C3CE1; color: #FFFFFF; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: opacity 0.18s ease; }
  .fs-assistant-send:disabled { opacity: 0.4; cursor: default; }
  .fs-count { margin: 0 14px; font-size: 12px; color: #6B6B8A; text-align: right; }

  .fs-assistant-foot { padding: 6px 14px 12px; }
  .fs-assistant-links { display: flex; gap: 16px; }
  .fs-assistant-links a { font-size: 13px; font-weight: 600; color: #6C3CE1; text-decoration: none; }
  .fs-assistant-links a:hover { text-decoration: underline; }
  .fs-assistant-disclaimer { margin: 6px 0 0; font-size: 11.5px; color: #6B6B8A; }

  .fs-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

  @media (prefers-reduced-motion: reduce) {
    .fs-assistant, .fs-dot { animation: none; }
    .fs-chip, .fs-assistant-send { transition: none; }
  }
`

export default function AssistantPanel({ open, lang, onClose }: { open: boolean; lang: AssistantLang; onClose: () => void }) {
  const t = TEXT[lang]
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [pending, setPending] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages, pending])

  async function send(raw: string) {
    const content = raw.trim().slice(0, MAX_CHARS)
    if (!content || pending) return
    const history: ChatMessage[] = [...messages, { role: "user", content }]
    setMessages(history)
    setInput("")
    setPending(true)

    let answer: ChatMessage
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          messages: history.filter((m) => !m.local).map(({ role, content }) => ({ role, content })),
        }),
      })
      const data: unknown = await res.json().catch(() => null)
      const text = data && typeof data === "object" && "reply" in data && typeof data.reply === "string" ? data.reply : null
      answer = text ? { role: "assistant", content: text } : { role: "assistant", content: t.offline, local: true }
    } catch {
      answer = { role: "assistant", content: t.offline, local: true }
    }
    setMessages((current) => [...current, answer])
    setPending(false)
  }

  return (
    <section
      id="fs-assistant"
      className="fs-assistant"
      role="dialog"
      aria-label={t.title}
      hidden={!open}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose()
      }}
    >
      <style>{STYLES}</style>

      <header className="fs-assistant-head">
        <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="0" y="0" width="12" height="12" rx="3" fill="#6C3CE1" />
          <rect x="16" y="0" width="12" height="12" rx="3" fill="#6C3CE1" />
          <rect x="0" y="16" width="12" height="12" rx="3" fill="#6C3CE1" />
          <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
        </svg>
        <p className="fs-assistant-title">
          {t.title}
          <span className="fs-assistant-badge">{t.badge}</span>
        </p>
        <button type="button" className="fs-assistant-close" aria-label={t.close} onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div ref={logRef} className="fs-assistant-log" role="log" aria-live="polite">
        <p className="fs-msg fs-msg-assistant">{t.intro}</p>
        {messages.length === 0 && (
          <div className="fs-chips">
            {t.suggestions.map((suggestion) => (
              <button key={suggestion} type="button" className="fs-chip" onClick={() => send(suggestion)}>
                {suggestion}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`fs-msg fs-msg-${m.role}`}>
            {m.role === "assistant" ? withLinks(m.content) : m.content}
          </p>
        ))}
        {pending && (
          <p className="fs-msg fs-msg-assistant fs-typing">
            <span className="fs-dot" aria-hidden="true" />
            <span className="fs-dot" aria-hidden="true" />
            <span className="fs-dot" aria-hidden="true" />
            <span className="fs-sr">{t.typing}</span>
          </p>
        )}
      </div>

      <form
        className="fs-assistant-form"
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
      >
        <label htmlFor="fs-assistant-input" className="fs-sr">{t.label}</label>
        <textarea
          id="fs-assistant-input"
          ref={inputRef}
          className="fs-assistant-input"
          rows={1}
          value={input}
          maxLength={MAX_CHARS}
          placeholder={t.placeholder}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              send(input)
            }
          }}
        />
        <button type="submit" className="fs-assistant-send" aria-label={t.send} disabled={pending || !input.trim()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
      {input.length > MAX_CHARS - 100 && <p className="fs-count">{input.length}/{MAX_CHARS}</p>}

      <footer className="fs-assistant-foot">
        <div className="fs-assistant-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>{t.write}</a>
          <a href="/audit">{t.book}</a>
        </div>
        <p className="fs-assistant-disclaimer">{t.disclaimer}</p>
      </footer>
    </section>
  )
}
