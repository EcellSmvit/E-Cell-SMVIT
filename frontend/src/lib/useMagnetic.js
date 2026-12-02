import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

/**
 * Magnetic pull: the element drifts toward the pointer while it's within `radius` px.
 * Attach `ref` to a NON-clipped wrapper (clip-path would cut the transform's shadow/outline).
 * Returns motion values to feed a motion.div's `style`.
 */
export function useMagnetic({ radius = 70, strength = 0.28 } = {}) {
  const ref = useRef(null);
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const x = useSpring(tx, { stiffness: 220, damping: 18, mass: 0.5 });
  const y = useSpring(ty, { stiffness: 220, damping: 18, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    let raf = 0;
    const onMove = (e) => {
      if (raf) return; // coalesce to one read/write per frame
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect(); // read happens before any write this frame
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        // distance from the pointer to the nearest edge of the box (0 if inside)
        const ex = Math.max(Math.abs(dx) - r.width / 2, 0);
        const ey = Math.max(Math.abs(dy) - r.height / 2, 0);
        if (Math.hypot(ex, ey) <= radius) {
          tx.set(dx * strength);
          ty.set(dy * strength);
        } else {
          tx.set(0);
          ty.set(0);
        }
      });
    };
    const reset = () => {
      tx.set(0);
      ty.set(0);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', reset);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', reset);
    };
  }, [radius, strength, tx, ty]);

  return { ref, x, y };
}
