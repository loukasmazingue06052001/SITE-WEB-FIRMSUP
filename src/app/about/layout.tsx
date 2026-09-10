import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "À propos - Firmsup",
  "La gestion d'entreprise n'a pas à être compliquée. Pourquoi Firmsup existe, et comment on travaille : audit, conception sur mesure, déploiement.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
