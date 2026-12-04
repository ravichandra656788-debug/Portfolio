import React from 'react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolio';

export const EducationSection: React.FC = () => {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-xs font-mono text-blue-700 dark:text-blue-400 font-medium mb-2">
            03. Academic Progression
          </p>
          <h2
            id="education-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
          >
            Education &amp; Academic Foundation
          </h2>
        </div>

        {/* Structured Editorial Timeline */}
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
          {education.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left 4 Columns: Period, Status & Location */}
              <div className="lg:col-span-4">
                <p className="text-sm font-bold font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                  {item.period}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <span>{item.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
              </div>

              {/* Right 8 Columns: Institution, Degree & Highlights */}
              <div className="lg:col-span-8">
                <h3 className="text-xl font-bold text-slate-950 dark:text-slate-50">
                  {item.institution}
                </h3>
                <p className="text-base font-semibold text-slate-800 dark:text-slate-200 mt-1">
                  {item.degree}
                  {item.specialization ? ` in ${item.specialization}` : ''}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.boardOrDepartment}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {item.highlights.map((point, index) => (
                    <li key={index} className="leading-relaxed">
                      — {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
