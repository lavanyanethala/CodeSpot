import React, { useState, useMemo, useEffect } from 'react';
import {
  Code2,
  Search,
  Sparkles,
  Layers,
  Zap,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Clock,
  BookOpen,
  Filter,
  Sun,
  Moon,
  Flame,
  Layout,
  Terminal,
  X,
  Compass,
  Boxes,
  Palette
} from 'lucide-react';
import { SYLLABUS_TOPICS } from '../data/syllabusData';
import AnimatedCursorBackground from './AnimatedCursorBackground';

// Curated technical tags per topic for visual richness matching Qclay studio cards
const TOPIC_SKILL_TAGS = {
  1: ['<ol> & <ul>', '<li> items', '<dl>, <dt>, <dd>', 'type & start'],
  2: ['<table>, <tr>', '<th> & <td>', 'colspan Merging', 'rowspan Merging'],
  3: ['<label for>', 'type="date|color"', '<select> dropdown', 'checkbox & button'],
  4: ['Margin Spacing', 'Padding Box', 'Border Styles', 'box-sizing: border-box'],
  5: ['display: flex', 'justify-content', 'align-items', 'flex-direction & gap'],
  6: ['display: grid', 'grid-template-columns', 'repeat() & fr', 'grid-column span'],
  7: ['@media screen', 'max-width / min-width', 'Responsive Breakpoint', 'prefers-color-scheme'],
  8: ['position: relative', 'position: absolute', 'position: sticky', 'z-index Stacking'],
  9: ['transform: translate()', 'rotate() & scale()', 'skew() function', 'transform-origin'],
  10: ['transition-property', 'duration & delay', 'cubic-bezier()', 'hover state interpolation']
};

export default function ConceptCatalog({ onSelectConcept, theme = 'dark', onToggleTheme }) {
  const isDark = theme === 'dark';

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState('ALL'); // 'ALL' | 'HTML' | 'CSS' | 'Bootstrap'

  // Module counts
  const counts = useMemo(() => {
    const c = { ALL: SYLLABUS_TOPICS.length, HTML: 0, CSS: 0, Bootstrap: 0 };
    SYLLABUS_TOPICS.forEach(t => {
      if (c[t.category] !== undefined) c[t.category]++;
    });
    return c;
  }, []);

  // Filtered topics based on search and track
  const filteredTopics = useMemo(() => {
    return SYLLABUS_TOPICS.filter(topic => {
      // Track match
      if (selectedTrack !== 'ALL' && topic.category !== selectedTrack) {
        return false;
      }

      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const titleMatch = topic.title.toLowerCase().includes(query);
        const descMatch = topic.description.toLowerCase().includes(query);
        const idMatch = topic.id.toString() === query || `#${topic.id}` === query;
        const tags = TOPIC_SKILL_TAGS[topic.id] || [];
        const tagMatch = tags.some(t => t.toLowerCase().includes(query));

        if (!titleMatch && !descMatch && !idMatch && !tagMatch) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedTrack]);

  // Clean title helper (strips leading "1. ", "14. ", etc.)
  const getDisplayTitle = (fullTitle) => {
    return fullTitle.replace(/^\d+\.\s*/, '');
  };

  // Category badge styling helper
  const getCategoryStyles = (cat) => {
    switch (cat) {
      case 'HTML':
        return {
          pillBg: isDark ? 'bg-sky-500/10 text-sky-400 border-sky-500/25' : 'bg-sky-50 text-sky-700 border-sky-200',
          dot: 'bg-sky-400',
          accentBorder: 'hover:border-sky-500/40',
          glow: 'from-sky-500/15 to-transparent',
          label: 'HTML5 Architecture'
        };
      case 'CSS':
        return {
          pillBg: isDark ? 'bg-pink-500/10 text-pink-400 border-pink-500/25' : 'bg-pink-50 text-pink-700 border-pink-200',
          dot: 'bg-pink-400',
          accentBorder: 'hover:border-pink-500/40',
          glow: 'from-pink-500/15 to-transparent',
          label: 'CSS3 Responsive'
        };
      case 'JavaScript':
      case 'JS':
        return {
          pillBg: isDark ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25' : 'bg-cyan-50 text-cyan-700 border-cyan-200',
          dot: 'bg-cyan-400',
          accentBorder: 'hover:border-cyan-500/40',
          glow: 'from-cyan-500/15 to-transparent',
          label: 'JavaScript ES6+'
        };
      case 'Bootstrap':
        return {
          pillBg: isDark ? 'bg-violet-500/10 text-violet-400 border-violet-500/25' : 'bg-violet-50 text-violet-700 border-violet-200',
          dot: 'bg-violet-400',
          accentBorder: 'hover:border-violet-500/40',
          glow: 'from-violet-500/15 to-transparent',
          label: 'Bootstrap 5 Framework'
        };
      default:
        return {
          pillBg: isDark ? 'bg-zinc-500/10 text-zinc-400 border-zinc-500/25' : 'bg-zinc-50 text-zinc-700 border-zinc-200',
          dot: 'bg-zinc-400',
          accentBorder: 'hover:border-zinc-500/40',
          glow: 'from-zinc-500/15 to-transparent',
          label: cat
        };
    }
  };

  return (
    <div className={`min-h-screen w-full relative overflow-x-hidden selection:bg-[#9DCAE1]/30 transition-colors duration-300 ${
      isDark ? 'bg-[#090d14] text-white' : 'bg-[#f8fafc] text-slate-900'
    }`}>
      {/* Dynamic Cursor Ambient Canvas */}
      <AnimatedCursorBackground theme={theme} />

      {/* Decorative Atmospheric Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute -top-40 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30 ${
          isDark ? 'bg-[#9DCAE1]/20' : 'bg-[#9DCAE1]/35'
        }`} />
        <div className={`absolute top-1/3 -right-20 w-80 h-80 rounded-full blur-3xl opacity-20 ${
          isDark ? 'bg-[#8D5D73]/25' : 'bg-[#F7D6DD]/50'
        }`} />
      </div>

      {/* 1. TOP NAVBAR */}
      <header className={`sticky top-0 z-40 w-full backdrop-blur-xl border-b transition-colors duration-200 ${
        isDark 
          ? 'bg-[#090d14]/85 border-[#1e2634]' 
          : 'bg-white/85 border-[#e2e8f0] shadow-xs'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm transition-transform hover:scale-105 ${
              isDark ? 'bg-[#9DCAE1] text-[#0a151f]' : 'bg-[#8D5D73] text-white'
            }`}>
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold tracking-tight">CodeSpot</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold uppercase tracking-wider ${
                  isDark
                    ? 'bg-[#151c27] border-[#223042] text-[#9DCAE1]'
                    : 'bg-[#f1f5f9] border-[#cbd5e1] text-[#475569]'
                }`}>
                  Interactive Hub
                </span>
              </div>
            </div>
          </div>

          {/* Center / Right Controls */}
          <div className="flex items-center gap-3">
            <div className={`hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${
              isDark ? 'bg-[#121824] border-[#202a3a] text-slate-300' : 'bg-[#f1f5f9] border-[#e2e8f0] text-slate-600'
            }`}>
              <Sparkles className="w-3.5 h-3.5 text-[#9DCAE1]" />
              <span>41 Production Challenges</span>
              <span className="opacity-40">•</span>
              <span>Split Preview Live Sandboxes</span>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#121824] hover:bg-[#1a2333] border-[#202a3a] text-yellow-300'
                  : 'bg-white hover:bg-slate-50 border-[#cbd5e1] text-slate-700 shadow-xs'
              }`}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 text-center sm:text-left">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-3xl">
            {/* Top Pill */}
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${
              isDark
                ? 'bg-[#121824]/90 border-[#243347] text-[#9DCAE1]'
                : 'bg-sky-50 border-sky-200 text-sky-800'
            }`}>
              <Flame className="w-3.5 h-3.5 text-[#9DCAE1]" />
              <span>Interactive Concept Catalog & Code Sandbox</span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Master Modern Web Concepts Through{' '}
              <span className="bg-gradient-to-r from-[#9DCAE1] via-[#D1DFE8] to-[#8D5D73] bg-clip-text text-transparent">
                Hands-On Debugging
              </span>
            </h1>

            {/* Hero Subtitle */}
            <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              Click on any concept below to enter its specialized sandbox. Inspect faulty real-world templates, isolate subtle interview bugs, and verify clean code with instant live previews.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="w-full lg:w-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
            <div className={`p-3.5 rounded-2xl border text-center transition-all ${
              isDark ? 'bg-[#0f1520]/80 border-[#1e2634]' : 'bg-white border-slate-200 shadow-xs'
            }`}>
              <div className="text-2xl font-black text-[#9DCAE1]">41</div>
              <div className={`text-xs font-medium mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Subtopics
              </div>
            </div>

            <div className={`p-3.5 rounded-2xl border text-center transition-all ${
              isDark ? 'bg-[#0f1520]/80 border-[#1e2634]' : 'bg-white border-slate-200 shadow-xs'
            }`}>
              <div className="text-2xl font-black text-[#8D5D73] dark:text-[#F7D6DD]">3</div>
              <div className={`text-xs font-medium mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Core Tracks
              </div>
            </div>

            <div className={`p-3.5 rounded-2xl border text-center transition-all ${
              isDark ? 'bg-[#0f1520]/80 border-[#1e2634]' : 'bg-white border-slate-200 shadow-xs'
            }`}>
              <div className="text-2xl font-black text-emerald-400">100%</div>
              <div className={`text-xs font-medium mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Zero Typos
              </div>
            </div>

            <div className={`p-3.5 rounded-2xl border text-center transition-all ${
              isDark ? 'bg-[#0f1520]/80 border-[#1e2634]' : 'bg-white border-slate-200 shadow-xs'
            }`}>
              <div className="text-2xl font-black text-amber-400">2-5m</div>
              <div className={`text-xs font-medium mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Timed Sprints
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STICKY FILTER & SEARCH TOOLBAR */}
      <section className={`sticky top-16 z-30 border-y backdrop-blur-xl transition-colors duration-200 ${
        isDark 
          ? 'bg-[#0b1019]/90 border-[#1e2634]' 
          : 'bg-white/90 border-[#e2e8f0] shadow-xs'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Module Track Segmented Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl border w-full md:w-auto overflow-x-auto scrollbar-none">
            {[
              { id: 'ALL', label: 'All Modules', count: counts.ALL, icon: Boxes },
              { id: 'HTML', label: 'HTML5 Core', count: counts.HTML, icon: Layout },
              { id: 'CSS', label: 'CSS3 Responsive', count: counts.CSS, icon: Palette },
              { id: 'Bootstrap', label: 'Bootstrap 5', count: counts.Bootstrap, icon: Layers }
            ].map(tab => {
              const active = selectedTrack === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTrack(tab.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-[#9DCAE1] text-[#090d14] shadow-md shadow-[#9DCAE1]/20 font-bold'
                        : 'bg-[#8D5D73] text-white shadow-md shadow-[#8D5D73]/20 font-bold'
                      : isDark
                        ? 'text-slate-400 hover:text-white hover:bg-[#151c28]'
                        : 'text-slate-600 hover:text-black hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    active
                      ? isDark ? 'bg-black/20 text-[#090d14]' : 'bg-white/25 text-white'
                      : isDark ? 'bg-[#192231] text-slate-400' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Bar Input */}
          <div className="w-full md:w-80 relative">
            <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDark ? 'text-slate-500' : 'text-slate-400'
            }`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, tags, or #ID..."
              className={`w-full pl-9 pr-8 py-2 rounded-xl text-xs font-medium border transition-all focus:outline-none focus:ring-2 ${
                isDark
                  ? 'bg-[#111722] border-[#222d3d] text-white placeholder-slate-500 focus:ring-[#9DCAE1]/40 focus:border-[#9DCAE1]'
                  : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-[#8D5D73]/30 focus:border-[#8D5D73]'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-slate-500/20 text-slate-400 hover:text-white cursor-pointer`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4. CONCEPTS GRID SECTION */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Results Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#9DCAE1]">
              Concept Challenges
            </h2>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${
              isDark ? 'bg-[#121824] border-[#222d3d] text-slate-400' : 'bg-slate-100 border-slate-300 text-slate-600'
            }`}>
              Showing {filteredTopics.length} of {SYLLABUS_TOPICS.length}
            </span>
          </div>

          {(searchQuery || selectedTrack !== 'ALL') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTrack('ALL');
              }}
              className={`text-xs font-semibold hover:underline flex items-center gap-1 cursor-pointer ${
                isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-black'
              }`}
            >
              <RotateCcwIcon className="w-3 h-3" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredTopics.length === 0 ? (
          <div className={`p-12 text-center rounded-2xl border ${
            isDark ? 'bg-[#0d131c] border-[#1e2634]' : 'bg-white border-slate-200'
          }`}>
            <Compass className="w-12 h-12 mx-auto text-slate-500 mb-3 animate-pulse" />
            <h3 className="text-base font-bold mb-1">No concepts match your search</h3>
            <p className={`text-xs max-w-sm mx-auto mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              We couldn't find any concepts matching "{searchQuery}". Try searching for keywords like "flexbox", "grid", "meta", or "modal".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTrack('ALL');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isDark ? 'bg-[#9DCAE1] text-[#090d14] hover:bg-[#8bb8ce]' : 'bg-[#8D5D73] text-white hover:bg-[#7a4e62]'
              }`}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          /* Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopics.map((topic) => {
              const catStyle = getCategoryStyles(topic.category);
              const tags = TOPIC_SKILL_TAGS[topic.id] || ['Interactive Challenge', 'Clean Code'];
              const displayTitle = getDisplayTitle(topic.title);

              return (
                <div
                  key={topic.id}
                  onClick={() => onSelectConcept(topic.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectConcept(topic.id);
                    }
                  }}
                  className={`group relative rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 cursor-pointer ${
                    isDark
                      ? 'bg-[#0e141f]/90 hover:bg-[#131b2a] border-[#1e2736] hover:border-[#9DCAE1]/50 shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-[#9DCAE1]/10'
                      : 'bg-white hover:bg-[#fbfcfe] border-slate-200 hover:border-[#8D5D73]/40 shadow-sm hover:shadow-xl hover:shadow-slate-300/40'
                  }`}
                >
                  {/* Subtle Top Gradient Accent on Hover */}
                  <div className={`absolute inset-x-0 -top-px h-1 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-transparent via-[#9DCAE1] to-transparent`} />

                  {/* Card Header: Topic ID, Track Badge, Duration */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        {/* Topic Number Pill */}
                        <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                          isDark ? 'bg-[#151c27] border-[#223042] text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}>
                          #{topic.id < 10 ? `0${topic.id}` : topic.id}
                        </span>

                        {/* Category Badge */}
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${catStyle.pillBg}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${catStyle.dot}`} />
                          {topic.category}
                        </span>
                      </div>

                      {/* Estimated Challenge Time */}
                      <div className={`flex items-center gap-1 text-[11px] font-medium ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        <Clock className="w-3 h-3 text-[#9DCAE1]" />
                        <span>2 - 5 min</span>
                      </div>
                    </div>

                    {/* Topic Title */}
                    <h3 className="text-base font-bold tracking-tight line-clamp-1 group-hover:text-[#9DCAE1] transition-colors mb-2">
                      {displayTitle}
                    </h3>

                    {/* Topic Description */}
                    <p className={`text-xs leading-relaxed line-clamp-2 mb-4 ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {topic.description}
                    </p>

                    {/* Feature / Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${
                            isDark
                              ? 'bg-[#141b27] border-[#20293a] text-slate-300'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer: Framework Support & Practice CTA */}
                  <div className={`pt-3 border-t flex items-center justify-between gap-2 ${
                    isDark ? 'border-[#1b2433]' : 'border-slate-100'
                  }`}>
                    {/* Syntax support tag */}
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}>
                      {topic.category === 'HTML' ? 'HTML5 Template' : topic.category === 'Bootstrap' ? 'Bootstrap 5 Live' : 'CSS & Tailwind'}
                    </span>

                    {/* Action Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectConcept(topic.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 group/btn cursor-pointer ${
                        isDark
                          ? 'bg-[#162030] hover:bg-[#9DCAE1] text-[#9DCAE1] hover:text-[#090d14] border border-[#26374e] hover:border-[#9DCAE1] shadow-xs'
                          : 'bg-[#f4f7fb] hover:bg-[#8D5D73] text-[#334e68] hover:text-white border border-[#d8e3ed] hover:border-[#8D5D73] shadow-xs'
                      }`}
                    >
                      <span>Practice</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* 5. FOOTER */}
      <footer className={`border-t py-6 mt-12 transition-colors ${
        isDark ? 'bg-[#080c13] border-[#1a2230] text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-tight text-slate-200">CodeSpot</span>
            <span>•</span>
            <span>Frontend Code Inspector & Practice</span>
          </div>
          <div>
            Crafted with precision by <span className="font-semibold text-[#9DCAE1]">Lavanya</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function RotateCcwIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}
