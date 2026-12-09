import { useEffect } from 'react';
import { Check, Clock, X } from 'lucide-react';
import { type ServiceItem } from '../data/portfolioData';

export function ServiceModal({
  service,
  onClose,
  onRequestService,
}: {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (serviceTitle: string) => void;
}) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white border border-zinc-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-violet-700">Service Scope · {service.number}</p>
            <h3 id="service-modal-title" className="font-display text-xl font-bold text-zinc-950">
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-10 h-10 rounded-lg border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{service.description}</p>

          <div>
            <h4 className="font-display text-sm font-semibold text-zinc-950 mb-3">
              What Is Included
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-700">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-violet-700 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#F8F7FA] border border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-zinc-500">Ideal For</p>
              <p className="mt-1 text-sm font-medium text-zinc-900">{service.idealFor}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">Typical Timeline</p>
              <p className="mt-1 text-sm font-medium text-zinc-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-violet-700" aria-hidden="true" />
                <span>{service.timeline}</span>
              </p>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-950 rounded-xl border border-zinc-200 hover:bg-zinc-50 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestService(service.title);
              }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-700 hover:bg-violet-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Inquire About {service.title}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
