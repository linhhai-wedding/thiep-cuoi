import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { cleanPendingLabel } from '../utils/assets';

export const Footer: React.FC = () => {
  const { couple, ceremony, invitation } = weddingConfig;

  const year = useMemo(() => {
    const d = new Date(ceremony.solarDateISO);
    return Number.isNaN(d.getTime()) ? new Date().getFullYear() : d.getFullYear();
  }, [ceremony.solarDateISO]);

  return (
    <footer className="mt-10 bg-burgundy px-6 py-10 text-center text-cream-surface">
      <div className="mx-auto flex max-w-[480px] flex-col items-center">
        <Heart className="h-5 w-5 fill-gold-light text-gold-light" />
        <p className="mt-3 font-script text-4xl text-paper">
          {cleanPendingLabel(couple.brideShort)} &amp; {cleanPendingLabel(couple.groomShort)}
        </p>
        <p className="mt-2 font-lora text-xs italic leading-relaxed text-cream-surface/85">
          {invitation.footerMessage}
        </p>
        <div className="mt-5 h-px w-20 bg-gold/40" />
        <p className="mt-3 font-sans text-[10px] uppercase tracking-[0.25em] text-gold-light/85">
          Thank You • {year}
        </p>
      </div>
    </footer>
  );
};
