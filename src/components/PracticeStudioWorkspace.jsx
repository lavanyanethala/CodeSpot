import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Play,
  CheckCircle2,
  Clock,
  Zap,
  Target,
  ChevronDown,
  Code2,
  X,
  Image as ImageIcon,
  AlertTriangle,
  Sparkles,
  Send,
  RefreshCw,
  ArrowUpRight
} from 'lucide-react';
import { FRONTEND_TEMPLATES } from '../data/frontendTemplatesData';
import { StudioService } from '../services/studioService';
import {
  evaluateRule
} from '../utils/formatHtmlCss';
import {
  analyzeCodeMistakes,
  buildLocalLineAssistance
} from '../utils/codeMistakeAnalyzer';
import VsCodeEditor from './VsCodeEditor';

export default function PracticeStudioWorkspace({
  itemId,
  onTemplateChange,
  onProgressUpdate
}) {
  const customTemplates = useMemo(() => {
    void itemId;
    return StudioService.getCustomItems();
  }, [itemId]);
  const allTemplates = useMemo(
    () => [...FRONTEND_TEMPLATES, ...customTemplates],
    [customTemplates]
  );

  const resolveTemplateId = (id, list = allTemplates) => {
    if (!id) return null;
    const direct = list.find(t => t.id === id || t._id === id);
    if (direct) return direct.id || direct._id;
    const lower = String(id).toLowerCase();
    if (lower.includes('table')) return 'html-table-basic';
    if (lower.includes('form')) return 'html-form-basic';
    if (lower.includes('transform') || lower.includes('modal') || lower.includes('position')) return 'css-transform-basic';
    if (lower.includes('flex') || lower.includes('css')) return 'css-flex-basic';
    if (lower.includes('bootstrap') || lower.includes('grid')) return 'bs-grid-basic';
    return list[0]?.id || 'html-table-basic';
  };

  // 1. Category Options Above: 'HTML' | 'CSS' | 'BOOTSTRAP' (+ 'CUSTOM' when present)
  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (itemId) {
      const mapped = resolveTemplateId(itemId, [...FRONTEND_TEMPLATES, ...StudioService.getCustomItems()]);
      const match = [...FRONTEND_TEMPLATES, ...StudioService.getCustomItems()].find(
        t => t.id === (mapped || itemId) || t._id === (mapped || itemId)
      );
      if (match) return match.category;
      if (String(itemId).toLowerCase().includes('bootstrap')) return 'BOOTSTRAP';
      if (String(itemId).toLowerCase().includes('css')) return 'CSS';
    }
    return 'HTML';
  });

  // Filtered subtopics for current active category
  const subtopicsForCategory = useMemo(() => {
    return allTemplates.filter(t => t.category === selectedCategory);
  }, [allTemplates, selectedCategory]);

  // 2. Subtopic Dropdown State
  const [selectedSubtopicId, setSelectedSubtopicId] = useState(() => {
    const initialList = [...FRONTEND_TEMPLATES, ...StudioService.getCustomItems()];
    if (itemId) {
      const mapped = resolveTemplateId(itemId, initialList);
      const match = initialList.find(t => t.id === (mapped || itemId) || t._id === (mapped || itemId));
      if (match) return match.id || match._id;
    }
    const firstForCat = initialList.find(t => t.category === 'HTML');
    return firstForCat ? firstForCat.id : initialList[0].id;
  });
  const [isTemplateMenuOpen, setIsTemplateMenuOpen] = useState(false);
  const templateMenuRef = useRef(null);

  useEffect(() => {
    if (!isTemplateMenuOpen) return;
    const handleOutside = (e) => {
      if (templateMenuRef.current && !templateMenuRef.current.contains(e.target)) {
        setIsTemplateMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsTemplateMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isTemplateMenuOpen]);

  // Keep template synchronized if itemId prop changes
  useEffect(() => {
    if (!itemId) return;
    const mapped = resolveTemplateId(itemId, allTemplates);
    if (mapped) {
      const match = allTemplates.find(t => t.id === mapped || t._id === mapped);
      if (match) {
        setSelectedCategory(match.category);
        setSelectedSubtopicId(match.id || match._id);
      }
    }
  }, [itemId, allTemplates]);

  // Active template object
  const activeTemplate = useMemo(() => {
    const found = allTemplates.find(t => t.id === selectedSubtopicId || t._id === selectedSubtopicId);
    return found || subtopicsForCategory[0] || allTemplates[0];
  }, [allTemplates, selectedSubtopicId, subtopicsForCategory]);

  // 3. Code & Verification State
  const [code, setCode] = useState(() => {
    const templateId = activeTemplate.id || activeTemplate._id;
    const saved = StudioService.getDraft(templateId);
    return saved !== null ? saved : activeTemplate.starterCode;
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [allPassed, setAllPassed] = useState(false);
  const [ruleResults, setRuleResults] = useState([]);
  const [diagnosticsMsg, setDiagnosticsMsg] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerPaused, setIsTimerPaused] = useState(false);
  const [isHelpDrawerOpen, setIsHelpDrawerOpen] = useState(false);
  const [targetViewMode, setTargetViewMode] = useState('preview'); // 'preview' | 'image'
  const [highlightMistakes, setHighlightMistakes] = useState(true);
  const [aiGuideData, setAiGuideData] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [jumpRequest, setJumpRequest] = useState(null);

  const saveTimerRef = useRef(null);

  useEffect(() => {
    if (!isHelpDrawerOpen) return undefined;
    const handleDrawerEscape = (e) => {
      if (e.key === 'Escape') setIsHelpDrawerOpen(false);
    };
    document.addEventListener('keydown', handleDrawerEscape);
    return () => document.removeEventListener('keydown', handleDrawerEscape);
  }, [isHelpDrawerOpen]);

  // When activeTemplate changes (via category or dropdown), load saved draft or starter code and evaluate rules
  useEffect(() => {
    const templateId = activeTemplate.id || activeTemplate._id;
    const saved = StudioService.getDraft(templateId);
    const isPureHtmlTemplate =
      activeTemplate.category === 'HTML' &&
      !/<style\b|style\s*=/i.test(activeTemplate.starterCode || '');
    const isStaleCssDraft =
      isPureHtmlTemplate &&
      typeof saved === 'string' &&
      /<style\b|\.html-sheet|\.syllabus-wrap|\.sem-page|background:#212127/i.test(saved);
    const initialCode = saved !== null && !isStaleCssDraft ? saved : activeTemplate.starterCode;
    setCode(initialCode);
    const initialRules = (activeTemplate.expectedRules || []).map(r => ({
      ...r,
      passed: evaluateRule(r, initialCode)
    }));
    setRuleResults(initialRules);
    setAllPassed(initialRules.length > 0 && initialRules.every(r => r.passed));
    setDiagnosticsMsg('');
    setTargetViewMode('preview');
    setAiQuestion('');
  }, [activeTemplate]);

  // When category changes, auto-select first subtopic of that category
  const handleCategoryChange = (newCat) => {
    setSelectedCategory(newCat);
    const firstSub = allTemplates.find(t => t.category === newCat);
    if (firstSub) {
      const nextId = firstSub.id || firstSub._id;
      setSelectedSubtopicId(nextId);
      onTemplateChange?.(nextId);
    }
  };

  // Stopwatch timer
  useEffect(() => {
    if (isTimerPaused || allPassed) return;
    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerPaused, allPassed]);

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  // Code change handler
  const handleCodeChange = (newCode) => {
    setCode(newCode);

    // Live evaluate rules as student types
    const updatedRules = (activeTemplate.expectedRules || []).map(r => ({
      ...r,
      passed: evaluateRule(r, newCode)
    }));
    setRuleResults(updatedRules);

    const isFullySolved = updatedRules.length > 0 && updatedRules.every(r => r.passed);
    setAllPassed(isFullySolved);

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    const templateId = activeTemplate.id || activeTemplate._id;
    saveTimerRef.current = setTimeout(async () => {
      try {
        await StudioService.saveDraft(templateId, newCode);
      } catch {}
    }, 1000);
  };

  // Run & Verify
  const handleRunVerify = async () => {
    setIsVerifying(true);
    try {
      const updatedRules = (activeTemplate.expectedRules || []).map(r => ({
        ...r,
        passed: evaluateRule(r, code)
      }));
      setRuleResults(updatedRules);

      const syntaxCheck = analyzeCodeMistakes(code, activeTemplate, updatedRules);
      const syntaxErrors = syntaxCheck.mistakes.filter(m => m.severity === 'error');
      const rulesPassed = updatedRules.length > 0 && updatedRules.every(r => r.passed);
      const passed = rulesPassed && syntaxErrors.length === 0;
      setAllPassed(passed);

      const templateId = activeTemplate.id || activeTemplate._id;
      await StudioService.saveDraft(templateId, code);
      await StudioService.recordAttempt(templateId, passed, code, activeTemplate);
      if (onProgressUpdate) onProgressUpdate();

      if (passed) {
        setDiagnosticsMsg('All tags, CSS properties, and target rules match cleanly.');
      } else {
        const pending = updatedRules.filter(r => !r.passed).length;
        const syntaxNote = syntaxErrors.length > 0 ? ` and ${syntaxErrors.length} syntax issue(s)` : '';
        setDiagnosticsMsg(`${pending} target fix(es)${syntaxNote} detected — open AI Assistance for line-by-line guidance.`);
      }
    } finally {
      setIsVerifying(false);
    }
  };

  // Reset starter code
  const handleResetCode = () => {
    if (window.confirm('Reset code to the original starter template? Your current edits will be cleared.')) {
      const templateId = activeTemplate.id || activeTemplate._id;
      StudioService.clearDraft(templateId);
      setCode(activeTemplate.starterCode);
      setAllPassed(false);
      const initialRules = (activeTemplate.expectedRules || []).map(r => ({
        ...r,
        passed: evaluateRule(r, activeTemplate.starterCode)
      }));
      setRuleResults(initialRules);
      setDiagnosticsMsg('');
    }
  };

  // Copy code
  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
  };

  // Generate sandboxed iframe document (handles full <html> documents + snippet fragments)
  const getIframeDoc = (srcCode) => {
    const raw = String(srcCode || '');
    const isFullDocument = /<!doctype\s+html|<html[\s>]/i.test(raw);
    const hasOwnBootstrap = /<link[^>]*bootstrap/i.test(raw);
    const usesBootstrapClasses =
      activeTemplate?.category === 'BOOTSTRAP' ||
      activeTemplate?.track === 'Bootstrap 5' ||
      /\b(?:container-fluid|navbar-brand|form-floating|form-control|form-select|form-check-input|carousel-inner|col-(?:sm|md|lg|xl|xxl)?-\d+)\b/i.test(raw);
    const shouldInjectBootstrap =
      !hasOwnBootstrap &&
      !activeTemplate?.requiresExplicitBootstrapCdn &&
      usesBootstrapClasses;

    const bootstrapLink = shouldInjectBootstrap
      ? '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">'
      : '';
    const bootstrapScript =
      (hasOwnBootstrap || shouldInjectBootstrap) && /\b(?:carousel|data-bs-)\b/i.test(raw)
        ? '<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>'
        : '';

    const isPureHtmlDoc =
      !/<style[\s>]/i.test(raw) &&
      !usesBootstrapClasses &&
      !/style\s*=/i.test(raw);
    const pureHtmlDefaults = isPureHtmlDoc
      ? `
        :where(h1) { font-size: 22px; margin: 0 0 8px 0; color: #0f172a; }
        :where(h2) { font-size: 17px; margin: 10px 0 6px 0; color: #0f172a; }
        :where(h3) { font-size: 15px; margin: 8px 0 6px 0; color: #0f172a; }
        :where(h4, h5, h6) { margin: 6px 0 4px 0; color: #334155; }
        :where(p) { font-size: 13px; line-height: 1.55; margin: 0 0 10px 0; color: #334155; }
        :where(header) { display: block; padding: 10px 14px; margin-bottom: 10px; background: #f8fafc; border-bottom: 2px solid #cbd5e1; border-radius: 8px; }
        :where(nav) { display: block; font-size: 13px; padding: 7px 12px; margin-bottom: 10px; background: #eff6ff; border-radius: 8px; }
        :where(main, section, article) { display: block; padding: 11px 14px; margin-bottom: 10px; border: 1px solid #e2e8f0; border-radius: 10px; background: #ffffff; }
        :where(aside) { display: block; padding: 10px 12px; margin-bottom: 10px; background: #f8fafc; border-left: 3px solid #3b66ff; border-radius: 6px; }
        :where(footer) { display: block; padding: 8px 12px; margin-top: 8px; background: #f1f5f9; border-radius: 6px; font-size: 12px; color: #475569; }
        :where(form) { display: block; padding: 12px 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #f8fafc; }
        :where(label) { font-size: 12.5px; color: #475569; }
        :where(label[for]) { font-weight: 600; color: #0f172a; }
        :where(a[href]) { color: #2563eb; font-weight: 500; text-decoration: underline; }
        :where(a:not([href])) { color: #64748b; text-decoration: none; cursor: default; }
        :where(hr) { border: 0; border-top: 1px solid #e2e8f0; margin: 12px 0; }
        :where(img) { display: block; max-width: 100%; border-radius: 8px; margin: 8px 0; }
        :where(table) { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
        :where(caption) { caption-side: top; text-align: left; font-size: 14px; font-weight: 700; color: #0f172a; padding-bottom: 8px; }
        :where(th, td) { padding: 8px 10px; text-align: left; }
        :where(th) { background: #f1f5f9; font-weight: 700; color: #0f172a; }
        :where(tfoot td, tfoot th) { background: #eff6ff; color: #1e3a8a; font-weight: 700; }
        :where(table[border="1"] th, table[border="1"] td) { border: 1px solid #cbd5e1; }
        :where(fieldset) { border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px 14px; margin: 0 0 12px 0; background: #ffffff; }
        :where(legend) { padding: 0 6px; font-size: 12px; font-weight: 700; color: #3b66ff; }
        :where(input:not([type="radio"]):not([type="checkbox"]), select, textarea) { width: 100%; max-width: 360px; box-sizing: border-box; padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-family: inherit; font-size: 13px; margin-top: 4px; background: #ffffff; }
        :where(button) { padding: 8px 16px; border: none; border-radius: 8px; background: #0f172a; color: #ffffff; font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }
      `
      : '';

    const baseHead = `
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${bootstrapLink}
      <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap" rel="stylesheet">
      <style>
        :where(body) {
          margin: 0;
          padding: 16px;
          font-family: 'Ubuntu', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #FFFFFF;
          color: #111827;
        }${pureHtmlDefaults}
      </style>`;

    if (isFullDocument) {
      let doc = raw;
      if (/<head[^>]*>/i.test(doc)) {
        doc = doc.replace(/<head[^>]*>/i, (m) => `${m}\n${baseHead}`);
      } else if (/<body[^>]*>/i.test(doc)) {
        doc = doc.replace(/<body[^>]*>/i, (m) => `<head>${baseHead}</head>\n${m}`);
      }
      if (bootstrapScript && /<\/body>/i.test(doc)) {
        doc = doc.replace(/<\/body>/i, `${bootstrapScript}\n</body>`);
      }
      return doc;
    }

    return `
      <!DOCTYPE html>
      <html class="light">
        <head>
          <meta charset="UTF-8">
          ${baseHead}
        </head>
        <body>
          ${raw}
          ${bootstrapScript}
        </body>
      </html>
    `;
  };

  const mistakeAnalysis = useMemo(
    () => analyzeCodeMistakes(code, activeTemplate, ruleResults),
    [code, activeTemplate, ruleResults]
  );

  const localAiGuide = useMemo(
    () => buildLocalLineAssistance(code, activeTemplate, mistakeAnalysis),
    [code, activeTemplate, mistakeAnalysis]
  );

  const activeTemplateId = activeTemplate.id || activeTemplate._id;
  const isLiveAiFresh =
    aiGuideData &&
    aiGuideData.templateId === activeTemplateId &&
    aiGuideData.codeSnapshot === code;
  const activeAiGuide = isLiveAiFresh ? aiGuideData : localAiGuide;

  const requestAiAssistance = async (questionText = aiQuestion) => {
    setIsAiLoading(true);
    try {
      const result = await StudioService.getLineAiAssistance({
        template: activeTemplate,
        userCode: code,
        analysis: mistakeAnalysis,
        question: questionText
      });
      setAiGuideData({
        ...result,
        templateId: activeTemplateId,
        codeSnapshot: code
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleToggleAiDrawer = () => {
    const nextOpen = !isHelpDrawerOpen;
    setIsHelpDrawerOpen(nextOpen);
    if (nextOpen && !isLiveAiFresh) {
      requestAiAssistance('');
    }
  };

  const handleJumpToEditorLine = (lineNum) => {
    setJumpRequest({ line: lineNum, col: 1, ts: Date.now() });
    setIsHelpDrawerOpen(false);
  };

  const codeLines = code.split('\n');
  const activeMistakeCount = mistakeAnalysis.counts.total;
  const hasSolvedAll = allPassed && activeMistakeCount === 0;

  const difficultyKey = String(activeTemplate.difficulty || 'Basic').toLowerCase();
  const difficultyBadgeClass = {
    basic: 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]',
    easy: 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]',
    beginner: 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]',
    medium: 'bg-[#FFF7EC] text-[#D97706] border-[#FFE4C4]',
    intermediate: 'bg-[#FFF7EC] text-[#D97706] border-[#FFE4C4]',
    hard: 'bg-[#FFF1EE] text-[#FF6B4A] border-[#FFD9D0]',
  }[difficultyKey] || 'bg-slate-100 text-slate-700 border-slate-200';

  const detectedPalette = Array.isArray(activeTemplate.detectedColors)
    ? activeTemplate.detectedColors.slice(0, 5)
    : [];

  return (
    <div className="flex-1 flex flex-col overflow-hidden z-10 relative">

      {/* ======================================================== */}
      {/* TECHNOLOGY (HTML, CSS, BOOTSTRAP, CUSTOM) & CONTROLS     */}
      {/* ======================================================== */}
      <section className="bg-white border-b border-slate-100 shrink-0">
        <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Left: Category Options */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mr-0.5">
              Track
            </span>

            <div className="h-9 inline-flex items-center gap-1 p-1 rounded-full border bg-[#F7F8FC] border-slate-200/80">
              {['HTML', 'CSS', 'BOOTSTRAP', ...(customTemplates.length > 0 ? ['CUSTOM'] : [])].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`h-7 px-3.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center ${
                    selectedCategory === cat
                      ? 'bg-[#3B66FF] text-white shadow-[0_4px_12px_rgba(59,102,255,0.28)]'
                      : 'text-slate-600 hover:text-[#111827]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Subtopics Dropdown, Difficulty, Timer & Rules */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5 flex-1 lg:max-w-3xl lg:justify-end min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap hidden sm:inline">
              Template
            </span>

            <div ref={templateMenuRef} className="relative h-9 flex items-center flex-1 min-w-[200px] sm:max-w-sm">
              <button
                type="button"
                onClick={() => setIsTemplateMenuOpen(prev => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isTemplateMenuOpen}
                className="w-full h-9 px-3.5 rounded-full text-xs font-medium border bg-[#F7F8FC] border-slate-200 text-slate-900 hover:border-[#3B66FF]/50 transition-colors cursor-pointer flex items-center justify-between gap-2 text-left focus:outline-none"
              >
                <span className="truncate">
                  {activeTemplate.subtopic} ({activeTemplate.difficulty || 'Easy'})
                </span>
                <ChevronDown className={`w-3.5 h-3.5 shrink-0 text-slate-600 opacity-65 transition-transform duration-150 ${
                  isTemplateMenuOpen ? 'rotate-180' : ''
                }`} />
              </button>

              {isTemplateMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Select Practice Template"
                  className="animate-soft-fade-up absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-2xl border p-1.5 max-h-72 overflow-y-auto bg-white border-slate-200/80 shadow-[0_16px_36px_rgba(15,23,42,0.12)]"
                >
                  {subtopicsForCategory.map((sub) => {
                    const subId = sub.id || sub._id;
                    const isSelected = subId === (activeTemplate.id || activeTemplate._id);
                    return (
                      <button
                        key={subId}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setSelectedSubtopicId(subId);
                          setIsTemplateMenuOpen(false);
                          onTemplateChange?.(subId);
                        }}
                        className={`w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#EEF2FF] text-[#3B66FF] font-semibold'
                            : 'text-slate-700 hover:bg-[#F7F8FC]'
                        }`}
                      >
                        <span className="truncate">{sub.subtopic}</span>
                        <span className={`text-[10px] font-mono shrink-0 px-2 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-[#3B66FF] text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {sub.difficulty}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Difficulty Chip */}
            <span className={`h-9 inline-flex items-center text-[10px] font-semibold uppercase tracking-wider px-3 rounded-full border shrink-0 ${difficultyBadgeClass}`}>
              {activeTemplate.difficulty || 'Easy'}
            </span>

            {/* Session Timer */}
            <button
              type="button"
              onClick={() => setIsTimerPaused(prev => !prev)}
              className="h-9 flex items-center gap-1.5 px-3.5 rounded-full border bg-[#F7F8FC] border-slate-200 text-slate-700 hover:border-[#3B66FF]/40 font-mono text-xs cursor-pointer transition-colors shrink-0"
              title={isTimerPaused ? 'Resume Timer' : 'Pause Timer'}
            >
              <Clock className={`w-3.5 h-3.5 ${isTimerPaused ? 'opacity-40' : 'text-[#3B66FF]'}`} />
              <span className="tabular-nums">{formatTimer(elapsedSeconds)}</span>
            </button>

            {/* AI Assistance Button */}
            <button
              type="button"
              onClick={handleToggleAiDrawer}
              aria-expanded={isHelpDrawerOpen}
              className={`h-9 inline-flex items-center gap-1.5 px-3.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                hasSolvedAll
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100/70'
                  : 'bg-[#EEF2FF] border-[#DCE4FF] text-[#3B66FF] hover:border-[#3B66FF]/60 hover:bg-[#E2E8FF]'
              }`}
              title="Line-by-Line AI Assistance"
            >
              <Sparkles className={`w-3.5 h-3.5 ${hasSolvedAll ? 'text-emerald-500' : 'text-[#3B66FF]'}`} />
              <span>AI Assistance</span>
              <span className="font-mono text-[10px] opacity-85 tabular-nums">
                {hasSolvedAll ? 'Solved' : `${activeMistakeCount}`}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SPLIT PANE WORKSPACE:                                    */}
      {/* LEFT: TOP (ERRORLESS TARGET) + BOTTOM (WITH MISTAKES)    */}
      {/* RIGHT: CODE EDITOR WITH TAG & CSS MISTAKE HIGHLIGHTS     */}
      {/* ======================================================== */}
      <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden bg-[#F6F7FB]">
        <div className="max-w-[1440px] mx-auto w-full h-full px-4 sm:px-6 py-4 flex flex-col lg:flex-row gap-4">

          {/* ------------------------------------------------------ */}
          {/* LEFT PANE: EQUAL-HEIGHT DUAL STACKED TEMPLATE DESIGNS  */}
          {/* ------------------------------------------------------ */}
          <section className="w-full lg:w-1/2 min-h-0 min-w-0 flex flex-col lg:grid lg:grid-rows-2 gap-4 lg:overflow-hidden">

            {/* TOP CARD: ERRORLESS TARGET TEMPLATE (ZERO MISTAKES) */}
            <div className="min-h-[260px] lg:min-h-0 min-w-0 flex flex-col rounded-[22px] border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.045)] overflow-hidden">
              {/* Equalized Pane Header (h-11) */}
              <div className="h-11 px-4 border-b border-slate-100 bg-white text-[#111827] flex items-center justify-between gap-2 shrink-0 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-xl bg-[#EEF2FF] text-[#3B66FF] flex items-center justify-center shrink-0">
                    <Target className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-bold tracking-tight text-xs sm:text-[13px] truncate">
                    Target Design
                  </span>

                  {activeTemplate.isCustom && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF] shrink-0">
                      Custom
                    </span>
                  )}

                  {detectedPalette.length > 0 && (
                    <div className="hidden sm:flex items-center gap-1 ml-1 shrink-0" title="Detected Design Palette">
                      {detectedPalette.map((hex, i) => (
                        <span
                          key={`${hex}-${i}`}
                          className="w-2.5 h-2.5 rounded-full border border-slate-200 shadow-xs"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activeTemplate.uploadedImageDataUrl && (
                    <div className="p-0.5 rounded-full border bg-[#F7F8FC] border-slate-200 flex items-center">
                      <button
                        type="button"
                        onClick={() => setTargetViewMode('preview')}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer transition-colors ${
                          targetViewMode === 'preview'
                            ? 'bg-[#3B66FF] text-white'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Generated
                      </button>
                      <button
                        type="button"
                        onClick={() => setTargetViewMode('image')}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer transition-colors ${
                          targetViewMode === 'image'
                            ? 'bg-[#FF6B4A] text-white'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <ImageIcon className="w-2.5 h-2.5" />
                        <span>Uploaded</span>
                      </button>
                    </div>
                  )}

                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider border bg-emerald-50 text-emerald-700 border-emerald-200 whitespace-nowrap">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>No Mistakes</span>
                  </span>
                </div>
              </div>

              {/* Errorless Target Preview or Uploaded Screenshot */}
              {targetViewMode === 'image' && activeTemplate.uploadedImageDataUrl ? (
                <div className="flex-1 min-h-0 p-2.5 overflow-auto flex items-center justify-center bg-[#F7F8FC]">
                  <img
                    src={activeTemplate.uploadedImageDataUrl}
                    alt={activeTemplate.title || 'Uploaded template design'}
                    className="max-h-full max-w-full object-contain rounded-[14px] border border-slate-200/70 shadow-xs"
                  />
                </div>
              ) : (
                <div className="flex-1 min-h-0 p-2.5 overflow-hidden flex flex-col bg-[#F7F8FC]">
                  <iframe
                    title="Target Reference Preview"
                    srcDoc={getIframeDoc(activeTemplate.errorlessHtml || activeTemplate.targetHtml || '')}
                    className="w-full flex-1 rounded-[14px] border border-slate-200/70 bg-white shadow-xs"
                    sandbox="allow-scripts"
                  />
                </div>
              )}
            </div>

            {/* BOTTOM CARD: BROKEN TEMPLATE LIVE PREVIEW (FIX VIA CODE ON RIGHT) */}
            <div
              className={`min-h-[280px] lg:min-h-0 min-w-0 flex flex-col rounded-[22px] border overflow-hidden transition-colors duration-200 ${
                hasSolvedAll
                  ? 'bg-white border-emerald-500/45 shadow-[0_10px_30px_rgba(16,185,129,0.08)]'
                  : 'bg-white border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.045)]'
              }`}
            >
              {/* Clean Comparison Status Bar (Zero Red Marks Inside Template Preview) */}
              <div className="h-10 px-4 border-b border-slate-100 bg-white text-[#111827] flex items-center justify-between gap-2 shrink-0 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  {hasSolvedAll ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Matches Top Template</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 whitespace-nowrap">
                      <AlertTriangle className="w-3 h-3 text-amber-500" />
                      <span>Practice View · Not Matched</span>
                    </span>
                  )}
                </div>

                <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap truncate">
                  {hasSolvedAll ? 'Solved cleanly' : 'Compare with Target above & fix code'}
                </span>
              </div>

              {/* Student Live Rendered iframe (clean UI, zero highlight overlays inside template) */}
              <div className="flex-1 min-h-0 p-2.5 overflow-hidden flex flex-col bg-[#F7F8FC]">
                <iframe
                  title="Student Live Preview"
                  srcDoc={getIframeDoc(code)}
                  className="w-full flex-1 rounded-[14px] border border-slate-200/70 bg-white shadow-xs"
                  sandbox="allow-scripts"
                />
              </div>
            </div>

          </section>

          {/* ------------------------------------------------------ */}
          {/* RIGHT PANE: CODE EDITOR WITH MISTAKE HIGHLIGHTING      */}
          {/* ------------------------------------------------------ */}
          <section className="w-full lg:w-1/2 min-h-[460px] lg:min-h-0 min-w-0 flex flex-col rounded-[22px] border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.045)] overflow-hidden">
            {/* Equalized Pane Header (h-11) */}
            <div className="h-11 px-4 border-b border-slate-100 bg-white text-[#111827] flex items-center justify-between gap-2 shrink-0 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-xl bg-[#FFF1EE] text-[#FF6B4A] flex items-center justify-center shrink-0">
                  <Code2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold tracking-tight text-xs sm:text-[13px] truncate">Code Editor</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#F7F8FC] text-slate-500 whitespace-nowrap tabular-nums shrink-0">
                  {codeLines.length} lines
                </span>
              </div>

              {/* Run & Verify Action */}
              <button
                type="button"
                onClick={handleRunVerify}
                disabled={isVerifying}
                className="btn-accent h-8 px-4 text-xs font-semibold tracking-tight cursor-pointer disabled:opacity-50 shrink-0 whitespace-nowrap"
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

            {diagnosticsMsg && (
              <div className={`px-4 py-2 border-b text-xs font-medium flex items-center justify-between gap-2 shrink-0 ${
                hasSolvedAll
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-[#FFF1EE] border-[#FFD9D0] text-[#C24124]'
              }`}>
                <span>{diagnosticsMsg}</span>
                <button
                  type="button"
                  onClick={() => setDiagnosticsMsg('')}
                  className="p-0.5 opacity-70 hover:opacity-100 cursor-pointer shrink-0"
                  aria-label="Dismiss status"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Code Editor with Live Tag/CSS Mistake Highlights */}
            <VsCodeEditor
              code={code}
              onChange={handleCodeChange}
              onReset={handleResetCode}
              onCopy={handleCopyCode}
              title={`${activeTemplate.id || 'index'}.html`}
              mistakes={mistakeAnalysis.mistakes}
              lineMap={mistakeAnalysis.lineMap}
              highlightEnabled={highlightMistakes}
              onToggleHighlight={() => setHighlightMistakes(prev => !prev)}
              allPassed={hasSolvedAll}
              jumpRequest={jumpRequest}
              className="flex-1 min-h-0"
            />
          </section>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. AI ASSISTANCE LINE-BY-LINE COACH DRAWER               */}
      {/* ======================================================== */}
      {isHelpDrawerOpen && typeof document !== 'undefined' && createPortal(
        <>
          <div
            aria-hidden="true"
            onClick={() => setIsHelpDrawerOpen(false)}
            className="fixed inset-0 z-[70] bg-slate-900/25 backdrop-blur-[2px] cursor-pointer"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="AI Assistance Line-by-Line Guide"
            className="animate-drawer-in fixed top-0 right-0 h-full w-full sm:w-[440px] z-[80] border-l bg-white border-slate-100 text-[#111827] shadow-[-16px_0_48px_rgba(15,23,42,0.22)] flex flex-col font-sans"
          >
            {/* Header */}
            <div className="h-14 px-5 border-b border-slate-100 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-xl bg-[#EEF2FF] text-[#3B66FF] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-xs uppercase tracking-wider text-slate-900 truncate">
                    AI Assistance
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">
                    {isAiLoading
                      ? 'Analyzing lines with Gemini...'
                      : activeAiGuide?.sourceEngine === 'gemini'
                        ? 'Gemini Line-by-Line Coach'
                        : 'Live Line Analyzer'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => requestAiAssistance(aiQuestion)}
                  disabled={isAiLoading}
                  title="Refresh AI Line Analysis"
                  className="p-1.5 rounded-full transition-colors cursor-pointer text-slate-500 hover:text-[#3B66FF] hover:bg-[#EEF2FF] disabled:opacity-45"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin text-[#3B66FF]' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsHelpDrawerOpen(false)}
                  aria-label="Close AI Assistance sidebar"
                  className="p-1.5 rounded-full transition-colors cursor-pointer text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 flex-1 overflow-y-auto space-y-4 text-xs leading-relaxed">
              {/* Overall Visual Mismatch Summary */}
              <div
                className={`p-4 rounded-2xl border ${
                  hasSolvedAll
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-[#F5F7FF] border-[#DCE4FF] text-slate-800'
                }`}
              >
                <div className="font-semibold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  {hasSolvedAll ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-800">All Lines Clean</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 text-[#FF6B4A]" />
                      <span className="text-[#1E3A8A]">Why Practice View Mismatches Target</span>
                    </>
                  )}
                </div>
                <p className="text-slate-700 font-medium">{activeAiGuide?.overallSummary}</p>
                {activeAiGuide?.visualMismatchReason && (
                  <p className="text-slate-600 mt-1.5 text-[11px]">{activeAiGuide.visualMismatchReason}</p>
                )}
              </div>

              {/* Ask AI About Any Line */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  requestAiAssistance(aiQuestion);
                }}
                className="space-y-2"
              >
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F7F8FC] p-1.5 pl-3 focus-within:border-[#3B66FF]/60 focus-within:bg-white transition-colors">
                  <input
                    type="text"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    placeholder="Ask AI about any line (e.g. What is wrong on line 19?)"
                    className="flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    disabled={isAiLoading}
                    className="h-7 px-3 rounded-lg bg-[#3B66FF] text-white text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-[#2F56E0] disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    <Send className="w-3 h-3" />
                    <span>Ask</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Explain mistakes line by line',
                    'Why does Top not match Bottom?',
                    'Check my tags & CSS properties'
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setAiQuestion(preset);
                        requestAiAssistance(preset);
                      }}
                      className="px-2.5 py-1 rounded-full border border-slate-200 bg-white hover:border-[#3B66FF]/50 hover:text-[#3B66FF] text-[10px] font-medium text-slate-600 transition-colors cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </form>

              {activeAiGuide?.questionAnswer && (
                <div className="p-3.5 rounded-2xl border bg-[#FFFBF5] border-[#FDE68A] text-slate-800 space-y-1">
                  <span className="font-semibold text-[10px] uppercase tracking-wider text-amber-700 block">
                    AI Answer
                  </span>
                  <p className="text-slate-700">{activeAiGuide.questionAnswer}</p>
                </div>
              )}

              {/* Line-by-Line Mistake Breakdown Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[11px] uppercase tracking-wider text-slate-800">
                    Line-by-Line Mistake Guide ({activeAiGuide?.lineGuides?.length || 0})
                  </span>
                  {isAiLoading && (
                    <span className="text-[10px] font-mono text-[#3B66FF]">Updating AI notes...</span>
                  )}
                </div>

                {(!activeAiGuide?.lineGuides || activeAiGuide.lineGuides.length === 0) ? (
                  <div className="p-4 rounded-2xl border bg-emerald-50 border-emerald-200 text-emerald-900 flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Zero tag, attribute, or CSS property mistakes detected! Click Run &amp; Verify.</span>
                  </div>
                ) : (
                  activeAiGuide.lineGuides.map((guide, idx) => {
                    const isCss = /css/i.test(guide.mistakeType || '');
                    const isTag = /tag|syntax/i.test(guide.mistakeType || '');
                    const badgeStyle = isCss
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : isTag
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]';

                    return (
                      <div
                        key={`${guide.line}-${idx}`}
                        className="p-3.5 rounded-2xl border border-slate-200/80 bg-white shadow-[0_6px_18px_rgba(15,23,42,0.035)] space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold ${badgeStyle}`}>
                            {guide.mistakeType}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleJumpToEditorLine(guide.line)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#19242B] text-white hover:bg-[#3B66FF] text-[10px] font-mono font-semibold transition-colors cursor-pointer shrink-0"
                            title={`Jump to Line ${guide.line} in Code Editor`}
                          >
                            <span>Line {guide.line}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>

                        {guide.brokenCodeSnippet && (
                          <pre className="m-0 px-3 py-2 rounded-xl bg-[#19242B] text-[#E2E8F0] font-mono text-[11px] overflow-x-auto leading-relaxed">
                            <code>{`Ln ${guide.line}: ${guide.brokenCodeSnippet}`}</code>
                          </pre>
                        )}

                        <div className="space-y-1.5 text-[11.5px]">
                          <div>
                            <span className="font-semibold text-slate-900">Mistake on Line {guide.line}: </span>
                            <span className="text-slate-600">{guide.whatIsWrong}</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-[#F7F8FC] border border-slate-100 text-slate-700">
                            <span className="font-semibold text-[#3B66FF]">How to fix: </span>
                            <span>{guide.howToFix}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </aside>
        </>,
        document.body
      )}

    </div>
  );
}
