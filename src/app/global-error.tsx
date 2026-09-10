"use client"; // Error boundaries must be Client Components

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    // global-error must include html and body tags
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 20px",
          background: "#F6F5FC",
          color: "#16113A",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1 style={{ fontWeight: 800, fontSize: 40, marginBottom: 12 }}>
          Une erreur critique est survenue
        </h1>
        <p style={{ color: "#6B6B8A", maxWidth: 440, lineHeight: 1.6, marginBottom: 28 }}>
          L&apos;application a rencontré un problème inattendu. Réessayez ou rechargez la page.
        </p>
        <button
          onClick={() => unstable_retry()}
          style={{
            fontWeight: 600,
            fontSize: 15,
            color: "#16113A",
            background: "#2ECC8A",
            padding: "14px 32px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
          }}
        >
          Réessayer
        </button>
        {error.digest && (
          <p style={{ fontSize: 12, color: "rgba(22,17,58,0.35)", marginTop: 24 }}>
            Code erreur : {error.digest}
          </p>
        )}
      </body>
    </html>
  );
}
