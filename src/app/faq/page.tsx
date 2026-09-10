"use client"

import { useEffect, useRef, useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { LiquidButton } from "@/components/ui/liquid-button"
import { CATEGORIES } from "@/content/faq"

/* ═══════════════════════════════════════════════════════════
   FAQ - 6 catégories, accordéon accessible, ancres par question
   Chaque question est adressable : /faq#<slug>
   ═══════════════════════════════════════════════════════════ */

/* Hauteur header fixe + barre de filtres sticky */
const SCROLL_MARGIN = 160

/* Balisage FAQPage schema.org - résultats enrichis Google */
const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CATEGORIES.flatMap((c) =>
    c.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    }))
  ),
}

const FILTER_LABELS: Record<string, string> = {
  fonctionnement: "Fonctionnement",
  outils: "Vos outils",
  confiance: "Confiance",
  equipes: "Vos équipes",
  resultats: "Résultats",
  tarifs: "Tarifs",
}

export default function FaqPage() {
  const listRef = useRef<HTMLDivElement>(null)
  const [activeCat, setActiveCat] = useState<string>("fonctionnement")

  /* Question adressable par URL : ouvre le <details> ciblé par le hash */
  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1)
      if (!slug) return
      const el = document.getElementById(slug)
      if (el instanceof HTMLDetailsElement) {
        el.open = true
        el.scrollIntoView({ block: "start" })
      }
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [])

  /* Scroll-spy sur les catégories pour le filtre sticky */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        const first = visible[0]
        if (first) setActiveCat(first.target.id)
      },
      { rootMargin: `-${SCROLL_MARGIN}px 0px -55% 0px`, threshold: 0 }
    )
    CATEGORIES.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  /* Une seule question ouverte à la fois */
  const handleToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const current = e.currentTarget
    if (!current.open || !listRef.current) return
    listRef.current.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((d) => {
      if (d !== current) d.open = false
    })
  }

  return (
    <>
      {/* SEO - FAQPage schema.org (résultats enrichis Google) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />

      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* ═══ HERO ═══ */}
        <section style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(160px, 15vw, 200px) clamp(16px, 5vw, 40px) clamp(28px, 3vw, 44px)", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }}>
            FAQ
          </p>
          <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(30px, 4.2vw, 56px)", color: "#16113A", lineHeight: "110%", marginBottom: 20 }}>
            Les questions qu&apos;on<br />nous pose vraiment
          </h1>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(14.5px, 1.5vw, 16px)", color: "#6B6B8A", lineHeight: "170%", maxWidth: 520, margin: "0 auto" }}>
            Y compris celles qui fâchent. Si la vôtre n&apos;y est pas,{" "}
            <a href="/contact" style={{ color: "#6C3CE1", fontWeight: 600 }}>écrivez-nous</a>
            {" "}- on répond en moins de 12h.
          </p>
        </section>

        {/* ═══ FILTRE PAR CATÉGORIE - capsule flottante collée sous la navbar ═══ */}
        <nav
          aria-label="Catégories de questions"
          className="no-scrollbar"
          style={{
            position: "fixed",
            top: 80,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 900,
            display: "flex",
            gap: 4,
            maxWidth: "calc(100vw - 32px)",
            overflowX: "auto",
            whiteSpace: "nowrap",
            padding: 5,
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(18px) saturate(160%)",
            WebkitBackdropFilter: "blur(18px) saturate(160%)",
            border: "1px solid rgba(255,255,255,0.45)",
            borderRadius: 999,
            boxShadow: "0 4px 24px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.90) inset",
          }}
        >
          {CATEGORIES.map(({ id }) => {
            const isActive = activeCat === id
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: isActive ? "#FFFFFF" : "rgba(22,17,58,0.7)",
                  background: isActive ? "#6C3CE1" : "transparent",
                  borderRadius: 999,
                  padding: "8px 16px",
                  textDecoration: "none",
                  transition: "background 0.2s ease, color 0.2s ease",
                  flexShrink: 0,
                }}
              >
                {FILTER_LABELS[id]}
              </a>
            )
          })}
        </nav>

        {/* ═══ LES 6 CATÉGORIES ═══ */}
        <div ref={listRef} style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(32px, 4vw, 56px) clamp(16px, 5vw, 40px) clamp(48px, 6vw, 72px)" }}>
          <style>{`
            .faq-item summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
            .faq-item summary::-webkit-details-marker { display: none; }
            .faq-item summary::after { content: '+'; font-family: var(--font-texgyre); font-size: 22px; font-weight: 700; color: #6C3CE1; flex-shrink: 0; transition: transform 0.25s ease; }
            .faq-item[open] summary::after { transform: rotate(45deg); }
            .faq-item summary:focus-visible { outline: 2px solid #6C3CE1; outline-offset: 4px; border-radius: 8px; }
            .faq-item[open] { border-color: rgba(108,60,225,0.4) !important; }
            @media (prefers-reduced-motion: reduce) {
              .faq-item summary::after { transition: none; }
            }
          `}</style>

          {CATEGORIES.map((cat) => (
            <section key={cat.id} id={cat.id} style={{ scrollMarginTop: SCROLL_MARGIN, marginBottom: "clamp(40px, 5vw, 64px)" }}>
              <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(22px, 2.8vw, 32px)", color: "#16113A", lineHeight: "115%", marginBottom: cat.note ? 8 : 20 }}>
                {cat.title}
              </h2>
              {cat.note && (
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, fontStyle: "italic", color: "#6B6B8A", marginBottom: 20 }}>
                  {cat.note}
                </p>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {cat.items.map((item) => (
                  <details
                    key={item.slug}
                    id={item.slug}
                    className="faq-item"
                    onToggle={handleToggle}
                    style={{ scrollMarginTop: SCROLL_MARGIN, background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 16, padding: "18px 22px", transition: "border-color 0.2s ease" }}
                  >
                    <summary style={{ fontFamily: "var(--font-poppins)", fontWeight: 600, fontSize: 15, color: "#16113A", lineHeight: "150%" }}>
                      <span>
                        {item.q}
                        {item.tarifLink && <span aria-hidden="true" style={{ color: "#6C3CE1", marginLeft: 6 }}>↗</span>}
                      </span>
                    </summary>
                    <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#6B6B8A", lineHeight: "170%", marginTop: 12, marginBottom: item.tarifLink ? 10 : 0 }}>
                      {item.a}
                    </p>
                    {item.tarifLink && (
                      <a href="/tarifs" style={{ fontFamily: "var(--font-poppins)", fontSize: 13.5, fontWeight: 600, color: "#6C3CE1", textDecoration: "none" }}>
                        Le détail sur la page Tarifs →
                      </a>
                    )}
                  </details>
                ))}
              </div>

              {cat.id === "tarifs" && (
                <div style={{ marginTop: 24, textAlign: "center" }}>
                  <LiquidButton href="/tarifs" variant="secondary" style={{ fontSize: 15, padding: "14px 32px" }}>
                    Voir le détail des tarifs
                  </LiquidButton>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* ═══ CTA FINAL ═══ */}
        <section style={{ maxWidth: 720, margin: "0 auto", padding: "0 clamp(16px, 5vw, 40px) clamp(72px, 9vw, 120px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(26px, 3.4vw, 44px)", color: "#16113A", lineHeight: "112%", marginBottom: 16 }}>
            Votre question n&apos;y est pas ?
          </h2>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(14.5px, 1.5vw, 16px)", color: "#6B6B8A", lineHeight: "170%", maxWidth: 480, margin: "0 auto 32px" }}>
            Posez-la à l&apos;audit. 30 minutes, sans engagement - et on répond aussi aux questions gênantes.
          </p>
          <LiquidButton href="/audit" variant="primary" style={{ fontSize: 16, padding: "17px 40px" }}>
            Réserver mon audit
          </LiquidButton>
        </section>

      </main>
      <Footer />
    </>
  )
}
