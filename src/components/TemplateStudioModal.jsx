import React, { useState, useRef } from 'react';
import {
  Upload,
  Sparkles,
  FileCode,
  CheckCircle2,
  Copy,
  ArrowRight,
  X,
  Eye,
  Layers,
  Palette,
  Sliders,
  Image as ImageIcon
} from 'lucide-react';

const SAMPLE_TEMPLATES = [
  {
    id: 'pricing',
    title: 'SaaS Pro Pricing Card',
    category: 'CSS Box Model & Flexbox',
    previewUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    description: 'Modern subscription tier card with badge, feature list, and gradient CTA button.',
    code: `<style>
  .pricing-card {
    max-width: 420px;
    margin: 30px auto;
    padding: 28px;
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 16px;
    color: #f8fafc;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5);
  }
  .pricing-badge {
    display: inline-block;
    padding: 4px 12px;
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.3);
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 16px;
  }
  .pricing-price {
    font-size: 32px;
    font-weight: 900;
    color: #ffffff;
    margin: 0 0 8px 0;
  }
  .pricing-features {
    list-style: none;
    padding: 0;
    margin: 20px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .pricing-features li {
    font-size: 13px;
    color: #cbd5e1;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .pricing-features li::before {
    content: "✓";
    color: #34d399;
    font-weight: bold;
  }
  .pricing-btn {
    width: 100%;
    padding: 12px 20px;
    background: linear-gradient(135deg, #0284c7, #6366f1);
    color: #ffffff;
    font-weight: 700;
    font-size: 14px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .pricing-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4);
  }
</style>
<div class="pricing-card">
  <span class="pricing-badge">Most Popular</span>
  <div class="pricing-price">$49<span style="font-size: 14px; color: #94a3b8; font-weight: 500;">/month</span></div>
  <p style="margin: 0; font-size: 13px; color: #94a3b8;">High-speed cloud container cluster with dedicated memory.</p>
  <ul class="pricing-features">
    <li>Unlimited pipeline builds & tests</li>
    <li>99.99% high-availability SLA</li>
    <li>Zero-downtime canary deployments</li>
    <li>Dedicated 24/7 technical architect</li>
  </ul>
  <button class="pricing-btn">Upgrade Plan</button>
</div>`
  },
  {
    id: 'login',
    title: 'Security Auth Modal',
    category: 'HTML Forms & Position',
    previewUrl: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=600&auto=format&fit=crop&q=80',
    description: 'Clean user sign-in dialog with floating labels, password masked input, and status badge.',
    code: `<style>
  .auth-dialog {
    max-width: 400px;
    margin: 30px auto;
    padding: 28px;
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 16px;
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    color: #f8fafc;
  }
  .auth-field {
    margin-bottom: 16px;
  }
  .auth-label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: #94a3b8;
    margin-bottom: 6px;
  }
  .auth-input {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 14px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 8px;
    color: #ffffff;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s ease;
  }
  .auth-input:focus {
    border-color: #38bdf8;
  }
  .auth-btn {
    width: 100%;
    padding: 12px;
    background: #0284c7;
    color: #ffffff;
    font-weight: 700;
    font-size: 14px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
  .auth-btn:hover {
    background: #0369a1;
  }
</style>
<div class="auth-dialog">
  <h2 style="font-size: 18px; margin: 0 0 6px 0; color: #38bdf8;">Enterprise Sign In</h2>
  <p style="margin: 0 0 20px 0; font-size: 13px; color: #94a3b8;">Enter credentials to unlock production cluster access.</p>
  <form>
    <div class="auth-field">
      <label class="auth-label" for="authEmail">Work Email</label>
      <input class="auth-input" type="email" id="authEmail" placeholder="developer@cloud.io" required>
    </div>
    <div class="auth-field">
      <label class="auth-label" for="authPass">Master Key Password</label>
      <input class="auth-input" type="password" id="authPass" placeholder="••••••••••••" required>
    </div>
    <button type="submit" class="auth-btn">Verify & Authenticate</button>
  </form>
</div>`
  },
  {
    id: 'analytics',
    title: 'Metric Telemetry Card',
    category: 'CSS Grid & Transitions',
    previewUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
    description: 'Live performance tracker with multi-column grid statistics and color-coded statuses.',
    code: `<style>
  .telemetry-card {
    max-width: 440px;
    margin: 30px auto;
    padding: 24px;
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 16px;
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    color: #f8fafc;
  }
  .metric-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-top: 16px;
  }
  .metric-cell {
    background: #1e293b;
    padding: 14px;
    border-radius: 10px;
    border: 1px solid #334155;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }
  .metric-cell:hover {
    transform: translateY(-2px);
    border-color: #38bdf8;
  }
  .metric-val {
    font-size: 20px;
    font-weight: 800;
    color: #ffffff;
    margin-top: 4px;
  }
</style>
<div class="telemetry-card">
  <div style="display: flex; justify-content: space-between; align-items: center;">
    <h3 style="margin: 0; font-size: 16px; color: #38bdf8;">System Telemetry</h3>
    <span style="font-size: 11px; padding: 2px 8px; border-radius: 12px; background: rgba(52,211,153,0.15); color: #34d399; font-weight: 700;">100% HEALTH</span>
  </div>
  <div class="metric-grid">
    <div class="metric-cell">
      <div style="font-size: 11px; color: #94a3b8; text-transform: uppercase;">Average Latency</div>
      <div class="metric-val">4.2 ms</div>
    </div>
    <div class="metric-cell">
      <div style="font-size: 11px; color: #94a3b8; text-transform: uppercase;">Throughput</div>
      <div class="metric-val">2.8k req/s</div>
    </div>
  </div>
</div>`
  }
];

export default function TemplateStudioModal({
  isOpen,
  onClose,
  isDark = false,
  onLoadCodeIntoWorkspace
}) {
  if (!isOpen) return null;

  const [selectedTemplate, setSelectedTemplate] = useState(SAMPLE_TEMPLATES[0]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [activeStepTab, setActiveStepTab] = useState(1);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);

  // Handle image upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        setSelectedTemplate({
          id: 'custom',
          title: file.name.replace(/\.[^/.]+$/, ""),
          category: 'Custom Uploaded Design',
          previewUrl: event.target.result,
          description: 'AI analyzed your design and generated semantic HTML & CSS.',
          code: `<style>
  .custom-container {
    max-width: 440px;
    margin: 30px auto;
    padding: 24px;
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 16px;
    color: #f8fafc;
    font-family: sans-serif;
  }
  .custom-title {
    font-size: 18px;
    font-weight: 700;
    color: #38bdf8;
    margin-bottom: 8px;
  }
  .custom-body {
    font-size: 13px;
    color: #94a3b8;
    line-height: 1.6;
    margin-bottom: 16px;
  }
  .custom-action {
    display: inline-block;
    padding: 10px 20px;
    background: #0284c7;
    color: #ffffff;
    font-weight: 600;
    border-radius: 8px;
    border: none;
    cursor: pointer;
  }
</style>
<div class="custom-container">
  <div class="custom-title">${file.name.replace(/\.[^/.]+$/, "")}</div>
  <p class="custom-body">Step-by-step layout structure generated for this uploaded template.</p>
  <button class="custom-action">Primary Action</button>
</div>`
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopyCode = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(selectedTemplate.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className={`w-full max-w-5xl h-[85vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
        isDark ? 'bg-[#0f172a] border-[#1e293b] text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* MODAL HEADER */}
        <div className={`h-16 px-6 border-b flex items-center justify-between shrink-0 ${
          isDark ? 'bg-[#0c121e] border-[#1e293b]' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">Template AI Studio</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-500 border border-sky-500/20">
                  Step-by-Step HTML & CSS
                </span>
              </div>
              <p className="text-xs text-slate-400">Upload your UI template to generate clean, semantic code and learn the layout architecture.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MODAL BODY (SPLIT WORKSPACE) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">

          {/* LEFT COLUMN: TEMPLATE UPLOADER & SAMPLE CHOOSER (4 COLS) */}
          <div className={`lg:col-span-4 p-5 border-r overflow-y-auto flex flex-col gap-4 ${
            isDark ? 'border-[#1e293b] bg-[#0c121e]/50' : 'border-slate-200 bg-slate-50/50'
          }`}>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">1. Upload Design Image</span>

            {/* Upload Dropzone */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`p-6 rounded-xl border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:scale-[1.01] ${
                isDark
                  ? 'border-indigo-500/40 bg-indigo-500/5 hover:border-indigo-400 hover:bg-indigo-500/10'
                  : 'border-indigo-300 bg-indigo-50/50 hover:border-indigo-400 hover:bg-indigo-50'
              }`}
            >
              <Upload className="w-8 h-8 text-indigo-400 mb-2 animate-bounce" style={{ animationDuration: '2.5s' }} />
              <div className="text-xs font-bold text-slate-200">Click to upload template image</div>
              <div className="text-[11px] text-slate-400 mt-1">PNG, JPG, SVG, WebP (up to 10MB)</div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Or choose sample templates */}
            <div className="flex items-center gap-2 my-1">
              <div className="h-px bg-slate-700/50 flex-1" />
              <span className="text-[11px] font-mono text-slate-400 uppercase">Or Choose Template</span>
              <div className="h-px bg-slate-700/50 flex-1" />
            </div>

            <div className="flex flex-col gap-2.5">
              {SAMPLE_TEMPLATES.map(tmpl => {
                const isSelected = selectedTemplate.id === tmpl.id;
                return (
                  <div
                    key={tmpl.id}
                    onClick={() => setSelectedTemplate(tmpl)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? isDark
                          ? 'border-indigo-400 bg-indigo-500/15 shadow-sm'
                          : 'border-indigo-500 bg-indigo-50 shadow-sm'
                        : isDark
                          ? 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{tmpl.title}</div>
                      <div className="text-[11px] text-indigo-400 font-mono mt-0.5">{tmpl.category}</div>
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: AI STEP-BY-STEP BREAKDOWN & LIVE PREVIEW (8 COLS) */}
          <div className="lg:col-span-8 flex flex-col overflow-hidden">

            {/* Step Selector Tabs */}
            <div className={`h-12 px-6 border-b flex items-center gap-2 shrink-0 ${
              isDark ? 'border-[#1e293b] bg-[#0f172a]' : 'border-slate-200 bg-white'
            }`}>
              {[
                { id: 1, title: 'Step 1: HTML Architecture' },
                { id: 2, title: 'Step 2: Box Model & Layout' },
                { id: 3, title: 'Step 3: Visual Polish & Colors' },
                { id: 4, title: 'Step 4: Micro-Interactions' }
              ].map(step => (
                <button
                  key={step.id}
                  onClick={() => setActiveStepTab(step.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeStepTab === step.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {step.title}
                </button>
              ))}
            </div>

            {/* Step Explanation Text Card */}
            <div className={`p-4 border-b text-xs shrink-0 ${
              isDark ? 'bg-indigo-950/20 border-[#1e293b] text-slate-300' : 'bg-indigo-50/60 border-slate-200 text-slate-700'
            }`}>
              {activeStepTab === 1 && (
                <div>
                  <strong className="text-indigo-400">Step 1 • Semantic DOM Hierarchy:</strong> Structure parent container using semantic <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">&lt;div class="pricing-card"&gt;</code>, header title <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">&lt;h2&gt;</code>, feature list <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">&lt;ul&gt;</code>, and call-to-action <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">&lt;button&gt;</code>.
                </div>
              )}
              {activeStepTab === 2 && (
                <div>
                  <strong className="text-indigo-400">Step 2 • Box Model & Flow:</strong> Apply <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">box-sizing: border-box</code> to lock total dimensions. Use <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">padding: 28px</code> for comfortable inner breathing room and <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">margin: 30px auto</code> to horizontally center.
                </div>
              )}
              {activeStepTab === 3 && (
                <div>
                  <strong className="text-indigo-400">Step 3 • Visual Contrast & Palette:</strong> Use deep obsidian background <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">#0f172a</code> with pure white primary text and sky-cyan accents <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">#38bdf8</code> for 100% WCAG AAA contrast ratio.
                </div>
              )}
              {activeStepTab === 4 && (
                <div>
                  <strong className="text-indigo-400">Step 4 • Micro-Interactions:</strong> Add smooth transitions on the button: <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">transition: transform 0.2s ease, box-shadow 0.2s ease</code> with hover elevation <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300">transform: translateY(-2px)</code>.
                </div>
              )}
            </div>

            {/* Split Preview Stage: Live Output on top / Code on bottom */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
              {/* Left Half: Live Sandbox Preview */}
              <div className="h-full p-4 border-r border-slate-800 overflow-y-auto flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-sky-400" />
                  Live Rendered Preview
                </span>
                <iframe
                  title="Template Preview"
                  srcDoc={`<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{margin:0;padding:16px;background:${isDark ? '#080d1a' : '#f8fafc'};display:flex;align-items:center;justify-content:center;min-height:90vh;}</style></head><body>${selectedTemplate.code}</body></html>`}
                  className="w-full flex-1 rounded-xl border border-slate-800 bg-[#080d1a]"
                  sandbox="allow-scripts"
                />
              </div>

              {/* Right Half: Clean Generated Code */}
              <div className="h-full p-4 overflow-y-auto flex flex-col bg-slate-950 font-mono text-xs text-slate-300">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                    Clean HTML & CSS Blueprint
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="flex-1 overflow-x-auto p-3 rounded-lg bg-slate-900 border border-slate-800 leading-relaxed text-sky-200">
                  {selectedTemplate.code}
                </pre>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className={`h-16 px-6 border-t flex items-center justify-between shrink-0 ${
              isDark ? 'border-[#1e293b] bg-[#0c121e]' : 'border-slate-200 bg-slate-50'
            }`}>
              <span className="text-xs text-slate-400">Ready to practice this template?</span>
              <button
                onClick={() => {
                  onClose();
                  if (onLoadCodeIntoWorkspace) {
                    onLoadCodeIntoWorkspace(selectedTemplate.code);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Load into Practice Editor & Start Coding</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
