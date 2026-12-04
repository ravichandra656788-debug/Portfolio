import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  FileText,
  Terminal,
  BarChart3,
  Layers,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const HeroSection: React.FC = () => {
  const { personal, summary } = portfolioData;
  const [imageError, setImageError] = useState(false);
  const showProfilePhoto = Boolean(personal.profileImageUrl) && !imageError;

  return (
    <section
      id="home"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              {/* Unboxed Editorial Metadata Kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mb-5">
                <span>{personal.location}</span>
                <span aria-hidden="true">·</span>
                <span>{personal.university}</span>
                <span aria-hidden="true">·</span>
                <span className="text-blue-700 dark:text-blue-400 font-semibold">
                  B.Tech AI &amp; ML (2029)
                </span>
              </div>

              {/* Primary Display Headline */}
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-950 dark:text-slate-50 leading-[1.08] mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {personal.fullName}
              </h1>

              {/* Professional Title */}
              <p className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-200 mb-6 max-w-2xl">
                {personal.professionalTitle}
              </p>

              {/* Authentic Resume Summary */}
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mb-8">
                {summary.careerObjective}
              </p>
            </div>

            {/* Primary & Secondary CTAs + Verified External Profiles */}
            <div className="pt-2">
              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <a
                  href="#resume"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-950 dark:bg-blue-600 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>View Redacted Resume</span>
                </a>

                <a
                  href="#skills"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:border-slate-900 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Explore Technical Stack</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              {/* Public Professional Profile Links */}
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                    ({personal.githubHandle.replace('github.com/', '')})
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </a>

                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>

                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </a>

                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Direct Correspondence</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Engineering Monograph Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              {/* Top Profile / Identity Header */}
              <div>
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    {showProfilePhoto ? (
                      <img
                        src={personal.profileImageUrl}
                        alt={personal.fullName}
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                      />
                    ) : (
                      <div
                        aria-label={`${personal.fullName} Monogram`}
                        className="w-16 h-16 rounded-xl bg-slate-950 dark:bg-slate-800 text-[#FAF9F6] dark:text-white flex flex-col items-center justify-center shrink-0 border border-slate-900 dark:border-slate-700"
                      >
                        <span
                          className="text-xl font-bold tracking-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {personal.monogram}
                        </span>
                        <span className="text-[10px] font-mono text-blue-400">AI · ML</span>
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        Academic Dossier
                      </p>
                      <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
                        {personal.fullName}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {personal.academicStanding}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Core Technical Architecture Snapshot */}
                <div className="py-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                      <Terminal className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Languages &amp; Core Systems
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        Python 3.x · C · SQL · HTML5 · CSS3
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                      <BarChart3 className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Data Science &amp; Machine Learning
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        Pandas · Scikit-Learn (Linear Regression) · Matplotlib
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Computer Science Foundations
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        Data Structures &amp; Algorithms · OOP · DBMS · MySQL
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer inside Hero Card */}
              <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Academic Credentials
                  </p>
                  <p className="text-sm font-bold text-slate-950 dark:text-slate-100">
                    IBM &amp; NPTEL Certified (2026)
                  </p>
                </div>
                <a
                  href="#resume"
                  className="px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 hover:bg-blue-100 dark:hover:bg-blue-900/80 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  Inspect Resume →
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Verifiable Highlights Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-slate-200/90 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Academic Institution
            </p>
            <p className="text-base font-bold text-slate-950 dark:text-slate-50 mt-1">
              REVA University, Bengaluru
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
              B.Tech AI &amp; ML · Expected July 2029
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Applied ML Implementation
            </p>
            <p className="text-base font-bold text-slate-950 dark:text-slate-50 mt-1">
              Scikit-Learn &amp; Pandas
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Linear Regression forecasting &amp; 7-category CSV analytics
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Technical Certifications
            </p>
            <p className="text-base font-bold text-slate-950 dark:text-slate-50 mt-1">
              IBM &amp; NPTEL Certified
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
              Python for Data Science · DSA in Python (2026)
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Hackathon Experience
            </p>
            <p className="text-base font-bold text-slate-950 dark:text-slate-50 mt-1">
              SIH Internal Hackathon
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
              REVA University Team Sprint Participant (2026)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
