import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section } from "@/components/site/Section"
import { POSTES, SEMAINES_PAR_AN, formatHeures } from "@/content/postes"
import { pagePoste } from "@/content/postes-pages"

export const metadata: Metadata = {
  title: "Heures gagnées par poste : ADV, commerciaux, comptabilité",
  description:
    "Administration des ventes, commerciaux, chiffreur, comptabilité, direction : ce que les assistants Firms'up reprennent à chaque poste, et combien d'heures cela rend.",
  alternates: { canonical: "/postes" },
}

export default function PagePostes() {
  return (
    <main>
      <EnTetePage
        surtitre="Par poste"
        titre="Ce que Firms'up rend à chaque poste."
        intro="Chaque métier de votre entreprise a sa part de tâches répétitives. Voici, poste par poste, ce que les assistants reprennent et le temps que cela rend, dans le scénario moyen d'une PME de 20 à 50 salariés."
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTES.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/postes/${p.slug}`}
                className="carte-vive group flex h-full flex-col rounded-xl border border-trait bg-surface p-7 hover:border-encre/30"
              >
                <p className="surtitre">{p.nom}</p>
                <p className="chiffres mt-3 font-titre text-[40px] font-semibold leading-none text-accent">
                  {formatHeures(p.parSemaine)} h<span className="ml-1.5 font-sans text-[15px] font-normal text-doux">par semaine</span>
                </p>
                <p className="chiffres mt-2 text-[14px] text-doux">soit environ {Math.round(p.parSemaine * SEMAINES_PAR_AN)} heures par an et par personne</p>
                <p className="mt-5 text-[16px] leading-relaxed">{pagePoste(p.slug)?.accroche}</p>
                <div className="mt-auto flex items-center justify-between pt-7">
                  <div className="flex -space-x-2">
                    {p.assistants.map((s) => (
                      <Image key={s} src={`/assistants/${s}.webp`} alt="" width={32} height={32} className="rounded-full ring-2 ring-surface" />
                    ))}
                  </div>
                  <ArrowRight className="size-5 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[760px] text-[13.5px] leading-relaxed text-doux">
          Estimations issues de notre modèle, temps de validation déduit (environ 30 secondes par proposition). Elles sont vérifiées sur vos chiffres
          pendant les 90 premiers jours, face à un groupe témoin.
        </p>
      </Section>
      <AppelFinal />
    </main>
  )
}
