import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { eventConfig } from '../../data/eventData';

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#030305] px-6 py-10 text-white/65 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[1]0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[length:24px_24px]"
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <a href="#top" className="flex items-center gap-3 text-inherit no-underline">
          <img
            src={eventConfig.organizer.logo}
            alt={eventConfig.organizer.name}
            className="h-8 w-auto invert contrast-200"
          />
          <span aria-hidden="true" className="h-5 w-px bg-white/20" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
            {eventConfig.organizer.short}
          </span>
        </a>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em] sm:text-xs">
          <a href="#about" className="transition-colors hover:text-violet-300">{eventConfig.ui.nav.about}</a>
          <a href="#starpitch" className="transition-colors hover:text-violet-300">{eventConfig.sections.starpitch.nav}</a>
          <a href="#market-mayhem" className="transition-colors hover:text-violet-300">{eventConfig.sections.marketMayhem.nav}</a>
          <a href="#timeline" className="transition-colors hover:text-violet-300">{eventConfig.sections.timeline.navFooter}</a>
          <a href="#faq" className="transition-colors hover:text-violet-300">{eventConfig.ui.nav.faq}</a>
          <a
            href={eventConfig.unstopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-violet-300 transition-colors hover:text-violet-200"
          >
            {eventConfig.cta.footer} <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </nav>

        <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-white/45 md:text-right">
          &copy; {eventConfig.eventDate.iso.slice(0, 4)} {eventConfig.name} &middot; {eventConfig.footer.credit}
        </p>
      </div>
    </footer>
  );
}
