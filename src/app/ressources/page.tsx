import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section } from "@/components/site/Section"
import { ARTICLES, dateLongue } from "@/content/ressources"

export const metadata: Metadata = {
  title: "Ressources : méthodes pour le processus commercial",
  description: "Des méthodes concrètes pour les PME qui vendent sur devis : relance des devis, suivi des factures, organisation de l'administration des ventes.",
  alternates: { canonical: "/ressources" },
}

export default function PageRessources() {
  return (
    <main>
      <EnTetePage
        surtitre="Ressources"
        titre="Des méthodes à appliquer dès lundi."
        intro="Ce que nous appliquons dans les PME qui vendent sur devis, écrit pour être utilisé avec ou sans Firms'up."
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {ARTICLES.map((a) => (
            <li key={a.slug}>
              <Link href={`/ressources/${a.slug}`} className="carte-vive group flex h-full flex-col rounded-xl border border-trait bg-surface p-7 hover:border-encre/30">
                <p className="text-[13.5px] font-medium text-doux">
                  {dateLongue(a.date)} · {a.lecture}
                </p>
                <h2 className="mt-3 text-[22px] font-semibold leading-snug">{a.titre}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-doux">{a.resume}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre">
                  Lire l&apos;article <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <AppelFinal />
    </main>
  )
}
