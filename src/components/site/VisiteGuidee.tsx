"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

// Vidéo de la visite guidée du bureau live (enregistrée sur la démonstration Forgeval Industrie).
// L'affiche s'affiche tout de suite ; la vidéo ne se charge et ne se lit que lorsqu'elle est visible,
// et jamais automatiquement si le visiteur a demandé moins d'animations.
export function VisiteGuidee({ className = "" }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [lecture, setLecture] = useState(false)

  useEffect(() => {
    const v = video.current
    if (!v) return
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduit) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 },
    )
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  const basculer = () => {
    const v = video.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <figure className={className}>
      <div className="ombre relative overflow-hidden rounded-xl border border-trait bg-surface">
        <video
          ref={video}
          className="block aspect-[16/10] h-auto w-full bg-surface-2 object-cover"
          poster="/cockpit/visite-guidee-affiche.webp"
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setLecture(true)}
          onPause={() => setLecture(false)}
          aria-label="Visite guidée du bureau live : la caméra parcourt l'atelier et les bureaux, zone par zone"
        >
          <source src="/cockpit/visite-guidee.webm" type="video/webm" />
          <source src="/cockpit/visite-guidee.mp4" type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={basculer}
          aria-label={lecture ? "Mettre la vidéo en pause" : "Lire la vidéo"}
          className="absolute bottom-4 left-4 inline-flex size-10 items-center justify-center rounded-full bg-nuit/80 text-white backdrop-blur transition-colors hover:bg-nuit"
        >
          {lecture ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      </div>
      <figcaption className="mt-3 text-[13px] text-encre/80">
        Visite guidée du bureau live, sur la démonstration Forgeval Industrie. Données fictives.
      </figcaption>
    </figure>
  )
}
