"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { GrilleLumiere } from "./GrilleLumiere"

// Frise verticale : le trait se remplit au défilement et chaque numéro s'allume à son tour.
// Inspiré de « Timeline » (Aceternity UI) ; chaque étape est une carte éclairée sous la souris (« Magic Bento », React Bits).
export function Frise({ etapes }: { etapes: string[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  return (
    <GrilleLumiere>
      <ol ref={ref} className="relative space-y-3 pl-14">
        <span className="absolute bottom-6 left-[18px] top-6 w-[3px] rounded-full bg-trait" aria-hidden="true" />
        <motion.span
          className="absolute bottom-6 left-[18px] top-6 w-[3px] origin-top rounded-full bg-gradient-to-b from-vert to-violet"
          style={{ scaleY: reduit ? 1 : scaleY }}
          aria-hidden="true"
        />
        {etapes.map((t, n) => (
          <li key={t} className="relative">
            <motion.span
              className="chiffres absolute -left-14 top-1/2 z-10 -mt-[19px] inline-flex size-[38px] items-center justify-center rounded-full border-[3px] font-titre text-[15px] font-semibold"
              initial={{ backgroundColor: "var(--fond)", borderColor: "var(--trait)", color: "var(--doux)" }}
              whileInView={{ backgroundColor: "var(--accent)", borderColor: "var(--accent)", color: "#ffffff" }}
              viewport={{ margin: "0px 0px -36% 0px" }}
              transition={{ duration: 0.3 }}
              aria-hidden="true"
            >
              {n + 1}
            </motion.span>
            <div className="carte-lumiere px-5 py-4 text-[16px] leading-relaxed md:px-6">
              <p>{t}</p>
            </div>
          </li>
        ))}
      </ol>
    </GrilleLumiere>
  )
}
