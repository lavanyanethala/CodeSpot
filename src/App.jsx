import React, { useState, useEffect, useCallback } from 'react';
import PracticeStudioApp from './components/PracticeStudioApp';
import StudioIntroOverlay from './components/StudioIntroOverlay';

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    localStorage.removeItem('app_theme');
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#111827] font-sans relative">
      {showIntro && <StudioIntroOverlay onComplete={handleIntroComplete} />}
      <PracticeStudioApp />
    </div>
  );
}

export default App;
