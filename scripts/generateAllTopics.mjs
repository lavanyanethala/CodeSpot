// Generator script to validate and compile all 41 dedicated subtopics into src/data/syllabusData.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { htmlSubtopics } from './subtopics/html_subtopics.mjs';
import { cssSubtopicsPart1 } from './subtopics/css_subtopics_part1.mjs';
import { cssSubtopicsPart2 } from './subtopics/css_subtopics_part2.mjs';
import { bootstrapSubtopics } from './subtopics/bootstrap_subtopics.mjs';
import { validateSubtopics } from './subtopics/validator.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allSubtopics = [
  ...htmlSubtopics,
  ...cssSubtopicsPart1,
  ...cssSubtopicsPart2,
  ...bootstrapSubtopics
];

console.log(`Total subtopics assembled: ${allSubtopics.length}`);

// Validate all 41 subtopics
const isValid = validateSubtopics(allSubtopics, 'All 41 Syllabus Subtopics');
if (!isValid) {
  throw new Error('Validation failed! Cannot generate syllabusData.js');
}

if (allSubtopics.length !== 41) {
  throw new Error(`Expected exactly 41 subtopics, but got ${allSubtopics.length}`);
}

// Generate the output file content for src/data/syllabusData.js
const headerComment = `// ============================================================================
// 41 DEDICATED WEB DEVELOPMENT SYLLABUS SUBTOPICS (ZERO MIXING)
// Module 1: HTML Fundamentals (Subtopics 1 to 12) - Allowed: ['inline']
// Module 2: CSS Responsive Styling (Subtopics 13 to 33) - Allowed: ['tailwind', 'inline']
//   * Subtopic 30: CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)
//   * Subtopic 31: CSS Z-Index & Stacking Context
//   * Subtopic 32: CSS Media Queries & Breakpoints
// Module 3: Bootstrap Framework (Subtopics 34 to 41) - Allowed: ['bootstrap', 'inline']
//
// Difficulties per Subtopic:
//   - 'simple': ~2 mins (120s timer), compact ~12-20 lines, 2 errors
//   - 'medium': ~3 mins (180s timer), moderate ~25-40 lines, 3 errors
//   - 'hard': ~5 mins (300s timer), comprehensive ~45-75 lines, 4 errors
// Standards: Zero spelling typos; pure interview syntax & layout bugs.
// ============================================================================

`;

const fileContent = `${headerComment}export const SYLLABUS_TOPICS = ${JSON.stringify(allSubtopics, null, 2)};

export function getTopicVariant(topic, difficulty = 'simple', framework = 'inline') {
  if (!topic || !topic.difficulties) return null;
  const diffObj = topic.difficulties[difficulty] || topic.difficulties.simple || topic.difficulties.medium || topic.difficulties.hard;
  if (!diffObj) return null;
  const allowed = topic.allowedFrameworks || (topic.category === 'HTML' ? ['inline'] : ['tailwind', 'bootstrap', 'inline']);
  const targetFw = allowed.includes(framework) ? framework : allowed[0];
  return diffObj[targetFw] || diffObj.inline || diffObj.tailwind || diffObj.bootstrap || null;
}
`;

const outputPath = path.resolve(__dirname, '../src/data/syllabusData.js');
fs.writeFileSync(outputPath, fileContent, 'utf8');

console.log(`Successfully generated ${outputPath}! Total topics: ${allSubtopics.length}`);
