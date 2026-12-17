"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

// Faisceaux animés : ce que l'assistant consulte arrive vers lui, ce qu'il remet en repart.
// Adapté de « Animated Beam » (Magic UI, licence MIT) : tracés mesurés sur la page, impulsion en CSS, sans dépendance.
type Trace = { d: string; sortie: boolean }

export function Faisceaux({
  sources,
  sorties,
  slug,
  prenom,
  couleur,
}: {
  sources: string[]
  sorties: { titre: string; texte: string }[]
  slug: string
  prenom: string
  couleur: string
}) {
  const zone = useRef<HTMLDivElement>(null)
  const centre = useRef<HTMLDivElement>(null)
  const gauche = useRef<(HTMLLIElement | null)[]>([])
  const droite = useRef<(HTMLLIElement | null)[]>([])
  const [traces, setTraces] = useState<Trace[]>([])
  const [taille, setTaille] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = zone.current
    if (!el) return
    const mesurer = () => {
      const z = el.getBoundingClientRect()
      const c = centre.current?.getBoundingClientRect()
      if (!c) return
      const cx = c.left + c.width / 2 - z.left
      const cy = c.top + c.height / 2 - z.top
      const relier = (n: HTMLElement | null, sortie: boolean): Trace | null => {
        if (!n) return null
        const r = n.getBoundingClientRect()
        const nx = r.left + r.width / 2 - z.left
        const ny = r.top + r.height / 2 - z.top
        const horizontal = Math.abs(nx - cx) > Math.abs(ny - cy)
        let a: [number, number], b: [number, number], d: string
        const E = 7 // écart entre le trait et les bords qu'il relie
        if (horizontal) {
          const versDroite = nx < cx
          a = [versDroite ? r.right - z.left + E : r.left - z.left - E, ny]
          b = [versDroite ? c.left - z.left - E : c.right - z.left + E, cy]
          const m = (a[0] + b[0]) / 2
          d = sortie ? `M${b[0]},${b[1]} C${m},${b[1]} ${m},${a[1]} ${a[0]},${a[1]}` : `M${a[0]},${a[1]} C${m},${a[1]} ${m},${b[1]} ${b[0]},${b[1]}`
        } else {
          const versBas = ny < cy
          a = [nx, versBas ? r.bottom - z.top + E : r.top - z.top - E]
          b = [cx, versBas ? c.top - z.top - E : c.bottom - z.top + E]
          const m = (a[1] + b[1]) / 2
          d = sortie ? `M${b[0]},${b[1]} C${b[0]},${m} ${a[0]},${m} ${a[0]},${a[1]}` : `M${a[0]},${a[1]} C${a[0]},${m} ${b[0]},${m} ${b[0]},${b[1]}`
        }
        return { d, sortie }
      }
      // En colonne (téléphone), seule la carte voisine de l'avatar est reliée : aucun trait ne passe derrière une carte
      const enColonne = (centre.current?.offsetLeft ?? 0) < (gauche.current[0]?.offsetWidth ?? 0)
      const g = enColonne ? gauche.current.filter(Boolean).slice(-1) : gauche.current
      const dr = enColonne ? droite.current.filter(Boolean).slice(0, 1) : droite.current
      const t = [...g.map((n) => relier(n, false)), ...dr.map((n) => relier(n, true))].filter((x): x is Trace => !!x)
      setTraces(t)
      setTaille({ w: z.width, h: z.height })
    }
    mesurer()
    const obs = new ResizeObserver(mesurer)
    obs.observe(el)
    return () => obs.disconnect()
  }, [sources.length, sorties.length])

  const puce = "relative z-10 rounded-2xl border border-trait bg-surface px-4 py-3 text-[14.5px] leading-snug shadow-[var(--ombre)]"

  return (
    <div ref={zone} className="relative grid items-center gap-y-14 md:grid-cols-[1fr_auto_1fr] md:gap-x-[clamp(48px,9vw,130px)]">
      <svg className="pointer-events-none absolute inset-0" width={taille.w} height={taille.h} aria-hidden="true">
        {traces.map((t, i) => (
          <g key={i} fill="none" strokeLinecap="round">
            <path d={t.d} stroke="var(--trait)" strokeWidth={2} />
            <path
              d={t.d}
              pathLength={1}
              className="faisceau-impulsion"
              stroke={t.sortie ? "var(--accent)" : "#2ECC8A"}
              strokeWidth={2.5}
              style={{ animationDelay: `${(t.sortie ? 1.5 : 0) + (i % 4) * 0.35}s` }}
            />
          </g>
        ))}
      </svg>

      <div>
        <p className="mb-3 text-[13px] font-semibold text-doux">Ce que {prenom} consulte</p>
        <ul className="space-y-3">
          {sources.map((s, i) => (
            <li
              key={s}
              ref={(el) => {
                gauche.current[i] = el
              }}
              className={puce}
            >
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div ref={centre} className="relative z-10 mx-auto rounded-full p-1.5" style={{ background: `color-mix(in srgb, ${couleur} 22%, var(--surface))` }}>
        <Image src={`/assistants/${slug}.webp`} alt={prenom} width={104} height={104} className="size-[88px] rounded-full ring-4 ring-surface md:size-[104px]" />
      </div>

      <ul className="space-y-3">
        {sorties.map((s, i) => (
          <li
            key={s.titre}
            ref={(el) => {
              droite.current[i] = el
            }}
            className={puce}
          >
            <span className="block text-[13px] font-semibold text-accent-encre">{s.titre}</span>
            <span className="mt-1 block">{s.texte}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
