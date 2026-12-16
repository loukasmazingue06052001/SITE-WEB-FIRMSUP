import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, UserCheck, X } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Section } from "@/components/site/Section"
import { ASSISTANTS, assistant } from "@/content/assistants"
import { FICHES } from "@/content/fiches"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return ASSISTANTS.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = assistant((await params).slug)
  if (!a) return {}
  return {
    title: `${a.prenom}, ${a.poste.toLowerCase()}`,
    description: `${a.mission} ${a.phrase}`,
    alternates: { canonical: `/assistants/${a.slug}` },
  }
}

export default async function FicheAssistant({ params }: Props) {
  const a = assistant((await params).slug)
  if (!a) notFound()
  const i = ASSISTANTS.findIndex((x) => x.slug === a.slug)
  const prec = ASSISTANTS[(i - 1 + ASSISTANTS.length) % ASSISTANTS.length]!
  const suiv = ASSISTANTS[(i + 1) % ASSISTANTS.length]!

  const f = FICHES[a.slug]!
  const reperes = [
    ["Ce que " + a.prenom + " consulte", f.lit],
    ["Ce que " + a.prenom + " vous remet", f.produit],
    ["Le poste soulagé", f.soulage],
    ["Son ton", f.ton],
    ["Avec le reste de l'équipe", f.relais],
  ]

  const colonnes = [
    { titre: "Agit seul", icone: Check, couleur: "text-succes", items: a.autonome },
    { titre: "Propose, vous validez", icone: UserCheck, couleur: "text-accent", items: a.valide },
    { titre: "Ne fait jamais", icone: X, couleur: "text-[#D63B3B]", items: a.jamais },
  ]

  return (
    <main>
      <section className="border-b border-trait">
        <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-8 md:pb-20">
          <Link href="/assistants" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-doux hover:text-encre">
            <ArrowLeft className="size-4" aria-hidden="true" /> Tous les assistants
          </Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div className="entree">
              <div className="flex items-center gap-5">
                <Image src={`/assistants/${a.slug}.webp`} alt={`Avatar de ${a.prenom}`} width={88} height={88} priority className="rounded-full" />
                <div>
                  <h1 className="text-[clamp(36px,4.6vw,52px)] font-semibold">{a.prenom}</h1>
                  <p className="text-[17px] font-medium" style={{ color: a.couleur }}>{a.poste}</p>
                </div>
              </div>
              <p className="mt-8 font-titre text-[clamp(22px,2.4vw,28px)] font-medium leading-snug">« {a.phrase} »</p>
              <p className="mt-5 max-w-[600px] text-[18px] leading-relaxed text-doux">{a.mission}</p>
            </div>
            <div className="entree entree-2 rounded-xl border border-trait bg-surface p-6">
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold">Dans le cockpit</p>
                <span className="text-[12px] text-doux">Exemple, données fictives</span>
              </div>
              <div className="mt-4 flex gap-3 rounded-lg bg-surface-2 p-4">
                <Image src={`/assistants/${a.slug}.webp`} alt="" width={32} height={32} className="size-8 rounded-full" />
                <p className="text-[15px] leading-relaxed">{a.exemple}</p>
              </div>
              {a.valide[0] && !a.valide[0].startsWith("Rien") && (
                <div className="mt-4 flex gap-2">
                  <span className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-vert text-[13px] font-semibold text-nuit">
                    <Check className="size-4" aria-hidden="true" /> Valider
                  </span>
                  <span className="inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-trait text-[13px] font-semibold">Modifier</span>
                  <span className="inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-trait text-[13px] font-semibold text-doux">Rejeter</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Section>
        <h2 className="text-[clamp(26px,3vw,34px)] font-semibold">Sa fiche de poste</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.35fr]">
          <div className="apparait">
            <h3 className="text-[19px] font-semibold">Quand {a.prenom} intervient</h3>
            <ul className="mt-5 space-y-3.5 text-[16px] leading-relaxed text-doux">
              {f.declencheurs.map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: a.couleur }} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="apparait">
            <h3 className="text-[19px] font-semibold">Son travail, étape par étape</h3>
            <ol className="mt-5 divide-y divide-trait border-y border-trait">
              {f.etapes.map((t, n) => (
                <li key={t} className="flex gap-4 py-3.5 text-[16px] leading-relaxed">
                  <span className="chiffres w-5 shrink-0 font-titre font-semibold" style={{ color: a.couleur }}>
                    {n + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <h3 className="mt-16 text-[19px] font-semibold">Ses limites, écrites noir sur blanc</h3>
        <div className="apparait mt-6 grid gap-px overflow-hidden rounded-xl border border-trait bg-trait md:grid-cols-3">
          {colonnes.map((c) => (
            <div key={c.titre} className="bg-surface p-7">
              <p className="flex items-center gap-2 text-[16px] font-semibold">
                <c.icone className={`size-5 ${c.couleur}`} aria-hidden="true" />
                {c.titre}
              </p>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-doux">
                {c.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <dl className="apparait mt-12 divide-y divide-trait border-y border-trait">
          {reperes.map(([t, d]) => (
            <div key={t} className="grid gap-1 py-4 md:grid-cols-[260px_1fr] md:gap-8">
              <dt className="text-[15px] font-semibold">{t}</dt>
              <dd className="text-[15px] leading-relaxed text-doux">{d}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-col gap-2 rounded-xl border border-trait p-6 md:flex-row md:items-center md:gap-6">
          <p className="shrink-0 text-[15px] font-semibold">Ce qui est mesuré</p>
          <p className="text-[15px] text-doux">
            {a.mesure} {a.gain === "argent" ? "Son apport se compte en marge récupérée, dans l'onglet Apport de valeur." : "Son temps gagné est valorisé au coût horaire du poste qu'il soulage, dans l'onglet Apport de valeur."}
          </p>
        </div>

        <div className="apparait mt-16 grid gap-8 rounded-xl border border-trait bg-surface p-7 md:p-9 lg:grid-cols-[0.8fr_2fr]">
          <div>
            <p className="text-[13px] font-semibold text-doux">Exemple illustratif, entreprise fictive</p>
            <h3 className="mt-2 text-[22px] font-semibold leading-snug">{f.cas.entreprise}</h3>
          </div>
          <dl className="grid gap-6 text-[15px] leading-relaxed md:grid-cols-3">
            <div>
              <dt className="font-semibold">Avant</dt>
              <dd className="mt-1.5 text-doux">{f.cas.avant}</dd>
            </div>
            <div>
              <dt className="font-semibold">Avec {a.prenom}</dt>
              <dd className="mt-1.5 text-doux">{f.cas.avec}</dd>
            </div>
            <div>
              <dt className="font-semibold text-succes">Ce que cela change</dt>
              <dd className="mt-1.5">{f.cas.resultat}</dd>
            </div>
          </dl>
        </div>
      </Section>

      <section className="border-t border-trait">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 px-5 md:px-8">
          <Link href={`/assistants/${prec.slug}`} className="group flex items-center gap-3 border-r border-trait py-8 pr-4">
            <ArrowLeft className="size-4 text-doux transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            <Image src={`/assistants/${prec.slug}.webp`} alt="" width={40} height={40} className="hidden rounded-full sm:block" />
            <span className="leading-tight">
              <span className="block text-[13px] text-doux">Précédent</span>
              <span className="block font-semibold">{prec.prenom}, {prec.poste.toLowerCase()}</span>
            </span>
          </Link>
          <Link href={`/assistants/${suiv.slug}`} className="group flex items-center justify-end gap-3 py-8 pl-4 text-right">
            <span className="leading-tight">
              <span className="block text-[13px] text-doux">Suivant</span>
              <span className="block font-semibold">{suiv.prenom}, {suiv.poste.toLowerCase()}</span>
            </span>
            <Image src={`/assistants/${suiv.slug}.webp`} alt="" width={40} height={40} className="hidden rounded-full sm:block" />
            <ArrowRight className="size-4 text-doux transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <AppelFinal />
    </main>
  )
}
