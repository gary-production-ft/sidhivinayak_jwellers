"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows, Float } from "@react-three/drei";
import { Pause, Play } from "lucide-react";
import { PrototypeRingMesh } from "../PrototypeRingMesh";
import { LoadingFallback } from "../LoadingFallback";

export function JewelleryHeroScene({ isVisible = true }: { isVisible?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [inView, setInView] = useState(true);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Pause 3D render loop when hero is scrolled off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (webglError) {
    return (
      <LoadingFallback
        imageSrc="/images/product-ring-1.svg"
        alt="Aurelia Solitaire Ring"
        label="Showroom Preview"
      />
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          shadows
          frameloop={inView && isVisible ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.75, 4.3], fov: 35 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            if (!gl.getContext()) setWebglError(true);
          }}
        >
          <color attach="background" args={["#090A0C"]} />
          <fog attach="fog" args={["#090A0C", 5.5, 14]} />

          <ambientLight intensity={0.28} />
          <spotLight
            position={[4, 6, 4]}
            angle={0.35}
            penumbra={0.85}
            intensity={2.4}
            color="#E4C98F"
            castShadow
          />
          <spotLight
            position={[-4, 3, -2]}
            angle={0.45}
            penumbra={1}
            intensity={1.2}
            color="#F2EBDD"
          />

          {/* Procedural studio softbox environment (zero external HDRI fetch) */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer
                form="rect"
                intensity={2.5}
                color="#FFF5E1"
                position={[0, 5, -2]}
                scale={[8, 4, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#E4C98F"
                position={[-5, 2, 2]}
                scale={[6, 3, 1]}
              />
              <Lightformer
                form="ring"
                intensity={1.4}
                color="#FFFFFF"
                position={[4, 1, 3]}
                scale={3}
              />
            </group>
          </Environment>

          <Float
            speed={reducedMotion || isPaused ? 0 : 1.1}
            rotationIntensity={reducedMotion || isPaused ? 0 : 0.12}
            floatIntensity={reducedMotion || isPaused ? 0 : 0.2}
          >
            <PrototypeRingMesh
              autoRotate={!isPaused && !reducedMotion}
              rotationSpeed={0.2}
              enablePointerTilt={!reducedMotion}
              enableScrollMotion={!reducedMotion}
              scale={0.76}
            />
          </Float>

          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={0.55}
            scale={7}
            blur={2.4}
            far={4}
            color="#000000"
          />
        </Canvas>
      </Suspense>

      <button
        type="button"
        onClick={() => setIsPaused((p) => !p)}
        aria-label={isPaused ? "Resume 3D rotation" : "Pause 3D rotation"}
        className="showroom-glass absolute right-5 bottom-5 z-20 flex h-11 items-center gap-2 rounded-sm px-4 text-xs tracking-[0.18em] text-ivory uppercase transition hover:border-gold-antique/50"
      >
        {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        <span>{isPaused ? "Resume" : "Pause"}</span>
      </button>
    </div>
  );
}
