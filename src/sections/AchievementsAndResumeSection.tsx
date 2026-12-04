import React from 'react';
import { FileText, Trophy, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const AchievementsAndResumeSection: React.FC = () => {
  const {
    achievements,
    personal,
    summary,
    education,
    certifications,
    skillCategories,
    projects,
  } = portfolioData;

  return (
    <>
      {/* Achievements Section */}
      <section
        id="achievements"
        aria-labelledby="achievements-heading"
        className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-mono text-blue-700 dark:text-blue-400 font-medium mb-2">
              05. Recognitions &amp; Engineering Sprints
            </p>
            <h2
              id="achievements-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
            >
              Achievements &amp; Extracurricular Activities
            </h2>
          </div>

          <div className="space-y-6">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-3">
                      <Trophy className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      <span>{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-slate-50">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400 mt-1">
                      {item.role}
                    </p>
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-8">
                    <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {item.keyTakeaways.map((point, idx) => (
                        <li key={idx} className="leading-relaxed">
                          — {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Redacted Resume Section (Displays only the Redacted Resume directly, no download button, full dark mode) */}
      <section
        id="resume"
        aria-labelledby="resume-heading"
        className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-mono text-blue-700 dark:text-blue-400 font-medium mb-2">
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>06. Academic Curriculum Vitae</span>
            </div>
            <h2
              id="resume-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
            >
              Redacted Academic Resume
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
              Public academic curriculum vitae with personal contact numbers and private email redacted for privacy.
            </p>
          </div>

          {/* Redacted Resume Sheet (Light & Dark Mode Paired) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs">
            {/* Resume Header */}
            <div className="text-center pb-8 border-b border-slate-200 dark:border-slate-800">
              <h3
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 dark:text-slate-50 tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {personal.fullName.toUpperCase()}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
                {personal.location}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-mono text-slate-700 dark:text-slate-300">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span>{personal.githubHandle}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                  ·
                </span>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span>{personal.linkedinHandle}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Resume Body */}
            <div className="pt-8 space-y-8 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {/* Professional Summary */}
              <div>
                <h4 className="font-bold text-slate-950 dark:text-slate-50 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
                  Professional Summary
                </h4>
                <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                  {summary.careerObjective}
                </p>
              </div>

              {/* Education */}
              <div>
                <h4 className="font-bold text-slate-950 dark:text-slate-50 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
                  Education
                </h4>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <div>
                        <p className="font-bold text-slate-950 dark:text-slate-100">
                          {edu.institution}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 italic">
                          {edu.degree}
                          {edu.specialization ? ` in ${edu.specialization}` : ''} —{' '}
                          {edu.boardOrDepartment}
                        </p>
                      </div>
                      <div className="sm:text-right font-mono text-xs text-slate-600 dark:text-slate-400 shrink-0 tabular-nums">
                        <p className="font-semibold text-slate-900 dark:text-slate-200">
                          {edu.period}
                        </p>
                        <p>{edu.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h4 className="font-bold text-slate-950 dark:text-slate-50 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
                  Technical Skills
                </h4>
                <div className="space-y-2">
                  {skillCategories.map((cat) => (
                    <p key={cat.id} className="leading-relaxed">
                      <span className="font-bold text-slate-950 dark:text-slate-100">
                        {cat.title}:{' '}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {cat.skills.map((s) => s.name).join(', ')}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="font-bold text-slate-950 dark:text-slate-50 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
                  Projects
                </h4>
                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                        <p className="font-bold text-slate-950 dark:text-slate-100">
                          {proj.title}{' '}
                          <span className="font-normal text-slate-600 dark:text-slate-400">
                            | {proj.technologies.join(', ')}
                          </span>
                        </p>
                        <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                          {proj.date}
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                        {proj.keyFeatures.map((feat) => (
                          <li key={feat.title} className="leading-relaxed">
                            • {feat.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Achievements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-slate-950 dark:text-slate-50 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
                    Certifications
                  </h4>
                  <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                    {certifications.map((c) => (
                      <li key={c.id} className="flex items-baseline justify-between gap-4">
                        <span>• {c.title}</span>
                        <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-200 tabular-nums shrink-0">
                          {c.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-950 dark:text-slate-50 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
                    Achievements
                  </h4>
                  <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                    {achievements.map((a) => (
                      <li key={a.id} className="leading-relaxed">
                        •{' '}
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {a.title}, {a.organization}
                        </span>{' '}
                        — {a.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
