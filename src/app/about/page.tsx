import type { Metadata } from "next"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"

export const metadata: Metadata = {
  title: "À propos de Firms'up : méthode et principes",
  alternates: { canonical: "/about" },
  description:
    "Firms'up équipe les PME d'assistants spécialisés dans le processus commercial. Notre méthode, nos principes, et où nous en sommes.",
}

const PRINCIPES = [
  ["L'IA propose, vous décidez", "Les assistants lisent, trient et préparent. Tout ce qui est irréversible reste entre les mains de votre équipe."],
  ["Des chiffres vérifiables", "Aucune statistique sans source sur ce site. La preuve vient de vos propres chiffres, mesurés avec un groupe témoin."],
  ["Vos outils, pas les nôtres", "Votre logiciel de gestion et votre messagerie restent en place. Nous nous y adaptons, sans migration ni double saisie."],
  ["La marge, pas le chiffre d'affaires", "Un devis signé doit encore être produit. Nous comptons donc nos résultats en marge récupérée."],
]

const METHODE = [
  ["Questionner", "Cette tâche est-elle vraiment nécessaire ?"],
  ["Supprimer", "Ce qui ne sert à rien n'a pas à être automatisé."],
  ["Simplifier", "Moins d'étapes avant de confier quoi que ce soit à un assistant."],
  ["Accélérer", "Réduire le délai entre la demande et la réponse."],
  ["Automatiser", "En dernier, et seulement ce qui a résisté aux quatre premières étapes."],
]

export default function PageAPropos() {
  return (
    <main>
      <EnTetePage
        surtitre="À propos"
        titre="Nous aidons les PME à ne plus rien laisser sans suite."
        intro="Dans une PME, tout le monde est occupé à chiffrer, à produire et à livrer. Le suivi commercial passe après. Firms'up confie ce suivi à une équipe d'assistants spécialisés, sous le contrôle de vos salariés."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_2fr]">
          <TitreSection surtitre="Où nous en sommes" titre="Une entreprise qui prouve par les chiffres." />
          <div className="max-w-[680px] space-y-5 text-[17px] leading-relaxed text-doux">
            <p>
              Firms&apos;up accueille ses cinq entreprises fondatrices. Nous ne publierons jamais de faux logos ni de témoignages
              arrangés : nos résultats seront mesurés, puis publiés avec l&apos;accord de nos clients.
            </p>
            <p>
              Nous travaillons avec les PME qui vendent sur devis, quel que soit leur métier : industrie, bâtiment, négoce,
              services aux entreprises. Notre siège est à Paris et nous intervenons partout en France, en particulier dans les Hauts-de-France.
            </p>
            <p>
              Nous cherchons nos 5 premiers clients. En échange d&apos;un témoignage et d&apos;un cas chiffré, ils reçoivent une analyse
              de rentabilité de leurs devis, des revues de résultats dans leurs locaux et la relance par téléphone de leurs 10
              plus gros devis.
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Nos principes" titre="Ce qui ne changera pas." />
        <div className="apparait-serie mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {PRINCIPES.map(([t, d]) => (
            <div key={t} className="apparait border-t border-encre/80 pt-6">
              <h3 className="text-[20px] font-semibold">{t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-doux">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-trait">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_2fr]">
          <TitreSection surtitre="Notre méthode" titre="Automatiser en dernier." intro="Au diagnostic, chaque tâche passe par cinq questions, dans cet ordre." />
          <ol className="divide-y divide-trait border-y border-trait">
            {METHODE.map(([t, d], i) => (
              <li key={t} className="flex gap-5 py-5">
                <span className="chiffres w-6 shrink-0 font-titre text-[18px] font-semibold text-accent">{i + 1}</span>
                <p className="text-[16px] leading-relaxed">
                  <span className="font-semibold">{t}.</span> <span className="text-doux">{d}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <AppelFinal />
    </main>
  )
}
