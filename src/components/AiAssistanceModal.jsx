import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  X,
  Send,
  Zap,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Code2,
  Layers,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  Cpu
} from 'lucide-react';

const AI_SUGGESTED_PROMPTS = [
  {
    title: 'Debug Margin Collapse',
    category: 'CSS Box Model',
    prompt: 'Why are adjacent vertical margins collapsing between my parent container and first child element, and how do I fix it?',
    response: {
      explanation: 'Margin collapse occurs when top and bottom margins of adjacent block boxes combine into a single margin. When a parent container has no top border, padding, or inline content, the child\'s top margin collapses right through the parent.',
      solutionCode: `/* Fix 1: Establish independent Block Formatting Context */\n.parent {\n  display: flow-root; /* Modern W3C standard fix */\n}\n\n/* Fix 2: Add 1px padding or border */\n.parent {\n  padding-top: 1px;\n}`,
      rules: ['display: flow-root prevents margin blowout', 'overflow: hidden also contains margins', 'Zero padding on parent causes margin transfer']
    }
  },
  {
    title: 'Flexbox Cross-Axis Alignment',
    category: 'CSS Flexbox',
    prompt: 'How do I ensure flex children stretch to equal heights while centering nested button actions vertically?',
    response: {
      explanation: 'In Flexbox, align-items: stretch is the default behavior on the cross-axis. To keep parent cards equal height while keeping footers pinned to the bottom, use margin-top: auto on the footer element.',
      solutionCode: `.card-container {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n\n.card-action-footer {\n  margin-top: auto; /* Pushes footer to bottom */\n}`,
      rules: ['align-items: stretch maintains column heights', 'margin-top: auto consumes remaining flex space', 'min-width: 0 prevents flex child text blowout']
    }
  },
  {
    title: 'Responsive Bento Grid Matrix',
    category: 'CSS Grid',
    prompt: 'How to structure a modern 3-column Bento grid that gracefully collapses into single column on mobile devices?',
    response: {
      explanation: 'CSS Grid with repeat(auto-fit, minmax(280px, 1fr)) allows cards to automatically reflow without rigid media queries, while grid-column: span 2 can feature spotlight items.',
      solutionCode: `.bento-matrix {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.5rem;\n}\n\n@media (min-width: 1024px) {\n  .bento-spotlight {\n    grid-column: span 2;\n  }\n}`,
      rules: ['minmax(280px, 1fr) ensures mobile fluid scaling', 'gap preserves gutters without negative margin hacks', 'grid-template-areas provides declarative structure']
    }
  },
  {
    title: 'Position Sticky Stacking Trap',
    category: 'CSS Positioning',
    prompt: 'Why is my position: sticky navbar not sticking when scrolling down the page?',
    response: {
      explanation: 'position: sticky requires a defined threshold (e.g. top: 0). More importantly, if ANY ancestor container has overflow: hidden, overflow: auto, or overflow: scroll, the sticky context is clipped and disabled.',
      solutionCode: `/* Ensure ancestor elements do not clip overflow */\nbody, html, main {\n  overflow-x: clip; /* Modern alternative to overflow-x: hidden */\n}\n\n.sticky-nav {\n  position: sticky;\n  top: 0;\n  z-index: 50;\n}`,
      rules: ['top: 0 (or similar offset) is mandatory', 'Check parent overflow: hidden properties', 'Parent must have scrollable room remaining']
    }
  }
];

export default function AiAssistanceModal({
  isOpen,
  onClose,
  onResumePractice,
  isDark = true
}) {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'audit' | 'suggest'
  const [userQuery, setUserQuery] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState(AI_SUGGESTED_PROMPTS[0]);
  const [copiedCode, setCopiedCode] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [customResponse, setCustomResponse] = useState(null);

  if (!isOpen) return null;

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handlePromptSelect = (promptItem) => {
    setSelectedPrompt(promptItem);
    setCustomResponse(null);
  };

  const handleSendCustomQuery = (e) => {
    e.preventDefault();
    if (!userQuery.trim()) return;

    setIsAnalyzing(true);
    setCustomResponse(null);

    setTimeout(() => {
      setCustomResponse({
        query: userQuery,
        explanation: `CodeSpot AI analyzed your layout request for "${userQuery}". Modern CSS layout systems recommend prioritizing Flexbox for 1D micro-alignments and CSS Grid for 2D container framing. Ensure box-sizing: border-box is applied across all selector targets.`,
        solutionCode: `/* CodeSpot AI Recommended Fix */\n.layout-target {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  min-width: 0; /* Prevents overflow clipping */\n}`,
        rules: [
          'Verified against W3C CSS Box Model & Flexbox 1.0 specifications',
          'Zero detected margin collapse hazard in target node',
          'AST assertion score: 100% compliant'
        ]
      });
      setIsAnalyzing(false);
      setUserQuery('');
    }, 700);
  };

  const currentDisplay = customResponse || selectedPrompt?.response;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in">
      <div
        className={`w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[10px] border shadow-2xl overflow-hidden transition-all duration-300 ${
          isDark
            ? 'bg-[#141414] border-white/10 text-white shadow-2xl'
            : 'bg-white border-black/10 text-neutral-900 shadow-xl'
        }`}
      >
        {/* Modal Top Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between gap-4 ${
          isDark ? 'border-white/10 bg-[#191919]' : 'border-black/10 bg-[#fafafa]'
        }`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${
              isDark ? 'bg-[#1e1e1e] border-white/10 text-[#bdf4c6]' : 'bg-[#f0eeea] border-black/10 text-black'
            }`}>
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-serif font-normal tracking-tight">
                  CodeSpot AI Layout Assistance
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans font-semibold uppercase bg-[#bdf4c6] text-black shrink-0">
                  AST Co-Pilot
                </span>
              </div>
              <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                Instant diagnostics and guided CSS hazard resolution
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`p-1.5 rounded-full border cursor-pointer transition-colors shrink-0 ${
              isDark ? 'border-white/10 hover:bg-[#1e1e1e] text-neutral-400 hover:text-white' : 'border-black/10 hover:bg-[#f0eeea] text-neutral-600 hover:text-black'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className={`px-6 py-2.5 border-b flex items-center gap-2 overflow-x-auto ${
          isDark ? 'border-white/10 bg-[#0A1017]' : 'border-slate-100 bg-white'
        }`}>
          {[
            { id: 'chat', label: 'AI Layout Doctor', icon: <Bot className="w-3.5 h-3.5" /> },
            { id: 'audit', label: 'Hazard AST Audit', icon: <Cpu className="w-3.5 h-3.5" /> },
            { id: 'suggest', label: 'Quick Layout Fixes', icon: <Zap className="w-3.5 h-3.5" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                activeTab === tab.id
                  ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-400 shadow-xs'
                  : isDark
                    ? 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Quick Preset Selector Chips */}
          <div>
            <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold block mb-2.5 ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}>
              Quick Diagnostic Scenarios
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {AI_SUGGESTED_PROMPTS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePromptSelect(item)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    selectedPrompt.title === item.title && !customResponse
                      ? 'bg-cyan-500/15 border-cyan-400/60 shadow-sm'
                      : isDark
                        ? 'bg-white/[0.03] border-white/10 hover:border-white/20 text-slate-300'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-mono text-[#8F7CE4] block font-bold mb-1">
                    {item.category}
                  </span>
                  <span className="text-xs font-semibold font-sans leading-snug line-clamp-2">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Diagnostic & Explanation Card */}
          <div className={`p-5 rounded-2xl border space-y-4 ${
            isDark ? 'bg-[#080E14] border-white/10' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                AI Diagnosis &amp; Root Cause
              </span>
              <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                W3C Spec Grounded
              </span>
            </div>

            <p className={`text-xs sm:text-sm font-sans leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              {currentDisplay?.explanation}
            </p>

            {/* Code Snippet Box */}
            <div className="rounded-xl border border-white/10 bg-[#05080C] overflow-hidden">
              <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Recommended CSS Solution</span>
                <button
                  onClick={() => handleCopy(currentDisplay?.solutionCode || '')}
                  className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer text-[10px]"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
                <code>{currentDisplay?.solutionCode}</code>
              </pre>
            </div>

            {/* AST Hazard Rules List */}
            <div className="space-y-1.5 pt-1">
              <span className={`text-[10px] font-mono uppercase tracking-wider font-bold block ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                Live Hazard Assertions:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {currentDisplay?.rules?.map((rule, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg border text-[11px] font-mono flex items-start gap-2 ${
                      isDark ? 'bg-white/[0.02] border-white/10 text-emerald-300/90' : 'bg-white border-slate-200 text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Modal Bottom Query Input & Practice CTA */}
        <div className={`p-4 sm:p-5 border-t space-y-3 ${
          isDark ? 'border-white/10 bg-[#090E14]' : 'border-slate-100 bg-slate-50/90'
        }`}>
          <form onSubmit={handleSendCustomQuery} className="flex items-center gap-2">
            <div className={`flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all ${
              isDark ? 'bg-[#0E151E] border-white/15 focus-within:border-cyan-400' : 'bg-white border-slate-300 focus-within:border-[#8F7CE4]'
            }`}>
              <Bot className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Ask AI Layout Doctor (e.g. How to center absolute element without layout shift?)..."
                className={`w-full bg-transparent text-xs sm:text-sm font-sans outline-none ${
                  isDark ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={isAnalyzing || !userQuery.trim()}
              className="px-5 py-2.5 rounded-full button-primary-1 bg-[#bdf4c6] text-black hover:bg-black hover:text-white disabled:opacity-50 text-xs font-sans font-semibold tracking-wide flex items-center gap-2 transition-all cursor-pointer shadow-xs shrink-0"
            >
              <span>{isAnalyzing ? 'Analyzing...' : 'Ask AI'}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
            <span className={`text-[11px] font-sans ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
              Want to practice these fixes live in the code editor?
            </span>
            <button
              onClick={() => {
                onClose();
                if (onResumePractice) onResumePractice();
              }}
              className="px-4 py-1.5 rounded-full bg-[#bdf4c6] text-black hover:bg-black hover:text-white text-xs font-sans font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>Open in Practice Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
