import React from 'react';
import { motion } from 'framer-motion';
import { eventConfig } from '../../data/eventData';

// Judging criteria, per event. Same ledger language as Market Mayhem: thin rules, no card grid.
const COLUMNS = [
  { id: 'starpitch', name: eventConfig.ui.events.starpitch, hall: eventConfig.venue.hall, criteria: eventConfig.starpitch.judging, prizes: eventConfig.prizes.starpitch },
  { id: 'market-mayhem', name: eventConfig.ui.events.marketMayhem, hall: eventConfig.marketMayhem.venueHall, criteria: eventConfig.marketMayhem.judging, prizes: eventConfig.prizes.marketMayhem },
];

export default function Judging() {
  const copy = eventConfig.sections.judging;

  return (
    <section
      id="judging"
      aria-labelledby="judging-title"
      className="relative isolate overflow-hidden bg-[#030305] px-6 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="mb-12 sm:mb-16"
        >
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45 sm:text-xs">{copy.kicker}</p>
          <h2
            id="judging-title"
            className="text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {copy.title}
          </h2>
          <p className="para-scrim mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">{copy.subtitle}</p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 sm:text-xs">{eventConfig.prizes.participation}</p>
        </motion.header>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {COLUMNS.map((col, index) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-white/25 pb-3">
                <h3 className="text-xl font-semibold text-white sm:text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {col.name}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/80 sm:text-xs">{col.hall}</span>
              </div>
              <ul>
                {col.criteria.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-white/10 py-4 text-sm leading-6 text-white/75 sm:text-base">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-violet-300/80 sm:text-xs">
                {eventConfig.ui.judging.prizes}
              </p>
              <ul className="mt-2 border-t border-white/15">
                {col.prizes.map((prize) => (
                  <li key={prize.award} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3.5 text-sm sm:text-base">
                    <span className="text-white/70">{prize.award}</span>
                    <span className="font-bold tabular-nums text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {prize.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
