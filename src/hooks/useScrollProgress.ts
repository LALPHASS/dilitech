'use client';

import { useState, useEffect, type RefObject } from 'react';

/**
 * Returns a normalized 0-1 scroll progress for the referenced element.
 * 0 = element top is at the bottom of the viewport,
 * 1 = element bottom is at the top of the viewport.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // total travel = element height + viewport height
      const total = rect.height + windowHeight;
      // how far the element has scrolled through the viewport
      const scrolled = windowHeight - rect.top;
      setProgress(Math.min(1, Math.max(0, scrolled / total)));
    };

    onScroll(); // initial calculation
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref]);

  return progress;
}
