import React, { useState } from 'react';
import {
  Sparkles,
  X,
  ArrowRight,
  BookOpen,
  Terminal,
  Zap,
  CheckCircle2,
  Code2,
  Lightbulb,
  Layers
} from 'lucide-react';
import { StudioService } from '../services/studioService';

const POPULAR_CLASS_TOPICS = [
  {
    title: 'CSS Flexbox Navigation Bar with Dropdown',
    category: 'CSS Flexbox',
    notes: 'Covered display: flex, justify-content: space-between, align-items: center, and hover dropdown.'
  },
  {
    title: 'CSS Grid Responsive 3-Column Portfolio Cards',
    category: 'CSS Grid',
    notes: 'Covered grid-template-columns: repeat(3, 1fr), gap: 16px, and grid-column: span 2.'
  },
  {
    title: 'Position Sticky Header with Glassmorphism',
    category: 'CSS Positioning',
    notes: 'Covered position: sticky, top: 0, backdrop-filter: blur, and z-index 50.'
  },
  {
    title: 'CSS Box Model & Border-Box Sizing Pitfalls',
    category: 'CSS Box Model',
    notes: 'Covered box-sizing: border-box, padding overflow blowout, and margin collapse.'
  },
  {
    title: 'CSS Keyframe Animation: Glowing Pulse Indicator',
    category: 'CSS Animations',
    notes: 'Covered @keyframes pulse, animation: pulse 2s infinite, and transform: scale.'
  },
  {
    title: 'Semantic HTML5 Accessible Article Layout',
    category: 'HTML5 Semantics',
    notes: 'Covered <main>, <article>, <section>, <header>, <footer> and aria-label attributes.'
  }
];

export default function AiTopicTemplateModal({ isOpen, onClose, onTemplateCreated, initialTopic = '', isDark = true }) {
  const [topicTitle, setTopicTitle] = useState(initialTopic || '');
  const [classNotes, setClassNotes] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [isGenerating, setIsGenerating] = useState(false);
  const [stepPhase, setStepPhase] = useState(0);

  React.useEffect(() => {
    if (initialTopic) {
      setTopicTitle(initialTopic);
    }
  }, [initialTopic, isOpen]);

  if (!isOpen) return null;

  const handleSelectSuggestion = (topic) => {
    setTopicTitle(topic.title);
    setClassNotes(topic.notes);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topicTitle.trim()) return;

    setIsGenerating(true);
    setStepPhase(1);

    // Dynamic simulated synthesis progression
    setTimeout(() => setStepPhase(2), 500);
    setTimeout(() => setStepPhase(3), 1000);

    setTimeout(async () => {
      try {
        const newItem = await StudioService.generateTemplateFromTopic(
          topicTitle.trim(),
          classNotes.trim(),
          difficulty
        );
        setIsGenerating(false);
        setStepPhase(0);
        onClose();
        if (onTemplateCreated) {
          onTemplateCreated(newItem);
        }
      } catch (err) {
        console.error('Failed to generate template:', err);
        setIsGenerating(false);
        setStepPhase(0);
      }
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className={`w-full max-w-2xl rounded-[10px] border shadow-2xl overflow-hidden relative ${
        isDark ? 'border-white/10 bg-[#141414] text-white' : 'border-black/10 bg-white text-neutral-900'
      }`}>
        
        {/* Top Header */}
        <div className={`px-6 py-5 border-b flex items-center justify-between gap-4 ${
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
                <h3 className={`font-serif text-lg font-normal tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                  AI Class Topic Studio
                </h3>
                <span className="text-[10px] font-sans font-semibold px-2.5 py-0.5 rounded-full bg-[#bdf4c6] text-black shrink-0">
                  SYNTHESIZER
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                Enter the topic taught in class today — AI Studio instantly designs a practice challenge with starter code &amp; automated checks!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={isGenerating}
            className={`p-1.5 rounded-full border transition-all cursor-pointer shrink-0 ${
              isDark ? 'border-white/10 hover:bg-[#1e1e1e] text-neutral-400 hover:text-white' : 'border-black/10 hover:bg-[#f0eeea] text-neutral-600 hover:text-black'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleGenerate} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">

          {/* Input 1: Today's Class Topic Title */}
          <div>
            <label className="text-xs font-mono uppercase tracking-wider font-bold text-[#8F7CE4] mb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Today's Class Topic Title *</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. CSS Flexbox Navigation Bar, CSS Grid Photo Gallery, Position Sticky Header..."
              value={topicTitle}
              onChange={(e) => setTopicTitle(e.target.value)}
              className={`w-full text-sm font-medium px-4 py-3 rounded-xl border transition-all focus:outline-none ${
                isDark
                  ? 'bg-[#19191E] border-[#D3E9E9]/20 text-[#DEEEEE] placeholder:text-[#D3E9E9]/40 focus:border-[#8F7CE4] focus:shadow-[0_0_15px_rgba(143,124,228,0.25)]'
                  : 'bg-[#DEEEEE]/40 border-[#D3E9E9] text-[#212127] placeholder:text-[#212127]/40 focus:border-[#8F7CE4]'
              }`}
            />
          </div>

          {/* Quick Click Suggestions */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-[11px] font-mono uppercase tracking-wider flex items-center gap-1 ${
                isDark ? 'text-[#D3E9E9]/60' : 'text-[#212127]/60'
              }`}>
                <Lightbulb className="w-3 h-3 text-[#8F7CE4]" />
                <span>Or select a topic from today's lecture syllabus:</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {POPULAR_CLASS_TOPICS.map((topic, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(topic)}
                  className={`p-2.5 rounded-xl border text-left transition-all duration-200 hover:scale-[1.015] active:scale-[0.985] cursor-pointer flex flex-col justify-between ${
                    topicTitle === topic.title
                      ? 'bg-[#8F7CE4]/15 border-[#8F7CE4] text-[#8F7CE4] shadow-xs'
                      : isDark
                        ? 'bg-[#19191E] border-[#D3E9E9]/20 text-[#D3E9E9] hover:text-white'
                        : 'bg-[#DEEEEE]/30 border-[#D3E9E9] text-[#212127] hover:border-[#8F7CE4]'
                  }`}
                >
                  <div className="text-xs font-bold truncate">{topic.title}</div>
                  <div className="text-[10px] font-mono text-[#8F7CE4] mt-1">{topic.category}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Input 2: Optional Class Notes / Instructions */}
          <div>
            <label className={`text-xs font-mono uppercase tracking-wider font-bold mb-1.5 flex items-center gap-1.5 ${
              isDark ? 'text-[#D3E9E9]/70' : 'text-[#212127]/70'
            }`}>
              <Terminal className="w-3.5 h-3.5 text-[#8F7CE4]" />
              <span>Key Concepts / Teacher's Rules Covered in Class (Optional)</span>
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Teacher asked to use display: flex, justify-content: space-between, and align-items: center..."
              value={classNotes}
              onChange={(e) => setClassNotes(e.target.value)}
              className={`w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border transition-all focus:outline-none ${
                isDark
                  ? 'bg-[#19191E] border-[#D3E9E9]/20 text-[#DEEEEE] placeholder:text-[#D3E9E9]/40 focus:border-[#8F7CE4]'
                  : 'bg-[#DEEEEE]/40 border-[#D3E9E9] text-[#212127] placeholder:text-[#212127]/40 focus:border-[#8F7CE4]'
              }`}
            />
          </div>

          {/* Difficulty Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className={`text-xs font-mono font-bold uppercase tracking-wider ${
              isDark ? 'text-[#D3E9E9]/70' : 'text-[#212127]/70'
            }`}>
              Practice Difficulty:
            </span>
            <div className="flex items-center gap-2">
              {['Easy', 'Medium', 'Hard'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition-all duration-200 cursor-pointer ${
                    difficulty === lvl
                      ? 'bg-[#8F7CE4] text-white border-[#8F7CE4] shadow-xs'
                      : isDark
                        ? 'bg-[#19191E] border-[#D3E9E9]/20 text-[#D3E9E9] hover:text-white'
                        : 'bg-[#DEEEEE]/40 border-[#D3E9E9] text-[#212127] hover:border-[#8F7CE4]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Generation Progress Indicator */}
          {isGenerating && (
            <div className={`p-4 rounded-xl border space-y-2 animate-in fade-in duration-200 ${
              isDark ? 'bg-[#19191E] border-[#8F7CE4]/30' : 'bg-[#DEEEEE]/50 border-[#8F7CE4]/40'
            }`}>
              <div className="flex items-center justify-between text-xs font-mono text-[#8F7CE4]">
                <span className="flex items-center gap-2 font-bold">
                  <Sparkles className="w-4 h-4 animate-spin text-[#8F7CE4]" />
                  <span>Synthesizing Practice Template...</span>
                </span>
                <span>{stepPhase === 1 ? '35%' : stepPhase === 2 ? '70%' : '100%'}</span>
              </div>

              <div className={`w-full h-1.5 rounded-full overflow-hidden ${
                isDark ? 'bg-[#2B2B34]' : 'bg-[#D3E9E9]'
              }`}>
                <div
                  className="h-full bg-[#8F7CE4] transition-all duration-300"
                  style={{ width: `${stepPhase * 33.3}%` }}
                />
              </div>

              <div className={`text-[11px] font-mono ${isDark ? 'text-[#D3E9E9]/70' : 'text-[#212127]/70'}`}>
                {stepPhase === 1 && '› Analyzing class topic AST semantics & HTML structure...'}
                {stepPhase === 2 && '› Embedding intentional layout hazards & starter code...'}
                {stepPhase === 3 && '› Compiling verification rules & launching workspace...'}
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className={`pt-3 border-t flex flex-wrap items-center justify-end gap-3 ${
            isDark ? 'border-white/10' : 'border-black/10'
          }`}>
            <button
              type="button"
              onClick={onClose}
              disabled={isGenerating}
              className={`px-5 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                isDark ? 'border-white/10 text-neutral-300 hover:bg-[#1e1e1e]' : 'border-black/10 hover:bg-[#f0eeea] text-neutral-700'
              }`}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isGenerating || !topicTitle.trim()}
              className="button-primary-1 px-5 py-2 rounded-full text-xs font-sans font-semibold cursor-pointer disabled:opacity-50 flex items-center gap-2 bg-[#bdf4c6] text-black hover:bg-black hover:text-white transition-all shadow-xs"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Design Template &amp; Start Practice</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
