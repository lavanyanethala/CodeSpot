import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus
} from 'lucide-react';
import { StudioService } from '../services/studioService';
import CodeSpotLogo from './CodeSpotLogo';

export default function StudioAuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isEphemeralAuth, setIsEphemeralAuth] = useState(false);
  const [ephemeralNotice, setEphemeralNotice] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ephemeralAuth) {
          setIsEphemeralAuth(true);
          if (data?.mongoNotice) {
            setEphemeralNotice(data.mongoNotice);
          }
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMsg('');
  };

  const previewHandle =
    mode === 'register'
      ? (name.trim() || username.trim() || 'New Learner')
      : (identifier.trim() || 'Your Studio Profile');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (mode === 'register') {
      if (!name.trim() || !email.trim() || password.length < 4) {
        setErrorMsg('Please enter your name, email address, and a password (at least 4 characters).');
        return;
      }
    } else if (!identifier.trim() || !password) {
      setErrorMsg('Please enter your email or username and password.');
      return;
    }

    setSubmitting(true);
    try {
      const result =
        mode === 'register'
          ? await StudioService.register({
              name: name.trim(),
              username: username.trim(),
              email: email.trim(),
              password
            })
          : await StudioService.login({
              identifier: identifier.trim(),
              password
            });

      if (!result?.success || !result.user) {
        setErrorMsg(result?.message || 'Authentication failed. Please check your credentials.');
        return;
      }

      onAuthenticated?.(result.user);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to reach studio server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col justify-between bg-white text-[#111827]">
      {/* Crisp Studio Backdrop */}
      <div className="studio-grid-bg absolute inset-0 pointer-events-none" />

      {/* Subtle Curved Horizon Hairline Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        className="pointer-events-none absolute left-0 right-0 top-[28%] w-full opacity-75"
      >
        <path
          d="M-60 240 Q 210 155 430 220"
          stroke="rgba(59, 102, 255, 0.14)"
          strokeWidth="1.2"
        />
        <path
          d="M1010 215 Q 1245 145 1510 228"
          stroke="rgba(255, 107, 74, 0.16)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Top Brand Bar */}
      <header className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <CodeSpotLogo variant="light" />

        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono border bg-[#F7F8FC] border-slate-200 text-slate-600">
          <Lock className="w-3 h-3 text-[#FF6B4A]" />
          <span>Authentication Required</span>
        </span>
      </header>

      {/* Centered Studio Sign In Container */}
      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center justify-center">
        <div className="text-center space-y-2 mb-6">
          <h1 className="text-4xl sm:text-5xl tracking-tight font-medium text-[#111827]">
            Make it{' '}
            <span className="font-editorial italic font-normal text-[1.15em]">yours</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {mode === 'login'
              ? 'Enter your own studio credentials to open the workspace'
              : 'Choose a username and credentials for your CodeSpot profile'}
          </p>
        </div>

        {/* Double-Halo Pill Profile Preview */}
        <div className="w-full max-w-sm mx-auto mb-6 px-3 py-2 rounded-full flex items-center gap-3 bg-white/95 border border-slate-200/90 shadow-[0_0_0_5px_rgba(15,23,42,0.03),0_14px_34px_rgba(15,23,42,0.08)] text-[#111827]">
          <span
            className="w-8 h-8 rounded-full shrink-0 shadow-inner ring-1 ring-white/25"
            style={{
              background:
                'radial-gradient(circle at 30% 30%, #7DD3FC 0%, #34D399 28%, #F59E0B 58%, #1E293B 88%)'
            }}
          />
          <span className="flex-1 text-center pr-8 text-xs sm:text-sm font-medium truncate">
            {previewHandle}
          </span>
        </div>

        {/* Main Light Auth Form Card */}
        <section className="w-full">
          <div className="max-w-md w-full mx-auto rounded-3xl p-6 sm:p-8 border border-slate-200/80 bg-white shadow-[0_22px_50px_rgba(15,23,42,0.08)]">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 p-1 rounded-2xl border mb-5 bg-[#F7F8FC] border-slate-200/70">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-slate-500 hover:text-[#111827]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'register'
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-slate-500 hover:text-[#111827]'
                }`}
              >
                Create Account
              </button>
            </div>

            {isEphemeralAuth && (
              <div
                role="status"
                className="mb-4 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-800 text-[11px] leading-relaxed"
              >
                <strong>Temporary Vercel Storage:</strong>{' '}
                {ephemeralNotice || (
                  <>
                    <code>MONGODB_URI</code> is not set in Vercel yet, so registered accounts reset when serverless
                    instances recycle. Add a MongoDB Atlas URI in Vercel Settings for permanent login persistence.
                  </>
                )}
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mb-4 px-3.5 py-2.5 rounded-xl bg-rose-500/10 border border-rose-300/60 text-rose-600 text-xs font-medium"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' ? (
                <>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="auth-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="auth-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Student User"
                        autoComplete="name"
                        className="w-full h-11 pl-10 pr-4 rounded-xl border text-sm focus:border-[#3B66FF] focus:outline-none bg-white border-slate-200 text-[#111827] placeholder:text-slate-400"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="auth-username"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Username <span className="text-slate-400 font-normal">(optional handle)</span>
                    </label>
                    <div className="relative">
                      <span className="text-xs font-mono text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        @
                      </span>
                      <input
                        id="auth-username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="student_dev"
                        autoComplete="username"
                        className="w-full h-11 pl-8 pr-4 rounded-xl border text-sm font-mono focus:border-[#3B66FF] focus:outline-none bg-white border-slate-200 text-[#111827] placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="auth-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="auth-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="w-full h-11 pl-10 pr-4 rounded-xl border text-sm focus:border-[#3B66FF] focus:outline-none bg-white border-slate-200 text-[#111827] placeholder:text-slate-400"
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-identifier"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Email or Username
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-identifier"
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="you@example.com or @username"
                      autoComplete="username"
                      className="w-full h-11 pl-10 pr-4 rounded-xl border text-sm focus:border-[#3B66FF] focus:outline-none bg-white border-slate-200 text-[#111827] placeholder:text-slate-400"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === 'register' ? 'At least 4 characters' : 'Enter your password'}
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                    className="w-full h-11 pl-10 pr-11 rounded-xl border text-sm focus:border-[#3B66FF] focus:outline-none bg-white border-slate-200 text-[#111827] placeholder:text-slate-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-accent w-full h-11 justify-center text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                {mode === 'register' ? <UserPlus className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                <span>
                  {submitting
                    ? 'Authenticating...'
                    : mode === 'register'
                      ? 'Create Account & Enter Studio'
                      : 'Sign In to Workspace'}
                </span>
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
              {mode === 'login' ? (
                <>
                  New to CodeSpot?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className="font-semibold text-[#3B66FF] hover:underline cursor-pointer"
                  >
                    Create your account
                  </button>
                </>
              ) : (
                <>
                  Already have credentials?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-[#3B66FF] hover:underline cursor-pointer"
                  >
                    Sign in instead
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
