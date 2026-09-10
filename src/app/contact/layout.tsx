import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Contact - Firmsup",
  "Une question sur Firmsup, une demande de démonstration ou de partenariat : écrivez-nous.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
