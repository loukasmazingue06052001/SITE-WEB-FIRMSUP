export function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">{children}</div>
    </section>
  )
}

type TitreProps = { surtitre?: string; titre: React.ReactNode; intro?: string; niveau?: "h1" | "h2"; centre?: boolean }

export function TitreSection({ surtitre, titre, intro, niveau = "h2", centre = false }: TitreProps) {
  const Balise = niveau
  return (
    <div className={`max-w-[700px] ${centre ? "mx-auto text-center" : ""}`}>
      {surtitre && <p className="surtitre">{surtitre}</p>}
      <Balise
        className={`${surtitre ? "mt-3" : ""} font-semibold ${
          niveau === "h1" ? "text-[clamp(36px,4.8vw,56px)]" : "text-[clamp(28px,3.4vw,40px)]"
        }`}
      >
        {titre}
      </Balise>
      {intro && <p className="mt-5 text-[18px] leading-relaxed text-doux">{intro}</p>}
    </div>
  )
}

// En-tête des pages intérieures
export function EnTetePage({ surtitre, titre, intro, children }: { surtitre: string; titre: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-trait">
      <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-14 md:px-8 md:pb-20 md:pt-20">
        <TitreSection niveau="h1" surtitre={surtitre} titre={titre} intro={intro} />
        {children}
      </div>
    </section>
  )
}
