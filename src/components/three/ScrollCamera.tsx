'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { Vector3 } from 'three';
import gsap from 'gsap';
import type { ScrollCameraProps } from '@/lib/types';
import type { CameraKeyframe } from '@/lib/types';

/**
 * Finds the two keyframes surrounding the given scroll progress
 * and returns the interpolation factor between them.
 */
function findKeyframeSegment(
  progress: number,
  keyframes: CameraKeyframe[],
): { from: CameraKeyframe; to: CameraKeyframe; t: number } {
  // Clamp progress to [0, 1]
  const p = Math.min(1, Math.max(0, progress));

  // Find the segment the progress falls into
  for (let i = 0; i < keyframes.length - 1; i++) {
    const from = keyframes[i];
    const to = keyframes[i + 1];
    if (p >= from.scrollAt && p <= to.scrollAt) {
      const range = to.scrollAt - from.scrollAt;
      const t = range === 0 ? 0 : (p - from.scrollAt) / range;
      return { from, to, t };
    }
  }

  // Fallback: clamp to last keyframe
  const last = keyframes[keyframes.length - 1];
  return { from: last, to: last, t: 0 };
}

/**
 * Interpolates camera position and lookAt based on scroll progress (0-1)
 * using GSAP utilities against the provided keyframe positions.
 * When reducedMotion is true, the camera jumps directly to the target
 * position without smooth interpolation.
 */
export function ScrollCamera({ scrollProgress, positions, reducedMotion }: ScrollCameraProps) {
  const { camera } = useThree();
  const lookAtTarget = useRef(new Vector3());

  useFrame(() => {
    if (positions.length < 2) return;

    const { from, to, t } = findKeyframeSegment(scrollProgress, positions);

    // Interpolate position components using GSAP utility
    const interpX = gsap.utils.interpolate(from.position[0], to.position[0], t);
    const interpY = gsap.utils.interpolate(from.position[1], to.position[1], t);
    const interpZ = gsap.utils.interpolate(from.position[2], to.position[2], t);

    // Interpolate lookAt target
    const lookX = gsap.utils.interpolate(from.lookAt[0], to.lookAt[0], t);
    const lookY = gsap.utils.interpolate(from.lookAt[1], to.lookAt[1], t);
    const lookZ = gsap.utils.interpolate(from.lookAt[2], to.lookAt[2], t);

    if (reducedMotion) {
      // Jump directly — no smooth lerp
      camera.position.set(interpX, interpY, interpZ);
    } else {
      // Smooth lerp toward the interpolated target
      camera.position.lerp(new Vector3(interpX, interpY, interpZ), 0.1);
    }

    lookAtTarget.current.set(lookX, lookY, lookZ);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}

// Export for testing
export { findKeyframeSegment };
