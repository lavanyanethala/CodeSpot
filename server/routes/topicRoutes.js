import express from 'express';
import TopicModule from '../models/TopicModule.js';
import PracticeAttempt from '../models/PracticeAttempt.js';
import { isMongoLive, FileStore } from '../config/db.js';

const router = express.Router();

/**
 * GET /api/topics
 * Fetch all HTML/CSS topics and real user progress from lavanyanethala73_db_user
 */
router.get('/', async (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || req.query.userId || 'default_user';
    let topics = [];
    let attempts = [];

    if (isMongoLive) {
      topics = await TopicModule.find().sort({ order: 1 }).lean();
      attempts = await PracticeAttempt.find({ userId }).lean();
    } else {
      topics = FileStore.getTopics();
      attempts = FileStore.getAllAttempts(userId);
    }

    // Map real progress from MongoDB (starting at 0 when no attempts exist)
    const attemptsMap = new Map();
    attempts.forEach(a => attemptsMap.set(a.topicSlug, a));

    let totalCompleted = 0;
    let totalAttemptsCount = 0;
    let totalVerifiedMistakes = 0;
    let totalPossibleMistakes = 0;

    const topicsWithProgress = topics.map((t) => {
      const attempt = attemptsMap.get(t.slug) || null;
      const mistakesCount = (t.mistakesChecklist || []).length;
      totalPossibleMistakes += mistakesCount;

      const isCompleted = attempt ? Boolean(attempt.isCompleted) : false;
      if (isCompleted) totalCompleted++;

      const solvedMistakesCount = attempt ? (attempt.identifiedMistakeIds || []).length : 0;
      totalVerifiedMistakes += solvedMistakesCount;

      const attemptCount = attempt ? attempt.attemptsCount || 0 : 0;
      totalAttemptsCount += attemptCount;

      return {
        _id: t._id,
        slug: t.slug,
        category: t.category,
        topic: t.topic,
        title: t.title,
        description: t.description,
        badge: t.badge,
        difficulty: t.difficulty,
        order: t.order,
        totalMistakes: mistakesCount,
        solvedMistakes: solvedMistakesCount,
        isCompleted,
        attemptsCount: attemptCount,
        hasSavedDraft: Boolean(attempt && attempt.currentCode),
        lastVerifiedAt: attempt ? attempt.lastVerifiedAt : null
      };
    });

    const accuracy = totalAttemptsCount > 0
      ? Math.round((totalCompleted / totalAttemptsCount) * 100)
      : 0;

    res.json({
      success: true,
      database: 'lavanyanethala73_db_user',
      isMongoLive,
      stats: {
        totalTopics: topics.length,
        totalCompleted,
        totalAttempts: totalAttemptsCount,
        accuracyPercentage: accuracy,
        totalVerifiedMistakes,
        totalPossibleMistakes
      },
      topics: topicsWithProgress
    });
  } catch (err) {
    console.error('[Topics Route Error]:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * GET /api/topics/:slug
 * Fetch single topic details with original template, erroneous template, starter code, and attempt
 */
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const userId = req.headers['x-user-id'] || req.query.userId || 'default_user';

    let topic = null;
    let attempt = null;

    if (isMongoLive) {
      topic = await TopicModule.findOne({ slug }).lean();
      attempt = await PracticeAttempt.findOne({ userId, topicSlug: slug }).lean();
    } else {
      topic = FileStore.getTopicBySlug(slug);
      attempt = FileStore.getAttempt(userId, slug);
    }

    if (!topic) {
      return res.status(404).json({ success: false, error: `Topic module '${slug}' not found` });
    }

    res.json({
      success: true,
      topic: {
        ...topic,
        attempt: attempt || {
          currentCode: topic.starterCodeWithMistakes,
          identifiedMistakeIds: [],
          isCompleted: false,
          attemptsCount: 0
        }
      }
    });
  } catch (err) {
    console.error(`[Topic ${req.params.slug} Error]:`, err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * POST /api/topics/:slug/verify
 * Validate user's code against deliberate mistake checks, update attempt in MongoDB, return test feedback
 */
router.post('/:slug/verify', async (req, res) => {
  try {
    const { slug } = req.params;
    const { userCode, userId = 'default_user' } = req.body;

    let topic = null;
    let attempt = null;

    if (isMongoLive) {
      topic = await TopicModule.findOne({ slug });
      attempt = await PracticeAttempt.findOne({ userId, topicSlug: slug });
    } else {
      topic = FileStore.getTopicBySlug(slug);
      attempt = FileStore.getAttempt(userId, slug);
    }

    if (!topic) {
      return res.status(404).json({ success: false, error: `Topic '${slug}' not found` });
    }

    const mistakesChecklist = topic.mistakesChecklist || [];
    const passedMistakeIds = [];
    const failedMistakes = [];

    // Evaluate each deliberate mistake rule against submitted code
    for (const rule of mistakesChecklist) {
      let isPassed = false;
      try {
        if (rule.pattern) {
          const regex = new RegExp(rule.pattern, 'i');
          isPassed = regex.test(userCode || '');
        }
      } catch (err) {
        console.warn(`[Regex Rule Error on ${rule.id}]:`, err.message);
      }

      if (isPassed) {
        passedMistakeIds.push(rule.id);
      } else {
        failedMistakes.push({
          id: rule.id,
          title: rule.title,
          description: rule.description,
          hint: rule.hint
        });
      }
    }

    const isAllPassed = passedMistakeIds.length === mistakesChecklist.length;
    const attemptsCount = (attempt ? attempt.attemptsCount || 0 : 0) + 1;

    const attemptData = {
      userId,
      topicSlug: slug,
      currentCode: userCode || '',
      identifiedMistakeIds: passedMistakeIds,
      isCompleted: isAllPassed,
      attemptsCount,
      lastVerifiedAt: new Date()
    };

    if (isMongoLive) {
      await PracticeAttempt.findOneAndUpdate(
        { userId, topicSlug: slug },
        { $set: attemptData },
        { upsert: true, new: true }
      );
    } else {
      FileStore.saveAttempt(attemptData);
    }

    res.json({
      success: true,
      isAllPassed,
      passedCount: passedMistakeIds.length,
      totalMistakes: mistakesChecklist.length,
      passedMistakeIds,
      failedMistakes,
      attemptsCount,
      message: isAllPassed
        ? '🎉 Outstanding! All targeted HTML/CSS mistakes have been successfully identified and corrected.'
        : `Verified ${passedMistakeIds.length} of ${mistakesChecklist.length} checks. Review remaining hints.`
    });
  } catch (err) {
    console.error(`[Verify Error on ${req.params.slug}]:`, err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * POST /api/topics/:slug/save
 * Persist in-progress code edits to MongoDB (lavanyanethala73_db_user)
 */
router.post('/:slug/save', async (req, res) => {
  try {
    const { slug } = req.params;
    const { userCode, userId = 'default_user' } = req.body;

    const updatePayload = {
      userId,
      topicSlug: slug,
      currentCode: userCode || '',
      updatedAt: new Date()
    };

    if (isMongoLive) {
      await PracticeAttempt.findOneAndUpdate(
        { userId, topicSlug: slug },
        { $set: updatePayload },
        { upsert: true, new: true }
      );
    } else {
      const existing = FileStore.getAttempt(userId, slug) || {};
      FileStore.saveAttempt({ ...existing, ...updatePayload });
    }

    res.json({ success: true, message: 'Draft persisted to MongoDB' });
  } catch (err) {
    console.error(`[Save Draft Error on ${req.params.slug}]:`, err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * POST /api/topics/reset
 * Cleanly reset all progress back to 0
 */
router.post('/reset', async (req, res) => {
  try {
    const userId = req.body.userId || 'default_user';

    if (isMongoLive) {
      await PracticeAttempt.deleteMany({ userId });
    } else {
      FileStore.resetAttempts(userId);
    }

    res.json({ success: true, message: 'Progress successfully reset cleanly to 0' });
  } catch (err) {
    console.error('[Reset Error]:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
