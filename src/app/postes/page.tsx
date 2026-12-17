import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Compteur } from "@/components/site/Compteur"
import { GrilleLumiere } from "@/components/site/GrilleLumiere"
import { EnTetePage, Section } from "@/components/site/Section"
import { POSTES, SEMAINES_PAR_AN } from "@/content/postes"
import { pagePoste } from "@/content/postes-pages"

export const metadata: Metadata = {
  title: "Heures gagnées par poste : ADV, commerciaux, comptabilité",
  description:
    "Administration des ventes, commerciaux, chiffreur, comptabilité, direction : ce que les assistants Firms'up reprennent à chaque poste, et combien d'heures cela rend.",
  alternates: { canonical: "/postes" },
}

export default function PagePostes() {
  const maximum = Math.max(...POSTES.map((p) => p.parSemaine))
  return (
    <main>
      <EnTetePage
        surtitre="Par poste"
        titre="Ce que Firms'up rend à chaque poste."
        intro="Chaque métier de votre entreprise a sa part de tâches répétitives. Voici, poste par poste, ce que les assistants reprennent et le temps que cela rend, dans le scénario moyen d'une PME de 20 à 50 salariés."
      />
      <Section>
        <GrilleLumiere>
          <ul className="grid gap-4 md:grid-cols-6">
            {POSTES.map((p, i) => (
              <li key={p.slug} className={i < 2 ? "md:col-span-3" : "md:col-span-3 lg:col-span-2"}>
                <Link href={`/postes/${p.slug}`} className="carte-lumiere group flex h-full flex-col p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <p className="surtitre">{p.nom}</p>
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-trait text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-3 font-titre text-[clamp(40px,4.4vw,54px)] font-semibold leading-none text-accent">
                    <Compteur valeur={p.parSemaine} decimales={1} suffixe=" h" />
                    <span className="ml-2 font-sans text-[15px] font-normal text-doux">par semaine</span>
                  </p>
                  {/* Barre de comparaison entre les postes : pleine largeur pour le poste qui gagne le plus */}
                  <span className="mt-4 block h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                    <span
                      className="barre-poste block h-full rounded-full bg-gradient-to-r from-vert to-violet"
                      style={{ width: `${(p.parSemaine / maximum) * 100}%` }}
                    />
                  </span>
                  <p className="chiffres mt-3 text-[14px] text-doux">
                    soit environ {Math.round(p.parSemaine * SEMAINES_PAR_AN)} heures par an et par personne
                  </p>
                  <p className="mt-5 text-[16.5px] leading-relaxed">{pagePoste(p.slug)?.accroche}</p>
                  <div className="mt-auto flex items-center gap-3 pt-7">
                    <div className="flex -space-x-2">
                      {p.assistants.map((s) => (
                        <Image key={s} src={`/assistants/${s}.webp`} alt="" width={34} height={34} className="tete-vive rounded-full ring-2 ring-surface" />
                      ))}
                    </div>
                    <p className="text-[13.5px] text-doux">
                      {p.assistants.length} assistant{p.assistants.length > 1 ? "s" : ""} à ce poste
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </GrilleLumiere>
        <p className="mt-8 max-w-[760px] text-[13.5px] leading-relaxed text-doux">
          Calcul issu de notre modèle, temps de validation déduit (environ 30 secondes par proposition). Il est vérifié sur vos chiffres
          pendant les 90 premiers jours, face à un groupe témoin.
        </p>
      </Section>
      <AppelFinal liens />
    </main>
  )
}
