import { useSyncExternalStore } from 'react';

// Tiny boot signal shared by Preloader and Hero. No context/provider needed.
// `booted` flips to true when the preloader starts leaving.
// The preloader runs on EVERY page load/refresh. The only skip is prefers-reduced-motion.

function initialBooted() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let booted = initialBooted();
const listeners = new Set();

export function markBooted() {
  if (booted) return;
  booted = true;
  listeners.forEach((l) => l());
}

export function useBooted() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => booted,
    () => true
  );
}

export function isBootedNow() {
  return booted;
}
