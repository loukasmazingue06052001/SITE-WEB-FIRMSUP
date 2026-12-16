import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section } from "@/components/site/Section"
import { COMPARATIFS } from "@/content/seo-pages"

export const metadata: Metadata = {
  title: "Comparatifs : Firms'up face aux autres solutions",
  description: "Embaucher, un logiciel de relance ou un employé IA généraliste : comment Firms'up se compare, critère par critère, pour une PME qui vend sur devis.",
  alternates: { canonical: "/comparatifs" },
}

export default function PageComparatifs() {
  return (
    <main>
      <EnTetePage
        surtitre="Comparatifs"
        titre="Choisir en connaissance de cause."
        intro="Pour gagner du temps sur les devis et les factures, plusieurs solutions existent. Voici comment Firms'up se compare, critère par critère, et quand une autre option convient mieux."
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-3">
          {COMPARATIFS.map((c) => (
            <li key={c.slug}>
              <Link href={`/comparatifs/${c.slug}`} className="carte-vive group flex h-full flex-col rounded-xl border border-trait bg-surface p-7 hover:border-encre/30">
                <h2 className="text-[21px] font-semibold">{c.titre}</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-doux">{c.intro}</p>
                <span className="mt-auto pt-6"><ArrowRight className="size-5 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <AppelFinal />
    </main>
  )
}
