import { motion } from 'motion/react';
import { ToolBadgeIcon } from './BrandIcons';

interface ProSkillCardItem {
  id: string;
  name: string;
  percent: number;
}

const PRO_SKILLS_GRID: ProSkillCardItem[] = [
  { id: 'figma', name: 'Figma', percent: 96 },
  { id: 'photoshop', name: 'Photoshop', percent: 95 },
  { id: 'illustrator', name: 'Illustrator', percent: 94 },
  { id: 'canva', name: 'Canva', percent: 97 },
  { id: 'premiere', name: 'Premiere Pro', percent: 88 },
  { id: 'ga4', name: 'Google Analytics', percent: 90 },
  { id: 'google-ads', name: 'Google Ads', percent: 89 },
  { id: 'meta-suite', name: 'Meta Business', percent: 95 },
];

export function ProSkillsSection() {
  return (
    <section id="skills" className="bg-[#F3F4F7] pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-medium text-zinc-500 mb-2">Pro Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-zinc-950 text-balance">
            Let&apos;s Explore My Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRO_SKILLS_GRID.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-zinc-200/80 p-6 flex flex-col items-center text-center hover:border-violet-400 transition-colors duration-150"
            >
              <div className="mb-4 flex items-center justify-center transform scale-110">
                <ToolBadgeIcon id={item.id} />
              </div>

              <h3 className="font-display text-base font-medium text-zinc-900 mb-5">
                {item.name}
              </h3>

              {/* Full-contrast violet progress bar matching screenshot */}
              <div
                className="relative w-full h-10 rounded-xl bg-violet-950 overflow-hidden flex items-center justify-center"
                role="progressbar"
                aria-valuenow={item.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${item.name} proficiency ${item.percent} percent`}
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: item.percent / 100 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(idx * 0.05, 0.3),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: 'left' }}
                  className="absolute inset-0 bg-violet-700"
                />
                <span className="relative z-10 font-display text-sm font-bold text-white tabular-nums">
                  {item.percent}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
