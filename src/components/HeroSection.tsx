import { useState } from 'react';
import { ArrowDownRight, CalendarCheck, Download, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BehanceIcon, DribbbleIcon, InstagramIcon, LinkedInIcon } from './BrandIcons';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-[#F3F4F7] pt-8 pb-12 sm:pt-10 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Two-Column Bento Split matching Dorbesh layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Bento Card: Circular Dashed-Ring Profile Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-zinc-200/80 p-8 sm:p-10 flex flex-col items-center justify-between text-center">
            {/* Dashed Circular Portrait Frame */}
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full border-2 border-dashed border-violet-600 p-2.5 flex items-center justify-center">
              <div className="w-full h-full rounded-full overflow-hidden bg-zinc-100">
                {!imgError ? (
                  <img
                    src={PROFILE.heroImage}
                    alt="Palak Patel, Creative Designer and Digital Marketing Specialist"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-violet-50 to-zinc-200 p-6 text-center">
                    <User className="w-10 h-10 text-violet-700 mb-2" />
                    <span className="font-display font-semibold text-xs text-zinc-800">
                      {PROFILE.name}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Name & Bio */}
            <div className="mt-7 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                {PROFILE.name}
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed max-w-[260px] mx-auto">
                Graphic Designer, UI/UX Designer &amp; Digital Marketing Specialist · {PROFILE.location}.
              </p>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center justify-center gap-3">
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="w-11 h-11 rounded-xl border border-zinc-200 text-zinc-700 hover:text-white hover:bg-violet-700 hover:border-violet-700 flex items-center justify-center transition-colors duration-150"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram profile"
                className="w-11 h-11 rounded-xl border border-zinc-200 text-zinc-700 hover:text-white hover:bg-violet-700 hover:border-violet-700 flex items-center justify-center transition-colors duration-150"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.socials.behance}
                target="_blank"
                rel="noreferrer"
                aria-label="Behance portfolio"
                className="w-11 h-11 rounded-xl border border-zinc-200 text-zinc-700 hover:text-white hover:bg-violet-700 hover:border-violet-700 flex items-center justify-center transition-colors duration-150"
              >
                <BehanceIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.socials.dribbble}
                target="_blank"
                rel="noreferrer"
                aria-label="Dribbble shots"
                className="w-11 h-11 rounded-xl border border-zinc-200 text-zinc-700 hover:text-white hover:bg-violet-700 hover:border-violet-700 flex items-center justify-center transition-colors duration-150"
              >
                <DribbbleIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Bento Card: Bold Solid + Outlined Display Typography Hero */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-zinc-200/80 p-8 sm:p-10 lg:p-14 flex flex-col justify-center">
            <p className="text-sm sm:text-base font-medium text-zinc-500 mb-4">Hello There!</p>

            <h1 className="font-display font-extrabold tracking-tight text-zinc-950 uppercase leading-[1.12] text-[clamp(1.85rem,3.4vw,3.15rem)] text-balance">
              I&apos;M <span className="text-outline-dark">{PROFILE.name}</span>, A{' '}
              CREATIVE DESIGNER &amp;{' '}
              <span className="text-outline-dark">DIGITAL MARKETING</span> SPECIALIST.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
              {PROFILE.subheading}
            </p>

            <div className="mt-6 flex items-center gap-2.5 text-sm font-medium text-zinc-700">
              <CalendarCheck className="w-4 h-4 text-violet-700 shrink-0" aria-hidden="true" />
              <span>Available for Freelancing &amp; Strategic Brand Partnerships</span>
            </div>

            {/* Dual CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-violet-700 hover:bg-violet-800 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
              >
                <span>View My Portfolio</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-zinc-900 bg-[#F3F4F7] border border-zinc-300 hover:border-zinc-900 hover:bg-white rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
              >
                <span>Download My Resume</span>
                <Download className="w-4 h-4 text-violet-700" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bento KPI Strip */}
        <div className="bg-white rounded-3xl border border-zinc-200/80 px-8 py-7 sm:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PROFILE.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 tabular-nums">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-zinc-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
