import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { UNIQO_LOGO_SRC, UNIQO_URL } from '../data/creatorProfile';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="mt-5">
      <div className="flex flex-col items-start justify-between gap-4 rounded-[20px] border border-white/75 bg-[#FAF8F4]/68 px-4 py-3.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_16px_38px_-22px_rgba(26,22,19,0.16)] sm:flex-row sm:items-center sm:px-5">
        {/* Supplied UNIQO PNG Logo preserved cleanly without distortion */}
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#1A1613]/10 bg-white/80 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
            {!logoError ? (
              <img
                src={UNIQO_LOGO_SRC}
                alt="UNIQO logo"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="font-serif text-base font-semibold text-[#1A1613]">
                U
              </span>
            )}
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#1A1613]">
              UNIQO
            </p>
            <p className="text-[11px] tracking-[0.04em] text-[#6B6257]">
              One of One. Always.
            </p>
          </div>
        </div>

        {/* Footer buttons with hidden destination link */}
        <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:justify-end">
          <a
            href={UNIQO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1A1613]/12 bg-white/65 px-3.5 py-2 text-xs font-medium text-[#1A1613] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-150 hover:border-[#1A1613]/25 hover:bg-white/90 active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span>Designed by UNIQO</span>
          </a>

          <a
            href={UNIQO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-xl border border-[#164488]/25 bg-[#164488] px-4 py-2 text-xs font-semibold tracking-[0.02em] text-[#FAF8F4] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-150 hover:bg-[#123972] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span>Try UNIQO</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
