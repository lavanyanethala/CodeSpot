import mongoose from 'mongoose';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), 'codespot-data')
    : path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'lavanyanethala73_db_user.json');

// Ensure server/data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export let isMongoLive = false;

export function setTopicMongoLive(live) {
  isMongoLive = Boolean(live);
}

// Persistent local disk store for offline or sandbox fallback
export function readFallbackData() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('[DB Store] Error reading local data:', err.message);
  }
  return { topicModules: [], practiceAttempts: [] };
}

export function writeFallbackData(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('[DB Store] Error writing local data:', err.message);
  }
}

export const FileStore = {
  getTopics: () => {
    const data = readFallbackData();
    return data.topicModules || [];
  },
  getTopicBySlug: (slug) => {
    const data = readFallbackData();
    return (data.topicModules || []).find(t => t.slug === slug) || null;
  },
  saveTopic: (topic) => {
    const data = readFallbackData();
    if (!data.topicModules) data.topicModules = [];
    const idx = data.topicModules.findIndex(t => t.slug === topic.slug);
    if (idx >= 0) {
      data.topicModules[idx] = { ...data.topicModules[idx], ...topic, updatedAt: new Date() };
    } else {
      data.topicModules.push({ ...topic, createdAt: new Date(), updatedAt: new Date() });
    }
    writeFallbackData(data);
    return topic;
  },
  getAttempt: (userId = 'default_user', topicSlug) => {
    const data = readFallbackData();
    return (data.practiceAttempts || []).find(
      a => a.userId === userId && a.topicSlug === topicSlug
    ) || null;
  },
  saveAttempt: (attempt) => {
    const data = readFallbackData();
    if (!data.practiceAttempts) data.practiceAttempts = [];
    const idx = data.practiceAttempts.findIndex(
      a => a.userId === attempt.userId && a.topicSlug === attempt.topicSlug
    );
    if (idx >= 0) {
      data.practiceAttempts[idx] = { ...data.practiceAttempts[idx], ...attempt, updatedAt: new Date() };
    } else {
      data.practiceAttempts.push({ ...attempt, createdAt: new Date(), updatedAt: new Date() });
    }
    writeFallbackData(data);
    return attempt;
  },
  getAllAttempts: (userId = 'default_user') => {
    const data = readFallbackData();
    return (data.practiceAttempts || []).filter(a => a.userId === userId);
  },
  resetAttempts: (userId = 'default_user') => {
    const data = readFallbackData();
    data.practiceAttempts = (data.practiceAttempts || []).filter(a => a.userId !== userId);
    writeFallbackData(data);
    return true;
  }
};

/**
 * Connect to MongoDB with target database "lavanyanethala73_db_user"
 */
export async function connectDB() {
  const mongoUri = String(process.env.MONGODB_URI || '').trim() || 'mongodb://127.0.0.1:27017/lavanyanethala73_db_user';
  const isAtlasSrv = mongoUri.startsWith('mongodb+srv://');

  if (/<(?:db_)?password>/i.test(mongoUri)) {
    isMongoLive = false;
    console.warn('[MongoDB] Replace <db_password> in .env MONGODB_URI before connecting to MongoDB Atlas.');
    return;
  }

  try {
    await mongoose.connect(mongoUri, {
      dbName: process.env.MONGODB_DB || 'lavanyanethala73_db_user',
      serverSelectionTimeoutMS: isAtlasSrv ? 10000 : 2500,
      connectTimeoutMS: isAtlasSrv ? 10000 : 2500
    });
    isMongoLive = true;
    console.log('[MongoDB] Connected to database: lavanyanethala73_db_user');
  } catch (err) {
    isMongoLive = false;
    console.warn(`[MongoDB] Notice: Could not connect to external MongoDB daemon (${err.message}).`);
    console.log('[MongoDB] Operating with resilient disk-persisted database targeting lavanyanethala73_db_user');
  }
}
