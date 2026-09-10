const ORBS = [
  { top: "-8%",  left: "-4%",  size: 700, color: "108,60,225",  opacity: 0.12, dur: "22s",  anim: "orbA" },
  { top: "2%",   right: "-8%", size: 560, color: "46,204,138",  opacity: 0.10, dur: "28s",  anim: "orbB" },
  { top: "45%",  left: "-6%",  size: 480, color: "74,34,176",   opacity: 0.10, dur: "19s",  anim: "orbC" },
  { top: "60%",  right: "4%",  size: 420, color: "108,60,225",  opacity: 0.08, dur: "25s",  anim: "orbA" },
  { top: "25%",  left: "42%",  size: 380, color: "46,204,138",  opacity: 0.07, dur: "32s",  anim: "orbB" },
]

const PARTICLES = [
  { left: "7%",  delay: "0s",   dur: "13s", size: 3, color: "#6C3CE1" },
  { left: "18%", delay: "4s",   dur: "17s", size: 2, color: "#2ECC8A" },
  { left: "30%", delay: "7s",   dur: "12s", size: 4, color: "#6C3CE1" },
  { left: "44%", delay: "1.5s", dur: "15s", size: 2, color: "#2ECC8A" },
  { left: "57%", delay: "5s",   dur: "14s", size: 3, color: "#4A22B0" },
  { left: "68%", delay: "9s",   dur: "11s", size: 2, color: "#6C3CE1" },
  { left: "79%", delay: "2.5s", dur: "16s", size: 3, color: "#2ECC8A" },
  { left: "90%", delay: "6.5s", dur: "13s", size: 2, color: "#6C3CE1" },
  { left: "13%", delay: "11s",  dur: "18s", size: 2, color: "#2ECC8A" },
  { left: "52%", delay: "3s",   dur: "14s", size: 3, color: "#4A22B0" },
]

const SHAPES = [
  // côté gauche
  { top: "8%",   left: "3%",   size: 14, rot: "45deg", dur: "24s", delay: "0s"   },
  { top: "30%",  left: "6%",   size: 10, rot: "20deg", dur: "29s", delay: "4s"   },
  { top: "52%",  left: "4%",   size: 16, rot: "60deg", dur: "21s", delay: "7s"   },
  { top: "72%",  left: "8%",   size: 11, rot: "35deg", dur: "26s", delay: "2s"   },
  { top: "88%",  left: "5%",   size: 9,  rot: "50deg", dur: "33s", delay: "9s"   },
  { top: "19%",  left: "1%",   size: 18, rot: "12deg", dur: "32s", delay: "3s"   },
  { top: "63%",  left: "7%",   size: 12, rot: "38deg", dur: "30s", delay: "1.5s" },
  // côté droit
  { top: "12%",  right: "4%",  size: 13, rot: "30deg", dur: "27s", delay: "1s"   },
  { top: "35%",  right: "6%",  size: 10, rot: "0deg",  dur: "31s", delay: "5s"   },
  { top: "58%",  right: "3%",  size: 17, rot: "55deg", dur: "22s", delay: "8s"   },
  { top: "75%",  right: "7%",  size: 11, rot: "15deg", dur: "28s", delay: "3s"   },
  { top: "92%",  right: "5%",  size: 8,  rot: "45deg", dur: "36s", delay: "6s"   },
  { top: "46%",  right: "2%",  size: 20, rot: "40deg", dur: "23s", delay: "2.5s" },
  { top: "22%",  right: "5%",  size: 14, rot: "52deg", dur: "25s", delay: "6.5s" },
]

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes orbA {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(55px,-45px) scale(1.06); }
          66%      { transform: translate(-35px,55px) scale(0.96); }
        }
        @keyframes orbB {
          0%,100% { transform: translate(0,0) scale(1); }
          50%      { transform: translate(-70px,65px) scale(1.09); }
        }
        @keyframes orbC {
          0%,100% { transform: translate(0,0) scale(1); }
          40%      { transform: translate(45px,70px) scale(0.94); }
          80%      { transform: translate(-50px,-35px) scale(1.04); }
        }
        @keyframes riseUp {
          0%   { transform: translateY(100vh) scale(0.7); opacity: 0; }
          8%   { opacity: 0.7; }
          88%  { opacity: 0.5; }
          100% { transform: translateY(-5vh) scale(1.1); opacity: 0; }
        }
        @keyframes floatShape {
          0%   { transform: translate(0px, 0px)    rotate(var(--shape-rot));                    opacity: 0.55; }
          20%  { transform: translate(12px, -18px) rotate(calc(var(--shape-rot) + 8deg));        opacity: 0.80; }
          40%  { transform: translate(-8px, -30px) rotate(calc(var(--shape-rot) + 18deg));       opacity: 0.95; }
          60%  { transform: translate(-16px,-14px) rotate(calc(var(--shape-rot) + 12deg));       opacity: 0.85; }
          80%  { transform: translate(8px,  -6px)  rotate(calc(var(--shape-rot) + 5deg));        opacity: 0.70; }
          100% { transform: translate(0px,   0px)  rotate(var(--shape-rot));                    opacity: 0.55; }
        }
      `}</style>

      {/* Gradient orbs */}
      {ORBS.map((orb, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top:   "top"   in orb ? orb.top   : undefined,
            left:  "left"  in orb ? orb.left  : undefined,
            right: "right" in orb ? (orb as { right: string }).right : undefined,
            width:  orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${orb.color},${orb.opacity}) 0%, transparent 68%)`,
            animation: `${orb.anim} ${orb.dur} ease-in-out infinite`,
            mixBlendMode: "multiply",
          } as React.CSSProperties}
        />
      ))}

      {/* Dot grid */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(rgba(108,60,225,0.25) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse 90% 90% at 50% 40%, black 0%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 90% at 50% 40%, black 0%, transparent 100%)",
        opacity: 0.22,
        mixBlendMode: "multiply",
      } as React.CSSProperties} />

      {/* Floating shapes */}
      {SHAPES.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top:   "top"   in s ? s.top   : undefined,
            left:  "left"  in s ? s.left  : undefined,
            right: "right" in s ? (s as { right: string }).right : undefined,
            width:  s.size,
            height: s.size,
            border: "2px solid #6C3CE1",
            borderRadius: 2,
            background: "transparent",
            filter: `drop-shadow(0 0 8px #9B6EF5) drop-shadow(0 0 20px #6C3CE1) drop-shadow(0 0 50px #6C3CE1cc) drop-shadow(0 0 80px #9B6EF566)`,
            mixBlendMode: "normal",
            animation: `floatShape ${s.dur} ease-in-out ${s.delay} infinite`,
            ["--shape-rot" as string]: s.rot,
            transform: `rotate(${s.rot})`,
          } as React.CSSProperties}
        />
      ))}

      {/* Rising particles */}
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: -8,
            left: p.left,
            width:  p.size,
            height: p.size,
            borderRadius: "50%",
            background: p.color,
            opacity: 0,
            mixBlendMode: "multiply",
            animation: `riseUp ${p.dur} linear ${p.delay} infinite`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
