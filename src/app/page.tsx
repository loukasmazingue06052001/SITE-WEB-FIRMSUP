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

const PROMESSES = [
  {
    icone: Clock,
    titre: "Récupérer du temps, sans embaucher",
    texte:
      "Le tri des e-mails, la ressaisie des documents, la préparation des rendez-vous et les relances ne reposent plus sur vos salariés. Ils valident en quelques minutes ce qui leur prenait des heures.",
    qui: ["alex", "paul", "jules", "ines"],
    equipe: "Alex, Paul, Jules et Inès",
  },
  {
    icone: Wallet,
    titre: "Récupérer du chiffre d'affaires",
    texte:
      "Chaque devis est relancé jusqu'à la réponse, chaque client qui cesse de commander est recontacté, chaque facture est suivie jusqu'au paiement. Le chiffre d'affaires déjà travaillé ne se perd plus.",
    qui: ["lea", "max", "nina", "victor"],
    equipe: "Léa, Max, Nina et Victor",
  },
  {
    icone: Users,
    titre: "Fluidifier les échanges dans vos services",
    texte:
      "Commerce, administration des ventes et comptabilité partagent le même écran. Chacun sait quoi valider, qui appeler et où en est chaque affaire, sans e-mail interne ni réunion de plus.",
    qui: ["hugo", "sarah", "camille"],
    equipe: "Hugo, Sarah et Camille",
  },
]

const RISQUE = [
  ["Un diagnostic qui vous reste", "Le rapport chiffré vous appartient, que vous poursuiviez ou non."],
  ["Un pilote avant le programme", "90 jours sur une partie de vos devis, comparés à un groupe témoin. Son prix est déduit de la suite."],
  ["Un résultat garanti", "Si la marge récupérée ne couvre pas le prix du pilote, nous continuons gratuitement jusqu'à ce qu'elle le couvre."],
  ["Rien à défaire", "Vos outils ne sont pas modifiés et vos données restent exportables. Vous arrêtez sans chantier de retour."],
]

const CAS = [
  {
    promesse: "Récupérer du chiffre d'affaires",
    entreprise: "Une PME de 60 salariés qui vend sur devis",
    contexte: "50 devis par mois, 8 000 € en moyenne, marge de 30 %",
    avant: "Seuls les plus gros devis sont relancés, quand un commercial y pense. 80 anciens clients ne commandent plus.",
    avec: "Léa relance chaque devis à 3, 7 et 14 jours. Max recontacte les clients inactifs, les meilleurs d'abord.",
    chiffre: "61 200 €",
    legende: "de marge récupérée sur un an",
    calcul: "Hypothèses : 3 points de signature en plus (43 200 € de marge) et 5 % des clients inactifs réactivés à 15 000 € par an (18 000 € de marge).",
  },
  {
    promesse: "Récupérer du temps, sans embaucher",
    entreprise: "Un bureau d'études de 22 salariés",
    contexte: "120 bons de commande et cahiers des charges par mois",
    avant: "Chaque document est recopié à la main, 15 minutes pièce. Le dirigeant trie 80 e-mails chaque matin.",
    avec: "Paul extrait les champs, l'équipe relit les seuls points incertains. Alex distribue le courrier avant 8 heures.",
    chiffre: "40 heures",
    legende: "rendues à l'équipe chaque mois",
    calcul: "Hypothèses : 12 minutes gagnées par document (24 h) et 45 minutes de tri évitées par jour ouvré (16 h).",
  },
  {
    promesse: "Fluidifier les échanges dans vos services",
    entreprise: "Un installateur de 45 salariés",
    contexte: "3 commerciaux, 2 personnes à l'administration des ventes, 1 comptable",
    avant: "Un client en litige sur une facture reçoit le même jour une offre commerciale. Le commercial l'apprend en rendez-vous.",
    avec: "Victor signale le litige, Sarah suspend les propositions, Jules l'inscrit dans la note remise la veille du rendez-vous.",
    chiffre: "1 écran",
    legende: "partagé par les trois services",
    calcul: "Hypothèse : chaque information client est saisie une fois et visible par tous, au lieu de circuler par e-mails internes.",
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
          <p className="entree entree-2 mx-auto mt-6 max-w-[660px] text-[19px] leading-relaxed text-doux">
            Onze assistants spécialisés vous rendent du temps, récupèrent le chiffre d&apos;affaires qui dort dans vos devis et
            fluidifient les échanges entre vos services. Ils préparent, votre équipe valide.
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
            {["Pilote de 90 jours, mesuré", "Résultat garanti par contrat", "Vos outils restent en place"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-succes" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Outils />

      {/* Les trois promesses */}
      <Section>
        <TitreSection
          centre
          surtitre="Ce que vous y gagnez"
          titre="Trois résultats, mesurés dans votre cockpit."
        />
        <div className="apparait-serie mt-14 grid gap-6 md:grid-cols-3">
          {PROMESSES.map((p) => (
            <article key={p.titre} className="carte-vive flex flex-col rounded-xl border border-trait bg-surface p-7">
              <p.icone className="size-7 text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-[22px] font-semibold leading-snug">{p.titre}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-doux">{p.texte}</p>
              <div className="mt-auto flex items-center gap-3 pt-7">
                <div className="flex -space-x-2">
                  {p.qui.map((slug) => (
                    <Image key={slug} src={`/assistants/${slug}.webp`} alt="" width={34} height={34} className="rounded-full ring-2 ring-surface" />
                  ))}
                </div>
                <p className="text-[13px] leading-snug text-doux">{p.equipe}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Un petit risque */}
        <div className="apparait mt-8 rounded-xl border border-trait bg-surface-2 p-7 md:p-9">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="surtitre">Un petit risque</p>
              <h3 className="mt-2 text-[clamp(22px,2.4vw,28px)] font-semibold">Vous vérifiez sur vos chiffres avant d&apos;engager le reste.</h3>
            </div>
            <Link href="/tarifs#garanties" className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
              Lire les garanties <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {RISQUE.map(([t, d]) => (
              <li key={t} className="border-t border-encre/70 pt-4">
                <p className="text-[16px] font-semibold">{t}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-doux">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* La visite guidée */}
      <Section className="border-t border-trait bg-surface">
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

      {/* Cas illustratifs */}
      <Section>
        <TitreSection
          surtitre="Trois cas pour se représenter le résultat"
          titre="Ce que cela change, dans une entreprise comme la vôtre."
          intro="Ces entreprises sont fictives et les chiffres sont des hypothèses, détaillées pour chaque cas. Au diagnostic, nous refaisons le calcul avec vos propres chiffres."
        />
        <div className="apparait-serie mt-14 grid gap-6 lg:grid-cols-3">
          {CAS.map((c) => (
            <article key={c.entreprise} className="carte-vive flex flex-col rounded-xl border border-trait bg-surface p-7">
              <p className="text-[13px] font-semibold text-doux">Exemple illustratif, entreprise fictive</p>
              <p className="mt-4 text-[14px] font-semibold text-accent-encre">{c.promesse}</p>
              <h3 className="mt-1 text-[21px] font-semibold leading-snug">{c.entreprise}</h3>
              <p className="mt-1 text-[14px] text-doux">{c.contexte}</p>
              <dl className="mt-6 space-y-4 border-t border-trait pt-5 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-semibold">Avant</dt>
                  <dd className="mt-1 text-doux">{c.avant}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Avec l&apos;équipe</dt>
                  <dd className="mt-1 text-doux">{c.avec}</dd>
                </div>
              </dl>
              <div className="mt-auto pt-7">
                <p className="chiffres font-titre text-[34px] font-semibold leading-none text-accent">{c.chiffre}</p>
                <p className="mt-2 text-[15px] font-medium">{c.legende}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-doux">{c.calcul}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-doux">
          Le gain réel dépend de votre volume de devis, de votre taux de signature, de votre marge et de votre organisation.
        </p>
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
