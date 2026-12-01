import React, { useState, useEffect } from 'react';
import {
  Code2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Layers,
  Sparkles,
  Sun,
  Moon,
  Menu,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export default function TrackShowcaseSlider({ onSelectTrack, theme = 'dark', onToggleTheme }) {
  const isDark = theme === 'dark';
  const [activeSlide, setActiveSlide] = useState(0); // 0: HTML, 1: CSS, 2: JavaScript

  const slides = [
    {
      id: 'HTML',
      num: '01',
      title: 'HTML',
      subtitle: 'Semantic Architecture',
      description: 'User experience begins with solid semantic anatomy. Master document hierarchy, head metadata, accessible landmarks, and modern form validation.',
      badge: '12 Subtopics Available',
      bgClass: 'from-[#0284c7] via-[#0ea5e9] to-[#38bdf8]',
      accentColor: '#38bdf8',
      tags: ['12 Subtopics', 'Semantic Core', 'Zero Typos'],
      visualType: 'ledge' // 3D shelf with rolling ball
    },
    {
      id: 'CSS',
      num: '02',
      title: 'CSS',
      subtitle: 'Responsive Layouts',
      description: 'Motion and layout evoke emotion and guide user intuition. Master Flexbox alignment, CSS Grid auto-fit architectures, stacking contexts, and keyframe animations.',
      badge: '21 Subtopics Available',
      bgClass: 'from-[#1e40af] via-[#2563eb] to-[#3b82f6]',
      accentColor: '#60a5fa',
      tags: ['21 Subtopics', 'Flexbox & Grid', 'Micro-Interactions'],
      visualType: 'pegs' // 3D peg grid with bouncing ball
    },
    {
      id: 'JavaScript',
      num: '03',
      title: 'JavaScript',
      subtitle: 'Dynamic Interactivity',
      description: 'Interactivity triggers seamless flow within screens. Master dynamic DOM manipulation, event delegation, asynchronous fetch pipelines, and reactive state persistence.',
      badge: '8 Subtopics Available',
      bgClass: 'from-[#0e7490] via-[#0891b2] to-[#06b6d4]',
      accentColor: '#22d3ee',
      tags: ['8 Subtopics', 'DOM & Events', 'Async / Await'],
      visualType: 'helix' // 3D spiral tube with ball
    }
  ];

  const current = slides[activeSlide];

  // Arrow key navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setActiveSlide(prev => (prev + 1) % slides.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setActiveSlide(prev => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length]);

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-10 select-none relative overflow-hidden transition-colors duration-500 ${
      isDark
        ? 'bg-[#070b12]'
        : 'bg-gradient-to-tr from-[#fecdd3] via-[#fed7aa] to-[#fbcfe8]'
    }`}>
      {/* Ambient background blur elements matching video aesthetic */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] transition-all duration-700 ${
          activeSlide === 0
            ? 'bg-[#38bdf8]/25'
            : activeSlide === 1
              ? 'bg-[#6366f1]/25'
              : 'bg-[#06b6d4]/25'
        }`} />
        <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] rounded-full blur-[140px] bg-[#fb7185]/20" />
      </div>

      {/* Main Showcase Floating Card (Replicating the Pinterest Video Frame) */}
      <div className="relative w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border border-white/20 transition-all duration-500 aspect-[16/10] min-h-[540px] flex flex-col justify-between text-white">
        
        {/* Dynamic Canvas Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${current.bgClass} transition-all duration-700 ease-out`} />

        {/* Subtle noise / specular overlay */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        {/* 1. TOP HEADER BAR INSIDE CARD */}
        <header className="relative z-20 px-6 sm:px-10 pt-6 sm:pt-8 flex items-center justify-between">
          {/* Brand Logo & UI Tag */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-black/30 backdrop-blur-md border border-white/20 flex items-center justify-center font-black text-sm tracking-wider shadow-md">
              <span className="text-white">M</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black tracking-widest uppercase opacity-90">UI</span>
              <span className="opacity-40 text-xs">•</span>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-white/80">CodeSpot Studio</span>
            </div>
          </div>

          {/* Center: Track Selector Pills */}
          <div className="hidden sm:flex items-center gap-1 p-1 rounded-full bg-black/20 backdrop-blur-md border border-white/15">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setActiveSlide(idx)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeSlide === idx
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {s.num} {s.title}
              </button>
            ))}
          </div>

          {/* Right Controls: Theme Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-black/20 hover:bg-black/35 backdrop-blur-md border border-white/20 text-white transition-all cursor-pointer"
              title="Toggle Dark/Light Mode"
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-300" /> : <Moon className="w-4 h-4 text-white" />}
            </button>
          </div>
        </header>

        {/* 2. CENTER CONTENT & 3D GEOMETRIC VISUALS */}
        <div 
          onClick={() => onSelectTrack(current.id)}
          className="relative z-10 flex-1 px-6 sm:px-12 flex flex-col justify-center cursor-pointer group"
          title="Click to open subtopics for this track"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Number, Title, Description */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Massive Slide Number (01, 02, 03) */}
              <div className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter opacity-90 leading-none select-none drop-shadow-md">
                {current.num}
              </div>

              {/* Huge Bold Title */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mt-2 leading-none text-white drop-shadow-sm flex items-center gap-3">
                <span>{current.title}</span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-black/25 border border-white/20 font-bold uppercase tracking-wider text-white/90">
                  {current.subtitle}
                </span>
              </h2>

              {/* Description Paragraph */}
              <p className="mt-4 text-sm sm:text-base text-white/85 max-w-md leading-relaxed font-medium drop-shadow-xs">
                {current.description}
              </p>

              {/* Topic Quick Counter Pill */}
              <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-black/20 backdrop-blur-md border border-white/15 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{current.badge}</span>
                <span className="text-white/40">•</span>
                <span className="text-white/80 group-hover:text-white group-hover:underline flex items-center gap-1">
                  Click option to open subtopics
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>

            {/* Right Column: 3D Geometric Visuals Replicating Video */}
            <div className="lg:col-span-5 relative h-64 sm:h-80 flex items-center justify-center pointer-events-none">
              
              {/* SLIDE 1 3D VISUAL: L-Shelf with Rolling Glossy Coral Sphere */}
              {activeSlide === 0 && (
                <div className="relative w-64 h-64 flex items-center justify-center animate-fade-in">
                  {/* L-Shape 3D Shelf with Perspective Shadows */}
                  <div className="absolute w-44 h-5 bg-[#0284c7] rounded-sm shadow-[0_20px_25px_rgba(0,0,0,0.35)] -translate-y-2 translate-x-2 border-t border-white/30" />
                  <div className="absolute w-5 h-28 bg-[#0369a1] rounded-b-sm shadow-[15px_15px_25px_rgba(0,0,0,0.4)] translate-x-20 translate-y-10" />

                  {/* 3D Glossy Coral Sphere resting on the shelf */}
                  <div 
                    className="absolute w-14 h-14 rounded-full shadow-[0_25px_35px_rgba(0,0,0,0.5)] -translate-y-9 -translate-x-4 animate-bounce"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #ff8fa3 0%, #ff4d6d 50%, #800f2f 100%)',
                      boxShadow: '0 20px 30px rgba(0,0,0,0.45), inset -3px -3px 8px rgba(0,0,0,0.6), inset 3px 3px 6px rgba(255,255,255,0.7)'
                    }}
                  />
                  {/* Sphere Shadow on shelf */}
                  <div className="absolute w-12 h-3 bg-black/40 rounded-full blur-[2px] -translate-y-4 -translate-x-4" />
                </div>
              )}

              {/* SLIDE 2 3D VISUAL: Grid of Cylinder Pegs with Bouncing Coral Sphere */}
              {activeSlide === 1 && (
                <div className="relative w-64 h-64 flex items-center justify-center animate-fade-in">
                  {/* Perspective Cylinder Pegs Grid */}
                  <div className="grid grid-cols-4 gap-4 rotate-12 scale-90">
                    {[...Array(12)].map((_, i) => (
                      <div 
                        key={i} 
                        className="w-6 h-10 rounded-full shadow-[5px_15px_20px_rgba(0,0,0,0.4)] border-t border-white/30"
                        style={{
                          background: 'linear-gradient(180deg, #3b82f6 0%, #1d4ed8 70%, #172554 100%)'
                        }}
                      />
                    ))}
                  </div>

                  {/* 3D Coral Sphere floating above pegs */}
                  <div 
                    className="absolute w-14 h-14 rounded-full shadow-[0_25px_35px_rgba(0,0,0,0.5)] animate-pulse"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #ff8fa3 0%, #ff4d6d 50%, #800f2f 100%)',
                      boxShadow: '0 20px 30px rgba(0,0,0,0.45), inset -3px -3px 8px rgba(0,0,0,0.6), inset 3px 3px 6px rgba(255,255,255,0.7)'
                    }}
                  />
                </div>
              )}

              {/* SLIDE 3 3D VISUAL: Spiral Helix Ribbon with Sphere */}
              {activeSlide === 2 && (
                <div className="relative w-64 h-64 flex items-center justify-center animate-fade-in">
                  {/* Stylized Spiral Coil / Tube */}
                  <div className="relative w-40 h-44 flex flex-col items-center justify-center">
                    <div className="w-32 h-14 rounded-full border-8 border-t-white/80 border-cyan-300 shadow-[0_15px_25px_rgba(0,0,0,0.35)] -rotate-12 translate-y-1" />
                    <div className="w-28 h-14 rounded-full border-8 border-t-white/70 border-cyan-400 shadow-[0_15px_25px_rgba(0,0,0,0.35)] -rotate-12 -translate-y-4" />
                    <div className="w-24 h-12 rounded-full border-8 border-t-white/60 border-cyan-500 shadow-[0_15px_25px_rgba(0,0,0,0.35)] -rotate-12 -translate-y-8" />
                  </div>

                  {/* 3D Coral Sphere at the base */}
                  <div 
                    className="absolute w-12 h-12 rounded-full shadow-[0_20px_30px_rgba(0,0,0,0.45)] translate-y-16"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #ff8fa3 0%, #ff4d6d 50%, #800f2f 100%)',
                      boxShadow: '0 20px 30px rgba(0,0,0,0.45), inset -3px -3px 8px rgba(0,0,0,0.6), inset 3px 3px 6px rgba(255,255,255,0.7)'
                    }}
                  />
                </div>
              )}
            </div>

          </div>
        </div>

        {/* 3. VERTICAL 3-DOT PAGINATION (Right Edge of Card, exactly like video) */}
        <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-3 py-3 px-2 rounded-full bg-black/20 backdrop-blur-md border border-white/15">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeSlide === idx
                  ? 'w-2.5 h-6 bg-white shadow-sm'
                  : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
              }`}
              title={`Jump to ${slides[idx].title}`}
              aria-label={`Jump to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* 4. BOTTOM BAR INSIDE CARD (Replicating "MORE CONTENT" & Red Action Button) */}
        <footer className="relative z-20 px-6 sm:px-10 pb-6 sm:pb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-4">
          {/* Left: MORE CONTENT & Subtopic Links */}
          <div>
            <div className="text-[10px] font-black tracking-widest uppercase opacity-75 mb-1">
              MORE CONTENT
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold text-white/90">
              {current.tags.map((tag, i) => (
                <span key={i} className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                  <span className="w-1 h-1 rounded-full bg-white/60" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Vibrant Red / Coral Action Button (Matching "SUBSCRIBE" button in video) */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveSlide(prev => (prev - 1 + slides.length) % slides.length)}
                className="p-2 rounded-lg bg-black/20 hover:bg-black/35 backdrop-blur-md border border-white/15 text-white transition-all cursor-pointer"
                title="Previous Track"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveSlide(prev => (prev + 1) % slides.length)}
                className="p-2 rounded-lg bg-black/20 hover:bg-black/35 backdrop-blur-md border border-white/15 text-white transition-all cursor-pointer"
                title="Next Track"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Prominent Red Action Button: "EXPLORE SUBTOPICS →" */}
            <button
              onClick={() => onSelectTrack(current.id)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider bg-[#ef4444] hover:bg-[#dc2626] text-white shadow-lg shadow-[#ef4444]/40 hover:shadow-xl hover:shadow-[#ef4444]/60 active:scale-98 transition-all cursor-pointer"
            >
              <span>Explore Subtopics</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
