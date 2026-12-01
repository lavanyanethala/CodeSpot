import React, { useState, useRef } from 'react';
import { Upload, X, FileCode, CheckCircle2, AlertCircle, ArrowRight, CalendarDays } from 'lucide-react';
import { StudioService } from '../services/studioService';
import DayWisePlannerPanel from './DayWisePlannerPanel';

export default function TemplateUploadModal({
  isOpen,
  onClose,
  onUploaded,
  initialTab = 'upload',
  solvedIds = [],
  onStartDayPractice,
  onPlanUpdated
}) {
  const [tabOverride, setTabOverride] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const activeTab = tabOverride || initialTab || 'upload';

  const resetForm = () => {
    setDragActive(false);
    setSelectedFile(null);
    setImageDataUrl('');
    setTitle('');
    setNotes('');
    setCode('');
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    setTabOverride(null);
    resetForm();
    onClose();
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    setSelectedFile(file);
    setError('');
    if (!title) {
      // Pre-fill clean title from filename without capitalizing after apostrophes
      const cleanName = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]/g, ' ')
        .replace(/(^|\s)\S/g, (c) => c.toUpperCase());
      setTitle(cleanName);
    }

    if (file.name.match(/\.(html|htm|css|txt|json)$/i)) {
      setImageDataUrl('');
      const reader = new FileReader();
      reader.onload = (event) => {
        setCode(typeof event.target.result === 'string' ? event.target.result : '');
      };
      reader.readAsText(file);
    } else if (file.name.match(/\.(png|jpe?g|webp|gif|svg)$/i)) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageDataUrl(typeof event.target.result === 'string' ? event.target.result : '');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide a title for the template.');
      return;
    }
    if (!selectedFile && !code.trim()) {
      setError('Please attach an HTML/CSS or image file, or paste markup code.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const res = await StudioService.uploadCustomTemplate({
        title: title.trim(),
        notes: notes.trim(),
        code: code.trim(),
        file: selectedFile,
        imageDataUrl
      });

      if (res && res.success && res.data) {
        const created = res.data;
        resetForm();
        onUploaded(created);
        onClose();
      } else {
        setError(res?.message || 'Failed to upload template. Please check your markup.');
      }
    } catch (err) {
      console.error('Template upload error:', err);
      setError(err.message || 'Failed to save custom template.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm">
      <div
        className={`animate-modal-pop w-full ${
          activeTab === 'planner' ? 'max-w-4xl' : 'max-w-2xl'
        } rounded-3xl border shadow-2xl overflow-hidden transition-all bg-white border-slate-100 text-[#111827]`}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b bg-[#F7F8FC] border-slate-100 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                activeTab === 'planner'
                  ? 'bg-[#EEF2FF] text-[#3B66FF]'
                  : 'bg-[#FFF1EE] text-[#FF6B4A]'
              }`}>
                {activeTab === 'planner' ? <CalendarDays className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold tracking-tight text-[#111827]">
                    {activeTab === 'planner' ? 'Day-Wise Curriculum Planner' : 'Custom Template Builder'}
                  </h3>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold shrink-0 border bg-[#EEF2FF] text-[#3B66FF] border-[#DCE4FF]">
                    {activeTab === 'planner' ? 'STUDY PLAN' : 'TEMPLATE BUILDER'}
                  </span>
                </div>
                <p className="text-xs mt-0.5 text-slate-500">
                  {activeTab === 'planner'
                    ? 'Enter your curriculum to build day-wise UI templates and assign daily studio practice'
                    : 'Upload a design screenshot or HTML/CSS file to inspect its layout and starter code'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Builder"
              className="p-2 rounded-full border border-slate-200 hover:bg-white text-slate-500 hover:text-slate-900 cursor-pointer transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Builder Mode Switcher */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full border bg-white border-slate-200/90 self-start">
            <button
              type="button"
              onClick={() => setTabOverride('upload')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'upload'
                  ? 'bg-[#FF6B4A] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Template Upload</span>
            </button>

            <button
              type="button"
              onClick={() => setTabOverride('planner')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'planner'
                  ? 'bg-[#3B66FF] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Day-Wise Planner</span>
            </button>
          </div>
        </div>

        {activeTab === 'planner' ? (
          <div className="p-6 max-h-[75vh] overflow-y-auto">
            <DayWisePlannerPanel
              solvedIds={solvedIds}
              onPlanUpdated={onPlanUpdated}
              onStartDayPractice={(templateId) => {
                handleClose();
                onStartDayPractice?.(templateId);
              }}
            />
          </div>
        ) : (
        /* Form Body */
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Template Title */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider font-semibold mb-1.5 text-slate-500">
              Template Title
            </label>
            <input
              type="text"
              placeholder="e.g. Hero Section, Dashboard Stats Card, Pricing Matrix"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-xs font-medium px-4 py-2.5 rounded-xl border bg-[#F7F8FC] border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#3B66FF] transition-all focus:outline-none"
            />
          </div>

          {/* File Drag and Drop Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-150 ${
              dragActive
                ? 'border-[#3B66FF] bg-[#3B66FF]/10'
                : selectedFile
                  ? 'border-[#FF6B4A]/70 bg-[#FFF1EE]/40'
                  : 'border-slate-200 hover:border-[#3B66FF] bg-[#F7F8FC]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".html,.htm,.css,.txt,.json,.png,.jpg,.jpeg,.webp"
              onChange={handleFileChange}
              className="hidden"
            />
            {selectedFile ? (
              <div className="flex flex-col items-center gap-2 text-xs">
                {imageDataUrl ? (
                  <img
                    src={imageDataUrl}
                    alt={selectedFile.name}
                    className="h-24 w-auto max-w-[240px] rounded-xl object-cover border border-[#FF6B4A]/40 shadow-sm"
                  />
                ) : (
                  <CheckCircle2 className="w-8 h-8 text-[#3B66FF]" />
                )}
                <span className="font-semibold text-sm font-mono">{selectedFile.name}</span>
                <span className="text-slate-500">{(selectedFile.size / 1024).toFixed(1)} KB • Click to swap file</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1.5 text-xs">
                <FileCode className="w-8 h-8 text-[#3B66FF]" />
                <span className="font-semibold text-sm">Drop a Template Design Image or HTML/CSS File</span>
                <span className="text-slate-500 text-[11px] font-mono">Supports .png, .jpg, .webp screenshots or .html, .css files</span>
              </div>
            )}
          </div>

          {/* Raw Code Editor Paste (Optional Fallback) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-500">
                Or Paste HTML / CSS Markup Directly
              </label>
              {code && <span className="text-[10px] font-mono text-slate-500">{code.length} chars</span>}
            </div>
            <textarea
              rows={4}
              placeholder="<!-- Optional: paste HTML/CSS markup or upload a screenshot above -->"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full font-mono text-xs p-3.5 rounded-xl border bg-[#F7F8FC] border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#3B66FF] transition-all focus:outline-none"
            />
          </div>

          {/* Learning Notes or Target Objective */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider font-semibold mb-1.5 text-slate-500">
              Design Focus / Notes (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Match responsive 3-column grid, keep dark navbar contrast"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-xs font-medium px-4 py-2.5 rounded-xl border bg-[#F7F8FC] border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#3B66FF] transition-all focus:outline-none"
            />
          </div>

          {/* Action Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-full text-xs font-semibold border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-accent px-6 py-2.5 text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? (
                <span>Detecting Layout &amp; Building Template...</span>
              ) : (
                <>
                  <span>Build &amp; Open in Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
}
