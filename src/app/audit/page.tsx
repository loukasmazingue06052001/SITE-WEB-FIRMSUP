"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { LiquidButton } from "@/components/ui/liquid-button"

/* ═══════════════════════════════════════════════════════════
   RÉSERVATION D'AUDIT - le client laisse ses informations et
   sa demande. Étape suivante : choix du créneau via Calendly.

   👉 Pour brancher Calendly : renseigner CALENDLY_URL ci-dessous
   (ex. "https://calendly.com/firmsup/audit").
   L'iframe apparaît automatiquement après l'envoi du formulaire.
   La CSP autorise déjà https://calendly.com (next.config.ts).
   ═══════════════════════════════════════════════════════════ */

const CALENDLY_URL = "" // ← à renseigner quand le compte Calendly est prêt

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const TAILLES = ["Moins de 20 salariés", "20 à 50 salariés", "Plus de 50 salariés"] as const

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  borderRadius: 12,
  background: "#F6F5FC",
  border: "1px solid #E2DFF5",
  color: "#16113A",
  fontSize: 15,
  fontFamily: "var(--font-poppins)",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.2s ease",
}

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-poppins)",
  fontSize: 13,
  fontWeight: 600,
  color: "#16113A",
  marginBottom: 6,
  display: "block",
}

export default function AuditPage() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const email = String(data.get("email") ?? "").trim().toLowerCase()
    if (!EMAIL_RE.test(email)) {
      setError("Merci de saisir une adresse email valide.")
      return
    }
    setError("")
    setSent(true)
    window.scrollTo({ top: 0 })
  }

  return (
    <>
      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* ═══ HERO ═══ */}
        <section style={{ maxWidth: 720, margin: "0 auto", padding: "clamp(100px, 10vw, 150px) clamp(16px, 5vw, 40px) clamp(24px, 3vw, 40px)", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }}>
            Audit
          </p>
          <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(30px, 4.2vw, 56px)", color: "#16113A", lineHeight: "110%", marginBottom: 20 }}>
            Réservez votre audit
          </h1>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(14.5px, 1.5vw, 16px)", color: "#6B6B8A", lineHeight: "170%", maxWidth: 520, margin: "0 auto" }}>
            30 minutes, sans engagement. Vous repartez avec vos heures perdues chiffrées
            et vos 3 automatisations prioritaires - même si vous ne travaillez pas avec nous.
          </p>
        </section>

        {/* ═══ FORMULAIRE / CONFIRMATION ═══ */}
        <section style={{ maxWidth: 640, margin: "0 auto", padding: "0 clamp(16px, 4vw, 40px) clamp(72px, 9vw, 120px)" }}>

          {sent ? (
            /* ── Confirmation + Calendly ── */
            <div style={{ background: "#FFFFFF", border: "1px solid #EDE8FC", borderRadius: 24, padding: "clamp(28px, 5vw, 48px)", textAlign: "center", boxShadow: "0 24px 80px rgba(108,60,225,0.10)" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }} aria-hidden="true">✅</div>
              <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(22px, 3vw, 30px)", color: "#16113A", marginBottom: 12 }}>
                Demande bien reçue !
              </h2>

              {CALENDLY_URL ? (
                <>
                  <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15, color: "#6B6B8A", lineHeight: "165%", marginBottom: 24 }}>
                    Dernière étape : choisissez le créneau qui vous arrange.
                  </p>
                  {/* Intégration Calendly */}
                  <iframe
                    src={CALENDLY_URL}
                    title="Choisir un créneau pour l'audit"
                    style={{ width: "100%", height: 680, border: "none", borderRadius: 16 }}
                  />
                </>
              ) : (
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15, color: "#6B6B8A", lineHeight: "165%", margin: 0 }}>
                  On vous recontacte sous 24h ouvrées pour fixer le créneau de votre audit.
                  Vous recevrez un lien pour choisir l&apos;horaire qui vous arrange.
                </p>
              )}
            </div>
          ) : (
            /* ── Formulaire ── */
            <form
              onSubmit={handleSubmit}
              noValidate
              style={{ background: "#FFFFFF", border: "1px solid #EDE8FC", borderRadius: 24, padding: "clamp(24px, 5vw, 44px)", boxShadow: "0 24px 80px rgba(108,60,225,0.10)", display: "flex", flexDirection: "column", gap: 18 }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
                <div>
                  <label htmlFor="audit-nom" style={labelStyle}>Votre nom *</label>
                  <input id="audit-nom" name="nom" type="text" required maxLength={100} autoComplete="name" placeholder="Prénom Nom" style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="audit-entreprise" style={labelStyle}>Votre entreprise *</label>
                  <input id="audit-entreprise" name="entreprise" type="text" required maxLength={120} autoComplete="organization" placeholder="Nom de l'entreprise" style={inputStyle} />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
                <div>
                  <label htmlFor="audit-email" style={labelStyle}>Email professionnel *</label>
                  <input
                    id="audit-email" name="email" type="email" required maxLength={254} autoComplete="email"
                    placeholder="votre@entreprise.fr"
                    aria-invalid={!!error}
                    aria-describedby={error ? "audit-email-error" : undefined}
                    onChange={() => { if (error) setError("") }}
                    style={{ ...inputStyle, border: error ? "1px solid #E5484D" : inputStyle.border as string }}
                  />
                  {error && (
                    <p id="audit-email-error" role="alert" style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#E5484D", marginTop: 6, marginBottom: 0 }}>{error}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="audit-tel" style={labelStyle}>Téléphone</label>
                  <input id="audit-tel" name="telephone" type="tel" maxLength={20} autoComplete="tel" placeholder="06 12 34 56 78" style={inputStyle} />
                </div>
              </div>

              <div>
                <label htmlFor="audit-taille" style={labelStyle}>Taille de l&apos;entreprise *</label>
                <select id="audit-taille" name="taille" required defaultValue="" style={{ ...inputStyle, appearance: "auto" }}>
                  <option value="" disabled>Choisir…</option>
                  {TAILLES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="audit-outils" style={labelStyle}>Vos outils actuels</label>
                <input id="audit-outils" name="outils" type="text" maxLength={300} placeholder="Ex. : Gmail, HubSpot, Pennylane, Excel…" style={inputStyle} />
              </div>

              <div>
                <label htmlFor="audit-demande" style={labelStyle}>Votre demande *</label>
                <textarea
                  id="audit-demande" name="demande" rows={5} required maxLength={3000}
                  placeholder="Qu'est-ce qui vous coûte le plus de temps aujourd'hui ? Relances, devis, mails, administratif…"
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>

              <LiquidButton type="submit" variant="primary" style={{ width: "100%", fontSize: 16, padding: "16px 24px", marginTop: 4 }}>
                Envoyer ma demande d&apos;audit
              </LiquidButton>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 12.5, color: "rgba(22,17,58,0.42)", textAlign: "center", margin: 0, lineHeight: "160%" }}>
                Après validation, vous choisirez votre créneau directement dans notre agenda.
                Vos informations ne servent qu&apos;à préparer votre audit.
              </p>
            </form>
          )}
        </section>

      </main>
      <Footer />
    </>
  )
}
