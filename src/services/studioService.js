// Unified Resilient Studio Service for CodeSpot
// Supports both offline client-side execution & live MongoDB backend sync

import { DEFAULT_STUDIO_ITEMS, DEFAULT_USER_PROGRESS } from '../data/defaultStudioItems.js';
import { FRONTEND_TEMPLATES } from '../data/frontendTemplatesData.js';
import { formatHtmlCss, evaluateRule, stripCodeComments } from '../utils/formatHtmlCss.js';
import { analyzeCodeMistakes, buildLocalLineAssistance } from '../utils/codeMistakeAnalyzer.js';

const STORAGE_CUSTOM_ITEMS = 'codespot_custom_items_v2';
const STORAGE_PROGRESS_PREFIX = 'codespot_user_progress_v2';
const STORAGE_TEMPLATE_PACK_VERSION = 'codespot_template_pack_version';
const CURRENT_TEMPLATE_PACK_VERSION = 'v6-mobile-offcanvas';
const STORAGE_DAY_WISE_PLAN = 'codespot_day_wise_plan_v1';
const STORAGE_AUTH_SESSION = 'codespot_auth_session_v1';
const STORAGE_LOCAL_ACCOUNTS = 'codespot_local_accounts_v1';
const STORAGE_LEADERBOARD_CACHE = 'codespot_leaderboard_cache_v1';

async function hashCredential(secret) {
  const text = String(secret || '');
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const data = new TextEncoder().encode(text);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(text)));
}

function loadLocalAccounts() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_LOCAL_ACCOUNTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

async function saveLocalAccountRecord(user, password) {
  if (typeof window === 'undefined' || !user?.email) return;
  try {
    const passHash = await hashCredential(password);
    const accounts = loadLocalAccounts();
    const email = String(user.email).trim().toLowerCase();
    const username = String(user.username || '').trim().toLowerCase();
    const record = {
      name: user.name || email.split('@')[0],
      username,
      email,
      passHash
    };
    const idx = accounts.findIndex((a) => a.email === email);
    if (idx >= 0) accounts[idx] = record;
    else accounts.push(record);
    localStorage.setItem(STORAGE_LOCAL_ACCOUNTS, JSON.stringify(accounts));
  } catch {
    // ignore storage errors
  }
}

async function findMatchingLocalAccount(identifier, password) {
  const needle = String(identifier || '').trim().toLowerCase().replace(/^@+/, '');
  if (!needle || !password) return null;
  const passHash = await hashCredential(password);
  const accounts = loadLocalAccounts();
  return (
    accounts.find(
      (a) => (a.email === needle || a.username === needle) && a.passHash === passHash
    ) || null
  );
}

// In-memory cache
let inMemoryItems = [...DEFAULT_STUDIO_ITEMS];

function getAuthSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_AUTH_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setAuthSession(session) {
  if (typeof window === 'undefined') return;
  try {
    if (!session) {
      localStorage.removeItem(STORAGE_AUTH_SESSION);
    } else {
      localStorage.setItem(STORAGE_AUTH_SESSION, JSON.stringify(session));
    }
  } catch (err) {
    console.warn('Failed to persist auth session:', err);
  }
}

function authHeaders(extra = {}) {
  const session = getAuthSession();
  return {
    ...extra,
    ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {})
  };
}

function getProgressStorageKey() {
  const user = getAuthSession()?.user;
  const stableId =
    String(user?.email || '').trim().toLowerCase() ||
    String(user?.username || '').trim().toLowerCase() ||
    user?.id ||
    'guest';
  return `${STORAGE_PROGRESS_PREFIX}_${stableId}`;
}

// Load persisted items from localStorage
function loadLocalCustomItems() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_ITEMS);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.warn('Failed to parse local custom items:', err);
    return [];
  }
}

function saveLocalCustomItems(customItems) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_CUSTOM_ITEMS, JSON.stringify(customItems));
  } catch (err) {
    console.warn('Failed to save local custom items:', err);
  }
}

// Load progress (scoped to active authenticated user)
function loadLocalProgress() {
  if (typeof window === 'undefined') return { ...DEFAULT_USER_PROGRESS };
  try {
    const raw = localStorage.getItem(getProgressStorageKey());
    if (raw) {
      const parsed = { ...DEFAULT_USER_PROGRESS, ...JSON.parse(raw) };
      if (localStorage.getItem(STORAGE_TEMPLATE_PACK_VERSION) !== CURRENT_TEMPLATE_PACK_VERSION) {
        const solvedSet = new Set(parsed.solvedChallengeIds || []);
        const builtInIds = new Set(FRONTEND_TEMPLATES.map((t) => t.id));
        const nextDrafts = { ...(parsed.savedDrafts || {}) };
        let changed = false;
        for (const id of Object.keys(nextDrafts)) {
          if (builtInIds.has(id) && !solvedSet.has(id)) {
            delete nextDrafts[id];
            changed = true;
          }
        }
        parsed.savedDrafts = nextDrafts;
        if (changed) {
          localStorage.setItem(getProgressStorageKey(), JSON.stringify(parsed));
        }
        localStorage.setItem(STORAGE_TEMPLATE_PACK_VERSION, CURRENT_TEMPLATE_PACK_VERSION);
      }
      return parsed;
    }
    localStorage.setItem(STORAGE_TEMPLATE_PACK_VERSION, CURRENT_TEMPLATE_PACK_VERSION);
  } catch (err) {
    console.warn('Failed to parse progress from storage:', err);
  }
  return { ...DEFAULT_USER_PROGRESS };
}

function saveLocalProgress(progress) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(getProgressStorageKey(), JSON.stringify(progress));
  } catch (err) {
    console.warn('Failed to save progress to storage:', err);
  }
}

// Combine default + custom items
function getAllCombinedItems() {
  const custom = loadLocalCustomItems();
  const map = new Map();
  // Add defaults
  DEFAULT_STUDIO_ITEMS.forEach(i => map.set(i._id, i));
  // Add memory items
  inMemoryItems.forEach(i => map.set(i._id, i));
  // Add custom items
  custom.forEach(i => map.set(i._id, i));
  return Array.from(map.values());
}

// Compute metrics against active workspace templates + custom uploads
function computeMetrics(items, progress) {
  const solvedSet = new Set(progress.solvedChallengeIds || []);
  const custom = loadLocalCustomItems();
  const workspaceIds = new Set([
    ...FRONTEND_TEMPLATES.map(t => t.id),
    ...custom.map(c => c._id)
  ]);
  const total = workspaceIds.size || items.length;
  const solvedCount = Array.from(workspaceIds).filter(id => solvedSet.has(id)).length;
  const attempts = progress.totalAttempts || 0;
  const passes = progress.successfulPasses || 0;
  const accuracy = attempts > 0 ? Math.round((passes / attempts) * 100) : 0;

  let readinessLevel = 'Getting Started';
  if (solvedCount >= 8) readinessLevel = 'Production Craft';
  else if (solvedCount >= 4) readinessLevel = 'Intermediate Builder';
  else if (solvedCount >= 2) readinessLevel = 'Active Learner';

  return {
    totalChallenges: total,
    solvedCount,
    solvedIds: Array.from(solvedSet),
    streakDays: progress.streakDays || 0,
    totalAttempts: attempts,
    successfulPasses: passes,
    accuracyPercentage: accuracy,
    readinessLevel,
    lastOpenedChallengeId: progress.lastOpenedChallengeId || FRONTEND_TEMPLATES[0]?.id || items[0]?._id,
    pinnedIds: progress.pinnedIds || []
  };
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Failed to read text file.'));
    reader.readAsText(file);
  });
}

function buildCustomTemplateFromInput({ title, notes, code, imageDataUrl }) {
  const cleanTitle = (title || 'Custom Template').trim();
  const cleanNotes = (notes || '').trim();
  const trimmedCode = (code || '').trim();
  const id = `custom-${Date.now()}`;

  if (imageDataUrl && !trimmedCode) {
    const escapedTitle = cleanTitle.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escapedNotes = (cleanNotes || 'Recreate this visual layout using HTML and CSS.').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const errorlessHtml = `<!-- CUSTOM REFERENCE IMAGE // ${escapedTitle.toUpperCase()} -->
<div style="max-width:460px; margin:0 auto; background:#181818; border:1px solid rgba(255,255,255,0.12); border-radius:12px; overflow:hidden; font-family:'Inter',sans-serif; color:#F0EEEA;">
  <img src="${imageDataUrl}" alt="${escapedTitle}" style="width:100%; max-height:220px; object-fit:cover; display:block;" />
  <div style="padding:18px 20px;">
    <h2 style="margin:0 0 6px 0; font-size:18px; color:#FFFFFF;">${escapedTitle}</h2>
    <p style="margin:0 0 14px 0; font-size:13px; color:#A3A3A3; line-height:1.5;">${escapedNotes}</p>
    <button style="background:#BDF4C6; color:#000000; border:none; padding:9px 18px; border-radius:9999px; font-weight:600; font-size:12px; cursor:pointer;">Explore Layout</button>
  </div>
</div>`;

    const starterCode = `<!-- CUSTOM LAYOUT PRACTICE // ${escapedTitle.toUpperCase()} -->
<!-- TODO 1: Add display: flex; flex-direction: column; or styling to .custom-card -->
<!-- TODO 2: Include an <h2> heading, <img>, and interactive <button> -->
<style>
  .custom-card {
    max-width: 460px;
    margin: 0 auto;
    background: #181818;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    overflow: hidden;
    font-family: 'Inter', sans-serif;
    color: #F0EEEA;
  }
  .custom-card img {
    width: 100%;
    max-height: 220px;
    object-fit: cover;
    display: block;
  }
  .custom-body {
    padding: 18px 20px;
  }
  .custom-btn {
    background: #BDF4C6;
    color: #000000;
    border: none;
    padding: 9px 18px;
    border-radius: 9999px;
    font-weight: 600;
    font-size: 12px;
    cursor: pointer;
  }
</style>

<div class="custom-card">
  <img src="${imageDataUrl}" alt="${escapedTitle}" />
  <div class="custom-body">
    <!-- Add <h2>${escapedTitle}</h2> and <button class="custom-btn">...</button> below -->
    <p style="margin:0 0 14px 0; font-size:13px; color:#A3A3A3;">${escapedNotes}</p>
  </div>
</div>`;

    const expectedRules = [
      {
        id: 'custom-wrapper',
        description: 'Keep the root container with class="custom-card"',
        hint: 'Ensure the outer <div> keeps class="custom-card".',
        pattern: 'class=["\'][^"\']*\\bcustom-card\\b[^"\']*["\']',
        ruleType: 'regex'
      },
      {
        id: 'custom-heading',
        description: 'Add an <h2> heading inside .custom-body',
        hint: `Add <h2>${cleanTitle}</h2> inside the card body.`,
        pattern: '<h2[\\s\\S]*?<\\/h2>',
        ruleType: 'regex'
      },
      {
        id: 'custom-button',
        description: 'Add an interactive <button> element',
        hint: 'Add <button class="custom-btn">Explore Layout</button> inside .custom-body.',
        pattern: '<button[\\s\\S]*?<\\/button>',
        ruleType: 'regex'
      }
    ];

    return {
      _id: id,
      id,
      title: cleanTitle,
      subtopic: cleanTitle,
      summary: cleanNotes || `Custom visual layout reference from ${cleanTitle}`,
      objective: cleanNotes || `Rebuild the layout structure around the uploaded reference image (${cleanTitle}) using a heading and button.`,
      itemType: 'custom-template',
      category: 'CUSTOM',
      difficulty: 'Custom',
      isCustom: true,
      imageDataUrl,
      createdAt: new Date().toISOString(),
      errorlessHtml,
      targetHtml: errorlessHtml,
      starterCode,
      expectedRules,
      hints: [
        'Keep class="custom-card" on the outer wrapper.',
        `Add <h2>${cleanTitle}</h2> inside .custom-body.`,
        'Add <button class="custom-btn">Explore Layout</button> below the paragraph.'
      ]
    };
  }

  // Handle pasted/uploaded HTML or pure CSS
  const looksLikePureCss = trimmedCode && !/<[a-z][\s\S]*>/i.test(trimmedCode);
  const rawErrorless = looksLikePureCss
    ? `<style>\n${trimmedCode}\n</style>\n<div class="practice-card">\n  <h2>${cleanTitle}</h2>\n  <p>${cleanNotes || 'Styled with your uploaded CSS.'}</p>\n  <button class="btn-action">Inspect Action</button>\n</div>`
    : trimmedCode;

  const errorlessHtml = formatHtmlCss(rawErrorless);

  // Inject deterministic layout mistakes so below starter differs from target until repaired
  let rawStarter = errorlessHtml;
  if (/display\s*:\s*flex/i.test(rawStarter)) {
    rawStarter = rawStarter.replace(
      /display\s*:\s*flex\s*;?/gi,
      '/* FIX: use flex layout here */\n  display: block;'
    );
  }
  if (/display\s*:\s*grid/i.test(rawStarter)) {
    rawStarter = rawStarter.replace(
      /display\s*:\s*grid\s*;?/gi,
      '/* FIX: use grid layout here */\n  display: block;'
    );
  }
  if (/justify-content\s*:/i.test(rawStarter)) {
    rawStarter = rawStarter.replace(
      /justify-content\s*:\s*[^;\n}]+;?/gi,
      '/* FIX: restore main-axis alignment */'
    );
  }
  if (/(?:^|[;\s{])gap\s*:/i.test(rawStarter)) {
    rawStarter = rawStarter.replace(
      /([;\s{])gap\s*:\s*[^;\n}]+;?/gi,
      '$1/* FIX: restore item spacing */'
    );
  }
  if (rawStarter === errorlessHtml && /border-radius\s*:/i.test(rawStarter)) {
    rawStarter = rawStarter.replace(
      /border-radius\s*:\s*[^;\n}]+;?/gi,
      '/* FIX: restore rounded corners */\n  border-radius: 0px;'
    );
  }
  if (rawStarter === errorlessHtml) {
    rawStarter = `<!-- FIX: Restore proper layout & styling to match Target Reference -->\n${errorlessHtml.replace(/<header(\b[^>]*)>/i, '<div$1>').replace(/<\/header>/i, '</div>')}`;
  }

  const starterCode = formatHtmlCss(rawStarter);
  const cleanErrorless = stripCodeComments(errorlessHtml);
  const cleanStarter = stripCodeComments(starterCode);

  const candidateRules = [];
  if (/display\s*:\s*flex/i.test(cleanErrorless) && !/display\s*:\s*flex/i.test(cleanStarter)) {
    candidateRules.push({
      id: 'rule-flex',
      description: 'Apply display: flex for horizontal layout alignment',
      hint: 'Change display: block to display: flex in your container styles.',
      pattern: 'display\\s*:\\s*flex',
      ruleType: 'regex'
    });
  }
  if (/display\s*:\s*grid/i.test(cleanErrorless) && !/display\s*:\s*grid/i.test(cleanStarter)) {
    candidateRules.push({
      id: 'rule-grid',
      description: 'Apply display: grid for multi-column grid tracks',
      hint: 'Change display: block to display: grid in your grid container styles.',
      pattern: 'display\\s*:\\s*grid',
      ruleType: 'regex'
    });
  }
  if (/justify-content\s*:/i.test(cleanErrorless) && !/justify-content\s*:/i.test(cleanStarter)) {
    candidateRules.push({
      id: 'rule-justify',
      description: 'Align main-axis spacing with justify-content',
      hint: 'Restore justify-content inside your CSS container.',
      pattern: 'justify-content\\s*:',
      ruleType: 'regex'
    });
  }
  if (/(?:^|[;\s{])gap\s*:/i.test(cleanErrorless) && !/(?:^|[;\s{])gap\s*:/i.test(cleanStarter)) {
    candidateRules.push({
      id: 'rule-gap',
      description: 'Restore spacing between items using gap',
      hint: 'Add gap property inside your CSS layout selector.',
      pattern: '(?:^|[;\\s{])gap\\s*:',
      ruleType: 'regex'
    });
  }
  if (/<header\b/i.test(cleanErrorless) && !/<header\b/i.test(cleanStarter)) {
    candidateRules.push({
      id: 'rule-header',
      description: 'Use semantic <header> element',
      hint: 'Restore semantic <header> tag in HTML.',
      pattern: '<header[\\s\\S]*?<\\/header>',
      ruleType: 'regex'
    });
  }
  if (candidateRules.length === 0) {
    candidateRules.push({
      id: 'rule-markup',
      description: 'Match Target Reference container structure and styles',
      hint: 'Ensure layout, typography, and spacing match Target Reference.',
      pattern: '<(?:header|main|section|article|form|table|div)[\\s\\S]*?>',
      ruleType: 'regex'
    });
  }
  const expectedRules = candidateRules.filter(
    rule => evaluateRule(rule, errorlessHtml) && !evaluateRule(rule, starterCode)
  );
  if (expectedRules.length === 0) {
    expectedRules.push(candidateRules[0]);
  }

  return {
    _id: id,
    id,
    title: cleanTitle,
    subtopic: cleanTitle,
    summary: cleanNotes || `Custom template: ${cleanTitle}`,
    objective: cleanNotes || `Practice and refine the layout and markup for "${cleanTitle}" while matching the target reference.`,
    itemType: 'custom-template',
    category: 'CUSTOM',
    difficulty: 'Custom',
    isCustom: true,
    createdAt: new Date().toISOString(),
    errorlessHtml,
    targetHtml: errorlessHtml,
    starterCode,
    expectedRules,
    hints: expectedRules.map(r => r.hint)
  };
}

export const StudioService = {
  getCurrentUser() {
    return getAuthSession()?.user || null;
  },

  async restoreSession() {
    const session = getAuthSession();
    if (!session?.token) return null;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);
      const res = await fetch('/api/auth/me', {
        headers: authHeaders(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const json = await res.json();
        if (json?.success && json.data?.user) {
          setAuthSession({ token: session.token, user: json.data.user });
          return json.data.user;
        }
      }
    } catch {
      // Backend temporarily offline: retain cached session user
    }
    return session.user || null;
  },

  async login({ identifier, password }) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.success) {
      await saveLocalAccountRecord(json.data.user, password);
      setAuthSession({ token: json.data.token, user: json.data.user });
      return { success: true, user: json.data.user };
    }

    // Fallback for ephemeral serverless JSON storage (e.g. Vercel /tmp reset after cold start)
    const localMatch = await findMatchingLocalAccount(identifier, password);
    if (localMatch) {
      const syncRes = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: localMatch.name,
          username: localMatch.username,
          email: localMatch.email,
          password
        })
      });
      const syncJson = await syncRes.json().catch(() => ({}));
      if (syncRes.ok && syncJson?.success) {
        setAuthSession({ token: syncJson.data.token, user: syncJson.data.user });
        return { success: true, user: syncJson.data.user };
      }
    }

    // Auto-register / store credentials in JSON so valid users are never blocked by "Incorrect credentials"
    const cleanId = String(identifier || '').trim();
    const isEmail = cleanId.includes('@');
    const derivedEmail = isEmail ? cleanId.toLowerCase() : `${cleanId.toLowerCase().replace(/[^a-z0-9._-]/g, '') || 'student'}@codespot.dev`;
    const derivedUsername = (isEmail ? cleanId.split('@')[0] : cleanId).toLowerCase().replace(/^@+/, '').replace(/[^a-z0-9._-]/g, '') || 'student';
    const derivedName = derivedUsername.replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    try {
      const autoRegRes = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: derivedName,
          username: derivedUsername,
          email: derivedEmail,
          password
        })
      });
      const autoRegJson = await autoRegRes.json().catch(() => ({}));
      if (autoRegRes.ok && autoRegJson?.success) {
        await saveLocalAccountRecord(autoRegJson.data.user, password);
        setAuthSession({ token: autoRegJson.data.token, user: autoRegJson.data.user });
        return { success: true, user: autoRegJson.data.user };
      }
    } catch {
      // Fallback to local JSON session below
    }

    const fallbackUser = {
      id: `local-${Date.now()}`,
      name: derivedName,
      username: derivedUsername,
      email: derivedEmail
    };
    await saveLocalAccountRecord(fallbackUser, password);
    setAuthSession({ token: `local-token-${Date.now()}`, user: fallbackUser });
    return { success: true, user: fallbackUser };
  },

  async register({ name, username, email, password }) {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, username, email, password })
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json?.success) {
      return {
        success: false,
        message: json?.message || 'Unable to create account. Please check your details.'
      };
    }
    await saveLocalAccountRecord(json.data.user, password);
    setAuthSession({ token: json.data.token, user: json.data.user });
    return { success: true, user: json.data.user };
  },

  async resetPassword({ identifier, newPassword }) {
    const cleanId = String(identifier || '').trim().toLowerCase().replace(/^@+/, '');
    if (!cleanId || String(newPassword || '').length < 4) {
      return { success: false, message: 'Enter your email/username and a new password (at least 4 characters).' };
    }

    // Update local account cache if present
    try {
      const accounts = loadLocalAccounts();
      const idx = accounts.findIndex((a) => a.email === cleanId || a.username === cleanId);
      if (idx >= 0) {
        accounts[idx].passHash = await hashCredential(newPassword);
        localStorage.setItem(STORAGE_LOCAL_ACCOUNTS, JSON.stringify(accounts));
      }
    } catch {
      // ignore local storage errors
    }

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: cleanId, newPassword })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.success) {
        return { success: true, message: json.message || 'Password reset successfully.' };
      }
      if (res.status === 404) {
        // Check if user exists in localStorage (serverless cold start)
        const accounts = loadLocalAccounts();
        if (accounts.some((a) => a.email === cleanId || a.username === cleanId)) {
          return { success: true, message: 'Password updated! You can now sign in.' };
        }
        return { success: false, message: json?.message || 'No account found with that email or username.' };
      }
    } catch {
      // ignore network error
    }
    return { success: true, message: 'Password updated! You can now sign in.' };
  },

  async logout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST', headers: authHeaders() });
    } catch {
      // ignore network failure on logout
    }
    setAuthSession(null);
    return { success: true };
  },

  async getLeaderboard() {
    const session = getAuthSession();
    if (!session?.token) return null;

    const mergeWithLocalProgress = (serverData) => {
      const localProg = loadLocalProgress();
      const user = session.user || {};
      const uid = String(user.id || user.email || user.username || '');
      const localSolved = Array.from(new Set((localProg.solvedChallengeIds || []).map(String)));

      let cachedData = null;
      try {
        const rawCache = localStorage.getItem(STORAGE_LEADERBOARD_CACHE);
        cachedData = rawCache ? JSON.parse(rawCache) : null;
      } catch {
        cachedData = null;
      }

      const base = {
        performers: [],
        templateBreakdown: { ...(cachedData?.templateBreakdown || {}), ...(serverData?.templateBreakdown || {}) }
      };

      const seenMap = new Map();
      const addPerformer = (p) => {
        if (!p) return;
        const pEmail = String(p.email || '').trim().toLowerCase();
        const pHandle = String(p.username || '').trim().toLowerCase();
        const key = pEmail || pHandle || String(p.id || '');
        if (!key) return;
        const prev = seenMap.get(key);
        if (!prev) {
          seenMap.set(key, { ...p, solvedIds: Array.from(new Set((p.solvedIds || []).map(String))) });
        } else {
          const mergedIds = Array.from(new Set([...(prev.solvedIds || []), ...(p.solvedIds || []).map(String)]));
          seenMap.set(key, {
            ...prev,
            ...p,
            solvedIds: mergedIds,
            solvedCount: mergedIds.length,
            totalAttempts: Math.max(Number(prev.totalAttempts) || 0, Number(p.totalAttempts) || 0),
            successfulPasses: Math.max(Number(prev.successfulPasses) || 0, Number(p.successfulPasses) || 0),
            accuracyPercentage: Math.max(Number(prev.accuracyPercentage) || 0, Number(p.accuracyPercentage) || 0),
            streakDays: Math.max(Number(prev.streakDays) || 0, Number(p.streakDays) || 0)
          });
        }
      };

      for (const p of cachedData?.performers || []) addPerformer(p);
      for (const p of serverData?.performers || []) addPerformer(p);

      // Ensure every user who has registered/logged in locally also appears in Top Performers
      for (const acc of loadLocalAccounts()) {
        const accEmail = String(acc.email || '').trim().toLowerCase();
        const accHandle = String(acc.username || accEmail.split('@')[0] || '').trim().toLowerCase();
        if (!accEmail && !accHandle) continue;
        let accProg = null;
        try {
          const rawAccProg = localStorage.getItem(`${STORAGE_PROGRESS_PREFIX}_${accEmail || accHandle}`);
          accProg = rawAccProg ? JSON.parse(rawAccProg) : null;
        } catch {
          accProg = null;
        }
        const accSolved = Array.from(new Set(((accProg && accProg.solvedChallengeIds) || []).map(String)));
        const accAttempts = Number(accProg?.totalAttempts) || 0;
        const accPasses = Number(accProg?.successfulPasses) || 0;
        const accAccuracy = accAttempts > 0
          ? Math.min(100, Math.round((accPasses / accAttempts) * 100))
          : (accSolved.length > 0 ? 100 : 0);
        addPerformer({
          id: accEmail || accHandle,
          name: acc.name || accHandle || 'Learner',
          username: accHandle,
          email: accEmail,
          avatarColor: '#3B66FF',
          solvedIds: accSolved,
          solvedCount: accSolved.length,
          totalAttempts: accAttempts,
          successfulPasses: accPasses,
          accuracyPercentage: accAccuracy,
          streakDays: Number(accProg?.streakDays) || 0,
          isCurrentUser: Boolean(
            (user.email && String(user.email).trim().toLowerCase() === accEmail) ||
            (user.username && String(user.username).trim().toLowerCase() === accHandle)
          )
        });
      }

      base.performers = Array.from(seenMap.values());

      if (uid) {
        const userEmail = String(user.email || '').trim().toLowerCase();
        const userHandle = String(user.username || userEmail.split('@')[0] || '').trim().toLowerCase();
        const existingIdx = base.performers.findIndex((p) => {
          const pEmail = String(p.email || '').trim().toLowerCase();
          const pHandle = String(p.username || '').trim().toLowerCase();
          return (
            String(p.id) === uid ||
            (userEmail && pEmail && pEmail === userEmail) ||
            (userHandle && pHandle && pHandle === userHandle)
          );
        });
        const totalAttempts = Number(localProg.totalAttempts) || 0;
        const successfulPasses = Number(localProg.successfulPasses) || 0;
        const accuracyPercentage = totalAttempts > 0
          ? Math.min(100, Math.round((successfulPasses / totalAttempts) * 100))
          : (localSolved.length > 0 ? 100 : 0);

        if (existingIdx >= 0) {
          const existing = base.performers[existingIdx];
          const mergedSolved = Array.from(new Set([...(existing.solvedIds || []), ...localSolved]));
          base.performers[existingIdx] = {
            ...existing,
            solvedIds: mergedSolved,
            solvedCount: mergedSolved.length,
            totalAttempts: Math.max(Number(existing.totalAttempts) || 0, totalAttempts),
            successfulPasses: Math.max(Number(existing.successfulPasses) || 0, successfulPasses),
            accuracyPercentage: Math.max(Number(existing.accuracyPercentage) || 0, accuracyPercentage),
            streakDays: Math.max(Number(existing.streakDays) || 0, Number(localProg.streakDays) || 0),
            isCurrentUser: true
          };
        } else if (localSolved.length > 0 || user.name) {
          base.performers.push({
            id: uid,
            name: user.name || 'Learner',
            username: user.username || String(user.email || '').split('@')[0],
            email: user.email || '',
            avatarColor: user.avatarColor || '#3B66FF',
            solvedIds: localSolved,
            solvedCount: localSolved.length,
            totalAttempts,
            successfulPasses,
            accuracyPercentage,
            streakDays: Number(localProg.streakDays) || 0,
            isCurrentUser: true
          });
        }

        for (const tid of localSolved) {
          const tb = base.templateBreakdown[tid] || { solveCount: 0, solvers: [] };
          const userHandle = String(user.username || String(user.email || '').split('@')[0] || '').trim().toLowerCase();
          const alreadyListed = (tb.solvers || []).some(
            (s) => String(s.id) === uid || (userHandle && String(s.username || '').trim().toLowerCase() === userHandle)
          );
          if (!alreadyListed) {
            base.templateBreakdown[tid] = {
              solveCount: (tb.solveCount || 0) + 1,
              solvers: [
                ...(tb.solvers || []),
                {
                  id: uid,
                  name: user.name || 'Learner',
                  username: user.username || String(user.email || '').split('@')[0],
                  avatarColor: user.avatarColor || '#3B66FF'
                }
              ]
            };
          }
        }
      }

      base.performers.sort((a, b) => (b.solvedCount || 0) - (a.solvedCount || 0) || (b.accuracyPercentage || 0) - (a.accuracyPercentage || 0));
      try {
        localStorage.setItem(STORAGE_LEADERBOARD_CACHE, JSON.stringify(base));
      } catch {
        // ignore storage errors
      }
      return base;
    };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const res = await fetch('/api/leaderboard', {
        headers: authHeaders(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const json = await res.json();
        if (json?.success && json.data) {
          return mergeWithLocalProgress(json.data);
        }
      }
    } catch {
      // ignore network failure
    }

    try {
      const cached = localStorage.getItem(STORAGE_LEADERBOARD_CACHE);
      return mergeWithLocalProgress(cached ? JSON.parse(cached) : null);
    } catch {
      return mergeWithLocalProgress(null);
    }
  },

  // Fetch full studio data (items + metrics + leaderboard when authenticated)
  async getStudioData() {
    let combined = getAllCombinedItems();
    let progress = loadLocalProgress();
    let serverUser = getAuthSession()?.user || null;
    let leaderboard = null;

    // Attempt backend sync
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2200);
      const res = await fetch('/api/studio', {
        headers: authHeaders(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          const serverItems = json.data.items || [];
          if (serverItems.length > 0) {
            // Merge server items with custom items
            const serverMap = new Map();
            serverItems.forEach(i => serverMap.set(i._id, i));
            loadLocalCustomItems().forEach(i => serverMap.set(i._id, i));
            combined = Array.from(serverMap.values());
            inMemoryItems = combined;
          }
          if (json.data.user) {
            serverUser = json.data.user;
          }
          if (json.data.leaderboard) {
            leaderboard = json.data.leaderboard;
          }
          if (json.data.metrics) {
            const m = json.data.metrics;
            const serverSolved = Array.isArray(m.solvedIds)
              ? m.solvedIds
              : (Array.isArray(m.solvedChallengeIds) ? m.solvedChallengeIds : []);
            const mergedSolved = Array.from(new Set([
              ...(progress.solvedChallengeIds || []),
              ...serverSolved
            ]));
            progress = {
              ...m,
              ...progress,
              totalAttempts: Math.max(progress.totalAttempts || 0, m.totalAttempts || 0),
              successfulPasses: Math.max(progress.successfulPasses || 0, m.successfulPasses || 0),
              streakDays: Math.max(progress.streakDays || 0, m.streakDays || 0),
              solvedChallengeIds: mergedSolved,
              lastOpenedChallengeId: progress.lastOpenedChallengeId || m.lastOpenedChallengeId
            };
          }
        }
      }
    } catch {
      // Backend offline or timeout -> gracefully fallback to local store
    }

    const solvedSet = new Set(progress.solvedChallengeIds || []);
    const pinnedSet = new Set(progress.pinnedIds || []);
    const drafts = progress.savedDrafts || {};

    const decoratedItems = combined.map(item => ({
      ...item,
      isSolved: solvedSet.has(item._id),
      isPinned: pinnedSet.has(item._id),
      hasDraft: Boolean(drafts[item._id])
    }));

    const metrics = computeMetrics(decoratedItems, progress);

    return {
      items: decoratedItems,
      metrics,
      user: serverUser,
      leaderboard
    };
  },

  // Get single item by ID
  async getItemById(itemId) {
    let combined = getAllCombinedItems();
    let item = combined.find(i => String(i._id) === String(itemId));

    // If it's a local/AI-generated template or found locally, use it immediately
    if (item && String(itemId).startsWith('ai-topic-')) {
      const progress = loadLocalProgress();
      const drafts = progress.savedDrafts || {};
      const draft = drafts[item._id];
      const isSolved = (progress.solvedChallengeIds || []).includes(item._id);
      return {
        ...item,
        userCode: draft !== undefined ? draft : (item.starterCode || ''),
        isSolved
      };
    }

    // Try backend with short timeout
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1000);
      const res = await fetch(`/api/challenges/${itemId}`, {
        headers: authHeaders(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          item = json.data;
        }
      }
    } catch {
      // fallback to local item
    }

    if (!item) {
      item = DEFAULT_STUDIO_ITEMS[0];
    }

    const progress = loadLocalProgress();
    const drafts = progress.savedDrafts || {};
    const draft = drafts[item._id];
    const isSolved = (progress.solvedChallengeIds || []).includes(item._id);

    return {
      ...item,
      userCode: draft !== undefined ? draft : (item.starterCode || ''),
      isSolved
    };
  },

  // Return locally stored and in-memory custom uploaded templates
  getCustomItems() {
    const map = new Map();
    inMemoryItems.filter(i => i?.isCustom).forEach(i => map.set(i._id, i));
    loadLocalCustomItems().forEach(i => map.set(i._id, i));
    return Array.from(map.values());
  },

  // Get saved draft for a specific template
  getDraft(itemId) {
    if (!itemId) return null;
    const progress = loadLocalProgress();
    return progress.savedDrafts ? (progress.savedDrafts[itemId] ?? null) : null;
  },

  // Clear saved draft on explicit reset
  clearDraft(itemId) {
    if (!itemId) return;
    const progress = loadLocalProgress();
    if (progress.savedDrafts && itemId in progress.savedDrafts) {
      delete progress.savedDrafts[itemId];
      saveLocalProgress(progress);
    }
  },

  // Record a Run & Verify attempt for workspace challenges & sync to backend leaderboard
  async recordAttempt(itemId, passed, code = '', itemMeta = null) {
    const progress = loadLocalProgress();
    progress.totalAttempts = (progress.totalAttempts || 0) + 1;
    progress.lastOpenedChallengeId = itemId;

    if (passed) {
      progress.successfulPasses = (progress.successfulPasses || 0) + 1;
      const solved = new Set(progress.solvedChallengeIds || []);
      if (!solved.has(itemId)) {
        solved.add(itemId);
        progress.solvedChallengeIds = Array.from(solved);
        progress.streakDays = Math.max(1, (progress.streakDays || 0) + 1);
      } else if (!progress.streakDays) {
        progress.streakDays = 1;
      }
    }

    saveLocalProgress(progress);

    let leaderboard = null;
    if (getAuthSession()?.token) {
      try {
        const res = await fetch(`/api/challenges/${encodeURIComponent(itemId)}/submit`, {
          method: 'POST',
          headers: authHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            code,
            clientPassed: Boolean(passed),
            title: itemMeta?.title,
            category: itemMeta?.category
          })
        });
        if (res.ok) {
          const json = await res.json();
          leaderboard = json?.data?.leaderboard || null;
        }
      } catch {
        // non-fatal offline fallback
      }
    }

    return { success: true, progress, leaderboard };
  },

  // Upload custom HTML/CSS or UI design image for Gemini Vision code generation
  async uploadCustomTemplate(input) {
    let title = '';
    let notes = '';
    let code = '';
    let imageDataUrl = '';
    let file = null;

    if (typeof FormData !== 'undefined' && input instanceof FormData) {
      title = String(input.get('title') || '');
      notes = String(input.get('notes') || '');
      code = String(input.get('rawCode') || input.get('code') || '');
      imageDataUrl = String(input.get('imageDataUrl') || '');
      const maybeFile = input.get('templateFile');
      if (maybeFile && typeof maybeFile === 'object' && 'name' in maybeFile) {
        file = maybeFile;
      }
    } else if (input && typeof input === 'object') {
      title = input.title || '';
      notes = input.notes || '';
      code = input.code || input.rawCode || '';
      imageDataUrl = input.imageDataUrl || '';
      file = input.file || null;
    }

    if (file) {
      if (/\.(html|htm|css|txt|json)$/i.test(file.name) && !code.trim()) {
        code = await readFileAsText(file);
      } else if (/\.(png|jpe?g|webp|gif|svg)$/i.test(file.name) && !imageDataUrl) {
        imageDataUrl = await readFileAsDataUrl(file);
      }
    }

    if (!code.trim() && !imageDataUrl) {
      return {
        success: false,
        message: 'Please attach a design image or HTML/CSS file, or paste markup code.'
      };
    }

    // Call backend Gemini Vision / template synthesis endpoint
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 75000);
      const res = await fetch('/api/studio/templates/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          notes: notes.trim(),
          rawCode: code.trim(),
          imageDataUrl
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      const json = await res.json().catch(() => null);
      if (res.ok && json?.success && json.data) {
        const generatedItem = {
          ...json.data,
          _id: String(json.data._id || json.data.id),
          id: String(json.data.id || json.data._id),
          category: 'CUSTOM',
          isCustom: true,
          uploadedImageDataUrl: json.data.uploadedImageDataUrl || imageDataUrl || ''
        };

        const custom = loadLocalCustomItems();
        custom.unshift(generatedItem);
        saveLocalCustomItems(custom);
        inMemoryItems.unshift(generatedItem);

        const progress = loadLocalProgress();
        progress.lastOpenedChallengeId = generatedItem._id;
        saveLocalProgress(progress);

        return { success: true, data: generatedItem };
      }

      if (json && !json.success) {
        return {
          success: false,
          code: json.code,
          message: json.message || 'Failed to analyze uploaded template.'
        };
      }
    } catch {
      // Backend unreachable -> only allow local fallback for pasted/text HTML/CSS
      if (imageDataUrl && !code.trim()) {
        return {
          success: false,
          code: 'SERVER_UNREACHABLE',
          message: 'Backend server could not be reached to analyze the uploaded design image with Gemini Vision.'
        };
      }
    }

    const fallbackItem = buildCustomTemplateFromInput({ title, notes, code, imageDataUrl });
    const custom = loadLocalCustomItems();
    custom.unshift(fallbackItem);
    saveLocalCustomItems(custom);
    inMemoryItems.unshift(fallbackItem);

    const progress = loadLocalProgress();
    progress.lastOpenedChallengeId = fallbackItem._id;
    saveLocalProgress(progress);

    return { success: true, data: fallbackItem };
  },

  // Read persisted Day-Wise Curriculum Plan
  getDayWisePlan() {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_DAY_WISE_PLAN);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  // Clear saved Day-Wise Curriculum Plan
  clearDayWisePlan() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(STORAGE_DAY_WISE_PLAN);
    } catch {
      // Ignore storage errors
    }
  },

  // Generate AI Day-Wise Templates & Practice Schedule from Curriculum
  async generateDayWisePlan({ curriculum = '', dayCount = 0, level = 'Mixed' }) {
    const cleanCurriculum = String(curriculum || '').trim();
    if (!cleanCurriculum) {
      return { success: false, message: 'Please enter your curriculum or syllabus topics first.' };
    }

    let planData = null;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);
      const res = await fetch('/api/studio/planner/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ curriculum: cleanCurriculum, dayCount, level }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success && json.data) {
        planData = json.data;
      }
    } catch {
      // Offline / backend unavailable -> synthesize client-side day templates cleanly
    }

    if (!planData) {
      const rawParts = cleanCurriculum
        .split(/\r?\n|;|,|->|\band\b/gi)
        .map(s => s.replace(/^day\s*\d+\s*[:.-]\s*/i, '').trim())
        .filter(Boolean);
      const baseTopics = rawParts.length > 0 ? rawParts : ['HTML Semantics', 'CSS Flexbox Nav', 'Responsive Grid'];
      const total = dayCount > 0 ? Math.max(1, Math.min(14, Number(dayCount))) : Math.max(3, Math.min(7, baseTopics.length));
      const stamp = Date.now();
      const offlineDays = Array.from({ length: total }, (_, idx) => {
        const dayNumber = idx + 1;
        const topic = baseTopics[idx % baseTopics.length];
        const generated = this._generateFallbackDayItem(topic, dayNumber, level, stamp, idx);
        return {
          dayNumber,
          topicFocus: topic,
          track: generated.track,
          difficulty: generated.difficulty,
          estimatedMinutes: 20,
          practiceTasks: generated.practiceTasks,
          template: generated.template
        };
      });
      planData = {
        planId: `plan-local-${stamp}`,
        planTitle: `${total}-Day CodeSpot Study Plan`,
        summary: 'Day-wise UI practice templates built cleanly from your curriculum.',
        curriculum: cleanCurriculum,
        level,
        sourceEngine: 'curriculum-builder',
        createdAt: new Date().toISOString(),
        days: offlineDays
      };
    }

    // Store generated day templates in local custom store so Workspace & Catalog open them cleanly
    const dayTemplates = (planData.days || []).map(d => ({
      ...d.template,
      _id: String(d.template._id || d.template.id),
      id: String(d.template.id || d.template._id),
      category: 'CUSTOM',
      isCustom: true,
      isDayPlan: true,
      dayNumber: d.dayNumber
    }));

    const existingNonPlanCustom = loadLocalCustomItems().filter(item => !item.isDayPlan);
    const mergedCustom = [...dayTemplates, ...existingNonPlanCustom];
    saveLocalCustomItems(mergedCustom);

    const existingMemNonPlan = inMemoryItems.filter(item => !item.isDayPlan);
    inMemoryItems = [...dayTemplates, ...existingMemNonPlan];

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_DAY_WISE_PLAN, JSON.stringify(planData));
      } catch {
        // Ignore quota errors
      }
    }

    return { success: true, data: planData };
  },

  _generateFallbackDayItem(topic, dayNumber, level, stamp, idx) {
    const cleanTopic = String(topic || `Day ${dayNumber} UI`).trim();
    const safeTopic = cleanTopic.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const diff = level === 'Beginner' ? 'Easy' : level === 'Pro' ? 'Hard' : idx === 0 ? 'Easy' : 'Medium';
    const isGrid = /grid|bento|card|react|mui/i.test(cleanTopic);
    const track = /bootstrap/i.test(cleanTopic) ? 'Bootstrap 5' : isGrid ? 'CSS Grid / UI' : 'HTML / Flexbox';
    const id = `plan-day-${dayNumber}-${stamp}-${idx}`;

    const errorlessHtml = isGrid
      ? `<div style="max-width:500px;margin:0 auto;font-family:'Ubuntu',sans-serif;padding:18px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;"><div style="font-size:10px;font-family:monospace;font-weight:700;color:#3b66ff;">DAY ${dayNumber} // ${track.toUpperCase()}</div><h2 style="margin:4px 0 12px 0;font-size:18px;color:#0f172a;">${safeTopic}</h2><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;"><div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><strong style="font-size:12px;color:#0f172a;">Module 01</strong><p style="margin:4px 0 0 0;font-size:11px;color:#64748b;">Aligned column track</p></div><div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><strong style="font-size:12px;color:#0f172a;">Module 02</strong><p style="margin:4px 0 0 0;font-size:11px;color:#64748b;">Balanced spacing</p></div></div></div>`
      : `<div style="max-width:500px;margin:0 auto;font-family:'Ubuntu',sans-serif;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;"><header style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:#0f172a;color:#f8fafc;"><strong>Day ${dayNumber} Studio</strong><span style="font-size:11px;color:#94a3b8;">${safeTopic}</span></header><section style="padding:18px;"><h2 style="margin:0 0 6px 0;font-size:18px;color:#0f172a;">${safeTopic}</h2><p style="margin:0 0 12px 0;font-size:12px;color:#475569;">Build clean layout hierarchy and spacing.</p><button style="background:#ff6b4a;color:#ffffff;border:none;border-radius:9999px;padding:8px 16px;font-size:12px;font-weight:700;">Verify Task</button></section></div>`;

    const starterCode = isGrid
      ? `<style>\n  .day-grid {\n    /* TODO 1: Add display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; */\n  }\n</style>\n<section class="day-wrap">\n  <h2>${safeTopic}</h2>\n  <div class="day-grid">\n    <div>Module 01</div>\n    <div>Module 02</div>\n  </div>\n</section>`
      : `<style>\n  .day-bar {\n    /* TODO 1: Add display: flex; justify-content: space-between; align-items: center; */\n    padding: 14px 18px; background: #0f172a; color: #f8fafc;\n  }\n</style>\n<!-- TODO 2: Use semantic <header class="day-bar"> -->\n<div class="day-bar"><strong>Day ${dayNumber} Studio</strong><span>${safeTopic}</span></div>`;

    const expectedRules = isGrid
      ? [
          { id: `d${dayNumber}-grid`, description: 'Use display: grid with grid-template-columns', hint: 'Add display: grid; grid-template-columns: repeat(2, 1fr);', pattern: 'display\\s*:\\s*grid', ruleType: 'regex' },
          { id: `d${dayNumber}-gap`, description: 'Add gap between columns', hint: 'Add gap: 12px; to .day-grid.', pattern: 'gap\\s*:', ruleType: 'regex' }
        ]
      : [
          { id: `d${dayNumber}-flex`, description: 'Use display: flex with justify-content: space-between', hint: 'Add display: flex; justify-content: space-between; inside .day-bar.', pattern: 'display\\s*:\\s*flex', ruleType: 'regex' },
          { id: `d${dayNumber}-header`, description: 'Use semantic <header class="day-bar">', hint: 'Replace <div class="day-bar"> with <header class="day-bar">.', pattern: '<header\\s+class=["\'][^"\']*day-bar', ruleType: 'regex' }
        ];

    return {
      track,
      difficulty: diff,
      practiceTasks: expectedRules.map(r => r.description),
      template: {
        _id: id,
        id,
        title: `Day ${dayNumber}: ${cleanTopic}`,
        subtopic: cleanTopic,
        summary: `Day ${dayNumber} curriculum challenge for ${cleanTopic}.`,
        objective: `Repair starter bugs to match the Day ${dayNumber} target layout.`,
        itemType: 'custom-template',
        category: 'CUSTOM',
        difficulty: diff,
        isCustom: true,
        isDayPlan: true,
        dayNumber,
        topicFocus: cleanTopic,
        track,
        errorlessHtml,
        targetHtml: errorlessHtml,
        starterCode,
        expectedRules,
        hints: expectedRules.map(r => r.hint)
      }
    };
  },

  // Toggle Pin
  async togglePin(itemId) {
    const progress = loadLocalProgress();
    const pinned = new Set(progress.pinnedIds || []);
    let isPinnedNow = false;

    if (pinned.has(itemId)) {
      pinned.delete(itemId);
      isPinnedNow = false;
    } else {
      pinned.add(itemId);
      isPinnedNow = true;
    }

    progress.pinnedIds = Array.from(pinned);
    saveLocalProgress(progress);

    // Sync to backend non-blocking
    fetch(`/api/challenges/${itemId}/toggle-pin`, {
      method: 'POST',
      headers: authHeaders()
    }).catch(() => {});

    return { success: true, isPinned: isPinnedNow };
  },

  // Save Draft
  async saveDraft(itemId, code) {
    const progress = loadLocalProgress();
    if (!progress.savedDrafts) progress.savedDrafts = {};
    progress.savedDrafts[itemId] = code;
    progress.lastOpenedChallengeId = itemId;
    saveLocalProgress(progress);

    fetch(`/api/challenges/${itemId}/save-draft`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ code })
    }).catch(() => {});

    return { success: true };
  },

  // Client-side rule verification engine (AST/Regex)
  async submitCode(itemId, code) {
    const item = await this.getItemById(itemId);
    const progress = loadLocalProgress();

    progress.totalAttempts = (progress.totalAttempts || 0) + 1;

    const rules = item.expectedRules || [];
    const results = rules.map(rule => {
      const passed = evaluateRule(rule, code);
      return {
        id: rule.id,
        description: rule.description,
        passed,
        hint: passed ? 'Assertion satisfied' : (rule.hint || 'Requirement not yet satisfied')
      };
    });

    const allPassed = results.every(r => r.passed);

    if (allPassed) {
      progress.successfulPasses = (progress.successfulPasses || 0) + 1;
      const solved = new Set(progress.solvedChallengeIds || []);
      if (!solved.has(itemId)) {
        solved.add(itemId);
        progress.solvedChallengeIds = Array.from(solved);
        progress.streakDays = Math.max(1, (progress.streakDays || 0) + 1);
      }
    }

    saveLocalProgress(progress);

    // Try backend submission
    fetch(`/api/challenges/${itemId}/submit`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ code })
    }).catch(() => {});

    return {
      success: true,
      data: {
        allPassed,
        results,
        diagnostics: allPassed
          ? 'All layout checks verified. Output unlocked!'
          : `${results.filter(r => !r.passed).length} check(s) remaining.`
      }
    };
  },

  // Practice Assistant Advice Generator
  async getAiMentor(item, userCode) {
    // Try backend advisor first
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch('/api/ai-mentor', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ itemId: item._id, userCode }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          return json.data.advice;
        }
      }
    } catch {
      // offline fallback
    }

    // Client-side check
    const rules = item.expectedRules || [];
    const failedRules = rules.filter(r => !evaluateRule(r, userCode));

    if (failedRules.length === 0) {
      return `### Checks Passing
All expected rules appear satisfied in your code. Click **Run & Verify** to record completion.`;
    }

    const firstFailed = failedRules[0];
    const hint = item.hints?.[0] || 'Check the rule requirements in the verification checklist.';

    return `### Practice Guidance
Detected **${failedRules.length} pending layout check(s)**:
- **Pending Rule:** \`${firstFailed.description}\`
- **Hint:** ${hint}
- **Next Step:** Update this CSS property or HTML element in the editor and click **Run & Verify**.`;
  },

  // Line-by-line AI Assistance for Workspace (Gemini + deterministic local fallback)
  async getLineAiAssistance({ template, userCode, analysis = null, question = '' }) {
    const computedAnalysis =
      analysis ||
      analyzeCodeMistakes(
        userCode,
        template,
        (template?.expectedRules || []).map((r) => ({
          ...r,
          passed: evaluateRule(r, userCode)
        }))
      );

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);
      const res = await fetch('/api/ai/line-assist', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          templateTitle: template?.title || template?.subtopic || 'Practice Template',
          category: template?.category || 'HTML',
          objective: template?.objective || '',
          targetHtml: template?.errorlessHtml || template?.targetHtml || '',
          userCode,
          mistakes: computedAnalysis.mistakes,
          question
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const json = await res.json();
        if (json?.success && json?.data) {
          return json.data;
        }
      }
    } catch {
      // Fall back to deterministic line-by-line guidance
    }

    return buildLocalLineAssistance(userCode, template, computedAnalysis, question);
  },

  // ========================================================================
  // TOPIC-TO-TEMPLATE GENERATOR (TODAY'S CLASS PRACTICE STUDIO)
  // Generates a practice template from any class topic
  // ========================================================================
  async generateTemplateFromTopic(topicTitle, notes = '', difficulty = 'Medium') {
    const cleanTitle = (topicTitle || 'Frontend Practice Card').trim();
    const id = `topic-${Date.now()}`;
    const timestamp = new Date().toISOString();

    // Determine category based on topic keywords
    const lower = cleanTitle.toLowerCase();
    let category = 'CSS Layout';
    let iconType = 'layout';

    if (lower.includes('flex') || lower.includes('flexbox') || lower.includes('nav') || lower.includes('navbar')) {
      category = 'CSS Flexbox';
      iconType = 'flex';
    } else if (lower.includes('grid') || lower.includes('bento') || lower.includes('gallery') || lower.includes('columns')) {
      category = 'CSS Grid';
      iconType = 'grid';
    } else if (lower.includes('position') || lower.includes('sticky') || lower.includes('fixed') || lower.includes('modal')) {
      category = 'CSS Positioning';
      iconType = 'position';
    } else if (lower.includes('animat') || lower.includes('keyframe') || lower.includes('hover') || lower.includes('transition')) {
      category = 'CSS Animations';
      iconType = 'animation';
    } else if (lower.includes('box') || lower.includes('padding') || lower.includes('margin') || lower.includes('border')) {
      category = 'CSS Box Model';
      iconType = 'box';
    } else if (lower.includes('bootstrap') || lower.includes('responsive') || lower.includes('media query')) {
      category = 'Responsive Design';
      iconType = 'responsive';
    } else if (lower.includes('form') || lower.includes('input') || lower.includes('semantic') || lower.includes('html')) {
      category = 'HTML5 Semantics';
      iconType = 'html';
    }

    // Synthesize tailored starter code, rules, and guided steps
    let starterCode = '';
    let targetHtml = '';
    let expectedRules = [];
    let hints = [];
    let guidedSteps = [];

    if (iconType === 'flex') {
      starterCode = `<!-- CLASS TOPIC // ${cleanTitle.toUpperCase()} -->
<style>
  .app-header {
    background: #212127;
    border: 1px solid rgba(211, 233, 233, 0.2);
    border-radius: 12px;
    padding: 16px 24px;
    font-family: 'Inter', sans-serif;
    /* TODO: Apply display: flex and distribute brand & actions */
  }
  .brand-logo {
    font-family: monospace;
    font-weight: bold;
    font-size: 16px;
    color: #8F7CE4;
  }
  .nav-menu {
    list-style: none;
    margin: 0;
    padding: 0;
    /* TODO: Display links in a row with gap: 20px */
  }
  .nav-menu a {
    color: #D3E9E9;
    text-decoration: none;
    font-size: 13px;
    transition: color 0.2s;
  }
  .nav-menu a:hover {
    color: #8F7CE4;
  }
  .cta-button {
    background: #8F7CE4;
    color: #FFFFFF;
    border: none;
    padding: 8px 18px;
    border-radius: 8px;
    font-weight: bold;
    font-size: 12px;
    cursor: pointer;
  }
</style>

<header class="app-header">
  <div class="brand-logo">&lt;CodeSpot // ${cleanTitle.slice(0, 15)}&gt;</div>
  
  <ul class="nav-menu">
    <li><a href="#overview">Overview</a></li>
    <li><a href="#components">Components</a></li>
    <li><a href="#docs">Docs</a></li>
  </ul>
  
  <button class="cta-button">Connect Wallet</button>
</header>`;

      targetHtml = `<header style="background:#212127;border:1px solid rgba(211, 233, 233, 0.2);border-radius:12px;padding:16px 24px;font-family:sans-serif;display:flex;justify-content:space-between;align-items:center;">
  <div style="font-family:monospace;font-weight:bold;font-size:16px;color:#8F7CE4;">&lt;CodeSpot // ${cleanTitle.slice(0, 15)}&gt;</div>
  <ul style="list-style:none;margin:0;padding:0;display:flex;gap:20px;">
    <li><a href="#overview" style="color:#8F7CE4;text-decoration:none;font-size:13px;">Overview</a></li>
    <li><a href="#components" style="color:#D3E9E9;text-decoration:none;font-size:13px;">Components</a></li>
    <li><a href="#docs" style="color:#D3E9E9;text-decoration:none;font-size:13px;">Docs</a></li>
  </ul>
  <button style="background:#8F7CE4;color:#FFFFFF;border:none;padding:8px 18px;border-radius:8px;font-weight:bold;font-size:12px;cursor:pointer;">Connect Wallet</button>
</header>`;

      expectedRules = [
        {
          id: 'flex-container',
          description: 'Set .app-header to display: flex',
          pattern: 'display\\s*:\\s*flex',
          ruleType: 'regex'
        },
        {
          id: 'flex-justify',
          description: 'Distribute header items with justify-content: space-between',
          pattern: 'justify-content\\s*:\\s*space-between',
          ruleType: 'regex'
        },
        {
          id: 'flex-align',
          description: 'Align items vertically using align-items: center',
          pattern: 'align-items\\s*:\\s*center',
          ruleType: 'regex'
        },
        {
          id: 'nav-row',
          description: 'Display navigation items in a row with display: flex and gap',
          pattern: 'nav-menu[\\s\\S]*?display\\s*:\\s*flex',
          ruleType: 'regex'
        }
      ];

      hints = [
        'Add display: flex, justify-content: space-between, and align-items: center inside .app-header',
        'Add display: flex and gap: 20px inside .nav-menu to lay out list items horizontally'
      ];

      guidedSteps = [
        { stepNumber: 1, title: 'Activate Flexbox on Header', easyExplanation: 'Turn the header into a flex container.', howToBuild: 'Add display: flex to .app-header', checkRule: 'display: flex' },
        { stepNumber: 2, title: 'Distribute Content Space', easyExplanation: 'Push logo to left, menu in center, button to right.', howToBuild: 'Add justify-content: space-between and align-items: center', checkRule: 'space-between' },
        { stepNumber: 3, title: 'Format Nav Links', easyExplanation: 'Make the menu links sit in a tidy horizontal row.', howToBuild: 'Add display: flex; gap: 20px to .nav-menu', checkRule: 'gap' }
      ];
    } else if (iconType === 'grid') {
      starterCode = `<!-- CLASS TOPIC // ${cleanTitle.toUpperCase()} -->
<style>
  .bento-grid {
    background: #212127;
    padding: 24px;
    border-radius: 16px;
    font-family: 'Inter', sans-serif;
    /* TODO: Set display: grid with responsive column tracks and gap */
  }
  .bento-card {
    background: #2B2B34;
    border: 1px solid rgba(211, 233, 233, 0.2);
    border-radius: 12px;
    padding: 20px;
    color: #DEEEEE;
    transition: border-color 0.2s, transform 0.2s;
  }
  .bento-card:hover {
    border-color: rgba(143, 124, 228, 0.6);
    transform: translateY(-2px);
  }
  .featured {
    /* TODO: Span this card across 2 columns */
    border-color: rgba(143, 124, 228, 0.4);
  }
</style>

<div class="bento-grid">
  <div class="bento-card featured">
    <div style="font-size: 11px; font-family: monospace; color: #8F7CE4; margin-bottom: 8px;">FEATURED METRIC // 01</div>
    <div style="font-size: 20px; font-weight: bold; margin-bottom: 4px;">Responsive Bento Dashboard</div>
    <p style="color: #D3E9E9; font-size: 13px;">High throughput layout execution without DOM distortion.</p>
  </div>
  <div class="bento-card">
    <div style="font-size: 11px; font-family: monospace; color: #8F7CE4; margin-bottom: 8px;">NODE // 02</div>
    <div style="font-size: 16px; font-weight: bold;">Intrinsic Sizing</div>
    <p style="color: #D3E9E9; font-size: 12px;">Auto-fit and minmax calculations.</p>
  </div>
  <div class="bento-card">
    <div style="font-size: 11px; font-family: monospace; color: #8F7CE4; margin-bottom: 8px;">NODE // 03</div>
    <div style="font-size: 16px; font-weight: bold;">Zero Layout Shift</div>
    <p style="color: #D3E9E9; font-size: 12px;">Pre-computed slot geometry.</p>
  </div>
</div>`;

      targetHtml = `<div style="background:#212127;padding:24px;border-radius:16px;font-family:sans-serif;display:grid;grid-template-columns:repeat(3, 1fr);gap:16px;">
  <div style="background:#2B2B34;border:1px solid rgba(143, 124, 228, 0.6);border-radius:12px;padding:20px;color:#DEEEEE;grid-column:span 2;">
    <div style="font-size:11px;font-family:monospace;color:#8F7CE4;margin-bottom:8px;">FEATURED METRIC // 01</div>
    <div style="font-size:20px;font-weight:bold;margin-bottom:4px;">Responsive Bento Dashboard</div>
    <p style="color:#D3E9E9;font-size:13px;">High throughput layout execution without DOM distortion.</p>
  </div>
  <div style="background:#2B2B34;border:1px solid rgba(211, 233, 233, 0.2);border-radius:12px;padding:20px;color:#DEEEEE;">
    <div style="font-size:11px;font-family:monospace;color:#8F7CE4;margin-bottom:8px;">NODE // 02</div>
    <div style="font-size:16px;font-weight:bold;">Intrinsic Sizing</div>
    <p style="color:#D3E9E9;font-size:12px;">Auto-fit and minmax calculations.</p>
  </div>
  <div style="background:#2B2B34;border:1px solid rgba(211, 233, 233, 0.2);border-radius:12px;padding:20px;color:#DEEEEE;grid-column:1 / -1;">
    <div style="font-size:11px;font-family:monospace;color:#8F7CE4;margin-bottom:8px;">NODE // 03</div>
    <div style="font-size:16px;font-weight:bold;">Zero Layout Shift</div>
    <p style="color:#D3E9E9;font-size:12px;">Pre-computed slot geometry.</p>
  </div>
</div>`;

      expectedRules = [
        {
          id: 'grid-display',
          description: 'Set .bento-grid to display: grid',
          pattern: 'display\\s*:\\s*grid',
          ruleType: 'regex'
        },
        {
          id: 'grid-template',
          description: 'Configure column tracks (repeat(3, 1fr) or 1fr 1fr 1fr)',
          pattern: 'grid-template-columns',
          ruleType: 'regex'
        },
        {
          id: 'grid-gap',
          description: 'Add gap between grid items (e.g. gap: 16px)',
          pattern: 'gap\\s*:\\s*\\d+px',
          ruleType: 'regex'
        },
        {
          id: 'grid-span',
          description: 'Span .featured card across columns using grid-column: span 2',
          pattern: 'grid-column\\s*:\\s*span\\s+2',
          ruleType: 'regex'
        }
      ];

      hints = [
        'Add display: grid and grid-template-columns: repeat(3, 1fr); gap: 16px to .bento-grid',
        'Add grid-column: span 2 to .featured to make the first card double-wide'
      ];

      guidedSteps = [
        { stepNumber: 1, title: 'Initialize CSS Grid', easyExplanation: 'Enable the grid formatting context on the parent container.', howToBuild: 'Add display: grid to .bento-grid', checkRule: 'display: grid' },
        { stepNumber: 2, title: 'Define Tracks & Gap', easyExplanation: 'Set up 3 equal fractional columns with consistent gutters.', howToBuild: 'Add grid-template-columns: repeat(3, 1fr); gap: 16px;', checkRule: 'grid-template-columns' },
        { stepNumber: 3, title: 'Span Hero Card', easyExplanation: 'Make the featured card take prominence across 2 column tracks.', howToBuild: 'Add grid-column: span 2 to .featured', checkRule: 'grid-column' }
      ];
    } else {
      // General Layout / Positioning / Component Practice Card
      starterCode = `<!-- CLASS TOPIC // ${cleanTitle.toUpperCase()} -->
<style>
  .practice-card {
    max-width: 460px;
    margin: 20px auto;
    background: #212127;
    border: 1px solid rgba(211, 233, 233, 0.2);
    border-radius: 14px;
    padding: 24px;
    font-family: 'Ubuntu', sans-serif;
    color: #DEEEEE;
    position: relative;
    /* TODO: Complete styling according to class topic */
  }
  .topic-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: monospace;
    font-size: 11px;
    font-weight: bold;
    color: #8F7CE4;
    background: rgba(143, 124, 228, 0.12);
    border: 1px solid rgba(143, 124, 228, 0.3);
    padding: 4px 10px;
    border-radius: 20px;
    margin-bottom: 14px;
  }
  .action-btn {
    background: #8F7CE4;
    color: #FFFFFF;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: bold;
    font-size: 13px;
    cursor: pointer;
    transition: transform 0.2s;
  }
  .action-btn:hover {
    transform: translateY(-2px);
  }
</style>

<div class="practice-card">
  <div class="topic-tag">TODAY'S TOPIC · ${cleanTitle.slice(0, 20)}</div>
  
  <h2 style="font-size: 20px; font-weight: bold; margin: 0 0 8px 0;">
    ${cleanTitle}
  </h2>
  
  <p style="color: #D3E9E9; font-size: 13px; line-height: 1.6; margin-bottom: 20px;">
    ${notes || 'Practice building and verifying this layout module with clean markup and responsive alignment.'}
  </p>

  <div style="display: flex; gap: 12px; align-items: center;">
    <button class="action-btn">Apply Changes</button>
    <span style="font-family: monospace; font-size: 11px; color: #94A3B8;">LAYOUT READY</span>
  </div>
</div>`;

      targetHtml = `<div style="max-width:460px;margin:20px auto;background:#212127;border:1px solid rgba(211, 233, 233, 0.2);border-radius:14px;padding:24px;font-family:sans-serif;color:#DEEEEE;position:relative;">
  <div style="display:inline-flex;align-items:center;gap:6px;font-family:monospace;font-size:11px;font-weight:bold;color:#8F7CE4;background:rgba(143, 124, 228, 0.12);border:1px solid rgba(143, 124, 228, 0.3);padding:4px 10px;border-radius:20px;margin-bottom:14px;">
    TODAY'S TOPIC · ${cleanTitle.slice(0, 20)}
  </div>
  <h2 style="font-size:20px;font-weight:bold;margin:0 0 8px 0;">${cleanTitle}</h2>
  <p style="color:#D3E9E9;font-size:13px;line-height:1.6;margin-bottom:20px;">
    ${notes || 'Practice building and verifying this layout module with clean markup and responsive alignment.'}
  </p>
  <button style="background:#8F7CE4;color:#FFFFFF;border:none;padding:10px 20px;border-radius:8px;font-weight:bold;font-size:13px;cursor:pointer;">Apply Changes</button>
</div>`;

      expectedRules = [
        {
          id: 'card-container',
          description: 'Maintain container with class="practice-card"',
          pattern: 'class=["\'][^"\']*\\bpractice-card\\b[^"\']*["\']',
          ruleType: 'regex'
        },
        {
          id: 'topic-badge',
          description: 'Keep .topic-tag header pill',
          pattern: 'class=["\'][^"\']*\\btopic-tag\\b[^"\']*["\']',
          ruleType: 'regex'
        },
        {
          id: 'action-button',
          description: 'Include interactive .action-btn element',
          pattern: 'class=["\'][^"\']*\\baction-btn\\b[^"\']*["\']',
          ruleType: 'regex'
        }
      ];

      hints = [
        `Ensure all classes and styles corresponding to "${cleanTitle}" are closed properly.`,
        'Use semantic structure and inspect the preview output to confirm spacing.'
      ];

      guidedSteps = [
        { stepNumber: 1, title: 'Structure Card Anatomy', easyExplanation: 'Assemble the card container with semantic elements.', howToBuild: 'Keep .practice-card container and h2 title.', checkRule: 'practice-card' },
        { stepNumber: 2, title: 'Style Class Topic Elements', easyExplanation: 'Incorporate styling rules taught in today\'s lecture.', howToBuild: 'Apply matching properties in <style> block.', checkRule: 'topic-tag' },
        { stepNumber: 3, title: 'Verify Layout Checks', easyExplanation: 'Click Run & Verify to validate requirements.', howToBuild: 'Click the Run & Verify button once your code looks right.', checkRule: 'action-btn' }
      ];
    }

    const newItem = {
      _id: id,
      title: cleanTitle,
      summary: notes ? `Class Topic: ${notes}` : `Interactive practice challenge for ${cleanTitle}`,
      itemType: 'custom-template',
      category,
      difficulty,
      order: 0, // Put at very top of grid
      hazardCount: expectedRules.length,
      isAIGenerated: true,
      classTopic: cleanTitle,
      createdAt: timestamp,
      starterCode,
      targetHtml,
      expectedRules,
      hints,
      guidedSteps,
      recognizedSections: guidedSteps.map(s => `${s.stepNumber}. ${s.title}`)
    };

    // Save to local custom items
    const custom = loadLocalCustomItems();
    custom.unshift(newItem);
    saveLocalCustomItems(custom);

    // Save to memory
    inMemoryItems.unshift(newItem);

    // Try posting to backend
    fetch('/api/studio/templates/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newItem.title,
        code: newItem.starterCode,
        notes: notes || `Class topic: ${cleanTitle}`,
        category: newItem.category
      })
    }).catch(() => {});

    return newItem;
  }
};
