import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Clock, FileText, Lock, PauseCircle, ShieldCheck, UserCheck, Users, Wallet } from "lucide-react"
import { Bouton } from "@/components/site/Bouton"
import { AppelFinal } from "@/components/site/AppelFinal"
import { VisiteGuidee } from "@/components/site/VisiteGuidee"
import { Roue } from "@/components/site/Roue"
import { Outils } from "@/components/site/Outils"
import { Section, TitreSection } from "@/components/site/Section"
import { ASSISTANTS } from "@/content/assistants"
import { CHIFFRES_SOURCES, GARANTIES, PARCOURS, SECURITE_POINTS } from "@/content/offre"
import apportValeur from "../../public/cockpit/apport-de-valeur.webp"

const FUITES = [
  {
    icone: FileText,
    titre: "Des devis sans relance",
    texte:
      "Le devis part, le client ne répond pas, et personne n'a le temps de relancer. Trois semaines plus tard, le concurrent qui a rappelé a signé.",
    avec: "Léa prépare les relances à J+3, J+7 et J+14, puis vous propose d'appeler.",
  },
  {
    icone: Users,
    titre: "Des clients qui cessent de commander",
    texte: "Un client régulier qui s'arrête ne prévient pas. Vous le remarquez au bilan, quand il commande déjà ailleurs.",
    avec: "Max vous alerte dès qu'un client régulier ralentit et prépare la reprise de contact.",
  },
  {
    icone: Wallet,
    titre: "Des factures payées en retard",
    texte: "Relancer un bon client gêne, alors la relance attend. Pendant ce temps, vous financez sa trésorerie avec la vôtre.",
    avec: "Victor relance chaque facture au bon moment, sur le bon ton.",
  },
]

const ICONES_SECURITE = [UserCheck, Lock, PauseCircle, Clock]

export default function Accueil() {
  return (
    <main>
      {/* Haut de page : la roue des assistants, puis les textes centrés dessous */}
      <section className="relative overflow-hidden">
        <Roue />
        <div className="relative mx-auto max-w-[820px] px-5 pb-16 pt-[clamp(200px,21vw,330px)] text-center md:px-8 md:pb-20">
          <p className="surtitre entree inline-flex items-center gap-2.5">
            <span className="pouls inline-block size-2 rounded-full bg-succes" aria-hidden="true" />
            Pour les PME qui vendent sur devis
          </p>
          <h1 className="entree entree-1 mt-4 text-[clamp(36px,5.2vw,60px)] font-semibold">
            Signez plus des devis que vous chiffrez déjà, sans embaucher.
          </h1>
          <p className="entree entree-2 mx-auto mt-6 max-w-[640px] text-[19px] leading-relaxed text-doux">
            Onze assistants spécialisés suivent chaque devis jusqu&apos;à la réponse, réactivent vos clients dormants et
            relancent vos factures. Ils préparent, votre équipe valide.
          </p>
          <div className="entree entree-3 mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Bouton href="/diagnostic" fleche>
              Réserver un diagnostic
            </Bouton>
            <Bouton href="/assistants" variante="contour">
              Découvrir les assistants
            </Bouton>
          </div>
          <ul className="entree entree-3 mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-[15px] text-doux">
            {["Branché sur vos outils", "Aucun logiciel à apprendre", "Pilote mesuré avec groupe témoin"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-succes" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Outils />

      {/* La visite guidée */}
      <Section>
        <TitreSection
          centre
          surtitre="Le logiciel en une minute"
          titre="Voyez votre entreprise tourner, comme si vous y étiez."
          intro="La visite guidée du cockpit parcourt vos locaux, vos équipes et vos affaires en cours. Voici celle de notre entreprise de démonstration."
        />
        <VisiteGuidee className="zoom-defile mt-12" />
      </Section>

      {/* Le constat */}
      <Section className="border-t border-trait">
        <TitreSection
          surtitre="Le constat"
          titre="Un devis se perd rarement sur un non. Il se perd dans le silence."
          intro="Vos équipes chiffrent, produisent et livrent. Le suivi passe après, et c'est là que la marge s'échappe, sans bruit."
        />
        <div className="apparait-serie mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {FUITES.map((f) => (
            <article key={f.titre} className="flex flex-col border-t border-encre/80 pt-6">
              <f.icone className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-[21px] font-semibold">{f.titre}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-doux">{f.texte}</p>
              <p className="mt-5 text-[15px] font-medium">{f.avec}</p>
            </article>
          ))}
        </div>
        <dl className="apparait mt-14 grid gap-px overflow-hidden rounded-xl border border-trait bg-trait md:grid-cols-2">
          {CHIFFRES_SOURCES.map((c) => (
            <div key={c.valeur} className="bg-surface p-7">
              <dt className="chiffres font-titre text-[38px] font-semibold text-accent">{c.valeur}</dt>
              <dd className="mt-2">
                <p className="text-[16px]">{c.texte}</p>
                <p className="mt-2 text-[13px] text-doux">Source : {c.source}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* L'équipe */}
      <Section className="border-t border-trait bg-surface">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <TitreSection
            surtitre="L'équipe"
            titre="L'équipe spécialiste du processus commercial."
            intro="Chaque assistant tient un poste précis, de la demande entrante à l'encaissement. Ce sont des renforts pour vos salariés, pas des remplaçants."
          />
          <Link href="/assistants" className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
            Voir les fiches de poste <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="apparait mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-trait bg-trait sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {ASSISTANTS.map((a) => (
            <li key={a.slug} className="bg-surface">
              <Link href={`/assistants/${a.slug}`} className="group flex h-full items-center gap-3.5 p-5 transition-colors hover:bg-surface-2">
                <Image src={`/assistants/${a.slug}.webp`} alt="" width={48} height={48} className="tete-vive rounded-full" />
                <span className="leading-tight">
                  <span className="block text-[16px] font-semibold group-hover:text-accent-encre">{a.prenom}</span>
                  <span className="mt-0.5 block text-[14px] text-doux">{a.poste}</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="flex items-center bg-surface-2 p-5 text-[14px] leading-snug text-doux">
            Rien d&apos;irréversible ne part sans la validation d&apos;un membre de votre équipe.
          </li>
        </ul>
      </Section>

      {/* Le cockpit */}
      <section className="bg-nuit text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-[15px] font-semibold text-vert">Le cockpit</p>
              <h2 className="mt-3 text-[clamp(28px,3.4vw,40px)] font-semibold">Un seul écran pour décider. Le reste est préparé.</h2>
            </div>
            <ul className="grid gap-x-8 gap-y-5 text-[15px] leading-relaxed text-white/70 sm:grid-cols-2">
              {[
                ["Ma journée", "Vos priorités du matin : quoi valider, qui appeler."],
                ["Valider", "Chaque message préparé, prêt à partir d'un clic."],
                ["Affaires", "Devis, clients et documents, du premier contact à la facture."],
                ["Apport de valeur", "Le temps et l'argent gagnés, assistant par assistant."],
              ].map(([t, d]) => (
                <li key={t}>
                  <span className="block text-[17px] font-semibold text-white">{t}</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="zoom-defile mt-12 overflow-hidden rounded-xl border border-white/10">
            <Image
              src={apportValeur}
              alt="L'onglet Apport de valeur : temps gagné, marge récupérée et détail par assistant"
              placeholder="blur"
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="mt-5 flex flex-col justify-between gap-3 text-[14px] sm:flex-row sm:items-center">
            <p className="text-white/50">Données de démonstration. Disponible sur ordinateur et sur téléphone.</p>
            <Link href="/cockpit" className="inline-flex items-center gap-1.5 font-semibold text-vert hover:underline">
              Découvrir le cockpit <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Exemple chiffré */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <TitreSection
            surtitre="Ce que cela représente"
            titre="Quelques points de signature en plus suffisent à changer une année."
            intro="Voici le calcul, hypothèses comprises. Au diagnostic, nous le refaisons avec vos propres chiffres."
          />
          <div className="apparait carte-vive rounded-xl border border-trait bg-surface p-7 md:p-9">
            <p className="text-[13px] font-semibold text-doux">Exemple illustratif, entreprise fictive</p>
            <h3 className="mt-2 text-[22px] font-semibold">Une PME de 60 salariés qui vend sur devis</h3>
            <p className="mt-1 text-[15px] text-doux">50 devis par mois, 8 000 € en moyenne, marge de 30 %</p>
            <dl className="chiffres mt-7 divide-y divide-trait border-y border-trait">
              {[
                ["Devis relancés par Léa", "+3 points de signature", "43 200 €"],
                ["Clients dormants réactivés par Max", "5 % de 80 clients à 15 000 € par an", "18 000 €"],
              ].map(([t, h, v]) => (
                <div key={t} className="flex items-start justify-between gap-4 py-4">
                  <dt>
                    <span className="block font-medium">{t}</span>
                    <span className="text-[14px] text-doux">{h}</span>
                  </dt>
                  <dd className="whitespace-nowrap font-titre text-[21px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-end justify-between gap-4">
              <p className="text-[15px] text-doux">Marge récupérée sur un an</p>
              <p className="chiffres whitespace-nowrap font-titre text-[34px] font-semibold text-accent">61 200 €</p>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-doux">
              Le gain réel dépend de votre volume de devis, de votre taux de signature et de votre marge.
            </p>
          </div>
        </div>
      </Section>

      {/* Démarrer */}
      <Section className="border-t border-trait">
        <TitreSection surtitre="Comment démarrer" titre="Vous mesurez avant d'engager quoi que ce soit." />
        <ol className="apparait-serie mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {PARCOURS.map((e, i) => (
            <li key={e.titre} className="border-t border-encre/80 pt-6">
              <p className="text-[14px] font-semibold text-doux">Étape {i + 1}</p>
              <h3 className="mt-2 text-[21px] font-semibold">{e.titre}</h3>
              <p className="mt-1 text-[14px] font-medium text-succes">{e.duree}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-doux">{e.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Garanties et données */}
      <Section className="border-t border-trait bg-surface">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <TitreSection surtitre="Nos garanties" titre="Le risque est de notre côté." />
            <ul className="mt-10 space-y-7">
              {GARANTIES.map((g) => (
                <li key={g.titre} className="apparait flex gap-4">
                  <ShieldCheck className="mt-0.5 size-6 shrink-0 text-succes" aria-hidden="true" />
                  <div>
                    <h3 className="text-[18px] font-semibold">{g.titre}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-doux">{g.texte}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/tarifs#garanties" className="mt-8 inline-block text-[14px] font-semibold text-accent-encre hover:underline">
              Conditions détaillées
            </Link>
          </div>
          <div>
            <TitreSection surtitre="Vos données" titre="L'IA propose. Vous décidez." />
            <ul className="mt-10 space-y-7">
              {SECURITE_POINTS.map((t, i) => {
                const Icone = ICONES_SECURITE[i] ?? Lock
                return (
                  <li key={t} className="apparait flex gap-4 text-[16px] leading-relaxed">
                    <Icone className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                    {t}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Section>

      {/* La vérité */}
      <Section className="border-t border-trait">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <TitreSection
            surtitre="Nos 5 premiers clients"
            titre="Nous démarrons, et nous préférons vous le dire."
            intro="Firmsup n'a pas encore de clients à vous présenter. C'est pourquoi chaque pilote est mesuré avec un groupe témoin et pourquoi nos garanties portent sur le résultat. Les 5 premières entreprises reçoivent le bonus fondateur, en échange d'un témoignage et d'un cas chiffré."
          />
          <ul className="apparait divide-y divide-trait rounded-xl border border-trait bg-surface">
            {["Une analyse de rentabilité de vos devis", "Des revues de résultats dans vos locaux", "Vos 10 plus gros devis relancés par téléphone"].map(
              (t) => (
                <li key={t} className="flex gap-3 px-5 py-4 text-[16px]">
                  <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                  {t}
                </li>
              ),
            )}
          </ul>
        </div>
      </Section>

      <AppelFinal />
    </main>
  )
}
