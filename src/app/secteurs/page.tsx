import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section } from "@/components/site/Section"
import { SECTEURS } from "@/content/seo-pages"

export const metadata: Metadata = {
  title: "Secteurs : industrie, bâtiment, négoce, services B2B",
  description: "Firms'up s'adresse aux PME qui vendent sur devis, quel que soit leur métier : industrie et sous-traitance, bâtiment, négoce, services aux entreprises.",
  alternates: { canonical: "/secteurs" },
}

export default function PageSecteurs() {
  return (
    <main>
      <EnTetePage
        surtitre="Secteurs"
        titre="Pour toutes les PME qui vendent sur devis."
        intro="Le métier change, le processus commercial se ressemble : une demande, un devis, une relance, une commande, une facture. Les assistants se règlent sur les habitudes de votre secteur."
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {SECTEURS.map((s) => (
            <li key={s.slug}>
              <Link href={`/secteurs/${s.slug}`} className="carte-vive group flex h-full flex-col rounded-xl border border-trait bg-surface p-7 hover:border-encre/30">
                <h2 className="text-[22px] font-semibold">{s.nom}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-doux">{s.intro}</p>
                <ArrowRight className="mt-6 size-5 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <AppelFinal />
    </main>
  )
}
