import mongoose from 'mongoose';

const PracticeAttemptSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    default: 'default_user',
    index: true
  },
  topicSlug: {
    type: String,
    required: true,
    index: true
  },
  currentCode: {
    type: String,
    default: ''
  },
  identifiedMistakeIds: [{
    type: String
  }],
  isCompleted: {
    type: Boolean,
    default: false
  },
  attemptsCount: {
    type: Number,
    default: 0
  },
  lastVerifiedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

PracticeAttemptSchema.index({ userId: 1, topicSlug: 1 }, { unique: true });

const PracticeAttempt = mongoose.models.PracticeAttempt || mongoose.model('PracticeAttempt', PracticeAttemptSchema);
export default PracticeAttempt;
