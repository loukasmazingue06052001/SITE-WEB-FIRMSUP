import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

/* ── Gabarit commun des pages légales (Mentions, CGU, Confidentialité) ──
   Composant serveur : pas de hooks, contenu statique bon pour le SEO. */

export interface LegalSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

interface LegalPageProps {
  eyebrow: string
  title: string
  updated: string
  intro?: string
  sections: LegalSection[]
}

export default function LegalPage({ eyebrow, title, updated, intro, sections }: LegalPageProps) {
  return (
    <>
      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* Hero */}
        <section style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(100px, 10vw, 150px) clamp(16px, 5vw, 40px) clamp(24px, 3vw, 40px)" }}>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#6C3CE1", textTransform: "uppercase", marginBottom: 16 }}>
            {eyebrow}
          </p>
          <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(30px, 4vw, 52px)", color: "#16113A", lineHeight: "112%", marginBottom: 12 }}>
            {title}
          </h1>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13.5, color: "rgba(22,17,58,0.45)", margin: 0 }}>
            Dernière mise à jour : {updated}
          </p>
          {intro && (
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15.5, color: "#6B6B8A", lineHeight: "170%", marginTop: 20, marginBottom: 0 }}>
              {intro}
            </p>
          )}
        </section>

        {/* Sections */}
        <section style={{ maxWidth: 760, margin: "0 auto", padding: "0 clamp(16px, 5vw, 40px) clamp(72px, 9vw, 120px)" }}>
          <div style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 24, padding: "clamp(24px, 5vw, 48px)", display: "flex", flexDirection: "column", gap: 32 }}>
            {sections.map((s, i) => (
              <div key={s.heading}>
                <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(18px, 2.2vw, 23px)", color: "#16113A", lineHeight: "125%", marginBottom: 12 }}>
                  {i + 1}. {s.heading}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#6B6B8A", lineHeight: "175%", marginBottom: 10 }}>
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul style={{ margin: "4px 0 0", paddingLeft: 22 }}>
                    {s.list.map((item) => (
                      <li key={item.slice(0, 40)} style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#6B6B8A", lineHeight: "175%", marginBottom: 6 }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13.5, color: "rgba(22,17,58,0.45)", borderTop: "1px solid #EDE8FC", paddingTop: 20, margin: 0 }}>
              Une question sur ce document ? Écrivez-nous :{" "}
              <a href="mailto:firmsupfrance@gmail.com" style={{ color: "#6C3CE1", fontWeight: 600 }}>firmsupfrance@gmail.com</a>
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
