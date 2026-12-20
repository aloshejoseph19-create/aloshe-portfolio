import { useEffect, useState } from 'react';

/**
 * Returns true only on devices with a precision pointer and hover capability
 * (desktop/laptop), preventing unnecessary mouse-tracking listeners on touch screens.
 */
export function usePointerFine(): boolean {
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFine(media.matches);
    update();

    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return isFine;
}
