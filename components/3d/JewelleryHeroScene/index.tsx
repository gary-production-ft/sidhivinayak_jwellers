"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows, Float } from "@react-three/drei";
import { Pause, Play } from "lucide-react";
import { PrototypeRingMesh } from "../PrototypeRingMesh";
import { LoadingFallback } from "../LoadingFallback";

export function JewelleryHeroScene() {
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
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
    <div className="relative h-full w-full">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.8, 4.4], fov: 36 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            if (!gl.getContext()) setWebglError(true);
          }}
        >
          <color attach="background" args={["#090A0C"]} />
          <fog attach="fog" args={["#090A0C", 5, 14]} />

          <ambientLight intensity={0.35} />
          <spotLight
            position={[4, 6, 4]}
            angle={0.35}
            penumbra={0.8}
            intensity={2.2}
            color="#E4C98F"
            castShadow
          />
          <spotLight
            position={[-4, 3, -2]}
            angle={0.45}
            penumbra={1}
            intensity={1.1}
            color="#F2EBDD"
          />

          <Environment preset="studio" />

          <Float
            speed={reducedMotion || isPaused ? 0 : 1.2}
            rotationIntensity={reducedMotion || isPaused ? 0 : 0.15}
            floatIntensity={reducedMotion || isPaused ? 0 : 0.25}
          >
            <PrototypeRingMesh
              autoRotate={!isPaused && !reducedMotion}
              rotationSpeed={0.16}
            />
          </Float>

          <ContactShadows
            position={[0, -1.45, 0]}
            opacity={0.55}
            scale={8}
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
