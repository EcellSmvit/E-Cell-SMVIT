import React, { useEffect, useRef } from 'react';

// Mostly white stars, a few tinted to the poster's violet/blue so the field belongs to the theme.
const TINTS = ['255,255,255', '255,255,255', '255,255,255', '255,255,255', '196,181,253', '147,197,253'];
const REPEL_RADIUS = 130;

// One pre-rendered radial glow per tint: drawImage is far cheaper than shadowBlur per star per frame.
function makeSprite(rgb) {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.12, `rgba(${rgb},0.55)`);
  grad.addColorStop(0.4, `rgba(${rgb},0.12)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  return c;
}

// Positions are normalised (0..1) so a resize never needs a reseed.
function seed(w, h) {
  const area = w * h;
  const dustN = Math.max(60, Math.min(260, Math.round(area / 7000)));
  const glowN = Math.max(10, Math.min(46, Math.round(area / 45000)));
  const stars = [];
  for (let i = 0; i < dustN + glowN; i++) {
    const glow = i >= dustN;
    const tint = TINTS[Math.floor(Math.random() * TINTS.length)];
    stars.push({
      x: Math.random(),
      y: Math.random(),
      d: 0.25 + Math.random() * 0.75, // depth: drives drift speed, scroll parallax and repulsion strength
      r: glow ? 0 : 0.45 + Math.random() * 0.75,
      size: glow ? 8 + Math.random() * 18 : 0,
      base: glow ? 0.55 + Math.random() * 0.4 : 0.25 + Math.random() * 0.45,
      tw: 0.6 + Math.random() * 1.8,
      ph: Math.random() * Math.PI * 2,
      tint,
      fill: `rgb(${tint})`,
      clear: `rgba(${tint},0)`,
      spike: glow && Math.random() < 0.3,
      ox: 0,
      oy: 0,
    });
  }
  return stars;
}

export default function StarField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const sprites = {};
    TINTS.forEach((t) => {
      if (!sprites[t]) sprites[t] = makeSprite(t);
    });

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let stars = [];
    const mouse = { x: -9999, y: -9999, on: false };

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY || 0;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        let px = s.x * w - t * 1.6 * s.d;
        let py = s.y * h - t * 2.6 * s.d - sy * 0.14 * s.d;
        px = ((px % w) + w) % w;
        py = ((py % h) + h) % h;

        // cursor repulsion: ease the offset toward a push-away target, and back to zero when the cursor leaves
        let tx = 0;
        let ty = 0;
        if (mouse.on) {
          const dx = px - mouse.x;
          const dy = py - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < REPEL_RADIUS && dist > 0.01) {
            const f = 1 - dist / REPEL_RADIUS;
            const push = f * f * 46 * (0.5 + s.d);
            tx = (dx / dist) * push;
            ty = (dy / dist) * push;
          }
        }
        s.ox += (tx - s.ox) * 0.1;
        s.oy += (ty - s.oy) * 0.1;
        px += s.ox;
        py += s.oy;

        const a = s.base * (0.62 + 0.38 * Math.sin(t * s.tw + s.ph));

        if (s.size) {
          ctx.globalAlpha = Math.min(1, a);
          ctx.drawImage(sprites[s.tint], px - s.size / 2, py - s.size / 2, s.size, s.size);
          if (s.spike) {
            const len = s.size * 1.6;
            ctx.globalAlpha = Math.min(1, a) * 0.6;
            ctx.lineWidth = 0.6;
            const gx = ctx.createLinearGradient(px - len, py, px + len, py);
            gx.addColorStop(0, s.clear);
            gx.addColorStop(0.5, s.fill);
            gx.addColorStop(1, s.clear);
            ctx.strokeStyle = gx;
            ctx.beginPath();
            ctx.moveTo(px - len, py);
            ctx.lineTo(px + len, py);
            ctx.stroke();
            const gy = ctx.createLinearGradient(px, py - len, px, py + len);
            gy.addColorStop(0, s.clear);
            gy.addColorStop(0.5, s.fill);
            gy.addColorStop(1, s.clear);
            ctx.strokeStyle = gy;
            ctx.beginPath();
            ctx.moveTo(px, py - len);
            ctx.lineTo(px, py + len);
            ctx.stroke();
          }
        } else {
          ctx.globalAlpha = a;
          ctx.fillStyle = s.fill;
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, 6.2832);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function frame(now) {
      draw(now / 1000);
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stars.length === 0) stars = seed(w, h);
      if (reduce) draw(0);
    }

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (!reduce) start();
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    if (fine && !reduce) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);
    }

    if (reduce) draw(0);
    else start();
    requestAnimationFrame(() => {
      canvas.style.opacity = '1';
    });

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      style={{ opacity: 0, transition: 'opacity 1.4s ease-out' }}
    />
  );
}
