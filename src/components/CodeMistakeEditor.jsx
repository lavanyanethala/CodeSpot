import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Zap,
  Code2,
  Eye,
  Sliders,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import VsCodeEditor from './VsCodeEditor';

/**
 * CodeMistakeEditor
 * The other side of the Practice Studio dual-pane layout.
 * Features:
 * 1. Editable Code Editor with line numbers and hot-reload
 * 2. Real-time Live Sandbox Preview
 * 3. Deliberate Mistakes Verification Checklist with pass/fail indicators
 * 4. Run & Verify, Save Draft, and Reset Starter controls
 */
export default function CodeMistakeEditor({
  topic,
  userCode,
  onCodeChange,
  onVerify,
  onSave,
  onReset,
  verifiedMistakeIds = [],
  isVerifying = false,
  isSaving = false,
  className = ''
}) {
  const [activeTab, setActiveTab] = useState('split'); // 'split' | 'code' | 'preview'
  const [copied, setCopied] = useState(false);
  const lineNumbersRef = useRef(null);
  const textareaRef = useRef(null);

  const codeLines = (userCode || '').split('\n');
  const mistakes = topic.mistakesChecklist || [];
  const allPassed = mistakes.length > 0 && verifiedMistakeIds.length === mistakes.length;

  const handleCopy = () => {
    navigator.clipboard.writeText(userCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunVerify = async () => {
    const res = await onVerify();
    if (res && res.isAllPassed) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22D3EE', '#10B981', '#38BDF8', '#F8FAFC']
      });
    }
  };

  return (
    <div className={`flex flex-col rounded-2xl border border-slate-800 bg-[#0E131B] overflow-hidden ${className}`}>
      
      {/* Top Header Controls */}
      <div className="px-4 py-3 bg-[#080C12] border-b border-slate-800 flex items-center justify-between gap-3 shrink-0 flex-wrap">
        
        {/* Editor Title & Line Info */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Code2 className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono text-white flex items-center gap-1.5">
              <span>MISTAKE-LADEN WORKSPACE</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                ACTIVE
              </span>
            </h3>
            <p className="text-[10px] font-mono text-slate-400">
              {codeLines.length} lines • Fix deliberate HTML/CSS hazards
            </p>
          </div>
        </div>

        {/* View Layout Tabs & Action Buttons */}
        <div className="flex items-center gap-2">
          
          {/* Sub-view switcher */}
          <div className="hidden sm:flex items-center gap-1 p-0.5 rounded-lg bg-[#0E131B] border border-slate-800 text-[11px] font-mono">
            <button
              onClick={() => setActiveTab('split')}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                activeTab === 'split' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Split View
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                activeTab === 'code' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Code Only
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                activeTab === 'preview' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Live Render
            </button>
          </div>

          {/* Copy Code */}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg border border-slate-800 bg-[#121824] text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
            title="Copy code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {/* Reset Code */}
          <button
            onClick={onReset}
            className="p-1.5 rounded-lg border border-slate-800 bg-[#121824] text-slate-400 hover:text-rose-400 hover:border-rose-500/40 transition-colors cursor-pointer"
            title="Reset code to deliberate starter mistakes"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Save Draft */}
          <button
            onClick={onSave}
            disabled={isSaving}
            className="px-3 py-1.5 rounded-xl border border-slate-800 bg-[#121824] text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-all duration-150 cursor-pointer disabled:opacity-50"
            title="Save draft to MongoDB (lavanyanethala73_db_user)"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isSaving ? 'Saving...' : 'Save'}</span>
          </button>

          {/* Primary "Run & Verify Fixes" Button */}
          <button
            onClick={handleRunVerify}
            disabled={isVerifying}
            className="btn-spring px-4 py-1.5 rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 text-[#07090D] hover:opacity-95 shadow-[0_0_15px_rgba(34,211,238,0.25)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] disabled:opacity-50"
          >
            {isVerifying ? (
              <>
                <Zap className="w-3.5 h-3.5 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>Run &amp; Verify</span>
              </>
            )}
          </button>

        </div>
      </div>

      {/* Editor & Preview Split Stage */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-[360px]">
        
        {/* Left: Code Editor Textarea with Line Numbers */}
        {(activeTab === 'split' || activeTab === 'code') && (
          <VsCodeEditor
            code={userCode}
            onChange={onCodeChange}
            onReset={onReset}
            onCopy={handleCopy}
            title={`${topic?.slug || 'specimen'}.html`}
            className="flex-1 min-h-0 border-r border-slate-800"
          />
        )}

        {/* Right: Live Sandbox Render */}
        {(activeTab === 'split' || activeTab === 'preview') && (
          <div className="flex-1 flex flex-col bg-[#07090D] relative">
            <div className="px-3 py-1.5 bg-[#0A0E15] border-b border-slate-800/80 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Eye className="w-3 h-3 text-cyan-400" />
                <span>Live Sandbox Preview</span>
              </span>
              <span className="text-emerald-400 font-bold">Client Render</span>
            </div>
            <iframe
              title="Student Live Render"
              srcDoc={userCode}
              sandbox="allow-scripts"
              className="w-full flex-1 border-0 bg-transparent"
            />
          </div>
        )}

      </div>

      {/* Deliberate Mistakes Verification Checklist */}
      <div className="p-4 bg-[#080C12] border-t border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Deliberate Mistakes Checklist ({verifiedMistakeIds.length}/{mistakes.length} Resolved)</span>
          </span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
            allPassed
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}>
            {allPassed ? '✓ ALL CHECKS PASSING' : 'VERIFICATION IN PROGRESS'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          {mistakes.map((m) => {
            const isResolved = verifiedMistakeIds.includes(m.id);
            return (
              <div
                key={m.id}
                className={`p-2.5 rounded-xl border text-xs transition-all duration-200 ${
                  isResolved
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-xs'
                    : 'bg-[#0E131B] border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  {isResolved ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  )}
                  <span className="truncate text-white">{m.title}</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {m.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
