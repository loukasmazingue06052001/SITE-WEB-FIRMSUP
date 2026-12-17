import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Bouton } from "@/components/site/Bouton"
import { CalculPoste } from "@/components/site/CalculPoste"
import { Faq } from "@/components/site/Faq"
import { GrilleLumiere } from "@/components/site/GrilleLumiere"
import { CocheAnimee, LigneAnimee, ListeAnimee, TexteAnime } from "@/components/site/ListeAnimee"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Section, TitreSection } from "@/components/site/Section"
import { assistant } from "@/content/assistants"
import { POSTES, formatHeures } from "@/content/postes"
import { pagePoste } from "@/content/postes-pages"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return POSTES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pagePoste((await params).slug)
  if (!page) return {}
  return { title: page.titreSeo, description: page.descriptionSeo, alternates: { canonical: `/postes/${page.slug}` } }
}

export default async function PagePosteMetier({ params }: Props) {
  const { slug } = await params
  const poste = POSTES.find((p) => p.slug === slug)
  const page = pagePoste(slug)
  if (!poste || !page) notFound()

  const autres = POSTES.filter((p) => p.slug !== slug)

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.questions.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.r } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.firmsup.fr" },
        { "@type": "ListItem", position: 2, name: "Par poste", item: "https://www.firmsup.fr/postes" },
        { "@type": "ListItem", position: 3, name: poste.nom, item: `https://www.firmsup.fr/postes/${slug}` },
      ],
    },
  ]

  return (
    <main>
      <section className="border-b border-trait">
        <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14">
          <Link href="/postes" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-doux hover:text-encre">
            <ArrowLeft className="size-4" aria-hidden="true" /> Tous les postes
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="surtitre">{poste.nom}</p>
              <h1 className="mt-3 text-[clamp(34px,4.6vw,54px)] font-semibold">{page.accroche}</h1>
              <p className="mt-5 max-w-[640px] text-[18px] leading-relaxed text-doux">{page.intro}</p>
              <div className="mt-7 flex items-center gap-3">
                <div className="flex shrink-0 -space-x-2">
                  {poste.assistants.map((s) => (
                    <Image key={s} src={`/assistants/${s}.webp`} alt="" width={40} height={40} className="rounded-full ring-2 ring-fond" />
                  ))}
                </div>
                <p className="text-[14px] text-doux">
                  Avec{" "}
                  {poste.assistants.map((s, i) => {
                    const a = assistant(s)!
                    return (
                      <span key={s}>
                        {i > 0 && (i === poste.assistants.length - 1 ? " et " : ", ")}
                        <Link href={`/assistants/${s}`} className="font-semibold text-accent-encre hover:underline">
                          {a.prenom}
                        </Link>
                      </span>
                    )
                  })}
                </p>
              </div>
            </div>
            <CalculPoste
              nom={poste.nom}
              parSemaine={poste.parSemaine}
              coutHoraire={poste.coutHoraire}
              fourchette={poste.fourchette}
              effectif={poste.effectifType}
            />
          </div>
        </div>
      </section>

      <Section>
        <TitreSection surtitre="Avant, avec Firms'up" titre="Ce qui change dans la semaine." />
        <div className="mt-12 hidden grid-cols-2 gap-4 px-6 text-[14px] font-semibold md:grid">
          <p className="text-doux">Aujourd&apos;hui</p>
          <p className="text-accent-encre">Avec les assistants</p>
        </div>
        <ListeAnimee className="mt-8 space-y-3 md:mt-3">
          {page.journee.map((l) => (
            <LigneAnimee key={l.avant} className="grid gap-3 rounded-[20px] border border-trait bg-surface p-5 md:grid-cols-2 md:gap-4 md:px-6">
              <p className="text-[15.5px] leading-relaxed text-doux">{l.avant}</p>
              <p className="flex gap-3 text-[15.5px] leading-relaxed">
                <CocheAnimee className="mt-0.5" />
                <TexteAnime>{l.avec}</TexteAnime>
              </p>
            </LigneAnimee>
          ))}
        </ListeAnimee>
        <h2 className="mt-14 text-[22px] font-semibold">Ce que les assistants préparent pour ce poste</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {poste.taches.map((t) => (
            <li key={t} className="flex gap-2.5 text-[16px]">
              <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] text-doux">Chaque proposition est validée par une personne de votre équipe avant de partir.</p>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Questions fréquentes" titre={`Ce que l'on nous demande au poste ${poste.nom.toLowerCase()}.`} />
        <div className="mt-10">
          <Faq questions={page.questions} />
        </div>
      </Section>

      <Section className="border-t border-trait">
        <p className="surtitre">Les autres postes</p>
        <GrilleLumiere className="mt-6">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {autres.map((p) => (
              <li key={p.slug}>
                <Link href={`/postes/${p.slug}`} className="carte-lumiere group flex h-full flex-col p-5">
                  <span className="text-[16px] font-semibold">{p.nom}</span>
                  <span className="chiffres mt-1 text-[14px] text-doux">{formatHeures(p.parSemaine)} h rendues par semaine</span>
                  <ArrowRight className="mt-4 size-4 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </GrilleLumiere>
        <div className="mt-10 flex flex-wrap gap-3">
          <Bouton href="/rentabilite" fleche>
            Calculer mon gain
          </Bouton>
          <Bouton href="/#demo" variante="contour">
            Essayer la démo
          </Bouton>
        </div>
      </Section>

      <AppelFinal
        titre="Combien d'heures pour votre équipe ?"
        texte="Au diagnostic, nous refaisons ce calcul poste par poste, avec vos process et vos chiffres. Le premier échange dure 30 minutes. Il est gratuit et sans engagement."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  )
}
