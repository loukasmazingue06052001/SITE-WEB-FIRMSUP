import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Calculateur } from "@/components/site/Calculateur"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"
import { POSTES, SEMAINES_PAR_AN, formatEuros, formatHeures } from "@/content/postes"

export const metadata: Metadata = {
  title: "Rentabilité : ce que Firms'up rapporte à une PME",
  description:
    "Temps rendu par poste, marge des devis signés en plus, trésorerie libérée : comment nous calculons ce que Firms'up rapporte, et la règle des trois fois le prix.",
  alternates: { canonical: "/rentabilite" },
}

const SOURCES = [
  {
    titre: "Le temps rendu",
    texte: "Les heures que les assistants reprennent à chaque poste, multipliées par le coût horaire chargé du poste. C'est le gain le plus rapide à constater.",
    mesure: "Mesuré par le journal des actions, poste par poste.",
  },
  {
    titre: "La marge récupérée",
    texte: "La marge des devis signés après une relance et des commandes de clients réactivés, comparée au groupe témoin. Nous comptons la marge, jamais le chiffre d'affaires.",
    mesure: "Mesurée face au groupe témoin pendant 90 jours.",
  },
  {
    titre: "La trésorerie libérée",
    texte: "Les factures payées plus tôt grâce aux rappels avant échéance et aux relances suivies. Elle est affichée à part et jamais additionnée aux deux autres.",
    mesure: "Mesurée sur le délai moyen de paiement, avant et après.",
  },
]

export default function PageRentabilite() {
  return (
    <main>
      <EnTetePage
        surtitre="Rentabilité"
        titre="Ce que Firms'up rapporte, et comment nous le comptons."
        intro="Un logiciel se juge à ce qu'il rend. Nous comptons trois gains, séparément, avec une règle simple : vous devez garder au moins trois fois ce que vous payez. Sinon, nous vous proposons un pack plus léger, ou rien."
      />

      <Section>
        <TitreSection surtitre="Votre calcul" titre="Le temps rendu dans votre entreprise." />
        <div className="mt-12">
          <Calculateur />
        </div>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Les hypothèses" titre="Poste par poste, le scénario moyen." intro="PME de 20 à 50 salariés, 45 semaines travaillées par an, temps de validation déduit." />
        <div className="mt-10 overflow-x-auto rounded-xl border border-trait">
          <table className="chiffres w-full min-w-[640px] text-left text-[15px]">
            <thead className="bg-surface-2 text-[14px] text-doux">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-semibold">Poste</th>
                <th scope="col" className="px-5 py-3.5 text-right font-semibold">Heures par semaine</th>
                <th scope="col" className="px-5 py-3.5 text-right font-semibold">Fourchette</th>
                <th scope="col" className="px-5 py-3.5 text-right font-semibold">Coût horaire chargé</th>
                <th scope="col" className="px-5 py-3.5 text-right font-semibold">Valeur par an et par personne</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-trait">
              {POSTES.map((p) => (
                <tr key={p.slug} className="bg-fond">
                  <th scope="row" className="px-5 py-3.5 font-medium">
                    <Link href={`/postes/${p.slug}`} className="hover:text-accent-encre hover:underline">{p.nom}</Link>
                  </th>
                  <td className="px-5 py-3.5 text-right">{formatHeures(p.parSemaine)} h</td>
                  <td className="px-5 py-3.5 text-right text-doux">{p.fourchette}</td>
                  <td className="px-5 py-3.5 text-right">{p.coutHoraire} €</td>
                  <td className="px-5 py-3.5 text-right font-semibold">{formatEuros(p.parSemaine * SEMAINES_PAR_AN * p.coutHoraire)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13.5px] text-doux">Estimations issues de notre modèle. Elles sont remplacées par vos chiffres au diagnostic, puis par vos mesures réelles.</p>
      </Section>

      <Section className="border-t border-trait">
        <TitreSection surtitre="Trois gains, comptés à part" titre="Pas de chiffre gonflé." />
        <div className="apparait-serie mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {SOURCES.map((s) => (
            <article key={s.titre} className="border-t border-encre/80 pt-6">
              <h3 className="text-[21px] font-semibold">{s.titre}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-doux">{s.texte}</p>
              <p className="mt-4 text-[14px] font-medium text-succes">{s.mesure}</p>
            </article>
          ))}
        </div>
        <Link href="/tarifs" className="mt-12 inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
          Comparer avec les tarifs <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Section>

      <AppelFinal
        titre="Faisons le calcul avec vos chiffres."
        texte="Le diagnostic remplace nos hypothèses par vos volumes, vos marges et vos coûts. Le premier échange dure 30 minutes. Il est gratuit et sans engagement."
      />
    </main>
  )
}
