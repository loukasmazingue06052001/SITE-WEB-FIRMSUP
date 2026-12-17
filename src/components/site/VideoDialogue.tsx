"use client"

import Image, { type StaticImageData } from "next/image"
import { useRef } from "react"
import { Play, X } from "lucide-react"

// Image avec bouton lecture : au clic, la vidéo de la visite guidée s'ouvre en grand.
// Adapté de « Hero Video Dialog » (Magic UI, licence MIT), avec l'élément <dialog> du navigateur.
// La vidéo n'est chargée qu'à l'ouverture : la page reste légère.
export function VideoDialogue({ affiche, alt, className = "" }: { affiche: StaticImageData; alt: string; className?: string }) {
  const dialogue = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  const ouvrir = () => {
    dialogue.current?.showModal()
    video.current?.play().catch(() => {})
  }
  const fermer = () => dialogue.current?.close()

  return (
    <div className={className}>
      <button
        type="button"
        onClick={ouvrir}
        aria-label="Lire la visite guidée du bureau live"
        className="group relative block w-full overflow-hidden rounded-[22px] border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vert"
      >
        <Image src={affiche} alt={alt} placeholder="blur" sizes="(min-width: 1200px) 1136px, 100vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
        <span className="absolute inset-0 bg-nuit/25 transition-colors duration-300 group-hover:bg-nuit/10" aria-hidden="true" />
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="flex size-[72px] items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-110 md:size-[92px]">
            <span className="flex size-[52px] items-center justify-center rounded-full bg-white text-nuit shadow-[0_12px_30px_-8px_rgba(0,0,0,0.6)] md:size-[66px]">
              <Play className="ml-0.5 size-5 fill-current md:size-6" />
            </span>
          </span>
        </span>
      </button>

      <dialog
        ref={dialogue}
        className="dialogue-video"
        aria-label="Visite guidée du bureau live"
        onClose={() => video.current?.pause()}
        onClick={(e) => {
          if (e.target === e.currentTarget) fermer()
        }}
      >
        <div className="relative">
          <video ref={video} className="block aspect-[16/10] h-auto w-full rounded-2xl bg-black" poster="/cockpit/visite-guidee-affiche.webp" controls muted loop playsInline preload="none">
            <source src="/cockpit/visite-guidee.webm" type="video/webm" />
            <source src="/cockpit/visite-guidee.mp4" type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={fermer}
            aria-label="Fermer la vidéo"
            className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-nuit/80 text-white backdrop-blur transition-colors hover:bg-nuit"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </div>
  )
}
