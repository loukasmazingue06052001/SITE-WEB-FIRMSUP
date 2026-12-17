"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"

// Ma journée dans un téléphone, avec une notification qui arrive.
// Cadre adapté de « iPhone » (Magic UI, licence MIT) en CSS ; lignes qui arrivent une à une (« Animated List », Magic UI).
const LIGNES = [
  { qui: "lea", texte: "4 relances à valider", detail: "dont Hydrau Concept" },
  { qui: "max", texte: "2 clients à rappeler", detail: "Plastinord" },
  { qui: "victor", texte: "1 facture en retard", detail: "Dupont Usinage" },
  { qui: "jules", texte: "Brief de demain 10 h", detail: "Hydrau Concept" },
]
const ressort = { type: "spring" as const, stiffness: 350, damping: 40 }

export function TelephoneJournee({ className = "" }: { className?: string }) {
  const reduit = useReducedMotion()
  return (
    <motion.div
      className={`relative mx-auto w-[272px] rounded-[46px] bg-nuit p-[10px] shadow-[0_40px_80px_-40px_rgba(22,17,58,0.7)] ring-1 ring-white/10 ${className}`}
      role="figure"
      aria-label="Ma journée sur téléphone, avec une notification de Léa. Données de démonstration."
      initial={reduit ? false : "cache"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
      variants={{ cache: {}, visible: { transition: { staggerChildren: 0.22, delayChildren: 0.2 } } }}
    >
      <div className="relative h-[490px] overflow-hidden rounded-[36px] bg-fond">
        <span className="absolute left-1/2 top-2.5 z-20 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-nuit" aria-hidden="true" />
        <div className="flex items-center justify-between px-6 pt-3 text-[11.5px] font-semibold" aria-hidden="true">
          <span>7:30</span>
          <span className="tracking-widest">•••</span>
        </div>

        <div className="px-4 pt-[100px]">
          <p className="text-[12px] text-doux">Mardi 8 décembre</p>
          <p className="font-titre text-[22px] font-bold leading-tight">Ma journée</p>
          <ul className="mt-4 space-y-2">
            {LIGNES.map((l) => (
              <motion.li
                key={l.texte}
                className="flex items-center gap-2.5 rounded-2xl border border-trait bg-surface p-2.5"
                style={{ transformOrigin: "50% 0%" }}
                variants={{ cache: { opacity: 0, scale: 0.9, y: 12 }, visible: { opacity: 1, scale: 1, y: 0, transition: ressort } }}
              >
                <Image src={`/assistants/${l.qui}.webp`} alt="" width={30} height={30} className="shrink-0 rounded-full" />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[13.5px] font-medium">{l.texte}</p>
                  <p className="truncate text-[12px] text-doux">{l.detail}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* La notification arrive en dernier, par-dessus l'écran */}
        <motion.div
          className="absolute inset-x-2.5 top-10 z-10 flex items-center gap-2.5 rounded-[20px] border border-trait bg-surface/95 p-3 shadow-[0_18px_40px_-18px_rgba(22,17,58,0.55)] backdrop-blur"
          variants={{ cache: { opacity: 0, y: -70 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24, delay: 0.5 } } }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/firmsup-icone.webp" alt="" width={34} height={34} className="size-[34px] shrink-0 rounded-[10px]" />
          <div className="min-w-0 leading-tight">
            <p className="flex items-baseline justify-between gap-2 text-[12.5px] font-semibold">
              Firms&apos;up <span className="text-[11px] font-normal text-doux">maintenant</span>
            </p>
            <p className="text-[12.5px] leading-snug">Léa : 1 relance attend votre accord.</p>
          </div>
        </motion.div>

        <span className="absolute bottom-2 left-1/2 h-1 w-[100px] -translate-x-1/2 rounded-full bg-encre/25" aria-hidden="true" />
      </div>
    </motion.div>
  )
}
