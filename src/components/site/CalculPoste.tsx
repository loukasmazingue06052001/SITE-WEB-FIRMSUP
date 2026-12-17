"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { SEMAINES_PAR_AN } from "@/content/postes"
import { Compteur } from "./Compteur"

// Mini-calcul en haut d'une fiche de poste : le visiteur indique combien de personnes occupent ce poste, les chiffres défilent.
// Encart éclairé (halo sous la souris et faisceau sur le bord), inspiré de « Magic Card » et « Border Beam » (Magic UI, licence MIT).
export function CalculPoste({
  nom,
  parSemaine,
  coutHoraire,
  fourchette,
  effectif,
}: {
  nom: string
  parSemaine: number
  coutHoraire: number
  fourchette: string
  effectif: number
}) {
  const [personnes, setPersonnes] = useState(effectif)
  const changer = (d: number) => setPersonnes((n) => Math.min(30, Math.max(1, n + d)))
  const semaine = parSemaine * personnes
  const an = semaine * SEMAINES_PAR_AN
  const bouton =
    "inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 disabled:opacity-35"

  return (
    <div
      className="encart-lumiere rounded-[26px] bg-nuit p-6 text-white shadow-[0_30px_60px_-30px_rgba(22,17,58,0.6)] md:p-7"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-[15px] leading-snug text-white/80" id="calcul-poste-label">
          Combien de personnes à ce poste chez vous ?
        </p>
        <div className="flex shrink-0 items-center gap-2" role="group" aria-labelledby="calcul-poste-label">
          <button type="button" className={bouton} onClick={() => changer(-1)} disabled={personnes <= 1} aria-label="Une personne de moins">
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <output className="chiffres w-9 text-center font-titre text-[24px] font-semibold" aria-live="polite">
            {personnes}
          </output>
          <button type="button" className={bouton} onClick={() => changer(1)} disabled={personnes >= 30} aria-label="Une personne de plus">
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dl className="chiffres mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/[0.07] p-5">
          <dt className="text-[13px] text-white/65">Rendues par semaine</dt>
          <dd className="mt-1 font-titre text-[clamp(30px,3.4vw,40px)] font-semibold leading-none text-vert">
            <Compteur valeur={semaine} decimales={1} suffixe=" h" />
          </dd>
        </div>
        <div className="rounded-2xl bg-white/[0.07] p-5">
          <dt className="text-[13px] text-white/65">Par an</dt>
          <dd className="mt-1 font-titre text-[clamp(30px,3.4vw,40px)] font-semibold leading-none">
            <Compteur valeur={Math.round(an)} suffixe=" h" />
          </dd>
        </div>
        <div className="col-span-2 rounded-2xl bg-white/[0.07] p-5">
          <dt className="text-[13px] text-white/65">Valeur de ce temps, au coût chargé de {coutHoraire} € de l&apos;heure</dt>
          <dd className="mt-1 font-titre text-[clamp(26px,3vw,34px)] font-semibold leading-none">
            <Compteur valeur={Math.round(an * coutHoraire)} suffixe=" €" /> <span className="font-sans text-[15px] font-normal text-white/65">par an</span>
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-[12.5px] leading-relaxed text-white/60">
        Poste {nom.toLowerCase()}, scénario moyen d&apos;une PME de 20 à 50 salariés : de {fourchette}{" "}par semaine et par personne selon
        l&apos;activité. Calcul vérifié sur vos chiffres pendant les 90 premiers jours.
      </p>
    </div>
  )
}
