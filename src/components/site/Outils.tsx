import { OUTILS_GESTION, OUTILS_QUOTIDIEN, type Outil } from "@/content/outils"

// Bandeau des outils auxquels les assistants se branchent. Deux rangées qui défilent en sens opposés, en CSS seul.
export function Pastille({ outil }: { outil: Outil }) {
  return (
    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-black/5" aria-hidden="true">
      {outil.trace ? (
        <svg viewBox="0 0 24 24" className="size-[17px]" fill={outil.couleur}>
          <path d={outil.trace} />
        </svg>
      ) : (
        <span className="font-titre text-[14px] font-semibold text-[#16113A]">{outil.nom[0]}</span>
      )}
    </span>
  )
}

function Rangee({ outils, inverse, duree }: { outils: Outil[]; inverse?: boolean; duree: string }) {
  return (
    <div className={`defile ${inverse ? "defile-inverse" : ""}`} style={{ ["--duree" as string]: duree }}>
      <ul className="defile-piste">
        {[0, 1].map((copie) =>
          outils.map((o) => (
            <li
              key={`${copie}-${o.nom}`}
              aria-hidden={copie === 1}
              className="mx-2 inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg border border-trait bg-fond py-1.5 pl-2 pr-4 text-[15px] font-semibold text-encre/80"
            >
              <Pastille outil={o} />
              {o.nom}
            </li>
          )),
        )}
      </ul>
    </div>
  )
}

export function Outils() {
  return (
    <section aria-label="Outils compatibles" className="border-y border-trait bg-surface py-9">
      <p className="px-5 text-center text-[15px] text-doux">Les assistants se branchent sur les outils que vous utilisez déjà</p>
      <div className="mt-6 space-y-3">
        <Rangee outils={OUTILS_GESTION} duree="85s" />
        <Rangee outils={OUTILS_QUOTIDIEN} inverse duree="100s" />
      </div>
      <p className="mx-auto mt-5 max-w-[760px] px-5 text-center text-[13px] leading-relaxed text-doux">
        Connexion directe quand l&apos;outil le permet, par export sinon. Votre outil n&apos;est pas dans la liste ? Nous le
        vérifions au diagnostic. Les marques citées appartiennent à leurs propriétaires.
      </p>
    </section>
  )
}
