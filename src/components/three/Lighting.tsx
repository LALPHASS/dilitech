'use client';

import { Environment } from '@react-three/drei';

/**
 * Scene lighting setup: ambient fill, directional key light, and
 * Drei Environment for realistic reflections on the 3D model.
 */
export function Lighting() {
  return (
    <>
      {/* Soft ambient fill so no part of the model is fully black */}
      <ambientLight intensity={0.4} />

      {/* Key directional light with subtle shadows */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Environment map for metallic / glossy reflections */}
      <Environment preset="city" />
    </>
  );
}
