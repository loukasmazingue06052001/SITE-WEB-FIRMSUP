"use client"

import { lazy, Suspense, useRef, useState } from "react"
import type { AssistantLang } from "./AssistantPanel"

/* Bouton discret de l'assistant FAQ. Le panneau et son code ne sont
   chargés qu'au premier clic : aucun impact sur le chargement des pages. */
const AssistantPanel = lazy(() => import("./AssistantPanel"))

export default function AssistantLauncher() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [lang, setLang] = useState<AssistantLang>("fr")
  const buttonRef = useRef<HTMLButtonElement>(null)

  const toggle = () => {
    setLang(document.documentElement.lang.toLowerCase().startsWith("en") ? "en" : "fr")
    setLoaded(true)
    setOpen((o) => !o)
  }

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  const label = lang === "en"
    ? (open ? "Close the FAQ assistant" : "Open the FAQ assistant (AI)")
    : (open ? "Fermer l'assistant FAQ" : "Ouvrir l'assistant FAQ (IA)")

  return (
    <>
      <style>{`
        .fs-assistant-launcher {
          position: fixed; right: 20px; bottom: 20px; z-index: 950;
          width: 52px; height: 52px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: #6C3CE1; color: #FFFFFF; cursor: pointer;
          border: 1px solid rgba(255,255,255,0.45);
          box-shadow: 0 8px 24px rgba(108,60,225,0.35), inset 0 1px 0 rgba(255,255,255,0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .fs-assistant-launcher:hover { transform: translateY(-2px); background: #5B2FD0; box-shadow: 0 12px 30px rgba(108,60,225,0.45), inset 0 1px 0 rgba(255,255,255,0.35); }
        @media (max-width: 640px) {
          .fs-assistant-launcher { right: 16px; bottom: 16px; width: 48px; height: 48px; }
          .fs-assistant-launcher[aria-expanded="true"] { display: none; }
        }
        @media (prefers-reduced-motion: reduce) { .fs-assistant-launcher { transition: none; } }
        @media print { .fs-assistant-launcher { display: none; } }
      `}</style>

      {loaded && (
        <Suspense fallback={null}>
          <AssistantPanel open={open} lang={lang} onClose={close} />
        </Suspense>
      )}

      <button
        ref={buttonRef}
        type="button"
        className="fs-assistant-launcher"
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-controls={loaded ? "fs-assistant" : undefined}
        onClick={toggle}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1.4-4.6A8.5 8.5 0 1 1 21 11.5z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="8.5" cy="11.5" r="1.1" fill="currentColor" />
            <circle cx="12.5" cy="11.5" r="1.1" fill="currentColor" />
            <circle cx="16.5" cy="11.5" r="1.1" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  )
}
