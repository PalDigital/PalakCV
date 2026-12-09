import { Award, BookOpen, Briefcase, GraduationCap, TrendingUp } from 'lucide-react';
import {
  DESIGN_COURSES,
  EDUCATION_QUALIFICATIONS,
  MARKETING_COURSES,
  PROFESSIONAL_CERTIFICATIONS,
  WORK_EXPERIENCE,
  type CredentialItem,
} from '../data/portfolioData';

function CredentialColumn({
  title,
  icon,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  items: CredentialItem[];
}) {
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200/80">
      <div className="flex items-center gap-3 pb-4 border-b border-zinc-100">
        <div className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200/70 text-violet-700 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <h3 className="font-display text-lg font-semibold text-zinc-950">{title}</h3>
      </div>

      <div className="mt-5 space-y-5">
        {items.map((item) => (
          <div key={item.id} className="space-y-1">
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="font-display text-sm sm:text-base font-semibold text-zinc-950">
                {item.title}
              </h4>
              <span className="font-mono text-xs text-violet-700 tabular-nums shrink-0">
                {item.year}
              </span>
            </div>
            <p className="text-sm font-medium text-zinc-700">{item.institution}</p>
            <p className="text-xs text-zinc-500 leading-relaxed">{item.credentialNote}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceAndCredentialsSection() {
  return (
    <section id="experience" className="bg-[#F3F4F7] pb-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Work Experience Timeline */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-700 mb-3">Work Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
            Six years of building brands, interfaces, and high-ROAS marketing engines.
          </h2>
        </div>

        <div className="mt-10 relative">
          {/* Vertical hairline timeline spine on desktop */}
          <div
            className="hidden md:block absolute left-[15px] top-3 bottom-3 w-px bg-zinc-300"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {WORK_EXPERIENCE.map((exp, index) => (
              <div key={exp.id} className="relative md:pl-12">
                {/* Timeline circle indicator */}
                <div
                  className={`hidden md:flex absolute left-0 top-6 w-8 h-8 rounded-full items-center justify-center border ${
                    index === 0
                      ? 'bg-violet-700 border-violet-700 text-white'
                      : 'bg-white border-zinc-300 text-zinc-600'
                  }`}
                  aria-hidden="true"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200/80">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-zinc-100">
                    <div>
                      <h3 className="font-display text-xl font-bold text-zinc-950">{exp.role}</h3>
                      <p className="mt-1 text-sm font-medium text-zinc-700">
                        {exp.company} <span aria-hidden="true">·</span> {exp.location}{' '}
                        <span aria-hidden="true">·</span> {exp.type}
                      </p>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-medium text-violet-700 tabular-nums shrink-0">
                      {exp.duration}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-500 mb-3">
                        Core Responsibilities
                      </h4>
                      <ul className="space-y-2.5 text-sm text-zinc-600 leading-relaxed">
                        {exp.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-violet-700 mb-3">
                        Key Achievements
                      </h4>
                      <ul className="space-y-2.5 text-sm text-zinc-800 leading-relaxed">
                        {exp.achievements.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-700 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div id="education" className="mt-24 pt-16 border-t border-zinc-200">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-violet-700 mb-3">Education & Certifications</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Academic foundation and continuous platform specialization.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CredentialColumn
              title="Educational Qualifications"
              icon={<GraduationCap className="w-5 h-5" aria-hidden="true" />}
              items={EDUCATION_QUALIFICATIONS}
            />
            <CredentialColumn
              title="Professional Certifications"
              icon={<Award className="w-5 h-5" aria-hidden="true" />}
              items={PROFESSIONAL_CERTIFICATIONS}
            />
            <CredentialColumn
              title="Design Courses"
              icon={<BookOpen className="w-5 h-5" aria-hidden="true" />}
              items={DESIGN_COURSES}
            />
            <CredentialColumn
              title="Digital Marketing Courses"
              icon={<TrendingUp className="w-5 h-5" aria-hidden="true" />}
              items={MARKETING_COURSES}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
