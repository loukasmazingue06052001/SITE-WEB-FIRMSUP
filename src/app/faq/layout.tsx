import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "FAQ - Firmsup",
  "Les questions qu'on nous pose vraiment : fonctionnement, compatibilité avec vos outils, confiance et données, vos équipes, résultats, tarifs et engagement.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
