"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { LiquidButton } from "@/components/ui/liquid-button";

const BENEFITS = [
  "Devis & factures en 30 secondes",
  "Relances de paiement automatiques",
  "Leads qualifiés sans lever le petit doigt",
  "Toute ton activité au même endroit",
];

/** Compteur animé 0 → target quand la section entre à l'écran. */
function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const DURATION = 1400; // ms
    let rafId: number;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(Math.round(eased * target));
      if (t < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
      {suffix}
    </span>
  );
}

interface TimeSavedSectionProps {
  onCta?: () => void;
}

export default function TimeSavedSection({ onCta }: TimeSavedSectionProps) {
  return (
    <section
      style={{
        background: "#F6F5FC",
        padding: "clamp(48px, 6vw, 96px) clamp(16px, 4vw, 40px)",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: 1200,
          margin: "0 auto",
          borderRadius: 32,
          overflow: "hidden",
          background: "linear-gradient(135deg, #4A22B0 0%, #6C3CE1 55%, #16113A 100%)",
          padding: "clamp(40px, 6vw, 88px) clamp(24px, 5vw, 80px)",
        }}
      >
        {/* Texture pointillée discrète */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "clamp(32px, 5vw, 72px)",
            alignItems: "center",
          }}
        >
          {/* Colonne gauche - texte */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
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
              firmsup
            </p>
            <h2
              style={{
                fontFamily: "var(--font-texgyre)",
                fontWeight: 800,
                fontSize: "clamp(30px, 4vw, 52px)",
                color: "#fff",
                lineHeight: "112%",
                marginBottom: 20,
              }}
            >
              Gère ton business,
              <br />
              sans la complexité.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "clamp(15px, 1.6vw, 17px)",
                color: "rgba(255,255,255,0.75)",
                lineHeight: "165%",
                maxWidth: 480,
                marginBottom: 28,
              }}
            >
              <span style={{ color: "#fff", fontWeight: 600 }}>Firmsup</span> centralise
              votre gestion administrative en un seul endroit et élimine les tâches à
              faible valeur ajoutée.
            </p>

            {/* Bénéfices - apparition en cascade */}
            <ul style={{ listStyle: "none", margin: "0 0 32px", padding: 0 }}>
              {BENEFITS.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.12, ease: "easeOut" }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: "var(--font-poppins)",
                    fontSize: 15,
                    color: "rgba(255,255,255,0.88)",
                    marginBottom: 12,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "rgba(46,204,138,0.18)",
                      border: "1px solid rgba(46,204,138,0.55)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6 9 17l-5-5" stroke="#2ECC8A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {b}
                </motion.li>
              ))}
            </ul>

            <LiquidButton
              onClick={onCta}
              variant="primary"
              style={{ fontSize: 15, padding: "14px 32px" }}
            >
              Commencer gratuitement
            </LiquidButton>
          </motion.div>

          {/* Colonne droite - métrique animée */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{ textAlign: "center" }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "clamp(32px, 4vw, 56px) clamp(40px, 5vw, 72px)",
                borderRadius: 28,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.14)",
                backdropFilter: "blur(8px)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-texgyre)",
                  fontWeight: 800,
                  fontSize: "clamp(72px, 10vw, 128px)",
                  lineHeight: 1,
                  color: "#2ECC8A",
                  marginBottom: 8,
                }}
              >
                <CountUp target={10} suffix="h" />
              </p>
              <p
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontSize: "clamp(15px, 1.8vw, 18px)",
                  color: "rgba(255,255,255,0.80)",
                }}
              >
                gagnées par semaine
                <br />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>
                  sur les tâches administratives
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
