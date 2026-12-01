import { useEffect } from 'react';

/**
 * useLenisScroll
 * Smooth scroll momentum engine mimicking Lenis physics
 * using requestAnimationFrame and smooth inertia interpolation.
 */
export function useLenisScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let isScrolling = false;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = null;

    const ease = 0.085; // Inertia damping factor

    const onWheel = (e) => {
      // Allow default scroll in code editors and textareas
      if (e.target.closest('textarea, .code-editor, pre, .no-lenis')) {
        return;
      }

      e.preventDefault();
      targetY += e.deltaY;
      targetY = Math.max(0, Math.min(targetY, document.body.scrollHeight - window.innerHeight));

      if (!isScrolling) {
        isScrolling = true;
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    const updateScroll = () => {
      currentY += (targetY - currentY) * ease;

      if (Math.abs(targetY - currentY) > 0.5) {
        window.scrollTo(0, currentY);
        rafId = requestAnimationFrame(updateScroll);
      } else {
        window.scrollTo(0, targetY);
        currentY = targetY;
        isScrolling = false;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', onWheel);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);
}

export default useLenisScroll;
