/**
 * Frontend API Service for CodeSpot MERN Single Page Application
 * Interacts with MongoDB (lavanyanethala73_db_user) backend
 */

export const ApiService = {
  /**
   * Fetch all HTML/CSS topics and real progress counts
   */
  async getTopics() {
    try {
      const res = await fetch('/api/topics');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('[API Client] /api/topics network fallback:', err.message);
      return null;
    }
  },

  /**
   * Fetch full details for a single topic module
   */
  async getTopicBySlug(slug) {
    try {
      const res = await fetch(`/api/topics/${slug}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data.topic || null;
    } catch (err) {
      console.warn(`[API Client] /api/topics/${slug} fallback:`, err.message);
      return null;
    }
  },

  /**
   * Run verification tests against deliberate HTML/CSS mistake rules
   */
  async verifyCode(slug, userCode) {
    try {
      const res = await fetch(`/api/topics/${slug}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userCode })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('[API Client] /verify network error:', err.message);
      return null;
    }
  },

  /**
   * Save draft in progress to MongoDB
   */
  async saveDraft(slug, userCode) {
    try {
      const res = await fetch(`/api/topics/${slug}/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userCode })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('[API Client] /save network error:', err.message);
      return null;
    }
  },

  /**
   * Request RAG + LLM pedagogical guidance
   */
  async getAiGuidance({ topicSlug, userCode, query, mode = 'explain', activeMistakes = [] }) {
    try {
      const res = await fetch('/api/ai/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicSlug, userCode, query, mode, activeMistakes })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('[API Client] /api/ai/assist network error:', err.message);
      return null;
    }
  },

  /**
   * Reset user progress to 0
   */
  async resetProgress() {
    try {
      const res = await fetch('/api/topics/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('[API Client] /reset error:', err.message);
      return null;
    }
  }
};

export default ApiService;
