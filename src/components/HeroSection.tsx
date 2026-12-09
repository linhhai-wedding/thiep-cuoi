import React, { useMemo } from 'react';
import { weddingConfig } from '../config/wedding';
import { cleanPendingLabel, resolveAssetUrl } from '../utils/assets';
import { FloralCornerSpray, WaxSealCrest } from './FloralDecoration';

export const HeroSection: React.FC = () => {
  const heroPhotoSrc = resolveAssetUrl(weddingConfig.media.heroPhoto);
  const castleBgSrc = resolveAssetUrl('assets/textures/castle-bg.svg');

  const formattedDate = useMemo(() => {
    const d = new Date(weddingConfig.ceremony.solarDateISO);
    if (Number.isNaN(d.getTime())) return '[PENDING]';
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day} • ${month} • ${year}`;
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 pb-12 pt-10 text-center sm:px-8 sm:pt-14"
    >
      {/* Subtle architectural manor silhouette backdrop */}
      <img
        src={castleBgSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-6 w-[640px] max-w-none -translate-x-1/2 select-none opacity-80"
      />

      <FloralCornerSpray
        variant="top-left"
        className="animate-dr-float pointer-events-none absolute -left-6 -top-4 h-32 w-32 opacity-75 sm:h-40 sm:w-40"
      />
      <FloralCornerSpray
        variant="top-right"
        className="animate-dr-float pointer-events-none absolute -right-6 -top-4 h-32 w-32 opacity-75 sm:h-40 sm:w-40"
      />

      <div className="relative z-10 mx-auto flex max-w-[540px] flex-col items-center">
        {/* Top Tagline */}
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gold/70" />
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.34em] text-gold-dark">
            {weddingConfig.invitation.coverSubtitle}
          </span>
          <span className="h-px w-8 bg-gold/70" />
        </div>

        <p className="mt-2 font-serif text-lg font-semibold tracking-[0.22em] text-burgundy/85 sm:text-xl">
          {formattedDate}
        </p>

        {/* Layered Open Burgundy Envelope + Tilted Polaroid */}
        <div className="relative mt-8 flex w-full max-w-[330px] flex-col items-center sm:max-w-[360px]">
          {/* Envelope back & inner liner */}
          <div
            aria-hidden="true"
            className="absolute inset-x-3 bottom-0 top-14 rounded-2xl border border-gold/40 bg-burgundy-deep shadow-envelope"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-5 bottom-2 top-16 rounded-xl border border-gold/25 bg-[#6a1821]"
          />

          {/* Tilted Hero Polaroid emerging from the envelope */}
          <div className="animate-polaroid-float relative z-10 w-[82%] rounded-sm border border-burgundy/15 bg-[#fffdf8] p-2.5 pb-7 shadow-polaroid sm:p-3 sm:pb-8">
            <div className="aspect-[3/4] w-full overflow-hidden bg-cream-surface">
              <img
                src={heroPhotoSrc}
                alt={weddingConfig.media.heroPhotoAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-script text-2xl text-burgundy">
              {cleanPendingLabel(weddingConfig.couple.brideShort)} &amp;{' '}
              {cleanPendingLabel(weddingConfig.couple.groomShort)}
            </p>
          </div>

          {/* Front envelope pocket V-fold */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-20 -mt-12 h-20 w-[94%] overflow-hidden rounded-b-2xl"
          >
            <svg viewBox="0 0 360 90" preserveAspectRatio="none" className="h-full w-full">
              <path d="M0 0 L180 56 L360 0 L360 90 L0 90 Z" fill="#511419" />
              <path
                d="M0 0 L180 56 L360 0"
                fill="none"
                stroke="#b58b2f"
                strokeOpacity="0.65"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Gold Heart Wax Seal */}
          <div className="relative z-30 -mt-12">
            <WaxSealCrest className="h-12 w-12" />
          </div>
        </div>

        {/* Couple Names with Oversized & Watermark */}
        <div className="relative mt-8 w-full py-4">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[120px] font-bold italic leading-none text-burgundy/[0.06] sm:text-[150px]"
          >
            &amp;
          </span>

          <div className="relative z-10 flex flex-col items-center gap-1">
            <h1 className="font-script text-5xl leading-tight text-burgundy sm:text-6xl">
              {cleanPendingLabel(weddingConfig.couple.brideShort)}
            </h1>
            <span className="font-serif text-lg italic text-gold-dark">&amp;</span>
            <h2 className="font-script text-5xl leading-tight text-burgundy sm:text-6xl">
              {cleanPendingLabel(weddingConfig.couple.groomShort)}
            </h2>
          </div>
        </div>

        <p className="mt-2 max-w-[440px] font-lora text-sm italic leading-relaxed text-burgundy/85">
          {weddingConfig.invitation.storyQuote}
        </p>
      </div>
    </section>
  );
};
