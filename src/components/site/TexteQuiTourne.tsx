"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

// Texte qui change, lettre par lettre. Adapté de « Rotating Text » (React Bits, licence MIT),
// réduit à ce dont le site a besoin : l'indice est piloté par le parent pour synchroniser plusieurs textes.
export function TexteQuiTourne({ textes, indice, className = "" }: { textes: string[]; indice: number; className?: string }) {
  const reduit = useReducedMotion()
  const texte = textes[indice % textes.length] ?? ""
  const lettres = Array.from(texte)

  return (
    <span className={`relative inline-flex overflow-hidden pb-[0.12em] align-bottom ${className}`} aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={texte} className="inline-flex whitespace-pre">
          {lettres.map((l, i) => (
            <motion.span
              key={`${texte}-${i}`}
              className="inline-block"
              initial={reduit ? { opacity: 0 } : { y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduit ? { opacity: 0 } : { y: "-110%", opacity: 0, transition: { duration: 0.14, delay: i * 0.006 } }}
              transition={{ type: "spring", damping: 26, stiffness: 300, delay: reduit ? 0 : i * 0.02 }}
            >
              {l}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
