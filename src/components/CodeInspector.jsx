import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Code2,
  Sparkles,
  Zap,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Target,
  Bot,
  HelpCircle,
  ChevronDown,
  FileCode,
  Wand2,
  X,
  ArrowRight,
  ArrowLeft,
  Copy,
  Lock,
  Sun,
  Moon,
  Play,
  Upload,
  Clock,
  Trophy,
  Flame,
  Monitor,
  Tablet,
  Smartphone,
  Boxes,
  Search,
  Check,
  ExternalLink,
  Layers,
  Award,
  User,
  Filter,
  SlidersHorizontal
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SYLLABUS_TOPICS, getTopicVariant } from '../data/syllabusData';
import { highlightHtml } from '../utils/codeHighlighter';
import TopicVideoModal from './TopicVideoModal';
import TemplateStudioModal from './TemplateStudioModal';

/**
 * CodeSpot • Frontend Code Inspector & Practice (HackerRank-Inspired)
 * 
 * HackerRank Design Tokens:
 * - --dark: #050914 (Base dark canvas & code editor surface)
 * - --green: #58bd7b (HackerRank signature green, solved states, light action buttons)
 * - --electric-green: #00ea64 (High-vibrancy accent, dark buttons, logo accent, laser scanner)
 * - --muted: #545760 (Muted labels & secondary text)
 * - --ink: #05070f (High-contrast text & button text on electric green)
 * - --line: #d7d8dc (Clean borders & dividing rules)
 */
export default function CodeInspector({
  initialTopicId = 1,
  initialCustomCode = null,
  initialOpenVideo = false,
  initialOpenTemplate = false,
  theme: propTheme,
  onToggleTheme: propToggleTheme
}) {
  // Theme state
  const [internalTheme, setInternalTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('inspector_theme') || 'dark';
    }
    return 'dark';
  });

  const theme = propTheme || internalTheme;
  const toggleTheme = propToggleTheme || (() => setInternalTheme(prev => (prev === 'dark' ? 'light' : 'dark')));

  useEffect(() => {
    localStorage.setItem('inspector_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [theme]);

  const isDark = theme === 'dark';

  // Primary Navigation View: 'dashboard' | 'practice' | 'templates' | 'leaderboard'
  const [activeNavView, setActiveNavView] = useState('dashboard');

  // Gamified XP, Streak & Solved Challenges
  const [xp, setXp] = useState(1450);
  const [streak, setStreak] = useState(5);
  const [solvedTopicIds, setSolvedTopicIds] = useState(new Set([1, 2, 4]));

  // Search filter query (shared across dashboard and navbar)
  const [searchQuery, setSearchQuery] = useState('');

  // Selected topic (1 to 10)
  const [currentTopicId, setCurrentTopicId] = useState(() => initialTopicId || 1);
  const currentTopic = useMemo(() => {
    return SYLLABUS_TOPICS.find(t => t.id === currentTopicId) || SYLLABUS_TOPICS[0];
  }, [currentTopicId]);

  // Selected difficulty: 'simple' | 'medium' | 'hard'
  const [difficulty, setDifficulty] = useState('medium');

  // Allowed frameworks
  const allowedFrameworks = useMemo(() => {
    if (currentTopic && currentTopic.allowedFrameworks && Array.isArray(currentTopic.allowedFrameworks)) {
      return currentTopic.allowedFrameworks;
    }
    if (currentTopic?.category === 'HTML') return ['inline'];
    return ['css'];
  }, [currentTopic]);

  // Selected framework
  const [framework, setFramework] = useState(() => {
    const initialTopic = SYLLABUS_TOPICS.find(t => t.id === (initialTopicId || 1)) || SYLLABUS_TOPICS[0];
    const initialAllowed = initialTopic?.allowedFrameworks || (initialTopic?.category === 'HTML' ? ['inline'] : ['css']);
    return initialAllowed[0] || (initialTopic?.category === 'HTML' ? 'inline' : 'css');
  });

  useEffect(() => {
    if (!allowedFrameworks.includes(framework)) {
      const defaultFw = currentTopic?.category === 'HTML' ? 'inline' : 'css';
      setFramework(allowedFrameworks[0] || defaultFw);
    }
  }, [allowedFrameworks, framework, currentTopic]);

  // Active challenge variant
  const currentVariant = useMemo(() => {
    return getTopicVariant(currentTopic, difficulty, framework) || {
      targetHtml: '',
      faultyCode: '',
      errors: []
    };
  }, [currentTopic, difficulty, framework]);

  // Code editor state
  const [code, setCode] = useState(() => initialCustomCode || currentVariant.faultyCode);

  useEffect(() => {
    if (initialCustomCode) {
      setCode(initialCustomCode);
    }
  }, [initialCustomCode]);

  // VS Code syntax highlighted markup memoized
  const highlightedCodeHtml = useMemo(() => {
    return highlightHtml(code, isDark);
  }, [code, isDark]);

  // Responsive Viewport State in Practice View: 'desktop' | 'tablet' | 'mobile'
  const [viewport, setViewport] = useState('desktop');

  // Preview Mode: 'split' | 'live' | 'target'
  const [previewMode, setPreviewMode] = useState('split');

  // Live Timer State for Practice
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  useEffect(() => {
    if (isTimerPaused || activeNavView !== 'practice') return;
    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerPaused, activeNavView]);

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60).toString().padStart(2, '0');
    const rem = (secs % 60).toString().padStart(2, '0');
    return `${mins}:${rem}`;
  };

  // Slide-Over AI Mentor Drawer state
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isAiScanned, setIsAiScanned] = useState(false);
  const [isScanningAnimation, setIsScanningAnimation] = useState(false);

  // Win condition state
  const [isLevelSolved, setIsLevelSolved] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);

  // Modals
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(() => Boolean(initialOpenVideo));
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(() => Boolean(initialOpenTemplate));

  // Floating toast notifications
  const [toasts, setToasts] = useState([]);

  // Dashboard skill filter
  const [dashboardTrackFilter, setDashboardTrackFilter] = useState('ALL');

  // Editor refs
  const textareaRef = useRef(null);
  const preRef = useRef(null);
  const lineNumbersRef = useRef(null);
  const highlightsRef = useRef(null);
  const aiDrawerRef = useRef(null);

  // Reset helper
  const resetToVariant = useCallback((targetVariant) => {
    setCode(targetVariant.faultyCode);
    setIsAiScanned(false);
    setIsLevelSolved(false);
    setShowWinModal(false);
    setElapsedSeconds(0);
  }, []);

  // Toast helper
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  }, []);

  // Copy code helper
  const handleCopyCode = useCallback(() => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(code);
      addToast("Code copied to clipboard!", "info");
    }
  }, [code, addToast]);

  // Win condition trigger
  const triggerWin = useCallback(() => {
    setIsLevelSolved(true);
    setShowWinModal(true);
    setXp(prev => prev + 150);
    setSolvedTopicIds(prev => new Set([...prev, currentTopicId]));
    addToast("🎉 Challenge Completed! +150 XP awarded.", "success");

    try {
      confetti({
        particleCount: 85,
        spread: 75,
        colors: ['#8F7CE4', '#8F7CE4', '#212127', '#10B981'],
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Confetti fallback
    }
  }, [addToast, currentTopicId]);

  // Launch a challenge from Dashboard into Practice view
  const handleOpenChallenge = (topicId) => {
    setCurrentTopicId(topicId);
    const newTopic = SYLLABUS_TOPICS.find(t => t.id === topicId) || SYLLABUS_TOPICS[0];
    const newAllowed = newTopic.allowedFrameworks || (newTopic.category === 'HTML' ? ['inline'] : ['css']);
    let targetFw = newTopic.category === 'HTML' ? 'inline' : 'css';
    if (!newAllowed.includes(targetFw)) {
      targetFw = newAllowed[0] || 'inline';
    }
    setFramework(targetFw);
    const newVariant = getTopicVariant(newTopic, difficulty, targetFw);
    if (newVariant) {
      resetToVariant(newVariant);
    }
    setActiveNavView('practice');
  };

  // Change difficulty
  const handleSelectDifficulty = (newDiff) => {
    if (newDiff === difficulty) return;
    setDifficulty(newDiff);
    const newVariant = getTopicVariant(currentTopic, newDiff, framework);
    if (newVariant) {
      resetToVariant(newVariant);
    }
    addToast(`Difficulty: ${newDiff.toUpperCase()}`, 'info');
  };

  // Change framework
  const handleFrameworkChange = (newFramework) => {
    if (newFramework === framework || !allowedFrameworks.includes(newFramework)) return;
    setFramework(newFramework);
    const newVariant = getTopicVariant(currentTopic, difficulty, newFramework);
    if (newVariant) {
      resetToVariant(newVariant);
    }
    const label = newFramework === 'tailwind' ? 'Tailwind' : newFramework === 'bootstrap' ? 'Bootstrap' : 'CSS';
    addToast(`Syntax: ${label}`, 'info');
  };

  // Calculate active errors in current code dynamically
  const activeErrors = useMemo(() => {
    if (!currentVariant || !currentVariant.errors) return [];
    return currentVariant.errors.filter(err => {
      if (err.faultyPattern) {
        return code.includes(err.faultyPattern);
      }
      return false;
    });
  }, [code, currentVariant]);

  // Match score calculation
  const matchPercentage = useMemo(() => {
    const totalErrors = currentVariant.errors ? currentVariant.errors.length : 0;
    if (totalErrors === 0) return 100;
    const remaining = activeErrors.length;
    const solved = totalErrors - remaining;
    const pct = Math.round((solved / totalErrors) * 100);
    return Math.max(0, Math.min(100, pct));
  }, [currentVariant, activeErrors]);

  // Editor code change handler
  const handleCodeChange = (newCode) => {
    setCode(newCode);
    if (!isLevelSolved && currentVariant && currentVariant.errors) {
      const remaining = currentVariant.errors.filter(err => err.faultyPattern && newCode.includes(err.faultyPattern));
      if (remaining.length === 0 && newCode.trim().length > 0) {
        triggerWin();
      }
    }
  };

  // Code lines for line numbers
  const codeLines = useMemo(() => code.split('\n'), [code]);

  // Scroll sync
  const handleScroll = (e) => {
    if (lineNumbersRef.current) lineNumbersRef.current.scrollTop = e.target.scrollTop;
    if (highlightsRef.current) highlightsRef.current.scrollTop = e.target.scrollTop;
    if (preRef.current) {
      preRef.current.scrollTop = e.target.scrollTop;
      preRef.current.scrollLeft = e.target.scrollLeft;
    }
  };

  useEffect(() => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  }, [code]);

  // Prominent "Check Hazards" Action
  const handleVerifyHazards = () => {
    setIsScanningAnimation(true);
    setTimeout(() => {
      setIsScanningAnimation(false);
      setIsAiScanned(true);

      if (activeErrors.length > 0) {
        setIsAiDrawerOpen(true);
        addToast(`⚠ ${activeErrors.length} hazard(s) remaining in code!`, "warning");
      } else {
        triggerWin();
      }
    }, 600);
  };

  // 1-Click Auto-Fix Single Error
  const handleAutoFix = (error) => {
    if (!error || !error.faultyPattern) return;
    if (code.includes(error.faultyPattern)) {
      const updatedCode = code.replace(error.faultyPattern, error.fixedReplacement);
      setCode(updatedCode);
      addToast(`⚡ Auto-fixed Line ${error.line}!`, "success");

      if (!isLevelSolved && currentVariant && currentVariant.errors) {
        const remaining = currentVariant.errors.filter(err => err.faultyPattern && updatedCode.includes(err.faultyPattern));
        if (remaining.length === 0) {
          triggerWin();
        }
      }
    }
  };

  // Reset code
  const handleResetCode = () => {
    setCode(currentVariant.faultyCode);
    setIsLevelSolved(false);
    setShowWinModal(false);
    addToast("Code reset to starter challenge", "info");
  };

  // Format code
  const handleFormatCode = () => {
    const cleaned = code.split('\n').map(l => l.trimEnd()).join('\n');
    setCode(cleaned);
    addToast("Code formatted", "info");
  };

  // Tab key indentation
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  // Dynamic iframe preview document with Deep Teal & Warm Sand awareness
  const getIframeDoc = (htmlContent) => {
    let frameworkStyles = '';

    if (framework === 'tailwind') {
      frameworkStyles = `
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
          tailwind.config = {
            darkMode: 'class',
            theme: {
              extend: {
                colors: {
                  teal: '#8F7CE4',
                  sand: '#8F7CE4',
                  darkbase: '#212127',
                  darkcard: '#2B2B34',
                  line: '#3A3A4A'
                }
              }
            }
          }
        </script>
      `;
    } else if (framework === 'bootstrap') {
      frameworkStyles = `
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
      `;
    }

    const bodyBg = isDark ? '#212127' : '#FFFFFF';
    const bodyColor = isDark ? '#DEEEEE' : '#212127';

    return `
      <!DOCTYPE html>
      <html class="${isDark ? 'dark' : 'light'}" data-bs-theme="${isDark ? 'dark' : 'light'}">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          ${frameworkStyles}
          <style>
            *, *::before, *::after {
              box-sizing: border-box;
            }
            html, body {
              margin: 0;
              padding: 16px;
              background-color: ${bodyBg};
              color: ${bodyColor};
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, system-ui, sans-serif;
              font-size: 14px;
              line-height: 1.5;
              -webkit-font-smoothing: antialiased;
            }
            h1, h2, h3, h4, h5, h6 {
              color: ${isDark ? '#DEEEEE' : '#212127'};
              font-weight: 700;
              line-height: 1.25;
            }
            p, span, li, label {
              color: inherit;
            }
            .subtopic-badge {
              display: inline-block;
              font-size: 11px;
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              padding: 4px 10px;
              border-radius: 6px;
              margin-bottom: 12px;
              background-color: ${isDark ? '#2B2B34' : '#D3E9E9'};
              color: ${isDark ? '#8F7CE4' : '#8F7CE4'};
              border: 1px solid ${isDark ? '#3A3A4A' : '#8F7CE4'};
            }
            a {
              color: ${isDark ? '#8F7CE4' : '#8F7CE4'};
              text-decoration: underline;
              font-weight: 500;
            }
            input, select, textarea {
              font-family: inherit;
              font-size: 14px;
              background-color: ${isDark ? '#19191E' : '#FFFFFF'};
              color: ${isDark ? '#DEEEEE' : '#212127'};
              border: 1px solid ${isDark ? '#3A3A4A' : '#8F7CE4'};
              border-radius: 6px;
              padding: 8px 12px;
            }
            table {
              border-collapse: collapse;
              width: 100%;
            }
            th, td {
              border: 1px solid ${isDark ? '#1e2638' : '#d7d8dc'};
              padding: 8px 12px;
            }
            th {
              background-color: ${isDark ? '#0c1322' : '#FAFAFA'};
              color: ${isDark ? '#F8FAFC' : '#05070f'};
              font-weight: 600;
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `;
  };

  // Filtered challenges for Dashboard view
  const filteredTopics = useMemo(() => {
    return SYLLABUS_TOPICS.filter(topic => {
      const matchesTrack = dashboardTrackFilter === 'ALL' || topic.category === dashboardTrackFilter;
      const matchesSearch = !searchQuery || 
        topic.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (topic.description && topic.description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTrack && matchesSearch;
    });
  }, [dashboardTrackFilter, searchQuery]);

  // Overall readiness percentage calculation
  const readinessPercentage = Math.round((solvedTopicIds.size / SYLLABUS_TOPICS.length) * 100);

  return (
    <div
      className={`min-h-screen w-full flex flex-col font-sans select-none relative transition-colors duration-180 ${
        isDark ? 'bg-[#212127] text-[#DEEEEE]' : 'bg-[#DEEEEE] text-[#212127]'
      }`}
    >
      {/* Background Dot Pattern & Ambient Glow */}
      <div className="fixed inset-0 bg-grid-dots pointer-events-none opacity-30 z-0" />

      {/* ======================================================== */}
      {/* 1. HACKERRANK-STYLE 56PX STICKY TOP NAVBAR               */}
      {/* ======================================================== */}
      <nav
        className={`h-14 sticky top-0 px-4 sm:px-6 border-b flex items-center justify-between shrink-0 z-40 backdrop-blur-md transition-colors duration-180 ${
          isDark
            ? 'bg-[#212127]/95 border-[#3A3A4A] text-[#DEEEEE]'
            : 'bg-white/95 border-[#8F7CE4]/40 text-[#212127] shadow-xs'
        }`}
      >
        {/* Left: Brand Identity + Navigation Tabs */}
        <div className="flex items-center gap-6">
          {/* Brand Logo */}
          <div
            onClick={() => setActiveNavView('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm shadow-sm transition-transform group-hover:scale-105 ${
                isDark ? 'bg-[#2B2B34] border border-[#8F7CE4] text-[#8F7CE4]' : 'bg-[#8F7CE4] text-[#8F7CE4]'
              }`}
            >
              <Code2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="font-edu text-2xl font-bold tracking-tight" style={{ fontFamily: '"Edu QLD Beginner", cursive', fontOpticalSizing: 'auto', fontStyle: 'normal' }}>Code</span>
                <span className={`font-edu text-2xl font-bold tracking-tight ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`} style={{ fontFamily: '"Edu QLD Beginner", cursive', fontOpticalSizing: 'auto', fontStyle: 'normal' }}>Spot</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold uppercase tracking-wider ${
                  isDark ? 'bg-[#8F7CE4]/40 text-[#8F7CE4]' : 'bg-[#D3E9E9] text-[#8F7CE4]'
                }`}>
                  STUDIO
                </span>
              </div>
              <span className={`text-[10px] font-medium tracking-tight mt-0.5 ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                Find All Hidden Hazards • Code Inspector
              </span>
            </div>
          </div>

          {/* Primary View Tabs (Sliding Indicator) */}
          <div className="hidden md:flex items-center gap-1 h-14">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'practice', label: 'Practice' },
              { id: 'templates', label: 'Templates' },
              { id: 'leaderboard', label: 'Leaderboard' }
            ].map(tab => {
              const isActive = activeNavView === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveNavView(tab.id)}
                  className={`h-full px-3.5 flex items-center text-sm font-semibold relative transition-colors cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'text-[#8F7CE4]'
                        : 'text-[#8F7CE4]'
                      : isDark
                        ? 'text-[#A0B7B7] hover:text-[#DEEEEE]'
                        : 'text-[#5C6B6B] hover:text-[#212127]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-t-full ${
                        isDark ? 'bg-[#8F7CE4]' : 'bg-[#8F7CE4]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center/Right: Quick Search, Streak, XP, Theme Toggle & Status Chip */}
        <div className="flex items-center gap-3">
          {/* Quick Search Input */}
          <div className="hidden lg:flex items-center relative w-56">
            <Search className={`w-3.5 h-3.5 absolute left-3 pointer-events-none ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`} />
            <input
              type="text"
              placeholder="Search challenges..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full text-xs font-medium pl-8 pr-3 py-1.5 rounded-lg border transition-all focus:outline-none ${
                isDark
                  ? 'bg-[#2B2B34] border-[#3A3A4A] text-[#DEEEEE] focus:border-[#8F7CE4]'
                  : 'bg-[#E8F4F4] border-[#8F7CE4]/50 text-[#212127] focus:border-[#8F7CE4]'
              }`}
            />
          </div>

          {/* Practice Streak Badge */}
          <div
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-bold ${
              isDark
                ? 'bg-[#2B2B34] border-[#3A3A4A] text-[#8F7CE4]'
                : 'bg-white border-[#8F7CE4]/50 text-[#212127]'
            }`}
            title="Active Practice Streak"
          >
            <Flame className={`w-3.5 h-3.5 ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`} />
            <span className="tabular-nums">{streak}d streak</span>
          </div>

          {/* XP Score Badge */}
          <div
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-bold ${
              isDark
                ? 'bg-[#2B2B34] border-[#8F7CE4]/40 text-[#8F7CE4]'
                : 'bg-[#D3E9E9] border-[#8F7CE4]/40 text-[#8F7CE4]'
            }`}
            title="Total Experience Points"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span className="tabular-nums">{xp.toLocaleString()} XP</span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-1.5 rounded-lg border transition-hr cursor-pointer ${
              isDark
                ? 'bg-[#2B2B34] border-[#3A3A4A] text-[#8F7CE4] hover:border-[#8F7CE4]'
                : 'bg-white border-[#8F7CE4]/60 text-[#8F7CE4] hover:border-[#8F7CE4]'
            }`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* User Status Chip */}
          <div
            className={`flex items-center gap-2 pl-2 border-l ${
              isDark ? 'border-[#3A3A4A]' : 'border-[#8F7CE4]/40'
            }`}
          >
            <div className={`w-8 h-8 rounded-full font-black text-xs flex items-center justify-center border shadow-sm ${
              isDark ? 'bg-[#2B2B34] text-[#8F7CE4] border-[#8F7CE4]/40' : 'bg-[#8F7CE4] text-[#FFFFFF] border-[#8F7CE4]'
            }`}>
              DEV
            </div>
          </div>
        </div>
      </nav>

      {/* ======================================================== */}
      {/* 2. DYNAMIC VIEW SWITCHER CONTAINER                       */}
      {/* ======================================================== */}

      {/* -------------------------------------------------------- */}
      {/* VIEW A: HACKERRANK-STYLE CENTRAL DASHBOARD               */}
      {/* -------------------------------------------------------- */}
      {activeNavView === 'dashboard' && (
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 z-10 relative">

          {/* Compact Readiness Header Banner */}
          <div
            className={`rounded-2xl border p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-sm ${
              isDark
                ? 'bg-[#2B2B34] border-[#3A3A4A]'
                : 'bg-white border-[#8F7CE4]/40'
            }`}
          >
            {/* Ambient Corner Accent Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#8F7CE4]/25 via-[#8F7CE4]/15 to-transparent blur-3xl pointer-events-none" />

            <div className="space-y-2.5 max-w-2xl relative z-10">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-0.5 rounded-full border ${
                  isDark ? 'bg-[#8F7CE4]/40 text-[#8F7CE4] border-[#7965CE]' : 'bg-[#D3E9E9] text-[#8F7CE4] border-[#8F7CE4]'
                }`}>
                  Frontend Readiness Track
                </span>
                <span className={`text-xs ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>Progress: {readinessPercentage}% Complete</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#212127] dark:text-[#DEEEEE] leading-[1.15]">
                Frontend Debugging &amp; <span className="font-serif italic font-normal text-[#8F7CE4] dark:text-[#8F7CE4]">Hazard Mastery</span>
              </h1>

              <p className={`text-sm leading-relaxed ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                Eliminate tricky HTML/CSS syntax traps, master modern responsive layouts, and sharpen your real-world frontend inspection speed.
              </p>

              {/* Progress Bar */}
              <div className="w-full max-w-md h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden mt-3">
                <div
                  className="h-full bg-gradient-to-r from-[#8F7CE4] to-[#8F7CE4] transition-all duration-500 rounded-full"
                  style={{ width: `${readinessPercentage}%` }}
                />
              </div>
            </div>

            {/* "Continue Practice" CTA Button */}
            <div className="shrink-0 relative z-10">
              <button
                onClick={() => handleOpenChallenge(currentTopicId)}
                className={`px-7 py-3 rounded-full font-semibold text-sm flex items-center gap-2 cursor-pointer transition-all duration-180 hover:-translate-y-0.5 active:translate-y-0 shadow-md ${
                  isDark
                    ? 'bg-[#8F7CE4] text-[#212127] hover:bg-[#B1A2F0] shadow-[#8F7CE4]/20'
                    : 'bg-[#8F7CE4] text-white hover:bg-[#353545] shadow-[#8F7CE4]/20'
                }`}
              >
                <span>Continue Practice</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4-Column Stat Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Challenges Solved',
                value: `${solvedTopicIds.size} / ${SYLLABUS_TOPICS.length}`,
                hint: '+2 solved recently',
                icon: CheckCircle2,
                color: isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'
              },
              {
                label: 'Practice Streak',
                value: `${streak} Days`,
                hint: 'Personal best: 8 days',
                icon: Flame,
                color: isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'
              },
              {
                label: 'Readiness Score',
                value: '84%',
                hint: 'Proficient in HTML & CSS',
                icon: Zap,
                color: isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'
              },
              {
                label: 'Active Track',
                value: currentTopic.category,
                hint: currentTopic.title.replace(/^\d+\.\s*/, ''),
                icon: Code2,
                color: isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'
              }
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className={`card-hr p-5 rounded-2xl border flex flex-col justify-between shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] ${
                    isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                      {stat.label}
                    </span>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <div className="mt-3">
                    <span className="font-serif text-2xl sm:text-3xl font-normal tracking-tight tabular-nums">
                      {stat.value}
                    </span>
                    <p className={`text-[11px] mt-0.5 truncate ${isDark ? 'text-[#A0B7B7]/80' : 'text-[#5C6B6B]'}`}>
                      {stat.hint}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filterable Skill Track & Challenges Section */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">Curated Practice Challenges</h2>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                  Select a challenge to launch the interactive live debugging sandbox.
                </p>
              </div>

              {/* Track Filters */}
              <div
                className={`p-1 rounded-full border flex items-center text-xs font-semibold ${
                  isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
                }`}
              >
                {[
                  { id: 'ALL', label: `All (${SYLLABUS_TOPICS.length})` },
                  { id: 'HTML', label: 'HTML5 (3)' },
                  { id: 'CSS', label: 'CSS3 Layouts (7)' }
                ].map(track => (
                  <button
                    key={track.id}
                    onClick={() => setDashboardTrackFilter(track.id)}
                    className={`px-3.5 py-1.5 rounded-full transition-hr cursor-pointer ${
                      dashboardTrackFilter === track.id
                        ? isDark
                          ? 'bg-[#8F7CE4] text-[#212127] font-bold shadow-xs'
                          : 'bg-[#8F7CE4] text-white font-medium shadow-xs'
                        : isDark
                          ? 'text-[#A0B7B7] hover:text-white'
                          : 'text-[#5C6B6B] hover:text-[#212127]'
                    }`}
                  >
                    {track.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Challenges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTopics.map(topic => {
                const isSolved = solvedTopicIds.has(topic.id);
                return (
                  <div
                    key={topic.id}
                    className={`card-hr p-5 rounded-2xl border flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)] ${
                      isDark
                        ? 'bg-[#2B2B34] border-[#3A3A4A] hover:border-[#8F7CE4]/60'
                        : 'bg-white border-[#8F7CE4]/40 hover:border-[#8F7CE4]/60'
                    }`}
                  >
                    <div>
                      {/* Card Tags */}
                      <div className="flex items-center justify-between mb-2.5">
                        <span
                          className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                            topic.category === 'HTML'
                              ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                              : 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                          }`}
                        >
                          {topic.category}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {isSolved ? (
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-[#10B981]">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Solved</span>
                            </span>
                          ) : (
                            <span className={`text-[11px] ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                              Unsolved
                            </span>
                          )}
                          <span className={`text-[11px] font-mono font-bold tabular-nums ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`}>
                            +150 XP
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-xl font-normal tracking-tight line-clamp-1">
                        {topic.title}
                      </h3>

                      {/* Description */}
                      <p className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                        {topic.description || 'Detect and fix common layout bugs, syntax traps, and rendering inconsistencies.'}
                      </p>
                    </div>

                    {/* Bottom Action Button */}
                    <div className="mt-4 pt-3 border-t border-inherit flex items-center justify-between">
                      <span className={`text-xs font-medium ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                        Medium Difficulty
                      </span>

                      <button
                        onClick={() => handleOpenChallenge(topic.id)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all duration-180 hover:-translate-y-0.5 active:translate-y-0 ${
                          isDark
                            ? 'bg-[#8F7CE4] text-[#212127] hover:bg-[#B1A2F0] font-bold shadow-xs'
                            : 'bg-[#8F7CE4] text-white hover:bg-[#353545] shadow-xs'
                        }`}
                      >
                        <span>{isSolved ? 'Practice Again' : 'Solve Challenge'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Compact Row: Activity Log & Quick Launch */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Recent Solved Activity */}
            <div
              className={`p-6 rounded-2xl border shadow-[0_2px_12px_rgba(0,0,0,0.03)] ${
                isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
              }`}
            >
              <div className="flex items-center justify-between mb-3.5">
                <h4 className="font-serif text-xl font-normal tracking-tight">Recent Activity Log</h4>
                <span className={`text-xs ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>Last 7 days</span>
              </div>

              <div className="space-y-2.5 text-xs">
                {[
                  { text: 'Resolved CSS Grid fractional track bug', topic: 'Topic 6', time: '10m ago', xp: '+150 XP' },
                  { text: 'Auto-fixed unclosed table tags in HTML', topic: 'Topic 2', time: '2h ago', xp: '+150 XP' },
                  { text: 'Completed Lists & Nested hierarchy challenge', topic: 'Topic 1', time: '1d ago', xp: '+150 XP' }
                ].map((act, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-inherit last:border-0">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                      <span className="font-medium truncate max-w-[220px]">{act.text}</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <span className={`text-[11px] ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>{act.time}</span>
                      <span className={`font-bold ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`}>{act.xp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Launch Studios */}
            <div
              className={`p-6 rounded-2xl border flex flex-col justify-between shadow-[0_2px_12px_rgba(0,0,0,0.03)] ${
                isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
              }`}
            >
              <div>
                <h4 className="font-serif text-xl font-normal tracking-tight mb-1">Developer Learning Studios</h4>
                <p className={`text-xs ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                  Access animated video lessons and the template sandbox studio.
                </p>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <button
                    onClick={() => setIsVideoModalOpen(true)}
                    className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all duration-180 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                      isDark
                        ? 'bg-[#212127] border-[#3A3A4A] hover:border-[#8F7CE4]'
                        : 'bg-[#E8F4F4] border-[#8F7CE4]/40 hover:border-[#8F7CE4]'
                    }`}
                  >
                    <Play className={`w-5 h-5 ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`} />
                    <span className="text-xs font-semibold">HD Video Lessons</span>
                  </button>

                  <button
                    onClick={() => setIsTemplateModalOpen(true)}
                    className={`p-3.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all duration-180 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                      isDark
                        ? 'bg-[#212127] border-[#3A3A4A] hover:border-[#8F7CE4]'
                        : 'bg-[#E8F4F4] border-[#8F7CE4]/40 hover:border-[#8F7CE4]'
                    }`}
                  >
                    <Upload className={`w-5 h-5 ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`} />
                    <span className="text-xs font-semibold">Template Studio</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* VIEW B: INTERACTIVE 2-COLUMN PRACTICE WORKSPACE         */}
      {/* -------------------------------------------------------- */}
      {activeNavView === 'practice' && (
        <div className="flex-1 flex flex-col overflow-hidden z-10 relative">

          {/* Subheader Toolbar */}
          <div
            className={`h-11 px-4 sm:px-6 border-b flex items-center justify-between shrink-0 text-xs ${
              isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
            }`}
          >
            {/* Breadcrumb / Back button */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setActiveNavView('dashboard')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition-hr cursor-pointer ${
                  isDark
                    ? 'bg-[#212127] border-[#3A3A4A] text-[#A0B7B7] hover:text-white'
                    : 'bg-[#E8F4F4] border-[#8F7CE4]/40 text-[#5C6B6B] hover:text-[#212127]'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </button>

              <span className="opacity-40">/</span>

              <span className="font-serif text-lg font-normal tracking-tight truncate max-w-[200px] sm:max-w-[340px]">
                {currentTopic.title}
              </span>

              <span
                className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                  currentTopic.category === 'HTML'
                    ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                    : 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                }`}
              >
                {currentTopic.category}
              </span>
            </div>

            {/* Controls: Difficulty, Syntax & Timer */}
            <div className="flex items-center gap-2">
              {/* Difficulty selector */}
              <div
                className={`p-0.5 rounded-full border flex items-center text-[11px] font-semibold ${
                  isDark ? 'bg-[#212127] border-[#3A3A4A]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40'
                }`}
              >
                {['simple', 'medium', 'hard'].map(level => (
                  <button
                    key={level}
                    onClick={() => handleSelectDifficulty(level)}
                    className={`px-3 py-0.5 rounded-full capitalize transition-hr cursor-pointer ${
                      difficulty === level
                        ? isDark
                          ? 'bg-[#8F7CE4] text-[#212127] font-bold'
                          : 'bg-[#8F7CE4] text-white font-medium'
                        : isDark
                          ? 'text-[#A0B7B7] hover:text-white'
                          : 'text-[#5C6B6B] hover:text-[#212127]'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              {/* Stopwatch Timer */}
              <div
                onClick={() => setIsTimerPaused(prev => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-xs cursor-pointer transition-hr ${
                  isDark
                    ? 'bg-[#212127] border-[#3A3A4A] text-[#A0B7B7] hover:text-white'
                    : 'bg-[#E8F4F4] border-[#8F7CE4]/40 text-[#5C6B6B] hover:text-[#212127]'
                }`}
                title={isTimerPaused ? "Resume Timer" : "Pause Timer"}
              >
                <Clock className="w-3.5 h-3.5 opacity-80" />
                <span className="tabular-nums">{formatTimer(elapsedSeconds)}</span>
              </div>
            </div>
          </div>

          {/* 2-Column Split Workspace */}
          <div className="flex-1 flex flex-col lg:flex-row p-3 gap-3 overflow-auto lg:overflow-hidden">

            {/* COLUMN 1: LIVE RENDER PREVIEW */}
            <section
              className={`w-full lg:w-1/2 flex flex-col rounded-xl border overflow-hidden shadow-sm ${
                isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
              }`}
            >
              {/* Toolbar */}
              <div
                className={`h-9 px-3.5 border-b flex items-center justify-between shrink-0 text-xs font-medium ${
                  isDark ? 'bg-[#212127] border-[#3A3A4A]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40'
                }`}
              >
                {/* Viewport Toggles */}
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs mr-1 hidden sm:inline">Viewport:</span>
                  <div
                    className={`p-0.5 rounded-md border flex items-center ${
                      isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
                    }`}
                  >
                    <button
                      onClick={() => setViewport('desktop')}
                      className={`p-1 rounded transition-hr cursor-pointer ${
                        viewport === 'desktop'
                          ? isDark
                            ? 'bg-[#8F7CE4] text-[#212127]'
                            : 'bg-[#8F7CE4] text-white'
                          : 'opacity-60 hover:opacity-100'
                      }`}
                      title="Desktop (100%)"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setViewport('tablet')}
                      className={`p-1 rounded transition-hr cursor-pointer ${
                        viewport === 'tablet'
                          ? isDark
                            ? 'bg-[#8F7CE4] text-[#212127]'
                            : 'bg-[#8F7CE4] text-white'
                          : 'opacity-60 hover:opacity-100'
                      }`}
                      title="Tablet (768px)"
                    >
                      <Tablet className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setViewport('mobile')}
                      className={`p-1 rounded transition-hr cursor-pointer ${
                        viewport === 'mobile'
                          ? isDark
                            ? 'bg-[#8F7CE4] text-[#212127]'
                            : 'bg-[#8F7CE4] text-white'
                          : 'opacity-60 hover:opacity-100'
                      }`}
                      title="Mobile (375px)"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className={`text-[10px] font-mono opacity-70 ml-1 ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                    {viewport === 'desktop' ? '100%' : viewport === 'tablet' ? '768px' : '375px'}
                  </span>
                </div>

                {/* View Mode Switcher */}
                <div
                  className={`p-0.5 rounded-md border flex items-center text-[11px] font-semibold ${
                    isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
                  }`}
                >
                  {[
                    { id: 'split', label: 'Dual View' },
                    { id: 'live', label: 'Live Sandbox' },
                    { id: 'target', label: 'Target Template' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setPreviewMode(tab.id)}
                      className={`px-2 py-0.5 rounded transition-hr cursor-pointer ${
                        previewMode === tab.id
                          ? isDark
                            ? 'bg-[#8F7CE4] text-[#212127] font-bold'
                            : 'bg-[#8F7CE4] text-white font-bold'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Container Frame */}
              <div
                className={`flex-1 flex flex-col p-2.5 overflow-hidden transition-all duration-180 ${
                  viewport === 'tablet'
                    ? 'max-w-[768px] mx-auto w-full'
                    : viewport === 'mobile'
                      ? 'max-w-[375px] mx-auto w-full'
                      : 'w-full'
                }`}
              >
                {previewMode === 'split' && (
                  <div className="flex-1 flex flex-col gap-2 h-full">
                    {/* Target Goal (Top Half) */}
                    <div
                      className={`h-1/2 flex flex-col rounded-lg border overflow-hidden ${
                        isDark ? 'border-[#3A3A4A] bg-[#19191E]' : 'border-[#8F7CE4]/40 bg-[#E8F4F4]'
                      }`}
                    >
                      <div
                        className={`h-6 px-3 border-b flex items-center justify-between text-[11px] font-semibold shrink-0 ${
                          isDark ? 'bg-[#2B2B34] border-[#3A3A4A] text-[#A0B7B7]' : 'bg-white border-[#8F7CE4]/40 text-[#5C6B6B]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Target className={`w-3 h-3 ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`} />
                          <span>Target Goal Template</span>
                        </div>
                        <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">Objective</span>
                      </div>
                      <div className="flex-1 overflow-hidden p-1">
                        <iframe
                          title="Target Goal Preview"
                          srcDoc={getIframeDoc(currentVariant.targetHtml)}
                          className="w-full h-full rounded border-0"
                          sandbox="allow-scripts"
                        />
                      </div>
                    </div>

                    {/* Live Output Sandbox (Bottom Half) */}
                    <div
                      className={`h-1/2 flex flex-col rounded-lg border overflow-hidden ${
                        isDark ? 'border-[#3A3A4A] bg-[#19191E]' : 'border-[#8F7CE4]/40 bg-[#E8F4F4]'
                      }`}
                    >
                      <div
                        className={`h-6 px-3 border-b flex items-center justify-between text-[11px] font-semibold shrink-0 ${
                          isDark ? 'bg-[#2B2B34] border-[#3A3A4A] text-[#A0B7B7]' : 'bg-white border-[#8F7CE4]/40 text-[#5C6B6B]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Eye className={`w-3 h-3 ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`} />
                          <span>Live Output Sandbox</span>
                        </div>
                        <span className={`text-[10px] uppercase font-mono tracking-wider font-bold ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`}>Interactive</span>
                      </div>
                      <div className="flex-1 overflow-hidden p-1">
                        <iframe
                          title="Live Output"
                          srcDoc={getIframeDoc(code)}
                          className="w-full h-full rounded border-0"
                          sandbox="allow-scripts"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {previewMode === 'live' && (
                  <div
                    className={`flex-1 flex flex-col rounded-lg border overflow-hidden ${
                      isDark ? 'border-[#3A3A4A] bg-[#19191E]' : 'border-[#8F7CE4]/40 bg-[#E8F4F4]'
                    }`}
                  >
                    <div className="flex-1 p-1">
                      <iframe
                        title="Live Output Full"
                        srcDoc={getIframeDoc(code)}
                        className="w-full h-full rounded border-0"
                        sandbox="allow-scripts"
                      />
                    </div>
                  </div>
                )}

                {previewMode === 'target' && (
                  <div
                    className={`flex-1 flex flex-col rounded-lg border overflow-hidden ${
                      isDark ? 'border-[#3A3A4A] bg-[#19191E]' : 'border-[#8F7CE4]/40 bg-[#E8F4F4]'
                    }`}
                  >
                    <div className="flex-1 p-1">
                      <iframe
                        title="Target Goal Reference"
                        srcDoc={getIframeDoc(currentVariant.targetHtml)}
                        className="w-full h-full rounded border-0"
                        sandbox="allow-scripts"
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* COLUMN 2: CODE EDITOR PANE */}
            <section
              className={`w-full lg:w-1/2 flex flex-col rounded-xl border overflow-hidden shadow-sm ${
                isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
              }`}
            >
              {/* Editor Header Toolbar */}
              <div
                className={`h-9 px-3.5 border-b flex items-center justify-between shrink-0 text-xs ${
                  isDark ? 'bg-[#212127] border-[#3A3A4A]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40'
                }`}
              >
                {/* File Tab */}
                <div className="flex items-center gap-2">
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold border-t-2 ${
                      isDark
                        ? 'bg-[#19191E] border-[#8F7CE4] text-[#DEEEEE]'
                        : 'bg-white border-[#8F7CE4] text-[#212127] shadow-xs'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5 opacity-80" />
                    <span>index.html</span>
                    <span className="opacity-40">•</span>
                    <span className="truncate max-w-[140px] sm:max-w-[200px]">
                      {currentTopic.title.replace(/^\d+\.\s*/, '')}
                    </span>
                  </div>
                </div>

                {/* Editor Action Buttons & Prominent "Check Hazards" */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleCopyCode}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-hr cursor-pointer ${
                      isDark
                        ? 'bg-[#2B2B34] hover:bg-[#8F7CE4]/40 border-[#3A3A4A] text-[#A0B7B7] hover:text-white'
                        : 'bg-white hover:bg-[#D3E9E9]/50 border-[#8F7CE4]/40 text-[#5C6B6B] hover:text-[#212127]'
                    }`}
                    title="Copy Code"
                  >
                    Copy
                  </button>

                  <button
                    onClick={handleFormatCode}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-hr cursor-pointer ${
                      isDark
                        ? 'bg-[#2B2B34] hover:bg-[#8F7CE4]/40 border-[#3A3A4A] text-[#A0B7B7] hover:text-white'
                        : 'bg-white hover:bg-[#D3E9E9]/50 border-[#8F7CE4]/40 text-[#5C6B6B] hover:text-[#212127]'
                    }`}
                    title="Format Code"
                  >
                    Format
                  </button>

                  <button
                    onClick={handleResetCode}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-hr cursor-pointer ${
                      isDark
                        ? 'bg-[#2B2B34] hover:bg-[#8F7CE4]/40 border-[#3A3A4A] text-[#A0B7B7] hover:text-white'
                        : 'bg-white hover:bg-[#D3E9E9]/50 border-[#8F7CE4]/40 text-[#5C6B6B] hover:text-[#212127]'
                    }`}
                    title="Reset Code"
                  >
                    Reset
                  </button>

                  {/* PROMINENT "CHECK HAZARDS" BUTTON */}
                  <button
                    onClick={handleVerifyHazards}
                    className={`px-4 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all duration-180 hover:-translate-y-0.5 active:translate-y-0 shadow-sm ${
                      isDark
                        ? 'bg-[#8F7CE4] hover:bg-[#B1A2F0] text-[#212127] shadow-[#8F7CE4]/20 border border-[#8F7CE4]'
                        : 'bg-[#8F7CE4] hover:bg-[#353545] text-white shadow-[#8F7CE4]/20 border border-[#8F7CE4]'
                    }`}
                    title="Validate whether all hazards are resolved"
                  >
                    <Zap className={`w-3.5 h-3.5 ${isScanningAnimation ? 'animate-spin' : ''}`} />
                    <span>Check Hazards</span>
                    {activeErrors.length > 0 && (
                      <span
                        className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black ${
                          isDark ? 'bg-[#212127] text-[#8F7CE4]' : 'bg-white text-[#8F7CE4]'
                        }`}
                      >
                        {activeErrors.length}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Code Surface Body */}
              <div className="flex-1 flex overflow-hidden relative font-mono text-sm transition-colors bg-transparent">
                {/* Gutter */}
                <div
                  ref={lineNumbersRef}
                  className={`w-12 border-r select-none overflow-hidden shrink-0 text-right pr-3 text-sm transition-colors font-mono vscode-editor-gutter ${
                    isDark
                      ? 'bg-[#19191E] border-[#3A3A4A] text-[#6C7E7E]'
                      : 'bg-[#E8F4F4] border-[#8F7CE4]/40 text-[#8D9F9F]'
                  }`}
                >
                  {codeLines.map((_, i) => (
                    <div key={i + 1} className="h-[28px] flex items-center justify-end">
                      <span>{i + 1}</span>
                    </div>
                  ))}
                </div>

                {/* Editor Surface */}
                <div
                  className={`flex-1 relative h-full overflow-hidden transition-colors ${
                    isDark ? 'bg-[#19191E]' : 'bg-white'
                  }`}
                >
                  <pre
                    ref={preRef}
                    aria-hidden="true"
                    className="vscode-editor-pre"
                    dangerouslySetInnerHTML={{ __html: highlightedCodeHtml + '\n' }}
                  />

                  <textarea
                    ref={textareaRef}
                    value={code}
                    onChange={(e) => handleCodeChange(e.target.value)}
                    onScroll={handleScroll}
                    onKeyDown={handleKeyDown}
                    spellCheck="false"
                    autoCapitalize="off"
                    autoComplete="off"
                    autoCorrect="off"
                    aria-label="HTML and CSS code editor"
                    className="vscode-editor-textarea"
                    style={{
                      caretColor: isDark ? '#8F7CE4' : '#8F7CE4'
                    }}
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* VIEW C: TEMPLATES STUDIO VIEW                            */}
      {/* -------------------------------------------------------- */}
      {activeNavView === 'templates' && (
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 z-10 relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight">
                Template Studio &amp; <span className="font-serif italic text-[#8F7CE4] dark:text-[#8F7CE4]">Sandboxes</span>
              </h1>
              <p className={`text-sm mt-1 ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                Inspect curated layout templates or upload your own HTML/CSS files to detect and fix hazards.
              </p>
            </div>

            <button
              onClick={() => setIsTemplateModalOpen(true)}
              className={`btn-hr-primary px-5 py-2.5 rounded-full font-semibold text-xs flex items-center gap-2 cursor-pointer shadow-sm ${
                isDark ? 'bg-[#8F7CE4] text-[#212127] hover:bg-[#B1A2F0]' : 'bg-[#8F7CE4] text-white hover:bg-[#353545]'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>Upload Custom Template</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'CSS Grid Dashboard Layout', desc: '3-column responsive analytics grid with header and cards', cat: 'CSS Grid', diff: 'Medium', topicId: 6 },
              { title: 'Flexbox Hero & Header Banner', desc: 'Fluid navigation bar with responsive mobile menu collapse', cat: 'Flexbox', diff: 'Easy', topicId: 5 },
              { title: 'Interactive Form & Input Validation', desc: 'Custom checkboxes, radio buttons, and error validation states', cat: 'HTML5 Forms', diff: 'Medium', topicId: 3 },
              { title: 'Responsive Pricing Table Cards', desc: 'Fluid media-queried multi-tier pricing cards with hover highlights', cat: 'Media Queries', diff: 'Hard', topicId: 7 },
              { title: 'Semantic HTML Data Table', desc: 'Accessible table with colspan, rowspan, and custom borders', cat: 'HTML5 Tables', diff: 'Easy', topicId: 2 },
              { title: '3D Transform & Transition Cards', desc: 'Perspective hover tilt with cubic-bezier transition curves', cat: 'CSS 3D', diff: 'Hard', topicId: 9 }
            ].map((tmpl, idx) => (
              <div
                key={idx}
                className={`card-hr p-5 rounded-2xl border flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)] ${
                  isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                      isDark ? 'bg-[#8F7CE4]/40 text-[#8F7CE4] border-[#7965CE]' : 'bg-[#D3E9E9] text-[#8F7CE4] border-[#8F7CE4]'
                    }`}>
                      {tmpl.cat}
                    </span>
                    <span className={`text-[11px] font-semibold ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                      {tmpl.diff}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-normal tracking-tight line-clamp-1">{tmpl.title}</h3>
                  <p className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                    {tmpl.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-inherit flex items-center justify-between">
                  <span className={`text-[11px] font-mono ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`}>Verified Template</span>
                  <button
                    onClick={() => handleOpenChallenge(tmpl.topicId)}
                    className={`btn-hr-primary px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                      isDark ? 'bg-[#8F7CE4] text-[#212127] hover:bg-[#B1A2F0]' : 'bg-[#8F7CE4] text-white hover:bg-[#353545]'
                    }`}
                  >
                    <span>Practice Template</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- */}
      {/* VIEW D: HACKERRANK-STYLE LEADERBOARD                    */}
      {/* -------------------------------------------------------- */}
      {activeNavView === 'leaderboard' && (
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 z-10 relative">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight">
              Global Developer <span className="font-serif italic text-[#8F7CE4] dark:text-[#8F7CE4]">Leaderboard</span>
            </h1>
            <p className={`text-sm mt-1 ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
              Compete with frontend developers mastering clean HTML/CSS hazard resolution.
            </p>
          </div>

          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { rank: 2, name: 'alex_code', xp: '3,850 XP', solved: '41 / 41', streak: '18d', medal: '🥈', color: 'border-slate-400' },
              { rank: 1, name: 'elena_dev (Champion)', xp: '4,200 XP', solved: '41 / 41', streak: '24d', medal: '👑', color: 'border-[#8F7CE4] bg-gradient-to-b from-[#8F7CE4]/25 to-[#2B2B34]' },
              { rank: 3, name: 'raj_frontend', xp: '3,600 XP', solved: '39 / 41', streak: '14d', medal: '🥉', color: 'border-amber-700' }
            ].map((p, idx) => (
              <div
                key={idx}
                className={`card-hr p-5 rounded-2xl border text-center flex flex-col items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] ${
                  isDark ? 'bg-[#2B2B34]' : 'bg-white'
                } ${p.color}`}
              >
                <div>
                  <span className="text-2xl mb-1 block">{p.medal}</span>
                  <span className={`text-xs font-mono uppercase font-bold ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`}>Rank #{p.rank}</span>
                  <h3 className="font-serif text-lg font-normal mt-1">{p.name}</h3>
                </div>
                <div className="mt-4 pt-3 border-t border-inherit w-full flex items-center justify-between text-xs tabular-nums">
                  <span className={`text-[11px] ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>{p.solved} Solved</span>
                  <span className={`font-bold ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`}>{p.xp}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Leaderboard Table */}
          <div
            className={`rounded-2xl border overflow-hidden shadow-sm ${
              isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-white border-[#8F7CE4]/40'
            }`}
          >
            <table className="w-full text-left text-xs sm:text-sm">
              <thead
                className={`border-b text-xs font-mono uppercase tracking-wider ${
                  isDark ? 'bg-[#212127] border-[#3A3A4A] text-[#A0B7B7]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40 text-[#5C6B6B]'
                }`}
              >
                <tr>
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Developer</th>
                  <th className="py-3 px-4">Primary Track</th>
                  <th className="py-3 px-4">Challenges Solved</th>
                  <th className="py-3 px-4">Streak</th>
                  <th className="py-3 px-4 text-right">Total XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-inherit">
                {[
                  { rank: 1, name: 'elena_dev', track: 'CSS Grid & Flex', solved: 41, streak: '24d', xp: '4,200 XP' },
                  { rank: 2, name: 'alex_code', track: 'HTML5 Semantics', solved: 41, streak: '18d', xp: '3,850 XP' },
                  { rank: 3, name: 'raj_frontend', track: 'Responsive UI', solved: 39, streak: '14d', xp: '3,600 XP' },
                  { rank: 4, name: 'You (Current User)', isYou: true, track: 'HTML & CSS Layouts', solved: solvedTopicIds.size, streak: `${streak}d`, xp: `${xp.toLocaleString()} XP` },
                  { rank: 5, name: 'sarah_ui', track: 'Bootstrap 5', solved: 32, streak: '9d', xp: '3,100 XP' },
                  { rank: 6, name: 'marcus_flex', track: 'CSS3 3D', solved: 29, streak: '7d', xp: '2,850 XP' }
                ].map((row, idx) => (
                  <tr
                    key={idx}
                    className={`transition-colors ${
                      row.isYou
                        ? isDark
                          ? 'bg-[#8F7CE4]/15 font-bold text-white'
                          : 'bg-[#8F7CE4]/10 font-bold text-[#212127]'
                        : isDark
                          ? 'hover:bg-white/5'
                          : 'hover:bg-black/5'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono font-bold tabular-nums">#{row.rank}</td>
                    <td className="py-3.5 px-4 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#8F7CE4] text-[#8F7CE4] font-bold text-[10px] flex items-center justify-center">
                        {row.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="truncate max-w-[140px] sm:max-w-none">{row.name}</span>
                    </td>
                    <td className={`py-3.5 px-4 ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>{row.track}</td>
                    <td className="py-3.5 px-4 tabular-nums">{row.solved} / 41</td>
                    <td className="py-3.5 px-4 tabular-nums">🔥 {row.streak}</td>
                    <td className={`py-3.5 px-4 text-right font-mono font-bold tabular-nums ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`}>{row.xp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. SLIDE-OVER AI MENTOR DRAWER                           */}
      {/* ======================================================== */}
      {isAiDrawerOpen && (
        <aside
          ref={aiDrawerRef}
          className={`fixed top-0 right-0 h-full w-full sm:w-[420px] z-50 shadow-2xl border-l flex flex-col transition-hr duration-180 animate-in slide-in-from-right ${
            isDark
              ? 'bg-[#212127] border-[#3A3A4A] text-[#DEEEEE]'
              : 'bg-white border-[#8F7CE4]/50 text-[#212127]'
          }`}
        >
          {/* Header */}
          <div
            className={`p-4 border-b flex items-center justify-between shrink-0 ${
              isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  isDark ? 'bg-[#212127] border border-[#8F7CE4]/40 text-[#8F7CE4]' : 'bg-[#8F7CE4] text-white'
                }`}
              >
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-normal leading-tight">CodeSpot AI Mentor</h3>
                <span className={`text-xs ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                  Real-time Hazard Diagnostics
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsAiDrawerOpen(false)}
              className={`p-1.5 rounded-lg border transition-hr cursor-pointer ${
                isDark
                  ? 'border-[#3A3A4A] hover:bg-[#2B2B34] text-[#A0B7B7]'
                  : 'border-[#8F7CE4]/40 hover:bg-white text-[#5C6B6B]'
              }`}
              title="Close AI Mentor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {/* Status Card */}
            <div
              className={`p-3.5 rounded-xl border ${
                activeErrors.length > 0
                  ? isDark
                    ? 'bg-[#EF4444]/15 border-[#EF4444]/50 text-rose-200'
                    : 'bg-rose-50 border-rose-300 text-rose-900'
                  : isDark
                    ? 'bg-[#10B981]/15 border-[#10B981]/50 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-900'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">
                  {activeErrors.length > 0 ? `⚠ ${activeErrors.length} Hazards Detected` : '✓ All Hazards Resolved!'}
                </span>
                <span className="text-xs font-mono font-bold tabular-nums">{matchPercentage}% Match</span>
              </div>

              <div className="w-full h-2 rounded-full bg-black/20 overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${matchPercentage}%`,
                    backgroundColor: activeErrors.length === 0 ? '#10B981' : '#8F7CE4'
                  }}
                />
              </div>
            </div>

            {/* List of Detected Hazards with 1-Click Fix */}
            {activeErrors.length > 0 ? (
              <div className="space-y-3">
                <h4 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                  Active Hazards in Code:
                </h4>
                {activeErrors.map((err, i) => (
                  <div
                    key={err.id || i}
                    className={`p-3 rounded-xl border flex flex-col gap-2 ${
                      isDark ? 'bg-[#19191E] border-[#3A3A4A]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded font-bold bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30">
                          Line {err.line || '?'}
                        </span>
                        <span className="text-xs font-semibold">{err.message || 'Syntax/Layout Hazard'}</span>
                      </div>
                    </div>

                    {err.faultyPattern && (
                      <div className="p-2 rounded font-mono text-[11px] bg-black/30 border border-black/20 text-[#8F7CE4] break-all">
                        <code>{err.faultyPattern}</code>
                      </div>
                    )}

                    <button
                      onClick={() => handleAutoFix(err)}
                      className={`btn-hr-primary w-full py-1.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                        isDark
                          ? 'bg-[#8F7CE4] hover:bg-[#B1A2F0] text-[#212127] border border-[#8F7CE4]'
                          : 'bg-[#8F7CE4] hover:bg-[#353545] text-white border border-[#8F7CE4]'
                      }`}
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                      <span>Auto-Fix Hazard</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-[#10B981] mx-auto animate-bounce" />
                <h4 className="font-serif text-lg font-normal">Clean &amp; Verified Code!</h4>
                <p className={`text-xs ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                  All HTML and CSS requirements for <strong>{currentTopic.title}</strong> are satisfied.
                </p>
              </div>
            )}

            {/* Concept Tip */}
            <div
              className={`p-3.5 rounded-xl border ${
                isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40'
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-4 h-4 text-[#8F7CE4]" />
                <h4 className="text-xs font-bold">Concept Tip</h4>
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
                {currentTopic.description || 'Make sure all HTML tags are cleanly opened and closed, and CSS properties follow the target styling.'}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div
            className={`p-3.5 border-t flex items-center justify-between ${
              isDark ? 'bg-[#2B2B34] border-[#3A3A4A]' : 'bg-[#E8F4F4] border-[#8F7CE4]/40'
            }`}
          >
            <button
              onClick={() => setIsVideoModalOpen(true)}
              className={`text-xs font-semibold flex items-center gap-1.5 hover:underline ${
                isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Watch Video Lesson</span>
            </button>

            <button
              onClick={() => setIsAiDrawerOpen(false)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                isDark
                  ? 'border-[#3A3A4A] hover:bg-[#19191E] text-[#DEEEEE]'
                  : 'border-[#8F7CE4]/50 hover:bg-white text-[#212127]'
              }`}
            >
              Close
            </button>
          </div>
        </aside>
      )}

      {/* ======================================================== */}
      {/* 4. FLOATING AI MENTOR BUTTON (BOTTOM RIGHT)              */}
      {/* ======================================================== */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={() => setIsAiDrawerOpen(prev => !prev)}
          className={`btn-hr-primary flex items-center gap-2 px-4 py-2.5 rounded-full border shadow-xl cursor-pointer ${
            isDark
              ? 'bg-[#8F7CE4] hover:bg-[#B1A2F0] border-[#8F7CE4] text-[#212127] shadow-[#8F7CE4]/30'
              : 'bg-[#8F7CE4] hover:bg-[#353545] border-[#8F7CE4] text-white shadow-[#8F7CE4]/30'
          }`}
          title="Open AI Mentor & Hazard Debugger"
        >
          <Bot className="w-4 h-4 text-current animate-pulse" />
          <span className="text-xs font-bold">AI Mentor</span>
          {activeErrors.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-[#EF4444] text-white font-mono text-[10px] font-black flex items-center justify-center animate-bounce">
              {activeErrors.length}
            </span>
          )}
        </button>
      </div>

      {/* ======================================================== */}
      {/* 5. LEVEL COMPLETED DIALOG                                */}
      {/* ======================================================== */}
      {showWinModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div
            className={`border rounded-2xl p-6 max-w-sm w-full shadow-2xl text-center relative overflow-hidden transition-hr ${
              isDark
                ? 'bg-[#2B2B34] border-[#3A3A4A] text-[#DEEEEE]'
                : 'bg-white border-[#8F7CE4]/40 text-[#212127]'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3.5 ${
                isDark ? 'bg-emerald-500/20 text-[#10B981]' : 'bg-emerald-50 text-[#10B981]'
              }`}
            >
              <CheckCircle2 className="w-8 h-8 text-current" />
            </div>

            <h2 className="font-serif text-2xl font-normal tracking-tight">Challenge Solved!</h2>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-xs font-bold mt-2 ${
              isDark ? 'bg-[#8F7CE4]/20 text-[#8F7CE4] border-[#8F7CE4]/40' : 'bg-[#D3E9E9] text-[#8F7CE4] border-[#8F7CE4]'
            }`}>
              <Trophy className="w-3.5 h-3.5" />
              <span>+150 XP Earned</span>
            </div>

            <p className={`text-xs mt-3 leading-relaxed ${isDark ? 'text-[#A0B7B7]' : 'text-[#5C6B6B]'}`}>
              All syntax and layout hazards in <strong>{currentTopic.title.replace(/^\d+\.\s*/, '')}</strong> ({difficulty.toUpperCase()}) have been resolved!
            </p>

            <div className="flex gap-2.5 mt-5">
              <button
                onClick={() => setShowWinModal(false)}
                className={`flex-1 py-2 rounded-full text-xs font-semibold border transition-hr cursor-pointer ${
                  isDark
                    ? 'bg-[#212127] hover:bg-[#8F7CE4]/30 border-[#3A3A4A] text-[#DEEEEE]'
                    : 'bg-white hover:bg-[#D3E9E9]/50 border-[#8F7CE4]/40 text-[#212127]'
                }`}
              >
                Review Code
              </button>

              {currentTopicId < SYLLABUS_TOPICS.length ? (
                <button
                  onClick={() => {
                    handleOpenChallenge(Math.min(SYLLABUS_TOPICS.length, currentTopicId + 1));
                    setShowWinModal(false);
                  }}
                  className={`btn-hr-primary flex-1 py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md ${
                    isDark
                      ? 'bg-[#8F7CE4] hover:bg-[#B1A2F0] text-[#212127] border border-[#8F7CE4]'
                      : 'bg-[#8F7CE4] hover:bg-[#353545] text-white border border-[#8F7CE4]'
                  }`}
                >
                  <span>Next Challenge</span>
                  <ArrowRight className="w-3.5 h-3.5 text-current" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setActiveNavView('dashboard');
                    setShowWinModal(false);
                  }}
                  className={`btn-hr-primary flex-1 py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md ${
                    isDark
                      ? 'bg-[#8F7CE4] text-[#212127]'
                      : 'bg-[#8F7CE4] text-white'
                  }`}
                >
                  <span>To Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Alert Toasts */}
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold shadow-xl flex items-center gap-2 border pointer-events-auto backdrop-blur-md transition-hr animate-in slide-in-from-left duration-150 ${
              isDark
                ? 'bg-[#2B2B34]/95 text-[#DEEEEE] border-[#3A3A4A]'
                : 'bg-white/95 text-[#212127] border-[#8F7CE4]/40'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${isDark ? 'text-[#8F7CE4]' : 'text-[#8F7CE4]'}`} />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Video Lesson & Template Studio Modals */}
      <TopicVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        topic={currentTopic}
        isDark={isDark}
        onSelectTopic={(topicId) => handleOpenChallenge(topicId)}
        onStartPractice={(topicId) => {
          if (topicId && topicId !== currentTopicId) handleOpenChallenge(topicId);
          setIsVideoModalOpen(false);
        }}
      />

      <TemplateStudioModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        isDark={isDark}
        onLoadCodeIntoWorkspace={(customCode) => {
          setCode(customCode);
          setActiveNavView('practice');
          addToast("Template loaded into Practice workspace! Start debugging.", "success");
        }}
      />
    </div>
  );
}
