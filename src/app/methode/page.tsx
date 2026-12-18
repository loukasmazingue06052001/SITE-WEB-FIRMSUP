import type { Metadata } from "next"
import { Check } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"

export const metadata: Metadata = {
  title: "Méthode : vos process avant l'automatisation",
  description:
    "Firms'up s'adapte à chaque PME : écoute des process poste par poste, simplification, réglage des assistants sur vos règles, puis 90 jours mesurés face à un groupe témoin.",
  alternates: { canonical: "/methode" },
}

const ETAPES = [
  {
    titre: "Écouter vos process, poste par poste",
    quand: "Diagnostic, 2 heures d'entretien",
    texte:
      "Nous échangeons longuement avec le dirigeant et avec chaque poste concerné : comment une demande arrive, comment un devis part, qui relance, comment une facture est suivie. Nous notons vos exceptions, vos habitudes et vos outils.",
    livrable: ["La carte de vos process, telle qu'elle est", "Le temps passé sur chaque tâche répétitive", "La marge en jeu, calculée sur vos chiffres"],
  },
  {
    titre: "Supprimer et simplifier",
    quand: "Rapport sous 5 jours ouvrés",
    texte:
      "Avant d'automatiser, nous retirons ce qui ne sert à rien : doubles saisies, validations en trop, fichiers en parallèle. On n'automatise jamais une étape qui pourrait disparaître.",
    livrable: ["Les étapes à supprimer ou à fusionner", "L'ordre de mise en place des assistants", "Le pack adapté, ou aucun si le gain est insuffisant"],
  },
  {
    titre: "Régler les assistants sur vos règles",
    quand: "Mise en place, premiers résultats en 7 jours",
    texte:
      "Délais de relance, ton des messages, seuils de validation, clients à ne jamais relancer, interlocuteurs par affaire : chaque assistant est réglé sur votre façon de travailler et branché sur votre logiciel de gestion et votre messagerie.",
    livrable: ["Les assistants réglés et branchés", "Votre équipe formée, poste par poste", "Les premières relances prêtes à valider"],
  },
  {
    titre: "Mesurer, puis ajuster",
    quand: "90 premiers jours, puis chaque trimestre",
    texte:
      "Une partie de vos devis et de vos clients sert de groupe témoin. À 90 jours, vous comparez les deux, chiffres à l'appui. Ensuite, une revue de valeur chaque trimestre ajuste les règles à ce qui a changé chez vous.",
    livrable: ["Le rapport des 90 jours, avec groupe témoin", "L'onglet Apport de valeur, à jour en continu", "Une revue de valeur chaque trimestre"],
  },
]

const ENGAGEMENTS = [
  ["De notre côté", ["La mise en place est faite pour vous", "Vos outils ne sont pas modifiés", "Rien ne part sans validation pendant le rodage", "Assistance sous 4 heures ouvrées, 1 heure si un envoi est bloqué"]],
  ["De votre côté", ["Les exports transmis sous 5 jours ouvrés", "Les propositions traitées sous 48 heures", "Un référent par poste concerné", "Les relances maintenues pendant les 90 jours"]],
] as const

export default function PageMethode() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Mettre en place les assistants Firms'up dans une PME",
      step: ETAPES.map((e, i) => ({ "@type": "HowToStep", position: i + 1, name: e.titre, text: e.texte })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Mise en place des assistants Firms'up",
      serviceType: "Mise en place d'assistants pour le processus commercial des PME",
      description: "Diagnostic, mise en place faite pour vous sur vos outils actuels, puis 90 jours mesurés sur vos chiffres.",
      provider: { "@id": "https://www.firmsup.fr/#organisation" },
      areaServed: { "@type": "Country", name: "France" },
      audience: { "@type": "BusinessAudience", name: "PME qui vendent sur devis" },
      url: "https://www.firmsup.fr/methode",
    },
  ]
  return (
    <main>
      <EnTetePage
        surtitre="Notre méthode"
        titre="Votre façon de travailler, pas la nôtre."
        intro="Chaque PME a ses habitudes, ses outils et ses exceptions. Nous commençons par les comprendre, longuement, avant de régler la moindre automatisation. C'est ce qui fait la différence avec un outil que l'on configure seul."
      />
      <Section>
        <ol className="space-y-6">
          {ETAPES.map((e, i) => (
            <li key={e.titre} className="apparait grid gap-8 rounded-2xl border border-trait bg-surface p-7 md:p-9 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="chiffres font-titre text-[15px] font-semibold text-accent">Étape 0{i + 1}</p>
                <h2 className="mt-2 text-[clamp(24px,2.6vw,30px)] font-semibold">{e.titre}</h2>
                <p className="mt-1 text-[14px] font-medium text-succes">{e.quand}</p>
                <p className="mt-4 text-[16.5px] leading-relaxed text-doux">{e.texte}</p>
              </div>
              <div className="rounded-xl bg-surface-2 p-6">
                <p className="text-[14px] font-semibold">Ce que vous obtenez</p>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {e.livrable.map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Ce que chacun s'engage à faire" titre="Un travail à deux, écrit dans le contrat." />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {ENGAGEMENTS.map(([titre, items]) => (
            <div key={titre} className="border-t border-encre/80 pt-6">
              <h3 className="text-[20px] font-semibold">{titre}</h3>
              <ul className="mt-5 space-y-3 text-[16px]">
                {items.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <AppelFinal
        titre="Commençons par vos process."
        texte="Le diagnostic cartographie votre façon de travailler et chiffre ce qui peut être rendu à chaque poste. Le premier échange dure 30 minutes. Il est gratuit et sans engagement."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  )
}
