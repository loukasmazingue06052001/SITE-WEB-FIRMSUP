"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Gauge, UserCheck, X } from "lucide-react"
import { ASSISTANTS, type Assistant } from "@/content/assistants"
import { MODELES_3D } from "@/content/modeles3d"
import { PIED, Personnage } from "./Personnage"
import { Personnage3D } from "./Personnage3D"

// En-tête de la fiche d'un assistant : le personnage à gauche, sa carte de poste en tableau de bord à droite.
// Une seule fiche par assistant, à l'adresse /assistants/<prénom>.

// Quatre encarts strictement identiques : pastille, valeur, libellé sur une seule ligne
function Tuile({ icone, valeur, libelle, teinte }: { icone: React.ReactNode; valeur: string; libelle: string; teinte: string }) {
  return (
    <div className="flex min-h-[132px] flex-col justify-between rounded-[18px] border border-trait bg-fond p-4 sm:p-5">
      <span className="grid size-9 place-items-center rounded-[11px]" style={{ color: teinte, background: `color-mix(in srgb, ${teinte} 15%, transparent)` }}>
        {icone}
      </span>
      <div>
        <p className="chiffres font-titre text-[26px] font-semibold leading-none">{valeur}</p>
        <p className="mt-2 whitespace-nowrap text-[13px] font-medium leading-none text-doux">{libelle}</p>
      </div>
    </div>
  )
}

export function EnteteFiche({ a }: { a: Assistant }) {
  // Retenu pour que le carrousel se rouvre sur cet assistant
  useEffect(() => {
    try {
      sessionStorage.setItem("assistant-vu", a.slug)
    } catch {}
  }, [a.slug])
  return (
    <div>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Link
          href="/assistants#equipe"
          onClick={(e) => {
            // Venu du carrousel : on revient en arrière, sans empiler une page de plus dans l'historique
            try {
              if (sessionStorage.getItem("venu-de-equipe") === "1" && window.history.length > 1) {
                e.preventDefault()
                window.history.back()
              }
            } catch {}
          }}
          className="inline-flex items-center gap-2 rounded-full border border-trait bg-surface px-4 py-2 text-[14px] font-semibold transition-colors hover:bg-surface-2">
          <ArrowLeft className="size-4" aria-hidden="true" /> Toute l&apos;équipe
        </Link>

        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.5fr)] lg:gap-12">
          {/* Le personnage, à gauche */}
          <div className="relative mx-auto w-full max-w-[300px] lg:max-w-none">
            <span aria-hidden="true" className="aureole left-1/2 top-[30%] w-[118%]" />
            <div className={`entree relative mx-auto aspect-[640/1200] ${PIED[a.slug] ? "h-[340px] sm:h-[420px] lg:h-[540px]" : "h-[230px] sm:h-[280px] lg:h-[420px]"}`}>
              {MODELES_3D[a.slug] ? (
                <Personnage3D
                  src={MODELES_3D[a.slug]!}
                  libelle={`${a.prenom} en 3D, à faire tourner en glissant`}
                  repli={<Personnage a={a} vivant className="size-full" />}
                  className="absolute inset-y-0 left-1/2 w-[150%] -translate-x-1/2"
                />
              ) : (
                <Personnage a={a} vivant className="size-full" />
              )}
            </div>
            <span aria-hidden="true" className="socle mx-auto -mt-5 block h-9 w-[78%]" style={{ "--teinte": a.couleur } as React.CSSProperties} />
          </div>

          {/* Sa carte de poste, en tableau de bord */}
          <div
            className="entree entree-2 encart-lumiere rounded-[28px] bg-surface p-5 shadow-[inset_0_0_0_1px_var(--trait)] md:p-8"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h1 className="font-titre text-[clamp(32px,4vw,46px)] font-semibold leading-none">{a.prenom}</h1>
              <span className="rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold text-white" style={{ background: a.couleur }}>
                {a.poste}
              </span>
            </div>
            <p className="mt-4 text-[clamp(18px,1.9vw,21px)] font-medium leading-snug">« {a.phrase} »</p>
            <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-doux">
              <span className="font-semibold text-encre">Sa mission.</span> {a.mission}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              <Tuile icone={<Check className="size-4" aria-hidden="true" />} teinte="var(--succes)" valeur={String(a.autonome.length)} libelle="En autonomie" />
              <Tuile icone={<UserCheck className="size-4" aria-hidden="true" />} teinte="var(--accent)" valeur={String(a.valide.length)} libelle="À valider" />
              <Tuile icone={<X className="size-4" aria-hidden="true" />} teinte="#D63B3B" valeur={String(a.jamais.length)} libelle={a.jamais.length > 1 ? "Limites fixes" : "Limite fixe"} />
              <Tuile icone={<Gauge className="size-4" aria-hidden="true" />} teinte={a.couleur} valeur={a.gain === "argent" ? "Chiffre" : "Temps"} libelle="Vous rend" />
            </div>

            <div className="mt-3 rounded-[18px] border border-trait bg-fond p-4 sm:mt-4 sm:p-5">
              <p className="text-[13px] font-medium text-doux">Mesuré dans l&apos;onglet Apport de valeur</p>
              <p className="mt-1 text-[15.5px] leading-relaxed">{a.mesure}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/diagnostic" className="group bouton-verre bouton-verre-plein">
                Réserver mon diagnostic
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link href="/rentabilite" className="group bouton-verre">
                Calculer ma rentabilité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AutresAssistants({ actuel }: { actuel: string }) {
  const a = { slug: actuel }
  return (
    <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Passer à un autre assistant sans quitter la page */}
        <div>
          <p className="text-center text-[14px] font-semibold text-doux">Voir un autre assistant</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-4">
            {ASSISTANTS.map((b) => (
              <li key={b.slug}>
                <Link
                  href={`/assistants/${b.slug}`}
                  replace
                  aria-current={b.slug === a.slug ? "page" : undefined}
                  className="group flex w-[76px] flex-col items-center gap-1.5 text-[13px] font-medium"
                >
                  <span
                    className="block size-[56px] overflow-hidden rounded-full ring-2 transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-110"
                    style={{ ["--tw-ring-color" as string]: b.slug === a.slug ? b.couleur : "var(--trait)", background: `${b.couleur}26` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PIED[b.slug] ? `/assistants/pied/${b.slug}.webp` : `/assistants/${b.slug}.webp`}
                      alt=""
                      loading="lazy"
                      className={PIED[b.slug] ? "w-full origin-top scale-[2.6] object-cover object-top" : "size-full object-cover"}
                    />
                  </span>
                  <span className={b.slug === a.slug ? "text-encre" : "text-doux"}>{b.prenom}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
    </div>
  )
}
