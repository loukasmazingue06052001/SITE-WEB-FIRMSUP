"use client"

import { useEffect, useRef, useState } from "react"
import { CalendarDays, Database, Eye, Mail } from "lucide-react"

// Le cockpit lit vos outils : les faisceaux ne vont que dans un sens, de vos outils vers le cockpit.
// Adapté de « Animated Beam » (Magic UI, licence MIT) : tracés mesurés sur la page, impulsion en CSS.
const OUTILS = [
  { icone: Database, nom: "Votre logiciel de gestion", detail: "Devis, commandes, factures" },
  { icone: Mail, nom: "Votre messagerie", detail: "Gmail ou Outlook" },
  { icone: CalendarDays, nom: "Votre agenda", detail: "Rendez-vous de l'équipe" },
]

export function FluxLecture({ className = "" }: { className?: string }) {
  const zone = useRef<HTMLDivElement>(null)
  const cible = useRef<HTMLDivElement>(null)
  const puces = useRef<(HTMLLIElement | null)[]>([])
  const [traces, setTraces] = useState<string[]>([])
  const [taille, setTaille] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = zone.current
    if (!el) return
    const mesurer = () => {
      const z = el.getBoundingClientRect()
      const c = cible.current?.getBoundingClientRect()
      if (!c) return
      const E = 8 // écart entre le trait et les bords qu'il relie
      const cy = c.top + c.height / 2 - z.top
      const cx = c.left + c.width / 2 - z.left
      const enColonne = c.left - z.left < (puces.current[0]?.offsetWidth ?? 0)
      const liste = (enColonne ? puces.current.filter(Boolean).slice(-1) : puces.current).filter((n): n is HTMLLIElement => !!n)
      setTraces(
        liste.map((n) => {
          const r = n.getBoundingClientRect()
          if (enColonne) {
            const x = r.left + r.width / 2 - z.left
            return `M${x},${r.bottom - z.top + E} L${cx},${c.top - z.top - E}`
          }
          const ax = r.right - z.left + E
          const ay = r.top + r.height / 2 - z.top
          const bx = c.left - z.left - E
          const m = (ax + bx) / 2
          return `M${ax},${ay} C${m},${ay} ${m},${cy} ${bx},${cy}`
        }),
      )
      setTaille({ w: z.width, h: z.height })
    }
    mesurer()
    const obs = new ResizeObserver(mesurer)
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <figure className={className}>
      <div ref={zone} className="relative grid items-center gap-y-14 md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-[clamp(56px,11vw,150px)]">
        <svg className="pointer-events-none absolute inset-0" width={taille.w} height={taille.h} aria-hidden="true">
          <defs>
            <marker id="flux-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--doux)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          {traces.map((d, i) => (
            <g key={i} fill="none" strokeLinecap="round">
              <path d={d} stroke="var(--trait)" strokeWidth={2} markerEnd="url(#flux-pointe)" />
              <path d={d} pathLength={1} className="faisceau-impulsion" stroke="#2ECC8A" strokeWidth={2.5} style={{ animationDelay: `${i * 0.45}s` }} />
            </g>
          ))}
        </svg>

        <ul className="space-y-3">
          {OUTILS.map(({ icone: Icone, nom, detail }, i) => (
            <li
              key={nom}
              ref={(el) => {
                puces.current[i] = el
              }}
              className="relative z-10 flex items-center gap-3 rounded-2xl border border-trait bg-surface px-4 py-3 shadow-[var(--ombre)]"
            >
              <Icone className="size-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold">{nom}</span>
                <span className="block text-[13px] text-doux">{detail}</span>
              </span>
            </li>
          ))}
        </ul>

        <div ref={cible} className="relative z-10 mx-auto flex w-[190px] flex-col items-center rounded-[22px] border border-trait bg-surface px-5 py-6 text-center shadow-[var(--ombre)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/firmsup-icone.webp" alt="" width={56} height={56} className="size-14 rounded-2xl" />
          <p className="mt-3 text-[15.5px] font-semibold">Le cockpit</p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--succes)_15%,transparent)] px-2.5 py-1 text-[12px] font-semibold text-succes">
            <Eye className="size-3.5" aria-hidden="true" /> Lecture seule
          </p>
        </div>
      </div>
      <figcaption className="mt-6 text-[13.5px] text-doux">
        Sens unique : le cockpit lit vos outils. Il ne modifie aucune donnée de votre logiciel de gestion.
      </figcaption>
    </figure>
  )
}
