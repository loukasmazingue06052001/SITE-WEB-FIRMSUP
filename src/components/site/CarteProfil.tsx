"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Assistant } from "@/content/assistants"

// Carte de profil : elle s'incline sous la souris et un reflet suit le curseur.
// Adapté de « Profile Card » (React Bits, licence MIT), en CSS et sans dépendance. Sans mouvement si le visiteur l'a demandé.
export function CarteProfil({ a }: { a: Pick<Assistant, "slug" | "prenom" | "poste" | "couleur" | "mission"> }) {
  return (
    <Link
      href={`/assistants/${a.slug}`}
      className="carte-profil group"
      style={{ "--teinte": a.couleur } as React.CSSProperties}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return
        const el = e.currentTarget
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        el.style.setProperty("--px", `${x * 100}%`)
        el.style.setProperty("--py", `${y * 100}%`)
        el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`)
        el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`)
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--rx", "0deg")
        e.currentTarget.style.setProperty("--ry", "0deg")
      }}
    >
      <span className="carte-profil-interieur">
        <span className="relative z-10 block px-5 pt-5 text-center">
          <span className="block font-titre text-[24px] font-semibold leading-tight">{a.prenom}</span>
          <span className="mt-0.5 block text-[13.5px] font-medium" style={{ color: a.couleur }}>
            {a.poste}
          </span>
        </span>
        <span className="relative z-10 mx-auto mt-4 block w-[48%] sm:w-[72%]">
          <Image
            src={`/assistants/${a.slug}.webp`}
            alt={`Avatar de ${a.prenom}`}
            width={220}
            height={220}
            className="aspect-square w-full rounded-full object-cover ring-4 ring-white/60 transition-transform duration-500 group-hover:scale-[1.04] dark:ring-white/10"
          />
        </span>
        <span className="relative z-10 m-3 mt-5 flex flex-1 flex-col rounded-[18px] border border-white/50 bg-white/55 p-4 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]">
          <span className="block text-[14px] leading-snug text-encre">{a.mission}</span>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13.5px] font-semibold text-accent-encre">
            Fiche de poste <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </span>
        <span className="carte-profil-reflet" aria-hidden="true" />
      </span>
    </Link>
  )
}
