import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "FAQ - Firmsup",
  "Les réponses aux questions des dirigeants : offre, mise en place, outils, sécurité des données, équipes, résultats, tarifs et engagement.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
