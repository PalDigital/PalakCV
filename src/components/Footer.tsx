import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BehanceIcon, DribbbleIcon, InstagramIcon, LinkedInIcon } from './BrandIcons';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F0D15] text-white border-t border-[#272235]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-[#272235]">
          <div>
            <a href="#top" className="font-display text-xl font-bold tracking-tight text-white">
              {PROFILE.brandMark}
            </a>
            <p className="mt-2 text-sm text-zinc-400">
              Creative Designer & Digital Marketing Specialist
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-lg bg-[#181522] border border-[#272235] text-zinc-400 hover:text-white hover:border-violet-500/50 flex items-center justify-center transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-lg bg-[#181522] border border-[#272235] text-zinc-400 hover:text-white hover:border-violet-500/50 flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.behance}
              target="_blank"
              rel="noreferrer"
              aria-label="Behance"
              className="w-10 h-10 rounded-lg bg-[#181522] border border-[#272235] text-zinc-400 hover:text-white hover:border-violet-500/50 flex items-center justify-center transition-colors"
            >
              <BehanceIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.dribbble}
              target="_blank"
              rel="noreferrer"
              aria-label="Dribbble"
              className="w-10 h-10 rounded-lg bg-[#181522] border border-[#272235] text-zinc-400 hover:text-white hover:border-violet-500/50 flex items-center justify-center transition-colors"
            >
              <DribbbleIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181522] border border-[#272235] text-zinc-300 hover:text-white hover:border-violet-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
