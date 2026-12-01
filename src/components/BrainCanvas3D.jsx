import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Activity, Zap } from 'lucide-react';

export default function BrainCanvas3D({ isDark = false, onOpenSandbox }) {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Smooth mouse move parallax tracking
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[460px] flex items-center justify-center select-none overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Ambient Radial Spotlight behind brain */}
      <div
        className={`absolute w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
          isDark
            ? 'bg-gradient-to-tr from-indigo-600/25 via-pink-600/20 to-sky-500/15'
            : 'bg-gradient-to-tr from-violet-300/40 via-pink-200/50 to-sky-200/40'
        }`}
        style={{
          transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`
        }}
      />

      {/* 3D PARALLAX STAGE WRAPPER */}
      <div
        className="relative flex flex-col items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${mousePos.x * 12}deg) rotateX(${-mousePos.y * 10}deg) translateZ(0)`
        }}
      >
        {/* FLOOR HOLOGRAPHIC TARGET RINGS */}
        <div className="absolute -bottom-16 w-80 h-80 pointer-events-none flex items-center justify-center">
          {/* Outer dashed radar ring */}
          <div
            className={`absolute w-72 h-72 rounded-full border border-dashed animate-spin ${
              isDark ? 'border-indigo-400/30' : 'border-indigo-300/50'
            }`}
            style={{
              animationDuration: '30s',
              transform: 'rotateX(75deg)'
            }}
          />
          {/* Middle glowing solid ring */}
          <div
            className={`absolute w-56 h-56 rounded-full border shadow-lg ${
              isDark
                ? 'border-sky-400/40 bg-sky-500/5 shadow-sky-500/20'
                : 'border-sky-300/60 bg-sky-200/20 shadow-sky-400/30'
            }`}
            style={{ transform: 'rotateX(75deg)' }}
          />
          {/* Inner pulse ring */}
          <div
            className={`absolute w-36 h-36 rounded-full border animate-ping ${
              isDark ? 'border-pink-500/25' : 'border-pink-400/40'
            }`}
            style={{
              animationDuration: '3.5s',
              transform: 'rotateX(75deg)'
            }}
          />
          {/* Target Center Crosshair Grid */}
          <div
            className={`absolute w-64 h-64 border-t border-b ${
              isDark ? 'border-indigo-500/20' : 'border-indigo-400/20'
            }`}
            style={{ transform: 'rotateX(75deg)' }}
          />
        </div>

        {/* ORBITING 3D SPHERES (Matching video: Pink, Cyan, Violet glossy spheres) */}
        {/* Orbit 1: Pink Sphere (Clockwise Elliptical) */}
        <div
          className="absolute w-72 h-72 rounded-full pointer-events-none"
          style={{
            animation: 'orbitPink 8s linear infinite',
            transformStyle: 'preserve-3d'
          }}
        >
          <div
            className="absolute top-2 left-6 w-8 h-8 rounded-full shadow-lg"
            style={{
              background: 'radial-gradient(circle at 35% 30%, #f472b6, #ec4899 45%, #9d174d 100%)',
              boxShadow: isDark
                ? '0 6px 16px rgba(236,72,153,0.5), inset -2px -2px 6px rgba(0,0,0,0.5), inset 2px 2px 5px rgba(255,255,255,0.8)'
                : '0 6px 18px rgba(236,72,153,0.35), inset -2px -2px 6px rgba(0,0,0,0.2), inset 2px 2px 5px rgba(255,255,255,0.9)'
            }}
          />
        </div>

        {/* Orbit 2: Cyan Sphere (Counter-Clockwise Elliptical, Tilted) */}
        <div
          className="absolute w-80 h-80 rounded-full pointer-events-none"
          style={{
            animation: 'orbitCyan 11s linear infinite',
            transform: 'rotateZ(25deg)',
            transformStyle: 'preserve-3d'
          }}
        >
          <div
            className="absolute bottom-4 right-8 w-6 h-6 rounded-full shadow-lg"
            style={{
              background: 'radial-gradient(circle at 30% 30%, #67e8f9, #06b6d4 50%, #0e7490 100%)',
              boxShadow: isDark
                ? '0 4px 14px rgba(6,182,212,0.5), inset -1px -1px 4px rgba(0,0,0,0.5), inset 2px 2px 4px rgba(255,255,255,0.8)'
                : '0 4px 14px rgba(6,182,212,0.35), inset -1px -1px 4px rgba(0,0,0,0.2), inset 2px 2px 4px rgba(255,255,255,0.9)'
            }}
          />
        </div>

        {/* Orbit 3: Small Violet Pearl (Faster Orbit) */}
        <div
          className="absolute w-60 h-60 rounded-full pointer-events-none"
          style={{
            animation: 'orbitViolet 6.5s linear infinite reverse',
            transform: 'rotateZ(-30deg)',
            transformStyle: 'preserve-3d'
          }}
        >
          <div
            className="absolute top-10 right-2 w-4 h-4 rounded-full shadow-md"
            style={{
              background: 'radial-gradient(circle at 30% 30%, #c084fc, #8b5cf6 55%, #5b21b6 100%)',
              boxShadow: '0 3px 10px rgba(139,92,246,0.4), inset 1px 1px 3px rgba(255,255,255,0.8)'
            }}
          />
        </div>

        {/* HOLOGRAPHIC CALLOUT TAGS (Floating cards with leader dots matching video) */}
        {/* Callout 1: Top-Right "Your Brain Activity • Minimal" */}
        <div
          className="absolute -top-6 -right-16 sm:-right-24 z-30 pointer-events-auto transition-transform hover:scale-105"
          style={{
            transform: `translate3d(${mousePos.x * 14}px, ${mousePos.y * 14}px, 40px)`
          }}
        >
          <div
            className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl backdrop-blur-md border shadow-lg text-xs transition-colors ${
              isDark
                ? 'bg-[#151c2a]/80 border-sky-500/30 text-slate-200 shadow-sky-950/40'
                : 'bg-white/85 border-slate-200/80 text-slate-800 shadow-slate-300/40'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-sky-400">Activity Level</div>
              <div className="font-semibold text-[11px]">Minimal Band: 14%</div>
            </div>
          </div>
          {/* Subtle connecting dotted line */}
          <div className="w-12 h-0.5 border-t border-dashed border-sky-400/40 -mt-1 ml-4" />
        </div>

        {/* Callout 2: Bottom-Right "Your Brain Activity • Best Performance" */}
        <div
          className="absolute bottom-16 -right-20 sm:-right-28 z-30 pointer-events-auto transition-transform hover:scale-105"
          style={{
            transform: `translate3d(${mousePos.x * 18}px, ${mousePos.y * 18}px, 50px)`
          }}
        >
          <div
            className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl backdrop-blur-md border shadow-lg text-xs transition-colors ${
              isDark
                ? 'bg-[#151c2a]/80 border-emerald-500/30 text-slate-200 shadow-emerald-950/40'
                : 'bg-white/85 border-slate-200/80 text-slate-800 shadow-slate-300/40'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">Peak Resonance</div>
              <div className="font-semibold text-[11px]">Best Performance: 94%</div>
            </div>
          </div>
        </div>

        {/* Callout 3: Left "Frontal Lobe • Syntax Focus" */}
        <div
          className="absolute top-10 -left-16 sm:-left-24 z-30 pointer-events-auto transition-transform hover:scale-105"
          style={{
            transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 12}px, 35px)`
          }}
        >
          <div
            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl backdrop-blur-md border shadow-lg text-xs transition-colors ${
              isDark
                ? 'bg-[#151c2a]/80 border-pink-500/30 text-slate-200 shadow-pink-950/40'
                : 'bg-white/85 border-slate-200/80 text-slate-800 shadow-slate-300/40'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6] animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-pink-400">Logic Cortex</div>
              <div className="font-semibold text-[11px]">Optimal Focus Active</div>
            </div>
          </div>
        </div>

        {/* 3D FLOATING BRAIN (High-resolution stylized SVG with multi-layer organic convolutions, gradient mapping & breathing levitation) */}
        <div
          className="relative z-20 transition-all duration-300 cursor-pointer"
          onClick={onOpenSandbox}
          title="Click to launch HTML & CSS Practice Sandbox!"
          style={{
            animation: 'floatBrain 5s ease-in-out infinite',
            transform: `translate3d(${mousePos.x * 8}px, ${mousePos.y * 8}px, 60px)`
          }}
        >
          {/* Subtle Outer Brain Corona Glow */}
          <div
            className="absolute inset-0 rounded-full blur-2xl opacity-60 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(236,72,153,0.3) 40%, rgba(56,189,248,0.2) 70%, transparent 100%)'
            }}
          />

          {/* Brain SVG Illustration */}
          <svg
            className="w-56 h-48 sm:w-64 sm:h-56 filter drop-shadow-[0_15px_30px_rgba(147,51,234,0.35)]"
            viewBox="0 0 320 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Main Iridescent Gradient (Video: Illuminated Amber Top -> Vivid Magenta Mid -> Deep Indigo Base) */}
              <linearGradient id="brainSurfaceGrad" x1="160" y1="20" x2="160" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.9" />
                <stop offset="25%" stopColor="#f472b6" />
                <stop offset="60%" stopColor="#a855f7" />
                <stop offset="85%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>

              {/* Cortex Shading Gradient */}
              <radialGradient id="brainHighlight" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="30%" stopColor="#fbcfe8" stopOpacity="0.4" />
                <stop offset="70%" stopColor="#a855f7" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#312e81" stopOpacity="0.9" />
              </radialGradient>

              {/* Convolutions Groove Shadow */}
              <linearGradient id="grooveShadow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2e1065" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Brain Hemisphere Silhouette Backing */}
            <path
              d="M160 30 C 110 25, 60 55, 45 105 C 32 145, 40 185, 70 215 C 95 240, 130 250, 160 252 C 190 250, 225 240, 250 215 C 280 185, 288 145, 275 105 C 260 55, 210 25, 160 30 Z"
              fill="url(#brainSurfaceGrad)"
            />

            {/* Top Cranial Convolutions (Warm Sunlit Highlights) */}
            <path
              d="M100 55 C 120 40, 140 45, 160 50 C 180 45, 200 40, 220 55 C 240 70, 250 95, 235 115 C 220 135, 190 120, 175 130 C 160 140, 150 140, 140 130 C 125 120, 95 135, 80 115 C 68 95, 80 70, 100 55 Z"
              fill="url(#brainHighlight)"
              opacity="0.9"
            />

            {/* Organic Gyri & Sulci Folds (Detailed Cerebral Ridges matching video) */}
            <g stroke="url(#grooveShadow)" strokeWidth="4.5" strokeLinecap="round" fill="none">
              {/* Central Longitudinal Fissure */}
              <path d="M160 40 C 162 70, 158 110, 160 150 C 162 180, 158 215, 160 245" strokeWidth="5.5" stroke="#1e1b4b" opacity="0.8" />

              {/* Left Hemisphere Sulci Folds */}
              <path d="M75 90 C 95 80, 115 100, 135 90 C 145 85, 150 95, 155 100" />
              <path d="M60 130 C 85 120, 105 140, 130 130 C 145 125, 150 135, 155 140" />
              <path d="M68 170 C 90 160, 115 175, 138 165 C 148 160, 152 170, 156 175" />
              <path d="M85 205 C 105 195, 125 210, 145 200" />
              <path d="M105 70 C 115 85, 130 80, 140 70" />
              <path d="M90 110 C 100 125, 120 115, 125 105" />
              <path d="M95 150 C 105 165, 120 155, 130 145" />

              {/* Right Hemisphere Sulci Folds */}
              <path d="M245 90 C 225 80, 205 100, 185 90 C 175 85, 170 95, 165 100" />
              <path d="M260 130 C 235 120, 215 140, 190 130 C 175 125, 170 135, 165 140" />
              <path d="M252 170 C 230 160, 205 175, 182 165 C 172 160, 168 170, 164 175" />
              <path d="M235 205 C 215 195, 195 210, 175 200" />
              <path d="M215 70 C 205 85, 190 80, 180 70" />
              <path d="M230 110 C 220 125, 200 115, 195 105" />
              <path d="M225 150 C 215 165, 200 155, 190 145" />

              {/* Frontal Pole & Occipital Swirls */}
              <path d="M130 50 C 145 42, 155 45, 160 52 C 165 45, 175 42, 190 50" />
              <path d="M120 230 C 140 240, 155 242, 160 246 C 165 242, 180 240, 200 230" />
            </g>

            {/* Bioluminescent Synapse Nodes (Interactive Glowing Pulsing Sparks) */}
            <circle cx="105" cy="85" r="3" fill="#67e8f9" className="animate-ping" style={{ animationDuration: '3s' }} />
            <circle cx="215" cy="85" r="3" fill="#f472b6" className="animate-ping" style={{ animationDuration: '2.5s' }} />
            <circle cx="135" cy="145" r="2.5" fill="#fde047" className="animate-pulse" />
            <circle cx="185" cy="145" r="2.5" fill="#67e8f9" className="animate-pulse" />
            <circle cx="95" cy="175" r="2" fill="#ec4899" />
            <circle cx="225" cy="175" r="2" fill="#a855f7" />
          </svg>
        </div>

        {/* GLOWING WHITE HEMISPHERICAL PEDESTAL BOWL (Matching video) */}
        <div
          className="relative -mt-16 z-10 w-64 h-32 sm:w-72 sm:h-36 rounded-b-[140px] border transition-all duration-300"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 60%, rgba(30,41,59,0.9) 100%)'
              : 'linear-gradient(180deg, #ffffff 0%, #f8fafc 50%, #e2e8f0 100%)',
            borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.9)',
            boxShadow: isDark
              ? '0 20px 40px -10px rgba(0,0,0,0.7), inset 0 3px 6px rgba(255,255,255,0.3), 0 0 30px rgba(99,102,241,0.25)'
              : '0 25px 45px -10px rgba(148,163,184,0.45), inset 0 3px 8px rgba(255,255,255,0.95), 0 0 25px rgba(168,85,247,0.15)'
          }}
        >
          {/* Inner Glowing Rim Light */}
          <div
            className="w-full h-4 rounded-full mx-auto -mt-2 blur-xs opacity-90"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.5), rgba(56,189,248,0.4) 60%, transparent 100%)'
            }}
          />

          {/* Pedestal Base Center Indicator Button / Dot */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full border bg-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
            <span className="text-[10px] font-mono tracking-wider opacity-75 font-semibold">NEURO-STAGE v2.4</span>
          </div>
        </div>
      </div>

      {/* Orbit Animation Styles */}
      <style>{`
        @keyframes floatBrain {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-12px) rotate(1deg);
          }
        }
        @keyframes orbitPink {
          0% {
            transform: rotateY(0deg) rotateX(15deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(15deg);
          }
        }
        @keyframes orbitCyan {
          0% {
            transform: rotateY(360deg) rotateX(-20deg);
          }
          100% {
            transform: rotateY(0deg) rotateX(-20deg);
          }
        }
        @keyframes orbitViolet {
          0% {
            transform: rotateZ(20deg) rotateY(0deg);
          }
          100% {
            transform: rotateZ(20deg) rotateY(360deg);
          }
        }
      `}</style>
    </div>
  );
}
