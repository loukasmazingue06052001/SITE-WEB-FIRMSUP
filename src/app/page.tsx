import Image from "next/image"
import Link from "next/link"
import { Check, Clock, FileText, Lock, PauseCircle, ShieldCheck, UserCheck, Users, Wallet } from "lucide-react"
import { Bouton } from "@/components/site/Bouton"
import { CarteValider } from "@/components/site/CarteValider"
import { Section, TitreSection } from "@/components/site/Section"
import { ASSISTANTS, assistant } from "@/content/assistants"
import bureau3d from "../../public/cockpit/bureau-3d.webp"
import apportValeur from "../../public/cockpit/apport-de-valeur.webp"

const OUTILS = ["Sage", "Cegid", "Divalto", "Silog", "Clipper", "Odoo", "Microsoft Dynamics", "Outlook", "Gmail"]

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
    texte:
      "Un client régulier qui s'arrête ne prévient pas. Vous le remarquez au bilan, quand il commande déjà ailleurs.",
    avec: "Max vous alerte dès qu'un client régulier ralentit, et prépare la reprise de contact.",
  },
  {
    icone: Wallet,
    titre: "Des factures payées en retard",
    texte:
      "Relancer un bon client gêne, alors la relance attend. Pendant ce temps, vous financez sa trésorerie avec la vôtre.",
    avec: "Victor relance chaque facture au bon moment, sur le bon ton.",
  },
]

const CHIFFRES = [
  {
    valeur: "13 Md€",
    texte: "de trésorerie en plus pour les PME et TPE françaises si les retards de paiement disparaissaient.",
    source: "Banque de France, Observatoire des délais de paiement, rapport 2025",
  },
  {
    valeur: "13,9 j",
    texte: "de retard de paiement moyen en Hauts-de-France, 3e région la plus en retard du pays.",
    source: "Altares, comportements de paiement, 1er semestre 2025",
  },
]

const ETAPES = [
  {
    n: "01",
    titre: "Le diagnostic",
    duree: "2 heures d'entretien · rapport sous 5 jours ouvrés",
    texte:
      "Nous mesurons ce que vos devis sans suite, vos clients dormants et vos retards de paiement vous coûtent, sur vos propres chiffres. Le rapport vous appartient, que vous poursuiviez ou non.",
  },
  {
    n: "02",
    titre: "Le pilote de 90 jours",
    duree: "Premiers résultats en 7 jours",
    texte:
      "Léa et Max démarrent sur une partie de vos devis et de vos clients. L'autre partie sert de groupe témoin : à la fin, vous comparez les deux, chiffres à l'appui.",
  },
  {
    n: "03",
    titre: "Le programme complet",
    duree: "Les 11 assistants · le cockpit · le mobile",
    texte:
      "Si le pilote est concluant, toute l'équipe se met au travail, branchée sur votre ERP et votre messagerie. Le prix du pilote est déduit de la mise en place.",
  },
]

const GARANTIES = [
  {
    titre: "Nous continuons jusqu'à ce que cela paie",
    texte:
      "Si, après 90 jours, la marge des affaires signées après une relance ou d'un client réactivé n'atteint pas le prix du pilote, nous poursuivons gratuitement jusqu'à ce qu'elle l'atteigne.",
  },
  {
    titre: "Des résultats en 7 jours",
    texte:
      "La liste chiffrée de vos devis à relancer et les premières relances 7 jours après réception de vos exports. Sinon, le premier mois est offert.",
  },
  {
    titre: "Aucun message gênant",
    texte:
      "Un message envoyé par notre faute à un client qui a déjà commandé, ou avec une erreur de prix : le mois est offert et la règle corrigée sous 24 heures.",
  },
]

const SECURITE = [
  { icone: UserCheck, texte: "Rien d'irréversible ne part sans la validation d'un membre de votre équipe." },
  { icone: Lock, texte: "Une instance isolée par client. Vos plans, vos prix et vos contacts restent les vôtres." },
  { icone: PauseCircle, texte: "Une réponse du client arrête aussitôt la séquence. « Stop » vaut désinscription." },
  { icone: Clock, texte: "Envois en heures de bureau, au plus un message tous les 3 jours ouvrés par contact." },
]

export default function Accueil() {
  const vedettes = ["lea", "max", "victor"].map((s) => assistant(s)!)

  return (
    <main>
      {/* ───────── Haut de page ───────── */}
      <section className="relative overflow-hidden">
        <div className="fond-grille pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 pb-16 pt-10 md:px-8 md:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pb-24">
          <div>
            <p className="etiquette entree flex items-center gap-2">
              <span className="point-vivant inline-block size-2 rounded-full bg-vert" aria-hidden="true" />
              Sous-traitance industrielle · 20 à 200 salariés
            </p>
            <h1 className="entree entree-1 mt-5 text-[clamp(38px,5.6vw,64px)] font-bold">
              Signez plus des devis que vous chiffrez déjà.{" "}
              <span className="text-accent">Sans embaucher.</span>
            </h1>
            <p className="entree entree-2 mt-6 max-w-[540px] text-[18px] text-doux md:text-[19px]">
              Onze assistants spécialisés suivent chaque devis jusqu&apos;à la réponse, réactivent vos clients dormants
              et relancent vos factures. Ils préparent, vous validez.
            </p>
            <div className="entree entree-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Bouton href="/diagnostic" fleche>
                Réserver un diagnostic
              </Bouton>
              <Bouton href="/assistants" variante="contour">
                Découvrir les assistants
              </Bouton>
            </div>
            <ul className="entree entree-4 mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-doux">
              {["Branché sur votre ERP", "Aucun logiciel à apprendre", "Pilote mesuré avec groupe témoin"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-succes" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="entree entree-2 relative">
            <div className="ombre overflow-hidden rounded-2xl border border-trait bg-surface">
              <div className="flex items-center gap-1.5 border-b border-trait px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-trait" />
                <span className="size-2.5 rounded-full bg-trait" />
                <span className="size-2.5 rounded-full bg-trait" />
                <span className="etiquette ml-3 !text-[11px]">Bureau live · Forgeval Industrie</span>
              </div>
              <Image
                src={bureau3d}
                alt="Le bureau live du cockpit Firmsup : vue 3D de l'atelier, équipe présente et devis en attente"
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <CarteValider className="relative z-10 -mt-16 ml-auto mr-2 w-[min(400px,94%)] sm:-mt-24 lg:absolute lg:-bottom-10 lg:-left-10 lg:m-0" />
            <p className="etiquette mt-3 text-right !text-[10px] lg:mt-14">Données de démonstration</p>
          </div>
        </div>
      </section>

      {/* ───────── Vos outils ───────── */}
      <section aria-label="Compatibilité" className="border-y border-trait bg-surface">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-7 md:flex-row md:items-center md:gap-10 md:px-8">
          <p className="etiquette shrink-0">Conçu pour vos outils actuels</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 font-titre text-[17px] font-semibold text-doux">
            {OUTILS.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Le constat ───────── */}
      <Section>
        <TitreSection
          numero="01"
          etiquette="Le constat"
          titre="Un devis se perd rarement sur un non. Il se perd dans le silence."
          intro="Vos équipes chiffrent, produisent et livrent. Le suivi passe après, et c'est là que la marge s'échappe, sans bruit."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {FUITES.map((f) => (
            <article key={f.titre} className="apparait flex flex-col rounded-2xl border border-trait bg-surface p-7">
              <f.icone className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-[21px] font-semibold">{f.titre}</h3>
              <p className="mb-6 mt-3 text-[16px] text-doux">{f.texte}</p>
              <p className="mt-auto flex gap-2 border-t border-trait pt-5 text-[15px] font-medium text-encre">
                <span className="text-succes" aria-hidden="true">→</span>
                {f.avec}
              </p>
            </article>
          ))}
        </div>
        <dl className="mt-4 grid gap-4 md:grid-cols-2">
          {CHIFFRES.map((c) => (
            <div key={c.valeur} className="apparait flex flex-col gap-2 rounded-2xl bg-surface-2 p-7 sm:flex-row sm:items-center sm:gap-6">
              <dt className="shrink-0 font-titre text-[40px] font-bold text-accent">{c.valeur}</dt>
              <dd>
                <p className="text-[16px]">{c.texte}</p>
                <p className="mt-1.5 font-mono text-[11px] text-doux">Source : {c.source}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ───────── L'équipe ───────── */}
      <Section className="border-t border-trait">
        <TitreSection
          numero="02"
          etiquette="L'équipe"
          titre="L'équipe spécialiste du processus commercial."
          intro="Chaque assistant tient un poste précis, de la demande entrante à l'encaissement. Ce sont des renforts pour vos salariés, pas des remplaçants : ils préparent, votre équipe décide."
        />
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Les 11 assistants">
          {ASSISTANTS.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/assistants/${a.slug}`}
                className="flex items-center gap-2 rounded-full border border-trait bg-surface py-1.5 pl-1.5 pr-4 text-[14px] transition-colors hover:border-accent"
              >
                <Image src={`/assistants/${a.slug}.webp`} alt="" width={30} height={30} className="rounded-full" />
                <span className="font-semibold">{a.prenom}</span>
                <span className="hidden text-doux sm:inline">· {a.poste}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {vedettes.map((a) => (
            <article key={a.slug} className="apparait flex flex-col rounded-2xl border border-trait bg-surface p-7">
              <div className="flex items-center gap-4">
                <Image src={`/assistants/${a.slug}.webp`} alt={`Avatar de ${a.prenom}`} width={56} height={56} className="rounded-full" />
                <div>
                  <h3 className="text-[22px] font-semibold" style={{ color: a.couleur }}>
                    {a.prenom}
                  </h3>
                  <p className="text-[14px] text-doux">{a.poste}</p>
                </div>
              </div>
              <p className="mt-5 font-titre text-[18px] font-medium leading-snug">« {a.phrase} »</p>
              <div className="mt-5 rounded-xl bg-surface-2 p-4 text-[14px] leading-relaxed text-doux">
                <span className="etiquette mb-1.5 block !text-[10px]">Dans le cockpit</span>
                {a.exemple}
              </div>
              <ul className="mt-5 space-y-2 text-[15px]">
                {a.autonome.slice(0, 2).map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                    {t}
                  </li>
                ))}
                <li className="flex gap-2.5">
                  <UserCheck className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                  Vous validez : {(a.valide[0] ?? "").charAt(0).toLowerCase() + (a.valide[0] ?? "").slice(1)}
                </li>
              </ul>
              <Link href={`/assistants/${a.slug}`} className="mt-auto pt-6 text-[15px] font-semibold text-accent-encre hover:underline">
                La fiche de poste de {a.prenom} →
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* ───────── Le cockpit ───────── */}
      <section className="border-t border-trait bg-nuit text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="etiquette !text-white/60">03 — Le cockpit</p>
              <h2 className="mt-4 text-[clamp(30px,4vw,46px)] font-bold">
                Un seul écran pour décider. <span className="text-vert">Le reste est préparé.</span>
              </h2>
            </div>
            <ul className="grid gap-x-8 gap-y-5 text-[15px] text-white/75 sm:grid-cols-2">
              {[
                ["Ma journée", "Vos priorités du matin : quoi valider, qui appeler."],
                ["Valider", "Chaque message préparé, prêt à partir d'un clic."],
                ["Affaires", "Devis, clients et documents, du premier contact à la facture."],
                ["Apport de valeur", "Le temps et l'argent gagnés, assistant par assistant."],
              ].map(([t, d]) => (
                <li key={t}>
                  <span className="block font-titre text-[18px] font-semibold text-white">{t}</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="apparait mt-12 overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={apportValeur}
              alt="L'onglet Apport de valeur : temps gagné, marge récupérée et détail par assistant"
              placeholder="blur"
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="etiquette !text-white/50 !text-[10px]">Données de démonstration · disponible sur ordinateur et sur mobile</p>
            <Link href="/cockpit" className="text-[15px] font-semibold text-vert hover:underline">
              Découvrir le cockpit →
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Exemple chiffré ───────── */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <TitreSection
            numero="04"
            etiquette="Ce que cela représente"
            titre="Quelques points de signature en plus suffisent à changer une année."
            intro="Nous ne promettons pas de chiffres en l'air. Voici le calcul, hypothèses comprises. Au diagnostic, nous le refaisons avec les vôtres."
          />
          <div className="apparait rounded-2xl border border-trait bg-surface p-7 md:p-9">
            <p className="etiquette inline-block rounded-full bg-surface-2 px-3 py-1 !text-[11px]">Exemple illustratif</p>
            <h3 className="mt-4 text-[22px] font-semibold">Un atelier d&apos;usinage de 60 salariés</h3>
            <p className="mt-1 text-[15px] text-doux">50 devis par mois · 8 000 € en moyenne · marge de 30 %</p>
            <dl className="mt-7 divide-y divide-trait border-y border-trait">
              {[
                ["Devis relancés par Léa", "+3 points de signature", "43 200 €"],
                ["Clients dormants réactivés par Max", "5 % de 80 clients à 15 000 €/an", "18 000 €"],
              ].map(([t, h, v]) => (
                <div key={t} className="flex items-start justify-between gap-4 py-4">
                  <dt>
                    <span className="block font-medium">{t}</span>
                    <span className="text-[14px] text-doux">{h}</span>
                  </dt>
                  <dd className="font-titre text-[22px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-end justify-between gap-4">
              <p className="text-[15px] text-doux">Marge récupérée sur un an</p>
              <p className="font-titre text-[36px] font-bold text-accent">61 200 €</p>
            </div>
            <p className="mt-4 text-[13px] text-doux">
              Entreprise fictive. Le gain réel dépend de votre volume de devis, de votre taux de signature et de votre marge.
            </p>
          </div>
        </div>
      </Section>

      {/* ───────── Démarrer ───────── */}
      <Section className="border-t border-trait">
        <TitreSection
          numero="05"
          etiquette="Comment démarrer"
          titre="Vous mesurez avant d'engager quoi que ce soit."
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {ETAPES.map((e) => (
            <li key={e.n} className="apparait relative rounded-2xl border border-trait bg-surface p-7">
              <span className="font-mono text-[13px] text-accent">{e.n}</span>
              <h3 className="mt-3 text-[22px] font-semibold">{e.titre}</h3>
              <p className="mt-1 text-[14px] font-medium text-succes">{e.duree}</p>
              <p className="mt-4 text-[16px] text-doux">{e.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ───────── Garanties et sécurité ───────── */}
      <Section className="border-t border-trait">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <TitreSection numero="06" etiquette="Nos garanties" titre="Le risque est de notre côté." />
            <div className="mt-10 space-y-4">
              {GARANTIES.map((g) => (
                <div key={g.titre} className="apparait flex gap-4 rounded-2xl border border-trait bg-surface p-6">
                  <ShieldCheck className="mt-0.5 size-6 shrink-0 text-succes" aria-hidden="true" />
                  <div>
                    <h3 className="text-[19px] font-semibold">{g.titre}</h3>
                    <p className="mt-2 text-[15px] text-doux">{g.texte}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-doux">Conditions détaillées sur la page Tarifs.</p>
          </div>
          <div>
            <TitreSection numero="07" etiquette="Vos données" titre="L'IA propose. Vous décidez." />
            <ul className="mt-10 divide-y divide-trait rounded-2xl border border-trait bg-surface">
              {SECURITE.map((s) => (
                <li key={s.texte} className="flex gap-4 p-6 text-[16px]">
                  <s.icone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  {s.texte}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ───────── La vérité ───────── */}
      <Section className="border-t border-trait">
        <div className="apparait relative overflow-hidden rounded-[28px] border border-trait bg-surface p-8 md:p-14">
          <div className="fond-grille pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="etiquette">08 — Nos 5 premiers clients</p>
              <h2 className="mt-4 text-[clamp(28px,3.6vw,42px)] font-bold">
                Nous démarrons. Nous préférons vous le dire.
              </h2>
              <p className="mt-5 max-w-[560px] text-[17px] text-doux">
                Firmsup n&apos;a pas encore de clients à vous présenter. C&apos;est pourquoi chaque pilote est mesuré avec un groupe
                témoin et pourquoi nos garanties portent sur le résultat. Les 5 premières entreprises reçoivent le bonus
                fondateur, en échange d&apos;un témoignage et d&apos;un cas chiffré.
              </p>
            </div>
            <ul className="space-y-3 text-[16px]">
              {[
                "Une analyse de rentabilité de vos devis",
                "Des revues de résultats dans vos locaux",
                "Vos 10 plus gros devis relancés par téléphone",
              ].map((t) => (
                <li key={t} className="flex gap-3 rounded-xl bg-surface-2 px-4 py-3.5">
                  <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ───────── Appel final ───────── */}
      <section className="border-t border-trait">
        <div className="mx-auto max-w-[860px] px-5 py-20 text-center md:py-28">
          <h2 className="text-[clamp(30px,4.4vw,52px)] font-bold">Combien de vos devis dorment en ce moment ?</h2>
          <p className="mx-auto mt-5 max-w-[580px] text-[18px] text-doux">
            Le diagnostic vous le dit, chiffres à l&apos;appui, et ce qu&apos;ils vous coûtent chaque mois. Premier échange de
            30 minutes, gratuit et sans engagement.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Bouton href="/diagnostic" fleche>
              Réserver un diagnostic
            </Bouton>
            <Bouton href="/tarifs" variante="contour">
              Voir les tarifs
            </Bouton>
          </div>
        </div>
      </section>
    </main>
  )
}
