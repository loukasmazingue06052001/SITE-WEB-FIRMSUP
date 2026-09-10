import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Contact - Firmsup",
  "Une question sur Firmsup, un besoin de démo ou un partenariat ? Écrivez-nous, notre équipe vous répond vite.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
