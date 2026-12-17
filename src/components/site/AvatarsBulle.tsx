"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

// Rangée d'avatars avec une seule bulle qui glisse de l'un à l'autre.
// Adapté de « Shared Tooltip Avatars » (Vengeance UI, licence MIT).
export type Personne = { slug: string; nom: string; role: string }

export function AvatarsBulle({ personnes, sombre = false }: { personnes: Personne[]; sombre?: boolean }) {
  const [actif, setActif] = useState<number | null>(null)
  const [pos, setPos] = useState({ left: 0, top: 0 })
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null)

  const entrer = (i: number) => {
    if (minuterie.current) clearTimeout(minuterie.current)
    const el = refs.current[i]
    if (!el) return
    // La bulle reste dans la largeur de la rangée, même au-dessus du premier et du dernier avatar
    const largeur = el.parentElement?.offsetWidth ?? 0
    const centre = el.offsetLeft + el.offsetWidth / 2
    setPos({ left: Math.min(Math.max(centre, 84), Math.max(84, largeur - 84)), top: el.offsetTop + el.offsetHeight })
    setActif(i)
  }
  const sortir = () => {
    if (minuterie.current) clearTimeout(minuterie.current)
    minuterie.current = setTimeout(() => setActif(null), 150)
  }
  const p = actif === null ? null : personnes[actif]

  return (
    <div className="relative">
      <AnimatePresence>
        {p && (
          <motion.div
            role="tooltip"
            initial={{ opacity: 0, x: "-50%", y: -6, scale: 0.95, left: pos.left, top: pos.top + 8 }}
            animate={{ opacity: 1, x: "-50%", y: 0, scale: 1, left: pos.left, top: pos.top + 8 }}
            exit={{ opacity: 0, x: "-50%", y: -6, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="pointer-events-none absolute z-30 whitespace-nowrap rounded-xl border border-trait bg-surface px-3 py-1 text-[13px] text-encre shadow-[0_8px_30px_rgba(22,17,58,0.18)]"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={p.slug}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="inline-block"
              >
                <span className="font-semibold">{p.nom}</span>
                <span className="text-doux"> · {p.role}</span>
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
      <ul className="flex flex-wrap gap-y-2 pl-3 sm:pl-2">
        {personnes.map((x, i) => (
          <li
            key={x.slug}
            ref={(el) => {
              refs.current[i] = el
            }}
            tabIndex={0}
            aria-label={`${x.nom}, ${x.role}`}
            onMouseEnter={() => entrer(i)}
            onMouseLeave={sortir}
            onFocus={() => entrer(i)}
            onBlur={sortir}
            className="relative -ml-3 rounded-full sm:-ml-2 transition-transform duration-300 ease-out hover:z-10 hover:-translate-y-1.5 focus-visible:z-10 focus-visible:-translate-y-1.5"
          >
            <Image
              src={`/assistants/${x.slug}.webp`}
              alt=""
              width={36}
              height={36}
              className={`rounded-full border-[2.5px] ${sombre ? "border-nuit" : "border-surface-2"}`}
            />
          </li>
        ))}
      </ul>
      {/* Espace réservé à la bulle : elle ne recouvre jamais le texte voisin */}
      <p className={`mt-2 h-7 text-[13px] leading-7 transition-opacity duration-150 ${p ? "opacity-0" : ""} ${sombre ? "text-white/55" : "text-doux"}`}>
        {personnes.length} assistant{personnes.length > 1 ? "s" : ""}
      </p>
    </div>
  )
}
