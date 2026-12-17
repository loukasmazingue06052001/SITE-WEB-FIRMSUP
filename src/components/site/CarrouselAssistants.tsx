"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion"
import { ASSISTANTS, type Assistant } from "@/content/assistants"

// Carrousel en perspective qui tourne en continu. Inspiré de « Perspective carousel » (Skiper UI),
// réécrit sans bibliothèque de carrousel : les cartes restent montées, seule leur position change.
const N = ASSISTANTS.length
const PAS = 178 // écart entre deux cartes, en pixels
const VITESSE = 0.22 // cartes par seconde

// Écart d'une carte au centre, ramené entre -N/2 et N/2
const ecart = (i: number, p: number) => {
  let d = (i - p) % N
  if (d > N / 2) d -= N
  if (d < -N / 2) d += N
  return d
}

function Carte({ a, i, pos, glisse }: { a: Assistant; i: number; pos: MotionValue<number>; glisse: React.RefObject<boolean> }) {
  const x = useTransform(pos, (p) => ecart(i, p) * PAS)
  const rotateY = useTransform(pos, (p) => Math.max(-3, Math.min(3, ecart(i, p))) * -14)
  const z = useTransform(pos, (p) => -Math.abs(ecart(i, p)) * 90)
  const opacity = useTransform(pos, (p) => {
    const d = Math.abs(ecart(i, p))
    return d < 2.4 ? 1 : Math.max(0, 1 - (d - 2.4) / 0.7)
  })
  const zIndex = useTransform(pos, (p) => 100 - Math.round(Math.abs(ecart(i, p)) * 10))

  return (
    <motion.li className="absolute left-1/2 top-0 -ml-[80px] w-[160px]" style={{ x, rotateY, z, opacity, zIndex }}>
      <Link
        href={`/assistants/${a.slug}`}
        draggable={false}
        onClick={(e) => glisse.current && e.preventDefault()}
        className="group block text-center"
      >
        <span className="ombre block overflow-hidden rounded-[20px] bg-surface ring-1 ring-trait transition-transform duration-300 group-hover:-translate-y-1.5">
          <Image
            src={`/assistants/${a.slug}.webp`}
            alt=""
            width={160}
            height={196}
            draggable={false}
            className="h-[196px] w-[160px] object-cover"
          />
        </span>
        <span className="mt-3 block text-[15px] font-semibold leading-tight">{a.prenom}</span>
        <span className="mt-0.5 block text-[12.5px] leading-tight text-doux">{a.poste}</span>
      </Link>
    </motion.li>
  )
}

export function CarrouselAssistants() {
  const pos = useMotionValue(0)
  const reduit = useReducedMotion()
  const pause = useRef(false)
  const glisse = useRef(false)
  const appui = useRef<{ x: number; p: number } | null>(null)

  useAnimationFrame((_, delta) => {
    if (reduit || pause.current || appui.current) return
    pos.set(pos.get() + (Math.min(delta, 60) / 1000) * VITESSE)
  })

  return (
    <div
      className="relative mx-auto h-[270px] max-w-[1160px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      style={{ perspective: 1100 }}
      onMouseEnter={() => (pause.current = true)}
      onMouseLeave={() => (pause.current = false)}
      onPointerDown={(e) => {
        appui.current = { x: e.clientX, p: pos.get() }
        glisse.current = false
      }}
      onPointerMove={(e) => {
        if (!appui.current) return
        const dx = e.clientX - appui.current.x
        if (Math.abs(dx) > 6) glisse.current = true
        pos.set(appui.current.p - dx / PAS)
      }}
      onPointerUp={() => (appui.current = null)}
      onPointerCancel={() => (appui.current = null)}
      onPointerLeave={() => (appui.current = null)}
    >
      <ul className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} aria-label="Les onze assistants">
        {ASSISTANTS.map((a, i) => (
          <Carte key={a.slug} a={a} i={i} pos={pos} glisse={glisse} />
        ))}
      </ul>
    </div>
  )
}
