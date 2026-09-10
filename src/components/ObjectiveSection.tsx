"use client";

import { motion } from "framer-motion";
import { LiquidButton } from "@/components/ui/liquid-button";

const PILLARS = [
  {
    title: "Faire grandir votre entreprise",
    text: "Les 9 systèmes, centralisés sur un socle unique, qualifient vos leads et vous aident à transformer plus d'opportunités en clients.",
    accent: "#6C3CE1",
    bg: "#EDE8FC",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="#6C3CE1" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Vous faire gagner du temps",
    text: "Devis, factures, relances, triage des mails et réponses automatiques : jusqu'à 10 h par semaine récupérées sur l'administratif.",
    accent: "#2ECC8A",
    bg: "#E0F7EF",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="13" r="8" stroke="#2ECC8A" strokeWidth="2.2" />
        <path d="M12 9v4l2.5 2.5M9 2h6" stroke="#2ECC8A" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Vous faire gagner de l'argent",
    text: "Des factures payées plus vite grâce aux relances automatiques, zéro oubli, et une vision claire de votre trésorerie.",
    accent: "#4A22B0",
    bg: "#EDE8FC",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#4A22B0" strokeWidth="2.2" />
        <path d="M14.5 9.2c-.5-.7-1.4-1.2-2.5-1.2-1.7 0-3 1-3 2.25S10.3 12.5 12 12.5s3 1 3 2.25-1.3 2.25-3 2.25c-1.1 0-2-.5-2.5-1.2M12 6.5V8m0 8v1.5" stroke="#4A22B0" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function ObjectiveSection() {
  return (
    <section
      style={{
        background: "#F6F5FC",
        padding: "clamp(64px, 8vw, 120px) clamp(16px, 4vw, 40px)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <p
            style={{
              fontFamily: "var(--font-poppins)",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "#2ECC8A",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Notre objectif
          </p>
          <h2
            style={{
              fontFamily: "var(--font-texgyre)",
              fontWeight: 800,
              fontSize: "clamp(30px, 4.5vw, 56px)",
              color: "#16113A",
              lineHeight: "110%",
              marginBottom: 20,
            }}
          >
            Votre entreprise mérite
            <br />
            de grandir sereinement.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-poppins)",
              fontSize: "clamp(15px, 1.6vw, 17px)",
              color: "#6B6B8A",
              maxWidth: 560,
              margin: "0 auto clamp(40px, 5vw, 64px)",
              lineHeight: "165%",
            }}
          >
            Firmsup existe pour une seule raison : aider les entreprises à se
            développer en leur faisant gagner du temps et gagner de l&apos;argent.
          </p>
        </motion.div>

        {/* 3 piliers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "clamp(16px, 2.5vw, 28px)",
            textAlign: "left",
            marginBottom: "clamp(40px, 5vw, 64px)",
          }}
        >
          {PILLARS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.13, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -6 }}
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2DFF5",
                borderRadius: 24,
                padding: "clamp(24px, 3vw, 36px)",
                boxShadow: "0 4px 24px rgba(22,17,58,0.05)",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: p.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                {p.icon}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-texgyre)",
                  fontWeight: 700,
                  fontSize: "clamp(19px, 2vw, 23px)",
                  color: "#16113A",
                  lineHeight: "125%",
                  marginBottom: 12,
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontSize: 14.5,
                  color: "#6B6B8A",
                  lineHeight: "165%",
                  margin: 0,
                }}
              >
                {p.text}
              </p>
              <div
                aria-hidden="true"
                style={{
                  width: 44,
                  height: 4,
                  borderRadius: 2,
                  background: p.accent,
                  marginTop: 20,
                  opacity: 0.85,
                }}
              />
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <LiquidButton
            href="/audit"
            variant="primary"
            style={{ fontSize: 16, padding: "16px 40px" }}
          >
            Mon audit
          </LiquidButton>
        </motion.div>
      </div>
    </section>
  );
}
