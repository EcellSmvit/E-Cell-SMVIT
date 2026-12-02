import React, { useMemo } from 'react';
import Galaxy from './Galaxy.jsx';
import StarField from './StarField.jsx';
import { useBooted } from '../../lib/boot.js';

// Galaxy (ported from the Stockroom app) is a WebGL2 shader. Where WebGL2 is unavailable
// (old GPU, remote desktop, blocked by policy) it renders nothing, so fall back to the
// canvas-2D StarField and the page is never an empty black box.
function hasWebGL2() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

// Phones: the shader runs per pixel every frame, so cap resolution and layer count there.
const isSmall = () => window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;

// Mostly white with a few violet/blue stars so the field matches the poster palette.
const STAR_COLORS = ['#ffffff', '#ffffff', '#ddd6fe', '#a5c8ff'];

export default function SpaceBackdrop() {
  const webgl = useMemo(hasWebGL2, []);
  const small = useMemo(isSmall, []);
  const booted = useBooted();

  if (!webgl) return <StarField />;
  // Mount only once the preloader has lifted, so Galaxy's warp-in plays as the hero animates in.
  if (!booted) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Galaxy
        starColors={STAR_COLORS}
        density={small ? 0.35 : 0.4}
        layers={small ? 3 : 3}
        dpr={small ? 1 : undefined}
        glowIntensity={0.1}
        flareIntensity={0.2}
        opacity={0.5}
        intro={false}
        starSpeed={0.5}
        twinkleIntensity={0.35}
        mouseInteraction={!small}
        mouseRepulsion
        clickWarp
        transparent
      />
    </div>
  );
}
