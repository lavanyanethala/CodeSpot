import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Bot,
  ExternalLink,
  Target,
  Flame,
  Activity
} from 'lucide-react';
import TemplateComparator from './TemplateComparator';
import CodeMistakeEditor from './CodeMistakeEditor';
import AiRagAssistant from './AiRagAssistant';
import { ApiService } from '../services/api';

/**
 * PracticeStudio
 * Full interactive workspace featuring:
 * 1. Dual-pane layout (Reference Templates vs Code Mistake Editor)
 * 2. Real-time deliberate mistakes verification checklist
 * 3. Bottom RAG + LLM AI Assistant panel
 */
export default function PracticeStudio({
  topicSlug,
  onBackToDashboard
}) {
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userCode, setUserCode] = useState('');
  const [verifiedMistakeIds, setVerifiedMistakeIds] = useState([]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // Load topic details, starter code, and previous attempt
  const loadTopic = async () => {
    setLoading(true);
    try {
      const data = await ApiService.getTopicBySlug(topicSlug);
      if (data) {
        setTopic(data);
        const attempt = data.attempt || {};
        setUserCode(attempt.currentCode || data.starterCodeWithMistakes || '');
        setVerifiedMistakeIds(attempt.identifiedMistakeIds || []);
      }
    } catch (err) {
      console.error('[PracticeStudio Load Error]:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTopic();
  }, [topicSlug]);

  const handleVerify = async () => {
    if (!topic) return null;
    setIsVerifying(true);
    setStatusMessage('Verifying syntax and structural rules...');
    try {
      const res = await ApiService.verifyCode(topic.slug, userCode);
      if (res && res.success) {
        setVerifiedMistakeIds(res.passedMistakeIds || []);
        setStatusMessage(res.message);
        return res;
      }
    } catch (err) {
      setStatusMessage('Verification request failed. Check server connection.');
    } finally {
      setIsVerifying(false);
    }
    return null;
  };

  const handleSaveDraft = async () => {
    if (!topic) return;
    setIsSaving(true);
    try {
      await ApiService.saveDraft(topic.slug, userCode);
      setStatusMessage('Draft successfully persisted to MongoDB (lavanyanethala73_db_user).');
      setTimeout(() => setStatusMessage(''), 3000);
    } catch (err) {
      setStatusMessage('Failed to persist draft.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetToStarter = () => {
    if (!topic) return;
    if (window.confirm('Reset code back to the initial deliberate mistakes?')) {
      setUserCode(topic.starterCodeWithMistakes || '');
      setVerifiedMistakeIds([]);
      setStatusMessage('Code reset back to initial deliberate mistakes.');
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh] text-cyan-400 font-mono text-xs gap-3">
        <Sparkles className="w-5 h-5 animate-spin" />
        <span>Loading Practice Studio Module from MongoDB...</span>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <p className="text-rose-400 font-mono text-sm">Topic module not found.</p>
        <button
          onClick={onBackToDashboard}
          className="px-4 py-2 rounded-xl bg-[#0E131B] border border-slate-800 text-white font-mono text-xs"
        >
          &larr; Return to Dashboard
        </button>
      </div>
    );
  }

  const mistakes = topic.mistakesChecklist || [];
  const isCompleted = mistakes.length > 0 && verifiedMistakeIds.length === mistakes.length;

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-12 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 1. Studio Navigation Header */}
      <div className="h-14 px-4 rounded-2xl bg-[#0E131B]/90 border border-slate-800/80 backdrop-blur-md flex items-center justify-between shrink-0 text-xs font-mono select-none">
        
        {/* Left: Back button & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-800 bg-[#080C12] text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <span className="text-slate-600 hidden sm:inline">/</span>

          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider hidden sm:inline ${
            topic.category === 'html'
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
              : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
          }`}>
            {topic.category} // {topic.topic}
          </span>

          <h2 className="font-bold text-sm sm:text-base text-white truncate max-w-[200px] sm:max-w-md">
            {topic.title}
          </h2>
        </div>

        {/* Right: Verification Progress Badge */}
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-xs font-bold ${
            isCompleted
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
              : 'bg-[#080C12] border-slate-800 text-cyan-300'
          }`}>
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>ALL MISTAKES FIXED</span>
              </>
            ) : (
              <>
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>{verifiedMistakeIds.length} / {mistakes.length} CHECKS PASSED</span>
              </>
            )}
          </div>
        </div>

      </div>

      {/* Status Alert Banner if present */}
      {statusMessage && (
        <div className="p-3 rounded-xl bg-[#080C12] border border-cyan-500/30 text-xs font-mono text-cyan-300 flex items-center justify-between animate-in fade-in duration-200">
          <span>{statusMessage}</span>
          <button
            onClick={() => setStatusMessage('')}
            className="text-slate-500 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* 2. Dual-Pane Layout: Left (Reference Comparator) & Right (Code Mistake Editor) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[550px]">
        {/* Left Pane: Topic Practice & Reference Templates */}
        <TemplateComparator
          topic={topic}
          className="h-full min-h-[500px]"
        />

        {/* Right Pane: Mistake-Laden Code & Live Practice Editor */}
        <CodeMistakeEditor
          topic={topic}
          userCode={userCode}
          onCodeChange={setUserCode}
          onVerify={handleVerify}
          onSave={handleSaveDraft}
          onReset={handleResetToStarter}
          verifiedMistakeIds={verifiedMistakeIds}
          isVerifying={isVerifying}
          isSaving={isSaving}
          className="h-full min-h-[500px]"
        />
      </div>

      {/* 3. Below Studio: RAG + LLM AI Assistance Panel */}
      <AiRagAssistant
        topic={topic}
        userCode={userCode}
        verifiedMistakeIds={verifiedMistakeIds}
      />

    </div>
  );
}
