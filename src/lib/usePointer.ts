import { useEffect, useRef } from 'react';

export interface NormalizedPointer {
  x: number;
  y: number;
}

/**
 * Suit la souris au niveau global, normalisée entre -1 et 1.
 * Utilisable même quand le canvas 3D n'intercepte pas les événements.
 */
export function usePointer() {
  const pointer = useRef<NormalizedPointer>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return pointer;
}
