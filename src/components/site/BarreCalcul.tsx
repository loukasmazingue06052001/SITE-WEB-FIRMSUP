"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Calculator, X } from "lucide-react"

// Barre fixe en bas de l'accueil : un accès permanent au calcul. Elle apparaît après le haut de page,
// se retire quand le calculateur ou le pied de page est à l'écran, et se ferme pour la visite en cours.
export function BarreCalcul() {
  const [visible, setVisible] = useState(false)
  const [fermee, setFermee] = useState(false)

  useEffect(() => {
    // Déjà fermée pendant cette visite : elle reste cachée
    if (sessionStorage.getItem("barre-calcul") === "fermee") return
    const cibles = [document.getElementById("calculateur"), document.getElementById("demo"), document.querySelector("footer")].filter(Boolean) as Element[]
    const aLEcran = new Set<Element>()
    const regler = () => setVisible(window.scrollY > window.innerHeight * 0.9 && aLEcran.size === 0)
    const obs = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) aLEcran.add(e.target)
          else aLEcran.delete(e.target)
        }
        regler()
      },
      { rootMargin: "0px 0px -20% 0px" },
    )
    cibles.forEach((c) => obs.observe(c))
    window.addEventListener("scroll", regler, { passive: true })
    regler()
    return () => {
      obs.disconnect()
      window.removeEventListener("scroll", regler)
    }
  }, [])

  if (fermee) return null
  return (
    <div className="barre-calcul" data-visible={visible} aria-hidden={!visible}>
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-nuit/90 py-2 pl-5 pr-2 text-white shadow-[0_18px_44px_-16px_rgba(22,17,58,0.7)] backdrop-blur-xl">
        <Calculator className="size-4 shrink-0 text-vert max-sm:hidden" aria-hidden="true" />
        <p className="min-w-0 flex-1 truncate text-[14.5px] font-medium" style={{ whiteSpace: "nowrap" }}>
          <span className="sm:hidden">Votre calcul</span>
          <span className="max-sm:hidden">Vos heures rendues</span>
        </p>
        <Link href="/#calculateur" tabIndex={visible ? 0 : -1} className="bouton-verre bouton-verre-clair !h-10 shrink-0 !px-4 text-[14px]">
          Calculer mon gain
          <ArrowRight className="size-4 max-sm:hidden" aria-hidden="true" />
        </Link>
        <Link href="/#demo" tabIndex={visible ? 0 : -1} className="shrink-0 rounded-full px-3 py-2 text-[14px] font-semibold text-white/80 hover:bg-white/10 hover:text-white max-sm:hidden">
          Essayer la démo
        </Link>
        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={() => {
            sessionStorage.setItem("barre-calcul", "fermee")
            setFermee(true)
          }}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
          aria-label="Fermer cette barre"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
