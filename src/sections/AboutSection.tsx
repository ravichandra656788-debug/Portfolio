import React from 'react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolio';

export const AboutSection: React.FC = () => {
  const { personal, summary } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono text-blue-700 dark:text-blue-400 font-medium mb-2">
              01. Academic &amp; Engineering Profile
            </p>
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
            >
              Translating foundational computer science into intelligent software.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {summary.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="max-w-[72ch]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 3 Core Engineering Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-slate-200/80 dark:border-slate-800">
          {summary.corePillars.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-500 mb-4">
                  <span>Pillar {pillar.index}</span>
                  <span>{personal.university}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50 mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
