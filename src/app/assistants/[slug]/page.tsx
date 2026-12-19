import { FilAriane } from "@/components/site/FilAriane"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowRight, Check, Gauge, MessageCircle, UserCheck, Users, X, Zap } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { CockpitEssai } from "@/components/site/CockpitEssai"
import { AutresAssistants, EnteteFiche } from "@/components/site/FichePersonnage"
import { Faisceaux } from "@/components/site/Faisceaux"
import { Frise } from "@/components/site/Frise"
import { GrilleLumiere } from "@/components/site/GrilleLumiere"
import { Section } from "@/components/site/Section"
import { ASSISTANTS, assistant } from "@/content/assistants"
import { FICHES, SOURCES } from "@/content/fiches"
import { POSTES, formatHeures } from "@/content/postes"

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

  const f = FICHES[a.slug]!
  const sources = SOURCES[a.slug] ?? [f.lit]
  const reperes = [
    { titre: "Son ton", texte: f.ton, Icone: MessageCircle },
    { titre: "Avec le reste de l'équipe", texte: f.relais, Icone: Users },
    {
      titre: "Ce qui est mesuré",
      texte: `${a.mesure} ${a.gain === "argent" ? "Son apport se compte en marge récupérée, dans l'onglet Apport de valeur." : "Son temps gagné est valorisé au coût horaire du poste qu'il soulage, dans l'onglet Apport de valeur."}`,
      Icone: Gauge,
    },
  ]

  const postes = POSTES.filter((p) => p.assistants.includes(a.slug))

  const colonnes = [
    { titre: "Agit seul", icone: Check, couleur: "text-succes", items: a.autonome },
    { titre: "Propose, vous validez", icone: UserCheck, couleur: "text-accent", items: a.valide },
    { titre: "Ne fait jamais", icone: X, couleur: "text-[#D63B3B]", items: a.jamais },
  ]

  return (
    <main>
      <FilAriane etapes={[["Nos assistants", "/assistants"], [`${a.prenom}, ${a.poste.toLowerCase()}`, `/assistants/${a.slug}`]]} />
      <section className="scene-assistants relative overflow-hidden border-b border-trait pb-14 pt-8 md:pb-16 md:pt-10" style={{ "--teinte": a.couleur } as React.CSSProperties}>
        <span aria-hidden="true" className="scene-halo" />
        <div className="relative">
          <EnteteFiche a={a} />
        </div>
      </section>

      <Section>
        <h2 className="text-[clamp(26px,3vw,34px)] font-semibold">Sa fiche de poste</h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h3 className="text-[19px] font-semibold">Essayez : validez une proposition de {a.prenom}</h3>
            <p className="mt-3 max-w-[480px] text-[15.5px] leading-relaxed text-doux">
              Voici ce que {a.prenom} dépose dans le logiciel. Rien ne part chez un client sans votre accord.
            </p>
          </div>
          <CockpitEssai slug={a.slug} prenom={a.prenom} exemple={a.exemple} aValider={!!a.valide[0] && !a.valide[0].startsWith("Rien")} />
        </div>

        <h3 className="mt-16 text-[19px] font-semibold">Quand {a.prenom} intervient</h3>
        <GrilleLumiere className="mt-5 flex flex-col gap-4 md:flex-row">
          {f.declencheurs.map((t) => (
            <div key={t} className="carte-lumiere flex flex-1 items-start gap-3.5 p-5">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl" style={{ background: `color-mix(in srgb, ${a.couleur} 16%, transparent)`, color: a.couleur }}>
                <Zap className="size-4" aria-hidden="true" />
              </span>
              <p className="text-[15.5px] leading-relaxed">{t}</p>
            </div>
          ))}
        </GrilleLumiere>

        <h3 className="mt-16 text-[19px] font-semibold">Ce qui entre, ce qui sort</h3>
        <div className="mt-6 rounded-[26px] border border-trait bg-surface-2/50 p-6 md:p-10">
          <Faisceaux
            sources={sources}
            sorties={[
              { titre: `Ce que ${a.prenom} vous remet`, texte: f.produit },
              { titre: "Le poste soulagé", texte: f.soulage },
            ]}
            slug={a.slug}
            prenom={a.prenom}
            couleur={a.couleur}
          />
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h3 className="text-[19px] font-semibold">Son travail, étape par étape</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-doux">
              Dans cet ordre, à chaque fois. Tout ce qui part chez un client passe par l&apos;onglet Valider.
            </p>
          </div>
          <Frise etapes={f.etapes} />
        </div>

        <h3 className="mt-16 text-[19px] font-semibold">Ses limites, écrites noir sur blanc</h3>
        <GrilleLumiere className="mt-6 grid gap-4 md:grid-cols-3">
          {colonnes.map((c) => (
            <div key={c.titre} className="carte-lumiere p-6 md:p-7">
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
        </GrilleLumiere>

        <GrilleLumiere className="mt-4 grid gap-4 md:grid-cols-3">
          {reperes.map((r) => (
            <div key={r.titre} className="carte-lumiere p-6">
              <p className="flex items-center gap-2 text-[15px] font-semibold">
                <r.Icone className="size-4 text-accent" aria-hidden="true" />
                {r.titre}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-doux">{r.texte}</p>
            </div>
          ))}
        </GrilleLumiere>

        {postes.length > 0 && (
          <div className="mt-16">
            <h3 className="text-[19px] font-semibold">{postes.length > 1 ? `Les postes que ${a.prenom} soulage` : `Le poste que ${a.prenom} soulage`}</h3>
            <div className="mt-5 flex flex-col gap-4 md:flex-row">
              {postes.map((p) => (
                <Link key={p.slug} href={`/postes/${p.slug}`} className="group flex flex-1 items-center justify-between gap-4 rounded-2xl border border-trait bg-surface p-5 transition-colors hover:border-accent">
                  <span>
                    <span className="block text-[16px] font-semibold">{p.nom}</span>
                    <span className="mt-1 block text-[14.5px] text-doux">Environ {formatHeures(p.parSemaine)} rendues par semaine avec toute l&apos;équipe</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-doux transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="apparait mt-16 grid gap-8 rounded-[22px] border border-trait bg-surface p-7 md:p-9 lg:grid-cols-[0.8fr_2fr]">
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

      <section className="border-t border-trait py-12 md:py-14">
        <AutresAssistants actuel={a.slug} />
      </section>

      <AppelFinal liens />
    </main>
  )
}
