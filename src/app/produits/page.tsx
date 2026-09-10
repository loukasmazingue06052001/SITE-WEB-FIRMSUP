"use client"

import Navbar from "@/components/Navbar"
import Image from "next/image"
import { motion } from "framer-motion"
import { LiquidButton } from "@/components/ui/liquid-button"
import Footer from "@/components/Footer"

interface System {
  num: string
  title: string
  tag: string
  tagColor: string
  image: string
  oneLiner: string
  problem: string
  solution: string
  gain: string
}

const SYSTEMS: System[] = [
  {
    num: "01",
    title: "Tri automatique des e-mails",
    tag: "E-mails",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/1-qualification-lead.png",
    oneLiner: "Chaque e-mail entrant est lu, classé, noté et hiérarchisé (urgent, prospect intéressé, relance, sans intérêt) avant que vous ouvriez votre messagerie.",
    problem: "Vous ouvrez 80 e-mails par jour pour en traiter 6 qui comptent. Une demande de devis à 12 000 € se perd entre une lettre d'information et une facture d'électricité, et vous la voyez trois jours trop tard.",
    solution: "Le système lit chaque e-mail, identifie son objet, lui attribue une note de 0 à 10, le classe et ne vous alerte que sur ce qui demande votre attention. Le reste est classé automatiquement.",
    gain: "un délai de réponse ramené de 2 jours à 2 minutes, et plus aucune demande de devis perdue.",
  },
  {
    num: "02",
    title: "La Mine d'or : réactivation des contacts inactifs",
    tag: "Prospection",
    tagColor: "#2ECC8A",
    image: "/images/illustrations/2-mine-dor.png",
    oneLiner: "Vos anciens prospects et vos contacts inactifs sont recontactés automatiquement, au bon moment, avec un message adapté.",
    problem: "Vous avez 400 contacts, dans un CRM, un tableur ou une messagerie, qui n'ont jamais abouti. Ils représentent un potentiel réel, mais personne n'a le temps de les recontacter.",
    solution: "Le système identifie chaque contact inactif, retrouve son historique (son besoin, la raison de l'échec) et le relance avec un message pertinent. Un refus d'il y a 8 mois signifie souvent « pas maintenant ».",
    gain: "du chiffre d'affaires tiré d'une base de contacts déjà constituée, sans coût d'acquisition. C'est le système au retour sur investissement le plus rapide.",
  },
  {
    num: "03",
    title: "Relance des prospects",
    tag: "Relance",
    tagColor: "#4A22B0",
    image: "/images/illustrations/3-relance-intelligente.png",
    oneLiner: "3 à 5 relances par e-mail, LinkedIn ou SMS partent automatiquement, à intervalles adaptés, et s'arrêtent dès que le prospect répond.",
    problem: "Un prospect est souvent relancé une fois, parfois deux, puis oublié. Relancer 30 personnes à la main n'est pas tenable dans la durée.",
    solution: "Chaque prospect suit une séquence adaptée à sa note. Le système relance par e-mail, LinkedIn ou SMS et s'arrête à la première réponse. Aucun contact n'est oublié ni sollicité à l'excès.",
    gain: "aucun prospect perdu par oubli, aucun prospect sollicité à l'excès.",
  },
  {
    num: "04",
    title: "Devis et relance commerciale",
    tag: "Vente",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/4-devis-relance.png",
    oneLiner: "Le devis est envoyé le jour même, puis relancé automatiquement à J+3, J+7 et J+14 jusqu'à la signature.",
    problem: "Le devis part au bout de 4 jours, faute de temps pour le rédiger, puis reste sans suite. Relancer trois fois paraît insistant. Résultat : le client signe avec le concurrent qui a relancé.",
    solution: "Le devis est rédigé et envoyé juste après le rendez-vous, puis relancé selon un calendrier défini. Une objection sur le prix vous est transmise ; une absence de réponse après trois relances déclenche une alerte.",
    gain: "un taux de signature plus élevé, sans relance manuelle de votre part.",
  },
  {
    num: "05",
    title: "Accueil et fidélisation des clients",
    tag: "Clients",
    tagColor: "#2ECC8A",
    image: "/images/illustrations/5-onboarding-fidelisation.png",
    oneLiner: "Dès le paiement, le nouveau client reçoit son message d'accueil, ses documents et ses accès, sans intervention de votre part. Le système vous alerte si son engagement baisse.",
    problem: "Après la signature, le client reste une semaine sans nouvelles : c'est le moment où le doute s'installe. Six mois plus tard, vous apprenez son départ le jour où il vous l'annonce.",
    solution: "Le paiement déclenche la séquence d'accueil et, au bon moment, la demande d'avis Google. Les signes de désengagement vous sont signalés à temps.",
    gain: "les départs de clients anticipés, et des avis Google demandés au bon moment.",
  },
  {
    num: "06",
    title: "Relance des impayés",
    tag: "Trésorerie",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/6-relance-impayes.png",
    oneLiner: "Chaque facture échue est relancée automatiquement, sur le ton adapté. Vous ne découvrez plus un retard de trois mois en consultant votre balance.",
    problem: "Une fois les factures envoyées, personne n'en assure le suivi. Relancer un client qui vous doit 18 000 € est délicat, donc la relance est repoussée, et devient plus difficile avec le temps. Vous financez ainsi la trésorerie de vos clients, et une partie des sommes n'est jamais recouvrée.",
    solution: "Le système suit chaque échéance et relance de façon graduée : rappel courtois à J+3, relance ferme à J+15, mise en demeure préparée à J+45. Les encours importants et les retards inhabituels vous sont signalés avant de devenir des pertes.",
    gain: "un gain de trésorerie immédiat : des sommes déjà dues, encaissées plus vite.",
  },
  {
    num: "07",
    title: "Assistance client",
    tag: "Assistance",
    tagColor: "#4A22B0",
    image: "/images/illustrations/7-support-intelligent.png",
    oneLiner: "Les questions courantes reçoivent une réponse en 30 secondes, les cas complexes sont transmis à la bonne personne, les urgences vous sont signalées immédiatement.",
    problem: "Une grande partie des demandes reçues porte sur les mêmes questions. Pendant que votre équipe y répond, les urgences attendent.",
    solution: "Le système s'appuie sur votre documentation et votre historique pour répondre avec précision. Il transmet la demande à un membre de l'équipe au moindre doute et distingue une question courante d'un client sur le point de partir.",
    gain: "une réponse en 30 secondes pour la majorité des demandes, et des urgences traitées en priorité.",
  },
  {
    num: "08",
    title: "Traitement des documents",
    tag: "Administratif",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/8-back-office-invisible.png",
    oneLiner: "Factures, devis, contrats et pièces jointes sont lus, leurs données extraites et classées dans vos outils, sans ressaisie.",
    problem: "Les tâches administratives se font le soir et le week-end. Les mêmes chiffres sont recopiés d'un PDF vers un tableur, puis vers le logiciel comptable. C'est long, et une erreur de saisie coûte cher.",
    solution: "Chaque document reçu est lu ; ses données sont extraites, vérifiées et transmises automatiquement au bon outil. Plus aucune ressaisie.",
    gain: "aucune ressaisie, donc aucune erreur de recopie. C'est le système mis en place en premier dans 8 cas sur 10.",
  },
  {
    num: "09",
    title: "Synthèse d'activité hebdomadaire",
    tag: "Pilotage",
    tagColor: "#2ECC8A",
    image: "/images/illustrations/9-reporting-interne.png",
    oneLiner: "Vos appels, e-mails et chiffres de la semaine sont résumés automatiquement. Une synthèse vous est envoyée chaque lundi à 8h.",
    problem: "Les données sont dispersées entre cinq outils : les décisions se prennent à l'intuition. Personne ne prend le temps de faire le point, et les informations échangées en réunion se perdent en 48h.",
    solution: "Le système rassemble les données, en résume l'essentiel et vous envoie un rapport clair : évolutions, points de blocage, chiffre d'affaires en jeu.",
    gain: "des décisions fondées sur des chiffres.",
  },
]

export default function ProduitsPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* Hero */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(100px, 10vw, 160px) clamp(16px, 5vw, 80px) clamp(40px, 5vw, 80px)", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }}>
            Les 9 systèmes
          </p>
          <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(32px, 4.5vw, 64px)", color: "#16113A", lineHeight: "108%", marginBottom: 20 }}>
            Des systèmes qui travaillent<br />pour vous, 24h/24
          </h1>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(15px, 1.8vw, 18px)", color: "#6B6B8A", maxWidth: 560, margin: "0 auto", lineHeight: "160%" }}>
            Chaque système traite un problème précis et se mesure en heures gagnées.
          </p>
        </section>

        {/* Les 9 systèmes */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(16px, 5vw, 80px) clamp(80px, 10vw, 140px)", display: "flex", flexDirection: "column", gap: "clamp(56px, 7vw, 96px)" }}>
          {SYSTEMS.map((s, i) => (
            <motion.article
              key={s.num}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "clamp(28px, 4vw, 56px)", alignItems: "center" }}
            >
              {/* Illustration */}
              <div style={{ order: i % 2 === 0 ? 0 : 1, position: "relative" }}>
                <div style={{
                  position: "relative",
                  borderRadius: 28,
                  overflow: "hidden",
                  aspectRatio: "1 / 1",
                  maxWidth: 420,
                  margin: "0 auto",
                  boxShadow: "0 20px 60px rgba(108,60,225,0.14), 0 4px 16px rgba(0,0,0,0.06)",
                  border: "1px solid #E2DFF5",
                }}>
                  <Image src={s.image} alt={s.title} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 90vw, 420px" />
                </div>
                {/* Numéro en filigrane */}
                <span aria-hidden="true" style={{
                  position: "absolute",
                  top: -18,
                  [i % 2 === 0 ? "left" : "right"]: -6,
                  fontFamily: "var(--font-texgyre)",
                  fontWeight: 800,
                  fontSize: "clamp(48px, 6vw, 72px)",
                  color: s.tagColor,
                  opacity: 0.16,
                  lineHeight: 1,
                  pointerEvents: "none",
                } as React.CSSProperties}>
                  {s.num}
                </span>
              </div>

              {/* Texte */}
              <div style={{ order: i % 2 === 0 ? 1 : 0, display: "flex", flexDirection: "column", gap: 14 }}>
                <span style={{ display: "inline-block", background: `${s.tagColor}18`, color: s.tagColor, fontFamily: "var(--font-poppins)", fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 6, width: "fit-content" }}>
                  {s.tag}
                </span>
                <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(24px, 2.6vw, 38px)", color: "#16113A", lineHeight: "112%", margin: 0 }}>
                  {s.title}
                </h2>
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(15px, 1.5vw, 17px)", fontWeight: 500, color: "#16113A", lineHeight: "160%", margin: 0 }}>
                  {s.oneLiner}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
                  <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#6B6B8A", lineHeight: "165%", margin: 0 }}>
                    <strong style={{ color: "#16113A" }}>Le problème.</strong> {s.problem}
                  </p>
                  <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#6B6B8A", lineHeight: "165%", margin: 0 }}>
                    <strong style={{ color: "#16113A" }}>La solution.</strong> {s.solution}
                  </p>
                </div>

                {/* Gain estimé */}
                <div style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  background: "#E0F7EF",
                  border: "1px solid rgba(46,204,138,0.35)",
                  borderRadius: 12,
                  padding: "12px 16px",
                  marginTop: 6,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }}>
                    <circle cx="12" cy="13" r="8" stroke="#1FA470" strokeWidth="2" />
                    <path d="M12 9.5V13l2.2 2.2M9.5 2.5h5" stroke="#1FA470" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "#14805A", lineHeight: "160%", margin: 0 }}>
                    <strong>Gain estimé :</strong> {s.gain}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        {/* Synthèse des gains */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(16px, 5vw, 80px) clamp(64px, 8vw, 110px)" }}>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            style={{
              background: "#fff",
              border: "1px solid #E2DFF5",
              borderRadius: 24,
              padding: "clamp(28px, 4vw, 44px)",
              boxShadow: "0 20px 60px rgba(108,60,225,0.10)",
              maxWidth: 760,
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(22px, 2.4vw, 34px)", color: "#16113A", lineHeight: "116%", margin: "0 0 14px" }}>
              Le gain total
            </h2>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(15px, 1.5vw, 17px)", color: "#6B6B8A", lineHeight: "170%", margin: 0 }}>
              Entre 6 et 10 heures par semaine selon les systèmes mis en place, et moins d&apos;affaires perdues. Les gains ne s&apos;additionnent pas : ils se recoupent, car plusieurs systèmes interviennent sur les mêmes tâches.
            </p>
          </motion.div>
        </section>

        {/* CTA */}
        <section style={{ background: "linear-gradient(135deg, #6C3CE1 0%, #9B6EF5 50%, #2ECC8A 100%)", padding: "clamp(48px, 6vw, 80px) clamp(16px, 5vw, 80px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 52px)", color: "#fff", marginBottom: 16, lineHeight: "110%" }}>
            Les 9 systèmes,<br />dans le bon ordre
          </h2>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "rgba(255,255,255,0.75)", marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            Les 9 systèmes sont inclus. L&apos;audit de 30 minutes définit l&apos;ordre de mise en place le plus rentable pour votre entreprise.
          </p>
          <LiquidButton href="/audit" variant="primary" style={{ fontSize: 16, padding: "16px 40px" }}>
            Réserver un audit
          </LiquidButton>
        </section>

      </main>
      <Footer />
    </>
  )
}
