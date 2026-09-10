"use client"

import dynamic from "next/dynamic"
import Navbar from "@/components/Navbar"
import { LiquidButton } from "@/components/ui/liquid-button"
import Footer from "@/components/Footer"

const WovenLightHero = dynamic(
  () => import("@/components/WovenLightHero").then(m => ({ default: m.WovenLightHero })),
  { ssr: false }
)

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* Hero - Three.js particle torus knot */}
        <WovenLightHero />

        {/* About content */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px 80px" }}>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 20 }}>
            À propos de Firmsup
          </p>
          <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(36px, 5vw, 72px)", color: "#16113A", lineHeight: "108%", marginBottom: 40 }}>
            Simplifier la gestion<br />des PME
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 48 }}>
            <div>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%", marginBottom: 24 }}>
                Firmsup est né d&apos;une conviction : les PME doivent pouvoir disposer d&apos;outils comparables à ceux des grands groupes, sans leur complexité ni leur coût.
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%" }}>
                De nombreux dirigeants consacrent des heures à des tableurs, à des outils dispersés et à des tâches manuelles. Firmsup a été créé pour y remédier.
              </p>
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%", marginBottom: 24 }}>
                Nos 9 systèmes, reliés à un même socle, prennent en charge les devis, la facturation, les relances et le suivi.
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%" }}>
                Notre mission : permettre à chaque dirigeant de se concentrer sur son métier plutôt que sur les tâches administratives.
              </p>
            </div>
          </div>

          {/* Values */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24, marginTop: 80 }}>
            {[
              { label: "Fiabilité", desc: "Un discours clair, des engagements tenus, sans jargon.", color: "#6C3CE1" },
              { label: "Simplicité", desc: "Les systèmes s'intègrent à vos outils : aucun logiciel à apprendre.", color: "#2ECC8A" },
              { label: "Croissance", desc: "Vos systèmes évoluent avec votre activité.", color: "#4A22B0" },
            ].map(({ label, desc, color }) => (
              <div key={label} style={{ background: "#FFFFFF", borderRadius: 20, padding: "28px 24px", border: "1px solid #E2DFF5" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, marginBottom: 16 }} />
                <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: 22, color: "#16113A", marginBottom: 10 }}>{label}</p>
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "#6B6B8A", lineHeight: "160%" }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* Section 6 - Comment ça marche */}
          <div style={{ marginTop: 100 }} id="comment-ca-marche">
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }}>
              Notre méthode
            </p>
            <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 56px)", color: "#16113A", lineHeight: "110%", marginBottom: 60 }}>
              De l&apos;audit au suivi,<br />en 4 étapes
            </h2>

            <div style={{ display: "flex", flexDirection: "column" }}>
              {[
                { num: "01", title: "Audit", desc: "Nous analysons vos processus et identifions les 3 tâches qui mobilisent le plus de temps. Sans engagement." },
                { num: "02", title: "Plan de mise en place", desc: "Nous concevons les automatisations adaptées à votre activité, à vos outils et à vos clients. Vous validez avant le lancement." },
                { num: "03", title: "Mise en place", desc: "En 2 à 4 semaines, sans aucune intervention technique de votre part." },
                { num: "04", title: "Suivi", desc: "Surveillance, ajustements et interlocuteur disponible. Vos systèmes s'améliorent chaque mois." },
              ].map(({ num, title, desc }, i) => (
                <div key={num} style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: 28, padding: "32px 0", borderBottom: i < 3 ? "1px solid #E2DFF5" : "none", alignItems: "flex-start" }}>
                  <span style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: 52, color: "rgba(108,60,225,0.22)", lineHeight: 1, userSelect: "none" }}>
                    {num}
                  </span>
                  <div>
                    <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: 22, color: "#16113A", marginBottom: 8 }}>{title}</p>
                    <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15, color: "#6B6B8A", lineHeight: "165%", margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 52, textAlign: "center" }}>
              <LiquidButton href="/audit" variant="secondary" style={{ fontSize: 15, padding: "14px 32px" }}>
                Réserver un audit
              </LiquidButton>
            </div>
          </div>

        </section>

      </main>
      <Footer />
    </>
  )
}
