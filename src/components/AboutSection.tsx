import { useState } from 'react';
import { Palette } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-[#F3F4F7] pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-zinc-200/80 p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Studio Portrait / Workspace Column */}
          <div className="lg:col-span-5 flex">
            <div className="w-full min-h-[320px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80">
              {!imgError ? (
                <img
                  src={PROFILE.aboutImage}
                  alt="Palak Patel creative design workspace with typography grids and color swatches"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-violet-50 to-zinc-100 p-8 text-center">
                  <Palette className="w-10 h-10 text-violet-700 mb-3" />
                  <p className="font-display font-semibold text-zinc-900">Design & Strategy Studio</p>
                </div>
              )}
            </div>
          </div>

          {/* Editorial Introduction Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-violet-700 mb-3">About Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Where deliberate visual craft meets measurable market growth.
            </h2>

            <div className="mt-6 space-y-4 text-base text-zinc-600 leading-relaxed">
              <p>{ABOUT_CONTENT.intro}</p>
              <p>{ABOUT_CONTENT.creativeApproach}</p>
              <p>{ABOUT_CONTENT.passion}</p>
              <p>{ABOUT_CONTENT.strategyBridge}</p>
            </div>

            <div className="mt-10 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-base font-semibold text-zinc-950">{item.title}</h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
