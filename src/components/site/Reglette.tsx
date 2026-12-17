"use client"

import { useEffect, useRef } from "react"
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion"

// Réglette élastique : la piste s'épaissit quand on la prend et s'étire comme un élastique quand on tire au-delà des bornes.
// Adapté de « Elastic Slider » (React Bits, licence MIT), réécrit avec framer-motion, sans dépendance.
const ETIREMENT = 42
const elastique = (d: number) => 2 * (1 / (1 + Math.exp(-d / ETIREMENT)) - 0.5) * ETIREMENT
const borne = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n))

export function Reglette({
  valeur,
  min,
  max,
  onChange,
  label,
  texte,
}: {
  valeur: number
  min: number
  max: number
  onChange: (n: number) => void
  label: string
  texte: (n: number) => string
}) {
  const zone = useRef<HTMLDivElement>(null)
  const largeur = useRef(1)
  const prise = useRef(false)
  const reduit = useReducedMotion()
  const etire = useMotionValue(0) // pixels au-delà d'une borne, signés
  const actif = useSpring(0, { stiffness: 380, damping: 30 })
  const part = useSpring((valeur - min) / (max - min), { stiffness: 520, damping: 42 })

  useEffect(() => {
    part.set((valeur - min) / (max - min))
  }, [valeur, min, max, part])

  const scaleX = useTransform(etire, (e) => 1 + Math.abs(e) / Math.max(1, largeur.current))
  const scaleY = useTransform(etire, (e) => 1 - 0.24 * Math.min(1, Math.abs(e) / ETIREMENT))
  const origine = useTransform(etire, (e) => (e < 0 ? "100% 50%" : "0% 50%"))
  const hauteur = useTransform(actif, [0, 1], [6, 12])
  const remplissage = useTransform(part, (p) => `${borne(p, 0, 1) * 100}%`)
  const bulleOpacite = useTransform(actif, [0.2, 1], [0, 1])
  const bulleEchelle = useTransform(actif, [0, 1], [0.7, 1])
  const curseurEchelle = useTransform(actif, [0, 1], [1, 1.15])

  const suivre = (clientX: number) => {
    const r = zone.current?.getBoundingClientRect()
    if (!r) return
    largeur.current = r.width
    const f = (clientX - r.left) / r.width
    const trop = f < 0 ? f * r.width : f > 1 ? (f - 1) * r.width : 0
    etire.set(reduit ? 0 : Math.sign(trop) * elastique(Math.abs(trop)))
    onChange(Math.round(min + borne(f, 0, 1) * (max - min)))
  }
  const lacher = () => {
    if (!prise.current) return
    prise.current = false
    actif.set(0)
    animate(etire, 0, { type: "spring", stiffness: 320, damping: 11 })
  }
  const rebond = (sens: number) => {
    if (reduit) return
    animate(etire, [0, sens * 16, 0], { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] })
  }

  return (
    <div
      ref={zone}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={valeur}
      aria-valuetext={texte(valeur)}
      className="relative flex h-11 w-full cursor-grab touch-none select-none items-center active:cursor-grabbing"
      onPointerEnter={() => actif.set(1)}
      onPointerLeave={() => !prise.current && actif.set(0)}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId)
        prise.current = true
        actif.set(1)
        suivre(e.clientX)
      }}
      onPointerMove={(e) => prise.current && suivre(e.clientX)}
      onPointerUp={lacher}
      onPointerCancel={lacher}
      onFocus={() => actif.set(1)}
      onBlur={() => actif.set(0)}
      onKeyDown={(e) => {
        const pas: Record<string, number> = {
          ArrowRight: valeur + 1,
          ArrowUp: valeur + 1,
          ArrowLeft: valeur - 1,
          ArrowDown: valeur - 1,
          PageUp: valeur + 5,
          PageDown: valeur - 5,
          Home: min,
          End: max,
        }
        const voulu = pas[e.key]
        if (voulu === undefined) return
        e.preventDefault()
        const suivant = borne(voulu, min, max)
        if (suivant === valeur && voulu !== valeur) rebond(voulu > valeur ? 1 : -1)
        else onChange(suivant)
      }}
    >
      <motion.div
        className="relative w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--encre)_14%,transparent)]"
        style={{ height: hauteur, scaleX, scaleY, transformOrigin: origine }}
      >
        <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-vert to-violet" style={{ width: remplissage }} />
      </motion.div>
      <motion.div className="pointer-events-none absolute top-1/2 h-0 w-0" style={{ left: remplissage, x: etire }} aria-hidden="true">
        <motion.span
          className="absolute -left-[11px] -top-[11px] block size-[22px] rounded-full border border-trait bg-white shadow-[0_2px_8px_rgba(22,17,58,0.28)]"
          style={{ scale: curseurEchelle }}
        />
        <motion.span
          className="chiffres absolute bottom-[20px] left-0 -translate-x-1/2 whitespace-nowrap rounded-lg bg-nuit px-2.5 py-1 text-[12.5px] font-semibold text-white shadow-lg dark:bg-white dark:text-nuit"
          style={{ opacity: bulleOpacite, scale: bulleEchelle, transformOrigin: "50% 100%" }}
        >
          {texte(valeur)}
        </motion.span>
      </motion.div>
    </div>
  )
}
