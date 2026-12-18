import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Clock, FileText, Lock, PauseCircle, ShieldCheck, UserCheck, Users, Wallet } from "lucide-react"
import { PACKS } from "@/content/packs"
import { AppelFinal } from "@/components/site/AppelFinal"
import { VisiteGuidee } from "@/components/site/VisiteGuidee"
import { HeroResultat } from "@/components/site/HeroResultat"
import { CarrouselAssistants } from "@/components/site/CarrouselAssistants"
import { LigneTracee } from "@/components/site/LigneTracee"
import { HeuresParPoste } from "@/components/site/HeuresParPoste"
import { Calculateur } from "@/components/site/Calculateur"
import { FaconDeTravailler } from "@/components/site/FaconDeTravailler"
import { Integrations } from "@/components/site/Integrations"
import { GrilleLumiere } from "@/components/site/GrilleLumiere"
import { Compteur } from "@/components/site/Compteur"
import { DemoGuidee } from "@/components/site/DemoGuidee"
import { Surligne } from "@/components/site/Surligne"
import { Loupe } from "@/components/site/Loupe"
import { FondLueurs } from "@/components/site/FondLueurs"
import { BarreCalcul } from "@/components/site/BarreCalcul"
import { Section, TitreSection } from "@/components/site/Section"
import { ASSISTANTS } from "@/content/assistants"
import { CHIFFRES_SOURCES, GARANTIES, SECURITE_POINTS } from "@/content/offre"
import apportValeur from "../../public/cockpit/apport-de-valeur.webp"
import menuAffaires from "../../public/cockpit/menu-affaires.webp"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const LOGICIEL = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Firms'up",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  inLanguage: "fr",
  publisher: { "@id": "https://www.firmsup.fr/#organisation" },
  description:
    "Onze assistants spécialisés et un cockpit pour le processus commercial des PME : relance des devis, clients dormants, saisie des documents, préparation des rendez-vous, encaissement des factures.",
  offers: PACKS.map((p) => ({
    "@type": "Offer",
    name: p.nom,
    price: p.annuel,
    priceCurrency: "EUR",
    url: "https://www.firmsup.fr/tarifs",
  })),
}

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

const CAS = [
  {
    promesse: "Récupérer du chiffre d'affaires",
    entreprise: "Une PME de 60 salariés qui vend sur devis",
    contexte: "50 devis par mois, 8 000 € en moyenne, marge de 30 %",
    avant: "Seuls les plus gros devis sont relancés, quand un commercial y pense. 80 anciens clients ne commandent plus.",
    avec: "Léa relance chaque devis à 3, 7 et 14 jours. Max recontacte les clients inactifs, les meilleurs d'abord.",
    chiffre: "61 200 €",
    legende: "de marge récupérée sur un an",
    calcul: "Base de calcul : 3 points de signature en plus (43 200 € de marge) et 5 % des clients inactifs réactivés à 15 000 € par an (18 000 € de marge).",
  },
  {
    promesse: "Récupérer du temps, sans embaucher",
    entreprise: "Un bureau d'études de 22 salariés",
    contexte: "120 bons de commande et cahiers des charges par mois",
    avant: "Chaque document est recopié à la main, 15 minutes pièce. Le dirigeant trie 80 e-mails chaque matin.",
    avec: "Paul extrait les champs, l'équipe relit les seuls points incertains. Alex distribue le courrier avant 8 heures.",
    chiffre: "40 heures",
    legende: "rendues à l'équipe chaque mois",
    calcul: "Base de calcul : 12 minutes gagnées par document (24 h) et 45 minutes de tri évitées par jour ouvré (16 h).",
  },
  {
    promesse: "Fluidifier les échanges dans vos services",
    entreprise: "Un installateur de 45 salariés",
    contexte: "3 commerciaux, 2 personnes à l'administration des ventes, 1 comptable",
    avant: "Un client en litige sur une facture reçoit le même jour une offre commerciale. Le commercial l'apprend en rendez-vous.",
    avec: "Victor signale le litige, Sarah suspend les propositions, Jules l'inscrit dans la note remise la veille du rendez-vous.",
    chiffre: "1 écran",
    legende: "partagé par les trois services",
    calcul: "Base de calcul : chaque information client est saisie une fois et visible par tous, au lieu de circuler par e-mails internes.",
  },
]

const ICONES_SECURITE = [UserCheck, Lock, PauseCircle, Clock]

export default function Accueil() {
  return (
    <main className="avec-lueurs">
      <FondLueurs />
      {/* Haut de page : le résultat et le logiciel, puis l'équipe. Une ligne se trace du titre jusque sous le carrousel. */}
      <LigneTracee>
        <section>
          <HeroResultat />
        </section>
        <section aria-labelledby="titre-equipe-carrousel" className="pb-28 pt-24 md:pb-44 md:pt-36">
          <div className="mx-auto mb-10 flex max-w-[1200px] flex-wrap items-end justify-between gap-4 px-5 md:px-8">
            <h2 id="titre-equipe-carrousel" className="text-[clamp(26px,3vw,36px)] font-semibold">
              Onze assistants, un métier chacun
            </h2>
            <Link href="/assistants" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
              Voir les onze fiches
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <CarrouselAssistants />
        </section>
      </LigneTracee>

      <Integrations />

      {/* La démo guidée : le visiteur valide lui-même une relance */}
      <Section id="demo">
        <TitreSection
          centre
          surtitre="Essayez par vous-même"
          titre="Validez votre première relance, en une minute."
          intro="Trois gestes, comme dans le logiciel : vous ouvrez la proposition, vous la relisez, vous décidez. Aucun compte à créer."
        />
        <DemoGuidee />
      </Section>

      {/* Les heures rendues, poste par poste */}
      <Section>
        <TitreSection
          centre
          surtitre="La rentabilité, poste par poste"
          titre="Combien d'heures chaque poste récupère."
          intro="Scénario moyen d'une PME de 20 à 50 salariés, temps de validation déduit. Au diagnostic, nous refaisons le calcul avec vos chiffres."
        />
        <div className="mt-14">
          <HeuresParPoste />
        </div>
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <Link href="#calculateur" className="bouton-verre bouton-verre-plein">
            Faire le calcul avec mes effectifs
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <p className="text-[14px] text-doux">Trente secondes, sans laisser vos coordonnées.</p>
        </div>
      </Section>

      {/* Le calculateur */}
      <Section id="calculateur" className="border-t border-trait">
        <TitreSection
          surtitre="Votre calcul"
          titre="Ce que vaut le temps rendu dans votre entreprise."
          intro="Indiquez combien de personnes occupent chaque poste. Le calcul applique les heures du scénario moyen et le coût horaire chargé de chaque poste."
        />
        <div className="mt-12">
          <Calculateur />
        </div>
      </Section>

      <FaconDeTravailler />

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

      {/* Le constat : grille de cartes éclairées par la souris */}
      <Section className="border-t border-trait">
        <TitreSection
          surtitre="Le constat"
          titre={
            <>
              Un devis se perd rarement sur un non. Il se perd <Surligne>dans le silence.</Surligne>
            </>
          }
          intro="Vos équipes chiffrent, produisent et livrent. Le suivi passe après, et c'est là que la marge s'échappe, sans bruit."
        />
        <GrilleLumiere className="mt-12 grid gap-4 md:grid-cols-6">
          {FUITES.map((f, i) => (
            <article key={f.titre} className={`carte-lumiere flex flex-col p-7 ${i === 0 ? "md:col-span-6 lg:col-span-4" : "md:col-span-3 lg:col-span-2"}`}>
              <div className={i === 0 ? "lg:max-w-[46%]" : ""}>
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <f.icone className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[22px] font-semibold">{f.titre}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-doux">{f.texte}</p>
                <p className="mt-5 flex gap-2 text-[15px] font-medium">
                  <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                  {f.avec}
                </p>
              </div>
              {i === 0 && (
                <figure className="hors-flux relative mt-7 lg:absolute lg:-right-8 lg:top-8 lg:mt-0 lg:w-[54%]">
                  <Loupe className="ombre rounded-xl border border-trait">
                    <Image
                      src={menuAffaires}
                      alt="Le menu Affaires du logiciel, avec les devis à relancer"
                      placeholder="blur"
                      sizes="(min-width: 1024px) 420px, 100vw"
                      className="h-auto w-full"
                    />
                  </Loupe>
                  <figcaption className="sr-only">Données de démonstration</figcaption>
                </figure>
              )}
            </article>
          ))}
          {CHIFFRES_SOURCES.map((c) => {
            const [nombre, ...unite] = c.valeur.split(" ")
            const valeur = Number(nombre!.replace(",", "."))
            return (
              <div key={c.valeur} className="carte-lumiere p-7 md:col-span-3 lg:col-span-2">
                <p className="font-titre text-[44px] font-semibold leading-none text-accent">
                  <Compteur valeur={valeur} decimales={nombre!.includes(",") ? 1 : 0} suffixe={` ${unite.join(" ")}`} />
                </p>
                <p className="mt-4 text-[16px] leading-relaxed">{c.texte}</p>
                <p className="mt-3 text-[13px] text-doux">Source : {c.source}</p>
              </div>
            )
          })}
        </GrilleLumiere>
        <p className="mt-8 text-[15px]">
          <Link href="#calculateur" className="inline-flex items-center gap-1.5 font-semibold text-accent-encre hover:underline">
            Chiffrer ce que cela représente chez vous <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="#demo" className="ml-6 inline-flex items-center gap-1.5 font-semibold text-accent-encre hover:underline">
            Essayer la démo <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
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
          intro="Ces entreprises sont fictives. La base de calcul est détaillée pour chaque cas. Au diagnostic, nous refaisons le calcul avec vos propres chiffres."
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

      {/* Les packs */}
      <Section className="border-t border-trait">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <TitreSection
            surtitre="Tarifs"
            titre="Un prix par utilisateur, affiché."
            intro="Trois packs selon ce que vous voulez confier. Payé à l'année, vous économisez l'équivalent de deux mois."
          />
          <Link href="/tarifs" className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
            Voir les tarifs détaillés <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="apparait-serie mt-12 grid gap-6 md:grid-cols-3">
          {PACKS.map((p) => (
            <li
              key={p.slug}
              className={`carte-vive flex flex-col rounded-xl border p-7 ${p.recommande ? "border-violet bg-surface" : "border-trait bg-surface"}`}
            >
              {p.recommande && <p className="text-[13px] font-semibold text-accent-encre">Recommandé</p>}
              <h3 className={`${p.recommande ? "mt-1" : ""} text-[21px] font-semibold`}>{p.nom}</h3>
              <p className="mt-1 text-[15px] text-doux">{p.pourQui}</p>
              <p className="chiffres mt-6 font-titre text-[34px] font-semibold leading-none">
                {p.annuel} €<span className="ml-1.5 font-sans text-[14px] font-normal text-doux">HT / utilisateur / mois</span>
              </p>
              <p className="mt-2 text-[13.5px] text-doux">À l&apos;année. {p.mensuel} € sans engagement.</p>
            </li>
          ))}
        </ul>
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
            <Link href="/securite" className="mt-8 inline-block text-[14px] font-semibold text-accent-encre hover:underline">
              Sécurité et données en détail
            </Link>
          </div>
        </div>
      </Section>

      {/* La vérité */}
      <Section className="border-t border-trait">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <TitreSection
            surtitre="Nos 5 premiers clients"
            titre="Les 5 premières entreprises, accompagnées de près."
            intro="Nous ouvrons Firms'up à cinq entreprises fondatrices. Chaque résultat est mesuré face à un groupe témoin, et nos garanties portent sur le résultat, pas sur les moyens. Les 5 premières entreprises reçoivent le bonus fondateur, en échange d'un témoignage et d'un cas chiffré."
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
      <BarreCalcul />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LOGICIEL) }} />
    </main>
  )
}
