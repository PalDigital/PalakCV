import { BookOpen, Briefcase } from 'lucide-react';
import {
  DESIGN_COURSES,
  EDUCATION_QUALIFICATIONS,
  WORK_EXPERIENCE,
} from '../data/portfolioData';

export function ExperienceEducationBento() {
  const educationOverview = [...EDUCATION_QUALIFICATIONS, DESIGN_COURSES[0]].slice(0, 3);

  return (
    <section
      id="experience-overview"
      aria-label="Experience and Education Overview"
      className="bg-[#F3F4F7] pb-16 sm:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Bento Card: Experience */}
          <div className="bg-white rounded-3xl border border-zinc-200/80 p-7 sm:p-10 flex flex-col">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Experience
              </h2>
              <a
                href="#experience"
                className="text-xs font-medium text-violet-700 hover:text-violet-900 transition-colors whitespace-nowrap shrink-0"
              >
                Full timeline ↓
              </a>
            </div>

            <div className="rounded-2xl border border-zinc-200/80 divide-y divide-zinc-200/75 flex-1">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="p-5 sm:p-6 flex items-start gap-4 sm:gap-5">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#F3F4F7] border border-zinc-200/70 text-violet-700 flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-zinc-500 tabular-nums">{exp.duration}</p>
                    <h3 className="mt-1 font-display text-base sm:text-lg font-semibold text-zinc-950">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-600">{exp.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Bento Card: Education */}
          <div className="bg-white rounded-3xl border border-zinc-200/80 p-7 sm:p-10 flex flex-col">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Education
              </h2>
              <a
                href="#education"
                className="text-xs font-medium text-violet-700 hover:text-violet-900 transition-colors whitespace-nowrap shrink-0"
              >
                All certifications ↓
              </a>
            </div>

            <div className="rounded-2xl border border-zinc-200/80 divide-y divide-zinc-200/75 flex-1">
              {educationOverview.map((edu) => (
                <div key={edu.id} className="p-5 sm:p-6 flex items-start gap-4 sm:gap-5">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#F3F4F7] border border-zinc-200/70 text-violet-700 flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-zinc-500 tabular-nums">{edu.year}</p>
                    <h3 className="mt-1 font-display text-base sm:text-lg font-semibold text-zinc-950">
                      {edu.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-600">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
