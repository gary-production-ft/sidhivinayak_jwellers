"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface PrototypeRingMeshProps {
  autoRotate?: boolean;
  rotationSpeed?: number;
  enablePointerTilt?: boolean;
  enableScrollMotion?: boolean;
  scale?: number;
}

/**
 * Refined 3D Solitaire Ring (Replaceable with client's Blender GLB).
 * Features a sculpted cathedral band, gallery basket, 4-prong setting,
 * and a sharp multi-faceted brilliant-cut diamond.
 */
export function PrototypeRingMesh({
  autoRotate = true,
  rotationSpeed = 0.22,
  enablePointerTilt = false,
  enableScrollMotion = false,
  scale = 0.78,
}: PrototypeRingMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const metricsRef = useRef({ heroHeight: 800, isNarrow: false });

  useEffect(() => {
    const updateMetrics = () => {
      metricsRef.current = {
        heroHeight: Math.max(window.innerHeight * 0.88, 480),
        isNarrow: window.innerWidth < 768,
      };
    };
    updateMetrics();
    window.addEventListener("resize", updateMetrics, { passive: true });
    window.addEventListener("orientationchange", updateMetrics, { passive: true });
    return () => {
      window.removeEventListener("resize", updateMetrics);
      window.removeEventListener("orientationchange", updateMetrics);
    };
  }, []);

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#DFB973"),
        metalness: 0.98,
        roughness: 0.12,
        envMapIntensity: 1.85,
      }),
    []
  );

  const diamondMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#FFFFFF"),
        metalness: 0.0,
        roughness: 0.02,
        transmission: 0.94,
        ior: 2.417,
        thickness: 1.1,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        flatShading: true,
        envMapIntensity: 2.8,
      }),
    []
  );

  const diamondGeometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0.0, -0.32),
      new THREE.Vector2(0.36, 0.02),
      new THREE.Vector2(0.36, 0.05),
      new THREE.Vector2(0.22, 0.16),
      new THREE.Vector2(0.0, 0.16),
    ];
    const geo = new THREE.LatheGeometry(points, 16);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);

    if (autoRotate) {
      group.rotation.y += dt * rotationSpeed;
    }

    if (enablePointerTilt) {
      const targetX = 0.24 + pointer.y * 0.14;
      const targetZ = -pointer.x * 0.12;
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 5, dt);
      group.rotation.z = THREE.MathUtils.damp(group.rotation.z, targetZ, 5, dt);
    }

    if (enableScrollMotion && typeof window !== "undefined") {
      const { heroHeight, isNarrow } = metricsRef.current;
      const progress = THREE.MathUtils.clamp(window.scrollY / heroHeight, 0, 1);

      const maxTravelX = isNarrow ? 0.38 : 0.85;
      const targetPosX = -maxTravelX + progress * (maxTravelX * 2);
      const targetPosY = -0.15 - Math.sin(progress * Math.PI) * 0.22;
      const targetScale = scale * (1 - progress * 0.12);

      if (!autoRotate) {
        const targetRotY = 0.45 + progress * Math.PI * 1.5;
        group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 6, dt);
      }
      group.position.x = THREE.MathUtils.damp(group.position.x, targetPosX, 6, dt);
      group.position.y = THREE.MathUtils.damp(group.position.y, targetPosY, 6, dt);
      const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 6, dt);
      group.scale.setScalar(nextScale);
    }
  });

  return (
    <group
      ref={groupRef}
      scale={scale}
      position={[0, -0.15, 0]}
      rotation={[0.24, 0.45, 0]}
    >
      <mesh material={goldMaterial} castShadow receiveShadow>
        <torusGeometry args={[1.05, 0.105, 40, 120]} />
      </mesh>

      <mesh position={[0, 1.04, 0]} material={goldMaterial} castShadow>
        <cylinderGeometry args={[0.24, 0.15, 0.22, 32]} />
      </mesh>

      <mesh
        position={[0, 1.15, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={goldMaterial}
        castShadow
      >
        <torusGeometry args={[0.24, 0.024, 16, 48]} />
      </mesh>

      {[
        [0.2, 1.24, 0.2],
        [-0.2, 1.24, 0.2],
        [0.2, 1.24, -0.2],
        [-0.2, 1.24, -0.2],
      ].map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh material={goldMaterial} castShadow>
            <cylinderGeometry args={[0.024, 0.032, 0.26, 16]} />
          </mesh>
          <mesh position={[0, 0.13, 0]} material={goldMaterial}>
            <sphereGeometry args={[0.028, 12, 12]} />
          </mesh>
        </group>
      ))}

      <mesh
        position={[0, 1.32, 0]}
        geometry={diamondGeometry}
        material={diamondMaterial}
        castShadow
      />
    </group>
  );
}
