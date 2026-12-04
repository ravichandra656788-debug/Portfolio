import React from 'react';
import { Award, Briefcase, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  const { certifications, experienceStatus } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-xs font-mono text-blue-700 dark:text-blue-400 font-medium mb-2">
            04. Certifications &amp; Professional Readiness
          </p>
          <h2
            id="experience-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
          >
            Technical Certifications &amp; Internship Availability
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Verified Technical Certifications */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 mb-3">
                    <span>Certification 0{index + 1} · {cert.issuer}</span>
                    <span className="text-slate-900 dark:text-slate-100 font-semibold tabular-nums">
                      {cert.year}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-slate-50">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {cert.focusArea}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Verified Competencies:
                  </span>
                  <span>{cert.verifiedSkills.join(' · ')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right 5 Columns: Transparent Internship Availability Dossier */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-mono text-blue-700 dark:text-blue-400 font-semibold mb-3">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>Career Objective &amp; Experience Status</span>
                </div>

                <h3 className="text-xl font-bold text-slate-950 dark:text-slate-50 mb-3">
                  {experienceStatus.seekingTitle}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {experienceStatus.statement}
                </p>

                <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800">
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3">
                    Target Engineering Roles
                  </p>
                  <ul className="space-y-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {experienceStatus.targetRoles.map((role) => (
                      <li key={role}>— {role}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {experienceStatus.availabilityWindow}
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 whitespace-nowrap shrink-0"
                >
                  <span>Discuss Opportunity</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
