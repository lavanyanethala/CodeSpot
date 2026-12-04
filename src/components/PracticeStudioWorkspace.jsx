import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import confetti from 'canvas-confetti';
import {
  Play,
  CheckCircle2,
  Clock,
  Target,
  ChevronDown,
  Code2,
  X,
  Image as ImageIcon,
  AlertTriangle,
  Send,
  RefreshCw,
  ArrowUpRight,
  Monitor,
  Tablet,
  Smartphone,
  Sun,
  Moon,
  Lightbulb,
  Trophy,
  ArrowRight,
  Eye
} from 'lucide-react';
import { FRONTEND_TEMPLATES } from '../data/frontendTemplatesData';
import { SYLLABUS_TOPICS } from '../data/syllabusData';
import { StudioService } from '../services/studioService';
import { evaluateRule } from '../utils/formatHtmlCss';
import {
  analyzeCodeMistakes,
  buildLocalLineAssistance,
  applyAutoFixForMistake,
  applyAutoFixAll
} from '../utils/codeMistakeAnalyzer';
import VsCodeEditor from './VsCodeEditor';
import TopicVideoModal from './TopicVideoModal';

const DIFFICULTY_LEVELS = ['Basic', 'Medium', 'Hard'];

function normalizeDifficultyKey(diff) {
  const lower = String(diff || 'Basic').toLowerCase();
  if (lower.includes('hard') || lower.includes('adv')) return 'hard';
  if (lower.includes('med') || lower.includes('inter')) return 'medium';
  return 'basic';
}

function mapTemplateToVideoTopic(template) {
  const topicName = String(template?.topic || template?.subtopic || template?.title || '').toLowerCase();
  let targetId = 2;
  if (topicName.includes('form')) targetId = 3;
  else if (topicName.includes('flex')) targetId = 5;
  else if (topicName.includes('grid') || template?.category === 'BOOTSTRAP') targetId = 6;
  else if (topicName.includes('transform')) targetId = 9;
  else if (topicName.includes('table')) targetId = 2;
  return SYLLABUS_TOPICS.find((t) => t.id === targetId) || SYLLABUS_TOPICS[0];
}

export default function PracticeStudioWorkspace({
  itemId,
  metrics = null,
  onTemplateChange,
  onProgressUpdate
}) {
  const [workspaceTheme, setWorkspaceTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('codespot_ui_workspace_theme') || 'light';
    }
    return 'light';
  });
  const isDark = workspaceTheme === 'dark';

  const toggleWorkspaceTheme = () => {
    setWorkspaceTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        localStorage.setItem('codespot_ui_workspace_theme', next);
      }
      return next;
    });
  };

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
    const direct = list.find((t) => t.id === id || t._id === id);
    if (direct) return direct.id || direct._id;
    const lower = String(id).toLowerCase();
    if (lower.includes('table')) return 'html-table-basic';
    if (lower.includes('form')) return 'html-form-basic';
    if (lower.includes('transform') || lower.includes('modal') || lower.includes('position')) return 'css-transform-basic';
    if (lower.includes('flex') || lower.includes('css')) return 'css-flex-basic';
    if (lower.includes('bootstrap') || lower.includes('grid')) return 'bs-grid-basic';
    return list[0]?.id || 'html-table-basic';
  };

  const [selectedCategory, setSelectedCategory] = useState(() => {
    const initialList = [...FRONTEND_TEMPLATES, ...StudioService.getCustomItems()];
    if (itemId) {
      const mapped = resolveTemplateId(itemId, initialList);
      const match = initialList.find((t) => t.id === (mapped || itemId) || t._id === (mapped || itemId));
      if (match) return match.category;
      if (String(itemId).toLowerCase().includes('bootstrap')) return 'BOOTSTRAP';
      if (String(itemId).toLowerCase().includes('css')) return 'CSS';
    }
    return 'HTML';
  });

  const subtopicsForCategory = useMemo(
    () => allTemplates.filter((t) => t.category === selectedCategory),
    [allTemplates, selectedCategory]
  );

  const [selectedSubtopicId, setSelectedSubtopicId] = useState(() => {
    const initialList = [...FRONTEND_TEMPLATES, ...StudioService.getCustomItems()];
    if (itemId) {
      const mapped = resolveTemplateId(itemId, initialList);
      const match = initialList.find((t) => t.id === (mapped || itemId) || t._id === (mapped || itemId));
      if (match) return match.id || match._id;
    }
    const firstForCat = initialList.find((t) => t.category === 'HTML');
    return firstForCat ? firstForCat.id : initialList[0].id;
  });

  const [isTemplateMenuOpen, setIsTemplateMenuOpen] = useState(false);
  const templateMenuRef = useRef(null);

  useEffect(() => {
    if (!isTemplateMenuOpen) return undefined;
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

  useEffect(() => {
    if (!itemId) return;
    const mapped = resolveTemplateId(itemId, allTemplates);
    if (mapped) {
      const match = allTemplates.find((t) => t.id === mapped || t._id === mapped);
      if (match) {
        setSelectedCategory(match.category);
        setSelectedSubtopicId(match.id || match._id);
      }
    }
  }, [itemId, allTemplates]);

  const activeTemplate = useMemo(() => {
    const found = allTemplates.find((t) => t.id === selectedSubtopicId || t._id === selectedSubtopicId);
    return found || subtopicsForCategory[0] || allTemplates[0];
  }, [allTemplates, selectedSubtopicId, subtopicsForCategory]);

  // Helper to get available difficulty variants for the active template's topic
  const difficultySiblings = useMemo(() => {
    if (!activeTemplate?.topic) return [];
    return subtopicsForCategory.filter((t) => t.topic === activeTemplate.topic);
  }, [subtopicsForCategory, activeTemplate]);

  const [code, setCode] = useState(() => {
    const templateId = activeTemplate.id || activeTemplate._id;
    const saved = StudioService.getDraft(templateId);
    return saved !== null ? saved : activeTemplate.starterCode;
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [isScanningAnimation, setIsScanningAnimation] = useState(false);
  const [allPassed, setAllPassed] = useState(false);
  const [ruleResults, setRuleResults] = useState([]);
  const [diagnosticsMsg, setDiagnosticsMsg] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerPaused, setIsTimerPaused] = useState(false);
  const [isHelpDrawerOpen, setIsHelpDrawerOpen] = useState(false);
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [previewMode, setPreviewMode] = useState('split'); // 'split' | 'live' | 'target'
  const [targetViewMode, setTargetViewMode] = useState('preview'); // 'preview' | 'image'
  const [highlightMistakes, setHighlightMistakes] = useState(true);
  const [aiGuideData, setAiGuideData] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [jumpRequest, setJumpRequest] = useState(null);
  const [showWinModal, setShowWinModal] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const saveTimerRef = useRef(null);
  const previewTimerRef = useRef(null);
  const winTriggeredForTemplateRef = useRef(null);
  const activeTemplateId = activeTemplate.id || activeTemplate._id;
  const [livePreviewState, setLivePreviewState] = useState(() => ({
    templateId: activeTemplateId,
    code,
    version: 0
  }));

  useEffect(() => () => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
  }, []);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  useEffect(() => {
    if (!isHelpDrawerOpen) return undefined;
    const handleDrawerEscape = (e) => {
      if (e.key === 'Escape') setIsHelpDrawerOpen(false);
    };
    document.addEventListener('keydown', handleDrawerEscape);
    return () => document.removeEventListener('keydown', handleDrawerEscape);
  }, [isHelpDrawerOpen]);

  // Load saved draft or starter code when activeTemplate switches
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
    const initialCode = String(saved !== null && !isStaleCssDraft ? saved : activeTemplate.starterCode || '').replace(/\r\n?/g, '\n');
    setCode(initialCode);
    setJumpRequest(null);
    setLivePreviewState((prev) => ({
      templateId,
      code: initialCode,
      version: prev.version + 1
    }));

    const initialRules = (activeTemplate.expectedRules || []).map((r) => ({
      ...r,
      passed: evaluateRule(r, initialCode)
    }));
    const initiallySolved = initialRules.length > 0 && initialRules.every((r) => r.passed);
    setRuleResults(initialRules);
    setAllPassed(initiallySolved);
    winTriggeredForTemplateRef.current = initiallySolved ? templateId : null;
    setDiagnosticsMsg('');
    setTargetViewMode('preview');
    setAiQuestion('');
    setShowWinModal(false);
    setElapsedSeconds(0);
    setIsTimerPaused(false);
  }, [activeTemplate]);

  const handleSelectTemplate = useCallback(
    (nextId) => {
      if (!nextId) return;
      const match = allTemplates.find((t) => (t.id || t._id) === nextId);
      if (match) {
        setSelectedCategory(match.category);
        setSelectedSubtopicId(match.id || match._id);
        onTemplateChange?.(match.id || match._id);
      }
    },
    [allTemplates, onTemplateChange]
  );

  const handleCategoryChange = (newCat) => {
    setSelectedCategory(newCat);
    const firstSub = allTemplates.find((t) => t.category === newCat);
    if (firstSub) {
      const nextId = firstSub.id || firstSub._id;
      setSelectedSubtopicId(nextId);
      onTemplateChange?.(nextId);
    }
  };

  const handleSelectDifficulty = (levelLabel) => {
    const targetKey = levelLabel.toLowerCase();
    const currentKey = normalizeDifficultyKey(activeTemplate.difficulty);
    if (targetKey === currentKey) return;
    const match = difficultySiblings.find(
      (t) => normalizeDifficultyKey(t.difficulty) === targetKey
    );
    if (match) {
      const nextId = match.id || match._id;
      setSelectedSubtopicId(nextId);
      onTemplateChange?.(nextId);
      addToast(`Difficulty switched to ${levelLabel}`, 'info');
    }
  };

  // Stopwatch timer
  useEffect(() => {
    if (isTimerPaused || allPassed) return undefined;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerPaused, allPassed]);

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const mistakeAnalysis = useMemo(
    () => analyzeCodeMistakes(code, activeTemplate, ruleResults),
    [code, activeTemplate, ruleResults]
  );

  const localAiGuide = useMemo(
    () => buildLocalLineAssistance(code, activeTemplate, mistakeAnalysis),
    [code, activeTemplate, mistakeAnalysis]
  );

  const isLiveAiFresh =
    aiGuideData &&
    aiGuideData.templateId === activeTemplateId &&
    aiGuideData.codeSnapshot === code;
  const activeAiGuide = isLiveAiFresh ? aiGuideData : localAiGuide;

  const codeLines = code.split('\n');
  const activeMistakeCount = mistakeAnalysis.counts.total;
  const hasSolvedAll = allPassed && activeMistakeCount === 0;

  // Match % calculation combining expected rules + syntax errors
  const matchPercentage = useMemo(() => {
    const totalRules = (activeTemplate.expectedRules || []).length;
    const passedRules = ruleResults.filter((r) => r.passed).length;
    const syntaxPenalty = mistakeAnalysis.mistakes.filter((m) => m.severity === 'error').length;
    if (totalRules === 0) {
      return syntaxPenalty === 0 ? 100 : Math.max(0, 100 - syntaxPenalty * 20);
    }
    const rawPct = Math.round((passedRules / (totalRules + syntaxPenalty)) * 100);
    return Math.max(0, Math.min(100, rawPct));
  }, [activeTemplate, ruleResults, mistakeAnalysis]);

  const triggerWin = useCallback(
    async (finalCode) => {
      setShowWinModal(true);
      setAllPassed(true);
      setDiagnosticsMsg('All tags, CSS properties, and target hazards resolved cleanly.');

      if (winTriggeredForTemplateRef.current !== activeTemplateId) {
        winTriggeredForTemplateRef.current = activeTemplateId;
        addToast('Challenge Completed! Clean code verified.', 'success');
        try {
          confetti({
            particleCount: 85,
            spread: 75,
            colors: ['#3B66FF', '#FF6B4A', '#10B981', '#F59E0B'],
            origin: { y: 0.6 }
          });
        } catch {
          // Ignore confetti canvas fallback
        }
        try {
          await StudioService.saveDraft(activeTemplateId, finalCode);
          await StudioService.recordAttempt(activeTemplateId, true, finalCode, activeTemplate);
          if (onProgressUpdate) onProgressUpdate();
        } catch {
          // Keep UI responsive even if backend sync fails
        }
      }
    },
    [activeTemplateId, activeTemplate, addToast, onProgressUpdate]
  );

  // Code change handler
  const handleCodeChange = (newCode, { immediate = false } = {}) => {
    const cleanNewCode = String(newCode || '').replace(/\r\n?/g, '\n');
    setCode(cleanNewCode);

    if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
    if (immediate) {
      setLivePreviewState((prev) => ({
        templateId: activeTemplateId,
        code: cleanNewCode,
        version: prev.version + 1
      }));
    } else {
      previewTimerRef.current = setTimeout(() => {
        setLivePreviewState((prev) => ({
          templateId: activeTemplateId,
          code: cleanNewCode,
          version: prev.version + 1
        }));
      }, 200);
    }

    const updatedRules = (activeTemplate.expectedRules || []).map((r) => ({
      ...r,
      passed: evaluateRule(r, cleanNewCode)
    }));
    setRuleResults(updatedRules);

    const rulesPassed = updatedRules.length > 0 && updatedRules.every((r) => r.passed);
    let isFullySolved = false;
    if (rulesPassed) {
      const nextAnalysis = analyzeCodeMistakes(cleanNewCode, activeTemplate, updatedRules);
      const syntaxErrors = nextAnalysis.mistakes.filter((m) => m.severity === 'error');
      isFullySolved = syntaxErrors.length === 0;
    }
    setAllPassed(isFullySolved);

    if (isFullySolved && winTriggeredForTemplateRef.current !== activeTemplateId) {
      triggerWin(cleanNewCode);
    }

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      try {
        await StudioService.saveDraft(activeTemplateId, cleanNewCode);
      } catch {
        // Silent draft save fallback
      }
    }, 800);
  };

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

  // Prominent "Check Hazards" Action (Scan + Verify + Record Attempt)
  const handleCheckHazards = async () => {
    setIsVerifying(true);
    setIsScanningAnimation(true);
    try {
      const updatedRules = (activeTemplate.expectedRules || []).map((r) => ({
        ...r,
        passed: evaluateRule(r, code)
      }));
      setRuleResults(updatedRules);

      const syntaxCheck = analyzeCodeMistakes(code, activeTemplate, updatedRules);
      const syntaxErrors = syntaxCheck.mistakes.filter((m) => m.severity === 'error');
      const rulesPassed = updatedRules.length > 0 && updatedRules.every((r) => r.passed);
      const passed = rulesPassed && syntaxErrors.length === 0;
      setAllPassed(passed);

      await new Promise((resolve) => setTimeout(resolve, 350));

      if (passed) {
        await triggerWin(code);
      } else {
        await StudioService.saveDraft(activeTemplateId, code);
        await StudioService.recordAttempt(activeTemplateId, false, code, activeTemplate);
        if (onProgressUpdate) onProgressUpdate();
        const totalIssues = syntaxCheck.counts.total;
        setDiagnosticsMsg(
          `${totalIssues} mistake(s) remaining — check highlighted lines or open Code Hints.`
        );
        setIsHelpDrawerOpen(true);
        addToast(`${totalIssues} mistake(s) remaining in code`, 'warning');
        if (!isLiveAiFresh) {
          requestAiAssistance('');
        }
      }
    } finally {
      setIsScanningAnimation(false);
      setIsVerifying(false);
    }
  };

  // Reset starter code
  const handleResetCode = () => {
    if (window.confirm('Reset code to the original starter template? Your current edits will be cleared.')) {
      StudioService.clearDraft(activeTemplateId);
      const starter = activeTemplate.starterCode;
      if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
      setCode(starter);
      setLivePreviewState((prev) => ({
        templateId: activeTemplateId,
        code: starter,
        version: prev.version + 1
      }));
      winTriggeredForTemplateRef.current = null;
      setShowWinModal(false);
      setAllPassed(false);
      const initialRules = (activeTemplate.expectedRules || []).map((r) => ({
        ...r,
        passed: evaluateRule(r, starter)
      }));
      setRuleResults(initialRules);
      setDiagnosticsMsg('');
      addToast('Code reset to starter template', 'info');
    }
  };

  // Copy code
  const handleCopyCode = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(code);
      addToast('Code copied to clipboard!', 'info');
    }
  };

  // 1-Click Auto-Fix Single Hazard
  const handleAutoFixGuide = (guide) => {
    const result = applyAutoFixForMistake(code, guide, activeTemplate, ruleResults);
    if (!result.fixed) {
      addToast(result.reason || 'Jump to the line and apply the suggested fix.', 'warning');
      handleJumpToEditorLine(guide.line);
      return;
    }

    handleCodeChange(result.code, { immediate: true });
    addToast(`Auto-fixed Line ${guide.line}!`, 'success');
  };

  // 1-Click Auto-Fix All Hazards
  const handleAutoFixAll = () => {
    const cleanSolution = applyAutoFixAll(activeTemplate);
    if (!cleanSolution) return;
    handleCodeChange(cleanSolution, { immediate: true });
    addToast('All remaining hazards resolved!', 'success');
  };

  // Next challenge navigation
  const handleNextChallenge = () => {
    const currentIdx = allTemplates.findIndex((t) => (t.id || t._id) === activeTemplateId);
    const nextItem = allTemplates[(currentIdx + 1) % allTemplates.length];
    if (nextItem) {
      setShowWinModal(false);
      handleSelectTemplate(nextItem.id || nextItem._id);
    }
  };

  // Generate sandboxed iframe document (keeps template render clean)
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
        @media (max-width: 400px) {
          :where(body) { padding: 12px; }
          :where(table) { font-size: 11.5px; }
          :where(th, td) { padding: 6px 7px; }
        }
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

  const activeDiffKey = normalizeDifficultyKey(activeTemplate.difficulty);
  const detectedPalette = Array.isArray(activeTemplate.detectedColors)
    ? activeTemplate.detectedColors.slice(0, 5)
    : [];
  const hasAutoFixReference = Boolean(activeTemplate.errorlessHtml || activeTemplate.targetHtml);

  const videoTopic = useMemo(() => mapTemplateToVideoTopic(activeTemplate), [activeTemplate]);
  const displayedPreviewCode =
    livePreviewState.templateId === activeTemplateId ? livePreviewState.code : code;
  const displayedPreviewKey =
    livePreviewState.templateId === activeTemplateId
      ? `${activeTemplateId}-${livePreviewState.version}`
      : `${activeTemplateId}-init`;

  return (
    <div
      className={`flex-1 flex flex-col overflow-hidden z-10 relative transition-colors duration-200 ${
        isDark ? 'bg-[#0F172A] text-slate-100' : 'bg-[#F6F7FB] text-[#111827]'
      }`}
    >
      {/* Subtle Ambient Dot Grid matching CodeSpot UI */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(59, 102, 255, 0.16) 1px, transparent 1px)'
            : 'radial-gradient(rgba(59, 102, 255, 0.09) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* ======================================================== */}
      {/* 1. SUBHEADER TOOLBAR: TRACK, TEMPLATE, DIFFICULTY, STATS */}
      {/* ======================================================== */}
      <section
        className={`relative z-20 border-b shrink-0 transition-colors ${
          isDark ? 'bg-[#141C21] border-white/10' : 'bg-white border-slate-200/80'
        }`}
      >
        <div className="max-w-[1440px] mx-auto w-full px-3 sm:px-6 py-2.5 flex flex-col xl:flex-row xl:items-center justify-between gap-2 sm:gap-2.5">
          {/* Left: Track Pills + Template Dropdown */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
            <div
              className={`h-9 inline-flex items-center gap-1 p-1 rounded-full border shrink-0 overflow-x-auto max-w-full ${
                isDark ? 'bg-[#19242B] border-white/10' : 'bg-[#F7F8FC] border-slate-200/80'
              }`}
            >
              {['HTML', 'CSS', 'BOOTSTRAP', ...(customTemplates.length > 0 ? ['CUSTOM'] : [])].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`h-7 px-2.5 sm:px-3 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-[#3B66FF] text-white shadow-[0_4px_12px_rgba(59,102,255,0.28)]'
                      : isDark
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-600 hover:text-[#111827]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Template Selector Dropdown */}
            <div ref={templateMenuRef} className="relative h-9 flex items-center flex-1 min-w-[160px] sm:max-w-xs">
              <button
                type="button"
                onClick={() => setIsTemplateMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isTemplateMenuOpen}
                className={`w-full h-9 px-3.5 rounded-full text-xs font-medium border transition-colors cursor-pointer flex items-center justify-between gap-2 text-left focus:outline-none ${
                  isDark
                    ? 'bg-[#19242B] border-white/10 text-slate-100 hover:border-[#3B66FF]/70'
                    : 'bg-[#F7F8FC] border-slate-200 text-slate-900 hover:border-[#3B66FF]/50'
                }`}
              >
                <span className="truncate">{activeTemplate.subtopic}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 opacity-65 transition-transform duration-150 ${
                    isTemplateMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isTemplateMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Select Practice Template"
                  className={`animate-soft-fade-up absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-2xl border p-1.5 max-h-72 overflow-y-auto shadow-[0_16px_36px_rgba(15,23,42,0.18)] ${
                    isDark ? 'bg-[#141C21] border-white/10' : 'bg-white border-slate-200/80'
                  }`}
                >
                  {subtopicsForCategory.map((sub) => {
                    const subId = sub.id || sub._id;
                    const isSelected = subId === activeTemplateId;
                    return (
                      <button
                        key={subId}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setIsTemplateMenuOpen(false);
                          handleSelectTemplate(subId);
                        }}
                        className={`w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? isDark
                              ? 'bg-[#3B66FF]/20 text-[#93C5FD] font-semibold'
                              : 'bg-[#EEF2FF] text-[#3B66FF] font-semibold'
                            : isDark
                              ? 'text-slate-200 hover:bg-[#19242B]'
                              : 'text-slate-700 hover:bg-[#F7F8FC]'
                        }`}
                      >
                        <span className="truncate">{sub.subtopic}</span>
                        <span
                          className={`text-[10px] font-mono shrink-0 px-2 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-[#3B66FF] text-white'
                              : isDark
                                ? 'bg-[#19242B] text-slate-400'
                                : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {sub.difficulty}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Difficulty Switcher Pills (Basic | Medium | Hard) */}
            {difficultySiblings.length > 1 ? (
              <div
                className={`h-9 inline-flex items-center p-1 rounded-full border text-[11px] font-semibold shrink-0 ${
                  isDark ? 'bg-[#19242B] border-white/10' : 'bg-[#F7F8FC] border-slate-200/80'
                }`}
                title="Switch Difficulty Level"
              >
                {DIFFICULTY_LEVELS.map((level) => {
                  const isActive = activeDiffKey === level.toLowerCase();
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => handleSelectDifficulty(level)}
                      className={`h-7 px-3 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#3B66FF] text-white shadow-xs'
                          : isDark
                            ? 'text-slate-300 hover:text-white'
                            : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span
                className={`h-9 inline-flex items-center text-[10px] font-semibold uppercase tracking-wider px-3 rounded-full border shrink-0 ${
                  isDark
                    ? 'bg-[#19242B] border-white/10 text-[#93C5FD]'
                    : 'bg-[#EEF2FF] border-[#DCE4FF] text-[#3B66FF]'
                }`}
              >
                {activeTemplate.difficulty || 'Custom'}
              </span>
            )}
          </div>

          {/* Right: Match %, Solved Badge, Timer, Hints, Theme Toggle */}
          <div className="flex flex-wrap items-center gap-2 xl:justify-end shrink-0">
            {/* Live Match % Pill */}
            <div
              className={`h-9 px-3 rounded-full border flex items-center gap-2 text-xs font-mono shrink-0 ${
                hasSolvedAll
                  ? isDark
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : isDark
                    ? 'bg-[#19242B] border-white/10 text-slate-200'
                    : 'bg-[#F7F8FC] border-slate-200 text-slate-700'
              }`}
              title="Live Template Match Progress"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  hasSolvedAll ? 'bg-[#10B981]' : 'bg-[#3B66FF]'
                }`}
              />
              <span className="font-bold tabular-nums">{matchPercentage}%</span>
              <span className="hidden sm:inline text-[10px] uppercase opacity-75">Match</span>
            </div>

            {metrics && (
              <div
                className={`h-9 hidden md:flex items-center gap-1.5 px-3 rounded-full border text-xs font-mono shrink-0 ${
                  isDark
                    ? 'bg-[#19242B] border-[#3B66FF]/40 text-[#93C5FD]'
                    : 'bg-[#EEF2FF] border-[#DCE4FF] text-[#3B66FF]'
                }`}
                title="Solved Studio Challenges"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span className="font-bold tabular-nums">
                  {metrics.solvedCount || 0}/{metrics.totalChallenges || allTemplates.length}
                </span>
              </div>
            )}

            {/* Stopwatch Timer */}
            <button
              type="button"
              onClick={() => setIsTimerPaused((prev) => !prev)}
              className={`h-9 flex items-center gap-1.5 px-3 rounded-full border font-mono text-xs cursor-pointer transition-colors shrink-0 ${
                isDark
                  ? 'bg-[#19242B] border-white/10 text-slate-300 hover:text-white hover:border-[#3B66FF]/60'
                  : 'bg-[#F7F8FC] border-slate-200 text-slate-700 hover:border-[#3B66FF]/40'
              }`}
              title={isTimerPaused ? 'Resume Timer' : 'Pause Timer'}
            >
              <Clock
                className={`w-3.5 h-3.5 ${
                  isTimerPaused ? 'opacity-40' : 'text-[#3B66FF]'
                }`}
              />
              <span className="tabular-nums">{formatTimer(elapsedSeconds)}</span>
            </button>

            {/* Code Hints Trigger */}
            <button
              type="button"
              onClick={handleToggleAiDrawer}
              aria-expanded={isHelpDrawerOpen}
              className={`h-9 inline-flex items-center gap-1.5 px-3.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                hasSolvedAll
                  ? isDark
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100/70'
                  : isDark
                    ? 'bg-[#3B66FF]/20 border-[#3B66FF]/50 text-[#93C5FD] hover:bg-[#3B66FF]/30'
                    : 'bg-[#EEF2FF] border-[#DCE4FF] text-[#3B66FF] hover:border-[#3B66FF]/60 hover:bg-[#E2E8FF]'
              }`}
              title="Open Code Hints & Line Guide"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Hints</span>
              <span className="font-mono text-[10px] opacity-90 tabular-nums">
                {hasSolvedAll ? 'Clean' : activeMistakeCount}
              </span>
            </button>

            {/* Dark / Light Workspace Theme Toggle */}
            <button
              type="button"
              onClick={toggleWorkspaceTheme}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-[#19242B] border-white/10 text-[#93C5FD] hover:border-[#3B66FF]'
                  : 'bg-[#F7F8FC] border-slate-200 text-[#3B66FF] hover:border-[#3B66FF]'
              }`}
              title={isDark ? 'Switch Workspace to Light Mode' : 'Switch Workspace to Dark Mode'}
              aria-label="Toggle workspace theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. SPLIT PANE WORKSPACE (LEFT PREVIEW + RIGHT EDITOR)    */}
      {/* ======================================================== */}
      <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden relative z-10">
        <div className="max-w-[1440px] mx-auto w-full lg:h-full px-3 sm:px-6 py-3 sm:py-4 flex flex-col lg:flex-row gap-4">

          {/* ------------------------------------------------------ */}
          {/* LEFT PANE: VIEWPORT & MODE TOOLBAR + PREVIEW CARDS     */}
          {/* ------------------------------------------------------ */}
          <section
            className={`w-full lg:w-1/2 ${
              previewMode === 'split' ? 'min-h-[540px]' : 'min-h-[340px]'
            } lg:min-h-0 min-w-0 flex flex-col rounded-[22px] border overflow-hidden shadow-sm ${
              isDark
                ? 'bg-[#141C21] border-white/10'
                : 'bg-white border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.045)]'
            }`}
          >
            {/* Preview Toolbar: Viewport Toggles + Dual View / Live / Target Switcher */}
            <div
              className={`min-h-[44px] px-2.5 sm:px-3.5 py-1 border-b flex items-center justify-between gap-2 shrink-0 text-xs ${
                isDark ? 'bg-[#19242B] border-white/10' : 'bg-white border-slate-100'
              }`}
            >
              {/* Responsive Viewport Toggles */}
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`font-semibold text-[11px] mr-0.5 hidden sm:inline ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Viewport:
                </span>
                <div
                  className={`p-0.5 rounded-lg border flex items-center ${
                    isDark ? 'bg-[#141C21] border-white/10' : 'bg-[#F7F8FC] border-slate-200'
                  }`}
                >
                  {[
                    { id: 'desktop', label: 'Desktop (100%)', icon: Monitor },
                    { id: 'tablet', label: 'Tablet (768px)', icon: Tablet },
                    { id: 'mobile', label: 'Mobile (375px)', icon: Smartphone }
                  ].map((vp) => {
                    const Icon = vp.icon;
                    const active = viewport === vp.id;
                    return (
                      <button
                        key={vp.id}
                        type="button"
                        onClick={() => setViewport(vp.id)}
                        title={vp.label}
                        className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#3B66FF] text-white'
                            : isDark
                              ? 'text-slate-400 hover:text-white'
                              : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}
                </div>
                <span className={`text-[10px] font-mono hidden md:inline ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {viewport === 'desktop' ? '100%' : viewport === 'tablet' ? '768px' : '375px'}
                </span>
              </div>

              {/* View Mode Switcher: Dual View | Live Preview | Target */}
              <div
                className={`p-0.5 rounded-lg border flex items-center text-[11px] font-semibold shrink-0 ${
                  isDark ? 'bg-[#141C21] border-white/10' : 'bg-[#F7F8FC] border-slate-200'
                }`}
              >
                {[
                  { id: 'split', label: 'Dual View' },
                  { id: 'live', label: 'Live Preview' },
                  { id: 'target', label: 'Target' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPreviewMode(tab.id)}
                    className={`px-2 sm:px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      previewMode === tab.id
                        ? 'bg-[#3B66FF] text-white font-semibold'
                        : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Responsive Preview Frame Container */}
            <div className="flex-1 min-h-0 p-2 sm:p-3 overflow-x-auto overflow-y-hidden flex flex-col">
              <div
                className={`flex-1 min-h-0 flex flex-col gap-2.5 sm:gap-3 transition-all duration-200 ${
                  viewport === 'tablet'
                    ? 'w-[786px] max-w-none mx-auto'
                    : viewport === 'mobile'
                      ? 'w-full max-w-[391px] mx-auto'
                      : 'w-full'
                }`}
              >
                {(previewMode === 'split' || previewMode === 'target') && (
                  <div
                    className={`${
                      previewMode === 'split' ? 'flex-1 min-h-[225px] lg:min-h-0' : 'flex-1 min-h-[280px] lg:min-h-0'
                    } flex flex-col rounded-2xl border overflow-hidden ${
                      isDark ? 'border-white/10 bg-[#0F172A]' : 'border-slate-200/80 bg-[#F7F8FC]'
                    }`}
                  >
                  <div
                    className={`h-9 px-3.5 border-b flex items-center justify-between gap-2 shrink-0 text-xs ${
                      isDark ? 'bg-[#19242B] border-white/10 text-slate-100' : 'bg-white border-slate-100 text-[#111827]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Target className="w-3.5 h-3.5 shrink-0 text-[#3B66FF]" />
                      <span className="font-bold tracking-tight truncate">Target Goal Template</span>
                      {activeTemplate.isCustom && (
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${
                            isDark
                              ? 'bg-[#3B66FF]/20 text-[#93C5FD] border-[#3B66FF]/40'
                              : 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]'
                          }`}
                        >
                          Custom
                        </span>
                      )}
                      {detectedPalette.length > 0 && (
                        <div className="hidden sm:flex items-center gap-1 ml-1 shrink-0" title="Detected Design Palette">
                          {detectedPalette.map((hex, i) => (
                            <span
                              key={`${hex}-${i}`}
                              className="w-2.5 h-2.5 rounded-full border border-slate-400/40"
                              style={{ backgroundColor: hex }}
                              title={hex}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {activeTemplate.uploadedImageDataUrl && (
                        <div
                          className={`p-0.5 rounded-full border flex items-center ${
                            isDark ? 'bg-[#141C21] border-white/10' : 'bg-[#F7F8FC] border-slate-200'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setTargetViewMode('preview')}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                              targetViewMode === 'preview'
                                ? 'bg-[#3B66FF] text-white'
                                : isDark
                                  ? 'text-slate-400'
                                  : 'text-slate-600'
                            }`}
                          >
                            Generated
                          </button>
                          <button
                            type="button"
                            onClick={() => setTargetViewMode('image')}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                              targetViewMode === 'image'
                                ? 'bg-[#FF6B4A] text-white'
                                : isDark
                                  ? 'text-slate-400'
                                  : 'text-slate-600'
                            }`}
                          >
                            <ImageIcon className="w-2.5 h-2.5" />
                            <span>Uploaded</span>
                          </button>
                        </div>
                      )}

                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider border whitespace-nowrap ${
                          isDark
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Reference</span>
                      </span>
                    </div>
                  </div>

                  {targetViewMode === 'image' && activeTemplate.uploadedImageDataUrl ? (
                    <div className="flex-1 min-h-0 p-2 overflow-auto flex items-center justify-center">
                      <img
                        src={activeTemplate.uploadedImageDataUrl}
                        alt={activeTemplate.title || 'Uploaded template design'}
                        className="max-h-full max-w-full object-contain rounded-xl border border-slate-200/70"
                      />
                    </div>
                  ) : (
                    <div className="flex-1 min-h-0 p-1.5 sm:p-2 overflow-hidden flex flex-col">
                      <iframe
                        key={`target-${activeTemplateId}`}
                        title="Target Reference Preview"
                        srcDoc={getIframeDoc(activeTemplate.errorlessHtml || activeTemplate.targetHtml || '')}
                        className="w-full flex-1 rounded-xl border border-slate-200/60 bg-white"
                        sandbox="allow-scripts"
                      />
                    </div>
                  )}
                </div>
              )}

              {(previewMode === 'split' || previewMode === 'live') && (
                <div
                  className={`${
                    previewMode === 'split' ? 'flex-1 min-h-[225px] lg:min-h-0' : 'flex-1 min-h-[280px] lg:min-h-0'
                  } flex flex-col rounded-2xl border overflow-hidden transition-colors duration-200 ${
                    hasSolvedAll
                      ? isDark
                        ? 'border-emerald-500/60 bg-[#0F172A]'
                        : 'border-emerald-500/50 bg-[#F7F8FC]'
                      : isDark
                        ? 'border-white/10 bg-[#0F172A]'
                        : 'border-slate-200/80 bg-[#F7F8FC]'
                  }`}
                >
                  <div
                    className={`h-9 px-3.5 border-b flex items-center justify-between gap-2 shrink-0 text-xs ${
                      isDark ? 'bg-[#19242B] border-white/10 text-slate-100' : 'bg-white border-slate-100 text-[#111827]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Eye className="w-3.5 h-3.5 shrink-0 text-[#FF6B4A]" />
                      <span className="font-bold tracking-tight truncate">Live Preview</span>
                    </div>

                    {hasSolvedAll ? (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${
                          isDark
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Matches Target</span>
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${
                          isDark
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        <AlertTriangle className="w-3 h-3" />
                        <span>{activeMistakeCount} Mistake{activeMistakeCount === 1 ? '' : 's'}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-h-0 p-1.5 sm:p-2 overflow-hidden flex flex-col">
                    <iframe
                      key={`live-${displayedPreviewKey}`}
                      title="Student Live Preview"
                      srcDoc={getIframeDoc(displayedPreviewCode)}
                      className="w-full flex-1 rounded-xl border border-slate-200/60 bg-white"
                      sandbox="allow-scripts"
                    />
                  </div>
                </div>
              )}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------ */}
          {/* RIGHT PANE: CODE EDITOR + CHECK HAZARDS ACTION         */}
          {/* ------------------------------------------------------ */}
          <section
            className={`w-full lg:w-1/2 h-[460px] sm:h-[520px] lg:h-auto lg:min-h-0 min-w-0 flex flex-col rounded-[22px] border overflow-hidden shadow-sm ${
              isDark
                ? 'bg-[#141C21] border-white/10'
                : 'bg-white border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.045)]'
            }`}
          >
            {/* Editor Header */}
            <div
              className={`h-11 px-3 sm:px-4 border-b flex items-center justify-between gap-2 shrink-0 text-xs ${
                isDark ? 'bg-[#19242B] border-white/10 text-slate-100' : 'bg-white border-slate-100 text-[#111827]'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                    isDark ? 'bg-[#FF6B4A]/20 text-[#FF8566]' : 'bg-[#FFF1EE] text-[#FF6B4A]'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold tracking-tight text-xs sm:text-[13px] whitespace-nowrap">Code Editor</span>
                <span
                  className={`hidden sm:inline-flex font-mono text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap tabular-nums shrink-0 ${
                    isDark ? 'bg-[#141C21] text-slate-400' : 'bg-[#F7F8FC] text-slate-500'
                  }`}
                >
                  {codeLines.length} lines
                </span>
              </div>

              {/* Prominent Check Code Button */}
              <button
                type="button"
                onClick={handleCheckHazards}
                disabled={isVerifying}
                className="btn-accent h-8 px-4 text-xs font-semibold tracking-tight cursor-pointer disabled:opacity-50 shrink-0 whitespace-nowrap"
                title="Verify code and inspect remaining mistakes"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className={`w-3.5 h-3.5 ${isScanningAnimation ? 'animate-spin' : ''}`} />
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Check Code</span>
                    {activeMistakeCount > 0 && (
                      <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black tabular-nums bg-white/25 text-white">
                        {activeMistakeCount}
                      </span>
                    )}
                  </>
                )}
              </button>
            </div>

            {diagnosticsMsg && (
              <div
                className={`px-4 py-2 border-b text-xs font-medium flex items-center justify-between gap-2 shrink-0 ${
                  hasSolvedAll
                    ? isDark
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : isDark
                      ? 'bg-rose-500/15 border-rose-500/30 text-rose-200'
                      : 'bg-[#FFF1EE] border-[#FFD9D0] text-[#C24124]'
                }`}
              >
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

            <VsCodeEditor
              code={code}
              onChange={handleCodeChange}
              onReset={handleResetCode}
              onCopy={handleCopyCode}
              title={`${activeTemplateId || 'index'}.html`}
              mistakes={mistakeAnalysis.mistakes}
              lineMap={mistakeAnalysis.lineMap}
              highlightEnabled={highlightMistakes}
              onToggleHighlight={() => setHighlightMistakes((prev) => !prev)}
              onQuickFixMistake={handleAutoFixGuide}
              allPassed={hasSolvedAll}
              jumpRequest={jumpRequest}
              className="flex-1 min-h-0"
            />
          </section>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. SLIDE-OVER CODE HINTS & LINE GUIDE DRAWER             */}
      {/* ======================================================== */}
      {isHelpDrawerOpen && typeof document !== 'undefined' && createPortal(
        <>
          <div
            aria-hidden="true"
            onClick={() => setIsHelpDrawerOpen(false)}
            className="fixed inset-0 z-[70] bg-slate-900/30 backdrop-blur-[2px] cursor-pointer"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Code Hints & Line Guide"
            className={`animate-drawer-in fixed top-0 right-0 h-full w-full sm:w-[440px] z-[80] border-l shadow-[-16px_0_48px_rgba(15,23,42,0.22)] flex flex-col font-sans ${
              isDark
                ? 'bg-[#0F172A] border-white/10 text-slate-100'
                : 'bg-white border-slate-200 text-[#111827]'
            }`}
          >
            {/* Drawer Header */}
            <div
              className={`h-14 px-5 border-b flex items-center justify-between gap-2 shrink-0 ${
                isDark ? 'bg-[#141C21] border-white/10' : 'bg-white border-slate-100'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    isDark ? 'bg-[#3B66FF]/20 text-[#93C5FD]' : 'bg-[#EEF2FF] text-[#3B66FF]'
                  }`}
                >
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-xs uppercase tracking-wider truncate">
                    Code Hints &amp; Line Guide
                  </div>
                  <div className={`text-[10px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {isAiLoading
                      ? 'Checking lines...'
                      : activeAiGuide?.sourceEngine === 'gemini'
                        ? 'Line-by-Line Review'
                        : 'Line & Layout Checks'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => requestAiAssistance(aiQuestion)}
                  disabled={isAiLoading}
                  title="Refresh Line Check"
                  className={`p-1.5 rounded-full transition-colors cursor-pointer disabled:opacity-45 ${
                    isDark
                      ? 'text-slate-400 hover:text-white hover:bg-[#19242B]'
                      : 'text-slate-500 hover:text-[#3B66FF] hover:bg-[#EEF2FF]'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsHelpDrawerOpen(false)}
                  aria-label="Close hints sidebar"
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                    isDark
                      ? 'text-slate-400 hover:text-white hover:bg-[#19242B]'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Drawer Body */}
            <div className="p-5 flex-1 overflow-y-auto space-y-4 text-xs leading-relaxed">
              {/* Status & % Match Progress Card */}
              <div
                className={`p-4 rounded-2xl border ${
                  hasSolvedAll
                    ? isDark
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : isDark
                      ? 'bg-[#141C21] border-[#3B66FF]/35 text-slate-100'
                      : 'bg-[#F5F7FF] border-[#DCE4FF] text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                    {hasSolvedAll ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                        <span>All Checks Passed</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5 text-[#FF6B4A]" />
                        <span>{activeMistakeCount} Mistake{activeMistakeCount === 1 ? '' : 's'} Found</span>
                      </>
                    )}
                  </span>
                  <span className="font-mono font-bold tabular-nums">{matchPercentage}% Match</span>
                </div>

                <div className={`w-full h-2 rounded-full overflow-hidden mb-2.5 ${isDark ? 'bg-black/30' : 'bg-slate-200/80'}`}>
                  <div
                    className="h-full transition-all duration-300 rounded-full"
                    style={{
                      width: `${matchPercentage}%`,
                      backgroundColor: hasSolvedAll ? '#10B981' : '#3B66FF'
                    }}
                  />
                </div>

                <p className={`font-medium ${isDark ? 'text-slate-100' : 'text-slate-700'}`}>
                  {activeAiGuide?.overallSummary}
                </p>
                {activeAiGuide?.visualMismatchReason && (
                  <p className={`mt-1 text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {activeAiGuide.visualMismatchReason}
                  </p>
                )}
              </div>

              {/* Ask AI Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  requestAiAssistance(aiQuestion);
                }}
                className="space-y-2"
              >
                <div
                  className={`flex items-center gap-2 rounded-xl border p-1.5 pl-3 transition-colors ${
                    isDark
                      ? 'border-white/10 bg-[#19242B] focus-within:border-[#3B66FF]'
                      : 'border-slate-200 bg-[#F7F8FC] focus-within:border-[#3B66FF]/60 focus-within:bg-white'
                  }`}
                >
                  <input
                    type="text"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    placeholder="Ask about any line (e.g. What is wrong on line 19?)"
                    className={`flex-1 bg-transparent text-xs outline-none min-w-0 ${
                      isDark ? 'text-slate-100 placeholder:text-slate-400' : 'text-slate-800 placeholder:text-slate-400'
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={isAiLoading}
                    className="h-7 px-3 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 disabled:opacity-50 cursor-pointer shrink-0 bg-[#3B66FF] text-white hover:bg-[#2F56E0]"
                  >
                    <Send className="w-3 h-3" />
                    <span>Ask</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Explain mistakes line by line',
                    'Why does Target not match Live?',
                    'Check my tags & CSS properties'
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setAiQuestion(preset);
                        requestAiAssistance(preset);
                      }}
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-medium transition-colors cursor-pointer ${
                        isDark
                          ? 'border-white/10 bg-[#141C21] text-slate-300 hover:border-[#3B66FF] hover:text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-[#3B66FF]/50 hover:text-[#3B66FF]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </form>

              {activeAiGuide?.questionAnswer && (
                <div
                  className={`p-3.5 rounded-2xl border space-y-1 ${
                    isDark
                      ? 'bg-[#141C21] border-amber-500/40 text-slate-100'
                      : 'bg-[#FFFBF5] border-[#FDE68A] text-slate-800'
                  }`}
                >
                  <span className="font-semibold text-[10px] uppercase tracking-wider text-amber-500 block">
                    Line Explanation
                  </span>
                  <p className={isDark ? 'text-slate-200' : 'text-slate-700'}>{activeAiGuide.questionAnswer}</p>
                </div>
              )}

              {/* Active Mistakes / Line-by-Line Cards with 1-Click Fix */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-semibold text-[11px] uppercase tracking-wider ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                    Remaining Mistakes ({activeAiGuide?.lineGuides?.length || 0})
                  </span>

                  <div className="flex items-center gap-2">
                    {isAiLoading && (
                      <span className="text-[10px] font-mono text-[#3B66FF]">Updating...</span>
                    )}
                    {hasAutoFixReference && !hasSolvedAll && (activeAiGuide?.lineGuides?.length || 0) > 0 && (
                      <button
                        type="button"
                        onClick={handleAutoFixAll}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-colors bg-[#3B66FF] hover:bg-[#2F56E0] text-white"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Fix All</span>
                      </button>
                    )}
                  </div>
                </div>

                {(!activeAiGuide?.lineGuides || activeAiGuide.lineGuides.length === 0) ? (
                  <div
                    className={`p-4 rounded-2xl border flex items-center gap-2.5 ${
                      isDark
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Zero tag, attribute, or CSS mistakes detected. Click Check Code to complete.</span>
                  </div>
                ) : (
                  activeAiGuide.lineGuides.map((guide, idx) => {
                    const isCss = /css/i.test(guide.mistakeType || '');
                    const isTag = /tag|syntax/i.test(guide.mistakeType || '');
                    const badgeStyle = isCss
                      ? isDark
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                      : isTag
                        ? isDark
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/35'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                        : isDark
                          ? 'bg-[#3B66FF]/20 text-[#93C5FD] border-[#3B66FF]/40'
                          : 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]';

                    return (
                      <div
                        key={`${guide.line}-${idx}`}
                        className={`p-3.5 rounded-2xl border space-y-2.5 ${
                          isDark
                            ? 'border-white/10 bg-[#141C21]'
                            : 'border-slate-200/80 bg-white shadow-[0_6px_18px_rgba(15,23,42,0.035)]'
                        }`}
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
                          <pre className="m-0 px-3 py-2 rounded-xl bg-[#19242B] text-[#E2E8F0] font-mono text-[11px] overflow-x-auto leading-relaxed border border-white/5">
                            <code>{`Ln ${guide.line}: ${guide.brokenCodeSnippet}`}</code>
                          </pre>
                        )}

                        <div className="space-y-1.5 text-[11.5px]">
                          <div>
                            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              Mistake on Line {guide.line}:{' '}
                            </span>
                            <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{guide.whatIsWrong}</span>
                          </div>
                          <div
                            className={`p-2.5 rounded-xl border ${
                              isDark
                                ? 'bg-[#19242B] border-white/10 text-slate-200'
                                : 'bg-[#F7F8FC] border-slate-100 text-slate-700'
                            }`}
                          >
                            <span className={`font-semibold ${isDark ? 'text-[#93C5FD]' : 'text-[#3B66FF]'}`}>
                              How to fix:{' '}
                            </span>
                            <span>{guide.howToFix}</span>
                          </div>
                        </div>

                        {hasAutoFixReference && (
                          <button
                            type="button"
                            onClick={() => handleAutoFixGuide(guide)}
                            className="w-full py-1.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs bg-[#3B66FF] hover:bg-[#2F56E0] text-white"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Apply Fix</span>
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Concept Tip */}
              <div
                className={`p-3.5 rounded-2xl border ${
                  isDark ? 'bg-[#141C21] border-white/10' : 'bg-[#F7F8FC] border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Lightbulb className="w-3.5 h-3.5 text-[#3B66FF]" />
                  <span className="text-xs font-bold">Goal Summary</span>
                </div>
                <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {activeTemplate.objective || activeTemplate.summary}
                </p>
              </div>
            </div>

            {/* Drawer Footer */}
            <div
              className={`p-3.5 border-t flex items-center justify-between shrink-0 ${
                isDark ? 'bg-[#141C21] border-white/10' : 'bg-white border-slate-100'
              }`}
            >
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className={`text-xs font-semibold flex items-center gap-1.5 hover:underline cursor-pointer ${
                  isDark ? 'text-[#93C5FD]' : 'text-[#3B66FF]'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>Watch Video Lesson</span>
              </button>

              <button
                type="button"
                onClick={() => setIsHelpDrawerOpen(false)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                  isDark
                    ? 'border-white/10 hover:bg-[#19242B] text-slate-200'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                }`}
              >
                Close
              </button>
            </div>
          </aside>
        </>,
        document.body
      )}

      {/* ======================================================== */}
      {/* 5. CHALLENGE SOLVED CELEBRATION MODAL                    */}
      {/* ======================================================== */}
      {showWinModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div
            className={`animate-modal-pop border rounded-2xl p-6 max-w-sm w-full shadow-2xl text-center relative overflow-hidden ${
              isDark
                ? 'bg-[#141C21] border-white/10 text-slate-100'
                : 'bg-white border-slate-200 text-[#111827]'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3.5 ${
                isDark ? 'bg-emerald-500/20 text-[#10B981]' : 'bg-emerald-50 text-[#10B981]'
              }`}
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight">Challenge Solved!</h2>

            <div className="flex items-center justify-center gap-2 mt-2.5">
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-xs font-bold ${
                  isDark
                    ? 'bg-[#3B66FF]/20 text-[#93C5FD] border-[#3B66FF]/40'
                    : 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>100% Matched</span>
              </div>
              <div
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono text-xs ${
                  isDark
                    ? 'bg-[#19242B] border-white/10 text-slate-300'
                    : 'bg-[#F7F8FC] border-slate-200 text-slate-600'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>{formatTimer(elapsedSeconds)}</span>
              </div>
            </div>

            <p className={`text-xs mt-3 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              All checks in <strong>{activeTemplate.title || activeTemplate.subtopic}</strong> ({activeTemplate.difficulty || 'Basic'}) passed!
            </p>

            <div className="flex gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setShowWinModal(false)}
                className={`flex-1 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                  isDark
                    ? 'bg-[#19242B] hover:bg-[#3B66FF]/20 border-white/10 text-slate-100'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                Review Code
              </button>

              <button
                type="button"
                onClick={handleNextChallenge}
                className="btn-accent flex-1 py-2 text-xs font-bold cursor-pointer"
              >
                <span>Next Challenge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. FLOATING TOAST NOTIFICATIONS                          */}
      {/* ======================================================== */}
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold shadow-xl flex items-center gap-2 border pointer-events-auto backdrop-blur-md animate-soft-fade-up ${
              isDark
                ? 'bg-[#141C21]/95 text-slate-100 border-white/10'
                : 'bg-white/95 text-[#111827] border-slate-200'
            }`}
          >
            {toast.type === 'warning' ? (
              <AlertTriangle className="w-3.5 h-3.5 text-[#FF6B4A] shrink-0" />
            ) : (
              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${toast.type === 'success' ? 'text-[#10B981]' : 'text-[#3B66FF]'}`} />
            )}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* ======================================================== */}
      {/* 7. TOPIC VIDEO LESSON MODAL                              */}
      {/* ======================================================== */}
      {isVideoModalOpen && (
        <TopicVideoModal
          isOpen
          onClose={() => setIsVideoModalOpen(false)}
          topic={videoTopic}
          isDark={isDark}
          onStartPractice={(topicId) => {
            setIsVideoModalOpen(false);
            if (topicId === 1 || topicId === 2) handleSelectTemplate('html-table-basic');
            else if (topicId === 3) handleSelectTemplate('html-form-basic');
            else if (topicId === 4 || topicId === 5) handleSelectTemplate('css-flex-basic');
            else if (topicId === 6) handleSelectTemplate('bs-grid-basic');
            else handleSelectTemplate('css-transform-basic');
          }}
        />
      )}
    </div>
  );
}
