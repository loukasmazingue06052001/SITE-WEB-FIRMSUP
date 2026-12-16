import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Section, TitreSection } from "./Section"

const ETAPES = [
  {
    titre: "Nous écoutons vos process",
    texte:
      "Nous passons du temps avec chaque poste : comment un devis part, qui relance, où se perdent les informations. Nous cartographions votre façon de travailler, telle qu'elle est.",
  },
  {
    titre: "Nous supprimons et simplifions",
    texte:
      "Avant d'automatiser quoi que ce soit, nous retirons les étapes inutiles et les doubles saisies. On n'automatise jamais un mauvais process.",
  },
  {
    titre: "Nous réglons les assistants sur vos règles",
    texte:
      "Vos délais de relance, votre ton, vos seuils de validation, vos outils. Les assistants s'adaptent à votre entreprise, pas l'inverse.",
  },
  {
    titre: "Nous mesurons, puis nous ajustons",
    texte:
      "Les 90 premiers jours sont mesurés face à un groupe témoin. Ensuite, une revue de valeur chaque trimestre ajuste les règles à ce qui a changé chez vous.",
  },
]

// Bloc « Votre façon de travailler » : Firms'up s'adapte aux process de chaque entreprise.
export function FaconDeTravailler() {
  return (
    <Section className="border-t border-trait bg-surface">
      <TitreSection
        surtitre="Sur mesure"
        titre="Votre façon de travailler, pas la nôtre."
        intro="Chaque PME a ses habitudes, ses outils et ses exceptions. Nous prenons le temps d'échanger longuement sur vos process avant de régler la moindre automatisation."
      />
      <ol className="apparait-serie mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {ETAPES.map((e, i) => (
          <li key={e.titre} className="border-t border-encre/80 pt-6">
            <p className="chiffres font-titre text-[15px] font-semibold text-accent">0{i + 1}</p>
            <h3 className="mt-2 text-[20px] font-semibold leading-snug">{e.titre}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-doux">{e.texte}</p>
          </li>
        ))}
      </ol>
      <Link href="/methode" className="mt-10 inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
        Notre méthode en détail <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </Section>
  )
}
