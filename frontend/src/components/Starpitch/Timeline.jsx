import React from 'react';
import { motion } from 'framer-motion';
import { eventConfig } from '../../data/eventData';

// Event day starts 09:30 IST. Only `kind: 'pre'` phases are dated relative to it
// (pre-event deadlines). `joint` / `split` phases are the confirmed day-of schedule
// and render as-is — there's no "closed" state for something that already has a time.
const EVENT_DAY = new Date(`${eventConfig.eventDate.iso}T00:00:00+05:30`); // midnight IST of event day
const fmt = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', timeZone: 'Asia/Kolkata' });

function describePre(milestone) {
  const when = new Date(EVENT_DAY.getTime() - milestone.daysBefore * 86400000);
  const closed = Date.now() >= when.getTime() + 86400000; // closed once that whole day has passed
  return { label: `${fmt.format(when).toUpperCase()} \u2022 ${closed ? 'CLOSED' : `T-MINUS ${String(milestone.daysBefore).padStart(2, '0')}`}`, closed };
}

// Shared bracket-corner card chrome used by every phase variant below.
function CornerCard({ children, className = '' }) {
  return (
    <div className={`relative border border-white/15 bg-white/[0.035] p-5 shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:p-6 ${className}`}>
      <span aria-hidden="true" className="absolute -left-px -top-px font-mono text-xs leading-none text-white/50">&#9484;</span>
      <span aria-hidden="true" className="absolute -right-px -top-px font-mono text-xs leading-none text-white/50">&#9488;</span>
      {children}
    </div>
  );
}

function Chip({ children, tone = 'default' }) {
  const tones = {
    default: 'border-violet-400/30 bg-violet-400/[0.08] text-violet-200',
    closed: 'border-white/20 bg-white/[0.05] text-white/40 line-through decoration-white/30',
    starpitch: 'border-violet-400/40 bg-violet-400/[0.1] text-violet-200',
    marketMayhem: 'border-blue-400/30 bg-blue-400/[0.08] text-blue-200',
  };
  return (
    <span className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] ${tones[tone]}`}>
      {children}
    </span>
  );
}

function SpineDot() {
  return (
    <span
      aria-hidden="true"
      className="relative z-[1]0 mx-auto hidden h-4 w-4 items-center justify-center rounded-full border border-white/30 bg-[#030305] text-[7px] text-violet-300 md:flex"
    >
      &#10022;
    </span>
  );
}

export default function Timeline() {
  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="relative isolate overflow-hidden bg-[#030305] px-6 py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[1]0 bg-[radial-gradient(#ffffff0a_0.7px,transparent_0.7px)] bg-[length:6px_6px]"
      />

      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="mb-16 text-center sm:mb-20"
        >
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45 sm:text-xs">
            {eventConfig.sections.timeline.kicker}
          </p>
          <h2
            id="timeline-title"
            className="text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {eventConfig.sections.timeline.title}
          </h2>
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 border-y border-white/15 px-4 py-2 font-mono text-[10px] tracking-[0.15em] text-white/60 sm:gap-3 sm:text-sm sm:tracking-[0.2em]">
            <span aria-hidden="true" className="text-violet-400">&#10022;</span>
            <span>{eventConfig.ui.timeline.eventArena}: {eventConfig.eventDate.display} &bull; {eventConfig.eventDate.arena}</span>
            <span aria-hidden="true" className="text-violet-400">&#10022;</span>
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 sm:text-[11px]">
            {eventConfig.venue.hall} &mdash; {eventConfig.ui.events.starpitch} &nbsp;&middot;&nbsp; {eventConfig.marketMayhem.venueHall} &mdash; {eventConfig.ui.events.marketMayhem}
          </p>
        </motion.header>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[7px] top-4 border-l-2 border-dashed border-white/15 md:left-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {eventConfig.timeline.map((milestone, index) => {
              if (milestone.kind === 'pre') {
                const isLeft = index % 2 === 0;
                const { label, closed } = describePre(milestone);
                return (
                  <motion.article
                    key={milestone.phase}
                    initial={{ opacity: 0, x: isLeft ? -20 : 20, y: 8 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: 0.06 }}
                    className="relative pl-9 md:grid md:grid-cols-[1fr_64px_1fr] md:items-center md:pl-0"
                  >
                    <div className={`relative md:row-start-1 ${isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-3 md:text-left'}`}>
                      <span
                        aria-hidden="true"
                        className={`absolute left-[7px] top-6 z-[1]0 flex h-4 w-4 items-center justify-center rounded-full border border-white/30 bg-[#030305] text-[7px] text-violet-300 md:left-auto md:top-1/2 md:-translate-y-1/2 ${
                          isLeft ? 'md:-right-[40px]' : 'md:-left-[40px]'
                        }`}
                      >
                        &#10022;
                      </span>
                      <CornerCard>
                        <div className={`flex flex-wrap items-center gap-3 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                          <span className="font-mono text-[10px] tracking-[0.24em] text-white/45">{milestone.phase}</span>
                          <Chip tone={closed ? 'closed' : 'default'}>{label}</Chip>
                        </div>
                        <h3 className="mt-4 text-xl font-semibold leading-snug text-white sm:text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {milestone.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-white/60">{milestone.detail}</p>
                      </CornerCard>
                    </div>
                    <div aria-hidden="true" className="hidden md:col-start-2 md:row-start-1 md:block" />
                  </motion.article>
                );
              }

              if (milestone.kind === 'joint') {
                return (
                  <motion.article
                    key={milestone.phase}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5 }}
                    className="relative pl-9 md:pl-0"
                  >
                    <div className="md:grid md:grid-cols-[1fr_64px_1fr] md:items-center">
                      <div className="hidden md:block" />
                      <SpineDot />
                      <div className="hidden md:block" />
                    </div>
                    <div className="md:-mt-2">
                      <CornerCard className="mx-auto max-w-xl border-violet-400/30 text-center">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                          <span className="font-mono text-[10px] tracking-[0.24em] text-white/45">{milestone.phase}</span>
                          <Chip>{milestone.time} &middot; {eventConfig.ui.timeline.bothHalls}</Chip>
                        </div>
                        <h3 className="mt-4 text-xl font-semibold leading-snug text-white sm:text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {milestone.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-white/60">{milestone.detail}</p>
                      </CornerCard>
                    </div>
                  </motion.article>
                );
              }

              // kind === 'split': StarPitch always left, Market Mayhem always right —
              // same time slot, different hall. No alternation (this isn't a zigzag list).
              return (
                <motion.article
                  key={milestone.phase}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <div className="mb-3 flex items-center justify-center gap-3 md:hidden">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-white/45">{milestone.phase}</span>
                    <Chip>{milestone.time}</Chip>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_64px_1fr] md:items-stretch md:gap-0">
                    <div className="md:col-start-1 md:pr-6 md:text-right">
                      <CornerCard className="h-full">
                        <div className="flex flex-wrap items-center gap-2 md:justify-end">
                          <Chip tone="starpitch">{eventConfig.ui.events.starpitch.toUpperCase()}</Chip>
                        </div>
                        <h3 className="mt-3 text-lg font-semibold leading-snug text-white sm:text-xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {milestone.starpitch.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-white/60">{milestone.starpitch.detail}</p>
                      </CornerCard>
                    </div>

                    <div className="hidden flex-col items-center md:flex">
                      <SpineDot />
                      <span className="mt-2 rotate-90 whitespace-nowrap font-mono text-[9px] tracking-[0.2em] text-white/35">
                        {milestone.time}
                      </span>
                    </div>

                    <div className="md:col-start-3 md:pl-6 md:text-left">
                      <CornerCard className="h-full">
                        <div className="flex flex-wrap items-center gap-2">
                          <Chip tone="marketMayhem">{eventConfig.ui.events.marketMayhem.toUpperCase()}</Chip>
                        </div>
                        <h3 className="mt-3 text-lg font-semibold leading-snug text-white sm:text-xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {milestone.marketMayhem.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-white/60">{milestone.marketMayhem.detail}</p>
                      </CornerCard>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">
          <span>{eventConfig.sections.timeline.footLeft}</span>
          <span>{eventConfig.sections.timeline.footRight}</span>
        </div>
      </div>
    </section>
  );
}
