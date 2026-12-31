"use client";

import { Center, useGLTF } from "@react-three/drei";

interface GlbModelMeshProps {
  url: string;
}

export function GlbModelMesh({ url }: GlbModelMeshProps) {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}
