'use client';

import { useState, useEffect } from 'react';
import type { DeviceCapability } from '@/lib/types';

/**
 * Detects device memory via navigator.deviceMemory and returns
 * a capability profile used to tune 3D rendering quality.
 *
 * memory < 4 GB  → isLowEnd: true,  maxPixelRatio: 1.5
 * memory ≥ 4 GB  → isLowEnd: false, maxPixelRatio: min(devicePixelRatio, 2)
 * unknown memory → treated as low-end to be safe
 */
export function getDeviceCapability(
  deviceMemory: number | undefined,
  nativePixelRatio: number,
): DeviceCapability {
  if (deviceMemory === undefined || deviceMemory < 4) {
    return { isLowEnd: true, maxPixelRatio: Math.min(nativePixelRatio, 1.5) };
  }
  return { isLowEnd: false, maxPixelRatio: Math.min(nativePixelRatio, 2) };
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    isLowEnd: true,
    maxPixelRatio: 1,
  });

  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const nativeDpr = window.devicePixelRatio ?? 1;
    setCapability(getDeviceCapability(nav.deviceMemory, nativeDpr));
  }, []);

  return capability;
}
