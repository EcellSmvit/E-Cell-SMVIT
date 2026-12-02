import React, { useEffect, useState } from 'react';
import { motion, MotionConfig, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { eventConfig } from '../../data/eventData';
import { useBooted } from '../../lib/boot';
import { useMagnetic } from '../../lib/useMagnetic';

// Event start comes from eventData.js (ISO string with +05:30 offset).
const EVENT_START = new Date(eventConfig.eventDate.startsAt).getTime();

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    live: diff > 0,
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

function Countdown() {
  const { live, d, h, m, s } = useCountdown(EVENT_START);
  if (!live) {
    return (
      <p className="text-[11px] font-mono tracking-[0.35em] text-violet-300 uppercase">
        {eventConfig.ui.hero.live}
      </p>
    );
  }
  const pad = (n) => String(n).padStart(2, '0');
  const cells = [[eventConfig.ui.hero.countdown.days, d], [eventConfig.ui.hero.countdown.hours, h], [eventConfig.ui.hero.countdown.minutes, m], [eventConfig.ui.hero.countdown.seconds, s]];
  return (
    <div role="timer" aria-label={`${d} days ${h} hours until ${eventConfig.name}`} className="flex items-start gap-3 sm:gap-4">
      {cells.map(([label, val], i) => (
        <div key={label} className="flex items-start gap-3 sm:gap-4">
          <div className="flex flex-col items-center min-w-9">
            <span className="font-mono text-lg sm:text-xl font-bold text-white tabular-nums leading-none">{pad(val)}</span>
            <span className="mt-1 text-[8px] font-mono tracking-[0.3em] text-white/40">{label}</span>
          </div>
          {i < cells.length - 1 && <span className="font-mono text-violet-400/60 text-lg leading-none">:</span>}
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const booted = useBooted();
  const magnet = useMagnetic({ radius: 70, strength: 0.28 });
  const { day: eventDay, month: eventMonth, year: eventYear } = eventConfig.eventDate;

  // Mouse parallax nudges the beam rig (planets/shuttle are gone in the poster theme).
  const mouseX = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 90 });
  const beamX = useTransform(smoothX, [-400, 400], [-12, 12]);
  const beamRotate = useTransform(smoothX, [-400, 400], [-3, 3]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const onMove = (event) => mouseX.set(event.clientX - window.innerWidth / 2);
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX]);

  return (
    <MotionConfig reducedMotion="user">
    <section id="top" className="relative min-h-[100svh] flex items-center justify-center bg-[#030305] text-white px-6 overflow-hidden pt-24 pb-16 select-none">

      {/* Spotlight rig behind everything */}
      <motion.div
        aria-hidden="true"
        style={{
          x: beamX,
          rotate: beamRotate,
          WebkitMaskImage: 'linear-gradient(to top, #000 55%, transparent 98%)',
          maskImage: 'linear-gradient(to top, #000 55%, transparent 98%)',
        }}
        className="absolute inset-0 z-0 pointer-events-none opacity-100"
      >
        <div className="beam beam-1" />
        <div className="beam beam-2" />
        <div className="beam beam-3" />
        <div className="beam beam-4" />
      </motion.div>

      {/* Dot starfield */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(#ffffff14_1px,transparent_1px)] bg-[length:22px_22px]"
        style={{ WebkitMaskImage: 'radial-gradient(ellipse at 50% 55%, #000 10%, transparent 75%)', maskImage: 'radial-gradient(ellipse at 50% 55%, #000 10%, transparent 75%)' }}
      />

      {/* Rotating dashed orbit + compass labels */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42.5rem] h-[42.5rem] sm:w-[53.75rem] sm:h-[53.75rem] rounded-full border border-white/25 border-dashed pointer-events-none flex items-center justify-center z-0"
      >
        <span className="absolute -top-2 text-[9px] font-mono tracking-widest text-white/55 px-2">000&deg; NOR</span>
        <span className="absolute -bottom-2 text-[9px] font-mono tracking-widest text-white/55 px-2">180&deg; SOU</span>
        <span className="absolute -right-3 text-[9px] font-mono tracking-widest text-white/55 px-2">090&deg; EAS</span>
      </motion.div>

      {/* Orbiting star on a second, slower ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[42.5rem] w-[42.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[53.75rem] sm:w-[53.75rem]"
      >
        <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 text-2xl text-violet-300 drop-shadow-[0_0_14px_rgba(167,139,250,0.9)]">&#10022;</span>
      </motion.div>

      <div aria-hidden="true" className="absolute w-[60rem] h-[60rem] rounded-full border border-white/10 pointer-events-none hidden md:block" />

      {/* Coordinates + event date, as on the previous layout */}
      <div className="absolute top-24 left-10 text-[11px] font-mono tracking-[0.3em] text-white/50 uppercase hidden md:flex items-center gap-1.5 z-20">
        <span className="text-white/80 text-sm">&#9484;</span> {eventConfig.venue.coordinates} &bull; {eventConfig.venue.short}
      </div>
      <div className="absolute top-24 right-10 text-right hidden sm:block border-r-2 border-white/70 pr-4 z-20">
        <div className="text-[10px] font-mono tracking-[0.3em] text-white/45 uppercase">
          &#10022; EVENT DATE / {eventYear}
        </div>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-none my-1">
          {eventDay}
        </div>
        <div className="text-[9px] font-mono tracking-[0.25em] text-white/55 uppercase">
          {eventMonth} &bull; {eventConfig.eventDate.arena}
        </div>
      </div>

      {/* The disc + content stack */}
      <div className="relative z-[1]0 max-w-5xl mx-auto flex items-center justify-center min-h-[36.25rem] w-full">

        <div className="absolute w-[22.5rem] h-[22.5rem] sm:w-[31.25rem] sm:h-[31.25rem] md:w-[36.25rem] md:h-[36.25rem] rounded-full flex items-center justify-center z-0">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_30%,#14122a,#07070d_70%)] ring-1 ring-violet-400/30 shadow-[0_0_90px_rgba(139,92,246,0.35),0_25px_80px_rgba(0,0,0,0.6)] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff1c_1px,transparent_1px)] bg-[length:16px_16px]" />
            <div className="w-full h-px bg-white/8 absolute top-1/2" />
            <div className="h-full w-px bg-white/8 absolute left-1/2" />
          </div>
          <svg
            viewBox="0 0 700 700"
            fill="none"
            aria-hidden="true"
            className="absolute inset-[-9%] h-[118%] w-[118%] overflow-visible"
          >
            <defs>
              <linearGradient id="discOrbitGrad" x1="120" y1="560" x2="570" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" stopOpacity="0.12" />
                <stop offset="0.4" stopColor="#8B5CF6" stopOpacity="0.9" />
                <stop offset="0.8" stopColor="#A78BFA" />
                <stop offset="1" stopColor="#60A5FA" stopOpacity="0.25" />
              </linearGradient>
              <filter id="discStarGlow" x="530" y="52" width="100" height="100" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d="M118 556C146 418 184 310 258 218C324 136 407 94 484 92C528 91 557 111 579 145" stroke="url(#discOrbitGrad)" strokeWidth="2" />
            <path d="M118 556C146 418 184 310 258 218C324 136 407 94 484 92" stroke="#C4B5FD" strokeOpacity="0.36" strokeWidth="0.65" strokeDasharray="1 5" />
            <g stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="1">
              <path d="M107 365l-12-2M125 292l-11-4M160 223l-10-7M209 166l-8-10M272 123l-5-12M344 99l-1-13M420 91l2-13M496 99l5-12M557 130l8-10M594 186l12-5M609 258l13-1M601 333l12 3M575 405l11 6M532 470l10 8" />
            </g>
            <g filter="url(#discStarGlow)" transform="translate(579 145)">
              <path d="M0-20L3.2-5.8L13.5-14.8L7.1-2.8L21 0L7.1 2.8L13.5 14.8L3.2 5.8L0 20L-3.2 5.8L-13.5 14.8L-7.1 2.8L-21 0L-7.1-2.8L-13.5-14.8L-3.2-5.8Z" fill="#C4B5FD" stroke="#EDE9FE" strokeWidth="0.8" />
              <circle r="2" fill="#F5F3FF" />
            </g>
          </svg>
        </div>

        <div className="relative z-[1]0 text-center flex flex-col items-center">

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={booted ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6 }}
            className="mb-1 sm:mb-2 text-[9px] sm:text-xs font-mono tracking-[0.22em] sm:tracking-[0.45em] text-violet-200/80 uppercase font-semibold whitespace-nowrap"
          >
            {eventConfig.organizer.presents.join('\u00A0\u00A0')}
          </motion.p>

          {/* Script wordmark over a ghost 4.0 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={booted ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center py-1"
          >
            <span
              aria-hidden="true"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="absolute select-none font-bold text-[clamp(4rem,19vw,8rem)] leading-none text-white/[0.22] tracking-tight"
            >
              {eventConfig.edition}
            </span>
            <h1
              style={{ fontFamily: "'Caveat Brush', 'Segoe Script', cursive" }}
              className="relative text-[clamp(3rem,14vw,6rem)] leading-[0.85] text-white drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]"
            >
              {eventConfig.wordmark.toLowerCase()}
            </h1>
          </motion.div>

          {/* Companion event: StarPitch x Market Mayhem */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={booted ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.35 }}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            className="mt-1 sm:mt-2 flex items-center gap-2 sm:gap-3 text-[11px] sm:text-base font-bold uppercase tracking-[0.28em] text-white"
          >
            <span aria-hidden="true" className="text-violet-300">&times;</span>
            {eventConfig.ui.events.marketMayhem}
          </motion.p>

          {/* Kicker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={booted ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden sm:flex items-center gap-3 mt-2 sm:mt-3"
          >
            <div className="hidden sm:block h-px w-16 bg-gradient-to-r from-transparent to-violet-300/60" />
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.2em] sm:tracking-[0.35em] text-violet-200/80 uppercase font-semibold whitespace-nowrap">
              {eventConfig.heroKicker}
            </span>
            <div className="hidden sm:block h-px w-16 bg-gradient-to-l from-transparent to-violet-300/60" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={booted ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{ fontFamily: "'Bodoni Moda', serif" }}
            className="hidden sm:block mt-3 text-lg italic text-white/85"
          >
            {eventConfig.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={booted ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="hidden sm:block text-xs font-mono tracking-[0.35em] text-white/45 uppercase mt-3 whitespace-nowrap"
          >
            {eventConfig.heroPillars.join('\u00A0\u2022\u00A0')}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={booted ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-row items-center gap-3 sm:gap-4 mt-5 sm:mt-7"
          >
            {/* clip-path clips shadows, so the glow lives on a wrapper via drop-shadow */}
            <motion.div
              ref={magnet.ref}
              style={{ x: magnet.x, y: magnet.y }}
              className="drop-shadow-[0_0_20px_rgba(139,92,246,0.45)] hover:drop-shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-[filter] duration-300"
            >
              <a
                data-cursor-label="Register"
                href={eventConfig.unstopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chamfer-btn block px-5 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-violet-500 to-blue-500 text-white font-mono font-bold text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.25em] whitespace-nowrap uppercase hover:from-violet-400 hover:to-blue-400 transition-colors active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
              >
                {eventConfig.cta.primary}
              </a>
            </motion.div>

            <a
              href={eventConfig.cta.secondaryHref}
              className="chamfer-btn px-5 sm:px-8 py-2.5 sm:py-3 bg-transparent text-white font-mono font-bold text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.25em] whitespace-nowrap uppercase border-2 border-white/30 hover:border-violet-400 hover:text-violet-200 transition-colors active:translate-y-0.5"
            >
              {eventConfig.cta.secondary}
            </a>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={booted ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-4 sm:mt-6"
          >
            <Countdown />
          </motion.div>

        </div>
      </div>

      {/* Registration deadline + one-event rule, below the disc */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={booted ? { opacity: 1 } : undefined}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="absolute inset-x-0 bottom-4 z-20 px-6 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 sm:bottom-6 sm:text-xs sm:tracking-[0.22em]"
      >
        {eventConfig.registration.note}
      </motion.p>

    </section>
    </MotionConfig>
  );
}
