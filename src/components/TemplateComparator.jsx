import React, { useState } from 'react';
import {
  Layers,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Eye,
  Columns,
  Sparkles,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';

/**
 * TemplateComparator
 * One side of the Practice Studio dual-pane layout.
 * Displays:
 * 1. Pristine Original / Target Template (the expected goal)
 * 2. Error-Having Reference Template (highlights the broken layout)
 * 3. Side-by-side visual or code inspection tabs
 */
export default function TemplateComparator({
  topic,
  className = ''
}) {
  const [activeView, setActiveView] = useState('target'); // 'target' | 'error' | 'diff'
  const [copied, setCopied] = useState(false);

  if (!topic) return null;

  const currentCode = activeView === 'error'
    ? topic.erroneousTemplateCode
    : topic.originalTemplateCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex flex-col rounded-2xl border border-slate-800 bg-[#0E131B] overflow-hidden ${className}`}>
      
      {/* Top Header & Tab Controls */}
      <div className="px-4 py-3 bg-[#080C12] border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Columns className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono text-white flex items-center gap-1.5">
              <span>REFERENCE SPECIFICATIONS</span>
            </h3>
            <p className="text-[10px] text-slate-400">Expected target vs deliberate error geometry</p>
          </div>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#0E131B] border border-slate-800 text-[11px] font-mono">
          <button
            onClick={() => setActiveView('target')}
            className={`px-2.5 py-1 rounded-md transition-all duration-150 flex items-center gap-1 cursor-pointer ${
              activeView === 'target'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
            title="View pristine target layout reference"
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Target Layout</span>
          </button>

          <button
            onClick={() => setActiveView('error')}
            className={`px-2.5 py-1 rounded-md transition-all duration-150 flex items-center gap-1 cursor-pointer ${
              activeView === 'error'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
            title="View error-having reference showing what is broken"
          >
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>Broken Reference</span>
          </button>
        </div>
      </div>

      {/* Visual Context Banner */}
      <div className={`px-4 py-2 border-b text-[11px] font-mono flex items-center justify-between ${
        activeView === 'target'
          ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
          : 'bg-rose-500/5 border-rose-500/20 text-rose-400'
      }`}>
        <div className="flex items-center gap-1.5 truncate">
          {activeView === 'target' ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold">Original Target Template:</span>
              <span className="text-slate-400 truncate">Pristine W3C semantic structure and valid styling</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              <span className="font-bold">Error-Having Template:</span>
              <span className="text-slate-400 truncate">Notice the visual layout blowout / defect</span>
            </>
          )}
        </div>

        <button
          onClick={handleCopy}
          className="px-2 py-0.5 rounded text-[10px] border border-slate-700 bg-[#0E131B] text-slate-300 hover:text-white hover:border-slate-600 transition-colors flex items-center gap-1 shrink-0 ml-2"
          title="Copy reference code"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : 'Copy Reference'}</span>
        </button>
      </div>

      {/* Live Preview Render of the Reference */}
      <div className="flex-1 min-h-[300px] flex flex-col bg-[#07090D] relative">
        <iframe
          title={activeView === 'target' ? 'Target Reference Preview' : 'Error Reference Preview'}
          srcDoc={currentCode}
          sandbox="allow-scripts"
          className="w-full flex-1 border-0"
        />

        {/* Hazard Overlay Note when viewing Error Reference */}
        {activeView === 'error' && (
          <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#161214]/95 border border-rose-500/40 text-xs font-mono text-rose-300 shadow-xl backdrop-blur-md flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-white">Identified Layout Hazard:</span>
              <span className="text-slate-300 text-[11px] leading-relaxed">
                {(topic.mistakesChecklist || [])[0]?.description || 'Deliberate structural defects causing rendering anomalies.'}
              </span>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
