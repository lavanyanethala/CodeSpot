import React from 'react';

/**
 * Minimal geometric CodeSpot project title wordmark (Outfit / Space Grotesk).
 */
export default function CodeSpotLogo({ variant = 'light', compact = false }) {
  const isDarkSurface = variant === 'dark';

  return (
    <div className="inline-flex items-baseline select-none text-left">
      <span
        className={`font-brand uppercase font-bold tracking-[0.18em] leading-none transition-colors ${
          compact ? 'text-[17px]' : 'text-[19px] sm:text-[21px]'
        } ${isDarkSurface ? 'text-white' : 'text-[#0F172A]'}`}
      >
        CODE<span className="font-medium opacity-75">SPOT</span>
      </span>
    </div>
  );
}
