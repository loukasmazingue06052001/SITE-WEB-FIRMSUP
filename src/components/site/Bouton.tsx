import Link from "next/link"
import { ArrowRight } from "lucide-react"

type Props = {
  href: string
  children: React.ReactNode
  variante?: "plein" | "contour" | "clair"
  fleche?: boolean
  className?: string
}

// Trois styles seulement : plein (action principale), contour, clair (sur fond sombre).
export function Bouton({ href, children, variante = "plein", fleche = false, className = "" }: Props) {
  const base =
    "group inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-6 text-[15px] font-semibold transition-colors duration-200"
  const styles = {
    plein: "bg-violet text-white hover:bg-violet-deep",
    contour: "border border-trait bg-surface text-encre hover:border-encre/40",
    clair: "bg-white text-nuit hover:bg-white/90",
  }[variante]
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      {fleche && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  )
}
