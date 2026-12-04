import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Crown,
  Flame,
  Layers,
  Lock,
  Plus,
  Search,
  Target,
  Trophy,
  Upload,
  Users
} from 'lucide-react';
import { FRONTEND_TEMPLATES } from '../data/frontendTemplatesData';
import { StudioService } from '../services/studioService';

const CATEGORY_TABS = [
  { id: 'ALL', label: 'All' },
  { id: 'HTML', label: 'HTML' },
  { id: 'CSS', label: 'CSS' },
  { id: 'BOOTSTRAP', label: 'Bootstrap' },
  { id: 'CUSTOM', label: 'Custom' }
];

function buildPreviewSrcDoc(html, item = {}) {
  const raw = String(html || '');
  const hasOwnBootstrap = /<link[^>]*bootstrap/i.test(raw);
  const usesBootstrap =
    item?.category === 'BOOTSTRAP' ||
    item?.track === 'Bootstrap 5' ||
    /\b(?:container-fluid|navbar-brand|form-floating|form-control|form-select|form-check-input|carousel-inner|col-(?:sm|md|lg|xl|xxl)?-\d+)\b/i.test(raw);
  const bootstrapLink = !hasOwnBootstrap && usesBootstrap
    ? '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">'
    : '';
  const isPureHtmlDoc =
    !/<style[\s>]/i.test(raw) &&
    !usesBootstrap &&
    !/style\s*=/i.test(raw);
  const pureHtmlDefaults = isPureHtmlDoc
    ? `
      :where(h1) { font-size: 20px; margin: 0 0 8px 0; color: #0f172a; }
      :where(h2, h3) { font-size: 15px; margin: 8px 0 6px 0; color: #0f172a; }
      :where(p) { font-size: 12.5px; line-height: 1.5; margin: 0 0 8px 0; color: #334155; }
      :where(header) { display: block; padding: 8px 12px; margin-bottom: 8px; background: #f8fafc; border-bottom: 2px solid #cbd5e1; border-radius: 6px; }
      :where(nav) { display: block; font-size: 12px; padding: 5px 10px; margin-bottom: 8px; background: #eff6ff; border-radius: 6px; }
      :where(main, section, article) { display: block; padding: 9px 12px; margin-bottom: 8px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff; }
      :where(aside) { display: block; padding: 8px 10px; margin-bottom: 8px; background: #f8fafc; border-left: 3px solid #3b66ff; border-radius: 4px; }
      :where(footer) { display: block; padding: 6px 10px; margin-top: 6px; background: #f1f5f9; border-radius: 6px; font-size: 11px; color: #475569; }
      :where(form) { display: block; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; background: #f8fafc; }
      :where(a[href]) { color: #2563eb; text-decoration: underline; }
      :where(hr) { border: 0; border-top: 1px solid #e2e8f0; margin: 10px 0; }
      :where(table) { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 12px; }
      :where(caption) { caption-side: top; text-align: left; font-size: 13px; font-weight: 700; color: #0f172a; padding-bottom: 6px; }
      :where(th, td) { padding: 6px 8px; text-align: left; }
      :where(th) { background: #f1f5f9; font-weight: 700; }
      :where(tfoot td, tfoot th) { background: #eff6ff; color: #1e3a8a; font-weight: 700; }
      :where(table[border="1"] th, table[border="1"] td) { border: 1px solid #cbd5e1; }
      :where(fieldset) { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; margin: 0 0 8px 0; background: #ffffff; }
      :where(legend) { padding: 0 6px; font-size: 11px; font-weight: 700; color: #3b66ff; }
      :where(input:not([type="radio"]):not([type="checkbox"]), select, textarea) { width: 100%; padding: 6px 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; margin-top: 3px; background: #ffffff; }
      :where(button) { padding: 6px 12px; border: none; border-radius: 6px; background: #0f172a; color: #fff; font-size: 11px; font-weight: 600; }
    `
    : '';
  const headExtras = `
    <meta charset="UTF-8">
    ${bootstrapLink}
    <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap" rel="stylesheet">
    <style>
      :where(*) { box-sizing: border-box; }
      :where(body) {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', -apple-system, BlinkMacSystemFont, sans-serif;
        background: #ffffff;
        color: #111827;
        overflow: hidden;
      }${pureHtmlDefaults}
    </style>`;

  if (/<!doctype\s+html|<html[\s>]/i.test(raw)) {
    if (/<head[^>]*>/i.test(raw)) return raw.replace(/<head[^>]*>/i, (m) => `${m}\n${headExtras}`);
    if (/<body[^>]*>/i.test(raw)) return raw.replace(/<body[^>]*>/i, (m) => `<head>${headExtras}</head>\n${m}`);
    return raw;
  }

  return `<!DOCTYPE html>
<html>
  <head>
    ${headExtras}
  </head>
  <body>${raw}</body>
</html>`;
}

export default function PracticeStudioGrid({
  initialCategory = 'ALL',
  metrics = {},
  currentUser = null,
  leaderboard: initialLeaderboard = null,
  onCategoryChange,
  onOpenItem,
  onOpenUploadModal,
  onOpenPlanner,
  onResumePractice
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'ALL');
  const [activeLevel, setActiveLevel] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [leaderboard, setLeaderboard] = useState(initialLeaderboard);
  const [selectedTemplateId, setSelectedTemplateId] = useState('ALL');
  const leaderboardRef = useRef(null);

  useEffect(() => {
    setActiveCategory(initialCategory || 'ALL');
  }, [initialCategory]);

  useEffect(() => {
    setLeaderboard(initialLeaderboard);
  }, [initialLeaderboard]);

  useEffect(() => {
    if (!currentUser) return undefined;
    let active = true;
    StudioService.getLeaderboard().then((fresh) => {
      if (active && fresh) setLeaderboard(fresh);
    });
    return () => {
      active = false;
    };
  }, [currentUser]);

  const customCount = metrics.totalChallenges || 0;
  const customTemplates = useMemo(() => {
    void customCount;
    return StudioService.getCustomItems();
  }, [customCount]);
  const allTemplates = useMemo(
    () => [...customTemplates, ...FRONTEND_TEMPLATES],
    [customTemplates]
  );

  const solvedSet = useMemo(
    () => new Set(metrics.solvedIds || []),
    [metrics.solvedIds]
  );

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTemplates.filter((item) => {
      const catMatch = activeCategory === 'ALL' || item.category === activeCategory;
      if (!catMatch) return false;
      const lvl = String(item.difficulty || 'Basic').toLowerCase();
      const levelMatch =
        activeLevel === 'ALL' ||
        (activeLevel === 'Basic' && (lvl === 'basic' || lvl === 'easy' || lvl === 'beginner')) ||
        (activeLevel === 'Medium' && (lvl === 'medium' || lvl === 'intermediate')) ||
        (activeLevel === 'Hard' && (lvl === 'hard' || lvl === 'advanced'));
      if (!levelMatch) return false;
      if (!q) return true;
      return (
        String(item.title || '').toLowerCase().includes(q) ||
        String(item.topic || '').toLowerCase().includes(q) ||
        String(item.subtopic || '').toLowerCase().includes(q) ||
        String(item.summary || '').toLowerCase().includes(q) ||
        String(item.category || '').toLowerCase().includes(q)
      );
    });
  }, [allTemplates, activeCategory, activeLevel, searchQuery]);

  const totalChallenges = metrics.totalChallenges || allTemplates.length;
  const solvedCount = metrics.solvedCount || 0;
  const streakDays = metrics.streakDays || 0;
  const accuracy = metrics.accuracyPercentage || 0;

  const performersList = useMemo(
    () => (Array.isArray(leaderboard?.performers) ? leaderboard.performers : []),
    [leaderboard]
  );

  const templateBreakdown = useMemo(
    () => leaderboard?.templateBreakdown || {},
    [leaderboard]
  );

  const selectedTemplateObj = useMemo(
    () => allTemplates.find(t => (t.id || t._id) === selectedTemplateId) || null,
    [allTemplates, selectedTemplateId]
  );

  const activeTemplateSolvers = useMemo(() => {
    if (selectedTemplateId === 'ALL') return performersList;
    const entry = templateBreakdown[selectedTemplateId];
    return Array.isArray(entry?.topSolvers) ? entry.topSolvers : [];
  }, [selectedTemplateId, performersList, templateBreakdown]);

  const handleInspectTemplatePerformers = (itemId) => {
    setSelectedTemplateId(itemId);
    leaderboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const getCategoryCount = (catId) => {
    if (catId === 'ALL') return allTemplates.length;
    return allTemplates.filter(t => t.category === catId).length;
  };

  const getCategoryBadgeStyle = (category) => {
    if (category === 'HTML') {
      return 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]';
    }
    if (category === 'CSS') {
      return 'bg-[#FFF1EE] text-[#FF6B4A] border-[#FFD9D0]';
    }
    if (category === 'BOOTSTRAP') {
      return 'bg-[#EFEFFE] text-[#5B4DF7] border-[#DFDCFF]';
    }
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  const getDifficultyBadgeStyle = (difficulty) => {
    const d = String(difficulty || 'Basic').toLowerCase();
    if (d === 'hard' || d === 'advanced') return 'bg-[#FFF1EE] text-[#FF6B4A] border-[#FFD9D0]';
    if (d === 'medium' || d === 'intermediate') return 'bg-[#FFF7EC] text-[#D97706] border-[#FFE4C4]';
    return 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]';
  };

  return (
    <main className="flex-1 w-full relative overflow-x-clip bg-white text-[#111827]">
      {/* Header & Progress Band */}
      <section className="relative pt-10 pb-8 sm:pt-12 sm:pb-10">
        <div className="studio-grid-bg absolute inset-0 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.12] text-[#111827]">
                Explore frontend{' '}
                <span className="font-cursive font-bold text-[1.16em] text-[#3B66FF]">challenges</span>
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-500">
                Practice curated HTML (Table &amp; Form), CSS (Flex &amp; Transform), and Bootstrap (Grid) templates across Basic, Medium &amp; Hard levels.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {onOpenPlanner && (
                <button
                  type="button"
                  onClick={onOpenPlanner}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border bg-white border-slate-200 text-slate-800 hover:border-[#3B66FF]/50 shadow-2xs transition-colors cursor-pointer"
                >
                  <CalendarDays className="w-4 h-4 text-[#FF6B4A]" />
                  <span>Day-Wise Planner</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenUploadModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border bg-white border-slate-200 text-slate-800 hover:border-[#3B66FF]/50 shadow-2xs transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-[#3B66FF]" />
                <span>Upload Template</span>
              </button>

              <button
                type="button"
                onClick={onResumePractice}
                className="btn-accent px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>Resume Practice</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4-Column Studio Progress Summary */}
          <div
            data-aos="fade-up"
            className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border bg-white border-slate-100 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.045)] overflow-hidden"
          >
            <div className="p-4 sm:px-5 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-slate-500">Solved</div>
                <div className="text-2xl font-bold tabular-nums mt-0.5 text-[#111827]">
                  {solvedCount}<span className="text-sm font-normal text-slate-400"> / {totalChallenges}</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EEF2FF] text-[#3B66FF]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            <div className="p-4 sm:px-5 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-slate-500">Accuracy</div>
                <div className="text-2xl font-bold tabular-nums mt-0.5 text-[#111827]">{accuracy}%</div>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FFF1EE] text-[#FF6B4A]">
                <Target className="w-4 h-4" />
              </div>
            </div>

            <div className="p-4 sm:px-5 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-slate-500">Streak</div>
                <div className="text-2xl font-bold tabular-nums mt-0.5 text-[#111827]">{streakDays}d</div>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FFF7EC] text-[#F59E0B]">
                <Flame className="w-4 h-4" />
              </div>
            </div>

            <div className="p-4 sm:px-5 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-slate-500">Custom Templates</div>
                <div className="text-2xl font-bold tabular-nums mt-0.5 text-[#111827]">{customTemplates.length}</div>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EFEFFE] text-[#5B4DF7]">
                <Layers className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Authenticated Top Performers & Per-Template Solvers Panel */}
          <div
            ref={leaderboardRef}
            className="rounded-2xl border bg-white border-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.045)] overflow-hidden"
          >
            {!currentUser ? (
              <div className="p-5 flex items-center justify-between gap-4 bg-[#F7F8FC]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF1EE] text-[#FF6B4A] flex items-center justify-center">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#111827]">Top Performers Locked</div>
                    <p className="text-xs text-slate-500">Sign in with your own credentials to view top performers and solved template counts.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FF7552] to-[#FF5634] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(255,94,58,0.25)] shrink-0">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-base sm:text-lg font-bold text-[#111827]">
                          {selectedTemplateObj
                            ? `Top Performers — ${selectedTemplateObj.title}`
                            : 'Top Performers Leaderboard'}
                        </h2>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#EEF2FF] text-[#3B66FF]">
                          <Users className="w-3 h-3" />
                          <span>
                            {selectedTemplateId === 'ALL'
                              ? `${performersList.length} ${performersList.length === 1 ? 'Learner' : 'Learners'}`
                              : `${activeTemplateSolvers.length} Solved This Template`}
                          </span>
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {selectedTemplateId === 'ALL'
                          ? 'Ranked by total verified templates solved across the studio.'
                          : 'Performers who verified every rule on this particular template.'}
                      </p>
                    </div>
                  </div>

                  {/* Filter Top Performers by Particular Template */}
                  <div className="flex items-center gap-2 shrink-0">
                    <label htmlFor="top-performers-template" className="text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                      Filter by Template:
                    </label>
                    <select
                      id="top-performers-template"
                      value={selectedTemplateId}
                      onChange={(e) => setSelectedTemplateId(e.target.value)}
                      className="h-9 px-3 rounded-xl border border-slate-200 bg-[#F7F8FC] text-xs font-medium text-[#111827] max-w-[260px] focus:border-[#3B66FF] focus:outline-none cursor-pointer"
                    >
                      <option value="ALL">All Templates (Overall Top Performers)</option>
                      {allTemplates.map((tpl) => {
                        const tid = tpl.id || tpl._id;
                        const sCount = templateBreakdown[tid]?.solveCount || 0;
                        return (
                          <option key={tid} value={tid}>
                            {tpl.title} ({sCount} solved)
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                {activeTemplateSolvers.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-[#F7F8FC]/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-600">
                      {selectedTemplateObj
                        ? `No learner has completed "${selectedTemplateObj.title}" yet. Solve all rules in the Workspace to rank #1!`
                        : 'Solve templates in the Workspace to record your verified count and climb Top Performers.'}
                    </p>
                    {selectedTemplateObj && (
                      <button
                        type="button"
                        onClick={() => onOpenItem(selectedTemplateId)}
                        className="btn-accent px-4 py-1.5 text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        <span>Solve Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeTemplateSolvers.slice(0, 6).map((person, index) => {
                      const rank = index + 1;
                      const pct = totalChallenges > 0
                        ? Math.min(100, Math.round((person.solvedCount / totalChallenges) * 100))
                        : 0;
                      const rankStyle =
                        rank === 1
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : rank === 2
                            ? 'bg-slate-100 text-slate-700 border-slate-200'
                            : rank === 3
                              ? 'bg-orange-50 text-orange-700 border-orange-200'
                              : 'bg-[#F7F8FC] text-slate-500 border-slate-200';

                      return (
                        <div
                          key={`${selectedTemplateId}-${person.userId}`}
                          className={`p-3.5 rounded-xl border transition-colors ${
                            person.isCurrentUser
                              ? 'border-[#3B66FF]/40 bg-[#F7FAFF]'
                              : 'border-slate-100 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className={`w-6 h-6 rounded-full border text-[11px] font-mono font-bold flex items-center justify-center shrink-0 ${rankStyle}`}>
                                {rank === 1 ? <Crown className="w-3.5 h-3.5" /> : `#${rank}`}
                              </span>
                              <span
                                className="w-8 h-8 rounded-full text-xs font-bold text-white flex items-center justify-center shrink-0"
                                style={{ backgroundColor: person.avatarColor || '#3B66FF' }}
                              >
                                {String(person.name || person.username || 'U').charAt(0).toUpperCase()}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-bold text-[#111827] truncate">{person.name}</span>
                                  {person.isCurrentUser && (
                                    <span className="px-1.5 py-0.2 rounded-full bg-[#3B66FF] text-white text-[9px] font-semibold">
                                      You
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] font-mono text-slate-400 truncate">
                                  @{person.username}
                                </div>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <div className="text-sm font-bold tabular-nums text-[#111827]">
                                {person.solvedCount}
                                <span className="text-[11px] font-normal text-slate-400"> / {totalChallenges}</span>
                              </div>
                              <div className="text-[10px] font-mono text-slate-500">
                                {person.accuracyPercentage}% acc
                              </div>
                            </div>
                          </div>

                          <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#3B66FF] to-[#FF6B4A]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Challenge Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-6">
        {/* Filter Tabs + Level Filter + Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex flex-wrap sm:inline-flex sm:flex-nowrap items-center gap-1 p-1 rounded-2xl sm:rounded-full sm:h-10 border bg-[#F7F8FC] border-slate-200/80 self-start max-w-full">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                const count = getCategoryCount(tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(tab.id);
                      onCategoryChange?.(tab.id);
                    }}
                    className={`h-8 inline-flex items-center gap-1.5 px-3 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#3B66FF] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#111827]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-full h-10 border bg-[#F7F8FC] border-slate-200/80">
              {['ALL', 'Basic', 'Medium', 'Hard'].map((lvl) => {
                const isLvlActive = activeLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setActiveLevel(lvl)}
                    className={`h-8 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      isLvlActive
                        ? 'bg-[#111827] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#111827]'
                    }`}
                  >
                    {lvl === 'ALL' ? 'All Levels' : lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search table, form, flex, grid..."
              className="w-full h-10 pl-10 pr-4 rounded-full border text-xs bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#3B66FF] shadow-2xs transition-colors focus:outline-none"
            />
          </div>
        </div>

        {/* Challenge Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((item, idx) => {
            const itemId = item.id || item._id;
            const isSolved = solvedSet.has(itemId);
            const ruleCount = (item.expectedRules || []).length;
            const previewHtml = item.errorlessHtml || item.targetHtml || '';
            const tplStats = templateBreakdown[itemId];
            const tplSolveCount = tplStats?.solveCount || 0;
            const topSolver = tplStats?.topSolvers?.[0] || null;

            return (
              <div
                key={itemId}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
                onClick={() => onOpenItem(itemId)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenItem(itemId);
                  }
                }}
                className="studio-card group cursor-pointer border bg-white border-slate-100 hover:border-[#3B66FF]/40 overflow-hidden flex flex-col justify-between text-left"
              >
                {/* Top Live Miniature Preview */}
                <div className="relative h-44 border-b bg-[#F7F8FC] border-slate-100 overflow-hidden">
                  {item.uploadedImageDataUrl && !previewHtml ? (
                    <img
                      src={item.uploadedImageDataUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full overflow-hidden pointer-events-none select-none">
                      <iframe
                        key={`${itemId}-${previewHtml?.length || 0}`}
                        title={`${item.title} preview`}
                        srcDoc={buildPreviewSrcDoc(previewHtml, item)}
                        className="w-[166.67%] h-[166.67%] origin-top-left scale-[0.6] border-0 pointer-events-none"
                        sandbox=""
                        tabIndex={-1}
                      />
                    </div>
                  )}

                  {isSolved && (
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-semibold shadow-sm">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Solved</span>
                    </div>
                  )}
                </div>

                {/* Card Details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getCategoryBadgeStyle(item.category)}`}>
                        {item.category}{item.topic ? ` · ${item.topic}` : ''}
                      </span>
                      <span className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${getDifficultyBadgeStyle(item.difficulty)}`}>
                        {item.difficulty}
                      </span>
                    </div>

                    <h3 className="text-base font-bold tracking-tight leading-snug text-[#111827] group-hover:text-[#3B66FF] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs leading-relaxed line-clamp-2 text-slate-500">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-slate-500 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[11px] tabular-nums shrink-0">
                        {ruleCount} {ruleCount === 1 ? 'check' : 'checks'}
                      </span>
                      {currentUser && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInspectTemplatePerformers(itemId);
                          }}
                          title={topSolver ? `Top solver: ${topSolver.name} (${tplSolveCount} total solved)` : 'View solvers for this template'}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#EEF2FF] text-[#3B66FF] hover:bg-[#DCE4FF] transition-colors truncate cursor-pointer"
                        >
                          <Users className="w-3 h-3 shrink-0" />
                          <span>
                            {tplSolveCount} solved{topSolver ? ` · Top: ${topSolver.name.split(' ')[0]}` : ''}
                          </span>
                        </button>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#FF6B4A] group-hover:translate-x-0.5 transition-transform shrink-0">
                      <span>Practice</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Create Custom Template Card */}
          {(activeCategory === 'ALL' || activeCategory === 'CUSTOM') && !searchQuery.trim() && (
            <button
              type="button"
              data-aos="fade-up"
              onClick={onOpenUploadModal}
              className="studio-card min-h-[300px] p-6 border-2 border-dashed bg-[#FFF7F5]/70 border-[#FFD5CB] hover:border-[#FF6B4A] hover:bg-[#FFF5F2] flex flex-col items-center justify-center text-center gap-3 cursor-pointer transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#FF6B4A] text-white shadow-[0_10px_22px_rgba(255,107,74,0.28)]">
                <Plus className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 max-w-xs">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#FF6B4A] font-semibold">
                  <Upload className="w-3 h-3" />
                  <span>Custom Builder</span>
                </div>
                <h3 className="text-base font-bold text-[#111827]">Upload Custom Template</h3>
                <p className="text-xs leading-relaxed text-slate-500">
                  Upload any UI screenshot or HTML/CSS snippet to inspect its layout and load starter and target code.
                </p>
              </div>
            </button>
          )}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="p-10 rounded-2xl border bg-white border-slate-100 text-center space-y-3">
            <p className="text-sm text-slate-500">
              No challenges match your filter yet.
            </p>
            {activeCategory === 'CUSTOM' && (
              <button
                type="button"
                onClick={onOpenUploadModal}
                className="btn-accent px-5 py-2.5 text-xs font-semibold cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Your First Template</span>
              </button>
            )}
          </div>
        )}
      </section>

      {/* Compact Studio Footer (Intentional Dark Anchor) */}
      <footer className="relative overflow-hidden border-t bg-[#0F172A] border-slate-800 pt-10 pb-5 sm:pt-12 sm:pb-6 text-sm text-slate-400">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="text-sm sm:text-[15px]">
              CodeSpot &mdash; Interactive HTML, CSS &amp; Bootstrap Practice Studio
            </span>
            <div className="flex items-center gap-6 text-sm sm:text-[15px] font-medium text-slate-300">
              <button
                type="button"
                onClick={onResumePractice}
                className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
              >
                Open Workspace
              </button>
              <button
                type="button"
                onClick={onOpenUploadModal}
                className="hover:text-[#60A5FA] transition-colors cursor-pointer"
              >
                Custom Template Builder
              </button>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative z-0 pointer-events-none select-none w-full max-w-[1440px] mx-auto px-3 sm:px-6 mt-5 sm:-mt-2"
        >
          <svg viewBox="0 0 1200 245" className="w-full h-auto block overflow-visible">
            <defs>
              <linearGradient id="grid-footer-watermark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.13" />
                <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.015" />
              </linearGradient>
            </defs>
            <text
              x="600"
              y="192"
              textAnchor="middle"
              fill="url(#grid-footer-watermark)"
              style={{
                fontFamily: 'var(--font-eagle), "Eagle Lake", cursive',
                fontWeight: 400,
                fontSize: '164px',
                letterSpacing: '0.04em'
              }}
            >
              CODESPOT
            </text>
          </svg>
        </div>
      </footer>
    </main>
  );
}
