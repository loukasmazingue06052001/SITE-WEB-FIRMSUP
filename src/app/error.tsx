"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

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
      <svg width="48" height="48" viewBox="0 0 28 28" fill="none" aria-hidden="true" style={{ marginBottom: 28 }}>
        <rect x="0" y="0" width="12" height="12" rx="3" fill="#16113A" />
        <rect x="16" y="0" width="12" height="12" rx="3" fill="#16113A" />
        <rect x="0" y="16" width="12" height="12" rx="3" fill="#16113A" />
        <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
      </svg>

      <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#6C3CE1", textTransform: "uppercase", marginBottom: 12 }}>
        Oups
      </p>
      <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(32px, 5vw, 56px)", color: "#16113A", lineHeight: "110%", marginBottom: 16 }}>
        Une erreur est survenue
      </h1>
      <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16, color: "#6B6B8A", maxWidth: 440, lineHeight: "160%", marginBottom: 32 }}>
        Quelque chose s&apos;est mal passé de notre côté. Réessayez - si le problème persiste, contactez-nous.
      </p>
      <button
        onClick={() => unstable_retry()}
        style={{
          fontFamily: "var(--font-poppins)",
          fontWeight: 600,
          fontSize: 15,
          color: "#16113A",
          background: "rgba(46,204,138,0.85)",
          padding: "14px 32px",
          borderRadius: 10,
          border: "none",
          cursor: "pointer",
          boxShadow: "0 0 8px rgba(46,204,138,0.25), 0 2px 8px rgba(0,0,0,0.12)",
        }}
      >
        Réessayer
      </button>
      {error.digest && (
        <p style={{ fontFamily: "var(--font-poppins)", fontSize: 12, color: "rgba(22,17,58,0.35)", marginTop: 24 }}>
          Code erreur : {error.digest}
        </p>
      )}
    </main>
  );
}
