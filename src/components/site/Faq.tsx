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
          <li key={x.q} className="border-b border-trait last:border-b-0">
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={actif}
                aria-controls={`faq-r-${i}`}
                onClick={() => setOuvert(actif ? null : i)}
                className={`flex min-h-[64px] w-full items-center gap-4 border-l-[6px] py-4 pl-4 pr-5 text-left text-[16.5px] transition-colors duration-200 md:pl-5 md:text-[17.5px] ${
                  actif
                    ? "border-l-accent bg-surface-2/60 font-semibold text-encre"
                    : "border-l-trait font-medium text-doux hover:border-l-accent/50 hover:bg-surface-2/30 hover:text-encre"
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
              className={`grid border-l-[6px] transition-[grid-template-rows] duration-300 ease-in-out ${
                actif ? "grid-rows-[1fr] border-l-accent bg-surface-2/60" : "grid-rows-[0fr] border-l-trait"
              }`}
            >
              <div className="overflow-hidden" inert={!actif}>
                <p className="max-w-[700px] pb-6 pl-[52px] pr-5 pt-1 text-[16px] leading-relaxed text-doux md:pl-[56px]">{x.r}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
