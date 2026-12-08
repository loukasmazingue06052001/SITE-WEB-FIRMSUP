"use client"

export default function Erreur({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[60svh] max-w-[640px] flex-col items-start justify-center px-5 py-24 md:px-8">
      <p className="surtitre">Erreur</p>
      <h1 className="mt-3 text-[clamp(30px,4vw,44px)] font-semibold">Un problème est survenu.</h1>
      <p className="mt-5 text-[18px] text-doux">Vous pouvez réessayer. Si le problème persiste, revenez dans quelques minutes.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-12 items-center justify-center rounded-[10px] bg-violet px-6 text-[15px] font-semibold text-white hover:bg-violet-deep"
      >
        Réessayer
      </button>
    </main>
  )
}
