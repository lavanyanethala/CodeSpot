import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  ListChecks,
  RotateCcw,
  Sparkles,
  Wand2
} from 'lucide-react';
import { StudioService } from '../services/studioService';

const CURRICULUM_PRESETS = [
  {
    id: '10-day-web-curriculum',
    label: '10-Day Complete Web Dev Curriculum',
    days: 10,
    syllabus: [
      'What is HTML & how it works, Basic HTML structure (html; head; body), Headings (h1–h6), Paragraph (p), Anchor tag (a), Internal & external links, Image tag (img – src; alt; width; height)',
      'Section linking using id, Tables (table; tr; th; td), Basic table structure, Multiple rows & columns',
      'Form basics (form), Input types (text; email; password), Label (label), Button (button), Radio buttons, Checkboxes, Select dropdown, Textarea, Semantic elements (header; nav; section; footer), div vs semantic elements, Basic page layout structure',
      'Introduction to CSS, CSS syntax (selector; property; value), Types of CSS (inline; internal; external), Class selector, Descendant selector, :hover selector, Color and background-color, Styling Navbar layout, Hero section alignment using divs, My Projects section basic styling',
      'Background properties (color; image; size; repeat; position), Box model (margin; padding; border), Border styling, Border radius, Google Fonts (link and apply), Basic layout centering (using flexbox), Form container styling, Input field styling, Button styling',
      'text-align, text-decoration, Display (block; inline; inline-block), Flexbox (flex-direction; justify-content; align-items), Layout design for What I Do section, Projects section styling with flexbox, Education section alignment',
      'Introduction to media queries, Breakpoints (mobile; tablet; desktop), Responsive navbar and sections, Styling Achievements section, Contact form styling, Footer (Declaration) design and alignment',
      'What is Bootstrap, CDN setup, Containers (container; container-fluid), Grid system (row; col), 12 column layout, Breakpoints (xs; sm; md; lg; xl; xxl), Responsive columns',
      'Navbar, Buttons (btn; variants), Colors and backgrounds, Cards, Spacing utilities (margin; padding)',
      'Carousel, Forms in Bootstrap, Position utilities, Overflow utilities, Alignment utilities'
    ].join('\n')
  },
  {
    id: '5-day-frontend',
    label: '5-Day Frontend Foundation',
    days: 5,
    syllabus:
      'Day 1: HTML5 Semantic Portfolio Header\nDay 2: CSS3 Flexbox Navigation Bar\nDay 3: CSS Grid Bento Analytics Dashboard\nDay 4: Bootstrap 5.3 Split Hero & CTA\nDay 5: Accessible SaaS Auth & Pricing UI'
  },
  {
    id: '7-day-fullstack',
    label: '7-Day Full-Stack UI Sprint',
    days: 7,
    syllabus:
      'HTML5 Semantic Landmarks, CSS Flexbox Navbar, CSS Bento Grid, Bootstrap 12-Col Layout, React Component Cards, MUI Dashboard Panels, Node.js & Express API Status UI'
  },
  {
    id: '4-day-react-css',
    label: '4-Day CSS & Component Lab',
    days: 4,
    syllabus:
      'Flexbox Alignment Patterns, CSS Grid Card Architecture, Centered Glass Modal UI, Modern Design Token System'
  }
];

function buildDayPreviewSrcDoc(html, track = '') {
  const raw = String(html || '');
  const isFullDoc = /<!doctype\s+html|<html[\s>]/i.test(raw);
  const hasOwnBootstrap = /<link[^>]*bootstrap/i.test(raw);
  const usesBootstrap =
    String(track).toLowerCase().includes('bootstrap') ||
    /\b(?:container-fluid|navbar-brand|form-floating|form-control|form-select|form-check-input|carousel-inner|col-(?:sm|md|lg|xl|xxl)?-\d+)\b/i.test(raw);
  const bootstrapLink = !hasOwnBootstrap && usesBootstrap
    ? '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />'
    : '';
  const headExtras = `
    ${bootstrapLink}
    <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap" rel="stylesheet" />
    <style>:where(*) { box-sizing: border-box; } :where(body) { margin: 0; padding: 14px; font-family: 'Ubuntu', sans-serif; background: #f8fafc; color: #0f172a; }</style>`;
  if (isFullDoc) {
    if (/<head[^>]*>/i.test(raw)) return raw.replace(/<head[^>]*>/i, (m) => `${m}\n${headExtras}`);
    if (/<body[^>]*>/i.test(raw)) return raw.replace(/<body[^>]*>/i, (m) => `<head>${headExtras}</head>\n${m}`);
    return raw;
  }
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    ${headExtras}
  </head>
  <body>${raw}</body>
</html>`;
}

export default function DayWisePlannerPanel({
  solvedIds = [],
  onStartDayPractice,
  onPlanUpdated
}) {
  const [savedPlan, setSavedPlan] = useState(() => StudioService.getDayWisePlan());
  const [isComposing, setIsComposing] = useState(() => !StudioService.getDayWisePlan());
  const [curriculum, setCurriculum] = useState(
    () => StudioService.getDayWisePlan()?.curriculum || CURRICULUM_PRESETS[0].syllabus
  );
  const [dayCount, setDayCount] = useState(10);
  const [level, setLevel] = useState('Mixed');
  const [selectedDayNum, setSelectedDayNum] = useState(1);
  const [previewTab, setPreviewTab] = useState('design'); // 'design' | 'tasks'
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const syllabusFileRef = useRef(null);

  const solvedSet = useMemo(() => new Set((solvedIds || []).map(String)), [solvedIds]);

  const activeDay = useMemo(() => {
    if (!savedPlan?.days?.length) return null;
    return (
      savedPlan.days.find((d) => d.dayNumber === selectedDayNum) || savedPlan.days[0]
    );
  }, [savedPlan, selectedDayNum]);

  const completedDaysCount = useMemo(() => {
    if (!savedPlan?.days?.length) return 0;
    return savedPlan.days.filter((d) =>
      solvedSet.has(String(d.template?._id || d.template?.id || ''))
    ).length;
  }, [savedPlan, solvedSet]);

  const handleApplyPreset = (preset) => {
    setCurriculum(preset.syllabus);
    setDayCount(preset.days);
    setError('');
  };

  const handleImportSyllabusFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setCurriculum(ev.target.result);
        setError('');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    if (!curriculum.trim()) {
      setError('Please enter or select your curriculum topics to generate day-wise templates.');
      return;
    }

    setIsGenerating(true);
    setError('');
    try {
      const res = await StudioService.generateDayWisePlan({
        curriculum: curriculum.trim(),
        dayCount,
        level
      });

      if (res?.success && res.data) {
        setSavedPlan(res.data);
        setSelectedDayNum(res.data.days?.[0]?.dayNumber || 1);
        setIsComposing(false);
        setPreviewTab('design');
        onPlanUpdated?.();
      } else {
        setError(res?.message || 'Unable to generate day-wise templates.');
      }
    } catch (err) {
      setError(err?.message || 'Failed to generate curriculum plan.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleResetPlan = () => {
    StudioService.clearDayWisePlan();
    setSavedPlan(null);
    setIsComposing(true);
    setError('');
  };

  if (isComposing || !savedPlan) {
    return (
      <form onSubmit={handleGeneratePlan} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Quick Preset Chips */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-500">
              Quick Syllabus Presets
            </span>
            <button
              type="button"
              onClick={() => syllabusFileRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer transition-colors"
            >
              <FileText className="w-3 h-3 text-[#3B66FF]" />
              <span>Import .txt / .md</span>
            </button>
            <input
              ref={syllabusFileRef}
              type="file"
              accept=".txt,.md,.csv"
              onChange={handleImportSyllabusFile}
              className="hidden"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CURRICULUM_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all ${
                  curriculum.trim() === preset.syllabus.trim()
                    ? 'bg-[#3B66FF] text-white border-[#3B66FF] shadow-xs'
                    : 'bg-[#F7F8FC] border-slate-200 text-slate-700 hover:border-[#3B66FF]/50'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Curriculum Syllabus Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="planner-curriculum-input"
              className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-500"
            >
              Paste Your Curriculum or Class Topics
            </label>
            <span className="text-[10px] font-mono text-slate-400">
              Builds daily UI templates + starter fixes
            </span>
          </div>
          <textarea
            id="planner-curriculum-input"
            rows={5}
            value={curriculum}
            onChange={(e) => setCurriculum(e.target.value)}
            placeholder={'Day 1: HTML5 Semantic Header\nDay 2: CSS3 Flexbox Navbar\nDay 3: CSS Grid Bento Dashboard\nDay 4: Bootstrap 5.3 Forms'}
            className="w-full font-mono text-xs p-3.5 rounded-2xl border bg-[#F7F8FC] border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#3B66FF] leading-relaxed transition-all focus:outline-none"
          />
        </div>

        {/* Schedule Configuration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <span className="block text-[11px] font-mono uppercase tracking-wider font-semibold mb-1.5 text-slate-500">
              Schedule Length
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { val: 0, label: 'Auto' },
                { val: 3, label: '3 Days' },
                { val: 5, label: '5 Days' },
                { val: 7, label: '7 Days' },
                { val: 10, label: '10 Days' }
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setDayCount(opt.val)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                    dayCount === opt.val
                      ? 'bg-[#111827] text-white border-[#111827]'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[11px] font-mono uppercase tracking-wider font-semibold mb-1.5 text-slate-500">
              Difficulty Progression
            </span>
            <div className="flex flex-wrap gap-1.5">
              {['Beginner', 'Mixed', 'Pro'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                    level === lvl
                      ? 'bg-[#FF6B4A] text-white border-[#FF6B4A] shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          {savedPlan ? (
            <button
              type="button"
              onClick={() => setIsComposing(false)}
              className="px-4 py-2 rounded-full text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
            >
              Back to Assigned Plan ({savedPlan.days?.length || 0}d)
            </button>
          ) : (
            <span className="text-[11px] text-slate-500">
              Each day assigns a UI design template + starter fixes directly into Studio.
            </span>
          )}

          <button
            type="submit"
            disabled={isGenerating}
            className="btn-accent px-6 py-2.5 text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>
              {isGenerating
                ? 'Designing Day-Wise Templates...'
                : 'Generate Day-Wise Plan & Templates'}
            </span>
            {!isGenerating && <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      {/* Schedule Summary Bar */}
      <div className="rounded-2xl border p-4 bg-[#F7F8FC] border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold truncate text-[#111827]">
              {savedPlan.planTitle}
            </h4>
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold border ${
                savedPlan.sourceEngine === 'gemini'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]'
              }`}
            >
              {savedPlan.sourceEngine === 'gemini' ? 'GUIDED PLAN' : 'CURRICULUM PLAN'}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {completedDaysCount} of {savedPlan.days.length} assigned practice templates completed
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsComposing(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border bg-white border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <CalendarDays className="w-3.5 h-3.5 text-[#3B66FF]" />
            <span>Edit Curriculum</span>
          </button>
          <button
            type="button"
            onClick={handleResetPlan}
            title="Clear saved plan"
            className="p-2 rounded-full border bg-white border-slate-200 text-slate-500 hover:text-rose-600 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Split Day Schedule List (Left) & Designed Day UI Template Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-2 max-h-[370px] overflow-y-auto pr-1">
          {savedPlan.days.map((day) => {
            const tplId = String(day.template?._id || day.template?.id || '');
            const isSelected = activeDay?.dayNumber === day.dayNumber;
            const isSolved = solvedSet.has(tplId);

            return (
              <button
                key={`plan-day-${day.dayNumber}`}
                type="button"
                onClick={() => setSelectedDayNum(day.dayNumber)}
                className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#FF6B4A] shadow-[0_10px_24px_rgba(255,107,74,0.12)]'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-[#FF6B4A] text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      Day {String(day.dayNumber).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] font-mono text-[#3B66FF] font-semibold">
                      {day.track}
                    </span>
                  </div>

                  {isSolved ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-500">
                      <CheckCircle2 className="w-3 h-3" />
                      Solved
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                      <Clock className="w-3 h-3" />
                      {day.estimatedMinutes || 20}m
                    </span>
                  )}
                </div>

                <div className="mt-2 text-xs font-bold truncate text-[#111827]">
                  {day.topicFocus}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 truncate">
                  {day.template?.summary || `Assigned Day ${day.dayNumber} template`}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Selected Day Template Inspector */}
        {activeDay && (
          <div className="lg:col-span-7 rounded-2xl border p-4 bg-white border-slate-200/90 shadow-xs flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#FF6B4A]">
                  Day {activeDay.dayNumber} Assigned Practice · {activeDay.difficulty || 'Medium'}
                </div>
                <h5 className="text-sm font-bold mt-0.5 text-[#111827]">
                  {activeDay.template?.title || activeDay.topicFocus}
                </h5>
              </div>

              <div className="inline-flex items-center p-0.5 rounded-full border bg-[#F7F8FC] border-slate-200 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setPreviewTab('design')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                    previewTab === 'design' ? 'bg-[#3B66FF] text-white' : 'text-slate-500'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>UI Design</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('tasks')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                    previewTab === 'tasks' ? 'bg-[#3B66FF] text-white' : 'text-slate-500'
                  }`}
                >
                  <ListChecks className="w-3 h-3" />
                  <span>Tasks ({(activeDay.practiceTasks || []).length})</span>
                </button>
              </div>
            </div>

            {previewTab === 'design' ? (
              <div className="rounded-xl overflow-hidden border border-slate-200/80 bg-[#F8FAFC] h-[220px]">
                <iframe
                  title={`Day ${activeDay.dayNumber} Target Design`}
                  srcDoc={buildDayPreviewSrcDoc(
                    activeDay.template?.errorlessHtml || activeDay.template?.targetHtml || '',
                    activeDay.track
                  )}
                  sandbox="allow-same-origin"
                  className="w-full h-full border-0"
                />
              </div>
            ) : (
              <div className="rounded-xl border p-3.5 bg-[#F7F8FC] border-slate-200/80 space-y-2.5 min-h-[220px]">
                <p className="text-xs leading-relaxed text-slate-600">
                  {activeDay.template?.objective}
                </p>
                <ul className="space-y-2">
                  {(activeDay.practiceTasks || []).map((task, idx) => (
                    <li
                      key={`task-${activeDay.dayNumber}-${idx}`}
                      className="flex items-start gap-2 text-xs text-slate-800"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#3B66FF]/15 text-[#3B66FF] text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-1 flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-slate-400">
                {(activeDay.template?.expectedRules || []).length} layout checks attached
              </span>
              <button
                type="button"
                onClick={() =>
                  onStartDayPractice?.(
                    String(activeDay.template?._id || activeDay.template?.id || '')
                  )
                }
                className="btn-accent px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                <span>Practice Day {activeDay.dayNumber}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
