import { ImageResponse } from "next/og"

// Image affichée quand un lien vers le site est partagé (LinkedIn, WhatsApp, e-mail)
export const alt = "Firms'up : onze assistants spécialisés pour les PME qui vendent sur devis"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  const carre = (couleur: string) => <div style={{ width: 34, height: 34, borderRadius: 9, background: couleur }} />
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#16113A", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", flexWrap: "wrap", width: 76, gap: 8 }}>
            {carre("#6C3CE1")}
            {carre("#6C3CE1")}
            {carre("#6C3CE1")}
            {carre("#2ECC8A")}
          </div>
          <div style={{ fontSize: 46, fontWeight: 700 }}>firmsup</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>Des heures rendues à chaque poste, sans embaucher.</div>
          <div style={{ marginTop: 26, fontSize: 30, color: "rgba(255,255,255,0.72)" }}>
            Onze assistants spécialisés pour les PME qui vendent sur devis. L&apos;IA prépare, votre équipe valide.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#2ECC8A" }}>www.firmsup.fr</div>
      </div>
    ),
    size,
  )
}
