import React from 'react';

interface FloralSprayProps {
  variant?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  tone?: 'burgundy' | 'cream';
  className?: string;
}

/**
 * Self-owned botanical floral spray SVG matching the classic burgundy & gold aesthetic.
 */
export const FloralCornerSpray: React.FC<FloralSprayProps> = ({
  variant = 'top-left',
  tone = 'burgundy',
  className = '',
}) => {
  const petalMain = tone === 'burgundy' ? '#7a252d' : '#f4e8d6';
  const petalDeep = tone === 'burgundy' ? '#511419' : '#dfd0ba';
  const leafColor = tone === 'burgundy' ? '#6b705c' : '#d6b25e';
  const goldAccent = '#b58b2f';

  const transformMap: Record<NonNullable<FloralSprayProps['variant']>, string> = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: transformMap[variant] }}
    >
      {/* Delicate curving stems */}
      <path
        d="M14 148 C28 104 52 68 108 32"
        stroke={goldAccent}
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M22 118 C52 94 94 74 146 56"
        stroke={leafColor}
        strokeOpacity="0.55"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Leaves */}
      <path
        d="M42 86 C26 74 26 56 44 52 C52 68 50 78 42 86 Z"
        fill={leafColor}
        fillOpacity="0.45"
      />
      <path
        d="M74 60 C66 42 74 28 92 28 C94 46 86 56 74 60 Z"
        fill={leafColor}
        fillOpacity="0.4"
      />
      <path
        d="M96 76 C106 60 124 58 134 72 C120 82 108 82 96 76 Z"
        fill={leafColor}
        fillOpacity="0.38"
      />
      <path
        d="M32 122 C16 118 12 102 24 94 C36 102 38 114 32 122 Z"
        fill={leafColor}
        fillOpacity="0.42"
      />

      {/* Main blossom */}
      <g transform="translate(48 48)">
        <circle cx="-14" cy="-6" r="14" fill={petalMain} fillOpacity="0.82" />
        <circle cx="14" cy="-6" r="14" fill={petalMain} fillOpacity="0.82" />
        <circle cx="-10" cy="12" r="13" fill={petalMain} fillOpacity="0.88" />
        <circle cx="10" cy="12" r="13" fill={petalMain} fillOpacity="0.88" />
        <circle cx="0" cy="-16" r="13" fill={petalMain} fillOpacity="0.9" />
        <circle cx="0" cy="2" r="11" fill={petalDeep} />
        <circle cx="0" cy="2" r="4.5" fill={goldAccent} />
      </g>

      {/* Secondary bud */}
      <g transform="translate(106 32) scale(0.65)">
        <circle cx="-10" cy="-4" r="11" fill={petalMain} fillOpacity="0.8" />
        <circle cx="10" cy="-4" r="11" fill={petalMain} fillOpacity="0.8" />
        <circle cx="0" cy="8" r="11" fill={petalDeep} fillOpacity="0.9" />
        <circle cx="0" cy="0" r="4" fill={goldAccent} />
      </g>

      {/* Small gold berries */}
      <circle cx="136" cy="54" r="3" fill={goldAccent} fillOpacity="0.8" />
      <circle cx="146" cy="64" r="2.2" fill={goldAccent} fillOpacity="0.65" />
      <circle cx="22" cy="140" r="2.8" fill={goldAccent} fillOpacity="0.75" />
    </svg>
  );
};

/**
 * Embossed wax seal emblem with a classic heart crest.
 */
export const WaxSealCrest: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <div
    className={`relative inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#7e1923] via-[#590310] to-[#3f020a] border-2 border-gold/70 shadow-wax ${className}`}
    aria-hidden="true"
  >
    <div className="absolute inset-1 rounded-full border border-gold/40" />
    <svg viewBox="0 0 32 32" className="w-6 h-6 text-[#f5deb3]" fill="currentColor">
      <path d="M16 26.5s-9.2-5.9-9.2-13C6.8 9.7 9.8 7 13.1 7c1.9 0 2.9 1.1 2.9 1.1S17 7 18.9 7c3.3 0 6.3 2.7 6.3 6.5 0 7.1-9.2 13-9.2 13z" />
    </svg>
  </div>
);

/**
 * Ornamental horizontal botanical divider between invitation sections.
 */
export const BotanicalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-6 px-6 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 max-w-[110px] bg-gradient-to-r from-transparent via-burgundy/35 to-gold/60" />
    <svg viewBox="0 0 48 24" className="w-10 h-5 text-burgundy/75" fill="none">
      <path
        d="M24 19 C24 19 17 14 17 9.5 C17 7.2 18.8 5.5 21 5.5 C22.5 5.5 24 6.8 24 6.8 C24 6.8 25.5 5.5 27 5.5 C29.2 5.5 31 7.2 31 9.5 C31 14 24 19 24 19 Z"
        fill="currentColor"
      />
      <path d="M4 12 C9 9 13 10 15 12 C13 14 9 15 4 12 Z" fill="#b58b2f" fillOpacity="0.65" />
      <path d="M44 12 C39 9 35 10 33 12 C35 14 39 15 44 12 Z" fill="#b58b2f" fillOpacity="0.65" />
    </svg>
    <div className="h-px flex-1 max-w-[110px] bg-gradient-to-l from-transparent via-burgundy/35 to-gold/60" />
  </div>
);
