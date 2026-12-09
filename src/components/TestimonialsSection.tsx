import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="bg-[#F3F4F7] pt-20 pb-10 lg:pt-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-700 mb-3">Client Testimonials</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Trusted by founders, marketing directors, and growing consumer brands.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-xl bg-white border border-zinc-200/80 text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-violet-700"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-xl bg-white border border-zinc-200/80 text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-violet-700"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Slider Card */}
        <div className="mt-10 rounded-3xl bg-white border border-zinc-200/80 p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-violet-700 text-violet-700"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-xs font-mono font-medium text-zinc-600 tabular-nums">
                    {current.rating}.0 / 5.0
                  </span>
                </div>
                <Quote className="w-7 h-7 text-violet-300 shrink-0" aria-hidden="true" />
              </div>

              <blockquote className="font-display text-lg sm:text-xl lg:text-2xl font-medium text-zinc-950 leading-relaxed">
                “{current.quote}”
              </blockquote>
            </div>

            <div className="lg:col-span-4 lg:pl-8 lg:border-l border-zinc-200 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-full ${current.avatarBg} text-white font-display font-bold text-base flex items-center justify-center shrink-0`}
                  aria-hidden="true"
                >
                  {current.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-zinc-950 truncate">{current.name}</p>
                  <p className="text-sm text-zinc-600 truncate">{current.role}</p>
                  <p className="text-sm font-medium text-violet-700 truncate">{current.company}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200">
                <p className="text-xs text-zinc-500">Verified Campaign Outcome</p>
                <p className="mt-1 font-display text-lg font-bold text-zinc-950 tabular-nums">
                  {current.outcomeMetric}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination Controls */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === activeIndex ? 'w-8 bg-violet-700' : 'w-2.5 bg-zinc-300 hover:bg-zinc-400'
                }`}
              />
            ))}
          </div>

          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            0{activeIndex + 1} / 0{TESTIMONIALS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
