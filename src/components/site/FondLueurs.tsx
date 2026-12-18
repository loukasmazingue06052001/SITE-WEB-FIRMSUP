/* Fond de l'accueil : des zones de lueur en trame de points, qui dérivent lentement derrière le contenu.
   Violet en thème clair, vert en thème sombre. Tout en CSS (aucun script), figé si le visiteur réduit les animations. */
export function FondLueurs() {
  return (
    <div className="fond-lueurs" aria-hidden="true">
      <span className="lueur lueur-a" />
      <span className="lueur lueur-b" />
      <span className="lueur lueur-c" />
      <span className="lueur lueur-d" />
      <span className="fond-lueurs-trame" />
    </div>
  )
}
