"use client";

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// --- Main Hero Component ---
export const WovenLightHero = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Inter:wght@400&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden" style={{ background: "#ffffff" }}>
      <style>{`
        @keyframes liquid-flow {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes liquid-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        .headline-liquid {
          background: linear-gradient(90deg,
            #16113A 0%,
            #4A22B0 22%,
            #6C3CE1 38%,
            #9B6EF5 50%,
            #6C3CE1 62%,
            #4A22B0 78%,
            #16113A 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: liquid-flow 6s linear infinite, liquid-float 5s ease-in-out infinite 2.4s;
        }
      `}</style>

      <WovenCanvas />
      <HeroNav />

      <div className="relative z-10 flex items-center justify-center w-full px-4">
        <motion.h1
          className="text-6xl md:text-8xl headline-liquid text-center"
          style={{ fontFamily: "'Playfair Display', serif" }}
          initial={{ opacity: 0, y: 56, filter: 'blur(22px)', scale: 0.96 }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
          transition={{ delay: 0.5, duration: 1.9, ease: [0.16, 1, 0.3, 1] }}
        >
          Qui sommes-nous ?
        </motion.h1>
      </div>
    </div>
  );
};

// --- Navigation Component ---
const HeroNav = () => {
    return (
        <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1, duration: 1 } }}
            className="absolute top-0 left-0 right-0 z-20 p-6"
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold" style={{ color: "#6C3CE1" }}>⎎</span>
                    <span className="text-xl font-bold" style={{ fontFamily: "'Inter', sans-serif", color: "#16113A" }}>firmsup</span>
                </div>
            </div>
        </motion.nav>
    );
};

// --- Three.js Canvas Component ---
const WovenCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();
    const brandViolet = new THREE.Color("#6C3CE1");

    // Liquid droplet sprite - glossy sphere with specular highlight + rim
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 128;
    spriteCanvas.height = 128;
    const sCtx = spriteCanvas.getContext('2d')!;
    const cx = 64, cy = 64, r = 44;

    // 1. Outer soft wet halo
    const halo = sCtx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.45);
    halo.addColorStop(0,   'rgba(255,255,255,0.08)');
    halo.addColorStop(1,   'rgba(255,255,255,0)');
    sCtx.fillStyle = halo;
    sCtx.fillRect(0, 0, 128, 128);

    // 2. Main droplet body - deep violet body, lighter inside
    const body = sCtx.createRadialGradient(cx + 6, cy + 8, 0, cx, cy, r);
    body.addColorStop(0,    'rgba(255,255,255,0.55)');  // translucent lit center
    body.addColorStop(0.35, 'rgba(200,170,255,0.70)');  // light violet
    body.addColorStop(0.72, 'rgba(108,60,225,0.50)');   // brand violet body
    body.addColorStop(0.90, 'rgba(74,34,176,0.30)');    // deep rim
    body.addColorStop(1,    'rgba(74,34,176,0.00)');
    sCtx.beginPath();
    sCtx.arc(cx, cy, r, 0, Math.PI * 2);
    sCtx.fillStyle = body;
    sCtx.fill();

    // 3. Rim light - thin bright ring at the edge (back-lit liquid look)
    const rim = sCtx.createRadialGradient(cx, cy, r * 0.75, cx, cy, r);
    rim.addColorStop(0,   'rgba(255,255,255,0)');
    rim.addColorStop(0.8, 'rgba(255,255,255,0.10)');
    rim.addColorStop(1,   'rgba(255,255,255,0.38)');
    sCtx.beginPath();
    sCtx.arc(cx, cy, r, 0, Math.PI * 2);
    sCtx.fillStyle = rim;
    sCtx.fill();

    // 4. Specular highlight - small bright ellipse, offset top-left
    sCtx.save();
    sCtx.translate(cx - 14, cy - 16);
    sCtx.rotate(-0.35);
    const spec = sCtx.createRadialGradient(0, 0, 0, 0, 0, 13);
    spec.addColorStop(0,   'rgba(255,255,255,1.0)');
    spec.addColorStop(0.45,'rgba(255,255,255,0.55)');
    spec.addColorStop(1,   'rgba(255,255,255,0.0)');
    sCtx.beginPath();
    sCtx.ellipse(0, 0, 11, 7, 0, 0, Math.PI * 2);
    sCtx.fillStyle = spec;
    sCtx.fill();
    sCtx.restore();

    // 5. Tiny secondary specular - micro glint, bottom-right
    const glint = sCtx.createRadialGradient(cx + 18, cy + 20, 0, cx + 18, cy + 20, 5);
    glint.addColorStop(0, 'rgba(255,255,255,0.5)');
    glint.addColorStop(1, 'rgba(255,255,255,0)');
    sCtx.beginPath();
    sCtx.arc(cx + 18, cy + 20, 5, 0, Math.PI * 2);
    sCtx.fillStyle = glint;
    sCtx.fill();

    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    // --- Logo shape: 4 rounded squares (2×2 grid), matching the Firmsup SVG logo ---
    // Logo viewBox: 28×28. Each square: 12×12, rx=3. Gap: 4px. Bottom-right = green.
    const logoSquares = [
      { ox: 0,  oy: 0,  color: brandViolet },
      { ox: 16, oy: 0,  color: brandViolet },
      { ox: 0,  oy: 16, color: brandViolet },
      { ox: 16, oy: 16, color: new THREE.Color("#2ECC8A") },
    ];
    const sqSize = 12, sqRx = 3;
    const logoScale = 3.6 / 28; // map 28-unit viewBox → ~3.6 three.js units

    // Returns true if (px, py) lies inside a rounded rect (coords relative to rect top-left)
    const inRR = (px: number, py: number) => {
      if (px < 0 || px > sqSize || py < 0 || py > sqSize) return false;
      const inCornerX = px < sqRx || px > sqSize - sqRx;
      const inCornerY = py < sqRx || py > sqSize - sqRx;
      if (inCornerX && inCornerY) {
        const cx = px < sqRx ? sqRx : sqSize - sqRx;
        const cy = py < sqRx ? sqRx : sqSize - sqRx;
        return Math.hypot(px - cx, py - cy) <= sqRx;
      }
      return true;
    };

    const particleCount = 48000;
    const positions      = new Float32Array(particleCount * 3);
    const origPositions  = new Float32Array(particleCount * 3);
    const colors         = new Float32Array(particleCount * 3);
    const velocities     = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const sq = logoSquares[Math.floor(Math.random() * 4)]!; // index toujours dans [0,3]
      let lx: number, ly: number;
      // Rejection-sample within the rounded square
      do {
        lx = sq.ox + Math.random() * sqSize;
        ly = sq.oy + Math.random() * sqSize;
      } while (!inRR(lx - sq.ox, ly - sq.oy));

      // Map to 3D (center, flip Y)
      const x = (lx - 14) * logoScale;
      const y = -(ly - 14) * logoScale;
      const z = (Math.random() - 0.5) * 0.28; // slight depth

      positions[i * 3]     = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      origPositions[i * 3]     = x;
      origPositions[i * 3 + 1] = y;
      origPositions[i * 3 + 2] = z;

      colors[i * 3]     = sq.color.r;
      colors[i * 3 + 1] = sq.color.g;
      colors[i * 3 + 2] = sq.color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size:         0.055,
      map:          spriteTexture,
      vertexColors: true,
      blending:     THREE.NormalBlending,
      transparent:  true,
      opacity:      0.80,
      depthWrite:   false,
      alphaTest:    0.003,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Rotation state: base (auto) + interactive offset
    let isHovered  = false;
    let baseRotY   = 0;
    let offsetRotY = 0;
    let offsetRotX = 0;
    let targetRotY = 0;
    let targetRotX = 0;

    // Stored mouse-local position - updated in mousemove, consumed in animate
    let storedMouseLocal: THREE.Vector3 | null = null;
    const tempIntersect2 = new THREE.Vector3();
    const raycaster2     = new THREE.Raycaster();
    const logoPlane2     = new THREE.Plane();

    const handleMouseMove = (e: MouseEvent) => {
      const mx =  (e.clientX / window.innerWidth)  * 2 - 1;
      const my = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.set(mx, my);

      // Project cursor onto the logo plane (z=0 in logo local space)
      raycaster2.setFromCamera(mouse, camera);
      const logoNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(points.quaternion);
      logoPlane2.setFromNormalAndCoplanarPoint(logoNormal, new THREE.Vector3(0, 0, 0));

      if (raycaster2.ray.intersectPlane(logoPlane2, tempIntersect2)) {
        const ml = points.worldToLocal(tempIntersect2.clone());
        // Convert local 3D coords back to logo space (0-28) and check if inside a square
        const lx = ml.x / logoScale + 14;
        const ly = -ml.y / logoScale + 14;
        const overLogo =
          inRR(lx,      ly)      ||  // square top-left
          inRR(lx - 16, ly)      ||  // square top-right
          inRR(lx,      ly - 16) ||  // square bottom-left
          inRR(lx - 16, ly - 16);    // square bottom-right

        if (overLogo) {
          isHovered      = true;
          storedMouseLocal = ml;
          targetRotY     =  mouse.x * 1.1;
          targetRotX     = -mouse.y * 0.55;
        } else {
          isHovered        = false;
          storedMouseLocal = null;
        }
      } else {
        isHovered        = false;
        storedMouseLocal = null;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animFrameId: number;
    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const breathe = 1 + 0.04 * Math.sin(t * 0.55);

      // Use intersection already computed in the mousemove handler
      const mouseLocal = storedMouseLocal;

      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3, iy = ix + 1, iz = ix + 2;

        const cur  = new THREE.Vector3(positions[ix],     positions[iy],     positions[iz]);
        const orig = new THREE.Vector3(origPositions[ix], origPositions[iy], origPositions[iz]);
        const vel  = new THREE.Vector3(velocities[ix],    velocities[iy],    velocities[iz]);

        // Particle repulsion - only particles the cursor physically passes over (tight radius)
        if (mouseLocal) {
          const d = cur.distanceTo(mouseLocal);
          if (d < 0.18) {
            const f = (0.18 - d) * 0.04;
            vel.add(new THREE.Vector3().subVectors(cur, mouseLocal).normalize().multiplyScalar(f));
          }
        }

        // Return to breathing rest position
        const rest = orig.clone().multiplyScalar(breathe);
        vel.add(new THREE.Vector3().subVectors(rest, cur).multiplyScalar(0.0015));
        vel.multiplyScalar(0.94);

        positions[ix] = (positions[ix] ?? 0) + vel.x;
        positions[iy] = (positions[iy] ?? 0) + vel.y;
        positions[iz] = (positions[iz] ?? 0) + vel.z;
        velocities[ix] = vel.x;
        velocities[iy] = vel.y;
        velocities[iz] = vel.z;
      }
      if (geometry.attributes.position) geometry.attributes.position.needsUpdate = true;

      if (isHovered) {
        // Hover: follow cursor in Y/X, let Z spin continue underneath
        offsetRotY += (targetRotY - offsetRotY) * 0.06;
        offsetRotX += (targetRotX - offsetRotX) * 0.06;
      } else {
        // Decay hover offsets back to zero
        offsetRotY *= 0.97;
        offsetRotX *= 0.97;
      }
      // Continuous circular spin on Z (clockwise - same as footer/pricing logo)
      baseRotY  -= 0.003;
      points.rotation.z = baseRotY;
      points.rotation.y = offsetRotY;
      points.rotation.x = offsetRotX;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const currentMount = mountRef.current;
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      currentMount?.removeChild(renderer.domElement);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      spriteTexture.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-none" />;
};
