import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Notre méthode - Firmsup",
  "De l'audit au suivi, 4 étapes. Les systèmes se connectent à vos outils existants, sans migration, et restent votre propriété.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
