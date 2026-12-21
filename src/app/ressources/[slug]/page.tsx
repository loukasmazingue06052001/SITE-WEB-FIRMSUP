import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { FilAriane } from "@/components/site/FilAriane"
import { ARTICLES, article, dateLongue, type Bloc } from "@/content/ressources"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = article((await params).slug)
  if (!a) return {}
  return {
    title: a.titreSeo,
    description: a.descriptionSeo,
    alternates: { canonical: `/ressources/${a.slug}` },
    openGraph: { type: "article", title: a.titre, description: a.descriptionSeo, publishedTime: a.date, authors: [a.auteur] },
  }
}

function Contenu({ b }: { b: Bloc }) {
  if (b.type === "p") return <p className="mt-5 text-[17px] leading-[1.75]">{b.texte}</p>
  if (b.type === "liste")
    return (
      <ul className="mt-5 space-y-3 text-[17px] leading-[1.7]">
        {b.items.map((t) => (
          <li key={t} className="flex gap-3">
            <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    )
  if (b.type === "etapes")
    return (
      <ol className="mt-7 space-y-4">
        {b.items.map((e, i) => (
          <li key={e.titre} className="rounded-2xl border border-trait bg-surface p-6">
            <p className="chiffres font-titre text-[14px] font-semibold text-accent">
              {b.libelle ?? "Relance"} {i + 1}
            </p>
            <h3 className="mt-1.5 text-[19px] font-semibold leading-snug">{e.titre}</h3>
            <p className="mt-2.5 text-[16px] leading-relaxed text-doux">{e.texte}</p>
          </li>
        ))}
      </ol>
    )
  return (
    <div className="mt-7 rounded-2xl border border-trait bg-surface p-6 md:p-7">
      <p className="text-[13px] font-semibold text-doux">Exemple illustratif, entreprise fictive</p>
      <p className="mt-2 text-[18px] font-semibold leading-snug">{b.entreprise}</p>
      <p className="mt-3 text-[16px] leading-relaxed text-doux">{b.avant}</p>
      <p className="mt-3 text-[16px] leading-relaxed">{b.apres}</p>
    </div>
  )
}

export default async function PageArticle({ params }: Props) {
  const a = article((await params).slug)
  if (!a) notFound()
  const url = `https://www.firmsup.fr/ressources/${a.slug}`
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.titre,
      description: a.descriptionSeo,
      datePublished: a.date,
      dateModified: a.date,
      inLanguage: "fr",
      mainEntityOfPage: url,
      author: { "@type": "Person", name: a.auteur, jobTitle: "Président de Firms'up", url: "https://www.firmsup.fr/about" },
      publisher: { "@id": "https://www.firmsup.fr/#organisation" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.questions.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.r } })),
    },
  ]
  return (
    <main>
      <FilAriane etapes={[["Ressources", "/ressources"], [a.titre, `/ressources/${a.slug}`]]} />
      <article className="mx-auto max-w-[760px] px-5 pb-20 pt-10 md:px-8 md:pb-24 md:pt-14">
        <Link href="/ressources" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-doux hover:text-encre">
          <ArrowLeft className="size-4" aria-hidden="true" /> Toutes les ressources
        </Link>
        <h1 className="mt-8 text-[clamp(32px,4.4vw,50px)] font-semibold leading-[1.1]">{a.titre}</h1>
        <p className="mt-5 text-[14.5px] text-doux">
          Par {a.auteur}, président de Firms&apos;up · <time dateTime={a.date}>{dateLongue(a.date)}</time> · {a.lecture}
        </p>
        <p className="mt-7 text-[19px] leading-relaxed text-doux">{a.resume}</p>

        <div className="mt-9 rounded-2xl border border-trait bg-surface p-6 md:p-7">
          <h2 className="text-[17px] font-semibold">En bref</h2>
          <ul className="mt-4 space-y-2.5 text-[16px] leading-relaxed">
            {a.enBref.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-[10px] size-1.5 shrink-0 rounded-full bg-succes" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        {a.sections.map((s) => (
          <section key={s.titre} className="mt-14">
            <h2 className="text-[clamp(24px,2.8vw,30px)] font-semibold leading-snug">{s.titre}</h2>
            {s.blocs.map((b, i) => (
              <Contenu key={i} b={b} />
            ))}
          </section>
        ))}

        <Link href={`/assistants/${a.assistant.slug}`} className="group mt-12 flex items-center gap-4 rounded-2xl border border-trait bg-surface p-5 transition-colors hover:border-accent">
          <Image src={`/assistants/${a.assistant.slug}.webp`} alt={`Avatar de ${a.assistant.prenom}`} width={56} height={56} className="rounded-full" />
          <span className="flex-1">
            <span className="block text-[16px] font-semibold">
              {a.assistant.prenom}, {a.assistant.poste}
            </span>
            <span className="mt-0.5 block text-[14.5px] text-doux">Sa fiche de poste : ce qui est préparé, ce que vous validez, ce qui n&apos;est jamais envoyé sans vous.</span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-doux transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <section className="mt-14">
          <h2 className="text-[clamp(24px,2.8vw,30px)] font-semibold leading-snug">Questions fréquentes</h2>
          <dl className="mt-6 divide-y divide-trait border-y border-trait">
            {a.questions.map((x) => (
              <div key={x.q} className="py-5">
                <dt className="text-[17px] font-semibold">{x.q}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-doux">{x.r}</dd>
              </div>
            ))}
          </dl>
        </section>

        {a.sources && a.sources.length > 0 && (
          <section className="mt-12">
            <h2 className="text-[17px] font-semibold">Sources</h2>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-doux">
              {a.sources.map((x) => (
                <li key={x.url}>
                  <a href={x.url} target="_blank" rel="noopener noreferrer" className="underline decoration-trait underline-offset-4 hover:text-encre">
                    {x.nom}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      <AppelFinal liens />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  )
}
