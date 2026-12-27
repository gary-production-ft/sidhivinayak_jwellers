"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PrototypeRingMeshProps {
  autoRotate?: boolean;
  rotationSpeed?: number;
}

/**
 * EXPLICIT PROTOTYPE ASSET (Replaceable with Blender GLB via useGLTF)
 * Crafted with physically based metallic gold & faceted diamond-like crown
 * so the 3D scene is immediately presentable until the client's .glb is supplied.
 */
export function PrototypeRingMesh({
  autoRotate = true,
  rotationSpeed = 0.18,
}: PrototypeRingMeshProps) {
  const groupRef = useRef<THREE.Group>(null);

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#D4AF6A"),
        metalness: 0.96,
        roughness: 0.14,
        envMapIntensity: 1.6,
      }),
    []
  );

  const diamondMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#F8FAFC"),
        metalness: 0.05,
        roughness: 0.02,
        transmission: 0.92,
        ior: 2.417,
        thickness: 0.8,
        reflectivity: 1,
        envMapIntensity: 2.4,
      }),
    []
  );

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.28, 0.4, 0]}>
      {/* Ring band */}
      <mesh material={goldMaterial} castShadow receiveShadow>
        <torusGeometry args={[1.05, 0.11, 32, 96]} />
      </mesh>

      {/* Gallery / Cathedral shoulders */}
      <mesh
        position={[0, 1.08, 0]}
        material={goldMaterial}
        castShadow
      >
        <cylinderGeometry args={[0.22, 0.14, 0.24, 24]} />
      </mesh>

      {/* Four prongs */}
      {[
        [0.18, 1.24, 0.18],
        [-0.18, 1.24, 0.18],
        [0.18, 1.24, -0.18],
        [-0.18, 1.24, -0.18],
      ].map(([x, y, z], idx) => (
        <mesh
          key={idx}
          position={[x, y, z]}
          material={goldMaterial}
          castShadow
        >
          <cylinderGeometry args={[0.025, 0.03, 0.28, 12]} />
        </mesh>
      ))}

      {/* Faceted centre stone */}
      <mesh
        position={[0, 1.32, 0]}
        rotation={[Math.PI / 4, 0, 0]}
        material={diamondMaterial}
        castShadow
      >
        <octahedronGeometry args={[0.34, 1]} />
      </mesh>
    </group>
  );
}
