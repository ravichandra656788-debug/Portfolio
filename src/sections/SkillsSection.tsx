import React, { useState } from 'react';
import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolio';

export const SkillsSection: React.FC = () => {
  const { skillCategories } = portfolioData;
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const visibleCategories =
    selectedCategoryId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategoryId);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-blue-700 dark:text-blue-400 font-medium mb-2">
              02. Technical Capabilities
            </p>
            <h2
              id="skills-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
            >
              Verified Technical Stack &amp; Core Concepts
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Organized strictly from verified academic coursework, certifications, and applied Python engineering projects—without arbitrary percentage bars.
            </p>
          </div>

          {/* Interactive Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === 'all'}
              onClick={() => setSelectedCategoryId('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategoryId === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              All Domains
            </button>
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategoryId === category.id}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategoryId === category.id
                    ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {category.title.split(' & ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={`bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-7 ${
                visibleCategories.length % 2 === 1 && idx === visibleCategories.length - 1
                  ? 'md:col-span-2'
                  : ''
              }`}
            >
              <div className="pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">
                  {category.title}
                </h3>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {category.skills.length} {category.skills.length === 1 ? 'technology' : 'technologies'}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5">
                {category.summary}
              </p>

              <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                  >
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0">
                      {skill.name}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 sm:text-right">
                      {skill.context}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architectural Domain Matrix Index */}
        <div className="mt-8 bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-xl p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Frontend Markup &amp; Styling
              </p>
              <p className="text-slate-600 dark:text-slate-400">HTML5 · CSS3</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Backend &amp; Application Logic
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Python 3.x · C · Modular CLI Architecture
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Databases &amp; Persistence
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                MySQL · SQL · Structured CSV Persistence
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                AI / ML &amp; Visualization
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Pandas · Scikit-Learn (Linear Regression) · Matplotlib
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
