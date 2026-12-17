"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, Check, RotateCcw } from "lucide-react"
import { BoutonMaintenir } from "./DemoGuidee"

// Carte de l'onglet Valider que le visiteur valide lui-même, en maintenant le bouton comme dans le logiciel.
// Bord parcouru par un faisceau, inspiré de « Border Beam » (Magic UI, licence MIT). Données de démonstration.
export function ValiderEssai({ className = "" }: { className?: string }) {
  const [valide, setValide] = useState(false)
  return (
    <div
      className={`encart-lumiere rounded-[22px] bg-surface p-5 shadow-[inset_0_0_0_1px_var(--trait)] sm:p-6 ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image src="/assistants/lea.webp" alt="" width={40} height={40} className="rounded-full" />
          <div className="leading-tight">
            <p className="text-[15px] font-semibold" style={{ color: "#E8792B" }}>Léa</p>
            <p className="text-[12px] text-doux">Relance des devis</p>
          </div>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ${
            valide ? "bg-[color-mix(in_srgb,var(--succes)_16%,transparent)] text-succes" : "bg-[#E8792B]/12 text-[#C2611B] dark:text-[#F3A267]"
          }`}
        >
          {valide ? "Validé" : "À valider"}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-trait pt-4">
        <p className="text-[14px] font-semibold">Devis D-1187 · Hydrau Concept</p>
        <p className="font-titre text-[17px] font-bold">23 600 €</p>
      </div>
      <p className="mt-2 text-[13.5px] leading-relaxed text-doux">
        « Bonjour Monsieur Lefebvre, je reviens vers vous au sujet de notre offre pour les 400 corps de vérin. Le délai de 5 semaines est toujours
        tenable si nous lançons avant le 15… »
      </p>
      <p className="mt-2 text-[12px] text-doux">Envoyé il y a 7 jours ouvrés · relance J+7</p>

      {!valide ? (
        <div className="mt-5">
          <BoutonMaintenir onValide={() => setValide(true)} libelle="Maintenir pour valider" />
        </div>
      ) : (
        <div className="mt-5" aria-live="polite">
          <p className="valide-pouls flex items-start gap-2.5 rounded-2xl bg-[color-mix(in_srgb,var(--succes)_14%,transparent)] px-4 py-3 text-[15px] font-semibold text-succes">
            <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" /> Validé. La relance part de votre messagerie et l&apos;action est notée dans le journal.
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
      <p className="mt-4 text-[12px] text-doux">Exemple, données de démonstration</p>
    </div>
  )
}
