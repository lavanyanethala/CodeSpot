import React, { useState, useEffect, useRef } from 'react';
import {
  Code2,
  Sparkles,
  Zap,
  Target,
  Eye,
  Bot,
  Clock,
  ChevronRight,
  ChevronLeft,
  X,
  Play,
  Pause,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ArrowRight,
  Check,
  RotateCcw
} from 'lucide-react';

export default function OnboardingProcessModal({ isOpen, onClose, isDark }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const autoplayTimerRef = useRef(null);

  const steps = [
    {
      id: 0,
      badge: "Step 01 • Track Selection",
      title: "Choose Curriculum Track & Subtopic",
      subtitle: "Master 41 real-world web development topics across 3 dedicated skill modules.",
      icon: Layers,
      color: "#0284c7",
      accentBg: "rgba(2, 132, 199, 0.12)",
      description: "Select between HTML5 Architecture, CSS3 Responsive Styling, or Bootstrap 5 Framework. Pick from 41 dedicated subtopics and configure your difficulty level (Simple: 2m, Medium: 3m, Hard: 5m).",
      renderGraphic: () => (
        <div className="relative w-full h-[280px] flex items-center justify-center [perspective:1000px]">
          {/* 3D Floating Module Deck */}
          <div className="relative w-[340px] h-[220px] transition-transform duration-700 ease-out [transform-style:preserve-3d] hover:[transform:rotateX(10deg)_rotateY(-10deg)]">
            {/* Card 3: Bootstrap (Background) */}
            <div className={`absolute top-0 left-0 w-full p-4 rounded-xl border shadow-lg transition-all duration-500 [transform:translateZ(-40px)_translateY(-16px)] ${
              isDark ? 'bg-[#0f172a]/80 border-[#1e293b] text-slate-300' : 'bg-slate-100/90 border-slate-200 text-slate-700'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-400">Bootstrap 5 Track</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">8 Subtopics</span>
              </div>
              <div className="text-[11px] mt-2 opacity-60 font-mono">.container • .row • .col-md-6 • Offcanvas</div>
            </div>

            {/* Card 2: CSS (Middle) */}
            <div className={`absolute top-0 left-0 w-full p-4 rounded-xl border shadow-lg transition-all duration-500 [transform:translateZ(-20px)_translateY(-8px)] ${
              isDark ? 'bg-[#131d2e]/90 border-[#23354d] text-slate-200' : 'bg-blue-50/90 border-blue-200 text-slate-800'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400">CSS3 Responsive Track</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">21 Subtopics</span>
              </div>
              <div className="text-[11px] mt-2 opacity-75 font-mono">Flexbox • Bento Grid • Positioning • Keyframes</div>
            </div>

            {/* Card 1: HTML5 (Foreground Active) */}
            <div className={`relative w-full p-5 rounded-2xl border-2 shadow-2xl transition-all duration-500 [transform:translateZ(20px)] ${
              isDark 
                ? 'bg-gradient-to-br from-[#162235] to-[#0c1320] border-[#38bdf8] shadow-[0_15px_35px_rgba(56,189,248,0.25)] text-white' 
                : 'bg-white border-[#0284c7] shadow-[0_15px_35px_rgba(2,132,199,0.18)] text-slate-900'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">Active Track: HTML5</span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">12 Topics</span>
              </div>
              <div className="text-sm font-bold">1. Document Structure & Metadata</div>
              <div className="text-xs text-slate-400 mt-1">DOCTYPE, html lang, head, viewport & SEO specs</div>
              
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-700/50">
                <span className="text-[10px] uppercase font-bold text-slate-400">Difficulty:</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">Medium (3 mins)</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40">3 Errors</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 1,
      badge: "Step 02 • Dual Preview",
      title: "Compare Target vs. Live Sandbox",
      subtitle: "Side-by-side synchronized rendering reveals visual and layout discrepancies.",
      icon: Eye,
      color: "#818cf8",
      accentBg: "rgba(129, 140, 248, 0.12)",
      description: "The left pane presents the Target Goal Preview (the visual specification). The right pane displays your Live Output sandbox, rendering keystroke-by-keystroke in isolated, secure execution frames.",
      renderGraphic: () => (
        <div className="relative w-full h-[280px] flex items-center justify-center [perspective:1000px]">
          {/* 3D Split Screen Preview Mockup */}
          <div className="flex items-center gap-3 [transform:rotateX(12deg)_rotateY(-6deg)] hover:[transform:rotateX(6deg)_rotateY(0deg)] transition-transform duration-700">
            {/* Target Card */}
            <div className={`w-[165px] h-[190px] rounded-xl border p-3 flex flex-col justify-between shadow-xl ${
              isDark ? 'bg-[#0f172a] border-emerald-500/40 shadow-[0_10px_25px_rgba(16,185,129,0.15)]' : 'bg-white border-emerald-400 shadow-md'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <Target className="w-3 h-3" /> Target Goal
                  </span>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="w-full h-14 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <span className="text-[11px] font-semibold text-emerald-400">Flex Row (Centered)</span>
                </div>
              </div>
              <div className="text-[10px] text-slate-400 font-mono">100% Spec Match</div>
            </div>

            {/* Sync Flow Indicator */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-bold text-slate-500">VS</span>
              <div className="w-6 h-0.5 bg-gradient-to-r from-emerald-400 to-amber-400 animate-pulse"></div>
            </div>

            {/* Live Output Card with Bug */}
            <div className={`w-[165px] h-[190px] rounded-xl border p-3 flex flex-col justify-between shadow-xl ${
              isDark ? 'bg-[#0f172a] border-amber-500/40 shadow-[0_10px_25px_rgba(245,158,11,0.15)]' : 'bg-white border-amber-400 shadow-md'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                    <Eye className="w-3 h-3" /> Live Output
                  </span>
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
                </div>
                <div className="w-full h-14 rounded-lg bg-amber-500/15 border border-amber-500/30 flex flex-col items-center justify-center">
                  <span className="text-[10px] font-semibold text-amber-400">Broken Layout</span>
                  <span className="text-[9px] text-slate-400">flex-direction: col</span>
                </div>
              </div>
              <div className="text-[10px] text-amber-400 font-mono">1 Discrepancy</div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      badge: "Step 03 • Code & Spot Gutter Alerts",
      title: "Debug Inside the VS Code Editor",
      subtitle: "High-contrast syntax highlighting with inline error alert gutter markers.",
      icon: Code2,
      color: "#38bdf8",
      accentBg: "rgba(56, 189, 248, 0.12)",
      description: "Type, format, and edit code in real-time. Line gutter markers highlight exactly which line contains a syntax bug or non-standard attribute so you never waste time guessing.",
      renderGraphic: () => (
        <div className="relative w-full h-[280px] flex items-center justify-center [perspective:1000px]">
          {/* 3D Code Editor Window */}
          <div className={`w-[360px] rounded-xl border overflow-hidden shadow-2xl [transform:rotateX(10deg)_rotateY(6deg)] hover:[transform:rotateX(4deg)_rotateY(0deg)] transition-transform duration-700 ${
            isDark ? 'bg-[#1e1e1e] border-[#2d2d2d] shadow-[0_20px_40px_rgba(0,0,0,0.6)]' : 'bg-white border-slate-300 shadow-xl'
          }`}>
            {/* Editor Window Bar */}
            <div className={`h-8 px-3 border-b flex items-center justify-between text-xs font-mono ${
              isDark ? 'bg-[#252526] border-[#2d2d2d] text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
            }`}>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                <span className="ml-2 text-[11px] text-slate-300 font-sans font-semibold">index.html</span>
              </div>
              <span className="text-[10px] text-sky-400">UTF-8</span>
            </div>

            {/* Code Body with Gutter Alerts */}
            <div className="p-3 font-mono text-[11px] leading-relaxed select-none">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-5 text-right opacity-50">1</span>
                <span className="text-emerald-400">&lt;div <span className="text-sky-300">class</span>=<span className="text-amber-300">"grid gap-4"</span>&gt;</span>
              </div>
              {/* Highlighted Bug Line */}
              <div className="flex items-center gap-2 bg-amber-500/15 -mx-3 px-3 py-0.5 border-l-4 border-amber-400 text-slate-200">
                <span className="w-5 text-right text-amber-400 font-bold flex items-center justify-end gap-1">
                  <AlertTriangle className="w-2.5 h-2.5 animate-pulse" /> 2
                </span>
                <span className="text-rose-400">&lt;card-title&gt;<span className="text-white">Profile</span>&lt;/card-title&gt;</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-5 text-right opacity-50">3</span>
                <span className="text-emerald-400">&lt;p&gt;<span className="text-slate-300">Verified metadata</span>&lt;/p&gt;</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-5 text-right opacity-50">4</span>
                <span className="text-emerald-400">&lt;/div&gt;</span>
              </div>
            </div>

            {/* Footer Bar */}
            <div className="h-6 bg-[#007acc] text-white text-[10px] px-3 flex items-center justify-between font-mono font-medium">
              <span>⚠️ Line 2: Non-standard element tag</span>
              <span>Ln 2, Col 1</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      badge: "Step 04 • AI Diagnostic Engine",
      title: "Run Deep Inspection & Auto-Fix",
      subtitle: "Instant AST scan analyzes syntax discrepancies and suggests interview fixes.",
      icon: Bot,
      color: "#10b981",
      accentBg: "rgba(16, 185, 129, 0.12)",
      description: "Click the floating Diagnostics assistant to run a full code scan. The assistant details the exact interview bug rule, provides hints, and lets you apply a 1-click Auto-Fix to see the solution instantly.",
      renderGraphic: () => (
        <div className="relative w-full h-[280px] flex items-center justify-center [perspective:1000px]">
          {/* 3D AI Assistant Drawer Mockup */}
          <div className={`w-[360px] rounded-xl border p-4 shadow-2xl [transform:rotateX(10deg)_rotateY(-8deg)] hover:[transform:rotateX(4deg)_rotateY(0deg)] transition-transform duration-700 relative overflow-hidden ${
            isDark ? 'bg-[#0f172a] border-[#223045] shadow-[0_20px_40px_rgba(0,0,0,0.7)]' : 'bg-white border-slate-200 shadow-xl'
          }`}>
            {/* Animated Radar Scanning Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent animate-[scanBeam_2s_infinite]"></div>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#38bdf8]/15 text-[#38bdf8]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Diagnostics Inspector</div>
                  <div className="text-[10px] text-slate-400">1 Syntax Issue Flagged</div>
                </div>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">Action Needed</span>
            </div>

            {/* Diagnostic Card with 1-Click Fix */}
            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono mb-3">
              <div className="flex items-center justify-between text-slate-400 text-[10px] mb-1">
                <span>Line 2 • Element Bug</span>
                <span className="text-amber-400">Non-Standard Tag</span>
              </div>
              <div className="text-rose-400 line-through">&lt;card-title&gt;</div>
              <div className="text-emerald-400 font-bold mt-1">➜ &lt;h2 class="card-title"&gt;</div>
            </div>

            {/* Auto Fix Button */}
            <button className="w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/25 transition-all">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>1-Click Auto-Fix Line</span>
            </button>
          </div>
        </div>
      )
    },
    {
      id: 4,
      badge: "Step 05 • Victory & Verification",
      title: "Beat the Countdown & Trigger Win",
      subtitle: "100% verified match triggers confetti celebrations and curriculum progress.",
      icon: Sparkles,
      color: "#f59e0b",
      accentBg: "rgba(245, 158, 11, 0.12)",
      description: "When all syntax and layout errors are corrected, the real-time match engine computes 100% clean code, fires confetti fireworks, and logs your level completion so you can advance to the next challenge.",
      renderGraphic: () => (
        <div className="relative w-full h-[280px] flex items-center justify-center [perspective:1000px]">
          {/* 3D Victory Card */}
          <div className={`w-[340px] rounded-2xl border-2 p-5 text-center shadow-2xl [transform:rotateX(10deg)] hover:[transform:rotateX(2deg)] transition-transform duration-700 ${
            isDark 
              ? 'bg-gradient-to-b from-[#131d2e] to-[#0a101a] border-[#9DCAE1] shadow-[0_20px_50px_rgba(157,202,225,0.3)] text-white' 
              : 'bg-white border-[#8D5D73] shadow-2xl text-slate-900'
          }`}>
            <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 flex items-center justify-center text-white shadow-lg mb-3 animate-bounce">
              <Sparkles className="w-7 h-7" />
            </div>

            <div className="text-base font-extrabold tracking-tight">Challenge Completed! 🎉</div>
            <div className="text-xs text-slate-400 mt-1">All layout anomalies and syntax bugs resolved.</div>

            {/* Score Bar */}
            <div className="mt-4 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center justify-between text-xs mb-1.5 font-semibold">
                <span className="text-emerald-400">Match Accuracy</span>
                <span className="text-white font-mono">100%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-[#9DCAE1] w-full"></div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Clean Code Ready for Production</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  // Auto-play timer effect
  useEffect(() => {
    if (!isOpen || !isPlaying) {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
      return;
    }

    autoplayTimerRef.current = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length);
    }, 4500);

    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [isOpen, isPlaying, steps.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setActiveStep(prev => (prev + 1) % steps.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveStep(prev => (prev - 1 + steps.length) % steps.length);
      } else if (e.key === 'Escape') {
        handleFinish();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, steps.length]);

  const handleFinish = () => {
    if (dontShowAgain) {
      localStorage.setItem('codespot_onboarding_dismissed', 'true');
    }
    onClose();
  };

  if (!isOpen) return null;

  const currentStep = steps[activeStep];
  const StepIcon = currentStep.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 backdrop-blur-xl bg-black/75 animate-in fade-in duration-300">
      <div 
        className={`w-full max-w-4xl rounded-2xl border shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isDark 
            ? 'bg-[#0b0f17] border-[#1e293b] text-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.8)]' 
            : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
        }`}
        style={{ maxHeight: '92vh' }}
      >
        {/* Top Header Bar */}
        <div className={`px-5 py-4 border-b flex items-center justify-between shrink-0 ${
          isDark ? 'bg-[#0f1522] border-[#1e293b]' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#9DCAE1] to-[#8D5D73] flex items-center justify-center text-slate-950 font-bold shadow-md">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-tight">CodeSpot Process Guide</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#9DCAE1]/20 text-[#9DCAE1] border border-[#9DCAE1]/30">
                  Interactive 3D Walkthrough
                </span>
              </div>
              <div className="text-[11px] text-slate-400">Learn how to inspect, debug, and clear challenges before entering</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              title={isPlaying ? "Pause Autoplay" : "Resume Autoplay"}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDark ? 'border-slate-800 hover:bg-slate-800/60 text-slate-400' : 'border-slate-300 hover:bg-slate-100 text-slate-600'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handleFinish}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDark ? 'border-slate-800 hover:bg-slate-800/60 text-slate-400 hover:text-white' : 'border-slate-300 hover:bg-slate-100 text-slate-600 hover:text-black'
              }`}
              title="Close Guide & Enter Workspace"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Step Tabs Navigation */}
        <div className={`px-4 py-2.5 border-b flex items-center justify-between gap-1 overflow-x-auto ${
          isDark ? 'bg-[#0c111a] border-[#1e293b]' : 'bg-slate-100/60 border-slate-200'
        }`}>
          {steps.map((s, idx) => {
            const IconComponent = s.icon;
            const isCurrent = idx === activeStep;
            return (
              <button
                key={s.id}
                onClick={() => {
                  setActiveStep(idx);
                  setIsPlaying(false);
                }}
                className={`flex-1 min-w-[120px] py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isCurrent
                    ? isDark 
                      ? 'bg-[#182335] text-[#9DCAE1] border border-[#9DCAE1]/40 shadow-sm' 
                      : 'bg-white text-slate-900 border border-slate-300 shadow-sm'
                    : isDark 
                      ? 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200' 
                      : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-800'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Step {idx + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Main Body: 3D Infographic on Left/Top, Explanation on Right/Bottom */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 flex flex-col md:flex-row items-center gap-8">
          {/* Left: 3D Motion Graphics Canvas */}
          <div className="w-full md:w-1/2 flex items-center justify-center">
            {currentStep.renderGraphic()}
          </div>

          {/* Right: Step Details & Explanations */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <span 
              className="inline-block self-start text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 border"
              style={{ 
                backgroundColor: currentStep.accentBg, 
                color: currentStep.color,
                borderColor: `${currentStep.color}40`
              }}
            >
              {currentStep.badge}
            </span>

            <h3 className="text-2xl font-extrabold tracking-tight mb-2">
              {currentStep.title}
            </h3>

            <p className="text-sm font-medium text-slate-400 mb-4 leading-relaxed">
              {currentStep.subtitle}
            </p>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed mb-6 ${
              isDark ? 'bg-[#121927] border-[#1e2a3d] text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}>
              {currentStep.description}
            </div>

            {/* Stepper Dots & Navigation Controls */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-800/40">
              <div className="flex items-center gap-1.5">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveStep(i);
                      setIsPlaying(false);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === activeStep ? 'w-6 bg-[#9DCAE1]' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                    title={`Go to step ${i + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  disabled={activeStep === 0}
                  onClick={() => {
                    setActiveStep(prev => Math.max(0, prev - 1));
                    setIsPlaying(false);
                  }}
                  className={`p-2 rounded-lg border transition-colors ${
                    activeStep === 0 
                      ? 'opacity-30 cursor-not-allowed border-transparent' 
                      : isDark ? 'border-slate-800 hover:bg-slate-800 text-slate-300 cursor-pointer' : 'border-slate-300 hover:bg-slate-100 text-slate-700 cursor-pointer'
                  }`}
                  title="Previous Step"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {activeStep < steps.length - 1 ? (
                  <button
                    onClick={() => {
                      setActiveStep(prev => prev + 1);
                      setIsPlaying(false);
                    }}
                    className="px-4 py-2 rounded-lg font-bold text-xs bg-[#9DCAE1] hover:bg-[#b5dcf0] text-slate-950 flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleFinish}
                    className="px-5 py-2 rounded-lg font-bold text-xs bg-emerald-400 hover:bg-emerald-300 text-slate-950 flex items-center gap-1.5 transition-all shadow-lg shadow-emerald-500/25 cursor-pointer animate-pulse"
                  >
                    <span>Start Coding</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bar: "Don't show again" & Quick Enter CTA */}
        <div className={`px-6 py-3 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shrink-0 ${
          isDark ? 'bg-[#0f1522] border-[#1e293b]' : 'bg-slate-50 border-slate-200'
        }`}>
          <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200 select-none">
            <input 
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="rounded border-slate-700 text-[#9DCAE1] focus:ring-0 cursor-pointer"
            />
            <span>Don't show this guide automatically on launch</span>
          </label>

          <div className="flex items-center gap-3">
            <span className="text-slate-500 text-[11px] hidden md:inline">Press Esc or click to begin</span>
            <button
              onClick={handleFinish}
              className={`px-4 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                isDark 
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700' 
                  : 'bg-slate-200 hover:bg-slate-300 text-slate-800 border border-slate-300'
              }`}
            >
              Enter Workspace
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
