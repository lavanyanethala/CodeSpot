import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Code2,
  Gamepad2,
  Home,
  LayoutGrid,
  LogOut,
  Search,
  Upload
} from 'lucide-react';
import CodeSpotLogo from './CodeSpotLogo';

export default function PracticeStudioNavbar({
  currentView = 'overview',
  lastHomeView = 'overview',
  metrics = {},
  currentUser = null,
  onLogout,
  onGoOverview,
  onGoCatalog,
  onGoGames,
  onOpenStudio,
  onBackFromWorkspace,
  onOpenUploadModal,
  onLogoClick
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const solvedCount = metrics.solvedCount || 0;
  const totalChallenges = metrics.totalChallenges || 19;
  const isWorkspace = currentView === 'workspace' || currentView === 'games';
  const showBackButton = currentView !== 'overview' && typeof onBackFromWorkspace === 'function';
  const backLabel = currentView === 'workspace' || currentView === 'games'
    ? lastHomeView === 'grid'
      ? 'Challenges'
      : 'Home'
    : 'Home';

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const runAndClose = useCallback((action) => {
    setIsMenuOpen(false);
    if (typeof action === 'function') {
      action();
    }
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const navItems = [
    {
      id: 'overview',
      label: 'Home',
      hint: 'Studio overview & showcase',
      icon: Home,
      active: currentView === 'overview',
      onClick: onGoOverview
    },
    {
      id: 'grid',
      label: 'Challenges',
      hint: 'Browse templates & leaderboard',
      icon: LayoutGrid,
      active: currentView === 'grid',
      onClick: onGoCatalog
    },
    {
      id: 'games',
      label: 'CSS Games',
      hint: 'Play Flexbox Pond & Grid Garden',
      icon: Gamepad2,
      active: currentView === 'games',
      onClick: onGoGames
    },
    {
      id: 'builder',
      label: 'Builder',
      hint: 'Custom upload & day-wise study plan',
      icon: Upload,
      active: false,
      onClick: onOpenUploadModal
    },
    {
      id: 'workspace',
      label: 'Workspace',
      hint: 'Code editor & live preview split view',
      icon: Code2,
      active: currentView === 'workspace',
      onClick: onOpenStudio
    }
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-xl border-b border-slate-200/75 text-[#0F172A]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Logo + Direct In-App Back Button on Sub-Pages */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => runAndClose(onLogoClick)}
              className="cursor-pointer group shrink-0 py-1 focus:outline-none"
              title="Return to CodeSpot Home"
            >
              <CodeSpotLogo variant="light" compact={isWorkspace} />
            </button>

            {showBackButton && (
              <button
                type="button"
                onClick={() => runAndClose(onBackFromWorkspace)}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-slate-200 bg-[#F7F8FC] hover:bg-white hover:border-[#3B66FF]/40 text-xs font-semibold text-slate-700 hover:text-[#3B66FF] transition-colors cursor-pointer shrink-0"
                title={`Back to ${backLabel}`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
                <span className="hidden sm:inline text-slate-400 font-normal">· {backLabel}</span>
              </button>
            )}
          </div>

          {/* Right: Minimal Hamburger Menu Bar Trigger */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="studio-navigation-menu"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            title={isMenuOpen ? 'Close menu' : 'Menu'}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer border ${
              isMenuOpen
                ? 'bg-[#0F172A] border-[#0F172A] text-white shadow-sm'
                : 'bg-transparent border-transparent text-[#0F172A] hover:bg-slate-100/90 hover:border-slate-200/80'
            }`}
          >
            <span className="relative w-5 h-3.5 flex flex-col justify-between items-end" aria-hidden="true">
              <span
                className={`block h-[2px] rounded-full bg-current transition-all duration-200 origin-center ${
                  isMenuOpen ? 'w-5 translate-y-[6px] rotate-45' : 'w-5'
                }`}
              />
              <span
                className={`block h-[2px] rounded-full bg-current transition-all duration-200 ${
                  isMenuOpen ? 'opacity-0 w-0' : 'w-3.5'
                }`}
              />
              <span
                className={`block h-[2px] rounded-full bg-current transition-all duration-200 origin-center ${
                  isMenuOpen ? 'w-5 -translate-y-[6px] -rotate-45' : 'w-5'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Expandable Menu Panel (Reveals All Existing Options On Click) */}
      {isMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-slate-900/15 backdrop-blur-[2px]"
          />

          <nav
            id="studio-navigation-menu"
            aria-label="Studio Menu"
            className="fixed top-[72px] right-4 sm:right-8 z-50 w-[min(360px,calc(100vw-2rem))] rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.16)] p-4 sm:p-5 space-y-4 animate-modal-pop"
          >
            {/* Menu Header & Solved Progress Counter */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-slate-400">
                Menu
              </span>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono tabular-nums border bg-[#F6F8FE] border-[#DCE4FF] text-[#1E293B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B66FF]" />
                <span>
                  <strong className="font-bold text-[#3B66FF]">{solvedCount}</strong>/{totalChallenges} Solved
                </span>
              </div>
            </div>

            {/* Quick Back Button inside Menu */}
            {showBackButton && (
              <button
                type="button"
                onClick={() => runAndClose(onBackFromWorkspace)}
                className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold border bg-[#F7F8FC] border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4 text-slate-600" />
                  <span>Back to {backLabel}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}

            {/* Primary Views */}
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => runAndClose(item.onClick)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-all duration-150 cursor-pointer ${
                      item.active
                        ? 'bg-[#0F172A] text-white shadow-[0_10px_22px_rgba(15,23,42,0.18)]'
                        : 'text-[#0F172A] hover:bg-[#F3F5FB]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          item.active ? 'bg-white/10 text-[#FF6B4A]' : 'bg-[#F3F5FB] text-slate-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold leading-tight">{item.label}</div>
                        <div
                          className={`text-[11px] truncate mt-0.5 ${
                            item.active ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {item.hint}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${item.active ? 'text-white/70' : 'text-slate-300'}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Quick Tools */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => runAndClose(onGoCatalog)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200/90 bg-[#FAFBFD] text-xs font-medium text-slate-700 hover:border-[#3B66FF]/40 hover:bg-[#EEF2FF]/70 hover:text-[#3B66FF] transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>

              {onOpenUploadModal && (
                <button
                  type="button"
                  onClick={() => runAndClose(onOpenUploadModal)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200/90 bg-[#FAFBFD] text-xs font-medium text-slate-700 hover:border-[#FF6B4A]/40 hover:bg-[#FFF1EE]/80 hover:text-[#FF6B4A] transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                </button>
              )}
            </div>

            {/* Signed-In User & Logout */}
            {currentUser && (
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs"
                    style={{ backgroundColor: currentUser.avatarColor || '#3B66FF' }}
                  >
                    {String(currentUser.name || currentUser.username || 'U').charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="text-xs font-semibold text-[#111827] truncate">{currentUser.name}</div>
                    {currentUser.username && (
                      <div className="text-[11px] font-mono text-slate-400 truncate">
                        @{currentUser.username}
                      </div>
                    )}
                  </div>
                </div>

                {onLogout && (
                  <button
                    type="button"
                    onClick={() => runAndClose(onLogout)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                )}
              </div>
            )}
          </nav>
        </>
      )}
    </>
  );
}
