import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Footer: React.FC = () => {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF9F6] dark:bg-slate-950 py-12 text-slate-600 dark:text-slate-400 transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-200/80 dark:border-slate-800">
          <div>
            <a
              href="#home"
              className="text-lg font-bold tracking-tight text-slate-950 dark:text-slate-50"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {personal.fullName}
            </a>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {personal.academicStanding} · {personal.university}, {personal.location}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            <a href="#about" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Skills
            </a>
            <a href="#education" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Education
            </a>
            <a href="#experience" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Certifications
            </a>
            <a href="#achievements" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Achievements
            </a>
            <a href="#resume" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Redacted Resume
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {currentYear} {personal.fullName}.</p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Direct Inquiry
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
