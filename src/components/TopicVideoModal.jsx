import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  X,
  ArrowRight,
  Sparkles,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Code2
} from 'lucide-react';
import { SYLLABUS_TOPICS } from '../data/syllabusData';

export default function TopicVideoModal({
  isOpen,
  onClose,
  topic: propTopic,
  isDark = false,
  onStartPractice,
  onSelectTopic
}) {
  const [currentTopic, setCurrentTopic] = useState(() => propTopic || SYLLABUS_TOPICS[0]);

  useEffect(() => {
    if (propTopic) {
      setCurrentTopic(propTopic);
    }
  }, [propTopic]);

  if (!isOpen || !currentTopic) return null;

  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const playerRef = useRef(null);

  const chapters = [
    { id: 0, title: "1. Core Mental Model", start: 0, end: 25 },
    { id: 1, title: "2. Syntax & Properties", start: 25, end: 50 },
    { id: 2, title: "3. Pitfalls & Common Bugs", start: 50, end: 75 },
    { id: 3, title: "4. Practice Blueprint", start: 75, end: 100 }
  ];

  // Auto-progress timeline when playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + (0.5 * playbackSpeed);
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  // Sync active chapter based on progress
  useEffect(() => {
    const chap = chapters.find(c => progress >= c.start && progress < c.end) || chapters[chapters.length - 1];
    setActiveChapter(chap.id);
  }, [progress]);

  // Handle timeline scrubber click
  const handleScrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPct = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
    setProgress(newPct);
  };

  const handleRestart = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  // Format MM:SS based on progress (0% = 0:00, 100% = 1:20)
  const totalSeconds = 80;
  const currentSeconds = Math.floor((progress / 100) * totalSeconds);
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Visual animation stage renderer based on topic ID and progress
  const renderVisualStage = () => {
    const id = currentTopic.id;

    // 1. Lists
    if (id === 1) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
            <div className={`p-4 rounded-xl border transition-all ${
              progress < 50 ? 'border-sky-400 bg-sky-500/10 scale-105' : 'border-slate-700 bg-slate-800/40 opacity-70'
            }`}>
              <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-2">Unordered & Ordered</div>
              <ul className="text-left text-xs space-y-1 pl-4 list-disc text-slate-300">
                <li>&lt;ul&gt; Bulleted items</li>
                <li>&lt;ol&gt; Numbered steps</li>
                <li>&lt;li&gt; Direct child items only</li>
              </ul>
            </div>
            <div className={`p-4 rounded-xl border transition-all ${
              progress >= 50 ? 'border-pink-400 bg-pink-500/10 scale-105' : 'border-slate-700 bg-slate-800/40 opacity-70'
            }`}>
              <div className="text-xs font-bold text-pink-400 uppercase tracking-wider mb-2">Definition Lists (&lt;dl&gt;)</div>
              <div className="text-left text-xs space-y-1 text-slate-300">
                <span className="font-bold text-pink-300">&lt;dt&gt;</span> Term Title<br/>
                <span className="font-bold text-indigo-300 ml-2">&lt;dd&gt;</span> Description & Details
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 2. Tables
    if (id === 2) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="w-full max-w-md p-4 rounded-xl border border-sky-500/30 bg-slate-900/80 shadow-2xl">
            <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-3">Table Cell Merging: colspan & rowspan</div>
            <table className="w-full border-collapse border border-slate-700 text-xs text-center font-mono">
              <thead>
                <tr className="bg-slate-800 text-sky-300">
                  <th className="border border-slate-700 p-2" colSpan={2}>
                    colspan="2" (Merged 2 Columns)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={`border border-slate-700 p-3 font-bold transition-all ${progress > 40 ? 'bg-pink-600/30 text-pink-300 scale-105' : 'bg-slate-800/50'}`} rowSpan={2}>
                    rowspan="2"<br/>(2 Rows)
                  </td>
                  <td className="border border-slate-700 p-2 text-slate-400">Row 1 Cell</td>
                </tr>
                <tr>
                  <td className="border border-slate-700 p-2 text-slate-400">Row 2 Cell</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    // 3. Forms
    if (id === 3) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="w-full max-w-sm p-4 rounded-xl border border-indigo-500/30 bg-slate-900/80 shadow-2xl flex flex-col gap-3 text-left">
            <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider text-center">Interactive Form Controls</div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400 w-20">for & id:</span>
              <div className="flex-1 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded text-xs text-slate-200">
                &lt;label for="email"&gt; &rarr; &lt;input id="email"&gt;
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400 w-20">Types:</span>
              <div className="flex-1 flex gap-1.5">
                <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-mono">color</span>
                <span className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[10px] font-mono">date</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">file</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono">select</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 4. Box Model
    if (id === 4) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="relative w-72 h-56 flex items-center justify-center font-mono text-xs select-none">
            {/* Margin (Orange) */}
            <div className="absolute inset-0 bg-amber-600/20 border-2 border-dashed border-amber-500/70 rounded-xl flex items-start justify-center pt-1.5 text-amber-400 font-bold">
              MARGIN (Exterior Spacing)
            </div>
            {/* Border (Yellow) */}
            <div className="absolute inset-5 bg-yellow-500/25 border-2 border-yellow-400 rounded-lg flex items-start justify-center pt-1.5 text-yellow-300 font-bold">
              BORDER (Visible Boundary)
            </div>
            {/* Padding (Green) */}
            <div className="absolute inset-10 bg-emerald-600/25 border border-emerald-400/80 rounded flex items-start justify-center pt-1.5 text-emerald-300 font-bold">
              PADDING (Inner Clearance)
            </div>
            {/* Content (Blue) */}
            <div className="absolute inset-16 bg-sky-500/40 border border-sky-400 rounded flex items-center justify-center text-sky-200 font-extrabold shadow-lg">
              CONTENT BOX
            </div>
          </div>
          <div className="mt-3 text-[11px] font-mono text-slate-400">
            box-sizing: border-box includes padding & border in width!
          </div>
        </div>
      );
    }

    // 5. Flexbox
    if (id === 5) {
      const aligns = ['flex-start', 'center', 'space-between', 'space-evenly'];
      const currentAlign = aligns[Math.floor((progress / 25)) % aligns.length];
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="w-full max-w-md p-4 rounded-xl border border-indigo-500/40 bg-slate-900/90 shadow-2xl">
            <div className="flex items-center justify-between text-xs mb-3 font-mono">
              <span className="text-slate-400">display: flex;</span>
              <span className="text-indigo-400 font-bold">justify-content: {currentAlign};</span>
            </div>
            <div
              className="w-full h-20 rounded-lg bg-slate-800/80 border border-slate-700 flex items-center p-2.5 gap-2 transition-all duration-500"
              style={{ justifyContent: currentAlign }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-white font-bold text-xs shadow-md">
                1
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                2
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold text-xs shadow-md">
                3
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 6. Grid
    if (id === 6) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="w-full max-w-md p-4 rounded-xl border border-sky-500/40 bg-slate-900/90 shadow-2xl">
            <div className="text-xs font-mono text-sky-400 mb-2 font-bold">
              grid-template-columns: repeat(3, 1fr); gap: 12px;
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className={`p-3 rounded-lg border font-mono text-xs font-bold transition-all ${
                progress > 50 ? 'col-span-2 bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg' : 'bg-slate-800 text-sky-300 border-slate-700'
              }`}>
                {progress > 50 ? 'grid-column: span 2' : '1fr Track'}
              </div>
              <div className="p-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono text-xs">
                1fr Track
              </div>
              <div className="p-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono text-xs">
                1fr Track
              </div>
              <div className="p-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono text-xs col-span-2">
                1fr Track
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 7. Media Queries
    if (id === 7) {
      const isMobileSim = (progress % 50) > 25;
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="text-xs font-mono text-slate-300 mb-2 font-bold">
            @media (max-width: 768px) &rarr; {isMobileSim ? '📱 Mobile Single Column' : '💻 Desktop Multi-Column'}
          </div>
          <div
            className={`rounded-xl border border-indigo-500/40 bg-slate-900/90 p-4 transition-all duration-700 flex gap-3 shadow-2xl ${
              isMobileSim ? 'w-52 flex-col' : 'w-80 flex-row'
            }`}
          >
            <div className="flex-1 p-3 rounded bg-indigo-500/20 text-indigo-300 font-mono text-xs border border-indigo-500/30">
              Nav Sidebar
            </div>
            <div className="flex-1 p-3 rounded bg-pink-500/20 text-pink-300 font-mono text-xs border border-pink-500/30">
              Main Feed
            </div>
          </div>
        </div>
      );
    }

    // 8. Position
    if (id === 8) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="relative w-64 h-36 rounded-xl border-2 border-dashed border-sky-400 bg-slate-900/80 p-3 text-left">
            <span className="text-[10px] font-mono text-sky-400 font-bold">container {`{ position: relative; }`}</span>
            {/* Absolute badge */}
            <div
              className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold font-mono text-[11px] shadow-lg animate-bounce"
            >
              position: absolute;
            </div>
            <div className="mt-6 p-2 rounded bg-slate-800 text-xs text-slate-300 font-mono">
              top: -12px; right: -12px;
            </div>
          </div>
        </div>
      );
    }

    // 9. Transform
    if (id === 9) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div
            className="w-40 h-28 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center text-white font-mono text-xs font-bold shadow-2xl transition-all duration-300"
            style={{
              transform: `rotate(${Math.sin(progress * 0.1) * 20}deg) scale(${1 + Math.sin(progress * 0.05) * 0.15})`
            }}
          >
            <span>transform:</span>
            <span className="text-[11px] opacity-90 mt-1">rotate() & scale()</span>
          </div>
        </div>
      );
    }

    // 10. Transition
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="flex flex-col items-center gap-4">
          <button
            className="px-6 py-3 rounded-xl font-bold font-mono text-xs text-white bg-indigo-600 shadow-lg hover:bg-pink-500 hover:scale-110 active:scale-95 transition-all duration-500 cursor-pointer"
          >
            Hover Me for Smooth Transition
          </button>
          <div className="text-xs font-mono text-slate-400">
            transition: background 0.3s ease, transform 0.3s cubic-bezier(...)
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        ref={playerRef}
        className={`w-full max-w-4xl rounded-2xl border shadow-2xl flex flex-col overflow-hidden transition-all duration-200 ${
          isDark
            ? 'bg-[#0f172a] border-[#1e293b] text-white shadow-black/80'
            : 'bg-slate-900 border-slate-800 text-white shadow-slate-900/60'
        } ${isFullscreen ? 'fixed inset-0 max-w-none rounded-none z-50' : ''}`}
      >
        {/* VIDEO HEADER */}
        <div className="h-16 px-6 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {currentTopic.category} • HD Video Lesson
                </span>
                <span className="text-[11px] text-slate-400 font-mono">1080p 60fps</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={currentTopic.id}
                  onChange={(e) => {
                    const nextTopic = SYLLABUS_TOPICS.find(t => t.id === Number(e.target.value));
                    if (nextTopic) {
                      setCurrentTopic(nextTopic);
                      setProgress(0);
                      setIsPlaying(true);
                      if (onSelectTopic) onSelectTopic(nextTopic.id);
                    }
                  }}
                  className="bg-slate-900 border border-slate-750 hover:border-indigo-500/70 text-slate-100 text-xs font-bold rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-400 cursor-pointer shadow-sm"
                >
                  {SYLLABUS_TOPICS.map(t => (
                    <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                      Topic: {t.title.replace(/^\d+\.\s*/, '')}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onClose();
                if (onStartPractice) onStartPractice(currentTopic.id);
              }}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-indigo-500/20 cursor-pointer"
            >
              <span>Start Challenge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CINEMATIC VIDEO CANVAS STAGE */}
        <div className="relative w-full aspect-video bg-gradient-to-b from-slate-950 via-slate-900 to-[#070b14] overflow-hidden flex items-center justify-center">
          {/* Animated Background Ambience */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0%,transparent_70%)] pointer-events-none" />

          {/* Active Chapter Watermark Overlay */}
          <div className="absolute top-4 left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span>Chapter: {chapters[activeChapter].title}</span>
          </div>

          {/* Core Visual Motion Graphics Stage */}
          {renderVisualStage()}

          {/* Big Center Play Overlay when Paused */}
          {!isPlaying && (
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute w-16 h-16 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform backdrop-blur-md cursor-pointer z-20"
            >
              <Play className="w-7 h-7 fill-white translate-x-0.5" />
            </button>
          )}
        </div>

        {/* TIMELINE PROGRESS SCRUBBER BAR */}
        <div
          onClick={handleScrub}
          className="group relative w-full h-2.5 bg-slate-800 hover:h-4 transition-all cursor-pointer select-none"
        >
          {/* Buffer track */}
          <div className="absolute inset-0 bg-slate-700/40" />

          {/* Chapter Markers */}
          {chapters.map(c => (
            <div
              key={c.id}
              className="absolute top-0 bottom-0 w-0.5 bg-slate-950 z-10"
              style={{ left: `${c.start}%` }}
              title={c.title}
            />
          ))}

          {/* Elapsed Progress Fill */}
          <div
            className="absolute top-0 bottom-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-r"
            style={{ width: `${progress}%` }}
          />

          {/* Scrubber Thumb Knob */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md border-2 border-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: `calc(${progress}% - 7px)` }}
          />
        </div>

        {/* BOTTOM CONTROLS BAR */}
        <div className="h-14 px-6 border-t border-slate-800 flex items-center justify-between shrink-0 bg-slate-950/80">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            <button
              onClick={handleRestart}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Restart Video"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <div className="text-xs font-mono text-slate-400">
              <span className="text-white font-semibold">{formatTime(currentSeconds)}</span> / {formatTime(totalSeconds)}
            </div>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Speed Toggle */}
            <div className="flex items-center rounded-lg border border-slate-800 p-0.5 text-xs font-mono">
              {[1, 1.25, 1.5].map(spd => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-1 rounded transition-colors ${
                    playbackSpeed === spd ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            {/* Fullscreen */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
