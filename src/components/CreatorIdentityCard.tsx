import { motion, type Variants } from 'motion/react';
import { useState } from 'react';
import { CREATOR_IDENTITY } from '../data/creatorProfile';
import { OnlyFansMark, VerifiedInkSeal } from './Icons';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: [0.16, 1, 0.3, 1],
      when: 'beforeChildren',
      staggerChildren: 0.06,
    },
  },
};

const childVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function CreatorIdentityCard() {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.aside
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="flex h-full flex-col justify-between rounded-[24px] border border-white/75 bg-[#FAF8F4]/68 p-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_20px_48px_-26px_rgba(26,22,19,0.18)] sm:p-5"
    >
      {/* Framed Creator Portrait with Integrated OnlyFans Identity Stamp */}
      <motion.div
        variants={childVariants}
        className="relative overflow-hidden rounded-2xl border border-[#1A1613]/10 bg-[#EAE3D5] aspect-[4/4.6] sm:aspect-[4/4.3] lg:flex-1 lg:min-h-[310px]"
      >
        {!imageError ? (
          <img
            src={CREATOR_IDENTITY.portrait}
            alt={CREATOR_IDENTITY.portraitAlt}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#EAE3D5] p-6 text-center">
            <span className="font-serif text-2xl text-[#1A1613]">
              {CREATOR_IDENTITY.name}
            </span>
            <span className="mt-1 font-mono text-xs text-[#6B6257]">
              {CREATOR_IDENTITY.username}
            </span>
          </div>
        )}

        {/* Measured bottom scrim for legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A1613]/75 via-[#1A1613]/25 to-transparent"
        />

        {/* Distinctive OnlyFans Identity Element integrated directly on the plate */}
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 rounded-xl border border-[#FAF8F4]/25 bg-[#164488]/90 px-3.5 py-2.5 text-[#FAF8F4] backdrop-blur-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <OnlyFansMark className="h-4 w-4 shrink-0 text-[#FAF8F4]" />
            <span className="truncate text-[11px] font-medium tracking-[0.06em] uppercase">
              {CREATOR_IDENTITY.onlyfansBadgeText}
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.08em] text-[#FAF8F4]/75 shrink-0">
            NO. 042
          </span>
        </div>
      </motion.div>

      {/* Creator Name, Username & Concise Bio */}
      <motion.div variants={childVariants} className="mt-4 space-y-2 pt-1">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="truncate font-serif text-[28px] font-medium leading-[1.08] tracking-[-0.015em] text-[#1A1613] sm:text-[32px]">
              {CREATOR_IDENTITY.name}
            </h1>
            <VerifiedInkSeal />
          </div>
        </div>

        <p className="font-mono text-xs tracking-[0.02em] text-[#164488]">
          {CREATOR_IDENTITY.username}
        </p>

        <p className="text-[13.5px] leading-[1.58] text-[#4E463E]">
          {CREATOR_IDENTITY.description}
        </p>
      </motion.div>
    </motion.aside>
  );
}
