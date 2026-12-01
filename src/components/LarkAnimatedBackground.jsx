import React from 'react';

export default function LarkAnimatedBackground({ isDark = true }) {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 select-none">
      {/* 1. DYNAMIC CHROMATIC MESH GRADIENT GLOWS */}
      <div
        className={`absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-[120px] transition-all duration-1000 ${
          isDark
            ? 'bg-gradient-to-tr from-indigo-600/25 via-purple-600/20 to-sky-500/20'
            : 'bg-gradient-to-tr from-indigo-300/35 via-purple-200/40 to-sky-200/35'
        }`}
        style={{ animation: 'meshPulse1 14s ease-in-out infinite alternate' }}
      />
      <div
        className={`absolute top-1/4 -right-28 w-[550px] h-[550px] rounded-full blur-[130px] transition-all duration-1000 ${
          isDark
            ? 'bg-gradient-to-bl from-pink-600/20 via-rose-500/15 to-amber-500/15'
            : 'bg-gradient-to-bl from-pink-300/35 via-rose-200/35 to-amber-200/30'
        }`}
        style={{ animation: 'meshPulse2 18s ease-in-out infinite alternate' }}
      />
      <div
        className={`absolute -bottom-40 left-1/3 w-[650px] h-[650px] rounded-full blur-[140px] transition-all duration-1000 ${
          isDark
            ? 'bg-gradient-to-t from-sky-600/20 via-teal-500/15 to-indigo-600/15'
            : 'bg-gradient-to-t from-sky-200/40 via-teal-100/35 to-indigo-200/35'
        }`}
        style={{ animation: 'meshPulse3 16s ease-in-out infinite alternate' }}
      />

      {/* 2. 3D FLOATING TORUSES (DONUTS) - MATCHING LARK / MAGICSHARE VIDEO */}
      
      {/* Torus 1: Vibrant Coral / Orange 3D Donut (Top Left) */}
      <div
        className="absolute top-16 left-12 sm:left-24 w-28 h-28 sm:w-36 sm:h-36 opacity-85"
        style={{
          animation: 'floatTorus1 9s ease-in-out infinite',
          filter: isDark ? 'drop-shadow(0 20px 30px rgba(249, 115, 22, 0.25))' : 'drop-shadow(0 15px 25px rgba(249, 115, 22, 0.2))'
        }}
      >
        <svg viewBox="0 0 160 160" className="w-full h-full">
          <defs>
            <radialGradient id="torusGradOrange" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fed7aa" />
              <stop offset="35%" stopColor="#fb923c" />
              <stop offset="70%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#9a3412" />
            </radialGradient>
            <radialGradient id="torusHoleShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="75%" stopColor="rgba(0,0,0,0.15)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.4)" />
            </radialGradient>
          </defs>
          {/* Main 3D Donut Ring */}
          <path
            d="M 80, 20
               A 60,60 0 1,0 80,140
               A 60,60 0 1,0 80,20
               M 80, 52
               A 28,28 0 1,1 80,108
               A 28,28 0 1,1 80,52 Z"
            fill="url(#torusGradOrange)"
          />
          {/* Shading overlay for hole depth */}
          <circle cx="80" cy="80" r="28" fill="url(#torusHoleShadow)" />
          {/* Specular gloss highlight curve */}
          <ellipse cx="68" cy="40" rx="20" ry="6" fill="#ffffff" opacity="0.45" transform="rotate(-15 68 40)" />
        </svg>
      </div>

      {/* Torus 2: Sky Cyan 3D Donut (Bottom Right) */}
      <div
        className="absolute bottom-24 right-16 sm:right-32 w-32 h-32 sm:w-44 sm:h-44 opacity-80"
        style={{
          animation: 'floatTorus2 12s ease-in-out infinite',
          filter: isDark ? 'drop-shadow(0 20px 35px rgba(56, 189, 248, 0.3))' : 'drop-shadow(0 15px 25px rgba(56, 189, 248, 0.25))'
        }}
      >
        <svg viewBox="0 0 160 160" className="w-full h-full">
          <defs>
            <radialGradient id="torusGradCyan" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="35%" stopColor="#38bdf8" />
              <stop offset="70%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#075985" />
            </radialGradient>
          </defs>
          <path
            d="M 80, 22
               A 58,58 0 1,0 80,138
               A 58,58 0 1,0 80,22
               M 80, 54
               A 26,26 0 1,1 80,106
               A 26,26 0 1,1 80,54 Z"
            fill="url(#torusGradCyan)"
          />
          <ellipse cx="64" cy="42" rx="18" ry="5" fill="#ffffff" opacity="0.5" transform="rotate(-20 64 42)" />
        </svg>
      </div>

      {/* Torus 3: Lilac / Violet 3D Floating Ring (Center Right) */}
      <div
        className="absolute top-1/3 right-8 sm:right-16 w-20 h-20 sm:w-28 sm:h-28 opacity-75 hidden md:block"
        style={{
          animation: 'floatTorus3 10s ease-in-out infinite',
          filter: isDark ? 'drop-shadow(0 15px 25px rgba(168, 85, 247, 0.25))' : 'drop-shadow(0 10px 20px rgba(168, 85, 247, 0.2))'
        }}
      >
        <svg viewBox="0 0 140 140" className="w-full h-full">
          <defs>
            <radialGradient id="torusGradPurple" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#f3e8ff" />
              <stop offset="40%" stopColor="#c084fc" />
              <stop offset="75%" stopColor="#7e22ce" />
              <stop offset="100%" stopColor="#4c1d95" />
            </radialGradient>
          </defs>
          <path
            d="M 70, 20
               A 50,50 0 1,0 70,120
               A 50,50 0 1,0 70,20
               M 70, 48
               A 22,22 0 1,1 70,92
               A 22,22 0 1,1 70,48 Z"
            fill="url(#torusGradPurple)"
          />
          <ellipse cx="58" cy="36" rx="14" ry="4" fill="#ffffff" opacity="0.45" transform="rotate(-15 58 36)" />
        </svg>
      </div>

      {/* 3. 3D GLOSSY IRIDESCENT GLASS SPHERES / BUBBLES */}
      {/* Glass Sphere 1 (Top Center Left) */}
      <div
        className="absolute top-28 left-1/3 w-16 h-16 sm:w-20 sm:h-20 rounded-full"
        style={{
          animation: 'bobBubble1 8s ease-in-out infinite',
          background: 'radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.3) 25%, rgba(147, 197, 253, 0.35) 60%, rgba(99, 102, 241, 0.2) 100%)',
          boxShadow: isDark
            ? 'inset -4px -4px 10px rgba(99, 102, 241, 0.4), 0 15px 30px rgba(0, 0, 0, 0.35)'
            : 'inset -4px -4px 10px rgba(99, 102, 241, 0.2), 0 15px 25px rgba(99, 102, 241, 0.15)',
          backdropFilter: 'blur(3px)'
        }}
      >
        {/* Specular dot */}
        <div className="w-2.5 h-2.5 rounded-full bg-white opacity-90 absolute top-3.5 left-4 blur-[0.5px]" />
      </div>

      {/* Glass Sphere 2 (Bottom Left) */}
      <div
        className="absolute bottom-20 left-20 sm:left-40 w-12 h-12 sm:w-16 sm:h-16 rounded-full"
        style={{
          animation: 'bobBubble2 11s ease-in-out infinite',
          background: 'radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.9) 0%, rgba(244, 114, 182, 0.3) 40%, rgba(168, 85, 247, 0.25) 80%, transparent 100%)',
          boxShadow: 'inset -3px -3px 8px rgba(236, 72, 153, 0.35), 0 12px 24px rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(2px)'
        }}
      >
        <div className="w-2 h-2 rounded-full bg-white opacity-85 absolute top-3 left-3" />
      </div>

      {/* Glass Sphere 3 (Top Right Corner) */}
      <div
        className="absolute top-12 right-1/4 w-10 h-10 sm:w-14 sm:h-14 rounded-full opacity-70"
        style={{
          animation: 'bobBubble3 9s ease-in-out infinite',
          background: 'radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.85) 0%, rgba(56, 189, 248, 0.4) 50%, rgba(14, 165, 233, 0.2) 100%)',
          boxShadow: 'inset -2px -2px 6px rgba(56, 189, 248, 0.4)'
        }}
      />

      {/* 4. FLOWING 3D GRADIENT SILK RIBBON (MATCHING VIDEO'S CURVED BANNERS) */}
      <div className="absolute top-1/2 -left-20 w-[480px] h-[320px] opacity-40 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 500 300" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#ec4899" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path
            d="M -20,160 C 80,80 180,240 280,140 C 380,40 440,200 520,120"
            fill="none"
            stroke="url(#ribbonGrad)"
            strokeWidth="32"
            strokeLinecap="round"
            style={{
              animation: 'waveRibbon 12s ease-in-out infinite alternate',
              filter: 'blur(1.5px)'
            }}
          />
        </svg>
      </div>

      {/* 5. FLOATING MICRO GEOMETRIC GEMS (PILLS & DIAMONDS) */}
      {/* Floating 3D Pill (Cyan) */}
      <div
        className="absolute bottom-1/3 left-16 w-8 h-16 rounded-full opacity-70 rotate-45 hidden md:block"
        style={{
          animation: 'floatGem1 7s ease-in-out infinite',
          background: 'linear-gradient(135deg, #38bdf8, #0284c7)',
          boxShadow: '0 10px 20px rgba(56, 189, 248, 0.3)'
        }}
      />

      {/* Floating 3D Pill (Pink/Purple) */}
      <div
        className="absolute top-2/3 right-1/4 w-7 h-14 rounded-full opacity-60 -rotate-30 hidden md:block"
        style={{
          animation: 'floatGem2 8s ease-in-out infinite',
          background: 'linear-gradient(135deg, #f472b6, #c084fc)',
          boxShadow: '0 8px 16px rgba(244, 114, 182, 0.25)'
        }}
      />

      {/* STYLES & HARDWARE-ACCELERATED ANIMATION KEYFRAMES */}
      <style>{`
        @keyframes floatTorus1 {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(12px, -24px, 0) rotate(35deg) scale(1.05);
          }
        }

        @keyframes floatTorus2 {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(-18px, -28px, 0) rotate(-45deg) scale(1.04);
          }
        }

        @keyframes floatTorus3 {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(10px, -18px, 0) rotate(50deg) scale(1.06);
          }
        }

        @keyframes bobBubble1 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-10px, -22px, 0);
          }
        }

        @keyframes bobBubble2 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(14px, -20px, 0);
          }
        }

        @keyframes bobBubble3 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(8px, -15px, 0);
          }
        }

        @keyframes waveRibbon {
          0% {
            transform: translate3d(0, 0, 0) scaleY(1);
          }
          100% {
            transform: translate3d(15px, -20px, 0) scaleY(1.15);
          }
        }

        @keyframes floatGem1 {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(45deg);
          }
          50% {
            transform: translate3d(8px, -16px, 0) rotate(60deg);
          }
        }

        @keyframes floatGem2 {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(-30deg);
          }
          50% {
            transform: translate3d(-10px, -18px, 0) rotate(-15deg);
          }
        }

        @keyframes meshPulse1 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            transform: translate3d(40px, 30px, 0) scale(1.15);
          }
        }

        @keyframes meshPulse2 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            transform: translate3d(-35px, -25px, 0) scale(1.12);
          }
        }

        @keyframes meshPulse3 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            transform: translate3d(25px, -30px, 0) scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}
