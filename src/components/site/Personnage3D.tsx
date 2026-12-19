"use client"

import { useEffect, useRef, useState } from "react"

// Personnage en vraie 3D : un fichier GLB avec squelette et animation d'attente.
// La bibliothèque 3D n'est téléchargée que lorsque ce composant s'affiche, donc seulement sur la page Assistants.
// On peut faire tourner le personnage en glissant ; sa tête suit doucement la souris.
// Sans WebGL, ou si le fichier ne charge pas, `repli` (l'image) reste affiché.

type Props = {
  src: string
  libelle: string
  repli: React.ReactNode
  className?: string
}

export function Personnage3D({ src, libelle, repli, className = "" }: Props) {
  const boite = useRef<HTMLDivElement>(null)
  const [pret, setPret] = useState(false)
  const [echec, setEchec] = useState(false)

  useEffect(() => {
    const el = boite.current
    if (!el) return
    let arrete = false
    let nettoyer = () => {}

    ;(async () => {
      try {
        const THREE = await import("three")
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js")
        if (arrete) return

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        const toile = renderer.domElement
        toile.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab"
        toile.setAttribute("role", "img")
        toile.setAttribute("aria-label", libelle)

        const scene = new THREE.Scene()
        scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3550, 2.1))
        const cle = new THREE.DirectionalLight(0xffffff, 2.4)
        cle.position.set(2.5, 4, 3.5)
        scene.add(cle)
        const contre = new THREE.DirectionalLight(0xb9a6ff, 1.1)
        contre.position.set(-3, 2.5, -2.5)
        scene.add(contre)

        const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100)
        const gltf = await new GLTFLoader().loadAsync(src)
        if (arrete) {
          renderer.dispose()
          return
        }
        const modele = gltf.scene
        const pivot = new THREE.Group()
        pivot.add(modele)
        scene.add(pivot)

        // Cadrage : le personnage entier, pieds en bas du cadre, quelle que soit l'échelle du fichier
        const mesurer = () => {
          const b = new THREE.Box3().setFromObject(modele)
          const t = b.getSize(new THREE.Vector3())
          const c = b.getCenter(new THREE.Vector3())
          modele.position.x -= c.x
          modele.position.z -= c.z
          modele.position.y -= b.min.y
          return t
        }
        const taille = mesurer()
        const cadrer = () => {
          const l = el.clientWidth || 1
          const h = el.clientHeight || 1
          renderer.setSize(l, h, false)
          camera.aspect = l / h
          const demi = THREE.MathUtils.degToRad(camera.fov / 2)
          const pourHauteur = (taille.y * 1.06) / 2 / Math.tan(demi)
          const pourLargeur = (Math.max(taille.x, taille.z) * 1.25) / 2 / Math.tan(demi) / camera.aspect
          const d = Math.max(pourHauteur, pourLargeur)
          camera.position.set(0, taille.y * 0.5, d)
          camera.lookAt(0, taille.y * 0.5, 0)
          camera.updateProjectionMatrix()
        }

        const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const mixer = new THREE.AnimationMixer(modele)
        const clip = gltf.animations.find((a) => /idle|attente|breath/i.test(a.name)) ?? gltf.animations[0]
        if (clip && !reduit) mixer.clipAction(clip).play()

        let tete: import("three").Object3D | null = null
        modele.traverse((o) => {
          if (!tete && (o as import("three").Bone).isBone && /head/i.test(o.name) && !/top|end/i.test(o.name)) tete = o
        })

        // Rotation au glisser, regard qui suit la souris
        let cible = 0
        let depart: number | null = null
        let departRot = 0
        const souris = { x: 0, y: 0 }
        const bas = (e: PointerEvent) => {
          depart = e.clientX
          departRot = cible
          toile.setPointerCapture(e.pointerId)
          toile.style.cursor = "grabbing"
        }
        const bouge = (e: PointerEvent) => {
          if (depart !== null) cible = departRot + (e.clientX - depart) * 0.012
        }
        const haut = () => {
          depart = null
          toile.style.cursor = "grab"
        }
        const fenetre = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return
          const r = el.getBoundingClientRect()
          souris.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)))
          souris.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.15)) / (window.innerHeight / 2)))
        }
        const clavier = (e: KeyboardEvent) => {
          if (e.key === "ArrowLeft") cible -= 0.35
          if (e.key === "ArrowRight") cible += 0.35
        }
        toile.tabIndex = 0
        toile.addEventListener("pointerdown", bas)
        toile.addEventListener("pointermove", bouge)
        toile.addEventListener("pointerup", haut)
        toile.addEventListener("pointercancel", haut)
        toile.addEventListener("keydown", clavier)
        window.addEventListener("pointermove", fenetre, { passive: true })

        const horloge = new THREE.Timer()
        let visible = true
        let image = 0
        const rendre = () => {
          image = 0
          if (arrete) return
          horloge.update()
          const dt = Math.min(horloge.getDelta(), 0.05)
          mixer.update(dt)
          pivot.rotation.y += (cible - pivot.rotation.y) * Math.min(1, dt * 7)
          if (tete && !reduit) {
            // S'ajoute à l'animation : la tête se tourne un peu vers la souris
            tete.rotation.y += souris.x * 0.35
            tete.rotation.x += souris.y * 0.18
          }
          renderer.render(scene, camera)
          if (visible && !document.hidden && !reduit) image = requestAnimationFrame(rendre)
        }
        const relancer = () => {
          if (!image) image = requestAnimationFrame(rendre)
        }
        const io = new IntersectionObserver(([e]) => {
          visible = !!e?.isIntersecting
          if (visible) relancer()
        })
        io.observe(el)
        const ro = new ResizeObserver(() => {
          cadrer()
          relancer()
        })
        ro.observe(el)
        document.addEventListener("visibilitychange", relancer)
        // En mouvement réduit, on redessine seulement quand le visiteur fait tourner le personnage
        if (reduit) toile.addEventListener("pointermove", relancer)

        cadrer()
        el.appendChild(toile)
        relancer()
        setPret(true)

        nettoyer = () => {
          cancelAnimationFrame(image)
          io.disconnect()
          ro.disconnect()
          document.removeEventListener("visibilitychange", relancer)
          window.removeEventListener("pointermove", fenetre)
          mixer.stopAllAction()
          scene.traverse((o) => {
            const m = o as import("three").Mesh
            if (!m.isMesh) return
            m.geometry.dispose()
            for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
              for (const v of Object.values(mat)) if (v && (v as import("three").Texture).isTexture) (v as import("three").Texture).dispose()
              mat.dispose()
            }
          })
          renderer.dispose()
          toile.remove()
        }
        if (arrete) nettoyer()
      } catch {
        if (!arrete) setEchec(true)
      }
    })()

    return () => {
      arrete = true
      nettoyer()
    }
  }, [src, libelle])

  return (
    <div ref={boite} className={className}>
      {(!pret || echec) && <div className="absolute inset-0">{repli}</div>}
    </div>
  )
}
