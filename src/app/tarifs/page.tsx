"use client"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { LiquidButton } from "@/components/ui/liquid-button"
import { motion } from "framer-motion"

/* ═══════════════════════════════════════════════════════════
   TARIFS - offre unique Firmsup
   Mise en place : à partir de 1 000 € HT (une fois)
   Abonnement   : sur devis (chiffré à l'audit) · engagement 12 mois
   Contenu      : les 9 systèmes IA
   ═══════════════════════════════════════════════════════════ */

const INCLUS_SYSTEMES = [
  "Les 9 systèmes, mis en place et configurés",
  "L'hébergement et le moteur d'automatisation",
  "Les connexions à vos outils existants",
  "L'accès aux modèles d'IA",
  "La surveillance 24h/24 avec alerte en cas de panne",
  "La mise à jour des connexions quand un éditeur modifie son logiciel",
  "Conformité RGPD, hébergement européen privilégié lorsque c'est possible",
  "La documentation de vos systèmes, tenue à jour",
]

const INCLUS_SUIVI = [
  "Assistance en moins de 12h ouvrées",
  "Un interlocuteur unique, identifié",
  "Panne bloquante prise en charge sous 4h",
  "Les ajustements quand vos processus évoluent",
  "Un rapport mensuel chiffré : heures économisées, dossiers traités",
  "Un point trimestriel de 30 minutes",
  "Les nouvelles versions des systèmes, sans surcoût",
  "Réversibilité : vos accès, vos données et la documentation, à tout moment",
]

/* Balisage schema.org - Offer sur la carte de prix (abonnement sur devis) */
const OFFER_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Firmsup - Les 9 systèmes",
  description: "Mise en place et suivi de 9 systèmes d'automatisation reliés à un même socle, pour les PME. Mise en place à partir de 1 000 € HT, abonnement mensuel sur devis, engagement de 12 mois.",
  provider: { "@type": "Organization", name: "Firmsup" },
  areaServed: "FR",
  offers: {
    "@type": "Offer",
    url: "https://firmsup.io/tarifs",
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: 1000,
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    },
  },
}

/* ── Fond : logo Firmsup qui tourne (conservé de l'ancienne page) ── */
function SpinningLogoBackground() {
  return (
    <>
      <style>{`
        @keyframes logo-spin {
          from { transform: rotate(0deg) scale(1); }
          50%  { transform: rotate(180deg) scale(1.06); }
          to   { transform: rotate(360deg) scale(1); }
        }
        @keyframes logo-green-pulse {
          0%, 100% { opacity: 0.55; }
          50%       { opacity: 0.80; }
        }
      `}</style>
      <div
        className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center"
        style={{ paddingTop: "30vh" }}
        aria-hidden="true"
      >
        <svg
          width="460" height="460" viewBox="0 0 28 28" fill="none"
          style={{ animation: "logo-spin 18s linear infinite", opacity: 0.5 }}
        >
          <rect x="0"  y="0"  width="12" height="12" rx="3" fill="#16113A" opacity="0.25" />
          <rect x="16" y="0"  width="12" height="12" rx="3" fill="#6C3CE1" opacity="0.30" />
          <rect x="0"  y="16" width="12" height="12" rx="3" fill="#6C3CE1" opacity="0.30" />
          <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A"
            style={{ animation: "logo-green-pulse 3s ease-in-out infinite" }} />
        </svg>
      </div>
    </>
  )
}

/* ── Styles factorisés ── */
const eyebrowStyle: React.CSSProperties = { fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }
const h2Style: React.CSSProperties = { fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(26px, 3.4vw, 44px)", color: "#16113A", lineHeight: "112%", marginBottom: 20 }
const bodyStyle: React.CSSProperties = { fontFamily: "var(--font-poppins)", fontSize: "clamp(14.5px, 1.5vw, 16px)", color: "#6B6B8A", lineHeight: "170%" }

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const },
}

function CheckItem({ text }: { text: string }) {
  return (
    <li style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
      <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: "50%", background: "#E0F7EF", border: "1px solid rgba(46,204,138,0.5)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 3 }}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M20 6 9 17l-5-5" stroke="#1FA470" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <span style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#16113A", lineHeight: "160%" }}>{text}</span>
    </li>
  )
}

export default function TarifsPage() {
  return (
    <>
      {/* SEO - schema.org Offer */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(OFFER_JSONLD) }}
      />

      <Navbar />
      <SpinningLogoBackground />

      <main style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>

        {/* ═══ 1 · HERO ═══ */}
        <section style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(100px, 10vw, 150px) clamp(16px, 5vw, 40px) clamp(28px, 3vw, 44px)", textAlign: "center" }}>
          <motion.div {...reveal}>
            <p style={eyebrowStyle}>Tarifs</p>
            <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(32px, 4.5vw, 60px)", color: "#16113A", lineHeight: "108%", marginBottom: 20 }}>
              Une offre unique,<br />les 9 systèmes inclus
            </h1>
            <p style={{ ...bodyStyle, maxWidth: 520, margin: "0 auto" }}>
              Ni paliers ni options cachées. Une offre complète, chiffrée lors de l&apos;audit, que vous ayez 12 ou 90 salariés.
            </p>
          </motion.div>
        </section>

        {/* ═══ 2 · LA CARTE DE PRIX ═══ */}
        <section style={{ padding: "0 clamp(16px, 4vw, 40px) clamp(56px, 7vw, 90px)" }}>
          <motion.div
            {...reveal}
            style={{
              maxWidth: 640,
              minWidth: 0,
              margin: "0 auto",
              background: "#FFFFFF",
              border: "1px solid #EDE8FC",
              borderRadius: 28,
              boxShadow: "0 24px 80px rgba(108,60,225,0.14), 0 6px 20px rgba(22,17,58,0.06)",
              padding: "clamp(28px, 5vw, 52px)",
              textAlign: "center",
            }}
          >
            {/* Étiquette */}
            <span style={{ display: "inline-block", background: "#E0F7EF", color: "#1FA470", fontFamily: "var(--font-poppins)", fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 99, marginBottom: 28 }}>
              L&apos;offre Firmsup
            </span>

            {/* Le chiffre héros - la mise en place (une seule ligne) */}
            <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(26px, 4.5vw, 52px)", color: "#16113A", lineHeight: 1.05, margin: 0, whiteSpace: "nowrap" }}>
              À partir de <span style={{ color: "#6C3CE1", whiteSpace: "nowrap" }}>1&nbsp;000&nbsp;€</span>
            </p>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "rgba(22,17,58,0.5)", marginTop: 10, marginBottom: 24 }}>
              HT · mise en place, une seule fois
            </p>

            <div aria-hidden="true" style={{ height: 1, background: "#EDE8FC", margin: "0 auto 24px", maxWidth: 320 }} />

            {/* Abonnement - sur devis */}
            <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(19px, 2.3vw, 25px)", color: "#16113A", margin: 0 }}>
              Abonnement mensuel : sur devis
            </p>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13.5, color: "rgba(22,17,58,0.5)", marginTop: 8, marginBottom: 20, lineHeight: "160%" }}>
              Chiffré lors de l&apos;audit selon votre périmètre, avant toute signature. Engagement de 12 mois.
            </p>

            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15.5, fontWeight: 600, color: "#16113A", marginBottom: 32 }}>
              Les 9 systèmes inclus.
            </p>

            {/* CTA */}
            <LiquidButton href="/audit" variant="primary" style={{ width: "100%", fontSize: 16, padding: "17px 24px" }}>
              Réserver un audit
            </LiquidButton>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 12.5, color: "rgba(22,17,58,0.42)", marginTop: 14, lineHeight: "160%" }}>
              30 minutes, sans engagement. Nous vérifions l&apos;intérêt pour votre entreprise avant de parler de contrat.
            </p>
          </motion.div>
        </section>

        {/* ═══ 3 · CE QUI EST INCLUS ═══ */}
        <section style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(6px)", borderTop: "1px solid #E2DFF5", borderBottom: "1px solid #E2DFF5" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", padding: "clamp(56px, 7vw, 96px) clamp(16px, 5vw, 40px)" }}>
            <motion.h2 {...reveal} style={{ ...h2Style, textAlign: "center", marginBottom: "clamp(36px, 5vw, 56px)" }}>
              Ce qui est inclus
            </motion.h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "clamp(24px, 4vw, 48px)" }}>
              <motion.div {...reveal}>
                <p style={{ fontFamily: "var(--font-poppins)", fontWeight: 700, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", color: "#6C3CE1", marginBottom: 20 }}>
                  Vos systèmes
                </p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {INCLUS_SYSTEMES.map((t) => <CheckItem key={t} text={t} />)}
                </ul>
              </motion.div>
              <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.12 }}>
                <p style={{ fontFamily: "var(--font-poppins)", fontWeight: 700, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", color: "#6C3CE1", marginBottom: 20 }}>
                  Votre suivi
                </p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {INCLUS_SUIVI.map((t) => <CheckItem key={t} text={t} />)}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ 4 · CE QUI N'EST PAS INCLUS ═══ */}
        <section style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(48px, 6vw, 80px) clamp(16px, 5vw, 40px)" }}>
          <motion.div {...reveal} style={{ background: "#EDE8FC", border: "1px solid rgba(108,60,225,0.18)", borderRadius: 22, padding: "clamp(24px, 4vw, 40px)" }}>
            <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(19px, 2.3vw, 26px)", color: "#16113A", lineHeight: "125%", marginBottom: 16 }}>
              Ce qui n&apos;est pas facturé
            </h2>
            <p style={{ ...bodyStyle, color: "#16113A", marginBottom: 12 }}>
              Vos licences logicielles restent à votre nom : CRM, logiciel comptable, téléphonie. Nous ne les remplaçons pas, nous nous y connectons. Vous ne payez pas deux fois et restez maître de vos accès.
            </p>
            <p style={{ ...bodyStyle, color: "#16113A", margin: 0 }}>
              La mise en place démarre à 1 000 € HT et dépend du nombre d&apos;outils à connecter. Son montant exact vous est communiqué lors de l&apos;audit, avant toute signature.
            </p>
          </motion.div>
        </section>

        {/* ═══ 5 · LES GARANTIES ═══ */}
        <section style={{ maxWidth: 1000, margin: "0 auto", padding: "clamp(24px, 3vw, 40px) clamp(16px, 5vw, 40px) clamp(56px, 7vw, 90px)" }}>
          <motion.h2 {...reveal} style={{ ...h2Style, textAlign: "center", marginBottom: "clamp(32px, 4vw, 48px)" }}>
            Vos garanties
          </motion.h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20 }}>
            {[
              {
                titre: "Un premier mois d'essai",
                texte: "L'engagement est de 12 mois, mais le premier mois vaut période d'essai. Si les systèmes n'atteignent pas les résultats annoncés lors de l'audit, vous pouvez arrêter sans rien payer.",
              },
              {
                titre: "La garantie de résultat",
                texte: "Si, après 90 jours, vos systèmes ne vous ont pas fait gagner le temps annoncé lors de l'audit, nous poursuivons gratuitement jusqu'à ce que ce soit le cas.",
              },
            ].map((g, i) => (
              <motion.div
                key={g.titre}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.12 }}
                style={{
                  background: "#FFFFFF",
                  border: "2px solid #2ECC8A",
                  borderRadius: 22,
                  padding: "clamp(24px, 4vw, 36px)",
                  boxShadow: "0 8px 32px rgba(46,204,138,0.14)",
                }}
              >
                <div aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12, background: "#E0F7EF", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2l7 3v6c0 4.5-3 8.6-7 10-4-1.4-7-5.5-7-10V5l7-3z" stroke="#1FA470" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M9 12l2 2 4-4" stroke="#1FA470" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(19px, 2.2vw, 24px)", color: "#16113A", marginBottom: 12 }}>{g.titre}</h3>
                <p style={{ ...bodyStyle, margin: 0 }}>{g.texte}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══ 6 · RENVOI AU SIMULATEUR ═══ */}
        <section style={{ background: "#16113A" }}>
          <div style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(56px, 7vw, 90px) clamp(16px, 5vw, 40px)", textAlign: "center" }}>
            <motion.div {...reveal}>
              <h2 style={{ ...h2Style, color: "#FFFFFF" }}>Le coût de l&apos;abonnement,<br />comparé à vos pertes actuelles</h2>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15.5, color: "rgba(255,255,255,0.72)", lineHeight: "170%", maxWidth: 560, margin: "0 auto 32px" }}>
                Tout dépend de ce que les tâches administratives vous coûtent aujourd&apos;hui, en temps et en affaires manquées. Estimez ce coût pour votre entreprise.
              </p>
              <LiquidButton href="/ce-que-ca-vous-rapporte" variant="primary" style={{ fontSize: 16, padding: "16px 36px" }}>
                Estimer vos pertes actuelles
              </LiquidButton>
            </motion.div>
          </div>
        </section>

        {/* ═══ 7 · RENVOI À LA FAQ (réponses uniquement dans src/content/faq.ts) ═══ */}
        <section style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(56px, 7vw, 90px) clamp(16px, 5vw, 40px)", textAlign: "center" }}>
          <motion.div {...reveal}>
            <h2 style={{ ...h2Style, marginBottom: 14 }}>Questions sur les tarifs</h2>
            <p style={{ ...bodyStyle, maxWidth: 520, margin: "0 auto 24px" }}>
              Mode de calcul, engagement, période d&apos;essai, arrêt du contrat : toutes les réponses sont dans la FAQ.
            </p>
            <LiquidButton href="/faq#tarifs" variant="secondary" style={{ fontSize: 15, padding: "14px 32px" }}>
              Voir les questions sur les tarifs
            </LiquidButton>
          </motion.div>
        </section>

        {/* ═══ 8 · CTA FINAL ═══ */}
        <section style={{ maxWidth: 760, margin: "0 auto", padding: "0 clamp(16px, 5vw, 40px) clamp(72px, 9vw, 120px)", textAlign: "center" }}>
          <motion.div {...reveal}>
            <h2 style={h2Style}>Première étape : vérifier<br />l&apos;intérêt pour votre entreprise</h2>
            <p style={{ ...bodyStyle, maxWidth: 560, margin: "0 auto 32px" }}>
              30 minutes, sans engagement. Vous repartez avec le chiffrage de vos heures perdues, vos 3 automatisations prioritaires et le prix exact de votre mise en place, que vous travailliez avec nous ou non.
            </p>
            <LiquidButton href="/audit" variant="primary" style={{ fontSize: 16, padding: "17px 40px" }}>
              Réserver un audit
            </LiquidButton>
          </motion.div>
        </section>

      </main>
      <Footer />
    </>
  )
}
