import { useState } from 'react';
import {
  BarChart3,
  Compass,
  Film,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Mail,
  MessageSquare,
  Monitor,
  PenTool,
  Search,
  Share2,
  Target,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DESIGN_SKILLS, MARKETING_SKILLS, TOOLS_AND_SOFTWARE, type SkillItem } from '../data/portfolioData';
import { ToolBadgeIcon } from './BrandIcons';

function getSkillIcon(iconName: string) {
  const props = { className: 'w-5 h-5 text-violet-400', 'aria-hidden': true as const };
  switch (iconName) {
    case 'PenTool':
      return <PenTool {...props} />;
    case 'Layers':
      return <Layers {...props} />;
    case 'Monitor':
      return <Monitor {...props} />;
    case 'Compass':
      return <Compass {...props} />;
    case 'LayoutGrid':
      return <LayoutGrid {...props} />;
    case 'Image':
      return <ImageIcon {...props} />;
    case 'Share2':
      return <Share2 {...props} />;
    case 'TrendingUp':
      return <TrendingUp {...props} />;
    case 'Target':
      return <Target {...props} />;
    case 'Search':
      return <Search {...props} />;
    case 'Mail':
      return <Mail {...props} />;
    case 'MessageSquare':
      return <MessageSquare {...props} />;
    case 'Film':
      return <Film {...props} />;
    case 'BarChart3':
    default:
      return <BarChart3 {...props} />;
  }
}

function SkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  return (
    <div className="p-5 rounded-xl bg-[#181522] border border-[#272235] hover:border-violet-500/50 transition-colors duration-150">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
            {getSkillIcon(skill.iconName)}
          </div>
          <h4 className="font-display text-base font-semibold text-white">{skill.name}</h4>
        </div>
        <span className="font-mono text-xs font-medium text-violet-300 tabular-nums pt-1">
          {skill.level}%
        </span>
      </div>

      <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{skill.summary}</p>

      {/* Compositor-only transform: scaleX progress bar */}
      <div
        className="mt-4 h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden"
        role="progressbar"
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency ${skill.level} percent`}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: skill.level / 100 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: Math.min(index * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
          className="h-full w-full rounded-full bg-gradient-to-r from-violet-600 to-violet-400"
        />
      </div>
    </div>
  );
}

export function SkillsAndToolsSection() {
  const [activeDiscipline, setActiveDiscipline] = useState<'all' | 'design' | 'marketing'>('all');

  const showDesign = activeDiscipline === 'all' || activeDiscipline === 'design';
  const showMarketing = activeDiscipline === 'all' || activeDiscipline === 'marketing';

  return (
    <section id="expertise" className="bg-[#0F0D15] text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Discipline Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-400 mb-3">Skills & Expertise</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Dual fluency across creative direction and performance marketing.
            </h2>
          </div>

          <div
            className="inline-flex items-center p-1 rounded-xl bg-[#181522] border border-[#272235] self-start md:self-auto"
            role="tablist"
            aria-label="Filter skills by discipline"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDiscipline === 'all'}
              onClick={() => setActiveDiscipline('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeDiscipline === 'all'
                  ? 'bg-violet-700 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              All Skills
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDiscipline === 'design'}
              onClick={() => setActiveDiscipline('design')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeDiscipline === 'design'
                  ? 'bg-violet-700 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Design
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDiscipline === 'marketing'}
              onClick={() => setActiveDiscipline('marketing')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeDiscipline === 'marketing'
                  ? 'bg-violet-700 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Marketing
            </button>
          </div>
        </div>

        {/* Skills Grids */}
        <div className="mt-12 space-y-12">
          {showDesign && (
            <div>
              <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-[#272235]">
                <h3 className="font-display text-xl font-semibold text-white">01. Design Skills</h3>
                <span className="text-xs text-zinc-400 font-mono tabular-nums">
                  {DESIGN_SKILLS.length} core disciplines
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {DESIGN_SKILLS.map((skill, idx) => (
                  <SkillCard key={skill.name} skill={skill} index={idx} />
                ))}
              </div>
            </div>
          )}

          {showMarketing && (
            <div>
              <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-[#272235]">
                <h3 className="font-display text-xl font-semibold text-white">
                  02. Digital Marketing Skills
                </h3>
                <span className="text-xs text-zinc-400 font-mono tabular-nums">
                  {MARKETING_SKILLS.length} growth channels
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {MARKETING_SKILLS.map((skill, idx) => (
                  <SkillCard key={skill.name} skill={skill} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tools & Software */}
        <div id="tools" className="mt-20 pt-16 border-t border-[#272235]">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-violet-400 mb-2">Tools & Software</p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Industry-standard design, video, and analytics stack.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TOOLS_AND_SOFTWARE.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#181522] border border-[#272235] hover:border-violet-500/45 transition-colors duration-150"
              >
                <ToolBadgeIcon id={tool.id} />
                <div className="min-w-0">
                  <p className="font-display font-semibold text-white text-sm truncate">{tool.name}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {tool.category} <span aria-hidden="true">·</span> {tool.proficiency}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
