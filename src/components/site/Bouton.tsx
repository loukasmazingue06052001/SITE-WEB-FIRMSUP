import Link from "next/link"
import { ArrowRight } from "lucide-react"

type Props = {
  href: string
  children: React.ReactNode
  variante?: "plein" | "contour"
  fleche?: boolean
  className?: string
}

// Deux styles seulement sur tout le site : plein (action principale) et contour.
export function Bouton({ href, children, variante = "plein", fleche = false, className = "" }: Props) {
  const base =
    "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors duration-200"
  const styles =
    variante === "plein"
      ? "bg-violet text-white hover:bg-violet-deep dark:bg-accent dark:hover:bg-violet"
      : "border border-trait bg-surface text-encre hover:border-accent hover:text-accent-encre"
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      {fleche && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  )
}
