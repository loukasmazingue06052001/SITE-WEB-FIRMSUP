import type { Metadata } from "next"
import { Check, UserCheck, X } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { CarrouselAssistants } from "@/components/site/CarrouselAssistants"
import { CarteProfil } from "@/components/site/CarteProfil"
import { FilEtapes, NoeudFil } from "@/components/site/FilEtapes"
import { LigneAnimee, ListeAnimee } from "@/components/site/ListeAnimee"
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

      {/* Les onze, en carrousel, comme sur l'accueil */}
      <section className="overflow-hidden border-b border-trait pb-16 pt-14 md:pb-20 md:pt-16" aria-label="Les onze assistants">
        <CarrouselAssistants />
      </section>

      {/* Les quatre étapes du parcours client, reliées par un fil qui se trace au défilement */}
      <Section>
        <TitreSection surtitre="Le parcours de vos clients" titre="Quatre étapes, un assistant à chaque poste." />
        <FilEtapes className="mt-14">
          {ETAPES.map((e, i) => (
            <div key={e.titre} className={`relative ${i < ETAPES.length - 1 ? "pb-16 md:pb-20" : ""}`}>
              <NoeudFil>{i + 1}</NoeudFil>
              <p className="text-[14px] font-semibold text-doux">Étape {i + 1} sur 4</p>
              <h2 className="mt-1 text-[clamp(24px,2.8vw,32px)] font-semibold">{e.titre}</h2>
              <p className="mt-2 max-w-[560px] text-[16.5px] leading-relaxed text-doux">{e.texte}</p>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {e.slugs.map((s) => (
                  <li key={s}>
                    <CarteProfil a={assistant(s)!} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </FilEtapes>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr]">
          <TitreSection surtitre="Les règles communes" titre="Une équipe encadrée." />
          <ListeAnimee className="space-y-3" pas={0.22}>
            {REGLES.map((r, i) => (
              <LigneAnimee key={r} className="flex gap-5 rounded-[20px] border border-trait bg-fond px-5 py-4 text-[16px] leading-relaxed md:px-6">
                <span className="chiffres w-6 shrink-0 font-titre text-[18px] font-semibold text-accent">{i + 1}</span>
                {r}
              </LigneAnimee>
            ))}
          </ListeAnimee>
        </div>
      </Section>

      <AppelFinal liens titre="Quels assistants vous rapporteraient le plus ?" texte="Le diagnostic le mesure sur vos chiffres et fixe l'ordre de mise en place. Le premier échange dure 30 minutes. Il est gratuit et sans engagement." />
    </main>
  )
}
