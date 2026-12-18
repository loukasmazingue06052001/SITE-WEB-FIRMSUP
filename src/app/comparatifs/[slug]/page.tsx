import { FilAriane } from "@/components/site/FilAriane"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Section } from "@/components/site/Section"
import { COMPARATIFS } from "@/content/seo-pages"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return COMPARATIFS.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const c = COMPARATIFS.find((x) => x.slug === slug)
  if (!c) return {}
  return { title: c.titreSeo, description: c.descriptionSeo, alternates: { canonical: `/comparatifs/${c.slug}` } }
}

export default async function PageComparatif({ params }: Props) {
  const { slug } = await params
  const c = COMPARATIFS.find((x) => x.slug === slug)
  if (!c) notFound()
  const autres = COMPARATIFS.filter((x) => x.slug !== slug)
  return (
    <main>
      <FilAriane etapes={[["Comparatifs", "/comparatifs"], [c.titreSeo, `/comparatifs/${c.slug}`]]} />
      <section className="border-b border-trait">
        <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14">
          <Link href="/comparatifs" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-doux hover:text-encre">
            <ArrowLeft className="size-4" aria-hidden="true" /> Tous les comparatifs
          </Link>
          <div className="mt-8 max-w-[760px]">
            <p className="surtitre">Comparatif</p>
            <h1 className="mt-3 text-[clamp(34px,4.6vw,54px)] font-semibold">{c.titre}</h1>
            <p className="mt-5 text-[18px] leading-relaxed text-doux">{c.intro}</p>
          </div>
        </div>
      </section>
      <Section>
        <div className="overflow-x-auto rounded-xl border border-trait">
          <table className="w-full min-w-[640px] text-left text-[15.5px]">
            <thead className="bg-surface-2 text-[14px]">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold text-doux">Critère</th>
                <th scope="col" className="px-5 py-4 font-semibold text-accent-encre">Firms&apos;up</th>
                <th scope="col" className="px-5 py-4 font-semibold">{c.alternative}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-trait">
              {c.lignes.map((l) => (
                <tr key={l.critere} className="bg-fond align-top">
                  <th scope="row" className="px-5 py-4 font-semibold">{l.critere}</th>
                  <td className="bg-violet/[0.04] px-5 py-4">{l.firmsup}</td>
                  <td className="px-5 py-4 text-doux">{l.autre}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="border-t border-encre/80 pt-6">
            <h2 className="text-[20px] font-semibold">Quand l&apos;autre option est la bonne</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-doux">{c.quandAutre}</p>
          </div>
          <div className="border-t border-encre/80 pt-6">
            <h2 className="text-[20px] font-semibold">En résumé</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-doux">{c.conclusion}</p>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold text-accent-encre">
          {autres.map((x) => (
            <Link key={x.slug} href={`/comparatifs/${x.slug}`} className="inline-flex items-center gap-1.5 hover:underline">
              Firms&apos;up ou {x.alternative.charAt(0).toLowerCase() + x.alternative.slice(1)} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>
      <AppelFinal />
    </main>
  )
}
