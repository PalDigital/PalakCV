import { useState } from 'react';
import { ArrowUpRight, Layers, TrendingUp } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

export function ProjectVisualPreview({
  project,
  className = 'aspect-[4/3]',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError) {
    return (
      <div className={`relative w-full ${className} overflow-hidden bg-zinc-100`}>
        <img
          src={project.imageUrl}
          alt={`${project.title} — ${project.category}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.customVisualType === 'website-editorial') {
    return (
      <div
        className={`relative w-full ${className} overflow-hidden bg-gradient-to-br from-zinc-950 via-[#191426] to-violet-950 p-5 sm:p-6 flex flex-col justify-between select-none`}
      >
        <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
          <span>ATELIER LUMIÈRE · WEB ARCHITECTURE</span>
          <span className="tabular-nums">99 LIGHTHOUSE</span>
        </div>
        {/* Browser Frame Showcase */}
        <div className="my-auto bg-white rounded-xl border border-zinc-200/80 shadow-lg overflow-hidden text-zinc-900">
          <div className="px-3.5 py-2 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
            <span className="font-display font-bold text-[11px] tracking-tight">ATELIER LUMIÈRE</span>
            <div className="flex items-center gap-3 text-[10px] text-zinc-500">
              <span>Catalog</span>
              <span>Spec Sheets</span>
              <span className="text-violet-700 font-semibold">Trade</span>
            </div>
          </div>
          <div className="p-4 grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7 space-y-2">
              <p className="text-[10px] font-medium text-violet-700">Architectural Lighting</p>
              <p className="font-display font-bold text-sm leading-tight text-zinc-950">
                Sculpted Brass & Opal Glass Collection
              </p>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-violet-700 text-white text-[10px] font-medium">
                Explore Fixtures
              </div>
            </div>
            <div className="col-span-5 h-20 rounded-lg bg-gradient-to-br from-zinc-100 to-violet-100 border border-zinc-200 flex items-center justify-center">
              <div className="w-8 h-12 rounded-full bg-gradient-to-b from-amber-200 to-amber-500/80 shadow-inner border border-amber-400/50" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-violet-300 font-mono tabular-nums">
          <span>+52% Mobile Conversion</span>
          <span>+118% Organic SEO</span>
        </div>
      </div>
    );
  }

  if (project.customVisualType === 'marketing-funnel') {
    return (
      <div
        className={`relative w-full ${className} overflow-hidden bg-gradient-to-br from-[#13101B] via-[#1C162B] to-[#261B42] p-5 sm:p-6 flex flex-col justify-between text-white select-none`}
      >
        <div className="flex items-center justify-between text-[11px] text-violet-300 font-mono">
          <span>OMNICHANNEL GROWTH ENGINE</span>
          <span className="tabular-nums">GA4 ATTRIBUTION</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
            <p className="text-[10px] text-zinc-400">Google Ads</p>
            <p className="font-display font-bold text-base text-white mt-1 tabular-nums">-38% CPA</p>
            <div className="mt-2 h-1 rounded-full bg-violet-500/30 overflow-hidden">
              <div className="h-full w-4/5 bg-violet-400 rounded-full" />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
            <p className="text-[10px] text-zinc-400">Meta Retarget</p>
            <p className="font-display font-bold text-base text-white mt-1 tabular-nums">4.4x ROAS</p>
            <div className="mt-2 h-1 rounded-full bg-violet-500/30 overflow-hidden">
              <div className="h-full w-11/12 bg-violet-400 rounded-full" />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
            <p className="text-[10px] text-zinc-400">Zoho + WA</p>
            <p className="font-display font-bold text-base text-white mt-1 tabular-nums">34% Rev</p>
            <div className="mt-2 h-1 rounded-full bg-violet-500/30 overflow-hidden">
              <div className="h-full w-3/4 bg-violet-400 rounded-full" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-zinc-300 pt-2 border-t border-white/10">
          <span className="flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
            <span>+185% Qualified Monthly Bookings</span>
          </span>
          <span className="font-mono text-[11px] text-violet-300">6 MO</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${className} flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-violet-50 to-zinc-200 p-6 text-center`}
    >
      <Layers className="w-8 h-8 text-violet-700 mb-2" aria-hidden="true" />
      <p className="font-display font-semibold text-sm text-zinc-900">{project.title}</p>
      <p className="text-xs text-zinc-500 mt-1">{project.category}</p>
    </div>
  );
}

export function PortfolioSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter(
          (project) =>
            project.category === selectedCategory ||
            project.secondaryCategories?.includes(selectedCategory)
        );

  return (
    <section id="portfolio" className="bg-[#F3F4F7] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="bg-white rounded-3xl border border-zinc-200/80 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-700 mb-3">Selected Portfolio</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Case studies across branding, digital product design, and growth campaigns.
            </h2>
          </div>
          <p className="text-sm text-zinc-500 font-mono tabular-nums">
            Showing {filteredProjects.length} of {PORTFOLIO_PROJECTS.length} projects
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter portfolio projects by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 ${
                  isActive
                    ? 'bg-violet-700 text-white'
                    : 'bg-white text-zinc-700 border border-zinc-200/80 hover:border-zinc-400 hover:text-zinc-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-3xl bg-white border border-zinc-200/80 overflow-hidden hover:border-violet-400 transition-colors duration-200"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left focus-visible:outline-2 focus-visible:outline-violet-700"
                aria-label={`Open project details for ${project.title}`}
              >
                <ProjectVisualPreview project={project} />
              </button>

              <div className="p-6 flex flex-col flex-1">
                {/* Unboxed metadata with typographic separator */}
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                  <span className="text-violet-700">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.client}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-zinc-950 group-hover:text-violet-800 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed flex-1">
                  {project.shortDescription}
                </p>

                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-zinc-500 tabular-nums">
                    {project.results[0]?.value} {project.results[0]?.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
