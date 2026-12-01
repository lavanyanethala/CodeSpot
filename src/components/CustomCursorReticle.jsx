import React, { useState, useEffect } from 'react';

/**
 * CustomCursorReticle
 * Sleek precision reticle cursor for desktop (disabled on touch/mobile)
 * Morphs into a target/pointing ring over interactive cards and action buttons.
 */
export default function CustomCursorReticle({ isDark }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on touch devices
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      if (!target) return;

      const interactive = target.closest('button, a, input, select, textarea, [role="button"], .interactive-target, .bento-card-spotlight');
      if (interactive) {
        setIsHovered(true);
        setIsPointer(true);
      } else {
        setIsHovered(false);
        setIsPointer(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="custom-cursor-root fixed top-0 left-0 z-[9999] pointer-events-none select-none transition-opacity duration-150"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        opacity: isVisible ? 1 : 0
      }}
    >
      {/* Precision Center Crosshair Dot */}
      <div
        className={`w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
          isPointer
            ? isDark
              ? 'bg-[#8F7CE4] scale-150 shadow-[0_0_10px_#8F7CE4]'
              : 'bg-[#8F7CE4] scale-150 shadow-[0_0_10px_#8F7CE4]'
            : isDark
              ? 'bg-[#8F7CE4]/80'
              : 'bg-[#8F7CE4]/80'
        }`}
      />

      {/* Target Ring (Expands & Rotates on Hover) */}
      <div
        className={`absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200 pointer-events-none ${
          isHovered
            ? isDark
              ? 'w-10 h-10 border-[#8F7CE4] border-dashed animate-spin opacity-90 scale-100'
              : 'w-10 h-10 border-[#8F7CE4] border-dashed animate-spin opacity-90 scale-100'
            : isDark
              ? 'w-6 h-6 border-[#8F7CE4]/40 opacity-50 scale-75'
              : 'w-6 h-6 border-[#8F7CE4]/40 opacity-50 scale-75'
        }`}
        style={{ animationDuration: '6s' }}
      />
    </div>
  );
}
