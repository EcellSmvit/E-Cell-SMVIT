import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { isBootedNow, markBooted } from '../../lib/boot';
import { eventConfig } from '../../data/eventData';

const HARD_CAP_MS = 1500; // never block the page longer than this
const MIN_SHOW_MS = 700; // avoid a flash if everything is already cached

function shouldSkip() {
  return isBootedNow(); // true only for prefers-reduced-motion
}

export default function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldSkip());

  useEffect(() => {
    if (!visible) return undefined;

    // Lock scroll while the cover is up so the page doesn't move underneath it.
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      // Hero entrance starts now, in step with the iris opening.
      markBooted();
      setVisible(false);
    };

    const started = performance.now();
    // Gate on the script wordmark font (Caveat Brush) being ready, not an image —
    // the Hero no longer renders any raster art.
    const ready = document.fonts?.ready ?? Promise.resolve();
    const cap = new Promise((r) => setTimeout(r, HARD_CAP_MS));

    // Whichever comes first: real assets ready, or the hard cap. Then honour the minimum.
    Promise.race([ready, cap]).then(() => {
      const wait = Math.max(0, MIN_SHOW_MS - (performance.now() - started));
      setTimeout(finish, wait);
    });

    return () => {
      done = true; // StrictMode double-invoke / unmount: don't set state afterwards
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Restore scroll as soon as the cover starts leaving.
  useEffect(() => {
    if (!visible) document.documentElement.style.overflow = '';
  }, [visible]);

  if (reduced && visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-label={`${eventConfig.ui.preloader.label} ${eventConfig.name}`}
          className="fixed inset-0 z-[1]00 flex items-center justify-center bg-[#030305]"
          initial={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={{
            // Iris: the cover shrinks to nothing, revealing the hero beneath.
            clipPath: 'circle(0% at 50% 50%)',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] bg-[length:24px_24px]" />

          <div className="relative flex flex-col items-center">
            {/* Orbit ring + star */}
            <div className="relative h-28 w-28">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="50" cy="50" r="46" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="0.6" strokeDasharray="1.5 3" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  pathLength={1}
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: HARD_CAP_MS / 1000 - 0.3, ease: 'easeOut' }}
                  style={{ transformOrigin: '50% 50%' }}
                />
              </svg>
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center text-3xl text-violet-300"
                animate={{ scale: [1, 1.15, 1], rotate: [0, 45, 90] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                ✦
              </motion.span>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mt-6 font-mono text-[10px] tracking-[0.45em] text-white/60 uppercase"
            >
              {eventConfig.name}&nbsp;&bull;&nbsp;{eventConfig.ui.preloader.status}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
