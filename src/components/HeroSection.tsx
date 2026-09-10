"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { LiquidButton } from "@/components/ui/liquid-button";

// Illustrations Firmsup - 400×400, charte violet/vert (public/images/illustrations)
// ?v=2 : cache-buster après recentrage du contenu des PNG (2026-07-16)
const IMAGES = [
  "/images/illustrations/1-qualification-lead.png?v=2",
  "/images/illustrations/2-mine-dor.png?v=2",
  "/images/illustrations/3-relance-intelligente.png?v=2",
  "/images/illustrations/4-devis-relance.png?v=2",
  "/images/illustrations/5-onboarding-fidelisation.png?v=2",
  "/images/illustrations/6-support-intelligent.png?v=2",
  "/images/illustrations/7-back-office-invisible.png?v=2",
  "/images/illustrations/8-reporting-interne.png?v=2",
];

// Séquence doublée : 2×8 = 16 positions pour bien remplir le cercle
const WHEEL      = [...IMAGES, ...IMAGES];
const COUNT      = WHEEL.length;
const ANGLE_STEP = 360 / COUNT;
const INTERVAL   = 2400;

export default function HeroSection() {
  const containerRef   = useRef<HTMLDivElement>(null);
  const slideRefs      = useRef<(HTMLDivElement | null)[]>([]);
  const rotationOffset = useRef(0);
  const activeIndex    = useRef(0);

  function updateSlides(disableTransition = false) {
    const container = containerRef.current;
    if (!container) return;
    const W       = container.offsetWidth;
    const H       = container.offsetHeight;
    const centerX = W / 2;
    const centerY = H / 2;
    const radius  = Math.min(W, H) / 2.2;

    slideRefs.current.forEach((slide, i) => {
      if (!slide) return;
      if (disableTransition) slide.style.transition = "none";
      const angleDeg = i * ANGLE_STEP + rotationOffset.current - 90;
      const angleRad = angleDeg * (Math.PI / 180);
      const sw       = slide.offsetWidth;
      const x        = centerX + radius * Math.cos(angleRad) - sw / 2;
      const y        = centerY + radius * Math.sin(angleRad) - sw / 2;
      slide.style.transform = `translate(${x}px,${y}px) rotate(${angleRad + Math.PI / 2}rad)`;
      if (disableTransition) {
        requestAnimationFrame(() => { if (slide) slide.style.transition = ""; });
      }
    });
  }

  useEffect(() => {
    updateSlides(true);
    const id = setInterval(() => {
      activeIndex.current    = (activeIndex.current + 1) % COUNT;
      rotationOffset.current -= ANGLE_STEP;
      updateSlides(false);
    }, INTERVAL);
    // Recalcule les positions au redimensionnement (sinon décalage jusqu'au prochain tick)
    const onResize = () => updateSlides(true);
    window.addEventListener("resize", onResize);
    return () => {
      clearInterval(id);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      style={{
        background: "linear-gradient(135deg, #6C3CE1 0%, #9B6EF5 50%, #2ECC8A 100%)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        height: "100svh",
        minHeight: 600,
        paddingTop: "clamp(180px, 22vw, 380px)",
        paddingBottom: "clamp(40px, 5vw, 80px)",
      }}
    >
      {/* Radial violet glow behind orbit */}
      <div style={{
        position: "absolute",
        top: "clamp(64px, 10vw, 160px)",
        left: "50%",
        transform: "translateX(-50%)",
        width: "clamp(400px, 50vw, 800px)",
        height: "clamp(400px, 50vw, 800px)",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(108,60,225,0.18) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Decorative background object - rotates slowly */}
      <div style={{
        position: "absolute",
        top: "60%",
        left: "50%",
        zIndex: 1,
        pointerEvents: "none",
      }}>
        <svg
          className="animate-spin-bg"
          width="520"
          height="520"
          viewBox="0 0 28 28"
          fill="none"
          style={{ opacity: 0.10 }}
          aria-hidden="true"
        >
          <rect x="0"  y="0"  width="12" height="12" rx="3" fill="#ffffff" />
          <rect x="16" y="0"  width="12" height="12" rx="3" fill="#ffffff" />
          <rect x="0"  y="16" width="12" height="12" rx="3" fill="#ffffff" />
          <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
        </svg>
      </div>

      <div
        ref={containerRef}
        style={{
          position:    "absolute",
          top:         "clamp(64px, 10vw, 160px)",
          left:        "50%",
          transform:   "translateX(-50%)",
          width:       "clamp(960px, 120vw, 2160px)",
          aspectRatio: "1 / 1",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        {WHEEL.map((src, i) => (
          <div
            key={i}
            ref={(el) => { slideRefs.current[i] = el; }}
            className="hero-circle-slide"
          >
            <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}>
              <div className="hero-slide-image">
                <Image src={src} alt="" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 80px, 160px" priority={i < 6} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hero text */}
      <div
        style={{
          position:  "relative",
          zIndex:    10,
          textAlign: "center",
          padding:   "0 20px",
          animation: "fadeUp 0.9s ease 0.15s both",
        }}
      >
        {/* Eyebrow */}
        <p style={{
          fontFamily: "var(--font-poppins)",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.18em",
          color: "#2ECC8A",
          textTransform: "uppercase",
          marginBottom: 16,
        }}>
          SaaS B2B · Pour les entreprises
        </p>

        <h1
          style={{
            fontFamily: "var(--font-texgyre)",
            fontSize:   "clamp(32px, 4vw, 64px)",
            fontWeight: 800,
            color:      "#fff",
            lineHeight: "108%",
            maxWidth:   640,
            margin:     "0 auto",
          }}
        >
          Gérez.&nbsp;Automatisez.<br />Grandissez.
        </h1>

        <p
          style={{
            fontFamily: "var(--font-poppins)",
            fontSize:   "clamp(15px, 2vw, 18px)",
            fontWeight: 400,
            color:      "rgba(255,255,255,0.75)",
            maxWidth:   560,
            margin:     "20px auto 0",
            lineHeight: "160%",
          }}
        >
          Tout ce dont vous avez besoin pour piloter votre activité sans pression : centralisez les infos, devis, factures, triage des mails, qualification des leads, réponses automatiques, et plus.
        </p>

        <div
          style={{
            display:        "flex",
            gap:            16,
            justifyContent: "center",
            marginTop:      40,
            flexWrap:       "wrap",
          }}
        >
          <LiquidButton href="/audit" variant="primary" style={{ fontSize: 16, padding: "16px 32px" }}>
            Mon audit
          </LiquidButton>
        </div>

        <p style={{ fontFamily: "var(--font-poppins)", fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 12 }}>
          Entreprise Française à votre service
        </p>
      </div>

      {/* Neon separator - collé en bas du hero */}
      <style>{`
        @keyframes neonSlide {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 5,
        background: "linear-gradient(90deg, transparent 0%, #4A22B0 10%, #6C3CE1 30%, #9B6EF5 50%, #2ECC8A 70%, #6C3CE1 90%, transparent 100%)",
        backgroundSize: "200% 100%",
        animation: "neonSlide 7s linear infinite",
        boxShadow: "0 0 16px #6C3CE1, 0 0 40px #9B6EF580, 0 0 80px #6C3CE150",
        zIndex: 20,
        pointerEvents: "none",
      }} />

    </section>
  );
}
