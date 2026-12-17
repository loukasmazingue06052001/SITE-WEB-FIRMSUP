"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, Check, RotateCcw } from "lucide-react"
import { BoutonMaintenir } from "./DemoGuidee"

// Encart « Dans le cockpit » d'une fiche d'assistant : le visiteur valide lui-même la proposition, comme dans la démo de l'accueil.
// Bord parcouru par un faisceau, inspiré de « Border Beam » (Magic UI, licence MIT).
export function CockpitEssai({ slug, prenom, exemple, aValider }: { slug: string; prenom: string; exemple: string; aValider: boolean }) {
  const [valide, setValide] = useState(false)
  return (
    <div
      className="encart-lumiere rounded-[22px] bg-surface p-6 shadow-[inset_0_0_0_1px_var(--trait)]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-[14px] font-semibold">Dans le cockpit</p>
        <span className="text-[12px] text-doux">Exemple, données de démonstration</span>
      </div>
      <div className="mt-4 flex gap-3 rounded-2xl bg-surface-2 p-4">
        <Image src={`/assistants/${slug}.webp`} alt="" width={32} height={32} className="size-8 rounded-full" />
        <p className="text-[15px] leading-relaxed">{exemple}</p>
      </div>
      {aValider && !valide && (
        <div className="mt-4">
          <BoutonMaintenir onValide={() => setValide(true)} libelle="Maintenir pour valider" />
        </div>
      )}
      {aValider && valide && (
        <div className="mt-4" aria-live="polite">
          <p className="valide-pouls flex items-center gap-2.5 rounded-2xl bg-[color-mix(in_srgb,var(--succes)_14%,transparent)] px-4 py-3 text-[15px] font-semibold text-succes">
            <Check className="size-5" aria-hidden="true" /> Validé. L&apos;action est notée dans le journal.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/#demo" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
              Essayer la démo complète <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <button type="button" onClick={() => setValide(false)} className="inline-flex items-center gap-1.5 text-[14px] text-doux hover:text-encre">
              <RotateCcw className="size-3.5" aria-hidden="true" /> Rejouer
            </button>
          </div>
        </div>
      )}
      {!aValider && <p className="mt-4 text-[13.5px] text-doux">{prenom} prépare cet écran seul. Rien n&apos;est envoyé à un client.</p>}
    </div>
  )
}
