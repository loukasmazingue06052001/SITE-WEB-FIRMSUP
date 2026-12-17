import Link from "next/link"
import { ArrowRight } from "lucide-react"

type Props = {
  href: string
  children: React.ReactNode
  variante?: "plein" | "contour" | "clair"
  fleche?: boolean
  className?: string
}

// Trois styles seulement : plein (action principale), contour, clair (sur fond sombre). Tous en verre.
export function Bouton({ href, children, variante = "plein", fleche = false, className = "" }: Props) {
  // Boutons « verre » (reflet qui glisse au survol), définis dans globals.css
  const base = "group bouton-verre"
  const styles = {
    plein: "bouton-verre-plein",
    contour: "",
    clair: "bouton-verre-clair",
  }[variante]
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      {fleche && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  )
}
