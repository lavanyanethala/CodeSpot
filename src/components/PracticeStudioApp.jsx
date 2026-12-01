import React, { useState, useEffect, useCallback } from 'react';
import AOS from 'aos';
import PracticeStudioNavbar from './PracticeStudioNavbar';
import PracticeStudioShowcase from './PracticeStudioShowcase';
import PracticeStudioGrid from './PracticeStudioGrid';
import PracticeStudioWorkspace from './PracticeStudioWorkspace';
import TemplateUploadModal from './TemplateUploadModal';
import StudioAuthPage from './StudioAuthPage';
import { StudioService } from '../services/studioService';

const EMPTY_METRICS = {
  totalChallenges: 19,
  solvedCount: 0,
  solvedIds: [],
  streakDays: 0,
  totalAttempts: 0,
  successfulPasses: 0,
  accuracyPercentage: 0,
  readinessLevel: 'Beginner',
  lastOpenedChallengeId: null,
  pinnedIds: []
};

export default function PracticeStudioApp() {
  const [currentUser, setCurrentUser] = useState(() => StudioService.getCurrentUser());
  const [items, setItems] = useState([]);
  const [metrics, setMetrics] = useState(EMPTY_METRICS);
  const [leaderboard, setLeaderboard] = useState(null);
  const [currentView, setCurrentView] = useState('overview'); // 'overview' | 'grid' | 'workspace'
  const [lastHomeView, setLastHomeView] = useState('overview'); // 'overview' | 'grid'
  const [catalogCategory, setCatalogCategory] = useState('ALL');
  const [catalogInstanceKey, setCatalogInstanceKey] = useState(0);
  const [activeItemId, setActiveItemId] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [builderInitialTab, setBuilderInitialTab] = useState('upload');

  const openBuilderModal = (tab = 'upload') => {
    setBuilderInitialTab(tab);
    setIsUploadModalOpen(true);
  };

  // Fetch full studio data, metrics & Top Performers (authenticated session)
  const fetchStudioData = useCallback(async () => {
    try {
      const data = await StudioService.getStudioData();
      if (data) {
        setItems(data.items || []);
        setMetrics(data.metrics || EMPTY_METRICS);
        if (data.leaderboard) {
          setLeaderboard(data.leaderboard);
        }
      }
    } catch (err) {
      console.error('Failed to fetch studio data:', err);
    }
  }, []);

  useEffect(() => {
    let active = true;
    StudioService.restoreSession().then((restoredUser) => {
      if (!active) return;
      setCurrentUser(restoredUser);
      if (restoredUser) {
        fetchStudioData();
      }
    });
    return () => {
      active = false;
    };
  }, [fetchStudioData]);

  useEffect(() => {
    if (!currentUser) return undefined;
    const timer = setTimeout(() => {
      AOS.refreshHard();
    }, 60);
    return () => clearTimeout(timer);
  }, [currentView, items.length, currentUser]);

  const handleAuthenticated = (user) => {
    setCurrentUser(user);
    setCurrentView('overview');
    setActiveItemId(null);
    fetchStudioData();
  };

  const handleLogout = async () => {
    await StudioService.logout();
    setCurrentUser(null);
    setLeaderboard(null);
    setMetrics(EMPTY_METRICS);
    setCurrentView('overview');
    setActiveItemId(null);
    setIsUploadModalOpen(false);
  };

  // Switch to Home Overview showcase
  const handleGoOverview = () => {
    setLastHomeView('overview');
    setCurrentView('overview');
    setActiveItemId(null);
    fetchStudioData();
  };

  // Switch to interactive Challenge Catalog grid (with optional preset category filter)
  const handleGoCatalog = (category = 'ALL') => {
    const nextCat = typeof category === 'string' ? category : 'ALL';
    setCatalogCategory(nextCat);
    setCatalogInstanceKey(prev => prev + 1);
    setLastHomeView('grid');
    setCurrentView('grid');
    setActiveItemId(null);
    fetchStudioData();
  };

  // Open an item directly into the Workspace (requires authenticated user)
  const handleOpenItem = (itemId) => {
    if (!currentUser) return;
    if (currentView === 'overview' || currentView === 'grid') {
      setLastHomeView(currentView);
    }
    setActiveItemId(itemId);
    setCurrentView('workspace');
  };

  // Resume Practice CTA: opens lastOpenedChallengeId or first unsolved item
  const handleResumePractice = () => {
    if (!currentUser) return;
    if (metrics.lastOpenedChallengeId) {
      handleOpenItem(metrics.lastOpenedChallengeId);
      return;
    }
    const firstUnsolved = items.find(i => !i.isSolved) || items[0];
    handleOpenItem(firstUnsolved?.id || firstUnsolved?._id || 'html-table-basic');
  };

  // When custom template is uploaded, open it straight into the workspace
  const handleTemplateUploaded = (newItem) => {
    if (newItem && (newItem.id || newItem._id)) {
      fetchStudioData();
      handleOpenItem(newItem.id || newItem._id);
    }
  };

  // Return to whichever Home view opened the workspace
  const handleBackFromWorkspace = () => {
    setCurrentView(lastHomeView || 'overview');
    setActiveItemId(null);
    fetchStudioData();
  };

  // Require user login with their own credentials before entering studio/workspace
  if (!currentUser) {
    return (
      <StudioAuthPage
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  return (
    <div className={`w-full flex flex-col bg-white text-[#111827] relative ${
      currentView === 'workspace'
        ? 'min-h-screen lg:h-screen lg:overflow-hidden overflow-x-clip'
        : 'min-h-screen overflow-x-clip'
    }`}>
      {/* Sticky Topbar */}
      <PracticeStudioNavbar
        currentView={currentView}
        metrics={metrics}
        currentUser={currentUser}
        onLogout={handleLogout}
        onGoOverview={handleGoOverview}
        onGoCatalog={() => handleGoCatalog('ALL')}
        onOpenStudio={handleResumePractice}
        onBackFromWorkspace={handleBackFromWorkspace}
        onOpenUploadModal={() => openBuilderModal('upload')}
        onLogoClick={handleGoOverview}
      />

      {/* Main Single Page Application Flow */}
      {currentView === 'overview' ? (
        <PracticeStudioShowcase
          metrics={metrics}
          onOpenItem={handleOpenItem}
          onOpenCatalog={handleGoCatalog}
          onOpenUploadModal={() => openBuilderModal('upload')}
          onResumePractice={handleResumePractice}
        />
      ) : currentView === 'grid' ? (
        <PracticeStudioGrid
          key={catalogInstanceKey}
          initialCategory={catalogCategory}
          items={items}
          metrics={metrics}
          currentUser={currentUser}
          leaderboard={leaderboard}
          onOpenItem={handleOpenItem}
          onOpenUploadModal={() => openBuilderModal('upload')}
          onOpenPlanner={() => openBuilderModal('planner')}
          onResumePractice={handleResumePractice}
        />
      ) : (
        <PracticeStudioWorkspace
          itemId={activeItemId}
          onProgressUpdate={fetchStudioData}
        />
      )}

      {/* Builder Modal (Template Upload + Day-Wise Planner) */}
      <TemplateUploadModal
        isOpen={isUploadModalOpen}
        initialTab={builderInitialTab}
        solvedIds={metrics.solvedIds || []}
        onClose={() => setIsUploadModalOpen(false)}
        onUploaded={handleTemplateUploaded}
        onPlanUpdated={fetchStudioData}
        onStartDayPractice={(templateId) => {
          fetchStudioData();
          handleOpenItem(templateId);
        }}
      />
    </div>
  );
}
