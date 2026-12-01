import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Flame,
  LayoutGrid,
  Monitor,
  Smartphone,
  Sparkles,
  Star,
  Tablet,
  Upload
} from 'lucide-react';

const DURATION_MS = 4700;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Bright studio 3D perspective scroll-flyover intro animation that showcases
 * CodeSpot's full UI layout before unveiling the live application.
 */
export default function StudioIntroOverlay({ onComplete }) {
  const [isExiting, setIsExiting] = useState(false);
  const stagePlaneRef = useRef(null);
  const pageTrackRef = useRef(null);
  const rafRef = useRef(0);
  const dismissTimerRef = useRef(0);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishIntro = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setIsExiting(true);
    dismissTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current?.();
    }, 480);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (dismissTimerRef.current) {
        window.clearTimeout(dismissTimerRef.current);
      }
    };
  }, [finishIntro]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      finishIntro();
      return undefined;
    }

    const startTs = performance.now();

    const animateFrame = (now) => {
      if (doneRef.current) return;
      const elapsed = now - startTs;
      const p = Math.min(1, elapsed / DURATION_MS);

      const plane = stagePlaneRef.current;
      const track = pageTrackRef.current;

      if (plane && track) {
        const trackH = track.scrollHeight || 2200;
        const planeH = plane.clientHeight || 720;
        const maxTravel = Math.max(400, trackH - planeH);

        let rx = 34;
        let rz = -9;
        let sc = 0.88;
        let scrollPx = 0;

        if (p < 0.52) {
          // Phase 1: Isometric diagonal camera scrolling down across the entire CodeSpot page to bottom banner
          const t = easeInOutCubic(p / 0.52);
          rx = lerp(35, 22, t);
          rz = lerp(-9, -2, t);
          sc = lerp(0.9, 0.83, t);
          scrollPx = lerp(0, maxTravel, t);
        } else if (p < 0.86) {
          // Phase 2: Camera straightens upright and sweeps smoothly back up through the UI sections
          const t = easeInOutCubic((p - 0.52) / 0.34);
          rx = lerp(22, 6, t);
          rz = lerp(-2, 0, t);
          sc = lerp(0.83, 0.95, t);
          scrollPx = lerp(maxTravel, 0, t);
        } else {
          // Phase 3: Locks flat into full viewport & dissolves into live CodeSpot Studio
          const t = easeOutCubic((p - 0.86) / 0.14);
          rx = lerp(6, 0, t);
          rz = 0;
          sc = lerp(0.95, 1.03, t);
          scrollPx = 0;
        }

        plane.style.transform = `perspective(1450px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        track.style.transform = `translate3d(0, -${scrollPx.toFixed(1)}px, 0)`;
      }

      if (p < 1) {
        rafRef.current = window.requestAnimationFrame(animateFrame);
      } else {
        finishIntro();
      }
    };

    rafRef.current = window.requestAnimationFrame(animateFrame);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [finishIntro]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Opening CodeSpot Frontend Practice Studio"
      className={`fixed inset-0 z-[100] bg-[#F8FAFC] text-[#111827] overflow-hidden select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Clean White Top & Bottom Depth Mist Matching Reference Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 z-20 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-20 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent"
      />

      {/* Minimal Top-Right Skip Control */}
      <button
        type="button"
        onClick={finishIntro}
        className="fixed top-5 right-5 z-30 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200/90 shadow-sm text-[11px] font-mono uppercase tracking-wider text-slate-600 hover:text-[#111827] transition-all cursor-pointer"
      >
        <span>Skip</span>
        <ArrowRight className="w-3 h-3" />
      </button>

      {/* Center 3D Perspective Scrolling Plane Containing CodeSpot's Own UI */}
      <div className="w-full h-full flex items-center justify-center px-3 sm:px-6 overflow-hidden">
        <div
          ref={stagePlaneRef}
          style={{
            transform: 'perspective(1450px) rotateX(35deg) rotateZ(-9deg) scale(0.9)',
            transformOrigin: 'center center'
          }}
          className="w-full max-w-[920px] h-[680px] sm:h-[760px] rounded-[34px] bg-white border border-slate-200/80 shadow-[0_40px_110px_rgba(37,99,235,0.14),0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden relative will-change-transform"
        >
          {/* Scrolling Virtual CodeSpot Webpage */}
          <div ref={pageTrackRef} className="w-full will-change-transform">
            {/* 1. HERO SKY-COBALT BAND (CODESPOT UI) */}
            <div className="relative px-6 sm:px-12 pt-8 pb-14 bg-gradient-to-b from-[#60A5FA]/80 via-[#93C5FD]/35 to-white overflow-hidden">
              {/* Top Mini Studio Navbar */}
              <div className="flex items-center justify-between px-4 py-2.5 rounded-full bg-white/90 border border-white shadow-sm max-w-3xl mx-auto mb-10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#0F172A] flex items-center justify-center text-[#FF6B4A]">
                    <Code2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-brand text-xs font-extrabold text-[#0F172A]">
                    Code<span className="text-[#3B66FF]">Spot</span>
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-5 text-[11px] font-medium text-slate-500">
                  <span className="text-[#111827] font-semibold">Home</span>
                  <span>Challenges</span>
                  <span>Builder</span>
                  <span>Workspace</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#111827] text-white text-[10px] font-semibold">
                  Open Lab
                </span>
              </div>

              {/* Floating Translucent Tag Cards on Hero Edges */}
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 border border-slate-100 shadow-lg absolute left-10 top-28 -rotate-12">
                <Code2 className="w-4 h-4 text-[#FF6B4A]" />
                <span className="text-[11px] font-mono font-bold text-slate-800">&lt;header /&gt;</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 border border-slate-100 shadow-lg absolute right-10 top-32 rotate-12">
                <LayoutGrid className="w-4 h-4 text-[#3B66FF]" />
                <span className="text-[11px] font-mono font-bold text-slate-800">display: grid</span>
              </div>

              <div className="text-center max-w-xl mx-auto space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-white text-[10px] font-mono font-semibold text-[#3B66FF] shadow-2xs">
                  <Sparkles className="w-3 h-3" />
                  <span>HTML5 · CSS3 · BOOTSTRAP 5</span>
                </span>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111827] leading-[1.08]">
                  The best studio <br />
                  to master{' '}
                  <span className="font-cursive font-bold text-[1.15em] text-[#FF6B4A]">frontend</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Fix broken starter templates alongside pixel-perfect references, generate custom layouts with Gemini, and track solved modules.
                </p>
                <div className="flex items-center justify-center gap-3 pt-1">
                  <span className="px-5 py-2 rounded-full bg-gradient-to-r from-[#FF7452] to-[#FF5E3A] text-white text-xs font-semibold shadow-md">
                    Resume Practice
                  </span>
                  <span className="px-5 py-2 rounded-full bg-white text-slate-700 border border-slate-200 text-xs font-semibold">
                    Explore Challenges
                  </span>
                </div>
              </div>
            </div>

            {/* 2. SIMPLE 3-CARD TEMPLATE STRIP */}
            <div className="px-6 sm:px-12 py-10 bg-white">
              <div className="text-center mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">Curriculum Modules</h2>
                <p className="text-xs text-slate-400 mt-1">10 structured labs from HTML basics to Bootstrap utilities</p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { title: 'HTML Structure & Tables', badge: 'Module 01–03', tint: 'from-[#EFF6FF] to-[#DBEAFE]', dot: 'bg-[#3B66FF]' },
                  { title: 'CSS Flexbox & Media', badge: 'Module 04–07', tint: 'from-[#FFF1EE] to-[#FFE4DD]', dot: 'bg-[#FF6B4A]' },
                  { title: 'Bootstrap 5.3 Grid', badge: 'Module 08–10', tint: 'from-[#F0F9FF] to-[#E0F2FE]', dot: 'bg-[#0284C7]' }
                ].map((c) => (
                  <div
                    key={c.title}
                    className={`rounded-3xl p-4 sm:p-5 bg-gradient-to-b ${c.tint} border border-white shadow-sm flex flex-col justify-between h-36`}
                  >
                    <span className={`w-7 h-7 rounded-xl ${c.dot} text-white flex items-center justify-center shadow-xs`}>
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-[10px] font-mono font-semibold text-slate-500">{c.badge}</div>
                      <div className="text-xs sm:text-sm font-bold text-[#111827] mt-0.5">{c.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. FLOATING TILTED TOPIC PILL CLUSTER ("CATEGORIZATION DONE FOR YOU") */}
            <div className="px-6 sm:px-12 py-14 bg-white relative">
              <div className="max-w-lg mx-auto relative py-8 text-center">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-emerald-400 text-white text-xs font-bold shadow-[0_10px_24px_rgba(16,185,129,0.35)] -rotate-12 sm:absolute sm:-left-6 sm:top-0">
                  <span>HTML5</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-amber-400 text-white text-xs font-bold shadow-[0_10px_24px_rgba(245,158,11,0.35)] rotate-12 sm:absolute sm:-right-4 sm:top-2">
                  <span>CSS Grid</span>
                </span>

                <div className="my-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400">
                    STRICT VALIDATION
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
                    Verification? <br />
                    <span className="text-[#3B66FF]">Built for you!</span>
                  </h3>
                </div>

                <div className="flex items-center justify-center gap-6 pt-2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-[#FF6B4A] text-white text-xs font-bold shadow-[0_10px_24px_rgba(255,107,74,0.35)] rotate-6">
                    <span>Flexbox</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-[#2563EB] text-white text-xs font-bold shadow-[0_10px_24px_rgba(37,99,235,0.35)] -rotate-6">
                    <span>Bootstrap 5</span>
                  </span>
                </div>
              </div>
            </div>

            {/* 4. SPLIT FEATURES ROW ("FEATURES YOU WILL LOVE") */}
            <div className="px-6 sm:px-12 py-10 grid grid-cols-12 gap-5 items-center bg-[#F8FAFC]">
              <div className="col-span-5 space-y-2">
                <h3 className="text-2xl font-bold text-[#111827] leading-tight">
                  Features you <br /> will love.
                </h3>
                <p className="text-xs text-slate-500">
                  Live target comparison, Gemini screenshot import &amp; 10-day roadmap generator.
                </p>
              </div>
              <div className="col-span-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl p-4 bg-white border border-slate-100 shadow-xs space-y-2">
                  <Upload className="w-4 h-4 text-[#FF6B4A]" />
                  <div className="text-xs font-bold text-[#111827]">Gemini Vision Upload</div>
                  <div className="text-[10px] text-slate-500">Turn UI screenshots into exact + starter practice labs.</div>
                </div>
                <div className="rounded-2xl p-4 bg-gradient-to-br from-[#3B66FF] to-[#2563EB] text-white shadow-md space-y-2">
                  <Flame className="w-4 h-4 text-amber-300" />
                  <div className="text-xs font-bold">Top Performers</div>
                  <div className="text-[10px] text-blue-100">Track per-template solver counts in Challenges.</div>
                </div>
              </div>
            </div>

            {/* 5. BLUE SKY BAND ("WHY LEARNERS LOVE CODESPOT") */}
            <div className="px-6 sm:px-12 py-12 bg-gradient-to-b from-[#60A5FA] via-[#3B82F6] to-[#60A5FA]/20 text-center space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-[#2563EB] text-[10px] font-bold shadow-xs">
                <Star className="w-3 h-3 fill-current" />
                <span>Verified Workspace</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Why developers <br /> love CodeSpot.
              </h3>
              <div className="grid grid-cols-3 gap-3 text-left">
                {[
                  { quote: 'Compare target vs live render before marking complete.', author: 'Module 04' },
                  { quote: 'Upload any UI screenshot and generate clean CSS rules.', author: 'Gemini Studio' },
                  { quote: 'See exact solver counts and top performers per template.', author: 'Challenges' }
                ].map((item) => (
                  <div key={item.author} className="rounded-2xl p-3.5 bg-white/95 border border-white shadow-sm space-y-2">
                    <div className="flex gap-0.5 text-amber-400">
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                    <p className="text-[10px] text-slate-600 leading-relaxed">{item.quote}</p>
                    <div className="text-[10px] font-mono font-bold text-[#111827]">{item.author}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. TECH STACK ORBIT ("WORKS WITH YOUR FAVORITE STACK") */}
            <div className="px-6 sm:px-12 py-12 bg-white text-center relative">
              <div className="max-w-md mx-auto space-y-5">
                <div className="flex items-center justify-center gap-6">
                  <span className="w-10 h-10 rounded-xl bg-slate-900 text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-md -rotate-6">
                    HTML5
                  </span>
                  <span className="w-10 h-10 rounded-xl bg-[#3B66FF] text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-md translate-y-2">
                    CSS3
                  </span>
                  <span className="w-10 h-10 rounded-xl bg-[#7952B3] text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-md rotate-6">
                    BS5
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#111827]">
                  Works with your <br /> frontend workflow.
                </h3>
                <div className="flex items-center justify-center gap-6">
                  <span className="px-3 py-1.5 rounded-xl bg-[#FFF1EE] text-[#FF6B4A] font-mono text-[10px] font-bold border border-[#FFD9D0]">
                    React
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-mono text-[10px] font-bold">
                    Responsive @media
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-[#EEF2FF] text-[#3B66FF] font-mono text-[10px] font-bold">
                    Gemini AI
                  </span>
                </div>
              </div>
            </div>

            {/* 7. SCREEN TIERS ("EVERY BREAKPOINT COVERED") */}
            <div className="px-6 sm:px-12 py-10 bg-white">
              <div className="text-center mb-5">
                <h3 className="text-xl font-bold text-[#111827]">Built for every screen</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-2xl p-4 border border-slate-100 bg-[#F8FAFC] space-y-2">
                  <Smartphone className="w-4 h-4 text-[#FF6B4A]" />
                  <div className="text-lg font-bold text-[#111827]">375px</div>
                  <div className="text-[10px] text-slate-500">Mobile vertical stack</div>
                </div>
                <div className="rounded-2xl p-4 border-2 border-[#3B66FF] bg-white shadow-md space-y-2 relative">
                  <span className="px-2 py-0.5 rounded-full bg-[#3B66FF] text-white text-[9px] font-bold absolute -top-2.5 right-3">
                    Popular
                  </span>
                  <Tablet className="w-4 h-4 text-[#3B66FF]" />
                  <div className="text-lg font-bold text-[#111827]">768px</div>
                  <div className="text-[10px] text-slate-500">Adaptive tablet columns</div>
                </div>
                <div className="rounded-2xl p-4 border border-slate-100 bg-[#F8FAFC] space-y-2">
                  <Monitor className="w-4 h-4 text-slate-800" />
                  <div className="text-lg font-bold text-[#111827]">1440px</div>
                  <div className="text-[10px] text-slate-500">Desktop widescreen grid</div>
                </div>
              </div>
            </div>

            {/* 8. GIANT CODESPOT WORDMARK FOOTER BANNER (VIDEO FRAME 00:04-00:05) */}
            <div className="px-6 sm:px-10 pt-10 pb-8 bg-gradient-to-b from-white via-[#60A5FA]/80 to-[#2563EB] text-center">
              <div className="font-brand text-[72px] sm:text-[130px] font-extrabold tracking-tight leading-[0.86] text-white/95 select-none">
                CODESPOT
              </div>
              <div className="mt-5 px-5 py-2 rounded-full bg-[#0F172A]/85 text-slate-300 text-[10px] font-mono inline-flex items-center gap-5">
                <span>HTML5</span>
                <span>CSS3</span>
                <span>BOOTSTRAP 5</span>
                <span className="text-[#FF6B4A] font-semibold">PRACTICE STUDIO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
