import React, { useEffect, useMemo, useState } from 'react';
import { Heart, MailOpen } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { cleanPendingLabel } from '../utils/assets';
import { getGuestGreeting } from '../utils/guest';
import { FloralCornerSpray, WaxSealCrest } from './FloralDecoration';

interface CoverOverlayProps {
  isOpen: boolean;
  onOpen: () => void;
}

interface HeartParticle {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  drift: string;
  opacity: number;
}

export const CoverOverlay: React.FC<CoverOverlayProps> = ({ isOpen, onOpen }) => {
  const [isLeaving, setIsLeaving] = useState(false);
  const [unmounted, setUnmounted] = useState(isOpen);

  // Lock page scroll on both <html> and <body> while cover is active
  useEffect(() => {
    const html = document.documentElement;
    if (!isOpen && !isLeaving) {
      html.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      html.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      html.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isOpen, isLeaving]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => setUnmounted(true), 600);
      return () => window.clearTimeout(timer);
    }
    setUnmounted(false);
    return undefined;
  }, [isOpen]);

  const particles = useMemo<HeartParticle[]>(
    () =>
      Array.from({ length: 14 }, (_, idx) => ({
        id: idx,
        left: `${6 + ((idx * 7) % 88)}%`,
        size: 10 + (idx % 4) * 4,
        delay: `${(idx * 0.7) % 6}s`,
        duration: `${8 + (idx % 5) * 2}s`,
        drift: `${idx % 2 === 0 ? 18 : -18}px`,
        opacity: 0.25 + (idx % 3) * 0.12,
      })),
    [],
  );

  const greeting = useMemo(() => getGuestGreeting(), []);

  const formattedCoverDate = useMemo(() => {
    const date = new Date(weddingConfig.ceremony.solarDateISO);
    if (Number.isNaN(date.getTime())) return '[PENDING]';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day} . ${month} . ${year}`;
  }, []);

  if (unmounted) return null;

  const handleOpenClick = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    // Call onOpen immediately inside the click gesture so audio playback is allowed
    onOpen();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mở thiệp mời cưới"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-burgundy-deep px-4 py-6 transition-all duration-700 ${
        isLeaving ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle radial glow behind card */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(181, 139, 47, 0.16) 0%, rgba(89, 3, 16, 0.94) 65%)',
        }}
      />

      {/* Floating heart particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {particles.map((p) => (
          <Heart
            key={p.id}
            className="animate-float-heart absolute -bottom-10 text-paper fill-paper/40"
            style={
              {
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                '--duration': p.duration,
                '--drift': p.drift,
                opacity: p.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Centered Cream Invitation Card */}
      <div className="paper-canvas relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-gold/55 px-6 py-10 text-center shadow-2xl sm:px-9 sm:py-12">
        {/* Inner ornamental border */}
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-burgundy/20" />

        {/* Symmetrical botanical corners */}
        <FloralCornerSpray
          variant="top-left"
          className="pointer-events-none absolute -left-3 -top-3 h-28 w-28 opacity-90 sm:h-32 sm:w-32"
        />
        <FloralCornerSpray
          variant="top-right"
          className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 opacity-90 sm:h-32 sm:w-32"
        />
        <FloralCornerSpray
          variant="bottom-left"
          className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 opacity-80 sm:h-28 sm:w-28"
        />
        <FloralCornerSpray
          variant="bottom-right"
          className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 opacity-80 sm:h-28 sm:w-28"
        />

        <div className="relative z-10 flex flex-col items-center">
          <WaxSealCrest className="mb-4 h-14 w-14" />

          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            {weddingConfig.invitation.coverSubtitle}
          </p>

          <h1 className="mt-2 font-display text-3xl tracking-wide text-burgundy sm:text-4xl">
            {weddingConfig.invitation.coverTitle}
          </h1>

          <div className="my-5 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

          <div className="space-y-1">
            <p className="font-script text-4xl leading-tight text-burgundy sm:text-5xl">
              {cleanPendingLabel(weddingConfig.couple.brideShort)}
            </p>
            <p className="font-serif text-xl italic text-gold-dark">&amp;</p>
            <p className="font-script text-4xl leading-tight text-burgundy sm:text-5xl">
              {cleanPendingLabel(weddingConfig.couple.groomShort)}
            </p>
          </div>

          <p className="mt-5 rounded-full border border-burgundy/25 bg-cream-surface/75 px-6 py-1.5 font-serif text-xl font-bold tracking-[0.22em] text-burgundy sm:text-2xl">
            {formattedCoverDate}
          </p>

          {greeting.isPersonalized ? (
            <div className="mt-4 max-w-[320px] space-y-0.5 text-center">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy/75">
                {greeting.prefix}
              </p>
              <p className="font-serif text-xl font-bold text-burgundy sm:text-2xl">
                {greeting.guestLabel}
              </p>
            </div>
          ) : (
            <p className="mt-4 max-w-[280px] font-lora text-xs leading-relaxed text-burgundy/80">
              {greeting.fullText}
            </p>
          )}

          <button
            type="button"
            onClick={handleOpenClick}
            className="animate-pulse-soft mt-7 inline-flex items-center gap-2.5 rounded-full border border-gold/70 bg-burgundy px-8 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-paper shadow-lg transition hover:bg-burgundy-deep active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <MailOpen className="h-4 w-4 text-gold-light" />
            <span>Mở thiệp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
