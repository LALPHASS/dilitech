'use client';

import { OrbitControls } from '@react-three/drei';
import { Vector3 } from 'three';
import type { CameraControllerProps } from '@/lib/types';

/**
 * Wraps Drei OrbitControls with configurable distance limits, damping,
 * and an enable/disable toggle. Supports both mouse and touch input natively.
 */
export function CameraController({
  enabled,
  minDistance,
  maxDistance,
  enableDamping,
  dampingFactor,
  target,
}: CameraControllerProps) {
  return (
    <OrbitControls
      enabled={enabled}
      minDistance={minDistance}
      maxDistance={maxDistance}
      enableDamping={enableDamping}
      dampingFactor={dampingFactor}
      target={new Vector3(...target)}
      // Enable both mouse and touch input
      enableRotate={enabled}
      enableZoom={enabled}
      enablePan={false}
      // Smooth transitions via damping
      makeDefault
    />
  );
}
