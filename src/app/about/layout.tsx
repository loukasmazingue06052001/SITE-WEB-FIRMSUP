import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "À propos - Firmsup",
  "Pourquoi Firmsup existe et comment nous travaillons : audit, plan de mise en place, mise en place, suivi.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
