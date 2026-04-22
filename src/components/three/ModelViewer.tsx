'use client';

import { useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import type { ModelViewerProps } from '@/lib/types';

/**
 * Loads and renders the 3D computer model (animation.glb) using Drei's useGLTF.
 * Reports loading progress, completion, and errors via callback props.
 */
export function ModelViewer({ modelPath, onProgress, onLoaded, onError }: ModelViewerProps) {
  let scene;

  try {
    // useGLTF handles caching and returns the loaded GLTF scene
    const gltf = useGLTF(modelPath, undefined, undefined, (loader) => {
      // Attach progress listener to the underlying THREE.js loader
      loader.manager.onProgress = (_url, loaded, total) => {
        if (total > 0) {
          onProgress?.(Math.round((loaded / total) * 100));
        }
      };
    });
    scene = gltf.scene;
  } catch (err) {
    // useGLTF throws on load failure — propagate to parent
    useEffect(() => {
      onError?.(err instanceof Error ? err : new Error('Failed to load 3D model'));
    }, [err, onError]);
    return null;
  }

  // Signal load completion once the scene is available
  useEffect(() => {
    if (scene) {
      onLoaded?.();
    }
  }, [scene, onLoaded]);

  if (!scene) return null;

  return <primitive object={scene} dispose={null} />;
}

// Preload the model at module level for early fetch
useGLTF.preload('/animation.glb');
