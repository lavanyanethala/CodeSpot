import express from 'express';
import cors from 'cors';
import multer from 'multer';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import fs from 'fs';
import dotenv from 'dotenv';
import { connectDB, isMongoLive, getMongoStatus, FileStore } from './db.js';
import { setTopicMongoLive } from './config/db.js';
import StudioItem from './models/StudioItem.js';
import User from './models/User.js';
import UserProgress from './models/UserProgress.js';
import { seedDatabase } from './seedChallenges.js';
import topicRoutes from './routes/topicRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { seedTopics } from './seed/seedTopics.js';
import { FRONTEND_TEMPLATES } from '../src/data/frontendTemplatesData.js';
import {
  analyzeTemplateWithGemini,
  buildDeterministicDayWisePlan,
  ensureStarterHasMistakes,
  evaluateRule,
  formatHtmlCss,
  generateDayWisePlanWithGemini,
  sanitizeGeneratedRules
} from './services/geminiTemplateAnalyzer.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), 'codespot-uploads')
    : path.join(__dirname, 'uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Multer storage for template uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${Date.now()}_${base}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

const isServerlessRuntime = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
let initPromise = null;
let lastInitAttemptAt = 0;
const MONGO_RETRY_COOLDOWN_MS = 20000;

function buildMongoDiagnosticNotice(status, isServerless) {
  switch (status?.reason) {
    case 'placeholder_password':
      return isServerless
        ? 'MONGODB_URI in Vercel still contains the <db_password> placeholder. Replace <db_password> with your real MongoDB Atlas password in Vercel Environment Variables and redeploy.'
        : 'MONGODB_URI in .env still contains the <db_password> placeholder. Replace it with your real MongoDB Atlas password to store data in Atlas.';
    case 'auth_failed':
      return 'MongoDB Atlas authentication failed. Verify your database password in MONGODB_URI (URL-encode special characters like @, #, or :) and redeploy.';
    case 'network_blocked':
      return 'Could not reach MongoDB Atlas from this server. In MongoDB Atlas -> Security -> Network Access, allow 0.0.0.0/0 (Allow Access from Anywhere) so Vercel can connect.';
    case 'connection_failed':
      return `MongoDB connection failed (${status.message || 'verify MONGODB_URI'}).`;
    case 'missing_uri':
    default:
      return 'MONGODB_URI is not set in Vercel yet, so registered accounts reset when serverless instances recycle. Add a MongoDB Atlas URI in Vercel Settings and redeploy for permanent login persistence.';
  }
}

async function ensureInitialized() {
  const status = getMongoStatus();
  const canRetryAtlas =
    !isMongoLive &&
    status.isAtlas &&
    (status.reason === 'network_blocked' || status.reason === 'connection_failed') &&
    Date.now() - lastInitAttemptAt > MONGO_RETRY_COOLDOWN_MS;

  if (!initPromise || canRetryAtlas) {
    lastInitAttemptAt = Date.now();
    initPromise = (async () => {
      await connectDB();
      setTopicMongoLive(isMongoLive);
      await seedDatabase();
      await seedTopics();
    })().catch((err) => {
      initPromise = null;
      console.error('[CodeSpot API] Initialization failed:', err);
    });
  }
  return initPromise;
}

app.use('/api', async (_req, _res, next) => {
  await ensureInitialized();
  next();
});

app.get('/api/health', (_req, res) => {
  const mongoStatus = getMongoStatus();
  const ephemeralAuth = isServerlessRuntime && !isMongoLive;
  res.json({
    status: 'ok',
    service: 'codespot',
    mongoLive: isMongoLive,
    ephemeralAuth,
    mongoReason: mongoStatus.reason,
    mongoNotice: !isMongoLive ? buildMongoDiagnosticNotice(mongoStatus, isServerlessRuntime) : mongoStatus.message
  });
});

// Mount Topic Module & RAG AI Routes
app.use('/api/topics', topicRoutes);
app.use('/api/ai', aiRoutes);

// Helper to query/save through Mongoose or Fallback FileStore
async function getStudioItems() {
  if (isMongoLive) {
    return await StudioItem.find().sort({ order: 1, createdAt: 1 });
  }
  return FileStore.getStudioItems();
}

async function getStudioItemById(id) {
  const idStr = String(id || '').trim();
  if (!idStr) return null;
  if (isMongoLive) {
    try {
      const found = await StudioItem.findById(idStr);
      if (found) return found;
    } catch {
      // Fall through to built-in curriculum template lookup
    }
  } else {
    const stored = FileStore.getStudioItemById(idStr);
    if (stored) return stored;
  }
  const builtIn = FRONTEND_TEMPLATES.find(t => t.id === idStr || t._id === idStr);
  return builtIn ? { ...builtIn, _id: builtIn.id } : null;
}

async function saveStudioItem(data) {
  if (isMongoLive) {
    const item = new StudioItem(data);
    return await item.save();
  }
  return FileStore.saveStudioItem(data);
}

async function getUserProgress(userId = 'default_dev_user') {
  const uid = String(userId || 'default_dev_user');
  if (isMongoLive) {
    let progress = await UserProgress.findOne({ userId: uid });
    if (!progress) {
      progress = await UserProgress.create({
        userId: uid,
        solvedChallengeIds: [],
        solvedMeta: new Map(),
        pinnedIds: [],
        savedDrafts: new Map(),
        gameStats: new Map(),
        totalAttempts: 0,
        successfulPasses: 0,
        streakDays: 0,
        lastActiveDate: new Date(),
        lastOpenedChallengeId: null
      });
    }
    return progress;
  }
  return FileStore.getUserProgress(uid);
}

async function saveUserProgress(progress) {
  if (isMongoLive) {
    return await progress.save();
  }
  return FileStore.saveUserProgress(progress);
}

// ========================================================
// Authentication & Per-User Leaderboard Helpers
// ========================================================
const AVATAR_PALETTE = ['#FF6B4A', '#3B66FF', '#5B4DF7', '#10B981', '#F59E0B', '#EC4899'];
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getAuthSecret() {
  return (
    process.env.AUTH_SECRET ||
    crypto
      .createHash('sha256')
      .update(`${process.env.GEMINI_API_KEY || 'codespot'}-studio-auth-v1`)
      .digest('hex')
  );
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const [salt, keyHex] = String(storedHash || '').split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function signAuthToken(user) {
  const payloadObj = {
    uid: String(user._id),
    username: user.username,
    exp: Date.now() + TOKEN_TTL_MS
  };
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sig}`;
}

function verifyAuthToken(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payloadB64)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!decoded?.uid || !decoded?.exp || Date.now() > Number(decoded.exp)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

function sanitizePublicUser(user) {
  if (!user) return null;
  return {
    id: String(user._id),
    name: user.name,
    username: user.username,
    email: user.email,
    avatarColor: user.avatarColor || '#3B66FF',
    role: user.role || 'learner'
  };
}

async function findUserByIdentifier(identifier) {
  const clean = String(identifier || '').trim().toLowerCase().replace(/^@+/, '');
  if (!clean) return null;
  if (isMongoLive) {
    return await User.findOne({ $or: [{ email: clean }, { username: clean }] });
  }
  return FileStore.findUserByIdentifier(clean);
}

async function findUserById(userId) {
  const uid = String(userId || '').trim();
  if (!uid) return null;
  if (isMongoLive) {
    try {
      return await User.findById(uid);
    } catch {
      return null;
    }
  }
  return FileStore.findUserById(uid);
}

async function attachAuthUser(req, _res, next) {
  const authHeader = String(req.headers.authorization || '');
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!bearer) {
    req.authUser = null;
    return next();
  }
  const decoded = verifyAuthToken(bearer);
  if (!decoded) {
    req.authUser = null;
    return next();
  }
  const user = await findUserById(decoded.uid);
  req.authUser = sanitizePublicUser(user);
  return next();
}

async function requireAuth(req, res, next) {
  await attachAuthUser(req, res, () => {
    if (!req.authUser) {
      return res.status(401).json({
        success: false,
        code: 'AUTH_REQUIRED',
        message: 'Please log in with your credentials to access this studio feature.'
      });
    }
    return next();
  });
}

async function buildLeaderboardData(currentUserId = null) {
  const users = isMongoLive ? await User.find().lean() : FileStore.getUsers();
  const progresses = isMongoLive
    ? await UserProgress.find().lean()
    : FileStore.getAllUserProgress();

  const progressMap = new Map();
  for (const p of progresses) {
    if (p?.userId) progressMap.set(String(p.userId), p);
  }

  const performers = users.map((u) => {
    const uid = String(u._id);
    const prog = progressMap.get(uid) || {};
    const solvedIds = Array.from(new Set((prog.solvedChallengeIds || []).map(id => String(id))));
    const solvedMetaRaw = prog.solvedMeta instanceof Map
      ? Object.fromEntries(prog.solvedMeta)
      : (prog.solvedMeta || {});
    const totalAttempts = Number(prog.totalAttempts) || 0;
    const successfulPasses = Number(prog.successfulPasses) || 0;
    const accuracyPercentage = totalAttempts > 0
      ? Math.min(100, Math.round((successfulPasses / totalAttempts) * 100))
      : 0;

    return {
      userId: uid,
      name: u.name,
      username: u.username,
      avatarColor: u.avatarColor || '#3B66FF',
      solvedCount: solvedIds.length,
      totalAttempts,
      successfulPasses,
      accuracyPercentage,
      streakDays: Number(prog.streakDays) || 0,
      solvedTemplateIds: solvedIds,
      solvedMeta: solvedMetaRaw,
      lastSolvedAt: prog.lastActiveDate ? new Date(prog.lastActiveDate).toISOString() : null,
      isCurrentUser: Boolean(currentUserId && uid === String(currentUserId))
    };
  });

  performers.sort((a, b) => {
    if (b.solvedCount !== a.solvedCount) return b.solvedCount - a.solvedCount;
    if (b.accuracyPercentage !== a.accuracyPercentage) return b.accuracyPercentage - a.accuracyPercentage;
    if (b.streakDays !== a.streakDays) return b.streakDays - a.streakDays;
    return a.name.localeCompare(b.name);
  });

  const templateBreakdown = {};
  for (const performer of performers) {
    for (const tplId of performer.solvedTemplateIds) {
      if (!templateBreakdown[tplId]) {
        templateBreakdown[tplId] = { solveCount: 0, topSolvers: [] };
      }
      templateBreakdown[tplId].solveCount += 1;
      const meta = performer.solvedMeta?.[tplId] || {};
      templateBreakdown[tplId].topSolvers.push({
        userId: performer.userId,
        name: performer.name,
        username: performer.username,
        avatarColor: performer.avatarColor,
        solvedCount: performer.solvedCount,
        accuracyPercentage: performer.accuracyPercentage,
        solvedAt: meta.solvedAt || performer.lastSolvedAt,
        isCurrentUser: performer.isCurrentUser
      });
    }
  }

  const publicPerformers = performers.map(({ solvedMeta: _omit, ...rest }) => rest);

  return {
    totalRegisteredUsers: publicPerformers.length,
    performers: publicPerformers,
    templateBreakdown
  };
}

// ========================================================
// 0. AUTHENTICATION & LEADERBOARD ROUTES
// ========================================================
app.post('/api/auth/register', async (req, res) => {
  try {
    const rawName = String(req.body.name || '').trim();
    const rawEmail = String(req.body.email || '').trim().toLowerCase();
    const rawUsername = String(req.body.username || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_.-]/g, '');
    const password = String(req.body.password || '');

    if (!rawName || !rawEmail || password.length < 4) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and a password of at least 4 characters are required.'
      });
    }

    const derivedUsername =
      rawUsername ||
      rawEmail
        .split('@')[0]
        .replace(/[^a-z0-9_.-]/g, '')
        .slice(0, 24) ||
      `user${Date.now().toString().slice(-4)}`;

    const existingEmail = await findUserByIdentifier(rawEmail);
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists. Please sign in.'
      });
    }
    const existingUsername = await findUserByIdentifier(derivedUsername);
    const finalUsername = existingUsername
      ? `${derivedUsername.slice(0, 18)}${Date.now().toString().slice(-4)}`
      : derivedUsername;

    const colorSeed = rawName.length + rawEmail.length;
    const avatarColor = AVATAR_PALETTE[colorSeed % AVATAR_PALETTE.length];
    const passwordHash = hashPassword(password);

    let createdUser;
    if (isMongoLive) {
      createdUser = await User.create({
        name: rawName,
        username: finalUsername,
        email: rawEmail,
        passwordHash,
        avatarColor,
        lastLoginAt: new Date()
      });
    } else {
      createdUser = FileStore.createUser({
        name: rawName,
        username: finalUsername,
        email: rawEmail,
        passwordHash,
        avatarColor
      });
    }

    await getUserProgress(String(createdUser._id));
    const publicUser = sanitizePublicUser(createdUser);
    const token = signAuthToken(createdUser);

    return res.status(201).json({
      success: true,
      data: { token, user: publicUser }
    });
  } catch (err) {
    console.error('Error in POST /api/auth/register:', err);
    return res.status(500).json({ success: false, message: 'Registration failed', error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const identifier = String(req.body.identifier || req.body.email || req.body.username || '')
      .trim()
      .toLowerCase()
      .replace(/^@+/, '');
    const password = String(req.body.password || '');

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter your email/username and password.'
      });
    }

    const user = await findUserByIdentifier(identifier);
    if (!user) {
      if (isServerlessRuntime && !isMongoLive) {
        const mongoStatus = getMongoStatus();
        return res.status(401).json({
          success: false,
          code: 'EPHEMERAL_DB_RESET',
          mongoReason: mongoStatus.reason,
          message: `Account not found in temporary Vercel storage (${buildMongoDiagnosticNotice(mongoStatus, true)})`
        });
      }
      return res.status(401).json({
        success: false,
        message: 'Invalid email/username or password.'
      });
    }
    if (!verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email/username or password.'
      });
    }

    if (isMongoLive) {
      user.lastLoginAt = new Date();
      await user.save();
    } else {
      FileStore.updateUserLastLogin(user._id);
    }

    await getUserProgress(String(user._id));
    const token = signAuthToken(user);

    return res.json({
      success: true,
      data: {
        token,
        user: sanitizePublicUser(user)
      }
    });
  } catch (err) {
    console.error('Error in POST /api/auth/login:', err);
    return res.status(500).json({ success: false, message: 'Login failed', error: err.message });
  }
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ success: true, data: { user: req.authUser } });
});

app.post('/api/auth/logout', (_req, res) => {
  res.json({ success: true });
});

app.get('/api/leaderboard', requireAuth, async (req, res) => {
  try {
    const leaderboard = await buildLeaderboardData(req.authUser.id);
    res.json({ success: true, data: leaderboard });
  } catch (err) {
    console.error('Error in GET /api/leaderboard:', err);
    res.status(500).json({ success: false, message: 'Failed to load Top Performers', error: err.message });
  }
});

// ========================================================
// 1. GET /api/studio
// Returns all items + real-time user metrics & leaderboard (when authenticated)
// ========================================================
app.get('/api/studio', attachAuthUser, async (req, res) => {
  try {
    const items = await getStudioItems();
    const activeUserId = req.authUser?.id || null;
    const progress = activeUserId ? await getUserProgress(activeUserId) : {
      solvedChallengeIds: [],
      pinnedIds: [],
      savedDrafts: {},
      gameStats: {},
      totalAttempts: 0,
      successfulPasses: 0,
      streakDays: 0,
      lastOpenedChallengeId: null
    };

    const solvedIds = (progress.solvedChallengeIds || []).map(id => id.toString());
    const pinnedIds = (progress.pinnedIds || []).map(id => id.toString());

    const drafts = isMongoLive
      ? (progress.savedDrafts instanceof Map ? Object.fromEntries(progress.savedDrafts) : progress.savedDrafts || {})
      : (progress.savedDrafts || {});

    const gameStats = isMongoLive
      ? (progress.gameStats instanceof Map ? Object.fromEntries(progress.gameStats) : progress.gameStats || {})
      : (progress.gameStats || {});

    const totalChallenges = Math.max(items.length, FRONTEND_TEMPLATES.length);
    const solvedCount = solvedIds.length;
    const totalAttempts = progress.totalAttempts || 0;
    const successfulPasses = progress.successfulPasses || 0;

    const accuracyPercentage = totalAttempts > 0
      ? Math.round((successfulPasses / totalAttempts) * 100)
      : 0;

    let readinessLevel = 'Beginner';
    if (solvedCount >= 4) readinessLevel = 'Proficient';
    if (solvedCount >= 8) readinessLevel = 'Architect';

    const enrichedItems = items.map(item => {
      const idStr = item._id.toString();
      return {
        ...item._doc || item,
        _id: idStr,
        isSolved: solvedIds.includes(idStr),
        isPinned: pinnedIds.includes(idStr),
        hasDraft: Boolean(drafts[idStr]),
        gameStat: gameStats[idStr] || null
      };
    });

    const leaderboard = activeUserId ? await buildLeaderboardData(activeUserId) : null;

    res.json({
      success: true,
      data: {
        items: enrichedItems,
        user: req.authUser,
        leaderboard,
        metrics: {
          totalChallenges,
          solvedCount,
          solvedIds,
          streakDays: progress.streakDays || 0,
          totalAttempts,
          successfulPasses,
          accuracyPercentage,
          readinessLevel,
          lastOpenedChallengeId: progress.lastOpenedChallengeId ? progress.lastOpenedChallengeId.toString() : null,
          pinnedIds
        }
      }
    });
  } catch (err) {
    console.error('Error in GET /api/studio:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch studio data', error: err.message });
  }
});

// ========================================================
// 2. POST /api/studio/templates/upload
// Uses Gemini Vision/Code API to detect design from uploaded
// image or HTML/CSS and generate target + practice code
// ========================================================
app.post('/api/studio/templates/upload', upload.single('templateFile'), async (req, res) => {
  try {
    let title = (req.body.title || '').trim();
    let code = (req.body.rawCode || req.body.code || '').trim();
    const notes = (req.body.notes || '').trim();
    let imageDataUrl = (req.body.imageDataUrl || '').trim();
    let imageBase64 = '';
    let mimeType = 'image/png';

    if (req.file) {
      const ext = path.extname(req.file.originalname).toLowerCase();
      if (!title) {
        title = path.basename(req.file.originalname, ext).replace(/[_-]/g, ' ').trim();
      }
      if (['.html', '.htm', '.css', '.txt', '.json'].includes(ext)) {
        code = fs.readFileSync(req.file.path, 'utf-8').trim();
      } else if (['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext)) {
        const buf = fs.readFileSync(req.file.path);
        const mimeMap = {
          '.png': 'image/png',
          '.jpg': 'image/jpeg',
          '.jpeg': 'image/jpeg',
          '.webp': 'image/webp',
          '.gif': 'image/gif'
        };
        mimeType = mimeMap[ext] || 'image/png';
        imageBase64 = buf.toString('base64');
        imageDataUrl = `data:${mimeType};base64,${imageBase64}`;
      }
    } else if (imageDataUrl) {
      const match = imageDataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        mimeType = match[1];
        imageBase64 = match[2];
      }
    }

    if (!imageBase64 && !code) {
      return res.status(400).json({
        success: false,
        message: 'Please attach a design image, HTML/CSS file, or paste markup code.'
      });
    }

    let generated;
    try {
      generated = await analyzeTemplateWithGemini({
        title,
        notes,
        rawCode: code,
        imageBase64,
        mimeType
      });
    } catch (aiErr) {
      // Require Gemini Vision when analyzing uploaded design images
      if (imageBase64) {
        const status = aiErr.code === 'MISSING_API_KEY' ? 400 : 502;
        return res.status(status).json({
          success: false,
          code: aiErr.code || 'AI_GENERATION_FAILED',
          message: aiErr.message
        });
      }

      // For HTML/CSS code without Gemini key, fall back to deterministic local parsing + bug injection
      const cleanTitle = title || 'Custom Template';
      const looksLikeCss = !/<[a-z][\s\S]*>/i.test(code);
      const rawTarget = looksLikeCss
        ? `<style>\n${code}\n</style>\n<div class="template-preview">\n  <h2>${cleanTitle}</h2>\n  <p>${notes || 'Styled with uploaded CSS.'}</p>\n  <button class="btn-action">Action</button>\n</div>`
        : code;

      const prepared = ensureStarterHasMistakes(formatHtmlCss(rawTarget), '');
      const fallbackRules = sanitizeGeneratedRules(
        [],
        prepared.errorlessHtml,
        prepared.starterCode,
        prepared.mistakeRules
      );

      generated = {
        title: cleanTitle,
        summary: notes || `Custom template: ${cleanTitle}`,
        objective: notes || `Fix the starter code issues in "${cleanTitle}" to match the Target Reference.`,
        layoutType: 'HTML / CSS',
        detectedColors: [],
        detectedSections: ['1. Layout Container', '2. Content & Styling'],
        errorlessHtml: prepared.errorlessHtml,
        starterCode: prepared.starterCode,
        expectedRules: fallbackRules,
        hints: fallbackRules.map(r => r.hint)
      };
    }

    const count = (await getStudioItems()).length;
    const customId = `custom-${Date.now()}`;

    const newItemData = {
      ...(isMongoLive ? {} : { _id: customId, id: customId }),
      title: generated.title,
      subtopic: generated.title,
      summary: generated.summary,
      objective: generated.objective,
      itemType: 'custom-template',
      category: 'CUSTOM',
      difficulty: 'Custom',
      isCustom: true,
      layoutType: generated.layoutType,
      detectedColors: generated.detectedColors,
      recognizedSections: generated.detectedSections,
      uploadedImageDataUrl: imageDataUrl || '',
      order: count + 1,
      hazardCount: generated.expectedRules.length,
      uploadedTemplateCode: code,
      errorlessHtml: generated.errorlessHtml,
      targetHtml: generated.errorlessHtml,
      starterCode: generated.starterCode,
      expectedRules: generated.expectedRules,
      hints: generated.hints
    };

    const saved = await saveStudioItem(newItemData);
    res.json({
      success: true,
      message: 'Template analyzed and generated successfully',
      data: {
        ...newItemData,
        _id: saved._id ? saved._id.toString() : customId,
        id: saved._id ? saved._id.toString() : customId
      }
    });
  } catch (err) {
    console.error('Error in template upload:', err);
    res.status(500).json({ success: false, message: 'Failed to process template', error: err.message });
  }
});

// ========================================================
// 2b. POST /api/studio/planner/generate
// Generates day-wise UI templates + practice challenges from user curriculum
// ========================================================
app.post('/api/studio/planner/generate', async (req, res) => {
  try {
    const curriculum = String(req.body.curriculum || '').trim();
    const dayCount = Number(req.body.dayCount) || 0;
    const level = String(req.body.level || 'Mixed').trim();

    if (!curriculum) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your syllabus or curriculum topics to generate a day-wise plan.'
      });
    }

    let generatedPlan;
    try {
      generatedPlan = await generateDayWisePlanWithGemini({ curriculum, dayCount, level });
    } catch {
      generatedPlan = buildDeterministicDayWisePlan({ curriculum, dayCount, level });
    }

    const baseCount = (await getStudioItems()).length;
    const stamp = Date.now();
    const daysWithTemplates = [];

    for (let i = 0; i < generatedPlan.days.length; i += 1) {
      const day = generatedPlan.days[i];
      const dayItemId = `plan-day-${day.dayNumber}-${stamp}-${i}`;
      const itemPayload = {
        ...(isMongoLive ? {} : { _id: dayItemId, id: dayItemId }),
        title: day.title,
        subtopic: day.topicFocus,
        summary: day.summary,
        objective: day.objective,
        itemType: 'custom-template',
        category: 'CUSTOM',
        difficulty: day.difficulty || 'Medium',
        isCustom: true,
        isDayPlan: true,
        dayNumber: day.dayNumber,
        topicFocus: day.topicFocus,
        track: day.track,
        estimatedMinutes: day.estimatedMinutes,
        layoutType: `${day.track} // Day ${day.dayNumber}`,
        recognizedSections: day.practiceTasks || [],
        order: baseCount + i + 1,
        hazardCount: (day.expectedRules || []).length,
        errorlessHtml: day.errorlessHtml,
        targetHtml: day.errorlessHtml,
        starterCode: day.starterCode,
        expectedRules: day.expectedRules || [],
        hints: day.hints || []
      };

      const saved = await saveStudioItem(itemPayload);
      const savedId = saved._id ? saved._id.toString() : dayItemId;
      daysWithTemplates.push({
        dayNumber: day.dayNumber,
        topicFocus: day.topicFocus,
        track: day.track,
        difficulty: day.difficulty,
        estimatedMinutes: day.estimatedMinutes,
        practiceTasks: day.practiceTasks || [],
        template: {
          ...itemPayload,
          _id: savedId,
          id: savedId
        }
      });
    }

    res.json({
      success: true,
      data: {
        planId: `plan-${stamp}`,
        planTitle: generatedPlan.planTitle,
        summary: generatedPlan.summary,
        curriculum,
        level,
        sourceEngine: generatedPlan.sourceEngine || 'gemini',
        createdAt: new Date().toISOString(),
        days: daysWithTemplates
      }
    });
  } catch (err) {
    console.error('Error generating day-wise plan:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to generate day-wise curriculum plan.',
      error: err.message
    });
  }
});

// ========================================================
// 3. GET /api/challenges/:id
// Returns single item with saved draft & updates last opened
// ========================================================
app.get('/api/challenges/:id', requireAuth, async (req, res) => {
  try {
    const item = await getStudioItemById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Studio item not found' });
    }

    const progress = await getUserProgress(req.authUser.id);
    const idStr = item._id.toString();

    // Update lastOpenedChallengeId
    progress.lastOpenedChallengeId = idStr;
    await saveUserProgress(progress);

    // Check for saved draft
    let userCode = item.starterCode;
    if (isMongoLive) {
      if (progress.savedDrafts && progress.savedDrafts.get && progress.savedDrafts.get(idStr)) {
        userCode = progress.savedDrafts.get(idStr);
      } else if (progress.savedDrafts && progress.savedDrafts[idStr]) {
        userCode = progress.savedDrafts[idStr];
      }
    } else {
      if (progress.savedDrafts && progress.savedDrafts[idStr]) {
        userCode = progress.savedDrafts[idStr];
      }
    }

    const solvedIds = (progress.solvedChallengeIds || []).map(id => id.toString());
    const pinnedIds = (progress.pinnedIds || []).map(id => id.toString());

    res.json({
      success: true,
      data: {
        ...item._doc || item,
        _id: idStr,
        userCode,
        isSolved: solvedIds.includes(idStr),
        isPinned: pinnedIds.includes(idStr)
      }
    });
  } catch (err) {
    console.error('Error in GET /api/challenges/:id:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch challenge', error: err.message });
  }
});

// ========================================================
// 4. POST /api/challenges/:id/submit
// Evaluates rules, updates per-user score/attempts, updates leaderboard
// ========================================================
app.post('/api/challenges/:id/submit', requireAuth, async (req, res) => {
  try {
    const idStr = String(req.params.id || '').trim();
    let item = await getStudioItemById(idStr);
    const {
      code = '',
      movesTaken = 1,
      elapsedSeconds = 0,
      clientPassed,
      title: fallbackTitle,
      category: fallbackCategory
    } = req.body || {};

    if (!item && typeof clientPassed === 'boolean') {
      item = {
        _id: idStr,
        title: fallbackTitle || idStr,
        category: fallbackCategory || 'CUSTOM',
        expectedRules: []
      };
    }

    if (!item) {
      return res.status(404).json({ success: false, message: 'Studio item not found' });
    }

    const progress = await getUserProgress(req.authUser.id);

    // Auto-save draft on submit
    if (typeof code === 'string') {
      if (isMongoLive) {
        if (progress.savedDrafts instanceof Map) {
          progress.savedDrafts.set(idStr, code);
        } else {
          progress.savedDrafts[idStr] = code;
        }
      } else {
        progress.savedDrafts[idStr] = code;
      }
    }

    // Evaluate rules
    const expectedRules = item.expectedRules || [];
    const ruleResults = [];
    let passedCount = 0;

    for (const rule of expectedRules) {
      const passed = evaluateRule(rule, code);

      if (passed) passedCount++;
      ruleResults.push({
        id: rule.id,
        description: rule.description,
        passed,
        hint: passed ? 'Check satisfied' : (rule.hint || (item.hints && item.hints[ruleResults.length]) || 'Rule assertion failed')
      });
    }

    const allPassed = expectedRules.length > 0
      ? passedCount === expectedRules.length
      : Boolean(clientPassed);

    // Update attempts
    progress.totalAttempts = (progress.totalAttempts || 0) + 1;
    progress.lastOpenedChallengeId = idStr;

    // Game stats handling
    let roundScore = 0;
    if (item.itemType === 'game') {
      const parMoves = item.targetSpec?.parMoves || 3;
      const parTime = item.targetSpec?.parTimeSeconds || 120;

      // Base 1000 pts - move penalty - time penalty
      roundScore = Math.max(100, Math.round(1000 - Math.max(0, movesTaken - parMoves) * 50 - Math.max(0, elapsedSeconds - parTime) * 2));

      const existingGameStat = isMongoLive
        ? (progress.gameStats instanceof Map ? progress.gameStats.get(idStr) : progress.gameStats[idStr])
        : progress.gameStats[idStr];

      const bestScore = existingGameStat ? Math.max(existingGameStat.bestScore, roundScore) : roundScore;
      const gameStatObj = {
        bestScore,
        attempts: (existingGameStat?.attempts || 0) + 1,
        completed: allPassed || (existingGameStat?.completed || false),
        bestTimeSeconds: existingGameStat ? Math.min(existingGameStat.bestTimeSeconds || 999, elapsedSeconds) : elapsedSeconds
      };

      if (isMongoLive) {
        if (progress.gameStats instanceof Map) {
          progress.gameStats.set(idStr, gameStatObj);
        } else {
          progress.gameStats[idStr] = gameStatObj;
        }
      } else {
        progress.gameStats[idStr] = gameStatObj;
      }
    }

    if (allPassed) {
      progress.successfulPasses = (progress.successfulPasses || 0) + 1;

      const metaEntry = {
        solvedAt: new Date(),
        title: item.title || fallbackTitle || idStr,
        category: item.category || fallbackCategory || 'CUSTOM'
      };
      if (isMongoLive) {
        if (progress.solvedMeta instanceof Map) {
          if (!progress.solvedMeta.has(idStr)) progress.solvedMeta.set(idStr, metaEntry);
        } else {
          progress.solvedMeta = progress.solvedMeta || {};
          if (!progress.solvedMeta[idStr]) progress.solvedMeta[idStr] = metaEntry;
        }
      } else {
        progress.solvedMeta = progress.solvedMeta || {};
        if (!progress.solvedMeta[idStr]) {
          progress.solvedMeta[idStr] = { ...metaEntry, solvedAt: metaEntry.solvedAt.toISOString() };
        }
      }

      // Add to solved if not present
      const solvedList = (progress.solvedChallengeIds || []).map(id => id.toString());
      if (!solvedList.includes(idStr)) {
        progress.solvedChallengeIds.push(idStr);

        // Streak computation
        const now = new Date();
        const lastActive = progress.lastActiveDate ? new Date(progress.lastActiveDate) : null;
        if (!lastActive) {
          progress.streakDays = 1;
        } else {
          const diffDays = Math.floor((now - lastActive) / (1000 * 60 * 60 * 24));
          if (diffDays === 1) {
            progress.streakDays = (progress.streakDays || 0) + 1;
          } else if (diffDays > 1 || !progress.streakDays) {
            progress.streakDays = 1;
          }
        }
      }
    }

    progress.lastActiveDate = new Date();
    await saveUserProgress(progress);
    const leaderboard = await buildLeaderboardData(req.authUser.id);

    res.json({
      success: true,
      data: {
        allPassed,
        passedCount,
        totalRules: expectedRules.length,
        roundScore: item.itemType === 'game' ? roundScore : 150,
        ruleResults,
        leaderboard,
        diagnostics: allPassed
          ? 'All layout checks verified. Live output unlocked!'
          : `${expectedRules.length - passedCount} check(s) remaining.`
      }
    });
  } catch (err) {
    console.error('Error in submit:', err);
    res.status(500).json({ success: false, message: 'Submission verification failed', error: err.message });
  }
});

// ========================================================
// 5. POST /api/challenges/:id/save-draft
// Auto-saves user code
// ========================================================
app.post('/api/challenges/:id/save-draft', requireAuth, async (req, res) => {
  try {
    const { code } = req.body;
    const progress = await getUserProgress(req.authUser.id);
    const idStr = req.params.id;
    progress.lastOpenedChallengeId = idStr;

    if (isMongoLive) {
      if (progress.savedDrafts instanceof Map) {
        progress.savedDrafts.set(idStr, code);
      } else {
        progress.savedDrafts[idStr] = code;
      }
    } else {
      progress.savedDrafts[idStr] = code;
    }

    await saveUserProgress(progress);
    res.json({ success: true, savedAt: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to save draft', error: err.message });
  }
});

// ========================================================
// 6. POST /api/challenges/:id/toggle-pin
// Toggles bookmark pin in database
// ========================================================
app.post('/api/challenges/:id/toggle-pin', requireAuth, async (req, res) => {
  try {
    const progress = await getUserProgress(req.authUser.id);
    const idStr = req.params.id;

    const pinnedList = (progress.pinnedIds || []).map(id => id.toString());
    let isPinned = false;

    if (pinnedList.includes(idStr)) {
      progress.pinnedIds = progress.pinnedIds.filter(id => id.toString() !== idStr);
      isPinned = false;
    } else {
      progress.pinnedIds.push(idStr);
      isPinned = true;
    }

    await saveUserProgress(progress);
    res.json({ success: true, isPinned });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to toggle pin', error: err.message });
  }
});

// ========================================================
// 7. POST /api/ai-mentor
// Workspace-only AI Mentor assistance
// ========================================================
app.post('/api/ai-mentor', async (req, res) => {
  try {
    const { itemId, userCode = '', requestType = 'hint', currentStep = 1 } = req.body;
    const item = await getStudioItemById(itemId);

    if (!item) {
      return res.status(404).json({ success: false, message: 'Workspace item context not found' });
    }

    let response = '';

    if (item.itemType === 'custom-template') {
      const step = (item.guidedSteps || []).find(s => s.stepNumber === currentStep) || item.guidedSteps?.[0];
      response = `### Step ${step?.stepNumber || 1}: ${step?.title || 'Layout Assembly'}
**Understand:** ${step?.easyExplanation || 'Review the structure and tags.'}
**Build Action:** ${step?.howToBuild || 'Insert the required semantic tag or container.'}
**Verification:** Look for rule \`${step?.checkRule || 'check'}\` before clicking **Run & Verify**.`;
    } else if (item.itemType === 'game') {
      if (item.gameMechanic === 'flexbox-arena') {
        response = `### Flexbox Arena Strategy
To dock the capsules accurately without wasting par moves:
1. Remember that \`display: flex\` defaults to horizontal (\`flex-direction: row\`).
2. The main axis is controlled by \`justify-content\`. To push items apart equally, use \`space-between\`.
3. The cross axis is controlled by \`align-items\`. To center vertically, use \`center\`.`;
      } else if (item.gameMechanic === 'grid-sniper') {
        response = `### Grid Sniper Tactical Briefing
1. Activate the multi-track grid with \`display: grid\`.
2. Proportions are calibrated in fractional units (\`fr\`). The objective requests a 1:2:1 ratio: \`grid-template-columns: 1fr 2fr 1fr\`.
3. Set inter-node separation with \`gap: 16px\`.`;
      } else {
        response = `### Game Objective Analysis
Study the target layout in the objective pane. Keep move count within the target par to maximize your XP score!`;
      }
    } else {
      // General challenge debugging hints
      const failedRules = (item.expectedRules || []).filter(r => !evaluateRule(r, userCode));

      if (failedRules.length > 0) {
        response = `### Diagnostic Analysis (Workspace Session)
We detected **${failedRules.length} unresolved hazard(s)**:
- **Hazard:** ${failedRules[0].description}
- **Guidance:** Examine line structure and check whether the expected tag or class is closed properly.
- **Tip:** ${item.hints?.[0] || 'Ensure syntax adheres to standard HTML5 / CSS3 specifications.'}`;
      } else {
        response = `### Diagnostics Clean!
All expected rules appear satisfied in your code. Click **Run & Verify** to submit and unlock the live rendered output!`;
      }
    }

    res.json({
      success: true,
      data: {
        advice: response,
        itemTitle: item.title,
        itemType: item.itemType
      }
    });
  } catch (err) {
    console.error('Error in AI mentor:', err);
    res.status(500).json({ success: false, message: 'AI Mentor service error', error: err.message });
  }
});

// Serve built Vite frontend in production (unified frontend + backend server)
const DIST_DIR = path.join(__dirname, '..', 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) {
      return next();
    }
    return res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

// Start standalone HTTP server outside serverless runtimes
if (!process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
  ensureInitialized().then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`[CodeSpot API] Server listening on http://127.0.0.1:${PORT}`);
    });
  });
}

export default app;
