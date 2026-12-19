"use client"

import type { Assistant } from "@/content/assistants"

// Les onze personnages en pied. Un assistant ajouté sans visuel garderait son portrait.
// x, y, l : position et largeur de la retouche « yeux fermés », en pourcentage de l'image.
export const PIED: Record<string, { x: number; y: number; l: number }> = {
  paul: { x: 39.688, y: 6.583, l: 14.688 },
  camille: { x: 43.281, y: 6.75, l: 16.406 },
  hugo: { x: 38.594, y: 6.583, l: 16.25 },
  nina: { x: 40.312, y: 7.833, l: 17.969 },
  lea: { x: 40.625, y: 6.917, l: 17.969 },
  jules: { x: 40.625, y: 6.583, l: 14.688 },
  alex: { x: 42.656, y: 6.167, l: 14.375 },
  victor: { x: 43.594, y: 5.167, l: 13.594 },
  sarah: { x: 39.531, y: 7.583, l: 18.125 },
  max: { x: 36.094, y: 6.167, l: 14.375 },
  ines: { x: 36.406, y: 8.833, l: 16.25 },
}

export function Personnage({ a, vivant = false, className = "" }: { a: Assistant; vivant?: boolean; className?: string }) {
  const clin = PIED[a.slug]
  if (!clin) {
    // Visuel en pied à venir : portrait actuel dans un cadre debout
    return (
      <span className={`flex items-end justify-center ${className}`}>
        <span className="mb-[4%] block aspect-[3/4] w-[70%] overflow-hidden rounded-t-[999px] rounded-b-[28px] ring-1 ring-trait" style={{ background: `${a.couleur}22` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/assistants/${a.slug}.webp`} alt="" draggable={false} loading="lazy" className="size-full object-cover" />
        </span>
      </span>
    )
  }
  return (
    <span className={`perso ${vivant ? "perso-vivant" : ""} ${className}`}>
      <span className="perso-corps">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/assistants/pied/${a.slug}.webp`} alt="" draggable={false} loading="lazy" className="block size-full object-contain" />
        {vivant && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/assistants/pied/${a.slug}-clin.webp`}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="perso-clin"
            style={{ left: `${clin.x}%`, top: `${clin.y}%`, width: `${clin.l}%` }}
          />
        )}
      </span>
    </span>
  )
}

