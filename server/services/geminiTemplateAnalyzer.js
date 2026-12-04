/**
 * Gemini Vision & Code Generation Service for Custom Template Builder & Day-Wise Planner.
 * Analyzes uploaded UI screenshots or HTML/CSS code and generates clean,
 * properly indented zero-mistake target HTML/CSS plus matching broken starter code and rules.
 */

import {
  evaluateRule,
  formatCssBlock,
  formatHtmlCss,
  stripCodeComments
} from '../../src/utils/formatHtmlCss.js';

export { evaluateRule, formatCssBlock, formatHtmlCss, stripCodeComments };

const DEFAULT_MODEL = 'gemini-3-flash-preview';
const FALLBACK_MODELS = [
  'gemini-3-flash-preview',
  'gemini-3.1-flash-lite-preview',
  'gemini-3.1-flash-lite',
  'gemini-flash-latest'
];

function escapeRegex(str) {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtmlText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function extractJsonText(rawText) {
  const cleaned = String(rawText || '').trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : cleaned;
  const firstBrace = candidate.indexOf('{');
  const lastBrace = candidate.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return candidate.slice(firstBrace, lastBrace + 1);
  }
  return candidate;
}

async function callGeminiStructuredJson({
  parts,
  responseSchema,
  timeoutMs = 55000,
  maxOutputTokens = 16384
}) {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    const err = new Error(
      'GEMINI_API_KEY is not configured. Add GEMINI_API_KEY=your_key to c:\\MyStud\\.env and restart the server to generate template code with Gemini.'
    );
    err.code = 'MISSING_API_KEY';
    throw err;
  }

  const preferredModel = (process.env.GEMINI_MODEL || DEFAULT_MODEL).trim();
  const candidateModels = Array.from(new Set([preferredModel, ...FALLBACK_MODELS].filter(Boolean)));

  let payload = null;
  let lastError = null;
  const requestBody = JSON.stringify({
    contents: [{ role: 'user', parts }],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens,
      responseMimeType: 'application/json',
      responseSchema
    }
  });

  for (const model of candidateModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    let apiRes;
    try {
      apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(timeoutMs),
        body: requestBody
      });
    } catch (netErr) {
      lastError = new Error(netErr?.message || `Request timed out calling ${model}`);
      lastError.code = 'GEMINI_API_ERROR';
      continue;
    }

    const data = await apiRes.json().catch(() => null);
    if (apiRes.ok) {
      payload = data;
      break;
    }

    const errMsg = data?.error?.message || `Gemini API request failed (${apiRes.status})`;
    if (apiRes.status === 401 || apiRes.status === 403) {
      const err = new Error(errMsg);
      err.code = 'INVALID_API_KEY';
      throw err;
    }

    lastError = new Error(errMsg);
    lastError.code = 'GEMINI_API_ERROR';
    const shouldRetryNextModel =
      apiRes.status === 400 ||
      apiRes.status === 404 ||
      apiRes.status === 429 ||
      apiRes.status >= 500;
    if (!shouldRetryNextModel) {
      throw lastError;
    }
  }

  if (!payload) {
    throw lastError || new Error('Gemini API request failed across all available models.');
  }

  const candidate = payload?.candidates?.[0];
  const textPart = candidate?.content?.parts?.find(p => typeof p.text === 'string')?.text;
  if (!textPart) {
    throw new Error('Gemini returned an empty response while generating output.');
  }

  try {
    return JSON.parse(extractJsonText(textPart));
  } catch {
    if (candidate?.finishReason === 'MAX_TOKENS') {
      throw new Error('Gemini output hit the token limit before completing JSON. Try reducing sections or notes.');
    }
    throw new Error('Gemini returned malformed JSON.');
  }
}

/**
 * Checks that candidateStarter did not truncate cards, sections, or text
 * compared to errorlessHtml (a common LLM failure mode when repeating full HTML).
 */
function isValidDerivedStarter(errorlessHtml, candidateStarter) {
  const cleanTarget = stripCodeComments(errorlessHtml).trim();
  const cleanStarter = stripCodeComments(candidateStarter).trim();
  if (!cleanStarter) return false;

  if (/<!--\s*\.{3}[\s\S]*?-->|\/\*\s*\.{3}[\s\S]*?\*\/|\b(?:rest of|same as above|unchanged|omitted for brevity)\b/i.test(candidateStarter)) {
    return false;
  }

  const targetTags = cleanTarget.match(/<[a-z][a-z0-9-]*/gi) || [];
  const starterTags = cleanStarter.match(/<[a-z][a-z0-9-]*/gi) || [];
  if (targetTags.length >= 6 && starterTags.length < Math.floor(targetTags.length * 0.72)) {
    return false;
  }

  const stripMarkup = (html) =>
    html
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<[^>]+>/g, ' ');

  const targetWords = stripMarkup(cleanTarget).match(/[a-z0-9]+/gi) || [];
  const starterWords = stripMarkup(cleanStarter).match(/[a-z0-9]+/gi) || [];
  if (targetWords.length >= 12 && starterWords.length < Math.floor(targetWords.length * 0.7)) {
    return false;
  }

  return true;
}

function isColorOrBackgroundRelated(item) {
  if (!item || typeof item !== 'object') return false;
  const combined = [
    item.description,
    item.hint,
    item.pattern,
    item.verifyPattern,
    item.forbidPattern,
    ...(Array.isArray(item.allPatterns) ? item.allPatterns : []),
    item.find,
    item.replace
  ]
    .filter(Boolean)
    .join(' ');

  if (/(?:^|[^a-z-])(?:backg?o?u?n?d(?:-?color)?|colo?r)\s*(?::|\\s\*:)/i.test(combined)) {
    return true;
  }
  if (/\b(?:background-color|background color|bg color|text color|font color|foreground color|color mismatch|contrast)\b/i.test(combined)) {
    return true;
  }
  if (/\b(?:bg|text)-(?:primary|secondary|success|danger|warning|info|light|dark|white|black|body|muted|transparent)\b/i.test(combined)) {
    return true;
  }
  return false;
}

function extractColorSignature(html) {
  const clean = stripCodeComments(String(html || ''));
  const cssColorMatches =
    clean.match(/(?:^|[;\s{"'])(?:background-color|background|color)\s*:\s*[^;}"']+/gi) || [];
  const bsColorMatches =
    clean.match(/\b(?:bg|text)-(?:primary|secondary|success|danger|warning|info|light|dark|white|black|body|muted|transparent)\b/gi) || [];
  return [...cssColorMatches, ...bsColorMatches]
    .map((s) => s.replace(/\s+/g, '').toLowerCase())
    .sort()
    .join('|');
}

/**
 * Applies structured search/replace mistake mutations onto a verbatim copy
 * of errorlessHtml so the starter template matches every card, section, and word
 * while breaking specific layout/design/semantic requirements.
 */
function applyMistakesToTemplate(cleanTarget, mistakes = []) {
  if (!Array.isArray(mistakes) || mistakes.length === 0) {
    return { code: cleanTarget, appliedCount: 0, mistakeRules: [] };
  }

  let broken = cleanTarget;
  let appliedCount = 0;
  const mistakeRules = [];

  for (let idx = 0; idx < mistakes.length; idx += 1) {
    const m = mistakes[idx];
    if (!m || typeof m.find !== 'string' || typeof m.replace !== 'string') continue;
    if (isColorOrBackgroundRelated(m)) continue;

    const findTrim = m.find.trim();
    if (!findTrim || findTrim === m.replace.trim()) continue;

    let nextCode = broken;
    if (broken.includes(findTrim)) {
      nextCode = broken.replace(findTrim, m.replace);
    } else if (broken.includes(m.find)) {
      nextCode = broken.replace(m.find, m.replace);
    } else {
      const tokens = findTrim.split(/\s+/).filter(Boolean);
      if (tokens.length > 0 && tokens.length <= 24) {
        try {
          const flexRx = new RegExp(tokens.map(escapeRegex).join('\\s+'));
          if (flexRx.test(broken)) {
            nextCode = broken.replace(flexRx, m.replace);
          }
        } catch {
          // Ignore malformed regex from token escaping
        }
      }
    }

    if (
      nextCode !== broken &&
      stripCodeComments(nextCode).replace(/\s+/g, '') !== stripCodeComments(broken).replace(/\s+/g, '')
    ) {
      broken = nextCode;
      appliedCount += 1;

      const candidateRule = {
        id: String(m.id || `rule-${appliedCount}`),
        description: String(m.description || `Repair design issue #${appliedCount}`),
        hint: String(m.hint || m.description || 'Match Target Reference styling and structure.'),
        pattern: m.verifyPattern ? String(m.verifyPattern) : (m.pattern ? String(m.pattern) : undefined),
        allPatterns: Array.isArray(m.allPatterns) && m.allPatterns.length > 0 ? m.allPatterns.map(String) : undefined,
        forbidPattern: m.forbidPattern ? String(m.forbidPattern) : undefined,
        ruleType: 'regex'
      };
      if (candidateRule.pattern || candidateRule.allPatterns) {
        mistakeRules.push(candidateRule);
      }
    }
  }

  return { code: broken, appliedCount, mistakeRules };
}

function countVerifiedDesignDiffs(cleanTargetHtml, cleanStarterHtml) {
  const noCommentTarget = stripCodeComments(cleanTargetHtml);
  const noCommentStarter = stripCodeComments(cleanStarterHtml);

  const probes = [
    /display\s*:\s*flex/i,
    /display\s*:\s*grid/i,
    /grid-template-columns\s*:/i,
    /justify-content\s*:/i,
    /align-items\s*:/i,
    /(?:^|[;\s{])gap\s*:/i,
    /flex-direction\s*:/i,
    /border-radius\s*:\s*(?!0(?:px|%|rem|em)?\b)/i,
    /box-shadow\s*:\s*(?!none\b)/i,
    /text-align\s*:\s*center/i,
    /text-decoration\s*:\s*none/i,
    /@media\s*\(/i,
    /<header\b/i,
    /<nav\b/i,
    /<main\b/i,
    /<section\b/i,
    /<footer\b/i,
    /<th\b/i,
    /<label\b[^>]*\bfor=/i,
    /<img\b[^>]*\balt=/i,
    /\bclass=["'][^"']*\b(?:row|d-flex|card|navbar|btn-primary|justify-content-)\b/i
  ];

  const probeDiffs = probes.filter(
    rx => rx.test(noCommentTarget) && !rx.test(noCommentStarter)
  ).length;

  const targetSig = noCommentTarget.replace(/\s+/g, '');
  const starterSig = noCommentStarter.replace(/\s+/g, '');
  if (targetSig === starterSig) return 0;

  return Math.max(probeDiffs, 1);
}

/**
 * Ensures the starter code is the exact same template as errorlessHtml while
 * guaranteed to contain 3-4 visible layout/design/semantic mistakes (and never
 * truncated, identical, or polluted with solution keywords in comments).
 */
export function ensureStarterHasMistakes(errorlessHtml, candidateStarter = '', aiMistakes = []) {
  const cleanTarget = formatHtmlCss(errorlessHtml);
  const trimmedCandidate = String(candidateStarter || '').trim();

  let broken = cleanTarget;
  let mistakeRules = [];

  if (Array.isArray(aiMistakes) && aiMistakes.length > 0) {
    const applied = applyMistakesToTemplate(cleanTarget, aiMistakes);
    if (applied.appliedCount >= 1) {
      broken = applied.code;
      mistakeRules = applied.mistakeRules;
    }
  }

  if (broken === cleanTarget && trimmedCandidate && isValidDerivedStarter(cleanTarget, trimmedCandidate)) {
    const formattedCandidate = formatHtmlCss(trimmedCandidate);
    const sameNormalizedCode =
      stripCodeComments(formattedCandidate).replace(/\s+/g, '') ===
      stripCodeComments(cleanTarget).replace(/\s+/g, '');
    const mutatedColors =
      extractColorSignature(formattedCandidate) !== extractColorSignature(cleanTarget);
    if (!sameNormalizedCode && !mutatedColors) {
      broken = formattedCandidate;
    }
  }

  // Only inject deterministic design bugs if fewer than 2 structural/CSS mistakes are active
  let injectedCount = 0;
  const pushRuleIfMissing = (rule) => {
    if (!mistakeRules.some(r => r.id === rule.id)) {
      mistakeRules.push(rule);
    }
  };

  if (countVerifiedDesignDiffs(cleanTarget, broken) < 2) {
    if (broken === cleanTarget) {
      broken = cleanTarget;
    }

    if (/display\s*:\s*flex/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /display\s*:\s*flex\s*;?/gi,
        '/* FIX: use flex row/column layout */\n  display: block;'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-flex',
        description: 'Apply display: flex for layout alignment',
        hint: 'Restore display: flex; inside the container selector.',
        pattern: 'display\\s*:\\s*flex',
        ruleType: 'regex'
      });
    }

    if (/display\s*:\s*grid/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /display\s*:\s*grid\s*;?/gi,
        '/* FIX: enable grid layout tracks */\n  display: block;'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-grid',
        description: 'Apply display: grid for multi-column tracks',
        hint: 'Restore display: grid; inside the grid container selector.',
        pattern: 'display\\s*:\\s*grid',
        ruleType: 'regex'
      });
    }

    if (/grid-template-columns\s*:/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /grid-template-columns\s*:\s*[^;\n}]+;?/gi,
        '/* FIX: define multi-column grid tracks */'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-grid-cols',
        description: 'Configure multi-column grid-template-columns',
        hint: 'Restore grid-template-columns inside your grid container.',
        pattern: 'grid-template-columns\\s*:',
        ruleType: 'regex'
      });
    }

    if (/justify-content\s*:\s*(?!flex-start|normal)/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /justify-content\s*:\s*[^;\n}]+;?/gi,
        '/* FIX: restore horizontal alignment */'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-justify',
        description: 'Align main-axis spacing with justify-content',
        hint: 'Restore justify-content alignment in your flex/grid selector.',
        pattern: 'justify-content\\s*:\\s*(?!flex-start|normal)',
        ruleType: 'regex'
      });
    }

    if (/(?:^|[;\s{])gap\s*:/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /([;\s{])gap\s*:\s*[^;\n}]+;?/gi,
        '$1/* FIX: restore spacing between items */'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-gap',
        description: 'Restore spacing between items using gap',
        hint: 'Add gap spacing inside the layout container.',
        pattern: '(?:^|[;\\s{])gap\\s*:',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 2 && /align-items\s*:\s*(?!stretch|normal)/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /align-items\s*:\s*[^;\n}]+;?/gi,
        '/* FIX: align items along the cross-axis */'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-align',
        description: 'Align cross-axis items with align-items',
        hint: 'Restore align-items inside your flex/grid container.',
        pattern: 'align-items\\s*:\\s*(?!stretch|normal)',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /border-radius\s*:\s*(?!0(?:px|%|rem|em)?\s*[;}])[1-9]/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /border-radius\s*:\s*(?!0(?:px|%|rem|em)?\b)[^;\n}]+;?/i,
        '/* FIX: restore rounded corners */\n  border-radius: 0px;'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-radius',
        description: 'Apply rounded border-radius styling',
        hint: 'Restore non-zero border-radius to match the target UI.',
        pattern: 'border-radius\\s*:\\s*[1-9]',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /text-align\s*:\s*center/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /text-align\s*:\s*center\s*;?/i,
        '/* FIX: restore centered text alignment */\n  text-align: left;'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-text-align',
        description: 'Center-align heading or container text',
        hint: 'Set text-align: center; where indicated.',
        pattern: 'text-align\\s*:\\s*center',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /padding\s*:\s*[1-9]/i.test(stripCodeComments(broken))) {
      broken = broken.replace(
        /padding\s*:\s*[^;\n}]+;?/i,
        '/* FIX: restore comfortable inner padding */\n  padding: 2px;'
      );
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-padding',
        description: 'Restore container or card inner padding',
        hint: 'Increase padding from 2px back to match the target layout.',
        allPatterns: ['padding\\s*:\\s*'],
        forbidPattern: 'padding\\s*:\\s*2px',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /<header\b[\s\S]*?<\/header>/i.test(stripCodeComments(broken))) {
      broken = broken
        .replace(/<header(\b[^>]*)>/gi, '<!-- FIX: use semantic header landmark -->\n<div$1>')
        .replace(/<\/header>/gi, '</div>');
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-header',
        description: 'Use semantic <header> element',
        hint: 'Replace the top <div> wrapper with semantic <header>.',
        pattern: '<header[\\s\\S]*?<\\/header>',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /<footer\b[\s\S]*?<\/footer>/i.test(stripCodeComments(broken))) {
      broken = broken
        .replace(/<footer(\b[^>]*)>/gi, '<!-- FIX: use semantic footer landmark -->\n<div$1>')
        .replace(/<\/footer>/gi, '</div>');
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-footer',
        description: 'Use semantic <footer> element',
        hint: 'Replace the bottom <div> wrapper with semantic <footer>.',
        pattern: '<footer[\\s\\S]*?<\\/footer>',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /<th\b[\s\S]*?<\/th>/i.test(stripCodeComments(broken))) {
      broken = broken
        .replace(/<th(\b[^>]*)>/gi, '<td$1>')
        .replace(/<\/th>/gi, '</td>');
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-th',
        description: 'Use semantic <th> header cells inside table',
        hint: 'Change header row <td> tags back to <th>.',
        pattern: '<th\\b[\\s\\S]*?<\\/th>',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /<img\b[^>]*\balt=["'][^"']+["']/i.test(stripCodeComments(broken))) {
      broken = broken.replace(/(<img\b[^>]*?)\s+alt=["'][^"']*["']/i, '$1');
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-img-alt',
        description: 'Include descriptive alt attribute on <img>',
        hint: 'Add a non-empty alt="..." attribute to the <img> tag.',
        pattern: '<img\\b[^>]*\\balt=["\'][^"\']+["\']',
        ruleType: 'regex'
      });
    }

    if (injectedCount < 3 && /\bclass=["'][^"']*\brow\b[^"']*["']/i.test(stripCodeComments(broken))) {
      broken = broken.replace(/\bclass=(["'])([^"']*)\brow\b([^"']*)\1/i, 'class=$1$2broken-row$3$1');
      injectedCount += 1;
      pushRuleIfMissing({
        id: 'rule-bs-row',
        description: 'Use Bootstrap .row class on the grid container',
        hint: 'Replace broken-row with Bootstrap row.',
        pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*["\']',
        ruleType: 'regex'
      });
    }

    if (stripCodeComments(broken).replace(/\s+/g, '') === stripCodeComments(cleanTarget).replace(/\s+/g, '')) {
      broken = `<!-- FIX: Align layout & styling to match Target Reference -->\n${cleanTarget
        .replace(/<(section|main|nav)\b([^>]*)>/i, '<div$2>')
        .replace(/<\/(section|main|nav)>/i, '</div>')}`;
    }
  }

  return {
    errorlessHtml: cleanTarget,
    starterCode: formatHtmlCss(broken),
    mistakeRules
  };
}

function buildFallbackRules(errorlessHtml) {
  const cleanTarget = stripCodeComments(errorlessHtml);
  const rules = [];
  if (/<header|<nav|<main|<footer/i.test(cleanTarget)) {
    rules.push({
      id: 'rule-landmark',
      description: 'Include semantic landmark tags (<header>, <nav>, <main>, or <footer>)',
      hint: 'Keep or restore the semantic landmark tag.',
      pattern: '<(?:header|nav|main|footer)[\\s\\S]*?<\\/(?:header|nav|main|footer)>',
      ruleType: 'regex'
    });
  }
  if (/display\s*:\s*flex/i.test(cleanTarget)) {
    rules.push({
      id: 'rule-flex',
      description: 'Use display: flex for layout alignment',
      hint: 'Apply display: flex; to the layout container.',
      pattern: 'display\\s*:\\s*flex',
      ruleType: 'regex'
    });
  }
  if (/display\s*:\s*grid/i.test(cleanTarget)) {
    rules.push({
      id: 'rule-grid',
      description: 'Use display: grid for grid layout tracks',
      hint: 'Apply display: grid; to the grid container.',
      pattern: 'display\\s*:\\s*grid',
      ruleType: 'regex'
    });
  }
  if (/<h[1-6]/i.test(cleanTarget)) {
    rules.push({
      id: 'rule-heading',
      description: 'Include a semantic heading (<h1>-<h6>)',
      hint: 'Include the appropriate heading element.',
      pattern: '<h[1-6][^>]*>[\\s\\S]*?<\\/h[1-6]>',
      ruleType: 'regex'
    });
  }
  if (/<button|<a\s/i.test(cleanTarget)) {
    rules.push({
      id: 'rule-action',
      description: 'Include an interactive <button> or <a> element',
      hint: 'Restore the <button> or <a> element.',
      pattern: '<(?:button|a)\\b[\\s\\S]*?>',
      ruleType: 'regex'
    });
  }
  if (rules.length === 0) {
    rules.push({
      id: 'rule-container',
      description: 'Provide a structured HTML layout container',
      hint: 'Ensure markup and styling match Target Reference.',
      pattern: '<(?:div|section|main|article|form|table)[\\s\\S]*?>',
      ruleType: 'regex'
    });
  }
  return rules.slice(0, 4);
}

/**
 * Validates and synthesizes verification rules using comment-stripped evaluation
 * so every rule MUST pass on errorlessHtml and MUST fail on starterCode until fixed.
 */
export function sanitizeGeneratedRules(rules, errorlessHtml, starterCode = '', mistakeRules = []) {
  const unfulfilled = [];
  const satisfied = [];
  const seenIds = new Set();

  const tryAcceptRule = (r) => {
    if (!r || !r.description) return;
    if (isColorOrBackgroundRelated(r)) return;
    if (!r.pattern && (!Array.isArray(r.allPatterns) || r.allPatterns.length === 0)) return;

    const entry = {
      id: String(r.id || `rule-${unfulfilled.length + satisfied.length + 1}`),
      description: String(r.description),
      hint: String(r.hint || r.description),
      ...(r.pattern ? { pattern: String(r.pattern) } : {}),
      ...(Array.isArray(r.allPatterns) && r.allPatterns.length > 0
        ? { allPatterns: r.allPatterns.map(String) }
        : {}),
      ...(r.forbidPattern ? { forbidPattern: String(r.forbidPattern) } : {}),
      ruleType: 'regex'
    };

    try {
      const passesTarget = evaluateRule(entry, errorlessHtml);
      if (!passesTarget) return;

      const failsStarter = starterCode ? !evaluateRule(entry, starterCode) : true;
      if (failsStarter) {
        if (!seenIds.has(entry.id)) {
          seenIds.add(entry.id);
          unfulfilled.push(entry);
        }
      } else if (!seenIds.has(entry.id)) {
        seenIds.add(entry.id);
        satisfied.push(entry);
      }
    } catch {
      // Skip malformed regex rule
    }
  };

  for (const r of Array.isArray(rules) ? rules : []) {
    tryAcceptRule(r);
  }
  for (const r of Array.isArray(mistakeRules) ? mistakeRules : []) {
    tryAcceptRule(r);
  }

  if (unfulfilled.length < 3 && starterCode && errorlessHtml !== starterCode) {
    const probes = [
      {
        id: 'rule-flex',
        description: 'Apply display: flex for layout alignment',
        hint: 'Add display: flex; to the flex container.',
        pattern: 'display\\s*:\\s*flex'
      },
      {
        id: 'rule-grid',
        description: 'Apply display: grid for multi-column tracks',
        hint: 'Add display: grid; to the grid wrapper.',
        pattern: 'display\\s*:\\s*grid'
      },
      {
        id: 'rule-grid-cols',
        description: 'Define grid columns using grid-template-columns',
        hint: 'Restore grid-template-columns inside the grid selector.',
        pattern: 'grid-template-columns\\s*:'
      },
      {
        id: 'rule-justify',
        description: 'Align main-axis spacing with justify-content',
        hint: 'Set justify-content in your layout CSS.',
        pattern: 'justify-content\\s*:\\s*(?!flex-start|normal)'
      },
      {
        id: 'rule-align',
        description: 'Align cross-axis items with align-items',
        hint: 'Set align-items in your layout CSS.',
        pattern: 'align-items\\s*:\\s*(?!stretch|normal)'
      },
      {
        id: 'rule-gap',
        description: 'Add consistent spacing using CSS gap',
        hint: 'Set gap between layout items.',
        pattern: '(?:^|[;\\s{])gap\\s*:'
      },
      {
        id: 'rule-radius',
        description: 'Restore rounded corners (border-radius)',
        hint: 'Apply non-zero border-radius to match Target Reference.',
        pattern: 'border-radius\\s*:\\s*[1-9]'
      },
      {
        id: 'rule-padding',
        description: 'Restore container or button inner padding',
        hint: 'Restore proper padding inside CSS rules.',
        allPatterns: ['padding\\s*:\\s*'],
        forbidPattern: 'padding\\s*:\\s*(?:0|2)px'
      },
      {
        id: 'rule-box-shadow',
        description: 'Restore elevation box-shadow styling',
        hint: 'Add box-shadow styling instead of none.',
        allPatterns: ['box-shadow\\s*:\\s*'],
        forbidPattern: 'box-shadow\\s*:\\s*none'
      },
      {
        id: 'rule-text-align',
        description: 'Center-align heading or hero content',
        hint: 'Apply text-align: center; where needed.',
        pattern: 'text-align\\s*:\\s*center'
      },
      {
        id: 'rule-media',
        description: 'Include responsive @media query breakpoints',
        hint: 'Restore @media (...) rules for mobile/tablet breakpoints.',
        pattern: '@media\\s*\\([^)]+\\)\\s*\\{[\\s\\S]*?\\{'
      },
      {
        id: 'rule-header',
        description: 'Use semantic <header> element',
        hint: 'Use semantic <header> instead of <div>.',
        pattern: '<header\\b[\\s\\S]*?<\\/header>'
      },
      {
        id: 'rule-nav',
        description: 'Use semantic <nav> landmark element',
        hint: 'Use semantic <nav> around navigation links.',
        pattern: '<nav\\b[\\s\\S]*?<\\/nav>'
      },
      {
        id: 'rule-footer',
        description: 'Use semantic <footer> element',
        hint: 'Use semantic <footer> at the bottom section.',
        pattern: '<footer\\b[\\s\\S]*?<\\/footer>'
      },
      {
        id: 'rule-th',
        description: 'Use semantic <th> table headers',
        hint: 'Use <th> cells for the header row.',
        pattern: '<th\\b[\\s\\S]*?<\\/th>'
      },
      {
        id: 'rule-label-for',
        description: 'Associate <label for="..."> with input id',
        hint: 'Restore for="..." on <label> tags.',
        pattern: '<label\\b[^>]*\\bfor=["\'][^"\']+["\']'
      },
      {
        id: 'rule-img-alt',
        description: 'Provide descriptive alt attribute on <img>',
        hint: 'Include alt="..." on every <img> element.',
        pattern: '<img\\b[^>]*\\balt=["\'][^"\']+["\']'
      },
      {
        id: 'rule-bs-row',
        description: 'Include Bootstrap .row grid wrapper',
        hint: 'Use class="row" on the Bootstrap grid row.',
        pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*["\']'
      },
      {
        id: 'rule-bs-btn',
        description: 'Apply Bootstrap button variant classes (btn btn-*)',
        hint: 'Use btn and btn-primary/btn-* styling classes.',
        pattern: 'class=["\'][^"\']*\\bbtn\\b[^"\']*\\bbtn-(?:primary|secondary|success|dark|outline-)[^"\']*["\']'
      }
    ];

    for (const p of probes) {
      tryAcceptRule(p);
      if (unfulfilled.length >= 4) break;
    }
  }

  if (unfulfilled.length > 0) {
    return unfulfilled.slice(0, 4);
  }
  return satisfied.length > 0 ? satisfied.slice(0, 4) : buildFallbackRules(errorlessHtml);
}

export async function analyzeTemplateWithGemini({
  title = '',
  notes = '',
  rawCode = '',
  imageBase64 = '',
  mimeType = 'image/png'
}) {
  const hasImage = Boolean(imageBase64);
  const prompt = hasImage
    ? `You are a Principal Frontend UI Engineer. Reconstruct the uploaded UI screenshot faithfully in clean, self-contained HTML + CSS and design a matching CodeSpot practice exercise.

User title hint: "${title || 'Auto-detect from design'}"
User notes: "${notes || 'None'}"
Additional pasted markup (if any):
${rawCode || 'None'}

CRITICAL REQUIREMENTS:
1. "errorlessHtml" (TOP Reference — MUST BE 100% EXACT & COMPLETE):
   - Reconstruct every visible section, card, navbar, badge, table, form, metric, button, and color palette faithfully.
   - Put all CSS inside a single clean <style>...</style> block at the top with clean class selectors (NEVER cram long inline style attributes onto tags).
   - Format HTML and CSS cleanly with 2-space indentation across multiple lines.
   - Make layout responsive inside preview panes (use max-width: 100%; box-sizing: border-box; never fixed wide widths like 1200px or height: 100vh that clips).
   - Never reference external image URLs that can 404; use clean inline <svg> illustrations/icons or CSS gradients.
2. "mistakes" (3 to 4 SURGICAL edits applied to "errorlessHtml" to build the BOTTOM starter code):
   - Instead of regenerating/truncating the entire HTML, provide 3 to 4 EXACT find-and-replace mutations that break the visual layout or HTML semantics cleanly so the bottom starter has ALL the exact same cards/sections/text but looks visibly broken/misaligned/unstyled until repaired!
   - IMPORTANT: NEVER create mistakes related to background-color, background, or text color (keep all colors and backgrounds in starter identical to errorlessHtml). Only break HTML tag names, attributes, semantic elements, CSS layout/flex/grid/spacing/border-radius/transforms, or Bootstrap grid/layout classes.
   - Each item MUST have:
     * "id": short slug (e.g. "fix-grid-cols")
     * "find": EXACT verbatim substring copied character-for-character from "errorlessHtml" (for example: "display: grid; grid-template-columns: repeat(3, 1fr);" or a semantic tag "<header class=\\"topbar\\">" or CSS declaration "border-radius: 14px;" or "padding: 12px 20px;")
     * "replace": broken design equivalent + brief comment WITHOUT leaking the CSS/tag keyword solution (for example: "/* FIX 1: apply multi-column grid layout */\\n  display: block;" or "<!-- FIX 2: use semantic topbar tag -->\\n<div class=\\"topbar\\">")
     * "description": clear task description for the checklist
     * "hint": actionable debugging hint
     * "verifyPattern": single-concern case-insensitive JS RegExp that PASSES on "errorlessHtml" and FAILS on the mutated starter (NEVER chain multiple CSS properties in one regex unless separated by [\\s\\S]* or using allPatterns!)
     * "allPatterns": optional array of 1-3 independent regex strings if more than one property/attribute must be checked regardless of property order
     * "forbidPattern": optional regex that must NOT exist outside comments once repaired (e.g. "border-radius:\\s*0px")
3. "hints", "summary", "objective", "detectedSections", "detectedColors".`
    : `You are a Principal Frontend UI Engineer. Convert the uploaded HTML/CSS snippet into a clean interactive CodeSpot practice exercise.

User title: "${title || 'Custom Template'}"
User notes: "${notes || 'None'}"
Uploaded HTML/CSS:
${rawCode}

CRITICAL REQUIREMENTS:
1. "errorlessHtml" (TOP Reference — COMPLETE & CLEANLY FORMATTED):
   - Keep the exact complete uploaded design without dropping any element or style rule (if only pure CSS was given, wrap it in <style>...</style> with realistic preview markup).
   - Cleanly format all CSS and HTML across multiple lines with 2-space indentation and box-sizing: border-box / max-width: 100% responsiveness.
2. "mistakes" (3 to 4 SURGICAL find/replace edits applied onto "errorlessHtml" to produce the broken BOTTOM starter):
   - Every card, section, heading, and label stays intact, while 3 to 4 CSS layout/visual properties or semantic HTML tags are broken so the bottom UI looks unstyled/misaligned until repaired.
   - IMPORTANT: NEVER introduce background-color, background, or text color mistakes (keep all colors and backgrounds identical to errorlessHtml).
   - Each mistake object needs verbatim "find" from "errorlessHtml", broken "replace" (with brief /* FIX N: ... */ or <!-- FIX N: ... --> comment NOT containing the exact solution property name), "description", "hint", "verifyPattern" (and optional "allPatterns" / "forbidPattern") that passes on "errorlessHtml" and fails after "replace".
3. "hints", "summary", "objective", "detectedSections", "detectedColors".`;

  const parts = [{ text: prompt }];
  if (hasImage) {
    const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '');
    parts.push({
      inline_data: {
        mime_type: mimeType || 'image/png',
        data: cleanBase64
      }
    });
  }

  const responseSchema = {
    type: 'OBJECT',
    properties: {
      title: { type: 'STRING' },
      summary: { type: 'STRING' },
      objective: { type: 'STRING' },
      layoutType: { type: 'STRING' },
      detectedColors: { type: 'ARRAY', items: { type: 'STRING' } },
      detectedSections: { type: 'ARRAY', items: { type: 'STRING' } },
      errorlessHtml: { type: 'STRING' },
      starterCode: { type: 'STRING' },
      mistakes: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            id: { type: 'STRING' },
            description: { type: 'STRING' },
            hint: { type: 'STRING' },
            find: { type: 'STRING' },
            replace: { type: 'STRING' },
            verifyPattern: { type: 'STRING' },
            allPatterns: { type: 'ARRAY', items: { type: 'STRING' } },
            forbidPattern: { type: 'STRING' }
          },
          required: ['id', 'description', 'hint', 'find', 'replace', 'verifyPattern']
        }
      },
      expectedRules: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            id: { type: 'STRING' },
            description: { type: 'STRING' },
            hint: { type: 'STRING' },
            pattern: { type: 'STRING' },
            allPatterns: { type: 'ARRAY', items: { type: 'STRING' } },
            forbidPattern: { type: 'STRING' }
          },
          required: ['id', 'description', 'hint', 'pattern']
        }
      },
      hints: { type: 'ARRAY', items: { type: 'STRING' } }
    },
    required: ['title', 'summary', 'objective', 'errorlessHtml', 'mistakes', 'hints']
  };

  const parsed = await callGeminiStructuredJson({
    parts,
    responseSchema,
    timeoutMs: 60000,
    maxOutputTokens: 16384
  });

  const prepared = ensureStarterHasMistakes(
    String(parsed.errorlessHtml || rawCode || '').trim(),
    String(parsed.starterCode || '').trim(),
    Array.isArray(parsed.mistakes) ? parsed.mistakes : []
  );

  const expectedRules = sanitizeGeneratedRules(
    parsed.expectedRules,
    prepared.errorlessHtml,
    prepared.starterCode,
    prepared.mistakeRules
  );

  const hints = Array.isArray(parsed.hints) && parsed.hints.length > 0
    ? parsed.hints.map(String)
    : expectedRules.map(r => r.hint);

  return {
    title: String(title || parsed.title || 'Custom Template').trim(),
    summary: String(parsed.summary || notes || 'Detected layout template'),
    objective: String(parsed.objective || 'Fix the layout and styling issues in starter code to match the Target Reference.'),
    layoutType: String(parsed.layoutType || 'Custom Layout'),
    detectedColors: Array.isArray(parsed.detectedColors) ? parsed.detectedColors.map(String) : [],
    detectedSections: Array.isArray(parsed.detectedSections) ? parsed.detectedSections.map(String) : [],
    errorlessHtml: prepared.errorlessHtml,
    starterCode: prepared.starterCode,
    expectedRules,
    hints
  };
}

function normalizeSchemaDifficulty(val) {
  const lower = String(val || '').toLowerCase();
  if (lower.includes('easy') || lower.includes('begin')) return 'Easy';
  if (lower.includes('hard') || lower.includes('adv') || lower.includes('pro')) return 'Hard';
  return 'Medium';
}

function parseCurriculumTopics(curriculumText, requestedDays = 0) {
  const raw = String(curriculumText || '').trim();
  const stripWrappingQuotes = (s) => s.replace(/^["'\u201C\u201D]+|["'\u201C\u201D]+$/g, '').trim();

  // Detect multi-line quoted modules (e.g. 10 syllabus groups enclosed in "..." across lines)
  const quotedBlocks = [];
  const quoteRx = /["\u201C]([\s\S]*?)["\u201D]/g;
  let m;
  while ((m = quoteRx.exec(raw)) !== null) {
    const collapsed = m[1].replace(/\s*\r?\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
    if (collapsed) quotedBlocks.push(collapsed);
  }

  let chunks;
  if (quotedBlocks.length >= 2) {
    chunks = quotedBlocks;
  } else {
    const rawLines = raw
      .split(/\r?\n/g)
      .map(stripWrappingQuotes)
      .filter(Boolean);

    if (rawLines.length >= 2) {
      chunks = rawLines;
    } else {
      const bulletLines = raw
        .split(/•|\n/g)
        .map(stripWrappingQuotes)
        .filter(Boolean);
      chunks =
        bulletLines.length >= 2
          ? bulletLines
          : raw
              .split(/,|->|\band\b/gi)
              .map(stripWrappingQuotes)
              .filter(Boolean);
    }
  }

  chunks = chunks
    .map(c => c.replace(/^day\s*\d+\s*[:.-]\s*/i, '').trim())
    .filter(Boolean);

  if (chunks.length === 0) {
    chunks = [
      'HTML Basic Structure, Headings, Links & Images',
      'Section Linking using ID & HTML Tables',
      'Forms, Controls & Semantic Page Layout',
      'CSS Selectors, Colors, Navbar & Hero Styling',
      'Box Model, Borders, Google Fonts & Form Styling',
      'Flexbox Layout, Display Modes & Projects Cards',
      'Responsive Media Queries, Contact Form & Footer',
      'Bootstrap CDN, Containers & 12-Column Grid',
      'Bootstrap Navbar, Buttons, Cards & Spacing Utilities',
      'Bootstrap Carousel, Forms & Position/Overflow Utilities'
    ];
  }

  const targetCount =
    requestedDays > 0
      ? Math.max(1, Math.min(14, Number(requestedDays)))
      : Math.max(3, Math.min(12, chunks.length));

  const topics = [];
  for (let i = 0; i < targetCount; i += 1) {
    const base = chunks[i % chunks.length];
    const pass = Math.floor(i / chunks.length);
    topics.push(pass === 0 ? base : `${base} — Applied UI Lab`);
  }
  return topics;
}

function buildTemplateArchetypeForTopic(topic, dayNumber, difficultyLabel) {
  const cleanTopic = String(topic || `Day ${dayNumber} Practice`).trim();
  const safeTopic = escapeHtmlText(cleanTopic);
  const lower = cleanTopic.toLowerCase();
  const shortTitle = safeTopic.length > 52 ? `${safeTopic.slice(0, 49).trim()}...` : safeTopic;

  // Bootstrap 3: Carousel, Forms, Position, Overflow, Alignment
  if (lower.includes('carousel') || lower.includes('overflow') || lower.includes('position util')) {
    const errorlessHtml = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<div class="container py-4">
  <div class="row g-4 align-items-center">
    <div class="col-lg-6">
      <div id="dayShowcaseCarousel" class="carousel slide position-relative overflow-hidden rounded-4 shadow-sm" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active bg-dark text-white p-5">
            <span class="position-absolute top-0 end-0 m-3 badge bg-primary">Slide 1</span>
            <h4>Day ${dayNumber} Showcase</h4>
            <p class="text-white-50 mb-0">Bootstrap Carousel with position &amp; overflow-hidden utilities.</p>
          </div>
          <div class="carousel-item bg-primary text-white p-5">
            <span class="position-absolute top-0 end-0 m-3 badge bg-dark">Slide 2</span>
            <h4>Responsive Controls</h4>
            <p class="mb-0">Aligned badges and clipped rounded slides.</p>
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#dayShowcaseCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#dayShowcaseCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
    <div class="col-lg-6">
      <form class="p-4 border rounded-4 bg-light">
        <h5 class="mb-3 text-center">Quick Enrollment</h5>
        <div class="mb-3">
          <label for="bsName" class="form-label">Full Name</label>
          <input id="bsName" type="text" class="form-control" placeholder="Aarav Nair">
        </div>
        <div class="mb-3">
          <label for="bsTrack" class="form-label">Track</label>
          <select id="bsTrack" class="form-select"><option>Frontend</option><option>Bootstrap</option></select>
        </div>
        <div class="d-flex justify-content-between align-items-center">
          <span class="text-muted small">Ready to submit</span>
          <button type="submit" class="btn btn-primary">Submit</button>
        </div>
      </form>
    </div>
  </div>
</div>`;

    const starterCode = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<div class="container py-4">
  <div class="row g-4 align-items-start">
    <div class="col-lg-6">
      <!-- FIX 1: Restore carousel slide, position-relative, and overflow-hidden classes -->
      <div id="dayShowcaseCarousel" class="rounded-4 border p-2">
        <div>
          <div class="bg-dark text-white p-4">
            <span class="badge bg-primary">Slide 1</span>
            <h4>Day ${dayNumber} Showcase</h4>
            <p class="text-white-50 mb-0">Bootstrap Carousel with position &amp; overflow utilities.</p>
          </div>
          <div class="bg-primary text-white p-4">
            <span class="badge bg-dark">Slide 2</span>
            <h4>Responsive Controls</h4>
            <p class="mb-0">Aligned badges and clipped rounded slides.</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col-lg-6">
      <form class="p-4 border rounded-4 bg-light">
        <h5 class="mb-3">Quick Enrollment</h5>
        <div class="mb-3">
          <label for="bsName" class="form-label">Full Name</label>
          <!-- FIX 2: Add Bootstrap form-control class -->
          <input id="bsName" type="text" placeholder="Aarav Nair">
        </div>
        <div class="mb-3">
          <label for="bsTrack" class="form-label">Track</label>
          <!-- FIX 3: Add Bootstrap form-select class -->
          <select id="bsTrack"><option>Frontend</option><option>Bootstrap</option></select>
        </div>
        <!-- FIX 4: Align footer bar horizontally with Bootstrap flex utilities -->
        <div>
          <span class="text-muted small">Ready to submit</span>
          <button type="submit" class="btn btn-primary">Submit</button>
        </div>
      </form>
    </div>
  </div>
</div>`;

    const rules = [
      { id: `d${dayNumber}-carousel`, description: 'Configure Bootstrap carousel with position-relative & overflow-hidden', hint: 'Add class="carousel slide position-relative overflow-hidden ..." on #dayShowcaseCarousel.', allPatterns: ['\\bcarousel\\b', '\\bslide\\b', '\\bposition-relative\\b', '\\boverflow-hidden\\b'] },
      { id: `d${dayNumber}-formctrl`, description: 'Style Bootstrap inputs using form-control and form-select', hint: 'Add class="form-control" to input and class="form-select" to select.', allPatterns: ['\\bform-control\\b', '\\bform-select\\b'] },
      { id: `d${dayNumber}-flex`, description: 'Align bottom action bar using Bootstrap d-flex & justify-content-between', hint: 'Add d-flex justify-content-between align-items-center to the form footer wrapper.', allPatterns: ['\\bd-flex\\b', '\\bjustify-content-between\\b'] }
    ];
    return {
      track: 'Bootstrap 5',
      title: shortTitle,
      summary: `Bootstrap Carousel, Form Controls, Position & Overflow utilities (${cleanTopic}).`,
      objective: `Repair carousel wrapper utilities, Bootstrap form classes, and flex alignment utilities.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Enable Bootstrap carousel & overflow-hidden clipping', 'Apply form-control and form-select to inputs', 'Align action bar with d-flex & justify-content-between'],
      difficulty: difficultyLabel
    };
  }

  // Bootstrap 2: Navbar, Buttons, Colors, Cards, Spacing
  if ((lower.includes('bootstrap') && (lower.includes('card') || lower.includes('button') || lower.includes('navbar'))) || (lower.includes('cards') && lower.includes('spacing'))) {
    const errorlessHtml = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<nav class="navbar navbar-dark bg-dark px-4 py-3 mb-4">
  <span class="navbar-brand fw-bold">Day ${dayNumber} Studio</span>
  <div class="d-flex gap-2">
    <a href="#cards" class="btn btn-outline-light btn-sm">Explore</a>
    <button type="button" class="btn btn-primary btn-sm">Join</button>
  </div>
</nav>
<section id="cards" class="container pb-4">
  <div class="row g-3">
    <div class="col-md-6">
      <div class="card h-100 shadow-sm p-3">
        <div class="card-body">
          <span class="badge bg-primary mb-2">UI Track</span>
          <h5 class="card-title">Bootstrap Cards</h5>
          <p class="card-text text-secondary">Structured card-body spacing utilities (p-3, mb-4).</p>
          <button type="button" class="btn btn-dark btn-sm">Launch</button>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="card h-100 shadow-sm p-3">
        <div class="card-body">
          <span class="badge bg-success mb-2">Utilities</span>
          <h5 class="card-title">Color &amp; Spacing</h5>
          <p class="card-text text-secondary">Contextual backgrounds and consistent button variants.</p>
          <button type="button" class="btn btn-outline-primary btn-sm">Details</button>
        </div>
      </div>
    </div>
  </div>
</section>`;

    const starterCode = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<!-- FIX 1: Restore Bootstrap navbar, bg-dark, and px-4 py-3 classes -->
<nav>
  <span class="fw-bold">Day ${dayNumber} Studio</span>
  <div>
    <a href="#cards">Explore</a>
    <button type="button">Join</button>
  </div>
</nav>
<section id="cards" class="container">
  <div class="row g-3">
    <div class="col-md-6">
      <!-- FIX 2: Restore Bootstrap card, p-3, and card-body classes -->
      <div>
        <div>
          <span class="badge bg-primary">UI Track</span>
          <h5>Bootstrap Cards</h5>
          <p class="text-secondary">Structured card-body spacing utilities (p-3, mb-4).</p>
          <!-- FIX 3: Apply Bootstrap btn & variant classes -->
          <button type="button">Launch</button>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div>
        <div>
          <span class="badge bg-success">Utilities</span>
          <h5>Color &amp; Spacing</h5>
          <p class="text-secondary">Contextual backgrounds and consistent button variants.</p>
          <button type="button">Details</button>
        </div>
      </div>
    </div>
  </div>
</section>`;

    const rules = [
      { id: `d${dayNumber}-bs-nav`, description: 'Apply Bootstrap navbar, navbar-dark, and bg-dark', hint: 'Add class="navbar navbar-dark bg-dark px-4 py-3 mb-4" on <nav>.', allPatterns: ['\\bnavbar\\b', '\\bnavbar-dark\\b', '\\bbg-dark\\b'] },
      { id: `d${dayNumber}-bs-card`, description: 'Structure panels using Bootstrap card and card-body', hint: 'Add class="card h-100 shadow-sm p-3" and inner class="card-body".', allPatterns: ['\\bcard\\b', '\\bcard-body\\b', '\\bp-3\\b'] },
      { id: `d${dayNumber}-bs-btn`, description: 'Style action controls with btn and btn-primary / btn-dark', hint: 'Add btn btn-primary / btn-dark / btn-outline-primary to buttons.', allPatterns: ['\\bbtn\\b', '\\bbtn-primary\\b', '\\bbtn-dark\\b'] }
    ];
    return {
      track: 'Bootstrap 5',
      title: shortTitle,
      summary: `Bootstrap Navbar, Button Variants, Colors, Cards & Spacing (${cleanTopic}).`,
      objective: `Restore Bootstrap navbar, card component structure, button variants, and spacing classes.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Style top bar with navbar & bg-dark utilities', 'Wrap panels in Bootstrap card & card-body', 'Apply btn variants and p-/m- spacing'],
      difficulty: difficultyLabel
    };
  }

  // Bootstrap 1: CDN, Containers, Grid (row, col, 12-col breakpoints)
  if (lower.includes('bootstrap') || lower.includes('12 column') || lower.includes('container-fluid')) {
    const errorlessHtml = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<div class="container-fluid bg-dark text-white py-3 mb-3">
  <div class="container d-flex justify-content-between align-items-center">
    <strong>Day ${dayNumber} // 12-Column Grid</strong>
    <span class="badge bg-info text-dark">Bootstrap 5 CDN</span>
  </div>
</div>
<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-4 col-lg-3">
      <div class="p-3 bg-primary text-white rounded">Sidebar (col-md-4 col-lg-3)</div>
    </div>
    <div class="col-12 col-md-8 col-lg-6">
      <div class="p-3 bg-light border rounded">Main Workspace (col-md-8 col-lg-6)</div>
    </div>
    <div class="col-12 col-lg-3">
      <div class="p-3 bg-secondary text-white rounded">Summary (col-lg-3)</div>
    </div>
  </div>
</div>`;

    const starterCode = `<!-- FIX 1: Include the Bootstrap 5 CSS CDN link -->
<div class="bg-dark text-white py-3 mb-3">
  <div class="container d-flex justify-content-between align-items-center">
    <strong>Day ${dayNumber} // 12-Column Grid</strong>
    <span class="badge bg-info text-dark">Bootstrap 5 CDN</span>
  </div>
</div>
<div class="container">
  <!-- FIX 2: Add Bootstrap .row and responsive .col-md-* / .col-lg-* classes -->
  <div class="broken-grid">
    <div><div class="p-3 bg-primary text-white rounded">Sidebar</div></div>
    <div><div class="p-3 bg-light border rounded">Main Workspace</div></div>
    <div><div class="p-3 bg-secondary text-white rounded">Summary</div></div>
  </div>
</div>`;

    const rules = [
      { id: `d${dayNumber}-cdn`, description: 'Link Bootstrap 5 CSS via CDN <link>', hint: 'Include <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">.', pattern: '<link[^>]*cdn\\.jsdelivr\\.net/npm/bootstrap[^>]*>' },
      { id: `d${dayNumber}-fluid`, description: 'Use container-fluid and container wrappers', hint: 'Restore container-fluid on the top dark banner.', pattern: 'class=["\'][^"\']*\\bcontainer-fluid\\b[^"\']*["\']' },
      { id: `d${dayNumber}-grid`, description: 'Arrange 12-column responsive layout with row & col-md-/col-lg-', hint: 'Add class="row g-3" and responsive col-md-4 / col-md-8 / col-lg-3 classes.', allPatterns: ['\\brow\\b', '\\bcol-md-\\d+\\b', '\\bcol-lg-\\d+\\b'] }
    ];
    return {
      track: 'Bootstrap 5',
      title: shortTitle,
      summary: `Bootstrap CDN Setup, Containers & Responsive 12-Column Grid (${cleanTopic}).`,
      objective: `Link Bootstrap CDN, wrap full-bleed sections in container-fluid, and restore 12-column row/col classes.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Load Bootstrap 5 stylesheet from CDN', 'Use container-fluid for full-width header', 'Build responsive row with col-md-* and col-lg-* tracks'],
      difficulty: difficultyLabel
    };
  }

  // Responsive Media Queries / Breakpoints / Achievements / Contact / Declaration Footer
  if (lower.includes('media quer') || lower.includes('breakpoint') || lower.includes('achievement') || lower.includes('declaration')) {
    const errorlessHtml = `<style>
  .resp-page { max-width: 100%; margin: 0 auto; font-family: 'Plus Jakarta Sans', sans-serif; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; }
  .resp-nav { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; background: #0f172a; color: #ffffff; }
  .resp-cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 16px; background: #f8fafc; }
  .ach-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
  .contact-box { padding: 16px; display: flex; flex-direction: column; gap: 8px; }
  .resp-footer { text-align: center; padding: 12px; background: #e2e8f0; font-size: 12px; color: #334155; }
  @media (max-width: 640px) {
    .resp-nav { flex-direction: column; gap: 8px; }
    .resp-cards { grid-template-columns: 1fr; }
  }
</style>
<div class="resp-page">
  <header class="resp-nav">
    <strong>Portfolio // Day ${dayNumber}</strong>
    <span>Achievements &middot; Contact</span>
  </header>
  <section class="resp-cards">
    <article class="ach-card"><h4>Hackathon Winner</h4><p>Built accessible UI in 24h.</p></article>
    <article class="ach-card"><h4>Certified Developer</h4><p>Mastered responsive CSS grids.</p></article>
  </section>
  <form class="contact-box">
    <input type="email" placeholder="Contact email" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;">
    <button type="submit" style="padding:8px 14px;border:none;border-radius:8px;background:#2563eb;color:#fff;font-weight:700;">Send Message</button>
  </form>
  <footer class="resp-footer">Declaration: I certify the above portfolio work is authentic.</footer>
</div>`;

    const starterCode = `<style>
  .resp-page { max-width: 100%; margin: 0 auto; font-family: 'Plus Jakarta Sans', sans-serif; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; }
  .resp-nav {
    /* FIX 1: Make navigation flex with space-between alignment */
    display: block;
    padding: 14px 18px;
    background: #0f172a;
    color: #ffffff;
  }
  .resp-cards {
    /* FIX 2: Configure 2-column grid with gap */
    display: block;
    padding: 16px;
    background: #f8fafc;
  }
  .ach-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
  .contact-box { padding: 16px; display: flex; flex-direction: column; gap: 8px; }
  .resp-footer { padding: 12px; background: #e2e8f0; font-size: 12px; color: #334155; }
  /* FIX 3: Add @media (max-width: 640px) breakpoint stacking navbar and cards */
</style>
<div class="resp-page">
  <header class="resp-nav">
    <strong>Portfolio // Day ${dayNumber}</strong>
    <span>Achievements &middot; Contact</span>
  </header>
  <section class="resp-cards">
    <article class="ach-card"><h4>Hackathon Winner</h4><p>Built accessible UI in 24h.</p></article>
    <article class="ach-card"><h4>Certified Developer</h4><p>Mastered responsive CSS grids.</p></article>
  </section>
  <form class="contact-box">
    <input type="email" placeholder="Contact email" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;">
    <button type="submit" style="padding:8px 14px;border:none;border-radius:8px;background:#2563eb;color:#fff;font-weight:700;">Send Message</button>
  </form>
  <!-- FIX 4: Use semantic <footer> with centered text-align -->
  <div class="resp-footer">Declaration: I certify the above portfolio work is authentic.</div>
</div>`;

    const rules = [
      { id: `d${dayNumber}-media`, description: 'Add mobile @media (max-width: 640px) responsive rules', hint: 'Write @media (max-width: 640px) { .resp-nav { flex-direction: column; } .resp-cards { grid-template-columns: 1fr; } }.', pattern: '@media\\s*\\([^)]*640px[^)]*\\)\\s*\\{[\\s\\S]*?(?:flex-direction|grid-template-columns)' },
      { id: `d${dayNumber}-cards-grid`, description: 'Arrange Achievements cards in a 2-column CSS grid', hint: 'Add display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; on .resp-cards.', allPatterns: ['display\\s*:\\s*grid', 'grid-template-columns\\s*:'] },
      { id: `d${dayNumber}-footer`, description: 'Center declaration text inside semantic <footer>', hint: 'Set text-align: center on .resp-footer and use semantic <footer> tag.', allPatterns: ['text-align\\s*:\\s*center', '<footer\\b[\\s\\S]*?<\\/footer>'] }
    ];
    return {
      track: 'Responsive CSS',
      title: shortTitle,
      summary: `Media Queries, Breakpoints, Achievements, Contact & Footer (${cleanTopic}).`,
      objective: `Configure desktop grid/flex layout, mobile @media breakpoints, and semantic centered declaration footer.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Style responsive navbar and 2-column Achievements grid', 'Implement @media (max-width: 640px) stacking breakpoint', 'Use centered semantic <footer> for declaration'],
      difficulty: difficultyLabel
    };
  }

  // Tables & Section ID Linking (Pure HTML — zero CSS)
  if (lower.includes('table') || lower.includes('section linking') || lower.includes('<td')) {
    const errorlessHtml = `<nav>
  <a href="#schedule">Jump to Schedule</a> &nbsp;|&nbsp;
  <a href="#summary">Jump to Summary</a>
</nav>
<hr>
<section id="schedule">
  <h3>Day ${dayNumber} Schedule Table</h3>
  <table border="1" cellpadding="8" cellspacing="0">
    <thead>
      <tr><th>Module</th><th>Tag Focus</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><td>01</td><td>table / tr / th</td><td>Active</td></tr>
      <tr><td>02</td><td>td &amp; #section id</td><td>Pending</td></tr>
    </tbody>
  </table>
</section>
<section id="summary">
  <p>Section linked via #summary id.</p>
</section>`;

    const starterCode = `<nav>
  <!-- FIX 1: Link anchor href="#schedule" to the #schedule section below -->
  <a>Jump to Schedule</a> &nbsp;|&nbsp;
  <a href="#summary">Jump to Summary</a>
</nav>
<hr>
<section>
  <h3>Day ${dayNumber} Schedule Table</h3>
  <!-- FIX 2: Add border="1" cellpadding="8" cellspacing="0" on <table> -->
  <table>
    <tbody>
      <!-- FIX 3: Wrap column headers in <thead> using <th> cells -->
      <tr><td>Module</td><td>Tag Focus</td><td>Status</td></tr>
      <tr><td>01</td><td>table / tr / th</td><td>Active</td></tr>
      <tr><td>02</td><td>td &amp; #section id</td><td>Pending</td></tr>
    </tbody>
  </table>
</section>
<section id="summary">
  <p>Section linked via #summary id.</p>
</section>`;

    const rules = [
      { id: `d${dayNumber}-idlink`, description: 'Link #schedule id between anchor and section', hint: 'Add href="#schedule" on the link and id="schedule" on the <section>.', allPatterns: ['href=["\']#schedule["\']', 'id=["\']schedule["\']'] },
      { id: `d${dayNumber}-th`, description: 'Use semantic <thead> and <th> header cells inside the table', hint: 'Wrap headers in <thead> and replace the first row <td> cells with <th>.', allPatterns: ['<thead[\\s\\S]*?<\\/thead>', '<th\\b[\\s\\S]*?<\\/th>'] },
      { id: `d${dayNumber}-border`, description: 'Add border="1" attribute on <table> for grid borders', hint: 'Add border="1" directly on the <table> tag.', pattern: '<table[^>]*\\bborder=["\']1["\']' }
    ];
    return {
      track: 'HTML Tables',
      title: shortTitle,
      summary: `Internal Section Linking (#id) and Multi-Row/Column HTML Tables (${cleanTopic}).`,
      objective: `Repair section id anchor linking, semantic <th> table headers, and pure HTML table attributes.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Link <a href="#schedule"> to <section id="schedule">', 'Upgrade table header row to <thead> with <th> elements', 'Add border="1" attribute on <table>'],
      difficulty: difficultyLabel
    };
  }

  // Pure HTML Forms & Semantic Elements (zero CSS)
  if ((lower.includes('form') || lower.includes('textarea') || lower.includes('checkbox') || lower.includes('semantic')) && !lower.includes('google fonts') && !lower.includes('box model') && !lower.includes('form container') && !lower.includes('input field styling') && !lower.includes('button styling')) {
    const errorlessHtml = `<header>
  <h2>Day ${dayNumber} Registration</h2>
</header>
<hr>
<main>
  <form>
    <p>
      <label for="userEmail">Email Address:</label><br>
      <input id="userEmail" type="email" name="email" placeholder="student@example.com">
    </p>
    <p>
      <label for="userTrack">Track:</label><br>
      <select id="userTrack" name="track"><option>HTML Core</option><option>Bootstrap</option></select>
    </p>
    <p>
      <label><input type="radio" name="mode" value="self" checked> Self Paced</label>
      <label><input type="radio" name="mode" value="live"> Guided Lab</label>
    </p>
    <p>
      <label for="userNotes">Notes:</label><br>
      <textarea id="userNotes" name="notes" rows="2" cols="32" placeholder="Goals..."></textarea>
    </p>
    <button type="submit">Submit Form</button>
  </form>
</main>
<hr>
<footer>Accessible semantic HTML layout</footer>`;

    const starterCode = `<!-- FIX 1: Restore semantic <header>, <main>, and <footer> tags -->
<div><h2>Day ${dayNumber} Registration</h2></div>
<hr>
<div>
  <form>
    <p>
      <!-- FIX 2: Bind <label for="userEmail"> and use type="email" -->
      <label>Email Address:</label><br>
      <input id="userEmail" type="text" name="email" placeholder="student@example.com">
    </p>
    <p>
      <label for="userTrack">Track:</label><br>
      <select id="userTrack" name="track"><option>HTML Core</option><option>Bootstrap</option></select>
    </p>
    <p>
      <label><input type="radio" name="mode" value="self" checked> Self Paced</label>
      <label><input type="radio" name="mode" value="live"> Guided Lab</label>
    </p>
    <p>
      <!-- FIX 3: Convert <input> below to <textarea> and use <button type="submit"> -->
      <label for="userNotes">Notes:</label><br>
      <input id="userNotes" type="text" name="notes" placeholder="Goals...">
    </p>
    <div>Submit Form</div>
  </form>
</div>
<hr>
<div>Accessible semantic HTML layout</div>`;

    const rules = [
      { id: `d${dayNumber}-semantic`, description: 'Use semantic <header>, <main>, and <footer> landmarks', hint: 'Restore <header>, <main>, and <footer> elements.', allPatterns: ['<header\\b[\\s\\S]*?<\\/header>', '<main\\b[\\s\\S]*?<\\/main>', '<footer\\b[\\s\\S]*?<\\/footer>'] },
      { id: `d${dayNumber}-label`, description: 'Connect <label for="userEmail"> and set type="email"', hint: 'Add for="userEmail" on the label and type="email" on the input.', allPatterns: ['<label\\b[^>]*\\bfor=["\']userEmail["\']', 'type=["\']email["\']'] },
      { id: `d${dayNumber}-controls`, description: 'Use <textarea id="userNotes"> and <button type="submit">', hint: 'Replace the notes input with <textarea id="userNotes"> and use <button type="submit">.', allPatterns: ['<textarea[^>]*id=["\']userNotes["\']', '<button[^>]*type=["\']submit["\']'] }
    ];
    return {
      track: 'HTML5 Forms & Semantics',
      title: shortTitle,
      summary: `Pure HTML Form Controls, Accessible Labels & Semantic Landmarks (${cleanTopic}).`,
      objective: `Repair semantic landmarks, accessible label pairing, email input type, textarea, and submit button using pure HTML.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Use <header>, <main>, and <footer> elements', 'Bind <label for="..."> and set type="email"', 'Restore <textarea> and <button type="submit">'],
      difficulty: difficultyLabel
    };
  }

  // Forms + Semantics / Box Model Form
  if (lower.includes('form') || lower.includes('textarea') || lower.includes('checkbox') || lower.includes('google fonts')) {
    const errorlessHtml = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  .form-card { max-width: 100%; margin: 0 auto; padding: 20px; border: 1px solid #cbd5e1; border-radius: 14px; font-family: 'Plus Jakarta Sans', sans-serif; background: #ffffff; }
  .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
  .field input, .field select, .field textarea { padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 8px; }
  .btn-submit { padding: 10px 18px; border: none; border-radius: 8px; background: #2563eb; color: #ffffff; font-weight: 700; cursor: pointer; }
</style>
<header style="margin-bottom:12px;">
  <h2 style="margin:0;">Day ${dayNumber} Registration</h2>
</header>
<main>
  <form class="form-card">
    <div class="field">
      <label for="userEmail">Email Address</label>
      <input id="userEmail" type="email" placeholder="student@example.com">
    </div>
    <div class="field">
      <label for="userTrack">Track</label>
      <select id="userTrack"><option>HTML &amp; CSS</option><option>Bootstrap</option></select>
    </div>
    <div class="field">
      <label for="userNotes">Notes</label>
      <textarea id="userNotes" rows="2" placeholder="Goals..."></textarea>
    </div>
    <button type="submit" class="btn-submit">Submit Form</button>
  </form>
</main>
<footer style="margin-top:10px;font-size:12px;color:#64748b;">Accessible semantic layout</footer>`;

    const starterCode = `<style>
  /* FIX 1: Load Google Font 'Plus Jakarta Sans' via <link> and add padding + border-radius */
  .form-card { max-width: 100%; margin: 0 auto; border: 1px solid #cbd5e1; background: #ffffff; }
  .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
  .btn-submit { background: #2563eb; color: #ffffff; border: none; }
</style>
<!-- FIX 2: Restore semantic <header> and <main> tags -->
<div style="margin-bottom:12px;"><h2 style="margin:0;">Day ${dayNumber} Registration</h2></div>
<div>
  <form class="form-card">
    <div class="field">
      <!-- FIX 3: Bind <label for="userEmail"> to input -->
      <label>Email Address</label>
      <input id="userEmail" type="email" placeholder="student@example.com">
    </div>
    <div class="field">
      <label for="userTrack">Track</label>
      <select id="userTrack"><option>HTML &amp; CSS</option><option>Bootstrap</option></select>
    </div>
    <div class="field">
      <label for="userNotes">Notes</label>
      <textarea id="userNotes" rows="2" placeholder="Goals..."></textarea>
    </div>
    <button type="submit" class="btn-submit">Submit Form</button>
  </form>
</div>
<div style="margin-top:10px;font-size:12px;color:#64748b;">Accessible semantic layout</div>`;

    const rules = [
      { id: `d${dayNumber}-semantic`, description: 'Use semantic <header>, <main>, and <footer> landmarks', hint: 'Restore <header>, <main>, and <footer> elements.', allPatterns: ['<header\\b[\\s\\S]*?<\\/header>', '<main\\b[\\s\\S]*?<\\/main>', '<footer\\b[\\s\\S]*?<\\/footer>'] },
      { id: `d${dayNumber}-label`, description: 'Connect <label for="userEmail"> to the email input', hint: 'Add for="userEmail" on the Email Address label.', pattern: '<label\\b[^>]*\\bfor=["\']userEmail["\']' },
      { id: `d${dayNumber}-box`, description: 'Restore box-model padding and rounded border-radius on form card & inputs', hint: 'Add padding and border-radius to .form-card, inputs, and .btn-submit.', allPatterns: ['padding\\s*:', 'border-radius\\s*:\\s*[1-9]'] }
    ];
    return {
      track: 'HTML Forms & CSS',
      title: shortTitle,
      summary: `Form Controls, Accessible Labels, Box Model & Semantic Page Structure (${cleanTopic}).`,
      objective: `Repair semantic landmarks, accessible label pairing, and box-model form padding/borders.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Use <header>, <main>, and <footer> elements', 'Bind <label for="..."> to control id', 'Restore padding & border-radius on form card and buttons'],
      difficulty: difficultyLabel
    };
  }

  // HTML Basics (Pure HTML — Headings h1-h6, p, a external/internal, img src/alt/width/height)
  if (lower.includes('h1') || lower.includes('anchor tag') || lower.includes('image tag') || lower.includes('what is html')) {
    const svgThumb = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='100'%3E%3Crect width='180' height='100' rx='12' fill='%231e293b'/%3E%3Ctext x='90' y='56' fill='%2338bdf8' font-family='sans-serif' font-size='14' text-anchor='middle'%3EHTML5%3C/text%3E%3C/svg%3E";
    const errorlessHtml = `<h1>HTML Basics // Day ${dayNumber}</h1>
<h3>Core Structure &amp; Media</h3>
<p>HTML builds document hierarchy with headings, paragraphs, links, and accessible images.</p>
<nav>
  <a href="#details">Internal Section</a> &nbsp;|&nbsp;
  <a href="https://developer.mozilla.org" target="_blank" rel="noopener">External MDN Docs</a>
</nav>
<hr>
<img src="${svgThumb}" alt="HTML5 structure diagram" width="180" height="100">
<section id="details">
  <h6>Footnote Level (h6)</h6>
  <p>Hierarchy runs cleanly from h1 down to h6.</p>
</section>`;

    const starterCode = `<!-- FIX 1: Restore primary <h1> title and <h3> subtitle -->
<div>HTML Basics // Day ${dayNumber}</div>
<div>Core Structure &amp; Media</div>
<p>HTML builds document hierarchy with headings, paragraphs, links, and accessible images.</p>
<nav>
  <a href="#details">Internal Section</a> &nbsp;|&nbsp;
  <!-- FIX 2: Add external href and target="_blank" to MDN Docs link -->
  <a>External MDN Docs</a>
</nav>
<hr>
<!-- FIX 3: Add descriptive alt text plus explicit width and height on <img> -->
<img src="${svgThumb}">
<section id="details">
  <h6>Footnote Level (h6)</h6>
  <p>Hierarchy runs cleanly from h1 down to h6.</p>
</section>`;

    const rules = [
      { id: `d${dayNumber}-h1`, description: 'Use <h1> and <h3> heading hierarchy', hint: 'Restore <h1> and <h3> elements at the top.', allPatterns: ['<h1\\b[\\s\\S]*?<\\/h1>', '<h3\\b[\\s\\S]*?<\\/h3>'] },
      { id: `d${dayNumber}-ext-a`, description: 'Configure external link with href and target="_blank"', hint: 'Add href="https://developer.mozilla.org" and target="_blank" on the external <a> tag.', allPatterns: ['href=["\']https?://[^"\']+["\']', 'target=["\']_blank["\']'] },
      { id: `d${dayNumber}-img`, description: 'Include alt, width, and height attributes on <img>', hint: 'Add alt="...", width="180", and height="100" on <img>.', allPatterns: ['<img\\b[^>]*\\balt=["\'][^"\']+["\']', '<img\\b[^>]*\\bwidth=', '<img\\b[^>]*\\bheight='] }
    ];
    return {
      track: 'HTML5 Basics',
      title: shortTitle,
      summary: `HTML Structure, Headings (h1-h6), Paragraphs, Links & Image Attributes (${cleanTopic}).`,
      objective: `Restore semantic heading tags, internal/external anchor attributes, and accessible image sizing.`,
      errorlessHtml,
      starterCode,
      expectedRules: rules,
      hints: rules.map(r => r.hint),
      practiceTasks: ['Use <h1> and <h3> heading tags properly', 'Add href and target="_blank" to external link', 'Specify alt, width, and height attributes on <img>'],
      difficulty: difficultyLabel
    };
  }

  // Flexbox / Portfolio / Navbar / Projects / What I Do
  const errorlessHtml = `<style>
  .day-shell { max-width: 100%; margin: 0 auto; font-family: system-ui, sans-serif; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
  .day-header { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 18px; background: #0f172a; color: #f8fafc; }
  .day-links { display: flex; gap: 14px; font-size: 13px; }
  .day-links a { color: #cbd5e1; text-decoration: none; }
  .day-links a:hover { color: #ff6b4a; }
  .day-cards { display: flex; gap: 12px; padding: 18px; }
  .day-card { flex: 1; padding: 14px; border: 1px solid #e2e8f0; border-radius: 10px; background: #f8fafc; }
</style>
<div class="day-shell">
  <header class="day-header">
    <strong>Day ${dayNumber} Studio</strong>
    <nav class="day-links"><a href="#work">What I Do</a><a href="#projects">Projects</a><a href="#edu">Education</a></nav>
  </header>
  <section id="projects" class="day-cards">
    <article class="day-card"><h4>${shortTitle}</h4><p style="margin:6px 0 0;font-size:12px;color:#475569;">Structured flex card alignment and hover navigation.</p></article>
    <article class="day-card"><h4>Flex Alignment</h4><p style="margin:6px 0 0;font-size:12px;color:#475569;">Balanced equal columns with clean card gaps.</p></article>
  </section>
</div>`;

  const starterCode = `<style>
  .day-shell { max-width: 100%; margin: 0 auto; font-family: system-ui, sans-serif; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
  .day-header {
    /* FIX 1: Align brand and links horizontally with flex & space-between */
    display: block;
    padding: 14px 18px;
    background: #0f172a;
    color: #f8fafc;
  }
  .day-links { font-size: 13px; }
  .day-links a { color: #cbd5e1; }
  /* FIX 2: Restore flex layout and gap on .day-cards */
  .day-cards { display: block; padding: 18px; }
  .day-card { padding: 14px; border: 1px solid #e2e8f0; border-radius: 10px; background: #f8fafc; margin-bottom: 8px; }
</style>
<div class="day-shell">
  <!-- FIX 3: Use semantic <header class="day-header"> -->
  <div class="day-header">
    <strong>Day ${dayNumber} Studio</strong>
    <nav class="day-links"><a href="#work">What I Do</a><a href="#projects">Projects</a><a href="#edu">Education</a></nav>
  </div>
  <section id="projects" class="day-cards">
    <article class="day-card"><h4>${shortTitle}</h4><p style="margin:6px 0 0;font-size:12px;color:#475569;">Structured flex card alignment and hover navigation.</p></article>
    <article class="day-card"><h4>Flex Alignment</h4><p style="margin:6px 0 0;font-size:12px;color:#475569;">Balanced equal columns with clean card gaps.</p></article>
  </section>
</div>`;

  const rules = [
    { id: `d${dayNumber}-flex`, description: 'Enable display: flex with justify-content: space-between on header and cards', hint: 'Add display: flex; justify-content: space-between; align-items: center; to .day-header and display: flex; gap: 12px; to .day-cards.', allPatterns: ['display\\s*:\\s*flex', 'justify-content\\s*:\\s*space-between', '(?:^|[;\\s{])gap\\s*:'] },
    { id: `d${dayNumber}-hover`, description: 'Remove underline and add :hover state on nav links', hint: 'Add text-decoration: none; on .day-links a and style .day-links a:hover.', allPatterns: ['text-decoration\\s*:\\s*none', ':hover\\s*\\{'] },
    { id: `d${dayNumber}-header`, description: 'Use semantic <header class="day-header">', hint: 'Replace <div class="day-header"> with <header class="day-header">.', pattern: '<header\\s+class=["\'][^"\']*day-header' }
  ];

  return {
    track: lower.includes('grid') ? 'CSS Grid' : 'CSS Flexbox',
    title: shortTitle,
    summary: `CSS Styling, Navigation Layout & Flexbox Alignment (${cleanTopic}).`,
    objective: `Repair flexbox row alignment, card spacing, nav hover styling, and semantic landmarks.`,
    errorlessHtml,
    starterCode,
    expectedRules: rules,
    hints: rules.map(r => r.hint),
    practiceTasks: ['Enable flex alignment & spacing on navbar and cards', 'Style nav links with :hover and text-decoration: none', 'Use semantic <header> element'],
    difficulty: difficultyLabel
  };
}

export function buildDeterministicDayWisePlan({ curriculum = '', dayCount = 0, level = 'Mixed' }) {
  const topics = parseCurriculumTopics(curriculum, dayCount);
  const days = topics.map((topic, idx) => {
    const dayNumber = idx + 1;
    const diff = level === 'Beginner' ? 'Easy' : level === 'Pro' ? 'Hard' : idx < 3 ? 'Easy' : idx >= topics.length - 2 ? 'Hard' : 'Medium';
    const built = buildTemplateArchetypeForTopic(topic, dayNumber, diff);
    const formattedTarget = formatHtmlCss(built.errorlessHtml);
    const formattedStarter = formatHtmlCss(built.starterCode);
    return {
      dayNumber,
      topicFocus: topic,
      track: built.track,
      title: `Day ${dayNumber}: ${built.title}`,
      difficulty: normalizeSchemaDifficulty(diff),
      estimatedMinutes: 15 + (idx % 3) * 5,
      summary: built.summary,
      objective: built.objective,
      errorlessHtml: formattedTarget,
      starterCode: formattedStarter,
      expectedRules: sanitizeGeneratedRules(built.expectedRules, formattedTarget, formattedStarter),
      hints: built.hints,
      practiceTasks: built.practiceTasks
    };
  });

  return {
    planTitle: `${topics.length}-Day CodeSpot Practice Roadmap`,
    summary: 'Day-by-day exact reference templates and broken starter tasks synthesized from your curriculum.',
    sourceEngine: 'curriculum-synthesizer',
    days
  };
}

export async function generateDayWisePlanWithGemini({ curriculum = '', dayCount = 0, level = 'Mixed' }) {
  const topics = parseCurriculumTopics(curriculum, dayCount);
  const batchSize = 5;
  const batches = [];
  for (let start = 0; start < topics.length; start += batchSize) {
    batches.push(topics.slice(start, start + batchSize).map((t, idx) => ({ dayNumber: start + idx + 1, topic: t })));
  }

  const daySchema = {
    type: 'OBJECT',
    properties: {
      dayNumber: { type: 'INTEGER' },
      topicFocus: { type: 'STRING' },
      track: { type: 'STRING' },
      title: { type: 'STRING' },
      difficulty: { type: 'STRING' },
      estimatedMinutes: { type: 'INTEGER' },
      summary: { type: 'STRING' },
      objective: { type: 'STRING' },
      errorlessHtml: { type: 'STRING' },
      mistakes: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            id: { type: 'STRING' },
            description: { type: 'STRING' },
            hint: { type: 'STRING' },
            find: { type: 'STRING' },
            replace: { type: 'STRING' },
            verifyPattern: { type: 'STRING' },
            allPatterns: { type: 'ARRAY', items: { type: 'STRING' } },
            forbidPattern: { type: 'STRING' }
          },
          required: ['id', 'description', 'hint', 'find', 'replace', 'verifyPattern']
        }
      },
      practiceTasks: { type: 'ARRAY', items: { type: 'STRING' } },
      hints: { type: 'ARRAY', items: { type: 'STRING' } }
    },
    required: [
      'dayNumber',
      'topicFocus',
      'track',
      'title',
      'summary',
      'objective',
      'errorlessHtml',
      'mistakes',
      'practiceTasks'
    ]
  };

  const responseSchema = {
    type: 'OBJECT',
    properties: {
      planTitle: { type: 'STRING' },
      summary: { type: 'STRING' },
      days: { type: 'ARRAY', items: daySchema }
    },
    required: ['planTitle', 'summary', 'days']
  };

  const batchResults = await Promise.all(
    batches.map(async (batch) => {
      const prompt = `You are a Principal Frontend Engineering Mentor for CodeSpot Studio.
Generate structured UI practice templates for these ${batch.length} curriculum days (Difficulty level: ${level}):

${batch.map(b => `Day ${b.dayNumber}: ${b.topic}`).join('\n')}

CRITICAL REQUIREMENTS FOR EACH DAY:
1. "dayNumber": integer matching the numbered day above.
2. "topicFocus": crisp summary of that day's syllabus topics.
3. "track": e.g. "HTML5", "CSS3", "Responsive CSS", "Bootstrap 5".
4. "title": "Day N: <Clean UI Name>".
5. "difficulty": "Easy", "Medium", or "Hard".
6. "estimatedMinutes": integer 15-35.
7. "errorlessHtml" (TOP Reference — ZERO MISTAKES):
   - When a day teaches strictly HTML-only topics (before CSS, e.g., HTML basics, h1-h6, p, a links, img, tables, forms, semantic tags): write PURE HTML ONLY with ZERO <style> blocks, ZERO inline style= CSS attributes, and ZERO CSS class selectors. Use clean HTML tags and standard HTML attributes (href, target, alt, width, height, id, border="1", for, type, name).
   - For CSS, Responsive CSS, or Bootstrap topics: write clean, multi-line 2-space indented HTML + top <style> (or Bootstrap 5 CDN <link> when topic covers Bootstrap) demonstrating EVERY listed sub-topic cleanly, using responsive container CSS (max-width: 100%; box-sizing: border-box; inline SVG/data URLs).
8. "mistakes": 3 SURGICAL find/replace edits applied to "errorlessHtml" to produce the broken BOTTOM starter template:
   - NEVER generate background-color, background, or text color errors (keep all colors intact; focus only on HTML tags, attributes, layout/flex/grid/spacing/border-radius, or Bootstrap layout classes).
   - Each mistake MUST copy an EXACT verbatim substring ("find") from "errorlessHtml" and provide broken CSS/HTML ("replace", optionally preceded by a brief /* FIX N: ... */ or <!-- FIX N: ... --> comment NOT leaking exact property names), plus "description", "hint", "verifyPattern" (and optional "allPatterns"/"forbidPattern").
9. "practiceTasks": 3 short actionable bullet tasks, plus 2 "hints".`;

      return callGeminiStructuredJson({
        parts: [{ text: prompt }],
        responseSchema,
        timeoutMs: 65000,
        maxOutputTokens: 24576
      });
    })
  );

  const rawDays = batchResults.flatMap(res => (Array.isArray(res?.days) ? res.days : []));
  if (rawDays.length === 0) {
    throw new Error('Gemini returned an empty day-wise schedule.');
  }

  rawDays.sort((a, b) => (Number(a.dayNumber) || 0) - (Number(b.dayNumber) || 0));

  const normalizedDays = rawDays.map((day, idx) => {
    const dayNumber = Number(day.dayNumber) || idx + 1;
    const topicText = String(day.topicFocus || topics[idx] || `Topic ${dayNumber}`);
    const rawTarget = String(day.errorlessHtml || '').trim() || buildTemplateArchetypeForTopic(topicText, dayNumber, 'Medium').errorlessHtml;
    const prepared = ensureStarterHasMistakes(
      rawTarget,
      String(day.starterCode || '').trim(),
      Array.isArray(day.mistakes) ? day.mistakes : []
    );
    const expectedRules = sanitizeGeneratedRules(
      day.expectedRules,
      prepared.errorlessHtml,
      prepared.starterCode,
      prepared.mistakeRules
    );
    return {
      dayNumber,
      topicFocus: topicText,
      track: String(day.track || 'HTML / CSS'),
      title: String(day.title || `Day ${dayNumber}: Practice Template`).trim(),
      difficulty: normalizeSchemaDifficulty(day.difficulty),
      estimatedMinutes: Number(day.estimatedMinutes) || 20,
      summary: String(day.summary || `Day ${dayNumber} template & layout practice.`),
      objective: String(day.objective || 'Repair the layout bugs in starter code to match the Target Reference.'),
      errorlessHtml: prepared.errorlessHtml,
      starterCode: prepared.starterCode,
      expectedRules,
      hints: Array.isArray(day.hints) && day.hints.length > 0 ? day.hints.map(String) : expectedRules.map(r => r.hint),
      practiceTasks:
        Array.isArray(day.practiceTasks) && day.practiceTasks.length > 0
          ? day.practiceTasks.map(String)
          : expectedRules.map(r => r.description)
    };
  });

  return {
    planTitle: String(batchResults[0]?.planTitle || `${normalizedDays.length}-Day Studio Study Plan`),
    summary: String(batchResults[0]?.summary || 'Custom day-wise exact references and starter layout labs.'),
    sourceEngine: 'gemini',
    days: normalizedDays
  };
}

function formatNumberedCodeLines(rawCode = '') {
  return String(rawCode || '')
    .split('\n')
    .map((lineText, idx) => `${idx + 1}: ${lineText}`)
    .join('\n');
}

function buildFallbackLineGuides({ userCode = '', targetHtml = '', mistakes = [], objective = '', question = '' }) {
  const userLines = String(userCode || '').split('\n');
  const lineGuides = (Array.isArray(mistakes) ? mistakes : []).map((m) => {
    const lineNum = Math.max(1, Number(m.line) || 1);
    const snippet = (userLines[lineNum - 1] || '').trim() || `Line ${lineNum}`;
    const kindLabel =
      m.kind === 'css'
        ? 'CSS Property Mistake'
        : m.kind === 'tag'
          ? 'HTML Tag Mistake'
          : m.kind === 'attribute'
            ? 'HTML Attribute Mistake'
            : 'Bootstrap Class Mistake';

    return {
      line: lineNum,
      mistakeType: kindLabel,
      brokenCodeSnippet: snippet,
      whatIsWrong: m.message || `Line ${lineNum} does not match the Top Target structure yet.`,
      howToFix: m.hint || 'Update this line so its tag, attribute, or CSS property matches the clean Target Design.'
    };
  });

  const clean = lineGuides.length === 0;
  return {
    sourceEngine: 'analyzer',
    overallSummary: clean
      ? 'No remaining mistakes detected — your bottom preview code matches all expected tags, CSS properties, and rules.'
      : `Found ${lineGuides.length} line(s) causing the Bottom Template to mismatch the Top Target Design.`,
    visualMismatchReason:
      objective ||
      (clean
        ? 'Your rendered output matches the Target Design.'
        : 'The highlighted lines alter tags, attributes, layout flex/grid, or styling compared to the error-free Top Target.'),
    lineGuides,
    questionAnswer: question
      ? clean
        ? 'Your current code passes every check. Click Run & Verify to save completion.'
        : `Focus on ${lineGuides.map((g) => `Line ${g.line} (${g.mistakeType})`).join(', ')}. ${lineGuides[0]?.howToFix || ''}`
      : '',
    hasTargetCode: Boolean(targetHtml)
  };
}

/**
 * Generates line-by-line AI mentoring explaining exact HTML tag, attribute,
 * CSS property, or Bootstrap class mistakes on each broken line.
 */
export async function generateLineByLineAiAssist({
  templateTitle = 'Frontend Practice Template',
  category = 'HTML',
  objective = '',
  targetHtml = '',
  userCode = '',
  mistakes = [],
  question = ''
}) {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return buildFallbackLineGuides({ userCode, targetHtml, mistakes, objective, question });
  }

  const numberedUserCode = formatNumberedCodeLines(userCode);
  const numberedTargetCode = formatNumberedCodeLines(targetHtml);
  const mistakeSummary = (Array.isArray(mistakes) ? mistakes : [])
    .map(
      (m) =>
        `- Line ${m.line} [${m.kind || 'code'}]: ${m.message || ''}${m.hint ? ` | Rule Hint: ${m.hint}` : ''}`
    )
    .join('\n');

  const responseSchema = {
    type: 'OBJECT',
    properties: {
      overallSummary: { type: 'STRING' },
      visualMismatchReason: { type: 'STRING' },
      questionAnswer: { type: 'STRING' },
      lineGuides: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            line: { type: 'INTEGER' },
            mistakeType: { type: 'STRING' },
            brokenCodeSnippet: { type: 'STRING' },
            whatIsWrong: { type: 'STRING' },
            howToFix: { type: 'STRING' }
          },
          required: ['line', 'mistakeType', 'brokenCodeSnippet', 'whatIsWrong', 'howToFix']
        }
      }
    },
    required: ['overallSummary', 'visualMismatchReason', 'questionAnswer', 'lineGuides']
  };

  const prompt = `You are CodeSpot AI Assistant helping a frontend student compare their TOP Target Design (zero mistakes) against their BOTTOM broken template and fix the code line by line.

TEMPLATE: ${templateTitle} (${category})
OBJECTIVE: ${objective || 'Match the Top Target Design cleanly.'}

STUDENT'S CURRENT CODE (with exact 1-based line numbers):
\`\`\`html
${numberedUserCode}
\`\`\`

ERROR-FREE TARGET CODE (reference for what Top Template uses):
\`\`\`html
${numberedTargetCode}
\`\`\`

DETECTED LINE MISTAKES SO FAR:
${mistakeSummary || 'No pre-detected rule failures — inspect for subtle tag/CSS issues.'}

${question ? `STUDENT QUESTION:\n"${question}"\nAnswer this directly citing exact Line numbers from STUDENT'S CURRENT CODE.` : 'Provide clear line-by-line coaching.'}

STRICT RULES:
1. Reference the EXACT 1-based "line" number in STUDENT'S CURRENT CODE for every item in "lineGuides".
2. Copy the exact trimmed code currently on that line into "brokenCodeSnippet".
3. Set "mistakeType" cleanly to one of: "Tag Mistake", "CSS Property", "HTML Attribute", "Bootstrap Class", or "Syntax Error".
4. In "whatIsWrong", clearly explain what is wrong on THAT line and why it makes the Bottom preview visually mismatch the Top template.
5. In "howToFix", give crisp, beginner-friendly step-by-step guidance naming the exact HTML tag, attribute, or CSS property/value needed on THAT line.
6. If the track is pure HTML (category HTML with no <style>), do NOT tell the student to write CSS — only guide HTML tags & attributes.
7. Return valid JSON only matching the schema.`;

  try {
    const aiRes = await callGeminiStructuredJson({
      parts: [{ text: prompt }],
      responseSchema,
      timeoutMs: 25000,
      maxOutputTokens: 8192
    });

    const userLines = String(userCode || '').split('\n');
    const cleanedGuides = Array.isArray(aiRes?.lineGuides)
      ? aiRes.lineGuides
          .filter((g) => Number(g?.line) >= 1)
          .map((g) => {
            const lineNum = Math.min(userLines.length || 1, Math.max(1, Number(g.line)));
            return {
              line: lineNum,
              mistakeType: String(g.mistakeType || 'Code Mistake'),
              brokenCodeSnippet:
                String(g.brokenCodeSnippet || '').trim() ||
                (userLines[lineNum - 1] || '').trim(),
              whatIsWrong: String(g.whatIsWrong || ''),
              howToFix: String(g.howToFix || '')
            };
          })
      : [];

    if (cleanedGuides.length === 0 && mistakes.length > 0) {
      return buildFallbackLineGuides({ userCode, targetHtml, mistakes, objective, question });
    }

    return {
      sourceEngine: 'gemini',
      overallSummary: String(aiRes?.overallSummary || 'Line-by-line review complete.'),
      visualMismatchReason: String(aiRes?.visualMismatchReason || ''),
      questionAnswer: String(aiRes?.questionAnswer || ''),
      lineGuides: cleanedGuides
    };
  } catch (err) {
    console.warn('[Line AI Assist Fallback]:', err?.message || err);
    return buildFallbackLineGuides({ userCode, targetHtml, mistakes, objective, question });
  }
}
