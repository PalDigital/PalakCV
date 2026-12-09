import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';
import { ProjectVisualPreview } from './PortfolioSection';

export function ProjectModal({
  project,
  onClose,
  onInquire,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (serviceName: string) => void;
}) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-zinc-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-violet-700 truncate">
              {project.category} <span aria-hidden="true">·</span> {project.client}{' '}
              <span aria-hidden="true">·</span> <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-zinc-950 truncate"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-lg border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Primary Visual Showcase */}
          <div className="rounded-xl overflow-hidden border border-zinc-200">
            <ProjectVisualPreview project={project} className="aspect-[16/10]" />
          </div>

          {/* Metadata Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-zinc-200">
            <div>
              <p className="text-xs text-zinc-500">Client</p>
              <p className="mt-1 font-display font-semibold text-zinc-950 text-sm">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">My Role</p>
              <p className="mt-1 font-display font-semibold text-zinc-950 text-sm">{project.role}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">Tools Used</p>
              <p className="mt-1 font-medium text-zinc-800 text-sm">{project.tools.join(' · ')}</p>
            </div>
          </div>

          {/* Results Grid */}
          <div>
            <h4 className="font-display text-base font-semibold text-zinc-950 mb-4">
              Measured Results & Impact
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.results.map((res) => (
                <div
                  key={res.label}
                  className="p-5 rounded-xl bg-[#F8F7FA] border border-zinc-200"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold text-violet-700 tabular-nums">
                    {res.value}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-zinc-950">{res.label}</p>
                  <p className="mt-1 text-xs text-zinc-600">{res.context}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Objectives & Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-display text-base font-semibold text-zinc-950 mb-3">
                Project Objectives
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-600 leading-relaxed">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-700 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-zinc-950 mb-3">
                Creative & Strategic Approach
              </h4>
              <p className="text-sm text-zinc-600 leading-relaxed">{project.approach}</p>

              <h5 className="font-display text-sm font-semibold text-zinc-950 mt-5 mb-2.5">
                Key Deliverables
              </h5>
              <ul className="space-y-1.5 text-sm text-zinc-600">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-violet-700 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-zinc-600">
              Planning a similar {project.category.toLowerCase()} initiative?
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(project.category);
              }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-700 hover:bg-violet-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Discuss a Similar Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
