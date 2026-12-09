import React from 'react';

export function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function BehanceIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 7h-7v2h7V7zm-1.4 5.4c-.6-.7-1.6-1.1-2.8-1.1-2.6 0-4.4 1.8-4.4 4.5s1.8 4.4 4.5 4.4c1.9 0 3.4-.9 4-2.5h-2.3c-.3.5-.9.8-1.7.8-1.1 0-1.9-.6-2-1.8h6.2c.1-1.8-.3-3.2-1.5-4.3zm-4.7 1.8c.2-1 .9-1.6 1.9-1.6s1.6.6 1.8 1.6h-3.7zM9.6 11.4c.8-.4 1.3-1.2 1.3-2.2 0-1.8-1.3-2.8-3.6-2.8H2v13h5.6c2.4 0 4-1.2 4-3.4 0-1.6-.8-2.9-2-3.6zM4.6 8.5h2.4c1 0 1.6.4 1.6 1.2s-.6 1.2-1.6 1.2H4.6V8.5zm2.7 8.8H4.6v-2.9h2.7c1.1 0 1.8.5 1.8 1.4 0 1-.7 1.5-1.8 1.5z" />
    </svg>
  );
}

export function DribbbleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
      <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
      <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m5.81 14.07c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.41z" />
    </svg>
  );
}

export function ToolBadgeIcon({ id }: { id: string }) {
  switch (id) {
    case 'photoshop':
      return (
        <div className="w-10 h-10 rounded-lg bg-[#001E36] border border-[#31A8FF]/40 flex items-center justify-center font-display font-bold text-sm text-[#31A8FF] shrink-0">
          Ps
        </div>
      );
    case 'illustrator':
      return (
        <div className="w-10 h-10 rounded-lg bg-[#330000] border border-[#FF9A00]/40 flex items-center justify-center font-display font-bold text-sm text-[#FF9A00] shrink-0">
          Ai
        </div>
      );
    case 'premiere':
      return (
        <div className="w-10 h-10 rounded-lg bg-[#1A0033] border border-[#9999FF]/40 flex items-center justify-center font-display font-bold text-sm text-[#9999FF] shrink-0">
          Pr
        </div>
      );
    case 'canva':
      return (
        <div className="w-10 h-10 rounded-lg bg-[#00C4CC]/15 border border-[#00C4CC]/40 flex items-center justify-center font-display font-bold text-sm text-[#24D8DF] shrink-0">
          Cv
        </div>
      );
    case 'figma':
      return (
        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
            <path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" fill="#F24E1E" />
            <path d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" fill="#FF7262" />
            <path d="M12 9h3.5a3 3 0 0 1 0 6H12V9z" fill="#1ABCFE" />
            <path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" fill="#A259FF" />
            <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83" />
          </svg>
        </div>
      );
    case 'ga4':
      return (
        <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-400/35 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
            <rect x="15" y="4" width="4" height="16" rx="2" fill="#F9AB00" />
            <rect x="9.5" y="10" width="4" height="10" rx="2" fill="#E37400" />
            <circle cx="6" cy="18" r="2.2" fill="#E37400" />
          </svg>
        </div>
      );
    case 'google-ads':
      return (
        <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-400/35 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
            <path d="M14.2 4.5 7 17.2a2.2 2.2 0 0 0 3.8 2.2L18 6.7a2.2 2.2 0 0 0-3.8-2.2z" fill="#4285F4" />
            <path d="M9.8 4.5 17 17.2a2.2 2.2 0 0 1-3.8 2.2L6 6.7a2.2 2.2 0 0 1 3.8-2.2z" fill="#FBBC04" opacity="0.9" />
            <circle cx="7.4" cy="18.2" r="2.3" fill="#34A853" />
          </svg>
        </div>
      );
    case 'meta-suite':
      return (
        <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-400/35 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <path d="M7.5 16.5C4.5 16.5 3 14.3 3 11.7c0-3 2-5.7 4.4-5.7 2 0 3.4 1.6 4.6 3.9 1.2-2.3 2.6-3.9 4.6-3.9 2.4 0 4.4 2.7 4.4 5.7 0 2.6-1.5 4.8-4.5 4.8-1.9 0-3.2-1.2-4.5-3.3-1.3 2.1-2.6 3.3-4.5 3.3z" />
          </svg>
        </div>
      );
    case 'zoho':
    default:
      return (
        <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-400/40 flex items-center justify-center font-display font-bold text-xs text-violet-300 shrink-0">
          Zc
        </div>
      );
  }
}
