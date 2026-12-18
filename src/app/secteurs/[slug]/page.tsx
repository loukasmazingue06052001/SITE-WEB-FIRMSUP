import { FilAriane } from "@/components/site/FilAriane"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Section, TitreSection } from "@/components/site/Section"
import { assistant } from "@/content/assistants"
import { SECTEURS } from "@/content/seo-pages"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SECTEURS.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = SECTEURS.find((x) => x.slug === slug)
  if (!s) return {}
  return { title: s.titreSeo, description: s.descriptionSeo, alternates: { canonical: `/secteurs/${s.slug}` } }
}

export default async function PageSecteur({ params }: Props) {
  const { slug } = await params
  const s = SECTEURS.find((x) => x.slug === slug)
  if (!s) notFound()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.questions.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.r } })),
  }
  return (
    <main>
      <FilAriane etapes={[["Secteurs", "/secteurs"], [s.nom, `/secteurs/${s.slug}`]]} />
      <section className="border-b border-trait">
        <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14">
          <Link href="/secteurs" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-doux hover:text-encre">
            <ArrowLeft className="size-4" aria-hidden="true" /> Tous les secteurs
          </Link>
          <div className="mt-8 max-w-[760px]">
            <p className="surtitre">{s.nom}</p>
            <h1 className="mt-3 text-[clamp(34px,4.6vw,54px)] font-semibold">{s.titre}</h1>
            <p className="mt-5 text-[18px] leading-relaxed text-doux">{s.intro}</p>
          </div>
        </div>
      </section>
      <Section>
        <TitreSection surtitre="Dans votre quotidien" titre="Ce que les assistants prennent en charge." />
        <ul className="apparait-serie mt-12 grid gap-6 md:grid-cols-2">
          {s.situations.map((x) => (
            <li key={x.titre} className="flex flex-col rounded-xl border border-trait bg-surface p-7">
              <h2 className="text-[20px] font-semibold">{x.titre}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-doux">{x.texte}</p>
              <div className="mt-auto flex items-center gap-2 pt-6">
                {x.assistants.map((a) => (
                  <Link key={a} href={`/assistants/${a}`} className="flex items-center gap-2 rounded-full bg-surface-2 py-1 pl-1 pr-3 text-[13px] font-semibold hover:text-accent-encre">
                    <Image src={`/assistants/${a}.webp`} alt="" width={26} height={26} className="rounded-full" />
                    {assistant(a)?.prenom}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Questions fréquentes" titre="Ce que l'on nous demande dans votre secteur." />
        <dl className="mt-10 divide-y divide-trait border-y border-trait">
          {s.questions.map((x) => (
            <div key={x.q} className="grid gap-2 py-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
              <dt className="text-[17px] font-semibold">{x.q}</dt>
              <dd className="text-[16px] leading-relaxed text-doux">{x.r}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold text-accent-encre">
          <Link href="/postes" className="inline-flex items-center gap-1.5 hover:underline">Les heures gagnées par poste <ArrowRight className="size-4" aria-hidden="true" /></Link>
          <Link href="/methode" className="inline-flex items-center gap-1.5 hover:underline">Notre méthode <ArrowRight className="size-4" aria-hidden="true" /></Link>
          <Link href="/tarifs" className="inline-flex items-center gap-1.5 hover:underline">Les tarifs <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </Section>
      <AppelFinal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  )
}
