import React, { useState, useRef } from 'react';
import { Sparkles, Code2, Play, Users, Share2, Mic, Video, ArrowRight } from 'lucide-react';

export default function LarkWorkstation3D({ isDark = true, onOpenSandbox }) {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState('html'); // 'html' | 'css'

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[500px] flex items-center justify-center select-none overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      {/* Dynamic Ambient Glow behind the 3D Workstation */}
      <div
        className={`absolute w-[500px] h-[500px] rounded-full blur-[100px] pointer-events-none transition-all duration-700 ${
          isDark
            ? 'bg-gradient-to-tr from-indigo-600/30 via-purple-600/25 to-sky-500/25'
            : 'bg-gradient-to-tr from-indigo-200/50 via-purple-200/50 to-sky-200/50'
        }`}
        style={{
          transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 25}px)`
        }}
      />

      {/* 3D PARALLAX STAGE (Rotates with Cursor) */}
      <div
        className="relative flex flex-col items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(${mousePos.x * 10}deg) rotateX(${-mousePos.y * 8}deg) translateZ(0)`
        }}
      >
        {/* ======================================================== */}
        {/* 1. 3D LOOPING SILK RIBBONS (MATCHING LARK VIDEO)          */}
        {/* ======================================================== */}
        
        {/* Ribbon Left: Giant Curved Violet Ribbon Looping from Behind to Front */}
        <div
          className="absolute -left-28 sm:-left-36 top-1/4 w-44 h-72 pointer-events-none z-10"
          style={{
            animation: 'ribbonSwayLeft 10s ease-in-out infinite alternate',
            transform: 'translateZ(-20px) rotate(-15deg)',
            filter: isDark ? 'drop-shadow(0 20px 30px rgba(99, 102, 241, 0.35))' : 'drop-shadow(0 15px 25px rgba(99, 102, 241, 0.25))'
          }}
        >
          <svg viewBox="0 0 180 300" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="ribbonViolet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="40%" stopColor="#6366f1" />
                <stop offset="80%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <path
              d="M 160,20 C 60,60 10,130 30,200 C 50,270 120,280 150,260"
              fill="none"
              stroke="url(#ribbonViolet)"
              strokeWidth="38"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Ribbon Right: Curved Cyan & Magenta Silk Ribbon Curling in Front */}
        <div
          className="absolute -right-24 sm:-right-32 bottom-8 w-48 h-64 pointer-events-none z-30"
          style={{
            animation: 'ribbonSwayRight 11s ease-in-out infinite alternate',
            transform: 'translateZ(60px) rotate(10deg)',
            filter: isDark ? 'drop-shadow(0 20px 30px rgba(56, 189, 248, 0.35))' : 'drop-shadow(0 15px 25px rgba(56, 189, 248, 0.25))'
          }}
        >
          <svg viewBox="0 0 200 260" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="ribbonCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
            <path
              d="M 20,40 C 90,30 180,80 160,160 C 140,240 50,220 20,250"
              fill="none"
              stroke="url(#ribbonCyan)"
              strokeWidth="32"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* ======================================================== */}
        {/* 2. SURROUNDING 3D DONUTS (TORUSES) & GLASS BUBBLES      */}
        {/* ======================================================== */}
        
        {/* Orange Donut (Torus) - Top Left */}
        <div
          className="absolute -top-12 -left-20 sm:-left-28 w-24 h-24 sm:w-28 sm:h-28 pointer-events-none z-20"
          style={{
            animation: 'floatTorusOrange 8s ease-in-out infinite',
            transform: 'translateZ(40px)',
            filter: 'drop-shadow(0 15px 25px rgba(249, 115, 22, 0.35))'
          }}
        >
          <svg viewBox="0 0 140 140" className="w-full h-full">
            <defs>
              <radialGradient id="workTorusOrange" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fed7aa" />
                <stop offset="40%" stopColor="#fb923c" />
                <stop offset="75%" stopColor="#ea580c" />
                <stop offset="100%" stopColor="#9a3412" />
              </radialGradient>
            </defs>
            <path
              d="M 70, 16 A 54,54 0 1,0 70,124 A 54,54 0 1,0 70,16 M 70, 44 A 26,26 0 1,1 70,96 A 26,26 0 1,1 70,44 Z"
              fill="url(#workTorusOrange)"
            />
            <ellipse cx="60" cy="34" rx="16" ry="5" fill="#ffffff" opacity="0.5" transform="rotate(-15 60 34)" />
          </svg>
        </div>

        {/* Sky Cyan Donut (Torus) - Bottom Right */}
        <div
          className="absolute -bottom-10 right-4 sm:right-12 w-20 h-20 sm:w-24 sm:h-24 pointer-events-none z-30"
          style={{
            animation: 'floatTorusCyan 10s ease-in-out infinite',
            transform: 'translateZ(50px)',
            filter: 'drop-shadow(0 15px 25px rgba(56, 189, 248, 0.35))'
          }}
        >
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <radialGradient id="workTorusCyan" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="40%" stopColor="#38bdf8" />
                <stop offset="80%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#075985" />
              </radialGradient>
            </defs>
            <path
              d="M 60, 14 A 46,46 0 1,0 60,106 A 46,46 0 1,0 60,14 M 60, 38 A 22,22 0 1,1 60,82 A 22,22 0 1,1 60,38 Z"
              fill="url(#workTorusCyan)"
            />
            <ellipse cx="52" cy="28" rx="14" ry="4" fill="#ffffff" opacity="0.55" transform="rotate(-15 52 28)" />
          </svg>
        </div>

        {/* Glass Bubble (Top Right) */}
        <div
          className="absolute -top-8 right-8 sm:right-16 w-14 h-14 rounded-full pointer-events-none z-20"
          style={{
            animation: 'bubbleFloat 7s ease-in-out infinite',
            transform: 'translateZ(30px)',
            background: 'radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.3) 30%, rgba(147, 197, 253, 0.35) 60%, rgba(99, 102, 241, 0.2) 100%)',
            boxShadow: 'inset -3px -3px 8px rgba(99, 102, 241, 0.35), 0 10px 20px rgba(0, 0, 0, 0.25)',
            backdropFilter: 'blur(3px)'
          }}
        >
          <div className="w-2 h-2 rounded-full bg-white opacity-90 absolute top-2.5 left-3 blur-[0.5px]" />
        </div>

        {/* ======================================================== */}
        {/* 3. COMPUTER DISPLAY CHASSIS & PEDESTAL                    */}
        {/* ======================================================== */}
        <div
          onClick={onOpenSandbox}
          className="relative z-20 w-[340px] sm:w-[420px] rounded-3xl p-3 shadow-2xl transition-all duration-300 cursor-pointer group"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'translateZ(10px)',
            background: isDark
              ? 'linear-gradient(145deg, #182338, #0e1626)'
              : 'linear-gradient(145deg, #ffffff, #eef2f9)',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid rgba(203, 213, 225, 0.8)',
            boxShadow: isDark
              ? '0 30px 60px -15px rgba(0, 0, 0, 0.7), 0 0 40px rgba(99, 102, 241, 0.2)'
              : '0 30px 60px -15px rgba(99, 102, 241, 0.25), 0 0 30px rgba(99, 102, 241, 0.15)'
          }}
        >
          {/* Top Floating Status Pill / Camera (Popping in Z) */}
          <div
            className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full border text-[10px] font-mono font-bold flex items-center gap-1.5 shadow-md ${
              isDark
                ? 'bg-[#151f33] border-indigo-500/40 text-indigo-300 shadow-indigo-950/50'
                : 'bg-white border-indigo-200 text-indigo-600 shadow-indigo-100/50'
            }`}
            style={{ transform: 'translateZ(30px) translateX(-50%)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>CODESPOT ENGINE • LIVE</span>
          </div>

          {/* MAIN MONITOR SCREEN AREA */}
          <div className={`w-full rounded-2xl p-3 relative overflow-hidden ${
            isDark ? 'bg-[#080d17]' : 'bg-[#f8fafc]'
          }`}>

            {/* SCREEN BACKGROUND GRID & CONTENT */}
            <div className="grid grid-cols-12 gap-2.5 items-start">

              {/* LEFT POPPING WINDOW: PROJECT OVERVIEW (Z=25px) */}
              <div
                className={`col-span-5 p-2.5 rounded-xl border shadow-lg transition-transform ${
                  isDark ? 'bg-[#101827] border-slate-700/80' : 'bg-white border-slate-200'
                }`}
                style={{ transform: 'translateZ(25px)' }}
              >
                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1.5">
                  Overview
                </div>
                {/* Mini Bar Chart */}
                <div className="flex items-end gap-1.5 h-10 mb-2">
                  {[40, 70, 55, 90, 65].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-indigo-500 to-sky-400 transition-all"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
                  <span>HTML/CSS</span>
                  <span className="text-emerald-400 font-bold">98%</span>
                </div>
              </div>

              {/* RIGHT COLLABORATOR / TOPIC AVATAR TILES (Z=35px) */}
              <div
                className="col-span-7 flex flex-col gap-1.5"
                style={{ transform: 'translateZ(35px)' }}
              >
                {/* Tile 1: HTML Semantic Card */}
                <div className={`p-2 rounded-xl border flex items-center justify-between shadow-sm ${
                  isDark ? 'bg-[#101827] border-slate-700/80' : 'bg-white border-slate-200'
                }`}>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                      H5
                    </div>
                    <div>
                      <div className="text-[10px] font-bold">Semantic HTML</div>
                      <div className="text-[9px] text-slate-400">Lists, Tables, Forms</div>
                    </div>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>

                {/* Tile 2: CSS Layout Card */}
                <div className={`p-2 rounded-xl border flex items-center justify-between shadow-sm ${
                  isDark ? 'bg-[#101827] border-slate-700/80' : 'bg-white border-slate-200'
                }`}>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                      C3
                    </div>
                    <div>
                      <div className="text-[10px] font-bold">CSS3 Architecture</div>
                      <div className="text-[9px] text-slate-400">Flexbox, Grid, Motion</div>
                    </div>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                </div>
              </div>

            </div>

            {/* CENTER FLOATING MODAL: CODE PRACTICE TERMINAL (Z=50px - POPS HIGHEST) */}
            <div
              className={`mt-2.5 p-3 rounded-xl border shadow-2xl transition-transform ${
                isDark
                  ? 'bg-[#131d30] border-indigo-500/50 shadow-indigo-950/60'
                  : 'bg-white border-indigo-200 shadow-indigo-200/50'
              }`}
              style={{ transform: 'translateZ(50px)' }}
            >
              {/* Modal Window Header with Dots and Tabs */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-700/40">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-mono font-bold ml-1 text-slate-300">
                    editor.css
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab('html');
                    }}
                    className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                      activeTab === 'html'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    HTML
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab('css');
                    }}
                    className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                      activeTab === 'css'
                        ? 'bg-pink-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    CSS
                  </button>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="font-mono text-[10px] leading-relaxed text-slate-300 space-y-0.5">
                {activeTab === 'html' ? (
                  <>
                    <div><span className="text-pink-400">&lt;div</span> <span className="text-amber-300">class</span>=<span className="text-emerald-300">"grid-stage"</span>&gt;</div>
                    <div className="pl-3 text-sky-300">&lt;h2&gt;Frontend Mastery&lt;/h2&gt;</div>
                    <div className="pl-3">&lt;button <span className="text-amber-300">class</span>=<span className="text-emerald-300">"cta"</span>&gt;Inspect&lt;/button&gt;</div>
                    <div><span className="text-pink-400">&lt;/div&gt;</span></div>
                  </>
                ) : (
                  <>
                    <div><span className="text-amber-300">.grid-stage</span> {'{'}</div>
                    <div className="pl-3"><span className="text-sky-300">display</span>: <span className="text-indigo-400 font-bold">grid</span>; <span className="text-sky-300">gap</span>: 16px;</div>
                    <div className="pl-3"><span className="text-sky-300">transform</span>: <span className="text-emerald-300">perspective(1200px)</span>;</div>
                    <div>{'}'}</div>
                  </>
                )}
              </div>
            </div>

          </div>

          {/* ======================================================== */}
          {/* 4. BOTTOM FLOATING CONTROL DOCK (Z=60px)                 */}
          {/* ======================================================== */}
          <div
            className={`mt-2.5 px-3 py-2 rounded-xl border flex items-center justify-between shadow-xl transition-all ${
              isDark
                ? 'bg-[#101827]/95 border-indigo-500/30'
                : 'bg-white/95 border-indigo-200'
            }`}
            style={{ transform: 'translateZ(60px)' }}
          >
            {/* Control Icons */}
            <div className="flex items-center gap-2 text-slate-400">
              <button className="p-1 rounded-md hover:text-white hover:bg-slate-800 transition-colors">
                <Mic className="w-3.5 h-3.5" />
              </button>
              <button className="p-1 rounded-md hover:text-white hover:bg-slate-800 transition-colors">
                <Video className="w-3.5 h-3.5" />
              </button>
              <button className="p-1 rounded-md hover:text-white hover:bg-slate-800 transition-colors">
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Central Glowing CTA Button */}
            <button
              onClick={onOpenSandbox}
              className="px-3 py-1 rounded-lg bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-bold text-[10px] flex items-center gap-1.5 shadow-md shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>Launch Practice Editor</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

        </div>

        {/* ======================================================== */}
        {/* 5. SOFT CYLINDRICAL PEDESTAL STAND                       */}
        {/* ======================================================== */}
        <div className="relative mt-2 z-10 flex flex-col items-center">
          {/* Monitor Neck */}
          <div className={`w-10 h-7 transition-colors ${
            isDark ? 'bg-[#182338]' : 'bg-[#cbd5e1]'
          }`} />

          {/* Circular Pedestal Base */}
          <div
            className={`w-40 h-8 rounded-full border shadow-2xl transition-all backdrop-blur-md ${
              isDark
                ? 'bg-slate-900/90 border-indigo-500/40 shadow-indigo-500/25'
                : 'bg-white/90 border-indigo-200 shadow-indigo-200/50'
            }`}
          />
        </div>

      </div>

      {/* KEYFRAME ANIMATIONS FOR SILK RIBBONS & SURROUNDING 3D SHAPES */}
      <style>{`
        @keyframes ribbonSwayLeft {
          0% {
            transform: translateZ(-20px) rotate(-15deg) translateY(0);
          }
          100% {
            transform: translateZ(-20px) rotate(-10deg) translateY(-14px);
          }
        }
        @keyframes ribbonSwayRight {
          0% {
            transform: translateZ(60px) rotate(10deg) translateY(0);
          }
          100% {
            transform: translateZ(60px) rotate(15deg) translateY(-16px);
          }
        }
        @keyframes floatTorusOrange {
          0%, 100% {
            transform: translateZ(40px) translateY(0) rotate(0deg);
          }
          50% {
            transform: translateZ(40px) translateY(-16px) rotate(30deg);
          }
        }
        @keyframes floatTorusCyan {
          0%, 100% {
            transform: translateZ(50px) translateY(0) rotate(0deg);
          }
          50% {
            transform: translateZ(50px) translateY(-14px) rotate(-35deg);
          }
        }
        @keyframes bubbleFloat {
          0%, 100% {
            transform: translateZ(30px) translateY(0);
          }
          50% {
            transform: translateZ(30px) translateY(-12px);
          }
        }
      `}</style>
    </div>
  );
}
