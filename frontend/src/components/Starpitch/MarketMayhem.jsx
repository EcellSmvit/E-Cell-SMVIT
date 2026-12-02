import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { eventConfig } from '../../data/eventData';

// Deliberately a ledger list, not a card grid — Market Mayhem is a separate
// competition, not a 5th StarPitch sector. A numbered ledger list keeps it
// visually distinct while staying inside the same dark/violet type system.
export default function MarketMayhem() {
  const mm = eventConfig.marketMayhem;

  return (
    <section
      id="market-mayhem"
      aria-labelledby="market-mayhem-title"
      className="relative isolate overflow-hidden bg-[#030305] px-6 py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[1]0 bg-[radial-gradient(#ffffff0c_0.8px,transparent_0.8px)] bg-[length:24px_24px]"
      />

      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="mb-12 sm:mb-16"
        >
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45 sm:text-xs">
            {eventConfig.sections.marketMayhem.kicker}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="market-mayhem-title"
              className="text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {eventConfig.sections.marketMayhem.title}
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300 sm:text-xs">
              {mm.venueHall} &middot; {eventConfig.ui.marketMayhem.parallel}
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">
            {eventConfig.sections.marketMayhem.subtitle}
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">
            &ldquo;{mm.theme}&rdquo;
          </p>
        </motion.header>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="para-scrim mb-10 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8"
        >
          {mm.description}
        </motion.p>

        {/* Ledger: 4 rounds, progressive elimination — not parallel sectors, so a
            sequential list communicates the format better than a card grid. */}
        <div className="border-t border-white/15">
          {mm.rounds.map((round, index) => (
            <motion.article
              key={round.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group border-b border-white/15 py-6 sm:py-7"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className="font-mono text-2xl font-semibold text-violet-400/80 tabular-nums sm:text-3xl"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {round.number}
                  </span>
                  <h3 className="text-xl font-medium leading-snug text-white sm:text-2xl">
                    {round.title}
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 sm:text-xs">
                  {round.time}
                </span>
              </div>
              <p className="mt-3 max-w-3xl pl-0 text-sm leading-6 text-white/65 sm:pl-[52px] sm:text-base">
                {round.detail}
              </p>
              <p className="mt-2 pl-0 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/80 sm:pl-[52px]">
                {eventConfig.ui.marketMayhem.tests}: {round.skill}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 sm:text-xs">
            {eventConfig.ui.marketMayhem.teamSize}: {mm.teamSize}
          </p>
          <a
            data-cursor-label="Register"
            href={mm.unstopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-mono font-bold text-xs tracking-[0.2em] uppercase hover:from-violet-500 hover:to-blue-500 transition-colors shadow-sm"
          >
            <span>{eventConfig.ui.marketMayhem.register}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
        <p className="mt-4 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 sm:text-xs">
          {eventConfig.registration.note}
        </p>
      </div>
    </section>
  );
}
