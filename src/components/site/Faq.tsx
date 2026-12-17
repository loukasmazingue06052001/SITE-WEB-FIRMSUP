"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import type { Question } from "@/content/faq"

// Accordéon : une seule réponse ouverte, bord gauche qui s'allume, hauteur animée par la grille.
// Adapté de « FAQ Accordion » (Vengeance UI, licence MIT).
export function Faq({ questions }: { questions: Question[] }) {
  const [ouvert, setOuvert] = useState<number | null>(0)
  return (
    <ul className="mx-auto max-w-[860px] overflow-hidden rounded-[22px] border border-trait bg-surface">
      {questions.map((x, i) => {
        const actif = ouvert === i
        const Icone = actif ? Minus : Plus
        return (
          <li key={x.q} className={`relative border-b border-trait transition-colors duration-200 last:border-b-0 ${actif ? "bg-surface-2/60" : ""}`}>
            <span className={`absolute bottom-3 left-2 top-3 w-1 rounded-full transition-colors duration-200 ${actif ? "bg-accent" : "bg-transparent"}`} aria-hidden="true" />
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={actif}
                aria-controls={`faq-r-${i}`}
                onClick={() => setOuvert(actif ? null : i)}
                className={`flex min-h-[64px] w-full items-center gap-4 py-4 pl-6 pr-5 text-left text-[16.5px] transition-colors duration-200 md:pl-7 md:text-[17.5px] ${
                  actif ? "font-semibold text-encre" : "font-medium text-doux hover:text-encre"
                }`}
              >
                <Icone className={`size-5 shrink-0 transition-colors ${actif ? "text-accent" : "text-doux"}`} aria-hidden="true" />
                <span className="flex-1">{x.q}</span>
              </button>
            </h3>
            <div
              id={`faq-r-${i}`}
              role="region"
              aria-labelledby={`faq-q-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${actif ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!actif}>
                <p className="max-w-[700px] pb-6 pl-[60px] pr-6 pt-1 text-[16px] leading-relaxed text-doux md:pl-[64px]">{x.r}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
