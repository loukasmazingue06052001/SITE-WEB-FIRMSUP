import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 20px",
        background: "#F6F5FC",
      }}
    >
      {/* Logo */}
      <svg width="48" height="48" viewBox="0 0 28 28" fill="none" aria-hidden="true" style={{ marginBottom: 28 }}>
        <rect x="0" y="0" width="12" height="12" rx="3" fill="#16113A" />
        <rect x="16" y="0" width="12" height="12" rx="3" fill="#16113A" />
        <rect x="0" y="16" width="12" height="12" rx="3" fill="#16113A" />
        <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
      </svg>

      <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#6C3CE1", textTransform: "uppercase", marginBottom: 12 }}>
        Erreur 404
      </p>
      <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(36px, 6vw, 64px)", color: "#16113A", lineHeight: "110%", marginBottom: 16 }}>
        Page introuvable
      </h1>
      <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", maxWidth: 420, lineHeight: "160%", marginBottom: 32 }}>
        Cette page n&apos;existe pas ou a été déplacée. Retournez à l&apos;accueil pour continuer.
      </p>
      <Link
        href="/"
        style={{
          fontFamily: "var(--font-poppins)",
          fontWeight: 600,
          fontSize: 15,
          color: "#16113A",
          background: "rgba(46,204,138,0.85)",
          padding: "14px 32px",
          borderRadius: 10,
          textDecoration: "none",
          boxShadow: "0 0 8px rgba(46,204,138,0.25), 0 2px 8px rgba(0,0,0,0.12)",
        }}
      >
        ← Retour à l&apos;accueil
      </Link>
    </main>
  );
}
