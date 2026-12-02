import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { eventConfig } from '../../data/eventData';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-hidden bg-[#030305] px-6 py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-[1]0 h-24 bg-gradient-to-b from-violet-500/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[1]0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[length:24px_24px]"
      />

      <div className="mx-auto max-w-4xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 sm:mb-16"
        >
          <h2
            id="faq-title"
            className="text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {eventConfig.sections.faq.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/60 sm:text-base">
            {eventConfig.sections.faq.subtitle}
          </p>
        </motion.header>

        <div className="border-t border-white/20">
          {eventConfig.faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const answerId = `faq-answer-${idx}`;
            const questionId = `faq-question-${idx}`;

            return (
              <motion.article
                key={faq.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="border-b border-white/20"
              >
                <button
                  type="button"
                  id={questionId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleFAQ(idx)}
                  className="group flex w-full items-center gap-5 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 focus-visible:outline-offset-4 sm:py-7"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-violet-400/80">
                    0{idx + 1}
                  </span>
                  <span className="flex-1 text-base font-medium leading-6 text-white transition-colors group-hover:text-violet-200 sm:text-lg">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-violet-400"
                  >
                    <ChevronDown aria-hidden="true" className="h-5 w-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-10 pr-8 text-sm leading-7 text-white/65 sm:pb-7 sm:pl-12 sm:text-base">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}