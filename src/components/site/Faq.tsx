import { Plus } from "lucide-react"
import { FAQ } from "@/content/faq"

// Accordéon natif (<details>) : aucun script, accessible au clavier.
export function Faq() {
  return (
    <div className="space-y-12">
      {FAQ.map((theme) => (
        <div key={theme.titre} className="grid gap-4 lg:grid-cols-[0.8fr_2fr] lg:gap-10">
          <h3 className="text-[20px] font-semibold lg:pt-5">{theme.titre}</h3>
          <div className="divide-y divide-trait border-y border-trait">
            {theme.questions.map((x) => (
              <details key={x.q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {x.q}
                  <Plus className="mt-1 size-5 shrink-0 text-doux transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-[680px] pb-6 text-[16px] leading-relaxed text-doux">{x.r}</p>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
