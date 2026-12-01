import express from 'express';
import TopicModule from '../models/TopicModule.js';
import { isMongoLive, FileStore } from '../config/db.js';
import { generateRagGuidance } from '../rag/retriever.js';
import { generateLineByLineAiAssist } from '../services/geminiTemplateAnalyzer.js';

const router = express.Router();

/**
 * POST /api/ai/line-assist
 * Line-by-line AI mentor analyzing student code against target template
 */
router.post('/line-assist', async (req, res) => {
  try {
    const {
      templateTitle = 'Practice Template',
      category = 'HTML',
      objective = '',
      targetHtml = '',
      userCode = '',
      mistakes = [],
      question = ''
    } = req.body || {};

    if (!userCode && !targetHtml) {
      return res.status(400).json({
        success: false,
        error: 'userCode or targetHtml is required for line-by-line AI assistance'
      });
    }

    const guidance = await generateLineByLineAiAssist({
      templateTitle,
      category,
      objective,
      targetHtml,
      userCode,
      mistakes,
      question
    });

    res.json({
      success: true,
      data: guidance
    });
  } catch (err) {
    console.error('[AI Line Assist Error]:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * POST /api/ai/assist
 * RAG retrieval over topic rules/reference docs + LLM guidance generator
 */
router.post('/assist', async (req, res) => {
  try {
    const { topicSlug, userCode = '', query = '', mode = 'explain', activeMistakes = [] } = req.body;

    if (!topicSlug) {
      return res.status(400).json({ success: false, error: 'topicSlug is required' });
    }

    let topic = null;
    if (isMongoLive) {
      topic = await TopicModule.findOne({ slug: topicSlug }).lean();
    } else {
      topic = FileStore.getTopicBySlug(topicSlug);
    }

    if (!topic) {
      return res.status(404).json({ success: false, error: `Topic module '${topicSlug}' not found` });
    }

    // Call RAG retrieval + generation pipeline
    const guidance = await generateRagGuidance({
      topic,
      userCode,
      query,
      mode,
      activeMistakes
    });

    res.json({
      success: true,
      mode,
      topicSlug,
      answer: guidance.answer,
      retrievedChunks: guidance.retrievedChunks
    });
  } catch (err) {
    console.error('[AI Assist Error]:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
