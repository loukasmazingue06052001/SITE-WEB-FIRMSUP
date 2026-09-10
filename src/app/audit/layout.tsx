import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Réserver un audit de 30 minutes - Firmsup",
  "30 minutes, sans engagement. Vous repartez avec le chiffrage de vos heures perdues et vos 3 automatisations prioritaires, que vous travailliez avec nous ou non.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
