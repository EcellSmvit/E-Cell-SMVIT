import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

// Mouse-only: skip on touch devices entirely (no listeners, no DOM).
const FINE_POINTER = '(hover: hover) and (pointer: fine)';

const INTERACTIVE = 'a, button, [role="button"], summary, input, textarea, select, label[for]';
const CARD = '[data-cursor="card"], article';

// Target -> reticle state. Order matters: first match wins.
function classify(el) {
  if (!el || !el.closest) return { mode: 'idle', label: '' };
  // [data-cursor-label] marks a primary CTA: it switches the ring to its large outline form.
  const cta = el.closest('[data-cursor-label]');
  if (cta) return { mode: 'action', label: '' };
  const link = el.closest(INTERACTIVE);
  if (link) return { mode: 'link', label: '' };
  if (el.closest(CARD)) return { mode: 'card', label: '' };
  if (el.closest('p, h1, h2, h3, li')) return { mode: 'text', label: '' };
  return { mode: 'idle', label: '' };
}

// size of the ring (px) and fill per mode
const RING = {
  idle: { size: 34, fill: 0, dot: 1 },
  text: { size: 8, fill: 0, dot: 0 }, // collapses to a point over text so it never covers it
  link: { size: 52, fill: 0.08, dot: 1 },
  card: { size: 44, fill: 0, dot: 1 },
  // Outline only: a solid white fill under `difference` turns the gold CTA blue.
  action: { size: 64, fill: 0, dot: 0 },
};

function pad(n, w = 4) {
  return String(Math.max(0, Math.round(n))).padStart(w, '0');
}

export default function Cursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState({ mode: 'idle', label: '' });
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const coordRef = useRef(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // Ring trails the pointer; the dot is 1:1. Reduced motion = no lag.
  const spring = reduced ? { stiffness: 1000, damping: 100 } : { stiffness: 260, damping: 28, mass: 0.6 };
  const rx = useSpring(x, spring);
  const ry = useSpring(y, spring);

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER);
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let lastKey = '';
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      // Coordinates written straight to the DOM node: zero React renders on move.
      if (coordRef.current) {
        coordRef.current.textContent = `X ${pad(e.clientX)}  Y ${pad(e.clientY)}`;
      }
      setVisible((v) => (v ? v : true));
    };

    // Event delegation: one listener, classify only when the hovered element changes.
    const onOver = (e) => {
      const next = classify(e.target);
      const key = next.mode + '|' + next.label;
      if (key !== lastKey) {
        lastKey = key;
        setState(next);
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const cfg = RING[state.mode] ?? RING.idle;
  const size = pressed ? cfg.size * 0.82 : cfg.size;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] mix-blend-difference"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 200ms' }}
    >
      {/* Ring (spring-trailed) */}
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className="rounded-full border-solid border-white"
          style={{ translateX: '-50%', translateY: '-50%' }}
          animate={{
            width: size,
            height: size,
            // 1px renders as ~0.8px at fractional DPR and vanishes under `difference` on bright
            // backgrounds (the gold CTA). The CTA ring is thicker so it always reads.
            borderWidth: state.mode === 'action' ? 2 : 1.25,
            backgroundColor: `rgba(255,255,255,${cfg.fill})`,
          }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />

        {/* Corner ticks echo the page's ┌ ┐ marks; hidden once the ring fills */}
        <motion.span
          className="absolute font-mono text-[9px] leading-none text-white"
          style={{ left: 0, top: 0 }}
          animate={{ opacity: state.mode === 'action' ? 0 : 1, x: size / 2 + 6, y: -size / 2 - 4 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        >
          <span ref={coordRef} className="whitespace-pre tracking-[0.18em]" />
        </motion.span>
      </motion.div>

      {/* Dot (1:1 with the pointer) */}
      <motion.div
        className="absolute left-0 top-0 h-1 w-1 rounded-full bg-white"
        style={{ x, y, translateX: '-50%', translateY: '-50%', opacity: cfg.dot }}
      />
    </div>
  );
}
