import React from 'react';
import { motion } from 'framer-motion';
import { eventConfig } from '../../data/eventData';

export default function Experience() {
  const copy = eventConfig.sections.experience;
  const extras = eventConfig.extras;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative isolate overflow-hidden bg-[#030305] px-6 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="mb-12 sm:mb-14"
        >
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45 sm:text-xs">{copy.kicker}</p>
          <h2
            id="experience-title"
            className="text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {copy.title}
          </h2>
          <p className="para-scrim mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">{extras.intro}</p>
        </motion.header>

        <div className="grid border-t border-white/20 md:grid-cols-3">
          {extras.items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className={`border-b border-white/15 py-7 md:border-b-0 md:py-8 ${index > 0 ? 'md:border-l md:border-white/15 md:pl-8' : 'md:pr-8'} ${index === 1 ? 'md:pr-8' : ''}`}
            >
              <h3 className="text-lg font-semibold text-white sm:text-xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/65 sm:text-base">{item.detail}</p>
            </motion.article>
          ))}
        </div>

        <p
          className="mt-10 text-center text-xl italic text-white/85 sm:text-2xl"
          style={{ fontFamily: "'Bodoni Moda', serif" }}
        >
          {extras.tagline}
        </p>
      </div>
    </section>
  );
}
