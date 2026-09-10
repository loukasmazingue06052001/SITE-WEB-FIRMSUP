"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LiquidButton } from "@/components/ui/liquid-button";

function FirmsupLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {/* 4-block modular icon (3 violets + 1 vert) - rotation horaire continue */}
      <style>{`
        @keyframes nav-logo-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
      <svg
        width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"
        style={{ animation: "nav-logo-spin 12s linear infinite" }}
      >
        <rect x="0" y="0" width="12" height="12" rx="3" fill="#6C3CE1" />
        <rect x="16" y="0" width="12" height="12" rx="3" fill="#6C3CE1" />
        <rect x="0" y="16" width="12" height="12" rx="3" fill="#6C3CE1" />
        <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
      </svg>
      <span style={{
        fontFamily: "var(--font-texgyre)",
        fontWeight: 700,
        fontSize: 20,
        color: "#16113A",
        letterSpacing: "-0.02em",
      }}>
        firmsup
      </span>
    </div>
  );
}

const NAV_LINKS = [
  { label: "Les 9 systèmes", href: "/produits" },
  { label: "Notre méthode", href: "/comment-ca-marche" },
  { label: "Simulateur", href: "/ce-que-ca-vous-rapporte" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "FAQ", href: "/faq" },
];

// Sections de la page "Notre méthode" (sous-menu déroulant)
const CCM_SECTIONS = [
  { label: "Les 4 étapes", hash: "etapes" },
  { label: "Compatibilité avec vos outils", hash: "vos-outils" },
  { label: "Liste des outils compatibles", hash: "outils-compatibles" },
  { label: "Propriété des systèmes", hash: "propriete" },
  { label: "Ce que nous ne faisons pas", hash: "perimetre" },
];

const CCM_HREF = "/comment-ca-marche";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"
      style={{ transition: "transform 0.25s ease", transform: open ? "rotate(180deg)" : "rotate(0deg)", flexShrink: 0 }}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // Sous-menu desktop "Comment ça marche" - ouverture au clic uniquement
  const [ccmOpen, setCcmOpen] = useState(false);
  const ccmTriggerRef = useRef<HTMLAnchorElement>(null);
  const ccmItemRef = useRef<HTMLLIElement>(null);
  // Accordéon mobile
  const [ccmMobileOpen, setCcmMobileOpen] = useState(false);

  // Escape ferme le sous-menu (focus rendu au déclencheur) ; clic ailleurs le ferme aussi
  useEffect(() => {
    if (!ccmOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCcmOpen(false);
        ccmTriggerRef.current?.focus();
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (ccmItemRef.current && !ccmItemRef.current.contains(e.target as Node)) {
        setCcmOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [ccmOpen]);

  // Ferme le menu mobile avec Escape + bloque le scroll quand ouvert
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Remet la navbar parfaitement à plat (transition douce)
  function resetTilt() {
    const el = navRef.current;
    if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.23,1,0.32,1)";
    el.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
    setTimeout(() => { if (el) el.style.transition = ""; }, 600);
  }

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    // Volet "Comment ça marche" ouvert → pas d'inclinaison : le panneau
    // (enfant de la nav) doit rester parfaitement droit.
    if (ccmOpen) return;
    const el = navRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
  }

  function handleMouseLeave() {
    resetTilt();
  }

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        zIndex: 1000,
        width: "100%",
        paddingTop: "8px",
        paddingBottom: "8px",
      }}
    >
      <style>{`
        /* NB : pas d'overflow:hidden ici - il couperait le sous-menu déroulant */
        .nav-glass {
          position: relative;
        }
        /* Reflet haut - ligne lumineuse sur le bord supérieur */
        .nav-glass::before {
          content: '';
          position: absolute;
          top: 0; left: 8%; right: 8%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.9) 40%, rgba(255,255,255,0.9) 60%, transparent);
          pointer-events: none;
          z-index: 2;
        }
        /* Lueur interne - clarté dans la moitié haute */
        .nav-glass::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 55%;
          background: linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.0) 100%);
          border-radius: 20px 20px 0 0;
          pointer-events: none;
          z-index: 1;
        }
        /* Sous-menu desktop "Comment ça marche" */
        .ccm-dropdown {
          animation: ccmDropIn 0.22s cubic-bezier(0.23,1,0.32,1) both;
        }
        @keyframes ccmDropIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-6px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        .ccm-dropdown a {
          display: block;
          font-family: var(--font-poppins);
          font-size: 13.5px;
          font-weight: 500;
          color: #16113A;
          text-decoration: none;
          padding: 10px 14px;
          border-radius: 10px;
          transition: background 0.18s ease, color 0.18s ease;
          white-space: nowrap;
        }
        .ccm-dropdown a:hover, .ccm-dropdown a:focus-visible {
          background: #EDE8FC;
          color: #6C3CE1;
        }
        /* Menu mobile - panneau plein écran sous la navbar */
        .mobile-menu {
          animation: mobileMenuIn 0.28s cubic-bezier(0.23,1,0.32,1) both;
        }
        @keyframes mobileMenuIn {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .mobile-menu a {
          transition: background 0.2s ease, color 0.2s ease;
        }
        .mobile-menu a:hover {
          background: #EDE8FC;
          color: #6C3CE1 !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .mobile-menu, .ccm-dropdown { animation: none; }
        }
      `}</style>
      <nav
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "100%",
          margin: "0 24px",
          padding: "10px 32px",
          background: "rgba(255,255,255,0.55)",
          backdropFilter: "blur(18px) saturate(160%)",
          WebkitBackdropFilter: "blur(18px) saturate(160%)",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.45)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.90) inset, 0 -1px 0 rgba(108,60,225,0.10) inset, 0 4px 0 rgba(108,60,225,0.15), 0 6px 0 rgba(74,34,176,0.08)",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        ref={navRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="nav-glass"
        aria-label="Navigation principale"
      >
        {/* Left: Logo */}
        <Link href="/" aria-label="Accueil Firmsup">
          <FirmsupLogo />
        </Link>

        {/* Center: Nav links - hidden on mobile */}
        {/* Liens affichés à partir de 1024 px : en dessous, ils passent dans le menu hamburger */}
        <ul
          className="hidden lg:flex"
          style={{ gap: "20px", listStyle: "none", margin: 0, padding: 0, flexWrap: "nowrap", alignItems: "center" }}
          role="list"
        >
          {NAV_LINKS.map((link) => {
            const isCcm = link.href === CCM_HREF;
            return (
              <li
                key={link.href}
                ref={isCcm ? ccmItemRef : undefined}
                style={{ position: "relative" }}
              >
                <a
                  ref={isCcm ? ccmTriggerRef : undefined}
                  href={link.href}
                  aria-expanded={isCcm ? ccmOpen : undefined}
                  aria-haspopup={isCcm ? "menu" : undefined}
                  onClick={isCcm ? (e) => { e.preventDefault(); setCcmOpen((o) => !o); resetTilt(); } : undefined}
                  style={{
                    fontFamily: "var(--font-poppins)",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "rgba(22,17,58,0.80)",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    transition: "color 0.2s ease",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#16113A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(22,17,58,0.65)";
                  }}
                >
                  {link.label}
                  {isCcm && <Chevron open={ccmOpen} />}
                </a>

                {/* Panneau déroulant */}
                {isCcm && ccmOpen && (
                  <div
                    className="ccm-dropdown"
                    role="menu"
                    aria-label="Sections de la page Notre méthode"
                    style={{
                      position: "absolute",
                      top: "calc(100% + 16px)",
                      left: "50%",
                      background: "#FFFFFF",
                      border: "1px solid #EDE8FC",
                      borderRadius: 16,
                      boxShadow: "0 16px 48px rgba(22,17,58,0.12), 0 4px 12px rgba(22,17,58,0.06)",
                      padding: 8,
                      zIndex: 1100,
                    }}
                  >
                    {/* Le libellé ne navigue plus (il ouvre le menu) : accès à la page ici */}
                    <a href={CCM_HREF} role="menuitem" onClick={() => setCcmOpen(false)} style={{ fontWeight: 700, color: "#6C3CE1" }}>
                      Voir la page complète
                    </a>
                    <div style={{ height: 1, background: "#EDE8FC", margin: "6px 8px" }} aria-hidden="true" />
                    {CCM_SECTIONS.map((s) => (
                      <a key={s.hash} href={`${CCM_HREF}#${s.hash}`} role="menuitem" onClick={() => setCcmOpen(false)}>
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right: CTA + hamburger */}
        <div className="flex items-center gap-3">
          {/* Audit CTA */}
          <LiquidButton
            href="/audit"
            variant="primary"
            className="hidden md:flex"
            style={{ fontSize: 14, padding: "10px 20px" }}
          >
            Réserver un audit
          </LiquidButton>

          {/* Hamburger - mobile only */}
          <button
            className="md:hidden"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <span style={{ display: "block", width: "22px", height: "2px", background: "#16113A", borderRadius: "2px", transition: "transform 0.25s ease, opacity 0.25s ease", transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none" }} />
            <span style={{ display: "block", width: "22px", height: "2px", background: "#16113A", borderRadius: "2px", transition: "transform 0.25s ease, opacity 0.25s ease", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: "22px", height: "2px", background: "#16113A", borderRadius: "2px", transition: "transform 0.25s ease, opacity 0.25s ease", transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="mobile-menu md:hidden"
          style={{
            margin: "8px 24px 0",
            background: "rgba(255,255,255,0.96)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderRadius: 20,
            border: "1px solid #E2DFF5",
            boxShadow: "0 16px 48px rgba(22,17,58,0.14)",
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            maxHeight: "calc(100dvh - 96px)",
            overflowY: "auto",
          }}
        >
          {NAV_LINKS.map((link) => {
            const isCcm = link.href === CCM_HREF;
            if (!isCcm) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: "var(--font-poppins)",
                    fontSize: 16,
                    fontWeight: 500,
                    color: "#16113A",
                    textDecoration: "none",
                    padding: "14px 16px",
                    borderRadius: 12,
                    display: "block",
                  }}
                >
                  {link.label}
                </a>
              );
            }
            // "Comment ça marche" : accordéon dépliable listant les 6 sections
            return (
              <div key={link.href}>
                <button
                  onClick={() => setCcmMobileOpen((o) => !o)}
                  aria-expanded={ccmMobileOpen}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--font-poppins)",
                    fontSize: 16,
                    fontWeight: 500,
                    color: "#16113A",
                    padding: "14px 16px",
                    borderRadius: 12,
                    textAlign: "left",
                  }}
                >
                  {link.label}
                  <Chevron open={ccmMobileOpen} />
                </button>
                {ccmMobileOpen && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 12, marginBottom: 4 }}>
                    <a
                      href={CCM_HREF}
                      onClick={() => setMenuOpen(false)}
                      style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, fontWeight: 600, color: "#6C3CE1", textDecoration: "none", padding: "10px 16px", borderRadius: 10, display: "block" }}
                    >
                      Voir la page complète
                    </a>
                    {CCM_SECTIONS.map((s) => (
                      <a
                        key={s.hash}
                        href={`${CCM_HREF}#${s.hash}`}
                        onClick={() => setMenuOpen(false)}
                        style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, fontWeight: 500, color: "rgba(22,17,58,0.75)", textDecoration: "none", padding: "10px 16px", borderRadius: 10, display: "block" }}
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div style={{ padding: "10px 8px 6px" }}>
            <LiquidButton
              href="/audit"
              onClick={() => setMenuOpen(false)}
              variant="primary"
              style={{ width: "100%", fontSize: 15, padding: "14px 20px" }}
            >
              Réserver un audit
            </LiquidButton>
          </div>
        </div>
      )}
    </header>
  );
}
