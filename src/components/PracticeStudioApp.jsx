import React, { useState, useEffect, useCallback, useRef } from 'react';
import AOS from 'aos';
import PracticeStudioNavbar from './PracticeStudioNavbar';
import PracticeStudioShowcase from './PracticeStudioShowcase';
import PracticeStudioGrid from './PracticeStudioGrid';
import PracticeStudioWorkspace from './PracticeStudioWorkspace';
import FrontendGamesArena from './FrontendGamesArena';
import TemplateUploadModal from './TemplateUploadModal';
import StudioAuthPage from './StudioAuthPage';
import { StudioService } from '../services/studioService';

const EMPTY_METRICS = {
  totalChallenges: 16,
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

function parseRouteFromLocation(loc) {
  if (!loc) {
    return {
      view: 'overview',
      itemId: null,
      category: 'ALL',
      lastHomeView: 'overview',
      modal: null
    };
  }
  const pathname = String(loc.pathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(loc.search || '');
  const modalParam = params.get('modal');
  const modal = modalParam === 'upload' || modalParam === 'planner' ? modalParam : null;
  const catParam = String(params.get('category') || 'ALL').toUpperCase();
  const validCat = ['ALL', 'HTML', 'CSS', 'BOOTSTRAP', 'CUSTOM'].includes(catParam)
    ? catParam
    : 'ALL';

  if (pathname === '/workspace' || pathname.startsWith('/workspace/')) {
    const rawId = pathname.slice('/workspace'.length).replace(/^\/+/, '');
    const decodedId = rawId ? decodeURIComponent(rawId) : null;
    return {
      view: 'workspace',
      itemId: decodedId || null,
      category: validCat,
      lastHomeView: 'grid',
      modal
    };
  }

  if (pathname === '/games' || pathname.startsWith('/games/')) {
    const rawSlug = pathname.slice('/games'.length).replace(/^\/+/, '').toLowerCase();
    const trackId =
      rawSlug === 'grid' || rawSlug === 'grid-garden' || rawSlug === 'cssgridgarden'
        ? 'grid'
        : rawSlug === 'flexbox' || rawSlug === 'flexbox-pond'
          ? 'flexbox'
          : null;
    return {
      view: 'games',
      itemId: trackId,
      category: validCat,
      lastHomeView: 'overview',
      modal
    };
  }

  if (pathname === '/challenges') {
    return {
      view: 'grid',
      itemId: null,
      category: validCat,
      lastHomeView: 'grid',
      modal
    };
  }

  return {
    view: 'overview',
    itemId: null,
    category: 'ALL',
    lastHomeView: 'overview',
    modal
  };
}

function buildUrlForRoute(route, preserveHash = '') {
  const params = new URLSearchParams();
  let path = '/';

  if (route.view === 'workspace') {
    path = route.itemId ? `/workspace/${encodeURIComponent(route.itemId)}` : '/workspace';
  } else if (route.view === 'games') {
    path = route.itemId === 'grid' ? '/games/grid' : '/games';
  } else if (route.view === 'grid') {
    path = '/challenges';
    if (route.category && route.category !== 'ALL') {
      params.set('category', route.category);
    }
  }

  if (route.modal === 'upload' || route.modal === 'planner') {
    params.set('modal', route.modal);
  }

  const query = params.toString();
  const hash = route.view === 'overview' && !route.modal ? preserveHash : '';
  return `${path}${query ? `?${query}` : ''}${hash}`;
}

export default function PracticeStudioApp() {
  const initialRoute = typeof window !== 'undefined'
    ? parseRouteFromLocation(window.location)
    : { view: 'overview', itemId: null, category: 'ALL', lastHomeView: 'overview', modal: null };

  const [currentUser, setCurrentUser] = useState(() => StudioService.getCurrentUser());
  const [items, setItems] = useState([]);
  const [metrics, setMetrics] = useState(EMPTY_METRICS);
  const [leaderboard, setLeaderboard] = useState(null);
  const [currentView, setCurrentView] = useState(initialRoute.view); // 'overview' | 'grid' | 'workspace' | 'games'
  const [lastHomeView, setLastHomeView] = useState(initialRoute.lastHomeView); // 'overview' | 'grid'
  const [catalogCategory, setCatalogCategory] = useState(initialRoute.category);
  const [catalogInstanceKey, setCatalogInstanceKey] = useState(0);
  const [activeItemId, setActiveItemId] = useState(initialRoute.itemId);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(Boolean(initialRoute.modal));
  const [builderInitialTab, setBuilderInitialTab] = useState(initialRoute.modal || 'upload');

  const historyDepthRef = useRef(0);
  const routeRef = useRef(initialRoute);
  const routeStackRef = useRef([initialRoute]);
  const backActionSeqRef = useRef(0);
  const backFallbackTimerRef = useRef(0);

  const applyRouteState = useCallback((nextRoute, { scrollTop = false } = {}) => {
    const prevView = routeRef.current?.view;
    routeRef.current = nextRoute;
    setCurrentView(nextRoute.view);
    setLastHomeView(nextRoute.lastHomeView || 'overview');
    setCatalogCategory(nextRoute.category || 'ALL');
    setActiveItemId(nextRoute.itemId || null);
    setIsUploadModalOpen(Boolean(nextRoute.modal));
    if (nextRoute.modal) {
      setBuilderInitialTab(nextRoute.modal);
    }
    if (scrollTop && prevView !== nextRoute.view && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigateToRoute = useCallback((nextRoute, { replace = false, preserveHash = '' } = {}) => {
    if (typeof window !== 'undefined' && backFallbackTimerRef.current) {
      window.clearTimeout(backFallbackTimerRef.current);
      backFallbackTimerRef.current = 0;
    }

    const prev = routeRef.current;
    const isSameRoute =
      prev &&
      prev.view === nextRoute.view &&
      (prev.itemId || null) === (nextRoute.itemId || null) &&
      (prev.category || 'ALL') === (nextRoute.category || 'ALL') &&
      (prev.modal || null) === (nextRoute.modal || null);

    if (replace || isSameRoute) {
      if (routeStackRef.current.length === 0) {
        routeStackRef.current = [nextRoute];
      } else {
        routeStackRef.current[routeStackRef.current.length - 1] = nextRoute;
      }
    } else {
      routeStackRef.current = [...routeStackRef.current.slice(-49), nextRoute];
    }

    if (typeof window !== 'undefined') {
      const targetUrl = buildUrlForRoute(nextRoute, preserveHash);
      if (replace || isSameRoute) {
        const depth = Number(window.history.state?.depth ?? historyDepthRef.current) || 0;
        historyDepthRef.current = depth;
        window.history.replaceState({ __codespot: true, depth, ...nextRoute }, '', targetUrl);
      } else {
        const currentDepth = Number(window.history.state?.depth ?? historyDepthRef.current) || 0;
        const nextDepth = currentDepth + 1;
        historyDepthRef.current = nextDepth;
        window.history.pushState({ __codespot: true, depth: nextDepth, ...nextRoute }, '', targetUrl);
      }
    }

    applyRouteState(nextRoute, { scrollTop: !nextRoute.modal });
  }, [applyRouteState]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const existingDepth = Number(window.history.state?.depth);
    const initialDepth = Number.isFinite(existingDepth) && existingDepth >= 0 ? existingDepth : 0;
    historyDepthRef.current = initialDepth;

    const normalizedRoute = parseRouteFromLocation(window.location);
    window.history.replaceState(
      { __codespot: true, depth: initialDepth, ...normalizedRoute },
      '',
      buildUrlForRoute(normalizedRoute, window.location.hash)
    );

    const handlePopState = (event) => {
      backActionSeqRef.current += 1;
      if (backFallbackTimerRef.current) {
        window.clearTimeout(backFallbackTimerRef.current);
        backFallbackTimerRef.current = 0;
      }

      const stateRoute = event.state?.__codespot
        ? event.state
        : parseRouteFromLocation(window.location);

      const nextDepth = Number(event.state?.depth);
      historyDepthRef.current = Number.isFinite(nextDepth) && nextDepth >= 0 ? nextDepth : 0;

      const resolved = {
        view: stateRoute.view || 'overview',
        itemId: stateRoute.itemId || null,
        category: stateRoute.category || 'ALL',
        lastHomeView: stateRoute.lastHomeView || (stateRoute.view === 'grid' ? 'grid' : 'overview'),
        modal: stateRoute.modal || null
      };

      if (routeStackRef.current.length > 1) {
        routeStackRef.current = routeStackRef.current.slice(0, -1);
      }
      if (routeStackRef.current.length === 0) {
        routeStackRef.current = [resolved];
      }

      applyRouteState(resolved, { scrollTop: !resolved.modal });
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (backFallbackTimerRef.current) {
        window.clearTimeout(backFallbackTimerRef.current);
      }
    };
  }, [applyRouteState]);

  const openBuilderModal = (tab = 'upload') => {
    const cleanTab = tab === 'planner' ? 'planner' : 'upload';
    const current = routeRef.current || {
      view: currentView,
      itemId: activeItemId,
      category: catalogCategory,
      lastHomeView,
      modal: null
    };
    navigateToRoute({
      ...current,
      modal: cleanTab
    });
  };

  const closeBuilderModal = () => {
    const current = routeRef.current || {
      view: currentView,
      itemId: activeItemId,
      category: catalogCategory,
      lastHomeView,
      modal: null
    };
    const closedRoute = { ...current, modal: null };

    if (typeof window !== 'undefined' && window.history.state?.modal && historyDepthRef.current > 0) {
      const seq = ++backActionSeqRef.current;
      window.history.back();
      backFallbackTimerRef.current = window.setTimeout(() => {
        if (backActionSeqRef.current === seq) {
          navigateToRoute(closedRoute, { replace: true });
        }
      }, 90);
      return;
    }
    navigateToRoute(closedRoute, { replace: true });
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
    const activeRoute = routeRef.current || {
      view: 'overview',
      itemId: null,
      category: 'ALL',
      lastHomeView: 'overview',
      modal: null
    };
    navigateToRoute(activeRoute, { replace: true });
    fetchStudioData();
  };

  const handleLogout = async () => {
    await StudioService.logout();
    setCurrentUser(null);
    setLeaderboard(null);
    setMetrics(EMPTY_METRICS);
    navigateToRoute(
      {
        view: 'overview',
        itemId: null,
        category: 'ALL',
        lastHomeView: 'overview',
        modal: null
      },
      { replace: true }
    );
  };

  // Switch to Home Overview showcase
  const handleGoOverview = () => {
    navigateToRoute({
      view: 'overview',
      itemId: null,
      category: 'ALL',
      lastHomeView: 'overview',
      modal: null
    });
    fetchStudioData();
  };

  // Switch to interactive Challenge Catalog grid (with optional preset category filter)
  const handleGoCatalog = (category = 'ALL') => {
    const nextCat = typeof category === 'string' ? category : 'ALL';
    setCatalogInstanceKey(prev => prev + 1);
    navigateToRoute({
      view: 'grid',
      itemId: null,
      category: nextCat,
      lastHomeView: 'grid',
      modal: null
    });
    fetchStudioData();
  };

  // Open an item directly into the Workspace (requires authenticated user)
  const handleOpenItem = (itemId) => {
    if (!currentUser) return;
    const prevHome =
      currentView === 'overview' || currentView === 'grid' ? currentView : lastHomeView;
    navigateToRoute({
      view: 'workspace',
      itemId: itemId || null,
      category: catalogCategory,
      lastHomeView: prevHome || 'overview',
      modal: null
    });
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
      const targetId = newItem.id || newItem._id;
      const prevHome =
        currentView === 'overview' || currentView === 'grid' ? currentView : lastHomeView;
      navigateToRoute(
        {
          view: 'workspace',
          itemId: targetId,
          category: catalogCategory,
          lastHomeView: prevHome || 'overview',
          modal: null
        },
        { replace: Boolean(window.history.state?.modal) }
      );
    }
  };

  // Return cleanly to previous view (never leaves user stuck if browser history was absorbed or absent)
  const handleBackFromWorkspace = () => {
    const fallbackView = (currentView === 'workspace' || currentView === 'games') && lastHomeView === 'grid'
      ? 'grid'
      : 'overview';
    const fallbackRoute = {
      view: fallbackView,
      itemId: null,
      category: fallbackView === 'grid' ? catalogCategory : 'ALL',
      lastHomeView: fallbackView,
      modal: null
    };

    const targetPrevRoute =
      routeStackRef.current.length > 1
        ? routeStackRef.current[routeStackRef.current.length - 2]
        : fallbackRoute;

    if (typeof window !== 'undefined' && window.history.state?.__codespot && historyDepthRef.current > 0) {
      const seq = ++backActionSeqRef.current;
      window.history.back();
      backFallbackTimerRef.current = window.setTimeout(() => {
        if (backActionSeqRef.current === seq) {
          if (routeStackRef.current.length > 1) {
            routeStackRef.current = routeStackRef.current.slice(0, -1);
          }
          navigateToRoute(targetPrevRoute, { replace: true });
          fetchStudioData();
        }
      }, 90);
      return;
    }

    if (routeStackRef.current.length > 1) {
      routeStackRef.current = routeStackRef.current.slice(0, -1);
    }
    navigateToRoute(targetPrevRoute, { replace: true });
    fetchStudioData();
  };

  const handleWorkspaceTemplateChange = (nextTemplateId) => {
    if (!nextTemplateId || currentView !== 'workspace') return;
    navigateToRoute(
      {
        view: 'workspace',
        itemId: nextTemplateId,
        category: catalogCategory,
        lastHomeView,
        modal: null
      },
      { replace: true }
    );
  };

  const handleGridCategoryChange = (nextCategory) => {
    if (currentView !== 'grid') return;
    navigateToRoute(
      {
        view: 'grid',
        itemId: null,
        category: nextCategory || 'ALL',
        lastHomeView: 'grid',
        modal: null
      },
      { replace: true }
    );
  };

  const handleGoGames = (trackId = null) => {
    const prevHome =
      currentView === 'overview' || currentView === 'grid' ? currentView : lastHomeView;
    navigateToRoute({
      view: 'games',
      itemId: trackId || null,
      category: catalogCategory,
      lastHomeView: prevHome || 'overview',
      modal: null
    });
  };

  const handleGameTrackChange = (nextTrackId) => {
    if (currentView !== 'games') return;
    navigateToRoute(
      {
        view: 'games',
        itemId: nextTrackId === 'grid' ? 'grid' : null,
        category: catalogCategory,
        lastHomeView,
        modal: null
      },
      { replace: true }
    );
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
      currentView === 'workspace' || currentView === 'games'
        ? 'min-h-screen lg:h-screen lg:overflow-hidden overflow-x-clip'
        : 'min-h-screen overflow-x-clip'
    }`}>
      {/* Sticky Topbar */}
      <PracticeStudioNavbar
        currentView={currentView}
        lastHomeView={lastHomeView}
        metrics={metrics}
        currentUser={currentUser}
        onLogout={handleLogout}
        onGoOverview={handleGoOverview}
        onGoCatalog={() => handleGoCatalog('ALL')}
        onGoGames={() => handleGoGames()}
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
          onCategoryChange={handleGridCategoryChange}
          onOpenItem={handleOpenItem}
          onOpenUploadModal={() => openBuilderModal('upload')}
          onOpenPlanner={() => openBuilderModal('planner')}
          onResumePractice={handleResumePractice}
        />
      ) : currentView === 'games' ? (
        <FrontendGamesArena
          initialTrackId={activeItemId === 'grid' ? 'grid' : 'flexbox'}
          onTrackChange={handleGameTrackChange}
        />
      ) : (
        <PracticeStudioWorkspace
          itemId={activeItemId}
          metrics={metrics}
          onTemplateChange={handleWorkspaceTemplateChange}
          onProgressUpdate={fetchStudioData}
        />
      )}

      {/* Builder Modal (Template Upload + Day-Wise Planner) */}
      <TemplateUploadModal
        isOpen={isUploadModalOpen}
        initialTab={builderInitialTab}
        solvedIds={metrics.solvedIds || []}
        onClose={closeBuilderModal}
        onUploaded={handleTemplateUploaded}
        onPlanUpdated={fetchStudioData}
        onStartDayPractice={(templateId) => {
          fetchStudioData();
          const prevHome =
            currentView === 'overview' || currentView === 'grid' ? currentView : lastHomeView;
          navigateToRoute(
            {
              view: 'workspace',
              itemId: templateId,
              category: catalogCategory,
              lastHomeView: prevHome || 'overview',
              modal: null
            },
            { replace: Boolean(window.history.state?.modal) }
          );
        }}
      />
    </div>
  );
}
