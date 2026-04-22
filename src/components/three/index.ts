import dynamic from 'next/dynamic';
import type { Scene3DProps } from '@/lib/types';

/**
 * Dynamically imported Scene3D — keeps Three.js (~500KB) out of the
 * initial JavaScript bundle. SSR is disabled because R3F requires
 * a browser WebGL context.
 */
export const Scene3DDynamic = dynamic<Scene3DProps>(
  () => import('./Scene3D').then((mod) => mod.Scene3D),
  { ssr: false },
);
