import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Démo - Firmsup",
  "Voyez Firmsup en action : devis, facturation, relances, reporting. Les 9 systèmes en quelques minutes.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
