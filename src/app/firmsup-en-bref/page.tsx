import Link from "next/link"
import type { Metadata } from "next"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section } from "@/components/site/Section"
import { ASSISTANTS } from "@/content/assistants"
import { DIAGNOSTIC, MINIMUM_UTILISATEURS, PACKS } from "@/content/packs"
import { POSTES, formatHeures } from "@/content/postes"

export const metadata: Metadata = {
  title: "Firms'up en bref : ce qu'il faut savoir en une page",
  description:
    "Firms'up en une page : ce que c'est, pour qui, les 11 assistants, les heures rendues par poste, les prix par utilisateur, la sécurité et la méthode. Fiche factuelle.",
  alternates: { canonical: "/firmsup-en-bref" },
}

const euros = (n: number) => `${n.toLocaleString("fr-FR")} €`

export default function PageEnBref() {
  const faits: [string, React.ReactNode][] = [
    ["Ce que c'est", "Firms'up est un logiciel qui réunit onze assistants spécialisés dans le processus commercial et un cockpit où l'équipe de l'entreprise valide leurs propositions."],
    ["Pour qui", "Les PME françaises qui vendent sur devis : industrie et sous-traitance, bâtiment, négoce, services aux entreprises."],
    ["Ce que font les assistants", "Ils relancent les devis, repèrent les clients qui commandent moins, saisissent les commandes et documents reçus, préparent les rendez-vous, suivent les factures et répondent aux questions des clients."],
    ["Principe", "L'IA prépare, l'équipe valide. Rien d'irréversible ne part sans la validation d'une personne de l'entreprise."],
    ["Les 11 assistants", ASSISTANTS.map((a) => `${a.prenom} (${a.poste.toLowerCase()})`).join(", ") + "."],
    ["Heures rendues par poste", POSTES.map((p) => `${p.nom} : ${formatHeures(p.parSemaine)} h par semaine`).join(" ; ") + " (scénario moyen, PME de 20 à 50 salariés)."],
    ["Tarifs", PACKS.map((p) => `${p.nom} : ${p.annuel} € HT par utilisateur et par mois à l'année (${p.mensuel} € sans engagement), mise en place ${p.aPartirDe ? "à partir de " : ""}${euros(p.miseEnPlace)}${p.aPartirDe ? ", selon les outils et les postes à brancher" : ""}`).join(" ; ") + `. Minimum ${MINIMUM_UTILISATEURS} utilisateurs. Diagnostic ${euros(DIAGNOSTIC)}, déduit de la mise en place.`],
    ["Méthode", "Diagnostic des process, simplification, réglage des assistants sur les règles de l'entreprise, puis 90 premiers jours mesurés face à un groupe témoin et une revue de valeur chaque trimestre."],
    ["Outils compatibles", "Logiciels de gestion et ERP (Sage, EBP, Cegid, Odoo, Divalto, SAP Business One…), messageries Outlook et Gmail, CRM. Les outils sont lus, jamais modifiés."],
    ["Garanties", "Résultats en 7 jours, poursuite gratuite si la marge récupérée ne couvre pas la mise en place à 90 jours, mois offert en cas de message gênant envoyé par erreur."],
    ["Implantation", "Entreprise française (SASU Firmsup, RCS Paris 131 238 982), siège à Paris, qui intervient partout en France, en particulier dans les Hauts-de-France."],
  ]
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Firms'up en bref",
    about: { "@id": "https://www.firmsup.fr/#organisation" },
  }
  return (
    <main>
      <EnTetePage
        surtitre="En bref"
        titre="Firms'up, en une page."
        intro="Les faits essentiels, pour un dirigeant pressé, un associé, un journaliste ou un assistant de recherche. Chaque point renvoie à la page détaillée."
      />
      <Section>
        <dl className="divide-y divide-trait border-y border-trait">
          {faits.map(([k, v]) => (
            <div key={k} className="grid gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10">
              <dt className="text-[16px] font-semibold">{k}</dt>
              <dd className="text-[16px] leading-relaxed text-doux">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-accent-encre">
          {([["/assistants", "Les assistants"], ["/postes", "Par poste"], ["/tarifs", "Tarifs"], ["/methode", "Méthode"], ["/securite", "Sécurité"], ["/integrations", "Intégrations"]] as const).map(([h, l]) => (
            <Link key={h} href={h} className="hover:underline">{l}</Link>
          ))}
        </p>
        <p className="mt-6 text-[13px] text-doux">Mis à jour le 16 décembre 2026.</p>
      </Section>
      <AppelFinal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  )
}
