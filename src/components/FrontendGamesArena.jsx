import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  HelpCircle,
  RotateCcw,
  Sprout,
  Trophy
} from 'lucide-react';
import { GAME_TRACKS, parseCssDeclarationsToStyle } from '../data/frontendGamesData';

const STORAGE_KEY = 'codespot_games_progress_v1';

const COLOR_PALETTES = {
  emerald: {
    fill: '#10B981',
    dark: '#047857',
    light: '#6EE7B7'
  },
  amber: {
    fill: '#F59E0B',
    dark: '#B45309',
    light: '#FDE68A'
  },
  coral: {
    fill: '#FF6B4A',
    dark: '#C24124',
    light: '#FDA4AF'
  }
};

function FrogActorSvg({ color = 'emerald', isSolved = false }) {
  const pal = COLOR_PALETTES[color] || COLOR_PALETTES.emerald;
  return (
    <svg
      viewBox="0 0 64 64"
      className={`w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)] transition-transform duration-300 ${
        isSolved ? 'scale-110 -translate-y-0.5' : ''
      }`}
      aria-hidden="true"
    >
      <ellipse cx="16" cy="45" rx="8" ry="6" fill={pal.dark} />
      <ellipse cx="48" cy="45" rx="8" ry="6" fill={pal.dark} />
      <ellipse cx="32" cy="36" rx="18" ry="15" fill={pal.fill} />
      <ellipse cx="32" cy="41" rx="11" ry="8" fill={pal.light} opacity="0.85" />
      <circle cx="22" cy="21" r="7" fill={pal.fill} />
      <circle cx="42" cy="21" r="7" fill={pal.fill} />
      <circle cx="22" cy="21" r="4.5" fill="#FFFFFF" />
      <circle cx="42" cy="21" r="4.5" fill="#FFFFFF" />
      <circle cx="23" cy="20.5" r="2.3" fill="#0F172A" />
      <circle cx="43" cy="20.5" r="2.3" fill="#0F172A" />
      <circle cx="24" cy="19.5" r="0.9" fill="#FFFFFF" />
      <circle cx="44" cy="19.5" r="0.9" fill="#FFFFFF" />
      <circle cx="17" cy="31" r="2.6" fill="#FB7185" opacity="0.55" />
      <circle cx="47" cy="31" r="2.6" fill="#FB7185" opacity="0.55" />
      <path
        d="M 24 31 Q 32 36 40 31"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LilypadTargetSvg({ color = 'emerald', matched = false }) {
  const pal = COLOR_PALETTES[color] || COLOR_PALETTES.emerald;
  return (
    <svg
      viewBox="0 0 72 72"
      className={`w-16 h-16 sm:w-[70px] sm:h-[70px] transition-all duration-300 ${
        matched ? 'scale-105' : 'opacity-90'
      }`}
      aria-hidden="true"
    >
      <circle
        cx="36"
        cy="36"
        r="32"
        fill="none"
        stroke={matched ? '#FFFFFF' : pal.light}
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity={matched ? 0.85 : 0.45}
      />
      <path
        d="M36 36 L62 24 A28 28 0 1 1 56 16 Z"
        fill={pal.fill}
        fillOpacity="0.28"
        stroke={pal.light}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M36 36 L20 22 M36 36 L14 40 M36 36 L34 58 M36 36 L52 50"
        stroke={pal.light}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

function CarrotIconSvg({ matched = false, sizeClass = 'w-11 h-11 sm:w-12 sm:h-12' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${sizeClass} drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition-transform duration-300 ${
        matched ? 'scale-110' : ''
      }`}
      aria-hidden="true"
    >
      {/* Leafy tops */}
      <path
        d="M32 22 C28 11, 20 9, 19 13 C18 16, 25 20, 30 23 Z"
        fill={matched ? '#34D399' : '#22C55E'}
      />
      <path
        d="M32 22 C31 9, 36 6, 39 10 C42 14, 36 19, 33 23 Z"
        fill={matched ? '#6EE7B7' : '#4ADE80'}
      />
      <path
        d="M33 23 C38 14, 46 13, 46 17 C46 21, 39 22, 34 24 Z"
        fill="#16A34A"
      />
      {/* Carrot body */}
      <path
        d="M22 25 C22 20, 42 20, 42 25 C42 32, 36 49, 32 56 C28 49, 22 32, 22 25 Z"
        fill="#F97316"
        stroke="#C2410C"
        strokeWidth="1.8"
      />
      {/* Highlight and ridges */}
      <path
        d="M27 29 H33 M29 36 H35 M30 43 H33"
        stroke="#FDBA74"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.85"
      />
      {matched && (
        <path
          d="M49 16 C49 16, 54 22, 54 25 A5 5 0 1 1 44 25 C44 22, 49 16, 49 16 Z"
          fill="#38BDF8"
          stroke="#E0F2FE"
          strokeWidth="1.2"
        />
      )}
    </svg>
  );
}

function WeedIconSvg({ sizeClass = 'w-9 h-9 sm:w-10 sm:h-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${sizeClass} opacity-90`} aria-hidden="true">
      <path
        d="M32 50 C29 38, 22 30, 15 27 C21 25, 27 29, 30 37 C28 24, 30 14, 34 11 C36 19, 35 28, 34 36 C38 28, 45 23, 51 25 C44 30, 37 38, 34 50 Z"
        fill="#A855F7"
        stroke="#D8B4FE"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="51" rx="14" ry="4" fill="#3B0764" opacity="0.65" />
    </svg>
  );
}

function CarrotPlotTarget({ color = 'water', matched = false }) {
  if (color === 'weed') {
    return (
      <div className="w-full h-full border border-dashed border-fuchsia-400/35 bg-fuchsia-950/15 flex items-center justify-center rounded-lg">
        <span className="sr-only">Dry weed plot target</span>
      </div>
    );
  }
  return (
    <div
      className={`w-full h-full rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
        matched
          ? 'border-emerald-300 bg-emerald-500/15 shadow-[inset_0_0_24px_rgba(16,185,129,0.22)]'
          : 'border-amber-400/75 bg-amber-500/10'
      }`}
    >
      <CarrotIconSvg matched={matched} />
      <span
        className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider ${
          matched ? 'bg-emerald-500/30 text-emerald-200' : 'bg-amber-950/75 text-amber-200'
        }`}
      >
        {matched ? 'Watered' : 'Carrots'}
      </span>
    </div>
  );
}

function WaterOrWeedActor({ color = 'water', matched = false, label = '', targetable = false, selector = '' }) {
  if (color === 'weed') {
    return (
      <div className="w-full h-full rounded-lg border border-fuchsia-400/50 bg-[#2E1065]/55 flex flex-col items-center justify-center gap-0.5 p-1 backdrop-blur-[1px]">
        <WeedIconSvg />
        <span className="text-[9px] font-mono text-fuchsia-200/90 uppercase tracking-wider">
          {label || 'Weed'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full rounded-lg border-2 flex items-center justify-center relative overflow-hidden transition-all duration-300 ${
        matched
          ? 'border-sky-300 bg-sky-500/35 shadow-[0_0_20px_rgba(56,189,248,0.38)]'
          : 'border-sky-400/85 bg-sky-500/45 shadow-[inset_0_0_24px_rgba(14,165,233,0.45)]'
      }`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 8px, transparent 8px, transparent 18px)'
      }}
    >
      <div className="flex flex-col items-center justify-center gap-0.5 z-10 pointer-events-none px-1">
        <svg viewBox="0 0 32 32" className="w-6 h-6 text-sky-100 drop-shadow" aria-hidden="true">
          <path
            d="M16 4 C16 4, 25 14, 25 20 A9 9 0 1 1 7 20 C7 14, 16 4, 16 4 Z"
            fill="currentColor"
            opacity="0.88"
          />
        </svg>
        {(targetable || label) && (
          <span className="px-1.5 py-0.5 rounded bg-slate-950/75 text-[9px] font-mono font-bold text-sky-200 border border-sky-400/35">
            {targetable && selector ? selector : label}
          </span>
        )}
      </div>
    </div>
  );
}

function renderFormattedInstructions(text = '') {
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[12px] border border-emerald-500/30"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function loadSavedProgress() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function FrontendGamesArena({ initialTrackId = 'flexbox', onTrackChange }) {
  const [activeTrackId, setActiveTrackId] = useState(() =>
    GAME_TRACKS.some((t) => t.id === initialTrackId) ? initialTrackId : GAME_TRACKS[0].id
  );
  const [levelIdxByTrack, setLevelIdxByTrack] = useState({ flexbox: 0, grid: 0 });
  const [solvedMap, setSolvedMap] = useState(() => loadSavedProgress());
  const [userCssByLevel, setUserCssByLevel] = useState({});
  const [isLevelSolved, setIsLevelSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isLevelMenuOpen, setIsLevelMenuOpen] = useState(false);
  const [activePropTip, setActivePropTip] = useState(null);

  const actorRefs = useRef({});
  const targetRefs = useRef({});
  const levelMenuRef = useRef(null);
  const celebratedRef = useRef(new Set());

  const activeTrack = useMemo(
    () => GAME_TRACKS.find((t) => t.id === activeTrackId) || GAME_TRACKS[0],
    [activeTrackId]
  );
  const levels = activeTrack.levels;
  const currentLevelIdx = Math.max(0, Math.min(levels.length - 1, levelIdxByTrack[activeTrack.id] ?? 0));
  const isGarden = activeTrack.boardTheme === 'garden';

  useEffect(() => {
    if (!isLevelMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (levelMenuRef.current && !levelMenuRef.current.contains(e.target)) {
        setIsLevelMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isLevelMenuOpen]);

  const currentLevel = levels[currentLevelIdx] || levels[0];
  const userCss = userCssByLevel[currentLevel.id] ?? currentLevel.starterCode ?? '';
  const parsedUserStyle = useMemo(() => parseCssDeclarationsToStyle(userCss), [userCss]);

  const actorContainerStyle = useMemo(() => {
    if (currentLevel.targetItemKey) {
      return { ...(currentLevel.baseActorContainerCss || {}) };
    }
    return {
      ...(currentLevel.baseActorContainerCss || {}),
      ...parsedUserStyle
    };
  }, [currentLevel, parsedUserStyle]);

  const targetContainerStyle = useMemo(
    () => ({ ...(currentLevel.targetContainerCss || {}) }),
    [currentLevel]
  );

  const applySolvedResult = useCallback(
    (matched) => {
      setIsLevelSolved(matched);
      if (!matched || !currentLevel) return;

      setSolvedMap((prev) => {
        if (prev[currentLevel.id]) return prev;
        const next = { ...prev, [currentLevel.id]: true };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });

      if (!celebratedRef.current.has(currentLevel.id) && currentLevelIdx === levels.length - 1) {
        celebratedRef.current.add(currentLevel.id);
        try {
          confetti({
            particleCount: 90,
            spread: 75,
            colors: isGarden
              ? ['#38BDF8', '#22C55E', '#F97316', '#FDE047']
              : ['#10B981', '#6EE7B7', '#F59E0B', '#FF6B4A'],
            origin: { y: 0.6 }
          });
        } catch {
          // Ignore confetti fallback
        }
      }
    },
    [currentLevel, currentLevelIdx, levels.length, isGarden]
  );

  // Compare live actor DOM rects against role/color-matched target DOM rects
  const verifyBoardMatch = useCallback(() => {
    if (!currentLevel) return;

    if (Object.keys(parsedUserStyle).length === 0) {
      applySolvedResult(false);
      return;
    }

    const usedTargets = new Set();
    let allMatched = true;

    for (const actor of currentLevel.actors) {
      const actorEl = actorRefs.current[actor.id];
      if (!actorEl) {
        allMatched = false;
        break;
      }
      const aRect = actorEl.getBoundingClientRect();
      if (aRect.width < 4 || aRect.height < 4) {
        allMatched = false;
        break;
      }

      let foundMatchForActor = false;
      for (const candidateTarget of currentLevel.actors) {
        if (candidateTarget.color !== actor.color || usedTargets.has(candidateTarget.id)) continue;
        const targetEl = targetRefs.current[candidateTarget.id];
        if (!targetEl) continue;
        const tRect = targetEl.getBoundingClientRect();

        const dx = Math.abs(aRect.left - tRect.left);
        const dy = Math.abs(aRect.top - tRect.top);
        const dw = Math.abs(aRect.width - tRect.width);
        const dh = Math.abs(aRect.height - tRect.height);

        if (dx <= 10 && dy <= 10 && dw <= 12 && dh <= 12) {
          usedTargets.add(candidateTarget.id);
          foundMatchForActor = true;
          break;
        }
      }

      if (!foundMatchForActor) {
        allMatched = false;
        break;
      }
    }

    applySolvedResult(allMatched);
  }, [currentLevel, parsedUserStyle, applySolvedResult]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => verifyBoardMatch());
    const t1 = setTimeout(() => verifyBoardMatch(), 140);
    window.addEventListener('resize', verifyBoardMatch);
    return () => {
      window.cancelAnimationFrame(raf);
      clearTimeout(t1);
      window.removeEventListener('resize', verifyBoardMatch);
    };
  }, [verifyBoardMatch, userCss, currentLevelIdx, activeTrackId]);

  const handleSelectTrack = (nextTrackId) => {
    if (!nextTrackId || nextTrackId === activeTrackId) return;
    actorRefs.current = {};
    targetRefs.current = {};
    setActiveTrackId(nextTrackId);
    setShowHint(false);
    setActivePropTip(null);
    setIsLevelMenuOpen(false);
    setIsLevelSolved(false);
    onTrackChange?.(nextTrackId);
  };

  const handleSelectLevel = (idx) => {
    const clamped = Math.max(0, Math.min(levels.length - 1, idx));
    actorRefs.current = {};
    targetRefs.current = {};
    setLevelIdxByTrack((prev) => ({ ...prev, [activeTrack.id]: clamped }));
    setShowHint(false);
    setActivePropTip(null);
    setIsLevelMenuOpen(false);
  };

  const handleNextLevel = () => {
    if (!isLevelSolved) return;
    if (currentLevelIdx < levels.length - 1) {
      handleSelectLevel(currentLevelIdx + 1);
    } else {
      handleSelectLevel(0);
    }
  };

  const handleResetLevel = () => {
    setUserCssByLevel((prev) => ({ ...prev, [currentLevel.id]: '' }));
    setIsLevelSolved(false);
    setShowHint(false);
  };

  const handleApplyCssLine = (prop, val) => {
    const lineRegex = new RegExp(`^\\s*${prop}\\s*:[^;]*;?\\s*$`, 'im');
    const current = String(userCss || '');
    const newLine = `${prop}: ${val};`;
    let updated;
    if (lineRegex.test(current)) {
      updated = current.replace(lineRegex, newLine);
    } else {
      updated = current.trim() ? `${current.trimEnd()}\n${newLine}` : newLine;
    }
    setUserCssByLevel((prev) => ({ ...prev, [currentLevel.id]: updated }));
  };

  const solvedCount = levels.filter((l) => solvedMap[l.id]).length;
  const preLines = (currentLevel.preCss || '').split('\n').filter(Boolean);
  const editorLines = Math.max(4, userCss.split('\n').length + preLines.length + 2);
  const isFinalLevel = currentLevelIdx === levels.length - 1;

  return (
    <div className="flex-1 flex flex-col bg-[#161922] text-[#E2E8F0] min-h-0 overflow-y-auto lg:overflow-hidden relative">
      {/* Subtle Backdrop Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: isGarden
            ? 'radial-gradient(rgba(56, 189, 248, 0.25) 1px, transparent 1px)'
            : 'radial-gradient(rgba(16, 185, 129, 0.28) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* ======================================================== */}
      {/* TOP GAME BAR: GAME SWITCHER, PROGRESS & LEVEL STEPPER    */}
      {/* ======================================================== */}
      <section className="relative z-20 border-b border-white/10 bg-[#1E222E]/95 backdrop-blur-md shrink-0">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Left: Game Selector Switcher */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <div className="inline-flex items-center p-1 rounded-full border border-white/10 bg-[#13161F] gap-1 shrink-0">
              {GAME_TRACKS.map((track) => {
                const isSelected = track.id === activeTrack.id;
                const TrackIcon = track.id === 'grid' ? Sprout : Gamepad2;
                const trackSolved = track.levels.filter((l) => solvedMap[l.id]).length;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelectTrack(track.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? track.id === 'grid'
                          ? 'bg-sky-500 text-slate-950 shadow-sm'
                          : 'bg-emerald-500 text-[#0F172A] shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <TrackIcon className="w-3.5 h-3.5" />
                    <span>{track.title}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                        isSelected ? 'bg-black/15 text-slate-950' : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      {trackSolved}/{track.levels.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-slate-400 truncate hidden xl:inline">
              {activeTrack.subtitle}
            </span>
          </div>

          {/* Right: Solved Counter + Level Stepper */}
          <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
            <div className="h-9 px-3.5 rounded-full border border-white/10 bg-[#13161F] flex items-center gap-2 text-xs font-mono">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold tabular-nums text-white">{solvedCount}</span>
              <span className="text-slate-400">/ {levels.length} Solved</span>
            </div>

            <div ref={levelMenuRef} className="relative flex items-center">
              <button
                type="button"
                onClick={() => handleSelectLevel(currentLevelIdx - 1)}
                disabled={currentLevelIdx === 0}
                aria-label="Previous level"
                className="h-9 w-9 rounded-l-full border border-white/10 bg-[#13161F] hover:bg-white/10 disabled:opacity-35 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsLevelMenuOpen((prev) => !prev)}
                className="h-9 px-4 border-y border-white/10 bg-[#13161F] hover:bg-white/5 text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                <span>
                  Level {currentLevelIdx + 1} of {levels.length}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                    isLevelMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => handleSelectLevel(currentLevelIdx + 1)}
                disabled={currentLevelIdx === levels.length - 1}
                aria-label="Next level"
                className="h-9 w-9 rounded-r-full border border-white/10 bg-[#13161F] hover:bg-white/10 disabled:opacity-35 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {isLevelMenuOpen && (
                <div className="animate-soft-fade-up absolute right-0 top-[calc(100%+8px)] z-50 w-80 rounded-2xl border border-white/15 bg-[#1E222E] p-3.5 shadow-2xl space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{activeTrack.title} Levels</span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {solvedCount}/{levels.length} Done
                    </span>
                  </div>

                  <div className={`grid gap-2 ${levels.length > 12 ? 'grid-cols-5' : 'grid-cols-4'}`}>
                    {levels.map((lvl, idx) => {
                      const isDone = Boolean(solvedMap[lvl.id]);
                      const isCurr = idx === currentLevelIdx;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => handleSelectLevel(idx)}
                          title={lvl.title}
                          className={`h-9 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                            isCurr
                              ? isGarden
                                ? 'border-sky-400 bg-sky-500 text-slate-950'
                                : 'border-emerald-400 bg-emerald-500 text-[#0F172A]'
                              : isDone
                                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                                : 'border-white/10 bg-[#13161F] text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <span>{idx + 1}</span>
                          {isDone && !isCurr && <CheckCircle2 className="w-3 h-3" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* MAIN SPLIT WORKSPACE: LEFT (GUIDE + CSS) | RIGHT (STAGE) */}
      {/* ======================================================== */}
      <div className="flex-1 min-h-0 relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row gap-4">

        {/* ------------------------------------------------------ */}
        {/* LEFT PANE: INSTRUCTIONS, PROPERTY CHIPS & CSS EDITOR   */}
        {/* ------------------------------------------------------ */}
        <section className="w-full lg:w-[46%] min-w-0 flex flex-col gap-3.5 lg:min-h-0">
          {/* Instructions Card */}
          <div className="rounded-[22px] border border-white/10 bg-[#1E222E] p-5 space-y-3.5 shadow-lg shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider mb-1.5 border ${
                    isGarden
                      ? 'bg-sky-500/15 text-sky-300 border-sky-500/35'
                      : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                  }`}
                >
                  {activeTrack.badge} · Level {currentLevelIdx + 1}
                </span>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {currentLevel.title}
                </h1>
              </div>

              {isLevelSolved && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold shrink-0 animate-soft-fade-up">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Matched!</span>
                </span>
              )}
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-300">
              {renderFormattedInstructions(currentLevel.instructions)}
            </p>

            {/* Quick CSS Property Value Chips */}
            {Array.isArray(currentLevel.propertyChips) && currentLevel.propertyChips.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Quick CSS Properties (click a value to insert or type below)
                </div>
                <div className="space-y-1.5">
                  {currentLevel.propertyChips.map((chip) => (
                    <div key={chip.prop} className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActivePropTip((prev) => (prev === chip.prop ? null : chip.prop))
                        }
                        className="px-2 py-0.5 rounded-md bg-white/10 text-emerald-300 font-mono text-[11px] font-bold hover:bg-white/15 cursor-pointer"
                      >
                        {chip.prop}:
                      </button>
                      {chip.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handleApplyCssLine(chip.prop, val)}
                          className="px-2 py-0.5 rounded-full border border-white/10 bg-[#13161F] hover:border-emerald-400 hover:text-white text-slate-300 font-mono text-[11px] transition-colors cursor-pointer"
                          title={`Insert ${chip.prop}: ${val};`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
                {activePropTip && (
                  <div className="text-[11px] text-slate-300 bg-[#13161F] border border-white/10 rounded-xl px-3 py-2">
                    Tip: Click any value chip next to <code className="text-emerald-300">{activePropTip}</code> or type{' '}
                    <code className="text-emerald-300">{activePropTip}: ...;</code> inside the CSS box below.
                  </div>
                )}
              </div>
            )}

            {showHint && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-mono space-y-1">
                <div className="font-bold text-[10px] uppercase tracking-wider text-amber-400">
                  Solution Pattern
                </div>
                <pre className="m-0 whitespace-pre-wrap text-[12px]">
                  {currentLevel.hints?.[0] || currentLevel.solutionCode}
                </pre>
              </div>
            )}
          </div>

          {/* Live CSS Rule Editor */}
          <div className="flex-1 min-h-[220px] rounded-[22px] border border-white/10 bg-[#1E222E] flex flex-col overflow-hidden shadow-lg">
            <div className="h-10 px-4 border-b border-white/10 bg-[#151821] flex items-center justify-between text-xs shrink-0">
              <div className="flex items-center gap-2 font-mono text-slate-300">
                <span className={`w-2 h-2 rounded-full ${isGarden ? 'bg-sky-400' : 'bg-emerald-400'}`} />
                <span>{isGarden ? 'garden.css' : 'pond.css'}</span>
                <span className="text-slate-500">· {currentLevel.selector}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                    showHint
                      ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  <HelpCircle className="w-3 h-3" />
                  <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetLevel}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-white/10 bg-white/5 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Clear editor"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 flex font-mono text-[13.5px] leading-[24px] bg-[#13161F] overflow-auto">
              <div className="w-11 py-3 pr-2.5 text-right text-slate-600 bg-[#10131B] border-r border-white/5 select-none shrink-0">
                {Array.from({ length: editorLines }).map((_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>

              <div className="flex-1 py-3 px-4 flex flex-col min-w-0">
                <div className="text-[#93C5FD] select-none">
                  {currentLevel.selector} <span className="text-slate-400">{'{'}</span>
                </div>

                {preLines.map((line, i) => (
                  <div key={i} className="pl-4 text-slate-400 select-none whitespace-pre">
                    {line}
                  </div>
                ))}

                <textarea
                  value={userCss}
                  onChange={(e) =>
                    setUserCssByLevel((prev) => ({
                      ...prev,
                      [currentLevel.id]: e.target.value
                    }))
                  }
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && isLevelSolved) {
                      e.preventDefault();
                      handleNextLevel();
                    }
                  }}
                  placeholder="/* Type CSS properties here... */"
                  spellCheck="false"
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  rows={Math.max(3, userCss.split('\n').length + 1)}
                  aria-label={isGarden ? 'Live Grid CSS input' : 'Live Flexbox CSS input'}
                  className="w-full pl-4 py-0.5 bg-white/[0.04] focus:bg-white/[0.07] border border-white/10 focus:border-emerald-400/60 rounded-lg text-[#E2E8F0] placeholder:text-slate-500 outline-none resize-none font-mono text-[13.5px] leading-[24px] my-1 caret-[#10B981]"
                />

                <div className="text-slate-400 select-none">{'}'}</div>
              </div>
            </div>

            <div className="px-4 py-3 border-t border-white/10 bg-[#151821] flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setUserCssByLevel((prev) => ({
                    ...prev,
                    [currentLevel.id]: currentLevel.solutionCode
                  }))
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Fill solution CSS"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Show Solution</span>
              </button>

              <button
                type="button"
                onClick={handleNextLevel}
                disabled={!isLevelSolved}
                className={`h-9 px-5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isLevelSolved
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-[#0F172A] shadow-lg shadow-emerald-500/25 cursor-pointer hover:-translate-y-0.5'
                    : 'bg-white/10 text-slate-500 cursor-not-allowed'
                }`}
              >
                <span>{isFinalLevel ? 'Play Again (Level 1)' : 'Next Level'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ */}
        {/* RIGHT PANE: LIVE VISUAL STAGE (POND OR GARDEN)         */}
        {/* ------------------------------------------------------ */}
        <section className="w-full lg:w-[54%] min-h-[420px] lg:min-h-0 min-w-0 flex flex-col rounded-[22px] border border-white/10 bg-[#1E222E] overflow-hidden shadow-xl">
          <div className="h-11 px-4 border-b border-white/10 bg-[#151821] flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-2 font-semibold text-slate-200">
              {isGarden ? (
                <Sprout className="w-3.5 h-3.5 text-sky-400" />
              ) : (
                <Gamepad2 className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span>{isGarden ? 'Grid Garden — Live Soil Plot' : 'Flexbox Pond — Live Stage'}</span>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
                isLevelSolved
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-white/5 text-slate-400 border-white/10'
              }`}
            >
              {isGarden
                ? isLevelSolved
                  ? 'All Carrots Watered'
                  : 'Water Carrots to Advance'
                : isLevelSolved
                  ? 'All Frogs On Lilypads'
                  : 'Guide Frogs to Lilypads'}
            </span>
          </div>

          {isGarden ? (
            <div
              className="flex-1 min-h-[360px] p-4 sm:p-6 flex items-center justify-center overflow-hidden relative"
              style={{
                background: 'radial-gradient(circle at 30% 25%, #1F3B2C 0%, #162920 65%, #0F1C16 100%)'
              }}
            >
              <div className="w-full max-w-[440px] flex flex-col items-center">
                {/* Column Line Rulers (1..6) for 5x5 grid plots */}
                {currentLevel.showGridLines !== false && (
                  <div className="w-full pl-5 pr-0.5 mb-1 flex justify-between text-[10px] font-mono text-emerald-200/70 select-none">
                    {[1, 2, 3, 4, 5, 6].map((lineNum) => (
                      <span key={lineNum}>{lineNum}</span>
                    ))}
                  </div>
                )}

                <div className="w-full flex items-stretch gap-1.5">
                  {/* Row Line Rulers (1..6) */}
                  {currentLevel.showGridLines !== false && (
                    <div className="w-3.5 flex flex-col justify-between py-0.5 text-[10px] font-mono text-emerald-200/70 select-none shrink-0 text-right">
                      {[1, 2, 3, 4, 5, 6].map((lineNum) => (
                        <span key={lineNum}>{lineNum}</span>
                      ))}
                    </div>
                  )}

                  {/* Square 5x5 Loamy Garden Soil Bed */}
                  <div className="relative flex-1 aspect-square rounded-2xl border-2 border-[#3C281B] bg-[#553826] overflow-hidden shadow-2xl">
                    {/* UNDERLAY: 5x5 Soil Furrow Cells */}
                    {currentLevel.showGridLines !== false && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 grid grid-cols-5 grid-rows-5 pointer-events-none z-0"
                      >
                        {Array.from({ length: 25 }).map((_, idx) => {
                          const r = Math.floor(idx / 5);
                          const c = idx % 5;
                          const isAlt = (r + c) % 2 === 1;
                          return (
                            <div
                              key={idx}
                              className={`border border-[#3D2719]/65 ${
                                isAlt ? 'bg-[#5D3D29]' : 'bg-[#513422]'
                              }`}
                            />
                          );
                        })}
                      </div>
                    )}

                    {/* Decorative Soil Weed Landmarks */}
                    {Array.isArray(currentLevel.hazards) && currentLevel.hazards.length > 0 && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 grid grid-cols-5 grid-rows-5 pointer-events-none z-[5]"
                      >
                        {currentLevel.hazards.map((h, idx) => (
                          <div
                            key={`${h.col}-${h.row}-${idx}`}
                            style={{ gridColumnStart: h.col, gridRowStart: h.row }}
                            className="flex items-center justify-center p-1"
                          >
                            <WeedIconSvg sizeClass="w-8 h-8 opacity-75" />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* LAYER 1: TARGET CARROT PLOTS */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none z-10 p-0.5"
                      style={targetContainerStyle}
                    >
                      {currentLevel.actors.map((actor) => {
                        const itemTargetStyle = {
                          ...(actor.itemCss || {}),
                          ...(currentLevel.targetItemStyles?.[actor.id] || {})
                        };
                        return (
                          <div
                            key={`target-${currentLevel.id}-${actor.id}`}
                            ref={(el) => {
                              if (el) targetRefs.current[actor.id] = el;
                              else delete targetRefs.current[actor.id];
                            }}
                            style={itemTargetStyle}
                            className="w-full h-full p-1"
                          >
                            <CarrotPlotTarget color={actor.color} matched={isLevelSolved} />
                          </div>
                        );
                      })}
                    </div>

                    {/* LAYER 2: LIVE WATER & WEED ACTORS */}
                    <div className="absolute inset-0 z-20 p-0.5" style={actorContainerStyle}>
                      {currentLevel.actors.map((actor) => {
                        const isTargetItem = currentLevel.targetItemKey === actor.id;
                        const actorItemStyle = {
                          ...(actor.itemCss || {}),
                          ...(currentLevel.baseActorItemStyles?.[actor.id] || {}),
                          ...(isTargetItem ? parsedUserStyle : {})
                        };
                        return (
                          <div
                            key={`actor-${currentLevel.id}-${actor.id}`}
                            ref={(el) => {
                              if (el) actorRefs.current[actor.id] = el;
                              else delete actorRefs.current[actor.id];
                            }}
                            style={actorItemStyle}
                            className="w-full h-full p-1"
                          >
                            <WaterOrWeedActor
                              color={actor.color}
                              matched={isLevelSolved}
                              label={actor.label}
                              targetable={actor.targetable}
                              selector={currentLevel.selector}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              className="flex-1 min-h-[360px] p-4 sm:p-6 flex items-center justify-center overflow-hidden relative"
              style={{
                background: 'radial-gradient(circle at 30% 25%, #1E5F74 0%, #133B5C 65%, #0F2942 100%)'
              }}
            >
              <div
                className={`relative w-full h-full min-h-[320px] ${
                  currentLevel.compactActors ? 'max-w-[460px]' : 'max-w-[580px]'
                } rounded-2xl border border-white/15 bg-black/15 overflow-hidden`}
              >
                {/* LAYER 1: LILYPADS (TARGETS) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 p-4 sm:p-5 pointer-events-none z-10"
                  style={targetContainerStyle}
                >
                  {currentLevel.actors.map((actor) => {
                    const itemTargetStyle = {
                      ...(actor.itemCss || {}),
                      ...(currentLevel.targetItemStyles?.[actor.id] || {})
                    };
                    return (
                      <div
                        key={`target-${currentLevel.id}-${actor.id}`}
                        ref={(el) => {
                          if (el) targetRefs.current[actor.id] = el;
                          else delete targetRefs.current[actor.id];
                        }}
                        style={itemTargetStyle}
                        className={`flex items-center justify-center shrink-0 ${
                          currentLevel.compactActors ? 'w-24 h-24' : 'w-20 h-20 sm:w-24 sm:h-24'
                        }`}
                      >
                        <LilypadTargetSvg color={actor.color} matched={isLevelSolved} />
                      </div>
                    );
                  })}
                </div>

                {/* LAYER 2: FROGS (LIVE ACTORS) */}
                <div className="absolute inset-0 p-4 sm:p-5 z-20" style={actorContainerStyle}>
                  {currentLevel.actors.map((actor) => {
                    const isTargetItem = currentLevel.targetItemKey === actor.id;
                    const actorItemStyle = {
                      ...(actor.itemCss || {}),
                      ...(currentLevel.baseActorItemStyles?.[actor.id] || {}),
                      ...(isTargetItem ? parsedUserStyle : {})
                    };
                    return (
                      <div
                        key={`actor-${currentLevel.id}-${actor.id}`}
                        ref={(el) => {
                          if (el) actorRefs.current[actor.id] = el;
                          else delete actorRefs.current[actor.id];
                        }}
                        style={actorItemStyle}
                        className={`flex items-center justify-center shrink-0 ${
                          currentLevel.compactActors ? 'w-24 h-24' : 'w-20 h-20 sm:w-24 sm:h-24'
                        }`}
                      >
                        <div className="relative flex items-center justify-center">
                          <FrogActorSvg color={actor.color} isSolved={isLevelSolved} />
                          {actor.targetable && (
                            <span className="absolute -bottom-1 px-1.5 py-0.2 rounded bg-black/70 text-[9px] font-mono text-white">
                              {currentLevel.selector}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
