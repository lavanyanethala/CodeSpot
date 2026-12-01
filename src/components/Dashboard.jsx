import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  Code2,
  Table,
  FileText,
  Boxes,
  Layout,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Activity,
  Layers,
  Cpu,
  Bookmark,
  Terminal,
  Zap,
  Check
} from 'lucide-react';
import SceneAccent3D from './SceneAccent3D';
import { ApiService } from '../services/api';

/**
 * Dashboard
 * Clean, uncluttered Dashboard flow focused on frontend practice topics:
 * - HTML Tables
 * - HTML Forms
 * - CSS Transforms
 * - CSS Flexbox
 * Displays real progress/completion counts from MongoDB (lavanyanethala73_db_user).
 * Zero dummy text or placeholder stats.
 */
export default function Dashboard({ onSelectTopic }) {
  const [topics, setTopics] = useState([]);
  const [stats, setStats] = useState({
    totalTopics: 4,
    totalCompleted: 0,
    totalAttempts: 0,
    accuracyPercentage: 0,
    totalVerifiedMistakes: 0,
    totalPossibleMistakes: 12
  });
  const [selectedCategory, setSelectedCategory] = useState('all'); // 'all' | 'html' | 'css'
  const [loading, setLoading] = useState(true);
  const [isResetting, setIsResetting] = useState(false);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const data = await ApiService.getTopics();
      if (data && data.success) {
        setTopics(data.topics || []);
        if (data.stats) setStats(data.stats);
      }
    } catch (err) {
      console.error('[Dashboard Error]:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleReset = async () => {
    if (window.confirm('Reset all practice progress back to clean 0 in MongoDB (lavanyanethala73_db_user)?')) {
      setIsResetting(true);
      await ApiService.resetProgress();
      await fetchDashboardData();
      setIsResetting(false);
    }
  };

  const filteredTopics = topics.filter((t) => {
    if (selectedCategory === 'all') return true;
    return t.category === selectedCategory;
  });

  const getTopicIcon = (topicType) => {
    switch (topicType) {
      case 'tables':
        return <Table className="w-5 h-5 text-amber-400" />;
      case 'forms':
        return <FileText className="w-5 h-5 text-amber-400" />;
      case 'transforms':
        return <Boxes className="w-5 h-5 text-cyan-400" />;
      case 'flex':
        return <Layout className="w-5 h-5 text-cyan-400" />;
      default:
        return <Code2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-12 font-['Ubuntu','Inter',sans-serif]">
      
      {/* 1. Dashboard Hero Header with 3D Spatial Accent */}
      <section className="relative rounded-3xl border border-slate-800/80 bg-[#0B0F17]/70 backdrop-blur-xl p-6 sm:p-10 overflow-hidden shadow-2xl">
        
        {/* 24 Fluted Vertical Pillars Backdrop */}
        <div className="absolute inset-0 grid grid-cols-24 pointer-events-none overflow-hidden opacity-20">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="h-[200%] bg-gradient-to-r from-transparent to-black/50" />
          ))}
        </div>

        {/* Ambient Glows */}
        <div className="bg-vibestack-ambient opacity-50" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[450px] h-[250px] bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text & Metrics */}
          <div className="lg:col-span-8 space-y-4">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0E131B] border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>MongoDB Connected: lavanyanethala73_db_user</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Frontend Practice Studio &amp; <br />
              <span className="gradient-vibestack-text">Deliberate Mistake Debugger</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              Master core HTML (Tables, Forms) and CSS (Transforms, Flexbox) through real-world broken layout sandboxes, automated AST verification, and RAG + LLM assistance.
            </p>

            {/* Real Metrics Badges from MongoDB */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              
              <div className="p-3.5 rounded-xl bg-[#080C12] border border-slate-800/80">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Completed Topics
                </span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  <span className="text-emerald-400">{stats.totalCompleted}</span>
                  <span className="text-slate-500 text-sm"> / {stats.totalTopics}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080C12] border border-slate-800/80">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Verified Fixes
                </span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  <span className="text-cyan-400">{stats.totalVerifiedMistakes}</span>
                  <span className="text-slate-500 text-sm"> / {stats.totalPossibleMistakes}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080C12] border border-slate-800/80">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Verification Accuracy
                </span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  <span className="text-yellow-400">{stats.accuracyPercentage}%</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080C12] border border-slate-800/80">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Total Attempts
                </span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  <span className="text-slate-200">{stats.totalAttempts}</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right: Interactive 3D Spatial Accent Canvas */}
          <div className="lg:col-span-4 flex items-center justify-center relative">
            <div className="w-full h-[240px] rounded-2xl border border-slate-800/80 bg-[#080C12]/50 backdrop-blur-md relative overflow-hidden flex items-center justify-center shadow-lg">
              <SceneAccent3D className="w-full h-full" />
              <div className="absolute bottom-2.5 left-3 text-[10px] font-mono text-slate-500 flex items-center gap-1.5 pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>Three.js Spatial Coordinate Node</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* 2. Topics Filter & Header Controls */}
      <section className="space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <span>Frontend Practice Modules</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#0E131B] border border-slate-800 text-cyan-400">
                {filteredTopics.length} Core Modules
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any topic to enter the side-by-side Practice Studio, inspect deliberate errors, and fix the code.
            </p>
          </div>

          {/* Category Tabs & Reset Action */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0E131B] border border-slate-800 text-xs font-mono">
              {[
                { id: 'all', label: 'All Modules' },
                { id: 'html', label: 'HTML (Tables, Forms)' },
                { id: 'css', label: 'CSS (Transforms, Flexbox)' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
                    selectedCategory === tab.id
                      ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Clean Reset Button */}
            <button
              onClick={handleReset}
              disabled={isResetting}
              className="p-2 rounded-xl border border-slate-800 bg-[#0E131B] text-slate-400 hover:text-rose-400 hover:border-rose-500/40 transition-colors cursor-pointer"
              title="Reset progress cleanly to 0 in MongoDB"
            >
              <RotateCcw className={`w-4 h-4 ${isResetting ? 'animate-spin text-rose-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* 3. The 4 Topic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTopics.map((topic) => {
            const isCompleted = Boolean(topic.isCompleted);
            const totalMistakes = topic.totalMistakes || 3;
            const solvedMistakes = topic.solvedMistakes || 0;

            return (
              <div
                key={topic.slug}
                onClick={() => onSelectTopic(topic.slug)}
                className={`p-6 rounded-2xl bg-[#0E131B] ${
                  topic.category === 'css' ? 'border-vibestack-cyan' : 'border-vibestack-emerald'
                } card-spring-hover glow-vibestack-card group cursor-pointer flex flex-col justify-between space-y-6 relative overflow-hidden`}
              >
                <div className="space-y-3 relative z-10">
                  
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${
                      topic.category === 'html'
                        ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                        : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                    }`}>
                      {topic.category.toUpperCase()} // {topic.topic.toUpperCase()}
                    </span>

                    {/* Real MongoDB Status */}
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${
                      isCompleted
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                        : solvedMistakes > 0
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}>
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>COMPLETED</span>
                        </>
                      ) : solvedMistakes > 0 ? (
                        <>
                          <Activity className="w-3 h-3 text-cyan-400" />
                          <span>IN PROGRESS</span>
                        </>
                      ) : (
                        <span>NOT STARTED</span>
                      )}
                    </span>
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-start gap-3.5 pt-1">
                    <div className="p-3 rounded-xl bg-[#080C12] border border-slate-800 group-hover:scale-110 group-hover:border-cyan-500/40 transition-all duration-300 shrink-0 mt-0.5">
                      {getTopicIcon(topic.topic)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors duration-200">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                        {topic.description}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Bottom Footer Details */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between relative z-10 text-xs font-mono">
                  
                  <div className="flex items-center gap-3 text-slate-400">
                    <span className="flex items-center gap-1 text-slate-300">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                      <span>{totalMistakes} Realistic Mistakes</span>
                    </span>
                    <span>•</span>
                    <span>{topic.attemptsCount || 0} Attempts</span>
                  </div>

                  <button
                    onClick={() => onSelectTopic(topic.slug)}
                    className="btn-spring px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 cursor-pointer bg-white group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-emerald-400 group-hover:text-[#07090D] text-[#07090D] shadow-sm"
                  >
                    <span>{isCompleted ? 'Review Studio' : 'Practice Studio'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* 4. Minimalist Studio Watermark Footer */}
      <footer className="pt-12 pb-6 border-t border-slate-800/80 flex flex-col items-center justify-between gap-4 text-xs font-mono text-slate-500 relative">
        <div className="text-5xl sm:text-7xl font-black tracking-tighter opacity-10 select-none text-slate-400 pointer-events-none">
          CODESPOT
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-2 pt-2">
          <div className="text-slate-400">
            <span className="font-bold text-white">CodeSpot MERN Studio</span> • Connected to database <code className="text-cyan-400">lavanyanethala73_db_user</code>
          </div>
          <div>HTML &amp; CSS Frontend Practice Studio</div>
        </div>
      </footer>

    </div>
  );
}
