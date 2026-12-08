import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#D7E1F2] bg-white/60 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1451F5] text-sm font-extrabold text-white">
            {PERSONAL_INFO.monogram}
          </span>
          <p className="text-sm text-[#53617A]">
            <span className="font-semibold text-[#0B1535]">{PERSONAL_INFO.fullName}</span> ·{' '}
            {PERSONAL_INFO.title}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#53617A] transition-colors hover:text-[#1451F5]"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#53617A] transition-colors hover:text-[#1451F5]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D7E1F2] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1535] shadow-2xs transition-all hover:border-[#A3C5F5] hover:text-[#1451F5]"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
