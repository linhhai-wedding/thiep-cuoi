import React, { useMemo } from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { cleanPendingLabel } from '../utils/assets';
import { FloralCornerSpray } from './FloralDecoration';

export const WeddingInfoSection: React.FC = () => {
  const { parents, couple, ceremony } = weddingConfig;

  const solarDateFormatted = useMemo(() => {
    const d = new Date(ceremony.solarDateISO);
    if (Number.isNaN(d.getTime())) return '[PENDING]';
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day} / ${month} / ${year}`;
  }, [ceremony.solarDateISO]);

  return (
    <section id="wedding-info" className="px-4 py-6 sm:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-gold/45 bg-burgundy px-5 py-10 text-center text-cream-surface shadow-envelope sm:px-10 sm:py-12">
        {/* Subtle inner border */}
        <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/25" />

        {/* Cream floral accents */}
        <FloralCornerSpray
          variant="top-left"
          tone="cream"
          className="pointer-events-none absolute -left-5 -top-5 h-28 w-28 opacity-20 sm:h-32 sm:w-32"
        />
        <FloralCornerSpray
          variant="bottom-right"
          tone="cream"
          className="pointer-events-none absolute -bottom-5 -right-5 h-32 w-32 opacity-30 sm:h-36 sm:w-36"
        />

        <div className="relative z-10">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            Gia Đình Hai Bên
          </p>

          {/* Two-column Parents */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-b border-gold/25 pb-7 sm:grid-cols-2 sm:gap-8">
            <div className="space-y-1.5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Nhà Gái
              </h3>
              <p className="font-serif text-lg font-medium text-paper">
                {parents.brideSide.father}
              </p>
              <p className="font-serif text-lg font-medium text-paper">
                {parents.brideSide.mother}
              </p>
              <p className="pt-1 font-sans text-xs text-cream-surface/75">
                {parents.brideSide.address}
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Nhà Trai
              </h3>
              <p className="font-serif text-lg font-medium text-paper">
                {parents.groomSide.father}
              </p>
              <p className="font-serif text-lg font-medium text-paper">
                {parents.groomSide.mother}
              </p>
              <p className="pt-1 font-sans text-xs text-cream-surface/75">
                {parents.groomSide.address}
              </p>
            </div>
          </div>

          {/* Ceremony Title & Couple Full Names */}
          <div className="mt-7">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
              Trân Trọng Báo Tin
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-wider text-paper sm:text-3xl">
              {ceremony.title}
            </h2>

            <div className="mt-5 space-y-1.5">
              <p className="font-script text-4xl text-paper sm:text-5xl">
                {cleanPendingLabel(couple.bride)}
              </p>
              <p className="font-serif text-base italic text-gold-light">&amp;</p>
              <p className="font-script text-4xl text-paper sm:text-5xl">
                {cleanPendingLabel(couple.groom)}
              </p>
            </div>
          </div>

          {/* Solar + Lunar Date & Times */}
          <div className="mx-auto mt-7 max-w-[460px] rounded-2xl border border-gold/30 bg-burgundy-deep/65 px-5 py-5">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-gold-light">
                <Clock className="h-4 w-4" />
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em]">
                  {ceremony.displayTime}
                </span>
              </div>

              <div className="flex items-center gap-2 text-paper">
                <CalendarDays className="h-5 w-5 text-gold-light" />
                <span className="font-serif text-2xl font-semibold tracking-[0.14em] sm:text-3xl">
                  {solarDateFormatted}
                </span>
              </div>

              <p className="font-lora text-xs italic text-cream-surface/85">
                ({ceremony.lunarDateText})
              </p>
              <p className="mt-1 font-sans text-xs text-cream-surface/80">
                {ceremony.receptionTime}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
