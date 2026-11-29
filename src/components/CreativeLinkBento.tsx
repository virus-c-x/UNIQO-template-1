import { ArrowUpRight, Play } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { useState, type MouseEvent } from 'react';
import { CONTACT_STRIP_FRAMES, CREATIVE_LINKS } from '../data/creatorProfile';
import {
  InstagramMark,
  OnlyFansMark,
  TelegramMark,
  TikTokMark,
  XMark,
} from './Icons';

const preventAction = (e: MouseEvent<HTMLElement>) => {
  e.preventDefault();
};

const bentoContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.055,
    },
  },
};

const bentoRowVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function CreativeLinkBento() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <motion.section
      aria-label="Creator Channels & Visual Archive"
      variants={bentoContainerVariants}
      initial="hidden"
      animate="visible"
      className="flex h-full flex-col justify-between gap-3.5"
    >
      {/* 1. Primary OnlyFans Collector Pass Ticket */}
      <motion.a
        variants={bentoRowVariants}
        href="#exclusive-access"
        onClick={preventAction}
        aria-disabled="true"
        className="group relative block overflow-hidden rounded-[22px] border border-white/25 bg-[#164488]/90 text-[#FAF8F4] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_44px_-22px_rgba(22,68,136,0.48)] transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-[0.995] cursor-default"
      >
        {/* Lightweight Riviera radial sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(250,248,244,0.16),transparent_48%)]"
        />

        <div className="relative flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF8F4]/14 text-[#FAF8F4] border border-[#FAF8F4]/20">
                <OnlyFansMark className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[11px] font-mono tracking-[0.1em] uppercase text-[#FAF8F4]/75">
                  {CREATIVE_LINKS.onlyfans.subtitle}
                </p>
                <h2 className="font-serif text-2xl font-medium leading-none tracking-[-0.01em] text-[#FAF8F4]">
                  {CREATIVE_LINKS.onlyfans.platform}
                </h2>
              </div>
            </div>
            <p className="max-w-md text-[13px] leading-relaxed text-[#FAF8F4]/85">
              {CREATIVE_LINKS.onlyfans.caption}
            </p>
          </div>

          <div className="flex min-w-0 shrink-0 flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#FAF8F4]/25 pt-3.5 sm:flex-col sm:items-end sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <span className="min-w-0 truncate font-mono text-[11px] text-[#FAF8F4]/75">
              {CREATIVE_LINKS.onlyfans.handle}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl bg-[#FAF8F4] px-4 py-2.5 text-xs font-semibold tracking-[0.02em] text-[#164488] transition-colors duration-200 group-hover:bg-[#F3EFE7] whitespace-nowrap shrink-0">
              <span>{CREATIVE_LINKS.onlyfans.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </motion.a>

      {/* 2. Visual Media Duet: Instagram (Daily Life) & TikTok (Short Videos) */}
      <motion.div
        variants={bentoRowVariants}
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
      >
        {/* Instagram Visual Card */}
        <a
          href="#instagram"
          onClick={preventAction}
          aria-disabled="true"
          className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/75 bg-[#FAF8F4]/68 p-3 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-white hover:bg-[#FAF8F4]/84 cursor-default"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#EAE3D5]">
            {!failedImages['instagram'] ? (
              <img
                src={CREATIVE_LINKS.instagram.image}
                alt={CREATIVE_LINKS.instagram.imageAlt}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => markFailed('instagram')}
                className="h-full w-full object-cover object-center transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#EAE3D5] text-xs font-mono text-[#6B6257]">
                {CREATIVE_LINKS.instagram.meta}
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1613]/55 via-transparent to-transparent"
            />
            <span className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[10px] tracking-[0.08em] uppercase text-[#FAF8F4]">
              {CREATIVE_LINKS.instagram.meta}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-0.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1A1613]/12 bg-[#F3EFE7] text-[#1A1613]">
                <InstagramMark className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#1A1613]">
                  {CREATIVE_LINKS.instagram.platform}
                </p>
                <p className="truncate text-xs text-[#6B6257]">
                  {CREATIVE_LINKS.instagram.subtitle} · {CREATIVE_LINKS.instagram.handle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B6257] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A1613]" />
          </div>
        </a>

        {/* TikTok Reel-Framed Card */}
        <a
          href="#tiktok"
          onClick={preventAction}
          aria-disabled="true"
          className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/75 bg-[#FAF8F4]/68 p-3 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-white hover:bg-[#FAF8F4]/84 cursor-default"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#1A1613]">
            {!failedImages['tiktok'] ? (
              <img
                src={CREATIVE_LINKS.tiktok.image}
                alt={CREATIVE_LINKS.tiktok.imageAlt}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => markFailed('tiktok')}
                className="h-full w-full object-cover object-center transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#2B2520] text-xs font-mono text-[#FAF8F4]">
                REEL PREVIEW
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1613]/65 via-black/15 to-transparent"
            />
            {/* Visual Reel Viewfinder & Play Reticle */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F4]/50 bg-[#1A1613]/45 text-[#FAF8F4] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
            </div>
            <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] tabular-nums tracking-[0.06em] text-[#FAF8F4]/90">
              {CREATIVE_LINKS.tiktok.duration}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-0.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1A1613]/12 bg-[#F3EFE7] text-[#1A1613]">
                <TikTokMark className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#1A1613]">
                  {CREATIVE_LINKS.tiktok.platform}
                </p>
                <p className="truncate text-xs text-[#6B6257]">
                  {CREATIVE_LINKS.tiktok.subtitle} · {CREATIVE_LINKS.tiktok.handle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B6257] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A1613]" />
          </div>
        </a>
      </motion.div>

      {/* 3. Editorial Dispatch & Community Lounge Pair: X (Updates) + Telegram (Community) */}
      <motion.div
        variants={bentoRowVariants}
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-12"
      >
        {/* X — Micro-Dispatch Quote Tile */}
        <a
          href="#x-updates"
          onClick={preventAction}
          aria-disabled="true"
          className="group flex flex-col justify-between gap-3 rounded-[20px] border border-white/65 bg-[#EAE3D5]/62 p-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-white/90 hover:bg-[#EAE3D5]/78 sm:col-span-7 cursor-default"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF8F4] text-[#1A1613] border border-[#1A1613]/10">
                <XMark className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight text-[#1A1613]">
                  {CREATIVE_LINKS.twitter.platform} · {CREATIVE_LINKS.twitter.subtitle}
                </p>
                <p className="font-mono text-[11px] text-[#6B6257]">
                  {CREATIVE_LINKS.twitter.handle}
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] text-[#6B6257]">
              {CREATIVE_LINKS.twitter.timestamp}
            </span>
          </div>

          <p className="font-serif text-[15px] italic leading-snug text-[#1A1613]">
            “{CREATIVE_LINKS.twitter.dispatchQuote}”
          </p>
        </a>

        {/* Telegram — Espresso-Ink Community Card */}
        <a
          href="#telegram-community"
          onClick={preventAction}
          aria-disabled="true"
          className="group flex flex-col justify-between gap-3 rounded-[20px] border border-white/15 bg-[#1A1613]/88 p-4 text-[#FAF8F4] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#1A1613]/95 sm:col-span-5 cursor-default"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FAF8F4]/15 bg-[#FAF8F4]/10 text-[#FAF8F4]">
              <TelegramMark className="h-4 w-4" />
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#FAF8F4]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAF8F4]" />
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold leading-tight text-[#FAF8F4]">
              {CREATIVE_LINKS.telegram.platform} — {CREATIVE_LINKS.telegram.subtitle}
            </p>
            <p className="text-xs leading-relaxed text-[#FAF8F4]/72">
              {CREATIVE_LINKS.telegram.note}
            </p>
            <p className="pt-0.5 font-mono text-[10px] text-[#FAF8F4]/55">
              {CREATIVE_LINKS.telegram.handle}
            </p>
          </div>
        </a>
      </motion.div>

      {/* 4. Compact 35mm Analog Contact Strip Preview */}
      <motion.div
        variants={bentoRowVariants}
        className="rounded-[20px] border border-white/75 bg-[#FAF8F4]/68 p-3 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
      >
        <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-mono tracking-[0.08em] uppercase text-[#6B6257]">
          <span>Contact Sheet · Preview Plates</span>
          <span className="tabular-nums">3 Frames</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {CONTACT_STRIP_FRAMES.map((frame) => (
            <a
              key={frame.id}
              href={`#${frame.id}`}
              onClick={preventAction}
              aria-disabled="true"
              className="group relative aspect-[16/10] overflow-hidden rounded-xl bg-[#EAE3D5] cursor-default"
            >
              {!failedImages[frame.id] ? (
                <img
                  src={frame.image}
                  alt={frame.alt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(frame.id)}
                  className="h-full w-full object-cover object-center grayscale-[28%] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#EAE3D5] font-mono text-[10px] text-[#6B6257]">
                  {frame.code}
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1613]/75 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-2 bottom-1.5 flex items-center justify-between text-[10px] text-[#FAF8F4]">
                <span className="truncate font-medium">{frame.title}</span>
                <span className="font-mono text-[9px] tabular-nums opacity-75">
                  {frame.code}
                </span>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
