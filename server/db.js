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
    : path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export let isMongoLive = false;

// Initialize or read local persistent JSON file
function readDbFile() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('[DB Store] Error reading db.json:', err.message);
  }
  return { studioItems: [], userProgress: null, users: [], userProgressByUser: {} };
}

function writeDbFile(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('[DB Store] Error writing db.json:', err.message);
  }
}

function createEmptyProgressRecord(userId) {
  return {
    _id: new mongoose.Types.ObjectId().toString(),
    userId,
    solvedChallengeIds: [],
    solvedMeta: {},
    pinnedIds: [],
    savedDrafts: {},
    gameStats: {},
    totalAttempts: 0,
    successfulPasses: 0,
    streakDays: 0,
    lastActiveDate: new Date().toISOString(),
    lastOpenedChallengeId: null
  };
}

// Fallback in-memory/file-backed model simulation for environments without mongod
export const FileStore = {
  getStudioItems: () => {
    const data = readDbFile();
    return data.studioItems || [];
  },
  saveStudioItem: (item) => {
    const data = readDbFile();
    if (!item._id) {
      item._id = new mongoose.Types.ObjectId().toString();
    }
    const idx = data.studioItems.findIndex(i => i._id.toString() === item._id.toString());
    if (idx >= 0) {
      data.studioItems[idx] = { ...data.studioItems[idx], ...item, updatedAt: new Date() };
    } else {
      data.studioItems.push({ ...item, createdAt: new Date(), updatedAt: new Date() });
    }
    writeDbFile(data);
    return item;
  },
  getStudioItemById: (id) => {
    const data = readDbFile();
    return (data.studioItems || []).find(i => i._id.toString() === id.toString()) || null;
  },
  getUsers: () => {
    const data = readDbFile();
    return Array.isArray(data.users) ? data.users : [];
  },
  findUserByIdentifier: (identifier) => {
    const needle = String(identifier || '').trim().toLowerCase().replace(/^@+/, '');
    if (!needle) return null;
    const users = FileStore.getUsers();
    return users.find(
      u => String(u.email || '').toLowerCase() === needle || String(u.username || '').toLowerCase() === needle
    ) || null;
  },
  findUserById: (id) => {
    const needle = String(id || '').trim();
    if (!needle) return null;
    const users = FileStore.getUsers();
    return users.find(u => String(u._id) === needle) || null;
  },
  createUser: (userDoc) => {
    const data = readDbFile();
    if (!Array.isArray(data.users)) data.users = [];
    if (!data.userProgressByUser) data.userProgressByUser = {};
    const record = {
      _id: userDoc._id || new mongoose.Types.ObjectId().toString(),
      name: String(userDoc.name || '').trim(),
      username: String(userDoc.username || '').trim().toLowerCase(),
      email: String(userDoc.email || '').trim().toLowerCase(),
      passwordHash: userDoc.passwordHash,
      avatarColor: userDoc.avatarColor || '#3B66FF',
      role: userDoc.role || 'learner',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };
    data.users.push(record);
    if (!data.userProgressByUser[record._id]) {
      data.userProgressByUser[record._id] = createEmptyProgressRecord(record._id);
    }
    writeDbFile(data);
    return record;
  },
  updateUserLastLogin: (userId) => {
    const data = readDbFile();
    if (!Array.isArray(data.users)) return null;
    const idx = data.users.findIndex(u => String(u._id) === String(userId));
    if (idx < 0) return null;
    data.users[idx].lastLoginAt = new Date().toISOString();
    writeDbFile(data);
    return data.users[idx];
  },
  getUserProgress: (userId = 'default_dev_user') => {
    const uid = String(userId || 'default_dev_user');
    const data = readDbFile();
    if (uid === 'default_dev_user') {
      if (!data.userProgress || data.userProgress.userId !== uid) {
        data.userProgress = createEmptyProgressRecord(uid);
        writeDbFile(data);
      }
      return data.userProgress;
    }
    if (!data.userProgressByUser) data.userProgressByUser = {};
    if (!data.userProgressByUser[uid]) {
      data.userProgressByUser[uid] = createEmptyProgressRecord(uid);
      writeDbFile(data);
    }
    if (!data.userProgressByUser[uid].solvedMeta) {
      data.userProgressByUser[uid].solvedMeta = {};
    }
    return data.userProgressByUser[uid];
  },
  saveUserProgress: (progress) => {
    const uid = String(progress?.userId || 'default_dev_user');
    const data = readDbFile();
    const updated = { ...progress, userId: uid, updatedAt: new Date().toISOString() };
    if (uid === 'default_dev_user') {
      data.userProgress = updated;
    } else {
      if (!data.userProgressByUser) data.userProgressByUser = {};
      data.userProgressByUser[uid] = updated;
    }
    writeDbFile(data);
    return updated;
  },
  getAllUserProgress: () => {
    const data = readDbFile();
    const map = data.userProgressByUser || {};
    return Object.values(map);
  }
};

export async function connectDB() {
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  const configuredUri = String(process.env.MONGODB_URI || '').trim();
  const mongoUri = configuredUri || 'mongodb://127.0.0.1:27017/codespot_studio';

  if (isServerless && !configuredUri) {
    isMongoLive = false;
    console.log(`[MongoDB] Serverless runtime without MONGODB_URI — using ephemeral fallback at ${DB_FILE}`);
    return;
  }

  try {
    // Attempt Mongoose connection (allow extra time for cloud Atlas TLS handshakes)
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: configuredUri ? 5000 : 2500,
      connectTimeoutMS: configuredUri ? 5000 : 2500
    });
    isMongoLive = true;
    console.log('[MongoDB] Connected successfully to Mongoose');
  } catch (err) {
    isMongoLive = false;
    console.log(`[MongoDB] External MongoDB server not detected (${err.message}).`);
    console.log(`[MongoDB] Operating with disk-persisted database at ${DB_FILE}`);
  }
}
