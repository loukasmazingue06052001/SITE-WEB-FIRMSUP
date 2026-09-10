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
            La gestion d&apos;entreprise<br />n&apos;a pas à être compliquée.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 48 }}>
            <div>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%", marginBottom: 24 }}>
                Firmsup est né d&apos;une conviction simple : toutes les entreprises méritent des outils aussi puissants que ceux des grands groupes - sans la complexité, sans le coût exorbitant.
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%" }}>
                On s&apos;est rendu compte que des milliers d&apos;entrepreneurs passaient des heures sur des tableurs, des outils disparates et des processus manuels. On a décidé de changer ça.
              </p>
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%", marginBottom: 24 }}>
                Nos 9 systèmes, centralisés sur un socle unique, prennent en charge les devis, la facturation, les relances et le suivi - fluide, rapide, conçu pour des gens qui ont autre chose à faire.
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", lineHeight: "170%" }}>
                Chez Firmsup, on croit que chaque entrepreneur devrait pouvoir se concentrer sur son métier, pas sur l&apos;administratif. C&apos;est notre mission depuis le premier jour.
              </p>
            </div>
          </div>

          {/* Values */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24, marginTop: 80 }}>
            {[
              { label: "Fiabilité", desc: "On parle clair, on tient nos promesses. Pas de jargon inutile - des affirmations concrètes.", color: "#6C3CE1" },
              { label: "Simplicité", desc: "Tout est là, rien à installer. Une interface pensée pour des humains, pas des DSI.", color: "#2ECC8A" },
              { label: "Croissance", desc: "On croit en l'ambition de nos clients. Nos outils sont faits pour évoluer avec votre activité.", color: "#4A22B0" },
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
              Notre process
            </p>
            <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 56px)", color: "#16113A", lineHeight: "110%", marginBottom: 60 }}>
              De l&apos;audit à l&apos;automatisation<br />en 4 étapes
            </h2>

            <div style={{ display: "flex", flexDirection: "column" }}>
              {[
                { num: "01", title: "Audit", desc: "On analyse vos processus et identifie les 3 tâches qui vous coûtent le plus de temps. Sans engagement." },
                { num: "02", title: "Conception sur mesure", desc: "On conçoit les automatisations adaptées à votre activité, vos outils et vos clients. Vous validez avant qu'on lance." },
                { num: "03", title: "Déploiement", desc: "Mise en place en 2 à 4 semaines. Vous n'avez rien à faire techniquement. On s'occupe de tout." },
                { num: "04", title: "Suivi mensuel", desc: "On surveille, on optimise, on est joignables. Votre système s'améliore chaque mois." },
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
                Réserver mon audit
              </LiquidButton>
            </div>
          </div>

        </section>

      </main>
      <Footer />
    </>
  )
}
