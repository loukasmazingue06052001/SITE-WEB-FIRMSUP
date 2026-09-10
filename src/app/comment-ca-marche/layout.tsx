import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Comment ça marche - Firmsup",
  "De l'audit à l'automatisation en 4 étapes. On se branche sur vos outils existants, sans migration, et vos systèmes restent à vous.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
