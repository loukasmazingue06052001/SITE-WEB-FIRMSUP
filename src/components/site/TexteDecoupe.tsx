"use client"

import { motion, useReducedMotion } from "framer-motion"

// Phrase dont les lettres montent une à une à l'arrivée sur la page.
// Adapté de « Split Text » (React Bits, licence MIT), avec framer-motion à la place de GSAP.
export function TexteDecoupe({ texte, className = "", delai = 0.25 }: { texte: string; className?: string; delai?: number }) {
  const reduit = useReducedMotion()
  if (reduit) return <p className={className}>{texte}</p>
  let rang = 0
  return (
    <p className={className} aria-label={texte}>
      {texte.split(" ").map((mot, m) => (
        <span key={m} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(mot).map((l, i) => {
            const d = delai + rang++ * 0.022
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: "0.55em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: d, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {l}
              </motion.span>
            )
          })}
          {"\u00A0"}
        </span>
      ))}
    </p>
  )
}
