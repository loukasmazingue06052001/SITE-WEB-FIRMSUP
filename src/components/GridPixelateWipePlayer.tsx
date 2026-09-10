"use client";

import { Player } from "@remotion/player";
import { GridPixelateWipe } from "./GridPixelateWipe";

function FromPanel() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      background: "#16113A",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: 24,
    }}>
      {/* Firmsup logo mark */}
      <svg width="56" height="56" viewBox="0 0 28 28" fill="none">
        <rect x="0" y="0" width="12" height="12" rx="3" fill="white" />
        <rect x="16" y="0" width="12" height="12" rx="3" fill="white" />
        <rect x="0" y="16" width="12" height="12" rx="3" fill="white" />
        <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
      </svg>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 12 }}>
          Pour les TPE, PME &amp; Freelances
        </p>
        <p style={{ fontFamily: "sans-serif", fontSize: 52, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1, margin: 0 }}>
          Gérez.<br />Facturez.
        </p>
      </div>
      <p style={{ fontFamily: "sans-serif", fontSize: 16, color: "rgba(255,255,255,0.5)", maxWidth: 480, textAlign: "center", lineHeight: 1.6, margin: 0 }}>
        Firmsup centralise ton CRM, tes devis et ta facturation - en un seul endroit.
      </p>
    </div>
  );
}

function ToPanel() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      background: "linear-gradient(135deg, #1a3d2b 0%, #0d2e1e 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: 24,
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: 16,
        background: "#2ECC8A",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 0 40px rgba(46,204,138,0.45)",
      }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="#16113A">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
        </svg>
      </div>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "0.2em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 12 }}>
          Résultats concrets
        </p>
        <p style={{ fontFamily: "sans-serif", fontSize: 52, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1, margin: 0 }}>
          Grandissez.<br />Plus vite.
        </p>
      </div>
      <p style={{ fontFamily: "sans-serif", fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 480, textAlign: "center", lineHeight: 1.6, margin: 0 }}>
        14 jours gratuits. Sans carte bancaire. Concentre-toi sur ton métier.
      </p>
    </div>
  );
}

const WipeComposition = () => (
  <GridPixelateWipe
    from={<FromPanel />}
    to={<ToPanel />}
    cols={14}
    rows={8}
    pattern="diagonal"
    transitionStart={45}
    transitionDuration={55}
    cellFadeFrames={6}
  />
);

export default function GridPixelateWipePlayer() {
  return (
    <Player
      component={WipeComposition}
      durationInFrames={180}
      fps={30}
      compositionWidth={1200}
      compositionHeight={480}
      style={{ width: "100%", height: "100%", display: "block" }}
      autoPlay
      loop
    />
  );
}
