import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Combien vous coûte votre back-office ? - Firmsup",
  "Six réglages, trente secondes : calculez ce que votre entreprise paie chaque mois pour des tâches administratives qu'une machine fait mieux.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
