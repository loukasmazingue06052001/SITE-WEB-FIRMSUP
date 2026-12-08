import { Bouton } from "@/components/site/Bouton"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60svh] max-w-[640px] flex-col items-start justify-center px-5 py-24 md:px-8">
      <p className="surtitre">Erreur 404</p>
      <h1 className="mt-3 text-[clamp(34px,4.4vw,50px)] font-semibold">Cette page n&apos;existe pas ou a été déplacée.</h1>
      <p className="mt-5 text-[18px] text-doux">Le site a été réorganisé. Vous trouverez tout depuis l&apos;accueil.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Bouton href="/">Revenir à l&apos;accueil</Bouton>
        <Bouton href="/assistants" variante="contour">Voir les assistants</Bouton>
      </div>
    </main>
  )
}
