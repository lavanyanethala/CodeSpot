import React, { useState, useEffect } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  FileCode,
  Home,
  Layers,
  Moon,
  Search,
  Settings,
  Sliders,
  Sparkles,
  Sun,
  User,
  Zap,
  Play,
  Upload
} from 'lucide-react';
import LarkWorkstation3D from './LarkWorkstation3D';
import LarkAnimatedBackground from './LarkAnimatedBackground';
import TopicVideoModal from './TopicVideoModal';
import TemplateStudioModal from './TemplateStudioModal';
import { SYLLABUS_TOPICS } from '../data/syllabusData';

export default function DashboardHome({ onOpenSandbox, theme = 'dark', onToggleTheme }) {
  const isDark = theme === 'dark';

  // Interactive states for dashboard widgets
  const [activeTab, setActiveTab] = useState('dashboard');
  const [layoutEngine, setLayoutEngine] = useState('flex'); // 'flex' | 'grid' | 'box'
  const [fpsRate, setFpsRate] = useState(60);
  const [searchQuery, setSearchQuery] = useState('');

  // Video explainer & template studio modal states
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [selectedVideoTopic, setSelectedVideoTopic] = useState(() => SYLLABUS_TOPICS[0]);

  // Subtle live frame rate jitter (59-60 FPS) for realistic DOM render monitor
  useEffect(() => {
    const interval = setInterval(() => {
      setFpsRate(prev => (Math.random() > 0.85 ? 59 : 60));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen w-full flex overflow-x-hidden selection:bg-indigo-500/30 transition-colors duration-300 relative ${
      isDark ? 'bg-[#090d16] text-white' : 'bg-[#f1edf7] text-slate-900'
    }`}>
      {/* LARK 3D ANIMATED BACKGROUND (FLOATING DONUTS, BUBBLES & CHROMATIC MESH) */}
      <LarkAnimatedBackground isDark={isDark} />
      {/* 1. LEFT VERTICAL NAVIGATION DOCK */}
      <aside className={`w-16 sm:w-20 shrink-0 flex flex-col items-center justify-between py-6 border-r transition-colors duration-200 z-30 ${
        isDark 
          ? 'bg-[#0c121e] border-[#1a2333]' 
          : 'bg-white/80 backdrop-blur-md border-[#e2dcee] shadow-xs'
      }`}>
        {/* Top App Logo */}
        <div className="flex flex-col items-center gap-6">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md shadow-indigo-500/30">
            <Code2 className="w-5 h-5" />
          </div>

          {/* Navigation Icon Stack */}
          <nav className="flex flex-col items-center gap-3">
            {[
              { id: 'dashboard', icon: Home, label: 'Dashboard' },
              { id: 'sandbox', icon: FileCode, label: 'Code Sandbox', action: onOpenSandbox },
              { id: 'video', icon: Play, label: 'Video Lessons (HD)', action: () => setIsVideoModalOpen(true) },
              { id: 'templates', icon: Upload, label: 'Template Studio', action: () => setIsTemplateModalOpen(true) },
              { id: 'settings', icon: Settings, label: 'Settings' }
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.action) {
                      item.action();
                    } else {
                      setActiveTab(item.id);
                    }
                  }}
                  title={item.label}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                        : 'bg-[#7c5cdb] text-white shadow-md shadow-indigo-400/30'
                      : isDark
                        ? 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Dock Controls */}
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={onToggleTheme}
            className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
              isDark
                ? 'bg-[#151c2a] border-[#223042] text-amber-300 hover:border-amber-400/50'
                : 'bg-white border-[#dcd4ea] text-slate-700 hover:border-indigo-400/50 shadow-xs'
            }`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* 2. MAIN DASHBOARD CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-y-auto">

        {/* TOP HEADER BAR (Matching Video: Greeting, Search, Nav Tabs, Notifications, Profile) */}
        <header className={`h-16 px-6 sm:px-8 flex items-center justify-between border-b shrink-0 transition-colors duration-200 ${
          isDark 
            ? 'bg-[#090d16]/80 backdrop-blur-md border-[#1a2333]' 
            : 'bg-white/70 backdrop-blur-md border-[#e2dcee]'
        }`}>
          {/* Left Greeting & Headline */}
          <div className="flex items-center gap-3">
            <span className="text-xl">👋</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-semibold opacity-75">Welcome back, Developer!</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                  isDark ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                }`}>
                  Frontend Studio v2.4
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight">Frontend Mastery & Layout Engineering</h1>
            </div>
          </div>

          {/* Search Box */}
          <div className="hidden md:flex items-center relative w-64">
            <Search className="w-4 h-4 absolute left-3 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search HTML tags, CSS properties, layouts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full text-xs font-medium pl-9 pr-4 py-2 rounded-full border transition-all focus:outline-none ${
                isDark
                  ? 'bg-[#121927] border-[#223042] text-slate-200 focus:border-indigo-400'
                  : 'bg-white/90 border-[#d8d0e7] text-slate-800 focus:border-indigo-500 shadow-xs'
              }`}
            />
          </div>

          {/* Center Navigation Tabs */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-full border text-xs font-semibold backdrop-blur-sm">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'sandbox', label: 'Code Sandbox', action: onOpenSandbox }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.action) tab.action();
                  else setActiveTab(tab.id);
                }}
                className={`px-4 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? isDark
                      ? 'bg-indigo-600 text-white shadow-xs font-bold'
                      : 'bg-[#7c5cdb] text-white shadow-xs font-bold'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Actions: HD Video Lessons & Upload Template */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsVideoModalOpen(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                isDark
                  ? 'bg-indigo-600/20 hover:bg-indigo-600/30 border-indigo-500/40 text-indigo-300 shadow-sm'
                  : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-700 shadow-xs'
              }`}
              title="Watch HD Video Explainer Lessons"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Video Lessons (HD)</span>
            </button>

            <button
              onClick={() => setIsTemplateModalOpen(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                isDark
                  ? 'bg-pink-600/20 hover:bg-pink-600/30 border-pink-500/40 text-pink-300 shadow-sm'
                  : 'bg-pink-50 hover:bg-pink-100 border-pink-200 text-pink-700 shadow-xs'
              }`}
              title="Upload UI Template & Get AI Step-by-Step Breakdown"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Upload Template</span>
            </button>
          </div>

          {/* Right Notifications & Profile */}
          <div className="flex items-center gap-3">
            <button
              className={`relative p-2 rounded-full border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#151c2a] border-[#223042] text-slate-300 hover:text-white'
                  : 'bg-white border-[#dcd4ea] text-slate-700 hover:text-black shadow-xs'
              }`}
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1 right-1 animate-pulse" />
            </button>

            {/* Profile Avatar */}
            <div className="flex items-center gap-2.5 pl-2 cursor-pointer" title="Developer Profile">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-400 to-indigo-500 p-0.5 shadow-sm">
                <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden flex items-center justify-center text-[10px] font-bold text-white tracking-wider">
                  DEV
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 3. THREE-COLUMN DASHBOARD GRID */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

          {/* LEFT COLUMN: METRICS & CONTROLS (3 COLS) */}
          <div className="lg:col-span-3 flex flex-col gap-5 order-2 lg:order-1">

            {/* Card 1: Syntax Precision & DOM Validation Curve */}
            <div className={`p-4 rounded-2xl border transition-all duration-200 ${
              isDark
                ? 'bg-[#0f1624]/75 backdrop-blur-xl border-[#1e2a3c]/80 shadow-xl shadow-black/30'
                : 'bg-white/80 backdrop-blur-xl border-[#e3dbee]/80 shadow-md shadow-indigo-100/50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-tight uppercase opacity-75">Syntax Precision</span>
                <span className="text-[11px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  +12.6% Perfect
                </span>
              </div>
              <div className="text-2xl font-extrabold tracking-tight mb-1">98.4<span className="text-sm font-semibold opacity-60">/100</span></div>
              <div className="text-[11px] text-slate-400 mb-2 font-mono">Semantic DOM & CSS Validation</div>

              {/* Smooth Curved Line Graph SVG */}
              <svg className="w-full h-16 overflow-visible" viewBox="0 0 200 60">
                <defs>
                  <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 45 Q 30 50, 60 25 T 120 30 T 170 12 T 200 8 L 200 60 L 0 60 Z"
                  fill="url(#trendGrad)"
                />
                <path
                  d="M0 45 Q 30 50, 60 25 T 120 30 T 170 12 T 200 8"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="200" cy="8" r="4" fill="#818cf8" />
              </svg>
            </div>

            {/* Card 2: Layout Engine Mode Selector */}
            <div className={`p-4 rounded-2xl border transition-all duration-200 ${
              isDark
                ? 'bg-[#0f1624]/75 backdrop-blur-xl border-[#1e2a3c]/80 shadow-xl shadow-black/30'
                : 'bg-white/80 backdrop-blur-xl border-[#e3dbee]/80 shadow-md shadow-indigo-100/50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-tight uppercase opacity-75">Layout Engine</span>
                <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">CSS3 Engine</span>
              </div>
              <div className={`p-1 rounded-xl border flex items-center justify-between text-xs font-semibold mb-2 ${
                isDark ? 'bg-[#151e2e]/80 border-[#202e42]' : 'bg-[#f3edf9]/80 border-[#dcd3ea]'
              }`}>
                {[
                  { id: 'flex', label: 'Flexbox (1D)' },
                  { id: 'grid', label: 'Grid (2D)' },
                  { id: 'box', label: 'Box Model' }
                ].map((band) => (
                  <button
                    key={band.id}
                    onClick={() => setLayoutEngine(band.id)}
                    className={`flex-1 py-1.5 rounded-lg text-center font-medium transition-all ${
                      layoutEngine === band.id
                        ? isDark
                          ? 'bg-indigo-600 text-white font-bold shadow-xs'
                          : 'bg-[#7c5cdb] text-white font-bold shadow-xs'
                        : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-black'
                    }`}
                  >
                    {band.label}
                  </button>
                ))}
              </div>
              <div className="text-[11px] font-mono text-slate-400 truncate">
                {layoutEngine === 'flex' && 'display: flex; justify-content: space-between;'}
                {layoutEngine === 'grid' && 'display: grid; grid-template-columns: repeat(3, 1fr);'}
                {layoutEngine === 'box' && 'box-sizing: border-box; padding: 24px;'}
              </div>
            </div>

            {/* Card 3: 10 Syllabus Topics Mastery Donut */}
            <div className={`p-4 rounded-2xl border flex items-center justify-between transition-all duration-200 ${
              isDark
                ? 'bg-[#0f1624]/75 backdrop-blur-xl border-[#1e2a3c]/80 shadow-xl shadow-black/30'
                : 'bg-white/80 backdrop-blur-xl border-[#e3dbee]/80 shadow-md shadow-indigo-100/50'
            }`}>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-pink-500">Syllabus Mastery</span>
                <div className="text-xl font-extrabold tracking-tight mt-0.5">10/10 <span className="text-xs font-semibold text-emerald-500">Active</span></div>
                <div className="text-xs opacity-60">HTML 3 • CSS 7 Topics</div>
              </div>

              {/* Donut Progress Gauge */}
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className={isDark ? "text-slate-800" : "text-slate-200"}
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-pink-500"
                    strokeDasharray="100, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-[11px] font-bold">100%</span>
              </div>
            </div>

          </div>

          {/* CENTER STAGE: LARK 3D WORKSTATION ON PEDESTAL (6 COLS) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2">
            <LarkWorkstation3D isDark={isDark} onOpenSandbox={onOpenSandbox} />
          </div>

          {/* RIGHT COLUMN: PRACTICE VELOCITY & DOM MONITORS (3 COLS) */}
          <div className="lg:col-span-3 flex flex-col gap-5 order-3">

            {/* Card 4: 7-Day Coding Practice Velocity */}
            <div className={`p-4 rounded-2xl border transition-all duration-200 ${
              isDark
                ? 'bg-[#0f1624]/75 backdrop-blur-xl border-[#1e2a3c]/80 shadow-xl shadow-black/30'
                : 'bg-white/80 backdrop-blur-xl border-[#e3dbee]/80 shadow-md shadow-indigo-100/50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-tight uppercase opacity-75">Code Practice Velocity</span>
                <span className="text-[11px] font-semibold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">
                  Target Exceeded
                </span>
              </div>
              <div className="text-2xl font-extrabold tracking-tight mb-3">1,420 <span className="text-xs font-semibold opacity-60">Lines Tested</span></div>

              {/* 7-Day Animated Bar Chart */}
              <div className="flex items-end justify-between h-16 gap-2 pt-2">
                {[
                  { day: 'M', h: 50, lines: 180 },
                  { day: 'T', h: 65, lines: 240 },
                  { day: 'W', h: 40, lines: 140 },
                  { day: 'T', h: 80, lines: 310 },
                  { day: 'F', h: 95, lines: 420, active: true },
                  { day: 'S', h: 60, lines: 210 },
                  { day: 'S', h: 75, lines: 280 }
                ].map((b, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div
                      title={`${b.lines} lines tested on ${b.day}`}
                      className={`w-full rounded-t-md transition-all duration-500 ${
                        b.active
                          ? 'bg-gradient-to-t from-indigo-500 to-pink-500 shadow-sm shadow-indigo-500/30'
                          : isDark
                            ? 'bg-slate-800 hover:bg-slate-700'
                            : 'bg-slate-200 hover:bg-slate-300'
                      }`}
                      style={{ height: `${b.h}%` }}
                    />
                    <span className="text-[10px] font-medium opacity-60">{b.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 5: Real-time Live DOM Render Pipeline (Lark Telemetry) */}
            <div className={`p-4 rounded-2xl border transition-all duration-200 ${
              isDark
                ? 'bg-[#0f1624]/75 backdrop-blur-xl border-[#1e2a3c]/80 shadow-xl shadow-black/30'
                : 'bg-white/80 backdrop-blur-xl border-[#e3dbee]/80 shadow-md shadow-indigo-100/50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-tight uppercase opacity-75">DOM Pipeline Engine</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold text-emerald-400 font-mono">{fpsRate} FPS • 16.6ms</span>
                </div>
              </div>

              {/* Modern Lark 3-Stage Pipeline Telemetry */}
              <div className="space-y-2.5 mt-2">
                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-1 text-slate-400">
                    <span>Layout Pass</span>
                    <span className="text-emerald-400 font-bold">4.2ms</span>
                  </div>
                  <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: '70%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-1 text-slate-400">
                    <span>Paint & Composite</span>
                    <span className="text-sky-400 font-bold">3.8ms</span>
                  </div>
                  <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div className="h-full bg-sky-400 rounded-full" style={{ width: '55%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 6: PRACTICE WORKSPACE LAUNCHPAD (Direct Launch to Coding Inspection) */}
            <div className={`p-4 rounded-2xl border shadow-xl relative overflow-hidden transition-all duration-200 ${
              isDark
                ? 'bg-gradient-to-br from-indigo-950/70 via-[#121929]/80 to-[#1a152d]/80 backdrop-blur-xl border-indigo-500/40 shadow-indigo-950/40'
                : 'bg-gradient-to-br from-indigo-50/90 via-white/80 to-purple-50/90 backdrop-blur-xl border-indigo-200 shadow-indigo-200/50'
            }`}>
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">Practice Ready</span>
              </div>
              <h3 className="text-sm font-bold tracking-tight mb-1">HTML & CSS Code Practice</h3>
              <p className="text-xs opacity-75 mb-3 leading-relaxed">
                Jump directly into real-time code inspection, 10 syllabus topics, and AI diagnostics.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => onOpenSandbox()}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md hover:shadow-indigo-500/30 hover:scale-[1.01] active:scale-95 cursor-pointer"
                >
                  <span>Launch Practice Sandbox</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => setIsVideoModalOpen(true)}
                    className={`py-2 px-2.5 rounded-lg border text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      isDark
                        ? 'bg-indigo-950/40 hover:bg-indigo-900/50 border-indigo-500/30 text-indigo-300'
                        : 'bg-indigo-50/80 hover:bg-indigo-100 border-indigo-200 text-indigo-700'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Video Lessons</span>
                  </button>

                  <button
                    onClick={() => setIsTemplateModalOpen(true)}
                    className={`py-2 px-2.5 rounded-lg border text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      isDark
                        ? 'bg-pink-950/40 hover:bg-pink-900/50 border-pink-500/30 text-pink-300'
                        : 'bg-pink-50/80 hover:bg-pink-100 border-pink-200 text-pink-700'
                    }`}
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload UI</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

        </main>
      </div>

      {/* 4. TOPIC HD VIDEO EXPLAINER MODAL */}
      <TopicVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        topic={selectedVideoTopic}
        isDark={isDark}
        onSelectTopic={(topicId) => {
          const t = SYLLABUS_TOPICS.find(item => item.id === topicId);
          if (t) setSelectedVideoTopic(t);
        }}
        onStartPractice={(topicId) => {
          setIsVideoModalOpen(false);
          onOpenSandbox({ topicId: topicId || selectedVideoTopic.id });
        }}
      />

      {/* 5. TEMPLATE STUDIO MODAL (UPLOAD & AI STEP-BY-STEP BREAKDOWN) */}
      <TemplateStudioModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        isDark={isDark}
        onLoadCodeIntoWorkspace={(customCode) => {
          setIsTemplateModalOpen(false);
          onOpenSandbox({ code: customCode });
        }}
      />
    </div>
  );
}
