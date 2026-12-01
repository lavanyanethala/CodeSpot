import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Bot,
  BookOpen,
  HelpCircle,
  Lightbulb,
  Send,
  Loader2,
  ChevronRight,
  Shield,
  Layers,
  Check
} from 'lucide-react';
import { ApiService } from '../services/api';

/**
 * AiRagAssistant
 * Positioned below the Practice Studio workspace.
 * Powered by backend RAG retrieval over MongoDB documentation chunks + LLM reasoning.
 * 1. Explains why deliberate HTML/CSS mistakes occur
 * 2. Gives progressive fix guidance without giving away the full solution
 * 3. Answers grounded topic questions using retrieved knowledge chunks
 */
export default function AiRagAssistant({
  topic,
  userCode,
  verifiedMistakeIds = [],
  className = ''
}) {
  const [activeTab, setActiveTab] = useState('explain'); // 'explain' | 'hint' | 'ask'
  const [loading, setLoading] = useState(false);
  const [guidance, setGuidance] = useState(null);
  const [userQuery, setUserQuery] = useState('');
  const [retrievedDocs, setRetrievedDocs] = useState([]);

  const mistakes = topic.mistakesChecklist || [];
  const activeMistakes = mistakes.filter(m => !verifiedMistakeIds.includes(m.id));

  // Fetch guidance whenever mode or active mistakes change
  const fetchGuidance = async (mode = activeTab, customQuery = '') => {
    setLoading(true);
    try {
      const res = await ApiService.getAiGuidance({
        topicSlug: topic.slug,
        userCode,
        query: customQuery || userQuery,
        mode,
        activeMistakes
      });

      if (res && res.success) {
        setGuidance(res.answer);
        setRetrievedDocs(res.retrievedChunks || []);
      }
    } catch (err) {
      console.error('[AI Assistant Error]:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuidance(activeTab);
  }, [topic?.slug, activeTab, verifiedMistakeIds.length]);

  const handleAskSubmit = (e) => {
    e.preventDefault();
    if (!userQuery.trim()) return;
    fetchGuidance('ask', userQuery);
  };

  return (
    <div className={`rounded-2xl border border-cyan-500/30 bg-[#0B0F17] overflow-hidden shadow-2xl relative ${className}`}>
      
      {/* Top Header */}
      <div className="px-5 py-3.5 bg-[#080C12] border-b border-slate-800 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold font-mono text-white">
                RAG + LLM TOPIC ASSISTANT
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
                GROUNDED PIPELINE
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Retrieval-augmented guidance grounded in W3C/MDN specs for {topic.title}
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0E131B] border border-slate-800 text-xs font-mono">
          <button
            onClick={() => setActiveTab('explain')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'explain'
                ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Why Mistakes Occur</span>
          </button>

          <button
            onClick={() => setActiveTab('hint')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'hint'
                ? 'bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Fix Guidance &amp; Hints</span>
          </button>

          <button
            onClick={() => setActiveTab('ask')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'ask'
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Ask Question</span>
          </button>
        </div>
      </div>

      {/* Main Response Area */}
      <div className="p-6 space-y-6">
        
        {/* Ask Question Input (when activeTab === 'ask') */}
        {activeTab === 'ask' && (
          <form onSubmit={handleAskSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder={`Ask anything about ${topic.title} (e.g. "Why is min-width: 0 required?" or "How does colspan work?")...`}
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#080C12] border border-slate-800 text-xs sm:text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all"
            />
            <button
              type="submit"
              disabled={loading || !userQuery.trim()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 text-[#07090D] font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md hover:scale-105 active:scale-95 disabled:opacity-50 disabled:transform-none"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Query RAG</span>
            </button>
          </form>
        )}

        {/* AI Answer Content */}
        <div className="rounded-xl bg-[#080C12] border border-slate-800/80 p-5 font-mono text-xs text-slate-300 leading-relaxed relative min-h-[120px]">
          {loading ? (
            <div className="flex items-center justify-center py-8 gap-2 text-cyan-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Retrieving documentation chunks &amp; synthesizing grounded explanation...</span>
            </div>
          ) : (
            <div className="prose prose-invert max-w-none text-xs sm:text-sm space-y-3 whitespace-pre-line">
              {guidance}
            </div>
          )}
        </div>

        {/* Retrieved Documentation Chunks Drawer */}
        {retrievedDocs.length > 0 && (
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1 font-bold text-cyan-400">
                <BookOpen className="w-3 h-3" />
                <span>Retrieved Grounding Documents from MongoDB ({retrievedDocs.length} Chunks):</span>
              </span>
              <span>Vector Similarity Match</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {retrievedDocs.map((doc, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#080C12] border border-slate-800/80 hover:border-cyan-500/30 transition-colors text-xs font-mono space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-cyan-300 font-bold truncate">
                      {doc.category || 'W3C Standard'}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                      CHUNK #{idx + 1}
                    </span>
                  </div>
                  <h5 className="font-bold text-white text-xs line-clamp-1">{doc.title}</h5>
                  <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed">
                    {doc.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
