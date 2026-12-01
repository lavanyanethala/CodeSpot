import mongoose from 'mongoose';

const gameStatSchema = new mongoose.Schema({
  bestScore: { type: Number, default: 0 },
  attempts: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
  bestTimeSeconds: { type: Number, default: 0 }
}, { _id: false });

const solvedMetaSchema = new mongoose.Schema({
  solvedAt: { type: Date, default: Date.now },
  title: { type: String, default: '' },
  category: { type: String, default: '' }
}, { _id: false });

const userProgressSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    default: 'default_dev_user'
  },
  solvedChallengeIds: [{
    type: String
  }],
  solvedMeta: {
    type: Map,
    of: solvedMetaSchema,
    default: {}
  },
  pinnedIds: [{
    type: String
  }],
  savedDrafts: {
    type: Map,
    of: String,
    default: {}
  },
  gameStats: {
    type: Map,
    of: gameStatSchema,
    default: {}
  },
  totalAttempts: {
    type: Number,
    default: 0
  },
  successfulPasses: {
    type: Number,
    default: 0
  },
  streakDays: {
    type: Number,
    default: 0
  },
  lastActiveDate: {
    type: Date,
    default: Date.now
  },
  lastOpenedChallengeId: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

const UserProgress = mongoose.models.UserProgress || mongoose.model('UserProgress', userProgressSchema);

export default UserProgress;
