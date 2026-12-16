import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, Check, UserCheck, X } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"
import { assistant } from "@/content/assistants"

export const metadata: Metadata = {
  title: "Nos 11 assistants IA pour le processus commercial",
  alternates: { canonical: "/assistants" },
  description:
    "Onze assistants spécialisés, de la demande entrante à l'encaissement : relance des devis, clients dormants, documents, encaissement. Ils préparent, votre équipe valide.",
}

const ETAPES = [
  { titre: "Avant le devis", texte: "Aucune demande perdue, aucun rendez-vous préparé à la hâte.", slugs: ["hugo", "paul", "nina", "jules"] },
  { titre: "Du devis à la commande", texte: "Chaque devis suivi jusqu'à une réponse, chaque client régulier surveillé.", slugs: ["lea", "max"] },
  { titre: "Après la commande", texte: "Des clients bien reçus, écoutés, et des factures payées à l'heure.", slugs: ["sarah", "ines", "victor"] },
  { titre: "Au service de toute l'équipe", texte: "Le tri du courrier, les priorités du jour et le ton de vos messages.", slugs: ["alex", "camille"] },
]

const REGLES = [
  "Ce sont des assistants de votre équipe, pas des remplaçants. Ils préparent, vos salariés décident.",
  "Pendant le rodage, rien ne part sans validation. Ensuite, seuls les envois que vous avez choisis partent seuls.",
  "Une proposition non validée sous 48 heures ouvrées expire. Elle n'est jamais envoyée.",
  "Un seul message à la fois par contact, en heures de bureau, au plus tous les 3 jours ouvrés.",
  "Chaque action est notée dans un journal et comptée dans l'onglet Apport de valeur.",
]

export default function PageAssistants() {
  return (
    <main>
      <EnTetePage
        surtitre="Nos assistants"
        titre="L'équipe spécialiste du processus commercial."
        intro="Onze assistants, onze postes précis, de la demande entrante à l'encaissement. Chacun a sa fiche de poste : ce qu'il fait seul, ce qu'il vous soumet, et ce qu'il ne fait jamais."
      >
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
          <span className="flex items-center gap-2"><Check className="size-4 text-succes" aria-hidden="true" /> Agit seul sur les tâches sans risque</span>
          <span className="flex items-center gap-2"><UserCheck className="size-4 text-accent" aria-hidden="true" /> Vous soumet tout ce qui part chez un client</span>
          <span className="flex items-center gap-2"><X className="size-4 text-[#D63B3B]" aria-hidden="true" /> Ne franchit jamais ses limites</span>
        </div>
      </EnTetePage>

      {ETAPES.map((e, i) => (
        <Section key={e.titre} className={i % 2 === 1 ? "border-t border-trait bg-surface" : "border-t border-trait"}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr]">
            <div>
              <p className="text-[14px] font-semibold text-doux">Étape {i + 1} sur 4</p>
              <h2 className="mt-2 text-[28px] font-semibold">{e.titre}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-doux">{e.texte}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {e.slugs.map((s) => {
                const a = assistant(s)!
                return (
                  <Link
                    key={a.slug}
                    href={`/assistants/${a.slug}`}
                    className="apparait group flex flex-col rounded-xl border border-trait bg-fond p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-encre/30"
                  >
                    <div className="flex items-center gap-4">
                      <Image src={`/assistants/${a.slug}.webp`} alt={`Avatar de ${a.prenom}`} width={56} height={56} className="tete-vive rounded-full" />
                      <div>
                        <h3 className="text-[20px] font-semibold">{a.prenom}</h3>
                        <p className="text-[14px] font-medium" style={{ color: a.couleur }}>{a.poste}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-[16px] leading-relaxed">{a.mission}</p>
                    <ul className="mt-4 space-y-1.5 text-[14px] text-doux">
                      {a.autonome.slice(0, 3).map((t) => (
                        <li key={t} className="flex gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-succes" aria-hidden="true" />
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-accent-encre">
                      Fiche de poste <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </Section>
      ))}

      <Section className="border-t border-trait">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr]">
          <TitreSection surtitre="Les règles communes" titre="Une équipe encadrée." />
          <ol className="divide-y divide-trait border-y border-trait">
            {REGLES.map((r, i) => (
              <li key={r} className="flex gap-5 py-5 text-[16px] leading-relaxed">
                <span className="chiffres w-6 shrink-0 font-titre text-[18px] font-semibold text-accent">{i + 1}</span>
                {r}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <AppelFinal titre="Quels assistants vous rapporteraient le plus ?" texte="Le diagnostic le mesure sur vos chiffres et fixe l'ordre de mise en place. Le premier échange dure 30 minutes. Il est gratuit et sans engagement." />
    </main>
  )
}
