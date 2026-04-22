'use client';

import { Suspense, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { ModelViewer } from './ModelViewer';
import { Lighting } from './Lighting';
import { CameraController } from './CameraController';
import { ScrollCamera } from './ScrollCamera';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';
import { CAMERA_KEYFRAMES } from '@/lib/constants';
import type { Scene3DProps } from '@/lib/types';

/**
 * R3F Canvas wrapper that composes the full 3D scene.
 *
 * - mode 'hero': OrbitControls enabled, user can rotate/zoom freely
 * - mode 'storytelling': OrbitControls disabled, camera driven by scroll progress
 *
 * Renders at a reduced pixel ratio on low-end devices.
 * Falls back to a static image with a French error message on failure.
 */
export function Scene3D({
  mode,
  scrollProgress = 0,
  onLoadProgress,
  onLoadComplete,
  onLoadError,
  reducedMotion,
}: Scene3DProps) {
  const { maxPixelRatio } = useDeviceCapability();
  const [hasError, setHasError] = useState(false);

  const handleError = useCallback(
    (error: Error) => {
      setHasError(true);
      onLoadError?.(error);
    },
    [onLoadError],
  );

  // Static fallback when 3D fails to load
  if (hasError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-black/50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hp.jpg"
          alt="Ordinateur Dilitech"
          className="max-h-[60%] max-w-[60%] object-contain opacity-80"
        />
        <p className="absolute bottom-8 text-center text-sm text-white/70">
          L&apos;expérience 3D n&apos;est pas disponible sur votre appareil.
        </p>
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, maxPixelRatio]}
      camera={{ position: [0, 2, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <ModelViewer
          modelPath="/animation.glb"
          onProgress={onLoadProgress}
          onLoaded={onLoadComplete}
          onError={handleError}
        />
      </Suspense>

      <Lighting />

      <CameraController
        enabled={mode === 'hero'}
        minDistance={2}
        maxDistance={10}
        enableDamping
        dampingFactor={0.05}
        target={[0, 0, 0]}
      />

      {mode === 'storytelling' && (
        <ScrollCamera
          scrollProgress={scrollProgress}
          positions={CAMERA_KEYFRAMES}
          reducedMotion={reducedMotion}
        />
      )}
    </Canvas>
  );
}
