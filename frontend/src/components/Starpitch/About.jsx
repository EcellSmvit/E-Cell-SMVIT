import React from 'react';
import { motion } from 'framer-motion';
import { eventConfig } from '../../data/eventData';

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-[#030305] px-6 py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[1]0 bg-[radial-gradient(#ffffff0c_0.8px,transparent_0.8px)] bg-[length:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-8 -z-[1]0 h-[520px] w-[520px] rounded-full border border-white/[0.06] sm:right-[-100px] sm:top-[-80px] sm:h-[680px] sm:w-[680px]"
      >
        <div className="absolute inset-10 rounded-full border border-dashed border-white/[0.06]" />
        <div className="absolute inset-24 rounded-full border border-white/[0.05]" />
        <div className="absolute left-1/2 top-1/2 h-px w-[120%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] bg-white/[0.05]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl"
      >
        <div className="mb-10 flex justify-center">
          <div className="inline-flex items-center gap-3 border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white/70">
            <span aria-hidden="true" className="text-violet-400">&#10022;</span>
            <span>{eventConfig.sections.about.kicker}</span>
            <span aria-hidden="true" className="text-violet-400">&#10022;</span>
          </div>
        </div>

        <div className="relative px-3 py-2 sm:px-8 sm:py-6">
          <span aria-hidden="true" className="absolute left-0 top-0 font-mono text-lg leading-none text-white/50">&#9484;</span>
          <span aria-hidden="true" className="absolute right-0 top-0 font-mono text-lg leading-none text-white/50">&#9488;</span>

          <h2
            id="about-title"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
            className="mx-auto max-w-6xl text-center text-4xl font-normal italic leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            {eventConfig.about.headline}
          </h2>
        </div>

        <div className="para-scrim mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 sm:gap-12">
          <p className="font-['Space_Grotesk'] text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
            {eventConfig.about.narrative[0]}
          </p>
          <p className="font-['Space_Grotesk'] text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
            {eventConfig.about.narrative[1]}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {eventConfig.about.details.map((detail, index) => (
            <div
              key={detail.label}
              className={`relative min-h-32 border-b border-white/15 py-6 sm:px-5 lg:border-b-0 ${
                index > 0 ? 'sm:border-l sm:border-white/15' : ''
              } ${index === 0 ? 'sm:pl-0' : ''}`}
            >
              <span aria-hidden="true" className="absolute -top-px left-0 font-mono text-xs leading-none text-white/50">
                {index === 0 ? '\u250c' : '\u252c'}
              </span>
              <p className="font-mono text-[10px] tracking-[0.24em] text-white/45">
                {detail.label}
              </p>
              <p className="mt-3 font-['Space_Grotesk'] text-sm font-medium leading-6 text-white sm:text-base">
                {detail.value}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-white/45 sm:text-[10px]">
          <span>&#9484; {eventConfig.about.coordinates}</span>
          <span className="hidden sm:inline">{eventConfig.venue.short} / {eventConfig.venue.city} &#9488;</span>
        </div>
      </motion.div>
    </section>
  );
}
