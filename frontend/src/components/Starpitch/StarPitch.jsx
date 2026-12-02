import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { eventConfig } from '../../data/eventData';

// StarPitch is the main event, so it gets two large cards (its two sequential rounds).
// Market Mayhem, the companion, uses a ledger list: the two read as different formats.
export default function StarPitch() {
  const sp = eventConfig.starpitch;
  const copy = eventConfig.sections.starpitch;
  const ui = eventConfig.ui.starpitch;

  return (
    <section
      id="starpitch"
      aria-labelledby="starpitch-title"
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
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-violet-400 sm:text-xs">
            {copy.kicker}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="starpitch-title"
              className="text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {copy.title}
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300 sm:text-xs">
              {sp.venueHall}
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">{copy.subtitle}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">
            &ldquo;{sp.theme}&rdquo;
          </p>
        </motion.header>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="para-scrim mb-10 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8"
        >
          {sp.description}
        </motion.p>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
          {sp.rounds.map((round, index) => (
            <motion.article
              key={round.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col overflow-hidden border border-white/15 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-violet-400/60 sm:p-8"
              style={{
                clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))'
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-400/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative flex flex-1 flex-col">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[10px] tracking-[0.2em] text-white/55">
                  <span>{ui.round} {round.number}</span>
                  <span className="text-violet-400/80">{round.time}</span>
                </div>

                <span
                  className="mt-6 text-6xl font-bold leading-none text-violet-400/80 tabular-nums sm:text-7xl"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {round.number}
                </span>
                <h3 className="mt-4 text-2xl font-medium leading-snug text-white sm:text-[1.7rem]">
                  {round.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/65 sm:text-base sm:leading-7">{round.detail}</p>

                <p className="mt-auto border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/80 sm:mt-6">
                  {ui.tests}: {round.skill}
                </p>
              </div>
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
            {ui.teamSize}: {sp.teamSize} &middot; {ui.teams}: {sp.numberOfTeams}
          </p>
          <a
            data-cursor-label="Register"
            href={eventConfig.unstopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-mono font-bold text-xs tracking-[0.2em] uppercase hover:from-violet-500 hover:to-blue-500 transition-colors shadow-sm"
          >
            <span>{ui.register}</span>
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
