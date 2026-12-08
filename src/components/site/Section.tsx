export function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">{children}</div>
    </section>
  )
}

type TitreProps = { numero?: string; etiquette: string; titre: string; intro?: string; niveau?: "h1" | "h2" }

export function TitreSection({ numero, etiquette, titre, intro, niveau = "h2" }: TitreProps) {
  const Balise = niveau
  return (
    <div className="max-w-[720px]">
      <p className="etiquette">{numero ? `${numero} — ${etiquette}` : etiquette}</p>
      <Balise className={`mt-4 font-bold ${niveau === "h1" ? "text-[clamp(36px,5vw,58px)]" : "text-[clamp(30px,4vw,46px)]"}`}>
        {titre}
      </Balise>
      {intro && <p className="mt-5 text-[18px] text-doux">{intro}</p>}
    </div>
  )
}
