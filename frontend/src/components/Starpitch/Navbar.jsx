import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { eventConfig } from '../../data/eventData';

const NAV_LINKS = [
  { href: '#about', label: eventConfig.ui.nav.about },
  { href: '#starpitch', label: eventConfig.sections.starpitch.nav },
  { href: '#market-mayhem', label: eventConfig.sections.marketMayhem.nav },
  { href: '#timeline', label: eventConfig.sections.timeline.nav },
  { href: '#faq', label: eventConfig.ui.nav.faq },
];

// Tracks which section is under the upper-middle of the viewport.
function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    // Watch EVERY page section, not just the ones with a nav link. A section without a link
    // (judging, experience, club) clears the highlight instead of leaving the previous tab lit.
    const els = [...document.querySelectorAll('main > section[id]')];
    if (!els.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(ids.includes(e.target.id) ? e.target.id : '');
        });
      },
      // Band across the upper-middle of the viewport: a section is "active" while it crosses it.
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    // Hero is above all tracked sections: clear the highlight when we scroll back to it.
    const onScroll = () => {
      if (window.scrollY < 200) setActive('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [ids]);
  return active;
}

const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1));

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the mobile menu; resizing up to desktop resets it.
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    const onResize = () => window.innerWidth >= 768 && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [isMenuOpen]);

  return (
    <nav
      style={{ '--nav-h': '70px' }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-8 py-4 border-b text-white backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-white/10 bg-[#030305]/95 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.6)]'
          : 'border-white/5 bg-[#030305]/70'
      }`}
    >
      {/* Brand */}
      <a href="#top" className="flex items-center space-x-3" aria-label={`${eventConfig.name} — back to top`} onClick={() => setIsMenuOpen(false)}>
        <img
          src={eventConfig.organizer.logo}
          alt={eventConfig.organizer.name}
          className="h-8 w-auto invert contrast-150"
        />
        <div className="hidden sm:block h-4 w-px bg-white/15"></div>
        <span className="text-[11px] font-mono tracking-[0.25em] uppercase font-bold text-white/80 hidden sm:inline-block">
          {eventConfig.organizer.short}
        </span>
      </a>

      {/* Nav Menu */}
      <div className="hidden md:flex items-center space-x-8 text-xs font-mono tracking-[0.2em] uppercase text-white/55">
        {NAV_LINKS.map(({ href, label }) => {
          const isActive = active === href.slice(1);
          return (
            <a
              key={href}
              href={href}
              aria-current={isActive ? 'true' : undefined}
              // Underline is a pseudo-element, so weight/width never changes on hover (no layout shift).
              className={`relative py-1 transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:bg-violet-400 after:transition-transform after:duration-300 hover:text-white ${
                isActive ? 'text-white after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              {label}
            </a>
          );
        })}
      </div>


      {/* Right cluster: CTA + (mobile) menu toggle */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Single Direct Unstop CTA */}
        <a
          data-cursor-label="Register"
          href={eventConfig.unstopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 sm:px-6 py-2.5 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-mono font-bold text-xs tracking-[0.2em] uppercase rounded-sm hover:from-violet-500 hover:to-blue-500 transition-colors shadow-sm"
        >
          <span>{eventConfig.cta.navbar}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>

        {/* Menu toggle: last in DOM so it sits at the far right on mobile */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 text-white/80"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {isMenuOpen && (
        <>
          {/* Backdrop: tap outside to close */}
          <button
            type="button"
            aria-label="Close navigation menu"
            tabIndex={-1}
            className="fixed inset-0 top-[var(--nav-h)] -z-[1]0 cursor-default bg-black/40 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
          <div
            id="mobile-navigation"
            className="absolute top-full left-0 right-0 flex flex-col gap-5 border-b border-white/10 bg-[#030305] px-6 py-5 font-mono text-xs tracking-[0.2em] uppercase text-white/55 md:hidden"
          >
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = active === href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`transition-colors hover:text-white ${isActive ? 'text-white' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {isActive && <span className="mr-2 text-violet-400">&#10022;</span>}
                  {label}
                </a>
              );
            })}
          </div>
        </>
      )}
    </nav>
  );
}
