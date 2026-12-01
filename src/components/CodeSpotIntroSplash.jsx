import React, { useState, useEffect, useRef } from 'react';
import { AlertTriangle, CheckCircle2, Code2, Sparkles, ArrowRight, Zap, Terminal } from 'lucide-react';

/**
 * CodeSpotIntroSplash
 * Fast (~2s) Opening Boot-Up Sequence for CodeSpot (Frontend Code Inspector)
 * 
 * Deep Teal (#8F7CE4) & Warm Sand (#8F7CE4) Palette:
 * - Base Canvas: #212127
 * - Brand Cards: #2B2B34
 * - Code Surface: #19191E
 * - Brand Borders: #3A3A4A
 * - Deep Teal: #8F7CE4
 * - Warm Sand Accent: #8F7CE4
 * - Emerald Resolved: #10B981
 * - Rose Hazard: #EF4444
 */
export default function CodeSpotIntroSplash({ onComplete }) {
  const [stage, setStage] = useState(0); // 0: boot, 1: scan & fix, 2: brand reveal, 3: split exit
  const [codeFixed, setCodeFixed] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const timerRefs = useRef([]);

  const handleSkip = () => {
    if (isExiting) return;
    setIsExiting(true);
    setStage(3);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 350);
  };

  useEffect(() => {
    // Stage 1: Scanner sweeps at 550ms
    const t1 = setTimeout(() => {
      setStage(1);
    }, 550);

    // Code fix snap halfway through scan at 850ms
    const tFix = setTimeout(() => {
      setCodeFixed(true);
    }, 850);

    // Stage 2: Brand title & subtitle reveal at 1200ms
    const t2 = setTimeout(() => {
      setStage(2);
    }, 1200);

    // Stage 3: Split-screen blast doors slide open at 1700ms
    const t3 = setTimeout(() => {
      setStage(3);
      setIsExiting(true);
    }, 1700);

    // Completion at 2050ms
    const t4 = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2050);

    timerRefs.current = [t1, tFix, t2, t3, t4];

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      timerRefs.current.forEach(clearTimeout);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-auto select-none font-sans">
      {/* 1. DUAL BLAST-DOOR CURTAINS (SPLIT-SCREEN EXIT FROM CENTER) */}
      <div
        className={`absolute top-0 left-0 w-1/2 h-full bg-[#212127] border-r border-[#3A3A4A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 ${
          isExiting ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-0 bg-grid-dots opacity-20" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#212127]/60 to-[#212127]" />
      </div>

      <div
        className={`absolute top-0 right-0 w-1/2 h-full bg-[#212127] border-l border-[#3A3A4A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 ${
          isExiting ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-0 bg-grid-dots opacity-20" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#212127]/60 to-[#212127]" />
      </div>

      {/* Center Seam Split Line */}
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 h-full w-[2px] z-20 pointer-events-none transition-opacity duration-300 ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="w-full h-full bg-gradient-to-b from-transparent via-[#8F7CE4]/90 to-transparent shadow-[0_0_15px_rgba(217,176,140,0.8)]" />
      </div>

      {/* 2. CENTER STAGE CONTENT */}
      <div
        className={`absolute inset-0 z-30 flex flex-col items-center justify-center p-4 transition-all duration-300 ${
          isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
        }`}
      >
        {/* ======================================================== */}
        {/* STAGE 0 & 1: TERMINAL & #8F7CE4 SCANNER (0.0s - 1.2s)     */}
        {/* ======================================================== */}
        {stage < 2 && (
          <div
            className={`w-full max-w-lg transition-all duration-300 ${
              stage === 0 ? 'animate-in fade-in zoom-in-95 duration-250' : 'scale-100 opacity-100'
            }`}
          >
            {/* Top Hazard Badge */}
            <div className="flex items-center justify-between mb-2.5 px-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#8F7CE4] animate-ping" />
                <span className="text-[11px] font-mono tracking-widest text-[#A0B7B7] uppercase font-semibold">
                  CodeSpot Core • Boot-Up
                </span>
              </div>

              {!codeFixed ? (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/60 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>SYNTAX HAZARD DETECTED</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/70 shadow-[0_0_20px_rgba(16,185,129,0.35)] animate-in zoom-in duration-200">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>HAZARD RESOLVED</span>
                </div>
              )}
            </div>

            {/* Code Block Terminal Container */}
            <div
              className={`relative rounded-xl border backdrop-blur-xl overflow-hidden transition-all duration-300 shadow-2xl ${
                !codeFixed
                  ? 'border-[#EF4444]/50 bg-[#2B2B34]/95 shadow-[0_0_35px_rgba(239,68,68,0.2)]'
                  : 'border-[#8F7CE4] bg-[#2B2B34]/95 shadow-[0_0_35px_rgba(217,176,140,0.2)]'
              }`}
            >
              {/* Terminal Window Header Bar */}
              <div className="h-8 px-4 bg-[#2B2B34] border-b border-[#3A3A4A] flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] inline-block" />
                </div>
                <div className="text-[#A0B7B7] text-[11px] font-mono tracking-tight flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-[#8F7CE4]" />
                  <span>index.html — syntax_hazard_scanner</span>
                </div>
                <div className="w-12 text-right text-[10px] text-[#A0B7B7] font-mono">UTF-8</div>
              </div>

              {/* Code Snippet Box with Scanner */}
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm relative overflow-hidden bg-[#19191E]">
                {/* Glowing #8F7CE4 Warm Sand Scanner Line */}
                {stage === 1 && (
                  <div
                    className="absolute left-0 w-full pointer-events-none z-20"
                    style={{
                      animation: 'warmSandLaserSweep 0.6s ease-in-out forwards'
                    }}
                  >
                    <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#8F7CE4] to-transparent shadow-[0_0_15px_#8F7CE4,0_0_25px_#8F7CE4]" />
                    <div className="h-8 w-full bg-gradient-to-b from-[#8F7CE4]/25 via-[#8F7CE4]/15 to-transparent blur-xs" />
                  </div>
                )}

                {/* Code Lines */}
                <div className="space-y-1.5 leading-relaxed">
                  <div className="flex items-center text-[#A0B7B7] text-xs">
                    <span className="w-6 select-none text-right pr-2">1</span>
                    <span className="text-[#3A3A4A]">&lt;<span className="text-[#A0B7B7]">main</span>&gt;</span>
                  </div>

                  {/* LINE 2: Broken vs Fixed Snippet */}
                  <div
                    className={`flex items-center text-xs sm:text-sm py-1 px-1.5 rounded-md transition-all duration-300 ${
                      !codeFixed
                        ? 'bg-[#EF4444]/15 text-rose-100 border border-[#EF4444]/40'
                        : 'bg-[#10B981]/15 text-emerald-100 border border-[#10B981]/40'
                    }`}
                  >
                    <span className={`w-6 select-none text-right pr-2 font-bold ${!codeFixed ? 'text-[#EF4444]' : 'text-[#10B981]'}`}>2</span>
                    <span className="pl-3 font-semibold break-all">
                      {!codeFixed ? (
                        <>
                          <span className="text-[#3A3A4A]">&lt;</span>
                          <span className="text-[#8F7CE4]">div</span>
                          <span className="text-[#8F7CE4]"> class</span>=<span className="text-[#8F7CE4]">"hero"</span>
                          <span className="text-[#3A3A4A]">&gt;</span>
                          <span className="text-[#DEEEEE]">Welcome to CodeSpot</span>
                          <span className="text-[#EF4444] font-bold underline decoration-wavy decoration-[#EF4444] ml-1">
                            &lt;h1&gt;&lt;/div&gt;
                          </span>
                          <span className="ml-2 text-[10px] text-[#EF4444] font-mono animate-pulse">
                            [HAZARD]
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-[#3A3A4A]">&lt;</span>
                          <span className="text-[#8F7CE4]">div</span>
                          <span className="text-[#8F7CE4]"> class</span>=<span className="text-[#8F7CE4]">"hero"</span>
                          <span className="text-[#3A3A4A]">&gt;</span>
                          <span className="text-[#10B981] font-bold">&lt;h1&gt;</span>
                          <span className="text-[#DEEEEE] font-bold">Welcome to CodeSpot</span>
                          <span className="text-[#10B981] font-bold ml-1">&lt;/h1&gt;</span>
                          <span className="text-[#3A3A4A]">&lt;/div&gt;</span>
                          <span className="ml-2 text-[10px] text-[#10B981] font-mono font-semibold">
                            [RESOLVED]
                          </span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center text-[#A0B7B7] text-xs">
                    <span className="w-6 select-none text-right pr-2">3</span>
                    <span className="text-[#3A3A4A]">&lt;/<span className="text-[#A0B7B7]">main</span>&gt;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* STAGE 2: BOLD CODESPOT LOGO & SUBTITLE REVEAL (1.2s - 1.7s)  */}
        {/* ======================================================== */}
        {stage >= 2 && (
          <div className="flex flex-col items-center justify-center text-center animate-in zoom-in-95 fade-in duration-300">
            {/* Brand Icon */}
            <div className="mb-3 relative">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-[#2B2B34] via-[#8F7CE4] to-[#8F7CE4] p-0.5 shadow-[0_0_35px_rgba(217,176,140,0.3)]">
                <div className="w-full h-full rounded-xl bg-[#212127] flex items-center justify-center">
                  <Code2 className="w-7 h-7 text-[#8F7CE4]" />
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-[#8F7CE4] absolute -top-1 -right-1 animate-spin" style={{ animationDuration: '4s' }} />
            </div>

            {/* Bold CodeSpot Title */}
            <h1 className="font-edu text-6xl sm:text-7xl font-normal tracking-tight text-[#DEEEEE] leading-none" style={{ fontFamily: '"Edu QLD Beginner", cursive', fontOpticalSizing: 'auto', fontStyle: 'normal' }}>
              Code<span className="font-edu text-[#8F7CE4] drop-shadow-[0_0_25px_rgba(217,176,140,0.6)] ml-1" style={{ fontFamily: '"Edu QLD Beginner", cursive', fontOpticalSizing: 'auto', fontStyle: 'normal' }}>Spot</span>
            </h1>

            {/* Subtitle */}
            <div className="mt-3 px-5 py-1.5 rounded-full border border-[#3A3A4A] bg-[#2B2B34]/80 backdrop-blur-md shadow-lg">
              <p className="text-xs sm:text-sm font-sans font-medium tracking-wide text-[#DEEEEE]">
                Frontend Code Inspector &amp; Practice
              </p>
            </div>

            <p className="mt-2.5 text-xs font-mono tracking-widest text-[#A0B7B7] uppercase font-semibold flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-[#8F7CE4]" />
              <span>Find All Hidden Hazards</span>
            </p>
          </div>
        )}
      </div>

      {/* 3. SUBTLE SKIP BUTTON (BOTTOM RIGHT) */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={handleSkip}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-[#3A3A4A] bg-[#2B2B34]/85 hover:bg-[#8F7CE4]/40 text-[#A0B7B7] hover:text-[#DEEEEE] backdrop-blur-md transition-hr cursor-pointer shadow-lg hover:border-[#8F7CE4]/60 hover:shadow-[#8F7CE4]/20 active:scale-95 group"
          title="Press Esc, Space, or Enter to skip"
        >
          <span>Skip</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          <kbd className="hidden sm:inline-block ml-1 text-[10px] px-1 py-0.2 rounded bg-[#212127] border border-[#3A3A4A] text-[#A0B7B7] font-mono">
            Esc
          </kbd>
        </button>
      </div>

      {/* 4. CSS KEYFRAMES */}
      <style>{`
        @keyframes warmSandLaserSweep {
          0% {
            top: -5%;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            top: 105%;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
