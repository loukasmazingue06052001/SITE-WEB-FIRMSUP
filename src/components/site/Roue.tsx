import Image from "next/image"
import { ASSISTANTS } from "@/content/assistants"

// Roue des assistants : les onze têtes tournent lentement sur un grand cercle dont on ne voit que le haut.
// Animation en CSS seul (deux rotations opposées pour garder les visages droits), décorative.
const TOUR = [...ASSISTANTS, ...ASSISTANTS]

export function Roue() {
  return (
    <div className="roue-zone" aria-hidden="true">
      <div className="roue">
        <div className="roue-cercle" />
        <div className="roue-tourne">
          {TOUR.map((a, i) => (
            <div key={i} className="roue-rayon" style={{ ["--angle" as string]: `${(360 / TOUR.length) * i}deg` }}>
              <div className="roue-place">
                <div className="roue-droit">
                  <span className="roue-tete" style={{ ["--couleur" as string]: a.couleur }}>
                    <Image src={`/assistants/${a.slug}.webp`} alt="" width={100} height={100} priority={i < 3 || i > TOUR.length - 3} />
                  </span>
                  <span className="roue-nom">{a.prenom}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
