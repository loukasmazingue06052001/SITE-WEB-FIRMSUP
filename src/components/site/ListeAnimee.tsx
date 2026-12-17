"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Check } from "lucide-react"

// Liste dont les lignes arrivent une à une quand elle entre à l'écran.
// Adapté de « Animated List » (Magic UI, licence MIT) : même ressort, mais déclenché au défilement et joué une seule fois.
const ressort = { type: "spring" as const, stiffness: 350, damping: 40 }

export function ListeAnimee({ children, className = "", pas = 0.28 }: { children: React.ReactNode[]; className?: string; pas?: number }) {
  const reduit = useReducedMotion()
  return (
    <motion.ul
      className={className}
      initial={reduit ? false : "cache"}
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ cache: {}, visible: { transition: { staggerChildren: pas } } }}
    >
      {children}
    </motion.ul>
  )
}

export function LigneAnimee({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.li
      className={className}
      style={{ transformOrigin: "50% 0%" }}
      variants={{ cache: { opacity: 0, scale: 0.9, y: 14 }, visible: { opacity: 1, scale: 1, y: 0, transition: { ...ressort, delayChildren: 0.22 } } }}
    >
      {children}
    </motion.li>
  )
}

// Coche verte qui arrive en dernier, après le texte de sa ligne.
export function CocheAnimee({ className = "" }: { className?: string }) {
  return (
    <motion.span
      className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--succes)_16%,transparent)] text-succes ${className}`}
      variants={{ cache: { scale: 0, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 500, damping: 18 } } }}
      aria-hidden="true"
    >
      <Check className="size-3.5" strokeWidth={3} />
    </motion.span>
  )
}

// Texte « avec les assistants » qui se dévoile juste avant sa coche.
export function TexteAnime({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.span className={className} variants={{ cache: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }}>
      {children}
    </motion.span>
  )
}
