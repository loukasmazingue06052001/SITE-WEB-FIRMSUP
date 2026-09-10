"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import { HeroSection } from "@/components/ui/hero-section"
import { LiquidButton } from "@/components/ui/liquid-button"
import Footer from "@/components/Footer"
import { CONTACT_EMAIL, formFields, sendForm } from "@/lib/forms"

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
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fields = formFields(e.currentTarget)
    setSendError(false)
    setSending(true)
    const ok = await sendForm(`Contact site Firmsup${fields.sujet ? ` - ${fields.sujet}` : ""}`, fields)
    setSending(false)
    if (ok) setSent(true)
    else setSendError(true)
  }

  return (
    <>
      <Navbar />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>

        <HeroSection
          title={
            <>
              Contacter{" "}
              <span style={{ color: "#2ECC8A" }}>Firmsup</span>
            </>
          }
          subtitle="Une question, une demande de démonstration ou de partenariat : notre équipe vous répond dans les meilleurs délais."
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

              {sent ? (
                <div role="status" style={{ padding: 28, background: "#FFFFFF", borderRadius: 20, border: "1px solid #E2DFF5" }}>
                  <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: 20, color: "#16113A", marginBottom: 8 }}>Message reçu</p>
                  <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15, color: "#6B6B8A", lineHeight: "165%", margin: 0 }}>
                    Merci. Nous vous répondons dans les meilleurs délais, à l&apos;adresse indiquée.
                  </p>
                </div>
              ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { id: "name", label: "Nom", type: "text", placeholder: "Votre nom", maxLength: 100, autoComplete: "name" },
                  { id: "email", label: "E-mail", type: "email", placeholder: "votre@entreprise.fr", maxLength: 254, autoComplete: "email" },
                ].map(({ id, label, type, placeholder, maxLength, autoComplete }) => (
                  <div key={id} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label htmlFor={id} style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#6B6B8A", fontWeight: 500 }}>{label}</label>
                    <input id={id} name={id} type={type} placeholder={placeholder} required maxLength={maxLength} autoComplete={autoComplete} style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 12, padding: "12px 16px", color: "#16113A", fontFamily: "var(--font-poppins)", fontSize: 14, outline: "none" }} />
                  </div>
                ))}

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label htmlFor="subject" style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#6B6B8A", fontWeight: 500 }}>Objet</label>
                  <select id="subject" name="sujet" style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 12, padding: "12px 16px", color: "#16113A", fontFamily: "var(--font-poppins)", fontSize: 14, outline: "none" }}>
                    <option value="">Sélectionner un objet</option>
                    <option value="Demande de démonstration">Demande de démonstration</option>
                    <option value="Assistance technique">Assistance technique</option>
                    <option value="Partenariat">Partenariat</option>
                    <option value="Presse et médias">Presse et médias</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label htmlFor="message" style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#6B6B8A", fontWeight: 500 }}>Message</label>
                  <textarea id="message" name="message" rows={5} required maxLength={3000} placeholder="Précisez votre demande…" style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 12, padding: "12px 16px", color: "#16113A", fontFamily: "var(--font-poppins)", fontSize: 14, outline: "none", resize: "vertical" }} />
                </div>

                {/* Piège à robots : invisible pour les humains */}
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />

                <LiquidButton type="submit" variant="primary" disabled={sending} style={{ fontSize: 15, padding: "14px 28px", marginTop: 8, opacity: sending ? 0.7 : 1 }}>
                  {sending ? "Envoi en cours…" : "Envoyer le message"}
                </LiquidButton>
                {sendError && (
                  <p role="alert" style={{ fontFamily: "var(--font-poppins)", fontSize: 13.5, color: "#E5484D", margin: 0, lineHeight: "160%" }}>
                    L&apos;envoi n&apos;a pas abouti. Veuillez réessayer dans quelques instants ou nous écrire à{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#E5484D", fontWeight: 600 }}>{CONTACT_EMAIL}</a>.
                  </p>
                )}
              </form>
              )}
            </div>

            {/* Right - info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 32, paddingTop: 0 }}>
              {[
                { icon: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />, label: "E-mail", value: "firmsupfrance@gmail.com", href: "mailto:firmsupfrance@gmail.com" },
                { icon: <path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4" />, label: "Audit", value: "30 minutes, sans engagement", href: null },
                { icon: <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />, label: "Basé à", value: "Paris, France", href: null },
              ].map(({ icon, label, value, href }) => (
                <div key={label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "#FFFFFF", border: "1px solid #E2DFF5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6C3CE1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {icon}
                    </svg>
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
                <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: 18, color: "#16113A", marginBottom: 16 }}>Pourquoi Firmsup</p>
                {["✓ Audit sans engagement", "✓ Entreprise française", "✓ Assistance incluse", "✓ Conformité RGPD, hébergement européen privilégié lorsque c'est possible"].map((item) => (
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
