"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrbitControls,
  ContactShadows,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import { GlbModelMesh } from "../GlbModelMesh";
import { LoadingFallback } from "../LoadingFallback";

interface JewelleryModelViewerProps {
  productName: string;
  fallbackImage: string;
  glbModelUrl: string;
}

export function JewelleryModelViewer({
  productName,
  fallbackImage,
  glbModelUrl,
}: JewelleryModelViewerProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleReset = () => {
    controlsRef.current?.reset();
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-[380px] w-full touch-none overflow-hidden rounded-sm border border-white/10 bg-obsidian sm:h-[520px]"
    >
      <Suspense
        fallback={
          <LoadingFallback
            imageSrc={fallbackImage}
            alt={productName}
            label="Loading Interactive 3D Viewer…"
          />
        }
      >
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.7, 4.1], fov: 35 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#090A0C"]} />
          <ambientLight intensity={0.35} />
          <spotLight
            position={[4, 6, 4]}
            angle={0.38}
            penumbra={0.85}
            intensity={2.4}
            color="#E4C98F"
          />
          <spotLight
            position={[-4, 3, -3]}
            angle={0.45}
            penumbra={1}
            intensity={1.2}
            color="#F2EBDD"
          />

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

          <GlbModelMesh url={glbModelUrl} />

          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={0.5}
            scale={7}
            blur={2.2}
            far={4}
          />

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={2.4}
            maxDistance={6.5}
            enableDamping
            dampingFactor={0.06}
          />
        </Canvas>
      </Suspense>

      <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-sm bg-obsidian/70 px-3 py-1.5 text-[11px] tracking-[0.2em] text-secondary uppercase backdrop-blur-md">
        Drag to rotate · Scroll to zoom
      </div>

      <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset 3D camera"
          className="showroom-glass flex h-11 w-11 items-center justify-center rounded-sm text-ivory transition hover:border-gold-antique/50"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          className="showroom-glass flex h-11 w-11 items-center justify-center rounded-sm text-ivory transition hover:border-gold-antique/50"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
