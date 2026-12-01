import React, { useState, useRef } from 'react';
import { Sparkles, Code2, Layers, CheckCircle2, Terminal, Cpu } from 'lucide-react';

export default function FrontendCanvas3D({ isDark = false, onOpenSandbox }) {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [activeSyntaxTab, setActiveSyntaxTab] = useState('html'); // 'html' | 'css'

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
      className="relative w-full h-full min-h-[480px] flex items-center justify-center select-none overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Dynamic Ambient Spotlight behind the terminal */}
      <div
        className={`absolute w-[420px] h-[420px] rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
          isDark
            ? 'bg-gradient-to-tr from-indigo-600/30 via-pink-600/25 to-sky-500/20'
            : 'bg-gradient-to-tr from-violet-300/40 via-pink-200/50 to-sky-200/40'
        }`}
        style={{
          transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 25}px)`
        }}
      />

      {/* 3D PARALLAX STAGE WRAPPER */}
      <div
        className="relative flex flex-col items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${mousePos.x * 12}deg) rotateX(${-mousePos.y * 10}deg) translateZ(0)`
        }}
      >
        {/* FLOOR HOLOGRAPHIC COMPILER RINGS */}
        <div className="absolute -bottom-20 w-84 h-84 pointer-events-none flex items-center justify-center">
          {/* Outer dashed radar ring */}
          <div
            className={`absolute w-80 h-80 rounded-full border border-dashed animate-spin ${
              isDark ? 'border-indigo-400/35' : 'border-indigo-300/50'
            }`}
            style={{
              animationDuration: '28s',
              transform: 'rotateX(75deg)'
            }}
          />
          {/* Middle glowing solid ring */}
          <div
            className={`absolute w-64 h-64 rounded-full border shadow-lg ${
              isDark
                ? 'border-sky-400/45 bg-sky-500/10 shadow-sky-500/20'
                : 'border-sky-300/60 bg-sky-200/20 shadow-sky-400/30'
            }`}
            style={{ transform: 'rotateX(75deg)' }}
          />
          {/* Inner pulse ring */}
          <div
            className={`absolute w-40 h-40 rounded-full border animate-ping ${
              isDark ? 'border-pink-500/30' : 'border-pink-400/40'
            }`}
            style={{
              animationDuration: '3s',
              transform: 'rotateX(75deg)'
            }}
          />
          {/* Target Center Crosshair Grid */}
          <div
            className={`absolute w-72 h-72 border-t border-b ${
              isDark ? 'border-indigo-500/25' : 'border-indigo-400/20'
            }`}
            style={{ transform: 'rotateX(75deg)' }}
          />
        </div>

        {/* ORBITING 3D SYNTAX BADGES */}
        {/* Orbit 1: HTML5 Badge */}
        <div
          className="absolute w-80 h-80 rounded-full pointer-events-none"
          style={{
            animation: 'orbitSyntax1 10s linear infinite',
            transformStyle: 'preserve-3d'
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 text-white font-mono font-bold text-[10px] shadow-lg shadow-amber-500/40 flex items-center gap-1 border border-white/20"
            style={{ transform: 'rotateZ(0deg)' }}
          >
            <span>&lt;HTML5 /&gt;</span>
          </div>
        </div>

        {/* Orbit 2: CSS3 Flex/Grid Badge */}
        <div
          className="absolute w-96 h-96 rounded-full pointer-events-none"
          style={{
            animation: 'orbitSyntax2 12s linear infinite reverse',
            transformStyle: 'preserve-3d'
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-mono font-bold text-[10px] shadow-lg shadow-sky-500/40 flex items-center gap-1 border border-white/20"
            style={{ transform: 'rotateZ(0deg)' }}
          >
            <span>{`{ CSS3: Flex }`}</span>
          </div>
        </div>

        {/* Orbit 3: 60FPS DOM Badge */}
        <div
          className="absolute w-64 h-64 rounded-full pointer-events-none"
          style={{
            animation: 'orbitSyntax3 8s linear infinite',
            transformStyle: 'preserve-3d'
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-mono font-bold text-[9px] shadow-md shadow-emerald-500/40 border border-white/20"
            style={{ transform: 'rotateZ(0deg)' }}
          >
            <span>DOM: 60FPS</span>
          </div>
        </div>

        {/* FLOATING HOLOGRAPHIC CALLOUT BADGES */}
        {/* Callout 1: Top-Right "DOM Health • 100% Semantic" */}
        <div
          className="absolute -top-7 -right-16 sm:-right-24 z-30 pointer-events-auto transition-transform hover:scale-105"
          style={{
            transform: `translate3d(${mousePos.x * 14}px, ${mousePos.y * 14}px, 45px)`
          }}
        >
          <div
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl backdrop-blur-md border shadow-lg text-xs transition-colors ${
              isDark
                ? 'bg-[#121927]/90 border-sky-500/40 text-slate-100 shadow-sky-950/50'
                : 'bg-white/90 border-slate-200 text-slate-800 shadow-slate-300/40'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-sky-400">DOM Health</div>
              <div className="font-semibold text-[11px]">100% Semantic Tree</div>
            </div>
          </div>
        </div>

        {/* Callout 2: Bottom-Right "Layout Engine • Flex & Grid Active" */}
        <div
          className="absolute bottom-12 -right-20 sm:-right-28 z-30 pointer-events-auto transition-transform hover:scale-105"
          style={{
            transform: `translate3d(${mousePos.x * 18}px, ${mousePos.y * 18}px, 55px)`
          }}
        >
          <div
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl backdrop-blur-md border shadow-lg text-xs transition-colors ${
              isDark
                ? 'bg-[#121927]/90 border-emerald-500/40 text-slate-100 shadow-emerald-950/50'
                : 'bg-white/90 border-slate-200 text-slate-800 shadow-slate-300/40'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">Layout Engine</div>
              <div className="font-semibold text-[11px]">Flex & Grid Synced</div>
            </div>
          </div>
        </div>

        {/* Callout 3: Top-Left "CSS Diagnostics • 0 Syntax Errors" */}
        <div
          className="absolute top-6 -left-16 sm:-left-24 z-30 pointer-events-auto transition-transform hover:scale-105"
          style={{
            transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 12}px, 40px)`
          }}
        >
          <div
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl backdrop-blur-md border shadow-lg text-xs transition-colors ${
              isDark
                ? 'bg-[#121927]/90 border-pink-500/40 text-slate-100 shadow-pink-950/50'
                : 'bg-white/90 border-slate-200 text-slate-800 shadow-slate-300/40'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6] animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-pink-400">CSS Diagnostic</div>
              <div className="font-semibold text-[11px]">0 Syntax Errors</div>
            </div>
          </div>
        </div>

        {/* 3D FLOATING ISOMETRIC CODE TERMINAL & LIVE ENGINE VIEWPORT */}
        <div
          onClick={onOpenSandbox}
          title="Click to launch HTML & CSS Practice Sandbox!"
          className="relative z-20 w-72 sm:w-80 rounded-2xl border shadow-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-[1.03]"
          style={{
            animation: 'floatCodeTerminal 6s ease-in-out infinite',
            transform: `translate3d(${mousePos.x * 8}px, ${mousePos.y * 8}px, 60px)`,
            background: isDark
              ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(9, 13, 22, 0.95))'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(243, 237, 249, 0.95))',
            borderColor: isDark ? 'rgba(99, 102, 241, 0.4)' : 'rgba(124, 92, 219, 0.3)'
          }}
        >
          {/* Top IDE Window Header Bar */}
          <div className={`h-9 px-3 border-b flex items-center justify-between shrink-0 ${
            isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100/90 border-slate-200'
          }`}>
            {/* Window control dots */}
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>

            {/* Syntax Tabs */}
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSyntaxTab('html');
                }}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                  activeSyntaxTab === 'html'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                index.html
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSyntaxTab('css');
                }}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                  activeSyntaxTab === 'css'
                    ? 'bg-pink-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                styles.css
              </button>
            </div>

            <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>LIVE</span>
            </div>
          </div>

          {/* Code Body Area */}
          <div className="p-3.5 font-mono text-xs leading-relaxed overflow-hidden">
            {activeSyntaxTab === 'html' ? (
              <div className="space-y-1 text-slate-300">
                <div>
                  <span className="text-pink-400">&lt;section</span>{' '}
                  <span className="text-amber-300">class</span>=
                  <span className="text-emerald-300">"hero-grid"</span>
                  <span className="text-pink-400">&gt;</span>
                </div>
                <div className="pl-4">
                  <span className="text-pink-400">&lt;div</span>{' '}
                  <span className="text-amber-300">class</span>=
                  <span className="text-emerald-300">"card flex"</span>
                  <span className="text-pink-400">&gt;</span>
                </div>
                <div className="pl-8 text-sky-300">
                  <span className="text-pink-400">&lt;h3&gt;</span>Frontend Studio<span className="text-pink-400">&lt;/h3&gt;</span>
                </div>
                <div className="pl-8 text-slate-400">
                  <span className="text-pink-400">&lt;button</span>{' '}
                  <span className="text-amber-300">class</span>=
                  <span className="text-emerald-300">"cta"</span>
                  <span className="text-pink-400">&gt;</span>Inspect<span className="text-pink-400">&lt;/button&gt;</span>
                </div>
                <div className="pl-4">
                  <span className="text-pink-400">&lt;/div&gt;</span>
                </div>
                <div>
                  <span className="text-pink-400">&lt;/section&gt;</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1 text-slate-300">
                <div>
                  <span className="text-amber-300">.hero-grid</span> {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-sky-300">display</span>: <span className="text-indigo-400 font-bold">grid</span>;
                </div>
                <div className="pl-4">
                  <span className="text-sky-300">grid-template-columns</span>: <span className="text-rose-300">repeat(3, 1fr)</span>;
                </div>
                <div className="pl-4">
                  <span className="text-sky-300">box-sizing</span>: <span className="text-emerald-400 font-bold">border-box</span>;
                </div>
                <div className="pl-4">
                  <span className="text-sky-300">transform</span>: <span className="text-amber-400">perspective(800px)</span>;
                </div>
                <div>{'}'}</div>
              </div>
            )}

            {/* Embedded Live Interactive Miniature Render Stage */}
            <div className={`mt-3 p-2.5 rounded-xl border transition-all ${
              isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center justify-between text-[10px] font-mono mb-2 text-slate-400">
                <span className="flex items-center gap-1 font-bold text-indigo-400">
                  <Terminal className="w-3 h-3" />
                  Live Render Output
                </span>
                <span className="text-emerald-400">100% Match</span>
              </div>

              {/* Dynamic animated wireframe boxes simulating CSS flex/grid */}
              <div className="grid grid-cols-3 gap-2">
                <div className="h-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-sky-400 p-1 flex items-center justify-center text-white font-mono font-bold text-[9px] shadow-sm animate-pulse">
                  Card 1
                </div>
                <div className="h-9 rounded-lg bg-gradient-to-tr from-pink-500 to-purple-500 p-1 flex items-center justify-center text-white font-mono font-bold text-[9px] shadow-sm">
                  Card 2
                </div>
                <div className="h-9 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 p-1 flex items-center justify-center text-white font-mono font-bold text-[9px] shadow-sm">
                  Card 3
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Terminal Action Banner */}
          <div className="px-3 py-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white flex items-center justify-between text-[11px] font-bold">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Click to Launch Practice Editor
            </span>
            <span className="text-[10px] font-mono opacity-80">&rarr;</span>
          </div>
        </div>

        {/* HOLOGRAPHIC PEDESTAL BASE & STATUS BADGE */}
        <div className="relative mt-8 z-20 flex flex-col items-center">
          {/* Frosted Glass Pedestal Hemisphere */}
          <div
            className={`w-44 h-8 rounded-full border shadow-2xl transition-all duration-300 backdrop-blur-md ${
              isDark
                ? 'bg-slate-900/80 border-indigo-500/40 shadow-indigo-500/20'
                : 'bg-white/80 border-indigo-300/50 shadow-indigo-200/50'
            }`}
          />

          {/* Floating Pill Status Badge */}
          <div className="absolute -top-2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-mono text-[10px] font-bold shadow-lg shadow-indigo-500/30">
            <Cpu className="w-3 h-3" />
            <span>CSS3 / HTML5 ENGINE • 60 FPS</span>
          </div>
        </div>

      </div>

      {/* STYLES FOR ORBITS AND LEVITATION KEYFRAMES */}
      <style>{`
        @keyframes floatCodeTerminal {
          0%, 100% {
            transform: translate3d(0, 0, 60px) rotate(0deg);
          }
          50% {
            transform: translate3d(0, -14px, 75px) rotate(1deg);
          }
        }
        @keyframes orbitSyntax1 {
          0% {
            transform: rotateY(0deg) rotateX(65deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(65deg);
          }
        }
        @keyframes orbitSyntax2 {
          0% {
            transform: rotateY(0deg) rotateX(55deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(55deg);
          }
        }
        @keyframes orbitSyntax3 {
          0% {
            transform: rotateY(0deg) rotateX(75deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(75deg);
          }
        }
      `}</style>
    </div>
  );
}
