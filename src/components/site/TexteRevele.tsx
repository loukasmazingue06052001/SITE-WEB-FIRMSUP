"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"

// Phrase dont les mots s'allument un à un pendant le défilement.
// Adapté de « Text Reveal » (Magic UI, licence MIT), sans zone figée : la phrase se révèle en traversant l'écran.
function Mot({ children, progres, plage, fort }: { children: string; progres: MotionValue<number>; plage: [number, number]; fort: boolean }) {
  const opacity = useTransform(progres, plage, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className={fort ? "text-accent" : undefined}>
      {children}{" "}
    </motion.span>
  )
}

export function TexteRevele({ texte, fort = [], className = "" }: { texte: string; fort?: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.4"] })
  const mots = texte.split(" ")
  if (reduit) return <h2 className={className}>{texte}</h2>
  return (
    <h2 ref={ref} className={className}>
      {mots.map((m, i) => (
        <Mot key={i} progres={scrollYProgress} plage={[i / mots.length, (i + 1) / mots.length]} fort={fort.some((f) => m.startsWith(f))}>
          {m}
        </Mot>
      ))}
    </h2>
  )
}
