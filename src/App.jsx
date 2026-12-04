import React, { useEffect } from 'react';
import PracticeStudioApp from './components/PracticeStudioApp';

function App() {
  useEffect(() => {
    localStorage.removeItem('app_theme');
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#111827] font-sans relative">
      <PracticeStudioApp />
    </div>
  );
}

export default App;
