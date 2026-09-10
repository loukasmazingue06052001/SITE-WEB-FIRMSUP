"use client"

import Navbar from "@/components/Navbar"
import { HeroSection } from "@/components/ui/hero-section"
import { LiquidButton } from "@/components/ui/liquid-button"
import Footer from "@/components/Footer"

const CONTACT_IMAGES = [
  { src: "/images/hero-slider-1.webp", alt: "Équipe Firmsup" },
  { src: "/images/hero-slider-2.webp", alt: "Dashboard Firmsup" },
  { src: "/images/hero-slider-3.webp", alt: "Interface Firmsup" },
  { src: "/images/hero-slider-4.webp", alt: "Facturation express" },
  { src: "/images/hero-slider-5.webp", alt: "Tableau de bord" },
  { src: "/images/hero-slider-6.webp", alt: "Gestion clients" },
  { src: "/images/hero-slider-7.webp", alt: "Suivi paiements" },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>

        <HeroSection
          title={
            <>
              On est là pour{" "}
              <span style={{ color: "#2ECC8A" }}>vous aider</span>
              {" "}à réussir.
            </>
          }
          subtitle="Une question sur Firmsup, un besoin de démo ou un partenariat ? Notre équipe vous répond vite. Promis."
          images={CONTACT_IMAGES}
          style={{ paddingTop: 80, background: "#FFFFFF" }}
        />

        {/* Contact form + info */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px) clamp(60px, 8vw, 120px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48, alignItems: "start" }}>

            {/* Left - form */}
            <div>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 20 }}>
                Nous contacter
              </p>
              <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 48px)", color: "#16113A", lineHeight: "110%", marginBottom: 32 }}>
                Envoyez-nous un message
              </h2>

              <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { id: "name", label: "Nom", type: "text", placeholder: "Votre nom", maxLength: 100, autoComplete: "name" },
                  { id: "email", label: "Email", type: "email", placeholder: "votre@email.com", maxLength: 254, autoComplete: "email" },
                ].map(({ id, label, type, placeholder, maxLength, autoComplete }) => (
                  <div key={id} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label htmlFor={id} style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#6B6B8A", fontWeight: 500 }}>{label}</label>
                    <input id={id} type={type} placeholder={placeholder} required maxLength={maxLength} autoComplete={autoComplete} style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 12, padding: "12px 16px", color: "#16113A", fontFamily: "var(--font-poppins)", fontSize: 14, outline: "none" }} />
                  </div>
                ))}

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label htmlFor="subject" style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#6B6B8A", fontWeight: 500 }}>Sujet</label>
                  <select id="subject" style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 12, padding: "12px 16px", color: "#16113A", fontFamily: "var(--font-poppins)", fontSize: 14, outline: "none" }}>
                    <option value="">Choisir un sujet</option>
                    <option value="demo">Demande de démo</option>
                    <option value="support">Support technique</option>
                    <option value="partner">Partenariat</option>
                    <option value="press">Presse &amp; médias</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label htmlFor="message" style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#6B6B8A", fontWeight: 500 }}>Message</label>
                  <textarea id="message" rows={5} required maxLength={3000} placeholder="Dites-nous comment on peut vous aider…" style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 12, padding: "12px 16px", color: "#16113A", fontFamily: "var(--font-poppins)", fontSize: 14, outline: "none", resize: "vertical" }} />
                </div>

                <LiquidButton type="submit" variant="primary" style={{ fontSize: 15, padding: "14px 28px", marginTop: 8 }}>
                  Envoyer le message
                </LiquidButton>
              </form>
            </div>

            {/* Right - info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 32, paddingTop: 0 }}>
              {[
                { icon: "✉️", label: "Email", value: "firmsupfrance@gmail.com", href: "mailto:firmsupfrance@gmail.com" },
                { icon: "🚀", label: "Audit", value: "30 minutes, sans engagement", href: null },
                { icon: "📍", label: "Basé à", value: "Paris, France", href: null },
              ].map(({ icon, label, value, href }) => (
                <div key={label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "#FFFFFF", border: "1px solid #E2DFF5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-poppins)", fontSize: 12, color: "rgba(22,17,58,0.4)", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</p>
                    {href ? (
                      <a href={href} style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#16113A", textDecoration: "none", fontWeight: 500 }}>{value}</a>
                    ) : (
                      <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#16113A", fontWeight: 500 }}>{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 16, padding: 24, background: "#FFFFFF", borderRadius: 20, border: "1px solid #E2DFF5" }}>
                <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: 18, color: "#16113A", marginBottom: 16 }}>Pourquoi Firmsup ?</p>
                {["✓ Audit sans engagement", "✓ Interface en français", "✓ Support réactif inclus", "✓ Données hébergées en Europe"].map((item) => (
                  <p key={item} style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "#6B6B8A", marginBottom: 8, lineHeight: "150%" }}>{item}</p>
                ))}
              </div>
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
