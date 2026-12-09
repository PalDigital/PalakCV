import {
  ArrowRight,
  BarChart3,
  Compass,
  Layers,
  Mail,
  Monitor,
  PenTool,
  Share2,
  Target,
} from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../data/portfolioData';

function getServiceIcon(iconName: string) {
  const props = { className: 'w-5 h-5 text-violet-400', 'aria-hidden': true as const };
  switch (iconName) {
    case 'PenTool':
      return <PenTool {...props} />;
    case 'Layers':
      return <Layers {...props} />;
    case 'Monitor':
      return <Monitor {...props} />;
    case 'Share2':
      return <Share2 {...props} />;
    case 'BarChart3':
      return <BarChart3 {...props} />;
    case 'Compass':
      return <Compass {...props} />;
    case 'Target':
      return <Target {...props} />;
    case 'Mail':
    default:
      return <Mail {...props} />;
  }
}

export function ServicesSection({
  onSelectService,
}: {
  onSelectService: (service: ServiceItem) => void;
}) {
  return (
    <section id="services" className="bg-[#0F0D15] text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-400 mb-3">Services I Offer</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              End-to-end creative and digital growth partnerships.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm">
            Available for project-based engagements, brand launches, and monthly growth retainers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col p-6 rounded-2xl bg-[#181522] border border-[#272235] hover:border-violet-500/50 transition-colors duration-150"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                  {getServiceIcon(service.iconName)}
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">{service.number}.</span>
              </div>

              <h3 className="font-display text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed flex-1">
                {service.description}
              </p>

              <div className="mt-6 pt-4 border-t border-[#272235]">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
