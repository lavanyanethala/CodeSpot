import React, { useEffect, useRef } from 'react';

/**
 * AnimatedCursorBackground
 * Subtle, high-performance ambient mesh background.
 * Creates an elegant atmospheric depth without distracting particle clutter.
 * Uses palette accents:
 * - Sky Blue: #9DCAE1
 * - Ice Blue: #D1DFE8
 * - Dark Mauve: #8D5D73
 */
export default function AnimatedCursorBackground({ theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Smooth lerping coordinates
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2
    };

    // Very subtle ambient nodes with slow floating drift
    const nodes = [
      { x: width * 0.2, y: height * 0.25, vx: 0.1, vy: 0.08, r: 260, color: '#9DCAE1' },
      { x: width * 0.8, y: height * 0.35, vx: -0.08, vy: 0.12, r: 280, color: '#8D5D73' },
      { x: width * 0.5, y: height * 0.8, vx: 0.06, vy: -0.07, r: 320, color: '#D1DFE8' }
    ];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const isDark = theme === 'dark';

      // 1. Draw subtle ambient glowing pools with gentle drift
      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < -100 || node.x > width + 100) node.vx *= -1;
        if (node.y < -100 || node.y > height + 100) node.vy *= -1;

        // Subtle mouse parallax influence
        const parallaxX = (mouse.x - width / 2) * (0.015 * (i + 1));
        const parallaxY = (mouse.y - height / 2) * (0.015 * (i + 1));
        const posX = node.x + parallaxX;
        const posY = node.y + parallaxY;

        const grad = ctx.createRadialGradient(posX, posY, 0, posX, posY, node.r);

        if (isDark) {
          if (node.color === '#9DCAE1') {
            grad.addColorStop(0, 'rgba(157, 202, 225, 0.045)');
            grad.addColorStop(1, 'rgba(157, 202, 225, 0)');
          } else if (node.color === '#8D5D73') {
            grad.addColorStop(0, 'rgba(141, 93, 115, 0.035)');
            grad.addColorStop(1, 'rgba(141, 93, 115, 0)');
          } else {
            grad.addColorStop(0, 'rgba(209, 223, 232, 0.025)');
            grad.addColorStop(1, 'rgba(209, 223, 232, 0)');
          }
        } else {
          if (node.color === '#9DCAE1') {
            grad.addColorStop(0, 'rgba(157, 202, 225, 0.09)');
            grad.addColorStop(1, 'rgba(157, 202, 225, 0)');
          } else if (node.color === '#8D5D73') {
            grad.addColorStop(0, 'rgba(141, 93, 115, 0.06)');
            grad.addColorStop(1, 'rgba(141, 93, 115, 0)');
          } else {
            grad.addColorStop(0, 'rgba(209, 223, 232, 0.07)');
            grad.addColorStop(1, 'rgba(209, 223, 232, 0)');
          }
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(posX, posY, node.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Subtle, quiet ambient spotlight around pointer
      const pointerRadius = 180;
      const pointerGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, pointerRadius);

      if (isDark) {
        pointerGrad.addColorStop(0, 'rgba(157, 202, 225, 0.03)');
        pointerGrad.addColorStop(1, 'rgba(157, 202, 225, 0)');
      } else {
        pointerGrad.addColorStop(0, 'rgba(157, 202, 225, 0.06)');
        pointerGrad.addColorStop(1, 'rgba(157, 202, 225, 0)');
      }

      ctx.fillStyle = pointerGrad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, pointerRadius, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
}
