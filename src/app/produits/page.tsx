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
    title: "Triage de mails automatique",
    tag: "Email",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/1-qualification-lead.png",
    oneLiner: "Chaque mail entrant est lu, classé, priorisé et scoré - urgent, lead chaud, relance ou bruit - avant même que vous ouvriez votre boîte.",
    problem: "Vous ouvrez 80 mails par jour pour en traiter 6 qui comptent vraiment. Le devis à 12 000 € est enterré entre une newsletter et une facture EDF, et vous le voyez trois jours trop tard.",
    solution: "L'agent lit chaque mail, comprend l'intention, attribue un score de 0 à 10, range au bon endroit et vous alerte uniquement sur ce qui mérite votre attention. Le reste est classé sans que vous le voyiez passer.",
    gain: "un délai de réponse qui passe de 2 jours à 2 minutes, et plus un seul devis enterré dans la masse.",
  },
  {
    num: "02",
    title: "La Mine d'or",
    tag: "Acquisition",
    tagColor: "#2ECC8A",
    image: "/images/illustrations/2-mine-dor.png",
    oneLiner: "Vos anciens prospects « non » et vos contacts dormants sont réveillés automatiquement, au bon moment, avec le bon message.",
    problem: "Vous avez 400 contacts dans un CRM, un Excel ou une boîte mail qui n'ont jamais rien donné. Vous savez qu'il y a de l'argent dedans. Vous ne les rappellerez jamais - pas le temps.",
    solution: "Le système ressort chaque contact refroidi, reconstruit son contexte (qu'est-ce qu'il voulait, pourquoi c'est tombé à l'eau), et relance avec un message qui tient debout. Un « non » d'il y a 8 mois n'est souvent qu'un « pas maintenant ».",
    gain: "du chiffre d'affaires sur une base déjà payée. C'est le système au meilleur ROI immédiat : zéro coût d'acquisition.",
  },
  {
    num: "03",
    title: "Relance intelligente",
    tag: "Relance",
    tagColor: "#4A22B0",
    image: "/images/illustrations/3-relance-intelligente.png",
    oneLiner: "3 à 5 relances multicanal partent toutes seules, s'espacent intelligemment et s'arrêtent net dès que le prospect répond.",
    problem: "80 % des ventes se font entre la 4ᵉ et la 12ᵉ relance. Vous, vous en faites une, parfois deux. Pas par flemme - parce que relancer 30 personnes à la main, personne ne le tient sur la durée.",
    solution: "Chaque prospect entre dans une séquence adaptée à son score. Le système relance par mail, LinkedIn ou SMS, et coupe immédiatement à la première réponse. Aucun contact n'est oublié, aucun n'est harcelé.",
    gain: "zéro lead perdu par oubli - et aucun prospect harcelé pour autant.",
  },
  {
    num: "04",
    title: "Devis & relance commerciale",
    tag: "Vente",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/4-devis-relance.png",
    oneLiner: "Le devis part le jour même, puis se relance seul à J+3, J+7 et J+14 jusqu'à la signature.",
    problem: "Le devis met 4 jours à partir parce que vous le faites le soir. Puis il dort. Vous n'osez pas relancer trois fois - vous avez peur de « faire lourd ». Résultat : le client signe chez celui qui a relancé.",
    solution: "Le devis est généré et envoyé dans la foulée du rendez-vous, puis relancé automatiquement selon un rythme calibré. Une réponse « trop cher » déclenche un hand-off vers vous ; un silence après trois relances déclenche une alerte.",
    gain: "un taux de signature qui monte mécaniquement, sans que vous ayez à faire le gendarme.",
  },
  {
    num: "05",
    title: "Onboarding & fidélisation",
    tag: "Client",
    tagColor: "#2ECC8A",
    image: "/images/illustrations/5-onboarding-fidelisation.png",
    oneLiner: "Dès le paiement, le nouveau client reçoit son accueil, ses documents et ses accès sans que vous touchiez à rien - et le système vous prévient s'il décroche.",
    problem: "Le client signe, et là… silence radio pendant une semaine. C'est exactement le moment où le doute s'installe. Et six mois plus tard, quand il part, vous l'apprenez le jour où il vous le dit.",
    solution: "Le paiement déclenche toute la séquence d'accueil, les demandes d'avis Google au bon moment, et les signaux de désengagement remontent avant qu'il soit trop tard.",
    gain: "un churn détecté avant qu'il coûte, et des avis Google demandés au bon moment.",
  },
  {
    num: "06",
    title: "Relance des impayés",
    tag: "Trésorerie",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/6-relance-impayes.png",
    oneLiner: "Chaque facture échue est relancée toute seule, avec le bon ton au bon moment - et vous ne découvrez plus un retard de trois mois en ouvrant votre balance.",
    problem: "Vos factures partent, et après ? Personne ne suit. Relancer un client qui vous doit 18 000 € est un moment désagréable, alors on le repousse - et plus on le repousse, plus c'est difficile. Résultat : vous financez la trésorerie de vos clients avec la vôtre, et une partie ne rentrera jamais.",
    solution: "Le système suit chaque échéance et relance selon un rythme gradué : un rappel courtois à J+3, plus ferme à J+15, une mise en demeure préparée à J+45. Le ton monte, jamais vous. Les gros encours et les retards inhabituels vous remontent avant qu'ils deviennent des pertes.",
    gain: "le seul levier qui rapporte du cash immédiat et non du chiffre d'affaires futur - pas de probabilité, de l'argent qui rentre plus vite.",
  },
  {
    num: "07",
    title: "Support intelligent",
    tag: "Support",
    tagColor: "#4A22B0",
    image: "/images/illustrations/7-support-intelligent.png",
    oneLiner: "Les questions courantes reçoivent une vraie réponse en 30 secondes, les cas complexes atterrissent chez le bon humain, les urgences vous sonnent.",
    problem: "70 % des demandes que vous recevez sont les mêmes cinq questions. Vous y répondez pour la 400ᵉ fois. Pendant ce temps, la vraie urgence attend dans la file.",
    solution: "L'agent puise dans votre documentation et votre historique pour répondre juste, escalade dès qu'il y a un doute, et distingue une question banale d'un client sur le point de partir.",
    gain: "une vraie réponse en 30 secondes sur la majorité des demandes - et la vraie urgence qui ne dort plus dans la file.",
  },
  {
    num: "08",
    title: "Back-office invisible",
    tag: "Admin",
    tagColor: "#6C3CE1",
    image: "/images/illustrations/8-back-office-invisible.png",
    oneLiner: "Factures, devis, contrats et pièces jointes sont lus, extraits, classés et injectés dans vos outils - sans une seule ressaisie.",
    problem: "L'administratif se fait le soir et le week-end. Vous recopiez les mêmes chiffres d'un PDF vers un Excel vers un logiciel de compta. C'est long, c'est ingrat, et une erreur de saisie coûte cher.",
    solution: "Chaque document entrant est lu, ses données extraites, vérifiées et poussées automatiquement au bon endroit. Vous ne ressaisissez plus jamais rien.",
    gain: "plus une seule ressaisie, donc plus une seule erreur de recopie. C'est celui qu'on installe en premier dans 8 cas sur 10.",
  },
  {
    num: "09",
    title: "Reporting interne",
    tag: "Pilotage",
    tagColor: "#2ECC8A",
    image: "/images/illustrations/9-reporting-interne.png",
    oneLiner: "Vos appels, mails et chiffres de la semaine sont résumés et triés automatiquement - un récap clair vous attend chaque lundi à 8h.",
    problem: "Vous pilotez au feeling parce que les données sont éclatées entre cinq outils. Personne ne prend le temps de faire un vrai point. Et les infos dites en réunion s'évaporent dans les 48h.",
    solution: "Le système agrège tout, résume ce qui compte et vous envoie un rapport lisible - ce qui a bougé, ce qui bloque, où est l'argent.",
    gain: "des décisions prises sur des chiffres, plus sur une impression.",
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
            9 systèmes IA
          </p>
          <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(32px, 4.5vw, 64px)", color: "#16113A", lineHeight: "108%", marginBottom: 20 }}>
            Des systèmes qui travaillent<br />à votre place, 24h/24
          </h1>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(15px, 1.8vw, 18px)", color: "#6B6B8A", maxWidth: 560, margin: "0 auto", lineHeight: "160%" }}>
            Chaque système règle un problème précis et se mesure en heures gagnées. Ensemble, ils transforment votre façon de travailler.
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
              Ce que ça représente au total
            </h2>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(15px, 1.5vw, 17px)", color: "#6B6B8A", lineHeight: "170%", margin: 0 }}>
              Entre 6 et 10 heures par semaine selon les systèmes déployés, et surtout des affaires qui ne partent plus par la fenêtre. Les gains ne s&apos;additionnent pas système par système : ils se recouvrent largement, parce qu&apos;ils portent souvent sur les mêmes moments de votre journée.
            </p>
          </motion.div>
        </section>

        {/* CTA */}
        <section style={{ background: "linear-gradient(135deg, #6C3CE1 0%, #9B6EF5 50%, #2ECC8A 100%)", padding: "clamp(48px, 6vw, 80px) clamp(16px, 5vw, 80px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 52px)", color: "#fff", marginBottom: 16, lineHeight: "110%" }}>
            Les 9 systèmes.<br />Dans le bon ordre.
          </h2>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "rgba(255,255,255,0.75)", marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            Vous recevez les 9. L&apos;audit définit l&apos;ordre d&apos;installation le plus rentable pour votre entreprise, en 30 minutes.
          </p>
          <LiquidButton href="/audit" variant="primary" style={{ fontSize: 16, padding: "16px 40px" }}>
            Réserver mon audit
          </LiquidButton>
        </section>

      </main>
      <Footer />
    </>
  )
}
