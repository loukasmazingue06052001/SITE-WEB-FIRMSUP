"use client"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const VIDEO_URL = "https://www.youtube.com/embed/dQw4w9WgXcQ"

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* Header */}
        <section style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(100px, 10vw, 140px) clamp(16px, 5vw, 80px) clamp(32px, 4vw, 48px)", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }}>
            Démo produit
          </p>
          <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(32px, 4.5vw, 64px)", color: "#16113A", lineHeight: "108%", marginBottom: 20 }}>
            Voyez Firmsup<br />en action
          </h1>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(15px, 1.5vw, 17px)", color: "#6B6B8A", maxWidth: 480, margin: "0 auto", lineHeight: "165%" }}>
            Devis, facturation, relances, reporting - les 9 systèmes Firmsup en action en quelques minutes.
          </p>
        </section>

        {/* Lecteur vidéo */}
        <section style={{ maxWidth: 960, margin: "0 auto", padding: "0 clamp(16px, 5vw, 40px) clamp(60px, 7vw, 100px)" }}>
          <div style={{ position: "relative", width: "100%", paddingBottom: "56.25%", borderRadius: 20, overflow: "hidden", border: "1px solid #E2DFF5", boxShadow: "0 8px 48px rgba(108,60,225,0.12)" }}>
            <iframe
              src={VIDEO_URL}
              title="Démo Firmsup"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            />
          </div>

          <div style={{ textAlign: "center", marginTop: 52 }}>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", marginBottom: 28 }}>
              Convaincu ? Réservez un audit de 30 minutes.
            </p>
            <a href="/audit" style={{ display: "inline-flex", padding: "16px 40px", borderRadius: 10, background: "#6C3CE1", color: "#fff", fontFamily: "var(--font-poppins)", fontSize: 17, fontWeight: 700, textDecoration: "none" }}>
              Mon audit
            </a>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "rgba(22,17,58,0.3)", marginTop: 14 }}>
              ✓ 30 minutes &nbsp;·&nbsp; ✓ Sans engagement
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
