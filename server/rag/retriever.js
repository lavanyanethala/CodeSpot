/**
 * RAG (Retrieval-Augmented Generation) Engine for Frontend Topics
 * Retrieves relevant documentation chunks from MongoDB / Knowledge Base
 * and constructs pedagogical, grounded explanations.
 */

export function retrieveChunks(referenceDocs = [], mistakesChecklist = [], query = '', activeMistakeIds = []) {
  if (!referenceDocs.length) return [];

  const normalizedQuery = (query || '').toLowerCase().trim();
  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);

  const scoredChunks = referenceDocs.map((chunk) => {
    let score = 0;
    const contentLower = chunk.content.toLowerCase();
    const titleLower = chunk.title.toLowerCase();

    // Check keyword matches
    (chunk.keywords || []).forEach((kw) => {
      const kwLower = kw.toLowerCase();
      if (normalizedQuery.includes(kwLower)) score += 5;
      queryTokens.forEach((t) => {
        if (kwLower.includes(t)) score += 3;
      });
    });

    // Check title matches
    queryTokens.forEach((t) => {
      if (titleLower.includes(t)) score += 4;
      if (contentLower.includes(t)) score += 1;
    });

    // If query is empty, prioritize chunks relevant to active unsolved mistakes
    if (!queryTokens.length && activeMistakeIds.length) {
      activeMistakeIds.forEach((mistakeId) => {
        const mistake = mistakesChecklist.find(m => m.id === mistakeId);
        if (mistake) {
          const mTokens = (mistake.title + ' ' + mistake.description).toLowerCase().split(/\s+/);
          mTokens.forEach((mt) => {
            if (contentLower.includes(mt)) score += 1;
          });
        }
      });
    }

    return { ...chunk, relevanceScore: score };
  });

  // Sort by relevance score descending and take top 3
  return scoredChunks
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 3);
}

/**
 * Generate grounded AI explanation and guidance based on retrieved chunks
 */
export async function generateRagGuidance({ topic, userCode, query, mode = 'explain', activeMistakes = [] }) {
  const referenceDocs = topic.referenceDocs || [];
  const mistakesChecklist = topic.mistakesChecklist || [];
  const activeIds = activeMistakes.map(m => m.id || m);

  // 1. RAG Retrieval step
  const retrievedChunks = retrieveChunks(referenceDocs, mistakesChecklist, query, activeIds);

  // 2. Synthesize pedagogical response
  let answer = '';
  const topChunk = retrievedChunks[0] || null;

  if (mode === 'hint') {
    if (activeMistakes.length > 0) {
      const targetMistake = activeMistakes[0];
      answer = `### 💡 Targeted Hint: ${targetMistake.title}

${targetMistake.hint}

**Guiding Rule:** 
> ${topChunk ? topChunk.content.slice(0, 180) + '...' : 'Review the expected structure and verify that all necessary attributes are correctly applied.'}

**Next Step:** Inspect line occurrences where this property or tag is defined and test with a valid syntax check.`;
    } else {
      answer = `### ✨ Excellent Progress!
All targeted mistake checks for **${topic.title}** are currently passing! Test your layout visually against the Target Template reference.`;
    }
  } else if (mode === 'explain') {
    if (activeMistakes.length > 0) {
      const mistakeList = activeMistakes.map((m, i) => `${i + 1}. **${m.title}**: ${m.description}`).join('\n');
      
      answer = `### 🔍 Why These Mistakes Occur in ${topic.title}

${mistakeList}

---

### 📚 Retrieved Documentation Insight:
${retrievedChunks.map(c => `#### 📖 ${c.title}
${c.content}`).join('\n\n')}

---

### 🛠️ Suggested Investigation Strategy:
1. Review the **Error-Having Reference** on the left to see how these errors visibly deform the layout.
2. Cross-reference with the **Original / Target Template** to compare the clean W3C/CSS specification structure.
3. Fix one mistake at a time and click **Run & Verify Fixes** to see live test feedback.`;
    } else {
      answer = `### 🎯 Clean Codebase
All identified deliberate mistakes in **${topic.title}** have been fixed!

${retrievedChunks.length > 0 ? `### 📚 Reference Context:\n${retrievedChunks[0].title}\n${retrievedChunks[0].content}` : ''}`;
    }
  } else {
    // Custom question response grounded in retrieved documentation
    const chunkContext = retrievedChunks.map(c => `- **${c.title}**: ${c.content}`).join('\n');
    
    answer = `### 🤖 AI Topic Assistant: ${topic.title}

Regarding your question: *"user query"*

**Grounded Knowledge Context:**
${chunkContext || 'Refer to modern HTML/CSS specifications.'}

**Key Takeaway for this Practice:**
Always ensure structural markup (like tables and forms) satisfies accessibility requirements, and styling engines (transforms and flexbox) follow CSS coordinate and bounding box rules.`;
  }

  return {
    answer,
    retrievedChunks: retrievedChunks.map(c => ({
      chunkId: c.chunkId,
      title: c.title,
      category: c.category,
      content: c.content
    }))
  };
}
