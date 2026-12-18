"use client"

import { useEffect, useRef } from "react"
import { formatHeures } from "@/content/postes"
import { useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

// Chiffre qui se compte jusqu'à sa valeur. Adapté de « Number Ticker » (Magic UI, licence MIT), au format français.
// Quand la valeur change (calculateur), le chiffre glisse vers la nouvelle au lieu de sauter.
export function Compteur({
  valeur,
  decimales = 0,
  suffixe = "",
  className = "",
  depuis = 0,
  heures = false,
}: {
  valeur: number
  decimales?: number
  suffixe?: string
  className?: string
  depuis?: number // valeur de départ du comptage
  heures?: boolean // affiche une durée en heures et minutes (3 h 42)
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduit = useReducedMotion()
  const brut = useMotionValue(depuis)
  const lisse = useSpring(brut, { damping: 30, stiffness: 150 })
  const visible = useInView(ref, { once: true, margin: "0px 0px -8% 0px" })
  const format = (n: number) =>
    heures ? formatHeures(Math.max(0, n)) + suffixe :
    new Intl.NumberFormat("fr-FR", { minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(n) + suffixe

  useEffect(() => {
    if (!visible) return
    if (reduit) lisse.jump(valeur)
    else brut.set(valeur)
  }, [visible, valeur, brut, lisse, reduit])

  useEffect(
    () =>
      lisse.on("change", (v) => {
        if (ref.current) ref.current.textContent = format(v)
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lisse, decimales, suffixe, heures],
  )

  // Le texte final est dans le HTML pour les lecteurs d'écran et les moteurs ; l'animation repart de zéro à l'affichage.
  return (
    <span ref={ref} className={`chiffres inline-block ${className}`}>
      {format(valeur)}
    </span>
  )
}
