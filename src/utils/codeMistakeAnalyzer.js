import { evaluateRule } from './formatHtmlCss.js';

/**
 * Real-time HTML, CSS & Bootstrap mistake analyzer for CodeSpot Workspace.
 * Combines:
 * 1) Template-specific unfixed rule mapping -> pinpoints exact broken lines & tokens
 * 2) Structural HTML tag / attribute linting -> unclosed, mismatched, or typo tags
 * 3) CSS property & syntax linting -> unknown properties, empty values, brace errors
 * 4) Non-destructive DOM selector hints -> highlights broken elements inside Bottom Preview
 */

const VALID_HTML_TAGS = new Set([
  '!doctype',
  'a', 'abbr', 'address', 'area', 'article', 'aside', 'audio',
  'b', 'base', 'bdi', 'bdo', 'blockquote', 'body', 'br', 'button',
  'canvas', 'caption', 'cite', 'code', 'col', 'colgroup',
  'data', 'datalist', 'dd', 'del', 'details', 'dfn', 'dialog', 'div', 'dl', 'dt',
  'em', 'embed',
  'fieldset', 'figcaption', 'figure', 'footer', 'form',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'header', 'hgroup', 'hr', 'html',
  'i', 'iframe', 'img', 'input', 'ins',
  'kbd',
  'label', 'legend', 'li', 'link',
  'main', 'map', 'mark', 'menu', 'meta', 'meter',
  'nav', 'noscript',
  'object', 'ol', 'optgroup', 'option', 'output',
  'p', 'picture', 'pre', 'progress',
  'q',
  'rp', 'rt', 'ruby',
  's', 'samp', 'script', 'search', 'section', 'select', 'slot', 'small', 'source',
  'span', 'strong', 'style', 'sub', 'summary', 'sup', 'svg',
  'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'g', 'defs', 'lineargradient', 'stop', 'text', 'tspan',
  'table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th', 'thead', 'time', 'title', 'tr', 'track',
  'u', 'ul',
  'var', 'video',
  'wbr'
]);

const VOID_HTML_TAGS = new Set([
  '!doctype', 'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'
]);

const KNOWN_CSS_PROPERTIES = new Set([
  'accent-color', 'align-content', 'align-items', 'align-self', 'all', 'animation', 'animation-delay',
  'animation-direction', 'animation-duration', 'animation-fill-mode', 'animation-name', 'animation-timing-function',
  'appearance', 'aspect-ratio',
  'backdrop-filter', 'backface-visibility', 'background', 'background-attachment', 'background-blend-mode',
  'background-clip', 'background-color', 'background-image', 'background-origin', 'background-position',
  'background-repeat', 'background-size', 'border', 'border-bottom', 'border-bottom-color',
  'border-bottom-left-radius', 'border-bottom-right-radius', 'border-bottom-style', 'border-bottom-width',
  'border-collapse', 'border-color', 'border-left', 'border-left-color', 'border-left-style',
  'border-left-width', 'border-radius', 'border-right', 'border-right-color', 'border-right-style',
  'border-right-width', 'border-spacing', 'border-style', 'border-top', 'border-top-color',
  'border-top-left-radius', 'border-top-right-radius', 'border-top-style', 'border-top-width', 'border-width',
  'bottom', 'box-shadow', 'box-sizing',
  'caret-color', 'clear', 'clip-path', 'color', 'color-scheme', 'column-gap', 'columns', 'content', 'cursor',
  'display',
  'fill', 'filter', 'flex', 'flex-basis', 'flex-direction', 'flex-flow', 'flex-grow', 'flex-shrink', 'flex-wrap',
  'float', 'font', 'font-family', 'font-size', 'font-style', 'font-variant', 'font-weight',
  'gap', 'grid', 'grid-area', 'grid-auto-columns', 'grid-auto-flow', 'grid-auto-rows',
  'grid-column', 'grid-column-end', 'grid-column-start', 'grid-row', 'grid-row-end', 'grid-row-start',
  'grid-template', 'grid-template-areas', 'grid-template-columns', 'grid-template-rows',
  'height',
  'inset', 'isolation',
  'justify-content', 'justify-items', 'justify-self',
  'left', 'letter-spacing', 'line-height', 'list-style', 'list-style-position', 'list-style-type',
  'margin', 'margin-bottom', 'margin-left', 'margin-right', 'margin-top', 'max-height', 'max-width',
  'min-height', 'min-width', 'mix-blend-mode',
  'object-fit', 'object-position', 'opacity', 'order', 'outline', 'outline-offset', 'overflow', 'overflow-x', 'overflow-y',
  'padding', 'padding-bottom', 'padding-left', 'padding-right', 'padding-top', 'perspective', 'perspective-origin', 'place-items',
  'pointer-events', 'position',
  'resize', 'right', 'rotate', 'row-gap',
  'scale', 'scroll-behavior', 'stroke', 'stroke-width',
  'tab-size', 'table-layout', 'text-align', 'text-decoration', 'text-overflow', 'text-shadow', 'text-transform',
  'top', 'transform', 'transform-box', 'transform-origin', 'transform-style', 'transition', 'transition-delay', 'transition-duration', 'transition-property',
  'translate',
  'user-select',
  'vertical-align', 'visibility',
  'white-space', 'width', 'will-change', 'word-break', 'word-spacing', 'writing-mode',
  'z-index'
]);

const SKIP_CLASS_NAMES = new Set(['btn', 'sm', 'md', 'lg', 'xl', 'xxl', 'mb-2', 'mb-3', 'p-0', 'p-3', 'p-4']);

function damerauLevenshteinDistance(a = '', b = '') {
  const s1 = String(a || '');
  const s2 = String(b || '');
  const len1 = s1.length;
  const len2 = s2.length;
  if (!len1) return len2;
  if (!len2) return len1;
  const dp = Array.from({ length: len1 + 1 }, () => new Array(len2 + 1).fill(0));
  for (let i = 0; i <= len1; i += 1) dp[i][0] = i;
  for (let j = 0; j <= len2; j += 1) dp[0][j] = j;
  for (let i = 1; i <= len1; i += 1) {
    for (let j = 1; j <= len2; j += 1) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && s1[i - 1] === s2[j - 2] && s1[i - 2] === s2[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  return dp[len1][len2];
}

function findClosestMatch(word, candidateSet, maxDistance = 2, preferredSet = null) {
  const clean = String(word || '').toLowerCase().trim();
  if (!clean || clean.length < 2) return null;
  let best = null;
  let bestScore = maxDistance + 1;

  for (const cand of candidateSet) {
    if (cand.startsWith('!')) continue;
    if (Math.abs(cand.length - clean.length) > maxDistance) continue;
    const dist = damerauLevenshteinDistance(clean, cand);
    if (dist > maxDistance) continue;

    // Subtle tie-breakers: same initial letter & matching attribute/stack context
    let score = dist;
    if (cand[0] === clean[0]) score -= 0.25;
    if (preferredSet && preferredSet.has(cand)) score -= 0.35;

    if (score < bestScore) {
      best = cand;
      bestScore = score;
    }
  }
  return best;
}

function isCommentOnlyLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return true;
  return (
    (trimmed.startsWith('<!--') && trimmed.endsWith('-->')) ||
    (trimmed.startsWith('/*') && trimmed.endsWith('*/'))
  );
}

function getLineColFromOffset(lines, offset) {
  const safeOffset = Math.max(0, offset);
  let running = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const lineLen = lines[i].length;
    if (safeOffset <= running + lineLen) {
      return { line: i + 1, col: Math.max(1, safeOffset - running + 1) };
    }
    running += lineLen + 1;
  }
  return { line: Math.max(1, lines.length), col: 1 };
}

function findTokenSpanInLine(lineText, needle) {
  if (!lineText || !needle) return null;
  const idx = lineText.toLowerCase().indexOf(String(needle).toLowerCase());
  if (idx === -1) return null;
  return { start: idx, end: idx + String(needle).length };
}

function classifyRuleKind(rule, templateCategory) {
  const text = `${rule?.id || ''} ${rule?.description || ''} ${rule?.hint || ''} ${rule?.pattern || ''}`.toLowerCase();
  const hasCssSignal =
    /display\s*:|justify-content\s*:|align-items\s*:|background-color\s*:|background\s*:|\bcolor\s*:|background-size\s*:|background-repeat\s*:|background-position\s*:|grid-template|grid-column|font-family\s*:|border-radius\s*:|box-sizing\s*:|padding\s*:|margin\s*:|transform\s*:|transform-origin|transform-style|perspective\s*:|transition\s*:|position\s*:|@media|:hover|top\s*:|left\s*:|gap\s*:|\border\s*:/.test(
      text
    );
  const hasTagSignal =
    /semantic|<h[1-6]|<p\b|<header|<nav|<main|<article|<aside|<footer|<form|<button|<label|<caption|<thead|<tbody|<tfoot|<th\b|<table|<textarea|<fieldset|<legend|<select|<section|<link|<head/.test(
      text
    );
  const hasAttrSignal =
    /\bhref=|\btarget=|\balt=|\bwidth=|\bfor=|\bid=|\bname=|\bscope=|\bcolspan=|\browspan=|\bborder=|\btype=|\blist=|\bpattern=|\bmin=/.test(
      text
    );
  const hasClassSignal =
    templateCategory === 'BOOTSTRAP' ||
    /\bclass=|\bcol-md|\bcol-\d|\brow\b|\brow-cols|\border-md|\boffset-md|\bd-flex|\bbg-(?:dark|primary|danger|secondary)|\bcontainer/.test(
      text
    );

  if (templateCategory === 'BOOTSTRAP') return hasTagSignal && !hasClassSignal ? 'tag' : 'class';
  if (templateCategory === 'CSS' || (hasCssSignal && !hasTagSignal)) return 'css';
  if (hasTagSignal) return 'tag';
  if (hasAttrSignal) return 'attribute';
  return templateCategory === 'HTML' ? 'tag' : 'css';
}

function extractCssPropertyKeywords(text = '') {
  const props = [];
  const candidates = [
    'background-color', 'background', 'color', 'display', 'justify-content', 'align-items',
    'flex-wrap', 'flex-direction', 'flex', 'gap', 'order', 'border-radius', 'top', 'left',
    'transform-origin', 'transform-style', 'transform', 'transition', 'perspective', 'list-style'
  ];
  const lower = text.toLowerCase();
  for (const prop of candidates) {
    if (lower.includes(prop)) props.push(prop);
  }
  return props;
}

function extractCandidateTokensFromRule(rule) {
  const allPats = Array.isArray(rule?.allPatterns) ? rule.allPatterns.join(' ') : '';
  const src = `${rule?.id || ''} ${rule?.description || ''} ${rule?.hint || ''} ${rule?.pattern || ''} ${allPats} ${rule?.forbidPattern || ''}`;
  const tokens = [];

  // 0. Explicit rule targetTokens specified on the template
  if (Array.isArray(rule?.targetTokens)) {
    for (const entry of rule.targetTokens) {
      if (typeof entry === 'string' && entry.trim()) {
        tokens.push({ needle: entry.trim(), selector: null, weight: 14 });
      } else if (entry && entry.needle) {
        tokens.push({ needle: entry.needle, selector: entry.selector || null, weight: entry.weight || 14 });
      }
    }
  }

  // 1. Extract broken HTML element IDs (skip valid CSS hex colors like #0f172a, #ff6b4a)
  const idMatches = src.match(/#[a-zA-Z0-9_-]+/g) || [];
  for (const id of idMatches) {
    if (/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(id)) continue;
    tokens.push({ needle: `id="${id.slice(1)}"`, selector: id, weight: 11 });
    tokens.push({ needle: `id='${id.slice(1)}'`, selector: id, weight: 11 });
  }

  // 2. Extract CSS class selectors (.nav-bar, .spot-card, .flex-card, etc.)
  const cssSelectors = [];
  const classSelectors = src.match(/\.[a-zA-Z][a-zA-Z0-9_-]{2,}/g) || [];
  for (const cls of classSelectors) {
    const clean = cls.replace(/\\/g, '');
    if (!/^\.(?:com|css|js|html|org|net|min)$/i.test(clean)) {
      cssSelectors.push(clean);
      tokens.push({ needle: clean, selector: clean, weight: 7 });
    }
  }

  // 3. Common HTML/CSS/Bootstrap mistake indicators
  if (/border=["']?1/i.test(src)) tokens.push({ needle: '<table', selector: 'table', weight: 10 });
  if (/tbl-basic-headers|<>Session|<th\b/i.test(src)) tokens.push({ needle: '<>Session', selector: 'table', weight: 12 });
  if (/tbl-med-caption|<caption/i.test(src)) tokens.push({ needle: 'Quarterly Revenue Summary', selector: 'table', weight: 11 });
  if (/tbl-med-scope-col/i.test(src)) tokens.push({ needle: '<th>Region</th>', selector: 'th', weight: 11 });
  if (/colspan=["']?3/i.test(src)) {
    tokens.push({ needle: 'colspan="5"', selector: 'td', weight: 12 });
    tokens.push({ needle: 'colspan="4"', selector: 'td', weight: 12 });
    tokens.push({ needle: 'colspan="2"', selector: 'td', weight: 11 });
  }
  if (/rowspan/i.test(src)) tokens.push({ needle: '<td><strong>Frontend</strong></td>', selector: 'table', weight: 12 });
  if (/scope=["']?row/i.test(src)) tokens.push({ needle: '<td>HTML Tables &amp; Forms</td>', selector: 'table', weight: 11 });
  if (/colspan=["']?2/i.test(src) || /<tfoot/i.test(src)) tokens.push({ needle: 'colspan="2"', selector: 'table', weight: 11 });

  if (/<form\b/i.test(src)) tokens.push({ needle: '<frm', selector: 'form', weight: 12 });
  if (/<button\b/i.test(src)) tokens.push({ needle: '<buton', selector: 'button', weight: 12 });
  if (/<label\b/i.test(src)) tokens.push({ needle: '<lable', selector: 'label', weight: 11 });
  if (/user-email/i.test(src)) tokens.push({ needle: 'dev@studio.com', selector: 'input', weight: 10 });
  if (/type=["']?password|Secret/i.test(src)) tokens.push({ needle: 'value="Secret#94"', selector: 'input', weight: 11 });
  if (/track-list/i.test(src)) tokens.push({ needle: 'id="track-list"', selector: '#track-list', weight: 12 });
  if (/name=["']?level/i.test(src)) tokens.push({ needle: 'name="lvl-1"', selector: 'input[type="radio"]', weight: 12 });
  if (/goal-box|<textarea/i.test(src)) tokens.push({ needle: 'id="goal-box"', selector: '#goal-box', weight: 11 });
  if (/fieldset/i.test(src)) tokens.push({ needle: 'id="group-attendee"', selector: '#group-attendee', weight: 12 });
  if (/cities|datalist/i.test(src)) tokens.push({ needle: 'list="city-mismatch"', selector: '#city-input', weight: 12 });
  if (/date|number|reset/i.test(src) && /session-date/i.test(src)) tokens.push({ needle: 'id="session-date"', selector: '#session-date', weight: 11 });

  if (/transition/i.test(src)) tokens.push({ needle: 'transition: none', selector: '.lift-card', weight: 11 });
  if (/translateZ/i.test(src)) tokens.push({ needle: 'translateZ(0px)', selector: '.chip-3d', weight: 12 });
  if (/rotateX\(14deg\)/i.test(src)) tokens.push({ needle: 'rotateX(14)', selector: '.card-3d', weight: 12 });
  if (/skewX/i.test(src)) tokens.push({ needle: 'skewX(0deg)', selector: '.skew-tag', weight: 12 });

  if (/bootstrap.*\.min\.css/i.test(src)) {
    tokens.push({ needle: '<lin ', selector: 'head', weight: 13 });
    tokens.push({ needle: '<head>', selector: 'body', weight: 8 });
  }
  if (/container-fluid/i.test(src)) tokens.push({ needle: 'bg-danger', selector: 'body', weight: 12 });
  if (/col-md-4/i.test(src) && /bs-basic-col4/i.test(src)) tokens.push({ needle: 'Column 01', selector: '.container', weight: 9 });
  if (/col-6\s+col-md-3/i.test(src)) tokens.push({ needle: '<div class="mb-2">', selector: '.container-fluid', weight: 10 });
  if (/col-md-8\s+col-lg-9/i.test(src)) tokens.push({ needle: 'Main Workspace', selector: '.container-fluid', weight: 10 });
  if (/order-md-2/i.test(src)) tokens.push({ needle: 'class="col-md-4"', selector: '.row', weight: 12 });
  if (/row-cols-2/i.test(src)) tokens.push({ needle: 'Nested Grid Matrix', selector: '.col-md-8', weight: 10 });
  if (/offset-md-2/i.test(src)) tokens.push({ needle: 'class="col-md-6"', selector: '.row:last-child', weight: 12 });

  return {
    tokens,
    cssSelectors,
    cssProperties: extractCssPropertyKeywords(src)
  };
}

function findPropertyLineInsideSelector(lines, selectors, propKeywords, usedLines) {
  if (!selectors || selectors.length === 0) return null;
  let best = null;
  let bestScore = -1;

  for (const selector of selectors) {
    const baseSelector = selector.split(':')[0];
    const selRegex = new RegExp(`^\\s*${baseSelector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?::[a-zA-Z-]+)?\\s*\\{`, 'i');
    for (let i = 0; i < lines.length; i += 1) {
      if (!selRegex.test(lines[i])) continue;
      // Scan inside this CSS rule block until '}'
      let blockEnd = i;
      for (let j = i; j < lines.length; j += 1) {
        if (lines[j].includes('}')) {
          blockEnd = j;
          break;
        }
      }

      for (let k = i + 1; k < blockEnd; k += 1) {
        const lText = lines[k];
        if (isCommentOnlyLine(lText)) continue;
        const reusePenalty = usedLines.has(k + 1) ? -2 : 0;

        for (const prop of propKeywords) {
          const propMatch = lText.match(new RegExp(`(${prop.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|backgound-color|colr|disply|transfrm|transiton)\\s*:`, 'i'));
          if (propMatch) {
            const score = 15 + reusePenalty;
            if (score > bestScore) {
              bestScore = score;
              best = {
                line: k + 1,
                span: findTokenSpanInLine(lText, propMatch[1])
              };
            }
          }
        }

        // Check display: block, top: 12px, transform: none, order: 0
        for (const fallbackNeedle of ['display: block', 'top: 12px', 'transform: none', 'order: 0', 'rotate(0deg)', 'border-radius: 4px', 'border-radius: 0px']) {
          const span = findTokenSpanInLine(lText, fallbackNeedle);
          if (span) {
            const score = 12 + reusePenalty;
            if (score > bestScore) {
              bestScore = score;
              best = { line: k + 1, span };
            }
          }
        }
      }

      // If missing property in block (like missing perspective or missing :hover rule)
      if (!best) {
        const targetLine = usedLines.has(i + 1) && i + 1 < blockEnd ? i + 2 : i + 1;
        const lText = lines[targetLine - 1] || '';
        const span = findTokenSpanInLine(lText, baseSelector) || {
          start: lText.search(/\S|$/),
          end: lText.trimEnd().length
        };
        best = { line: targetLine, span };
      }
      break;
    }
  }
  return best;
}

function findRuleLinesInCode(rule, lines, starterLines, usedLines = new Set()) {
  const extracted = extractCandidateTokensFromRule(rule);
  const candidates = extracted.tokens;
  const selectors = [];

  for (const cand of candidates) {
    if (cand.selector && !SKIP_CLASS_NAMES.has(cand.selector.replace(/^\./, ''))) {
      selectors.push(cand.selector);
    }
  }

  const explicitTokens = candidates.filter((c) => c.weight >= 13);

  // If this is a CSS rule with selectors, check inside its selector blocks first!
  if (extracted.cssSelectors.length > 0) {
    for (const selector of extracted.cssSelectors) {
      const baseSelector = selector.split(':')[0];
      const selRegex = new RegExp(`^\\s*${baseSelector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?::[a-zA-Z-]+)?\\s*\\{`, 'i');
      for (let i = 0; i < lines.length; i += 1) {
        if (!selRegex.test(lines[i])) continue;
        let blockEnd = i;
        for (let j = i; j < lines.length; j += 1) {
          if (lines[j].includes('}')) {
            blockEnd = j;
            break;
          }
        }
        for (let k = i + 1; k < blockEnd; k += 1) {
          if (isCommentOnlyLine(lines[k])) continue;
          for (const cand of explicitTokens) {
            const idx = lines[k].toLowerCase().indexOf(cand.needle.toLowerCase());
            // Ensure property tokens like "color:" don't match mid-hyphen inside "background-color:"
            if (idx !== -1 && (idx === 0 || !/[a-z-]/i.test(lines[k][idx - 1]))) {
              return { line: k + 1, span: { start: idx, end: idx + cand.needle.length }, selectors };
            }
          }
        }
      }
    }

    if (extracted.cssProperties.length > 0) {
      const cssLoc = findPropertyLineInsideSelector(
        lines,
        extracted.cssSelectors,
        extracted.cssProperties,
        usedLines
      );
      if (cssLoc) {
        return { line: cssLoc.line, span: cssLoc.span, selectors };
      }
    }
  }

  // Otherwise try explicit targetTokens across document
  if (explicitTokens.length > 0) {
    for (let i = 0; i < lines.length; i += 1) {
      if (isCommentOnlyLine(lines[i])) continue;
      for (const cand of explicitTokens) {
        const idx = lines[i].toLowerCase().indexOf(cand.needle.toLowerCase());
        if (idx !== -1 && (idx === 0 || !/[a-z-]/i.test(lines[i][idx - 1]))) {
          return { line: i + 1, span: { start: idx, end: idx + cand.needle.length }, selectors };
        }
      }
    }
  }

  let matchedLine = null;
  let matchedSpan = null;
  let bestScore = -1;

  // Search active lines across all candidate tokens (preferring unused lines)
  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    if (isCommentOnlyLine(lineText)) continue;
    const lineNum = i + 1;
    const reusePenalty = usedLines.has(lineNum) ? -3 : 0;

    for (const cand of candidates) {
      const score = cand.weight + reusePenalty;
      if (score <= bestScore) continue;
      const span = findTokenSpanInLine(lineText, cand.needle);
      if (span) {
        bestScore = score;
        matchedLine = lineNum;
        matchedSpan = span;
      }
    }
  }

  // For column wrappers (e.g. col-md-4 missing around cards), point one line above card title if needed
  if (matchedLine !== null && /^<(?:span|h6|div\s+class=["']small)/i.test(lines[matchedLine - 1]?.trim() || '')) {
    for (let back = matchedLine - 2; back >= Math.max(0, matchedLine - 5); back -= 1) {
      const prevTrim = lines[back].trim();
      if (/^<div(?:\s+class=["'](?:mb-2|mb-3)["'])?>$/i.test(prevTrim)) {
        matchedLine = back + 1;
        matchedSpan = findTokenSpanInLine(lines[back], '<div');
        break;
      }
    }
  }

  // Fallback: look for comment markers matching rule hints like "<!-- FIX 1" or "<!-- HAZARD"
  if (matchedLine === null && starterLines && starterLines.length > 0) {
    for (let i = 0; i < lines.length; i += 1) {
      const trimmed = lines[i].trim();
      if (!trimmed.startsWith('<!--') && !trimmed.startsWith('/*')) continue;
      const ruleWords = (rule.hint || rule.description || '')
        .toLowerCase()
        .split(/[^a-z0-9#-]+/)
        .filter((w) => w.length >= 4);
      const hits = ruleWords.filter((w) => trimmed.toLowerCase().includes(w)).length;
      if (hits >= 2 && i + 1 < lines.length) {
        for (let next = i + 1; next < Math.min(lines.length, i + 4); next += 1) {
          if (!isCommentOnlyLine(lines[next])) {
            matchedLine = next + 1;
            break;
          }
        }
        if (matchedLine !== null) break;
      }
    }
  }

  return { line: matchedLine, span: matchedSpan, selectors };
}

function lintHtmlStructure(code, lines) {
  const syntaxMistakes = [];
  const stack = [];

  // Mask <!--...-->, <style>...</style>, and <script>...</script> cleanly preserving char offsets
  let masked = code.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));
  masked = masked.replace(/<(style|script)(\b[^>]*)?>[\s\S]*?<\/\1\s*>/gi, (full) => ' '.repeat(full.length));
  // Also mask unclosed or typo-closed <style> blocks up to </head> or <body so CSS rules aren't misread as HTML tags
  masked = masked.replace(/<style(\b[^>]*)?>[\s\S]*?(?=<\/\s*head\b|<\s*body\b|$)/gi, (openTag) => {
    // Preserve any closing </st...> tag inside so typo detection can catch </styel>
    return openTag.replace(/[\s\S]/g, (ch, idx) => (idx < 7 ? ch : ' '));
  });

  // Catch missing tag names such as <> , </> , or < class="btn">
  const emptyTagRegex = /<\s*(\/?)\s*>/g;
  let emptyMatch;
  while ((emptyMatch = emptyTagRegex.exec(masked)) !== null) {
    const isClose = emptyMatch[1] === '/';
    const { line, col } = getLineColFromOffset(lines, emptyMatch.index);
    const lineText = lines[line - 1] || '';
    if (!isClose) {
      stack.push({ tag: '__empty__', line, col });
      syntaxMistakes.push({
        id: `tag-empty-${line}-${col}`,
        kind: 'tag',
        severity: 'error',
        line,
        col,
        span: findTokenSpanInLine(lineText, emptyMatch[0]),
        shortLabel: 'Missing tag name <>',
        message: 'Missing HTML tag name in "<>" — type a valid HTML tag name (e.g. <th>, <div>, <p>, <button>).',
        hint: 'Add the exact tag name after "<" and in the closing "</>" tag.'
      });
    } else if (stack.length > 0 && stack[stack.length - 1].tag === '__empty__') {
      stack.pop();
      const sameLineHasEmpty = syntaxMistakes.some((m) => m.line === line && m.id.startsWith('tag-empty-'));
      if (!sameLineHasEmpty) {
        syntaxMistakes.push({
          id: `tag-empty-close-${line}-${col}`,
          kind: 'tag',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, emptyMatch[0]),
          shortLabel: 'Missing closing tag </>',
          message: 'Missing tag name in closing "</>" — write the matching closing tag name.',
          hint: 'Enter the matching closing HTML tag name inside </...>.'
        });
      }
    }
  }

  const missingNameAttrRegex = /<\s+(?=[a-zA-Z-]+\s*=)([^>]*)>/g;
  let attrOnlyMatch;
  while ((attrOnlyMatch = missingNameAttrRegex.exec(masked)) !== null) {
    const { line, col } = getLineColFromOffset(lines, attrOnlyMatch.index);
    const lineText = lines[line - 1] || '';
    stack.push({ tag: '__empty__', line, col });
    syntaxMistakes.push({
      id: `tag-empty-attr-${line}-${col}`,
      kind: 'tag',
      severity: 'error',
      line,
      col,
      span: findTokenSpanInLine(lineText, attrOnlyMatch[0]),
      shortLabel: 'Missing tag name',
      message: 'Missing HTML tag name before attributes — start the tag cleanly like <div ...> or <button ...>.',
      hint: 'Add the HTML tag name right after "<".'
    });
  }

  const tagRegex = /<\/?\s*([a-zA-Z0-9!-]+)([^>]*)>/g;
  let match;

  while ((match = tagRegex.exec(masked)) !== null) {
    const rawTag = match[0];
    const rawName = match[1];
    const tagName = rawName.toLowerCase();
    const attrs = match[2] || '';
    const offset = match.index;
    const { line, col } = getLineColFromOffset(lines, offset);
    const lineText = lines[line - 1] || '';

    if (tagName.startsWith('!')) continue;

    const isClosing = /^<\s*\//.test(rawTag);
    const isLikelyCustomWebComponent =
      tagName.includes('-') && /^[a-z]{2,}-[a-z0-9-]{2,}$/.test(tagName) && !findClosestMatch(tagName.replace(/-/g, ''), VALID_HTML_TAGS, 1);

    // 1. Typo / unknown HTML tag name with smart typo & context suggestion
    if (!VALID_HTML_TAGS.has(tagName) && !isLikelyCustomWebComponent) {
      const preferred = new Set();
      if (isClosing && stack.length > 0) {
        for (const s of stack) {
          if (s.aliasTag && s.aliasTag !== '__empty__') preferred.add(s.aliasTag);
          if (s.tag && s.tag !== '__empty__') preferred.add(s.tag);
        }
      } else {
        if (/\b(?:href|rel)\s*=/i.test(attrs)) preferred.add('link');
        if (/\bsrc\s*=/i.test(attrs)) { preferred.add('img'); preferred.add('script'); }
        if (/\bfor\s*=/i.test(attrs)) preferred.add('label');
        if (/\baction\s*=|\bmethod\s*=/i.test(attrs)) preferred.add('form');
        if (/\btype\s*=\s*["']?(?:submit|reset|button)/i.test(attrs)) preferred.add('button');
      }
      const closest = findClosestMatch(tagName.replace(/-/g, ''), VALID_HTML_TAGS, 2, preferred);
      const tokenNeedle = `${isClosing ? '</' : '<'}${rawName}`;
      const span = findTokenSpanInLine(lineText, tokenNeedle) || findTokenSpanInLine(lineText, rawTag);

      if (!isClosing) {
        const isSelfClosed = rawTag.endsWith('/>') || (closest && VOID_HTML_TAGS.has(closest));
        if (!isSelfClosed) {
          stack.push({ tag: tagName, aliasTag: closest || tagName, line, col });
        }
      } else if (stack.length > 0) {
        const top = stack[stack.length - 1];
        if (top.tag === tagName || top.aliasTag === tagName || (closest && (top.tag === closest || top.aliasTag === closest))) {
          stack.pop();
        }
      }

      syntaxMistakes.push({
        id: `tag-unknown-${line}-${col}`,
        kind: 'tag',
        severity: 'error',
        line,
        col,
        span,
        shortLabel: closest
          ? `<${isClosing ? '/' : ''}${rawName}> → <${isClosing ? '/' : ''}${closest}>`
          : `Unknown <${rawName}>`,
        message: closest
          ? `HTML tag spelling mistake <${isClosing ? '/' : ''}${rawName}> — did you mean <${isClosing ? '/' : ''}${closest}>?`
          : `Unknown HTML tag <${isClosing ? '/' : ''}${rawName}> — check tag spelling`,
        hint: closest
          ? `Change <${isClosing ? '/' : ''}${rawName}> to <${isClosing ? '/' : ''}${closest}>.`
          : `Replace <${rawName}> with a valid HTML5 tag name.`,
        autoFixData: closest
          ? { type: 'html-tag-typo', from: rawName, to: closest, isClosing }
          : null
      });
      continue;
    }

    const isSelfClosing = rawTag.endsWith('/>') || VOID_HTML_TAGS.has(tagName);

    if (!isClosing) {
      // Unclosed attribute quote check
      const dQuotes = (attrs.match(/"/g) || []).length;
      const sQuotes = (attrs.match(/'/g) || []).length;
      if (dQuotes % 2 !== 0 || sQuotes % 2 !== 0) {
        syntaxMistakes.push({
          id: `attr-quote-${line}-${col}`,
          kind: 'attribute',
          severity: 'error',
          line,
          col,
          span: { start: Math.max(0, col - 1), end: Math.min(lineText.length, col + rawTag.length) },
          shortLabel: `Unclosed quote in <${tagName}>`,
          message: `Unclosed quote inside <${tagName}> attribute`,
          hint: `Close the attribute quote properly inside <${tagName}>.`
        });
      }

      if (!isSelfClosing) {
        stack.push({ tag: tagName, aliasTag: tagName, line, col, rawLen: rawTag.length });
      }
    } else {
      // Closing tag matching (also matches misspelled opening tags via aliasTag!)
      if (stack.length === 0) {
        syntaxMistakes.push({
          id: `tag-stray-close-${line}-${col}`,
          kind: 'tag',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, rawTag),
          shortLabel: `Extra </${tagName}>`,
          message: `Unexpected closing tag </${tagName}> with no matching opening tag`,
          hint: `Remove extra </${tagName}> or add the matching <${tagName}> opening tag.`
        });
      } else {
        const top = stack[stack.length - 1];
        if (top.tag === tagName || top.aliasTag === tagName) {
          stack.pop();
        } else {
          const foundIdx = stack
            .map((s) => (s.tag === tagName || s.aliasTag === tagName))
            .lastIndexOf(true);
          if (foundIdx === -1) {
            const expectedClose = top.aliasTag && top.aliasTag !== '__empty__' ? top.aliasTag : top.tag;
            syntaxMistakes.push({
              id: `tag-mismatch-${line}-${col}`,
              kind: 'tag',
              severity: 'error',
              line,
              col,
              span: findTokenSpanInLine(lineText, rawTag),
              shortLabel: `Wrong closing </${tagName}>`,
              message: `Mismatched closing tag </${tagName}> (expected </${expectedClose}>)`,
              hint: `Replace </${tagName}> with </${expectedClose}> so it closes the open tag cleanly.`,
              autoFixData: expectedClose && expectedClose !== '__empty__'
                ? { type: 'html-tag-typo', from: rawName, to: expectedClose, isClosing: true }
                : null
            });
          } else {
            while (stack.length - 1 > foundIdx) {
              const unclosed = stack.pop();
              if (unclosed.tag === '__empty__' || unclosed.tag !== unclosed.aliasTag) continue;
              const uLineText = lines[unclosed.line - 1] || '';
              syntaxMistakes.push({
                id: `tag-unclosed-${unclosed.line}-${unclosed.col}`,
                kind: 'tag',
                severity: 'error',
                line: unclosed.line,
                col: unclosed.col,
                span: findTokenSpanInLine(uLineText, `<${unclosed.tag}`),
                shortLabel: `Unclosed <${unclosed.tag}>`,
                message: `Unclosed <${unclosed.tag}> tag (missing </${unclosed.tag}> before </${tagName}>)`,
                hint: `Add the missing </${unclosed.tag}> closing tag or check nested closing tags.`
              });
            }
            stack.pop();
          }
        }
      }
    }
  }

  for (const leftover of stack) {
    if (leftover.tag === '__empty__' || leftover.tag !== leftover.aliasTag) continue;
    const uLineText = lines[leftover.line - 1] || '';
    syntaxMistakes.push({
      id: `tag-eof-${leftover.line}-${leftover.col}`,
      kind: 'tag',
      severity: 'error',
      line: leftover.line,
      col: leftover.col,
      span: findTokenSpanInLine(uLineText, `<${leftover.tag}`),
      shortLabel: `Missing </${leftover.tag}>`,
      message: `Missing closing </${leftover.tag}> tag`,
      hint: `Close <${leftover.tag}> with a matching </${leftover.tag}> tag.`
    });
  }

  return syntaxMistakes;
}

function splitCssDeclarationsCheckingSemicolons(cleanedBlock, blockOffset, lines, cssMistakes) {
  // Split normally on ';', and detect accidental newlines joining two `prop: val` statements missing ';'
  const rawParts = cleanedBlock.split(';');
  const results = [];
  let cursor = 0;

  for (const part of rawParts) {
    const partOffset = blockOffset + cursor;
    cursor += part.length + 1;

    // Check if an un-terminated newline inside `part` has a second CSS property missing ';' above it
    const subLines = part.split('\n');
    if (subLines.length > 1) {
      const propSegments = [];
      let currentBuf = '';
      let currentStart = partOffset;
      let runningOffset = partOffset;
      let parenDepth = 0;

      for (let i = 0; i < subLines.length; i += 1) {
        const segment = subLines[i];
        const segTrim = segment.trim();
        const openParens = (segment.match(/\(/g) || []).length;
        const closeParens = (segment.match(/\)/g) || []).length;
        const startsNewDecl =
          parenDepth === 0 &&
          currentBuf.trim().includes(':') &&
          !currentBuf.trim().endsWith(',') &&
          /^[a-zA-Z-]+\s*:/.test(segTrim);

        if (startsNewDecl) {
          const prevDeclClean = currentBuf.trim();
          const prevEndOffset = runningOffset - 1;
          const { line: prevLine, col: prevCol } = getLineColFromOffset(lines, Math.max(currentStart, prevEndOffset));
          const prevLineText = lines[prevLine - 1] || '';
          const prevPropName = prevDeclClean.split(':')[0].trim();
          cssMistakes.push({
            id: `css-semicolon-${prevLine}-${prevCol}`,
            kind: 'css',
            severity: 'error',
            line: prevLine,
            col: prevCol,
            span: findTokenSpanInLine(prevLineText, prevDeclClean.split('\n').pop()?.trim() || prevPropName),
            shortLabel: `Missing ; after "${prevPropName}"`,
            message: `Missing semicolon ";" at end of "${prevPropName}" declaration`,
            hint: `Add ";" at the end of Line ${prevLine} before the next CSS property.`,
            autoFixData: { type: 'css-semicolon', line: prevLine }
          });

          propSegments.push({ text: currentBuf, offset: currentStart });
          currentBuf = segment;
          currentStart = runningOffset;
        } else {
          currentBuf = currentBuf ? `${currentBuf}\n${segment}` : segment;
        }

        parenDepth = Math.max(0, parenDepth + openParens - closeParens);
        runningOffset += segment.length + 1;
      }
      propSegments.push({ text: currentBuf, offset: currentStart });
      results.push(...propSegments);
    } else {
      results.push({ text: part, offset: partOffset });
    }
  }

  return results;
}

function lintCssProperties(code, lines) {
  const cssMistakes = [];

  const checkDeclarations = (declBlock, blockOffset) => {
    const cleaned = declBlock.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));
    const parts = splitCssDeclarationsCheckingSemicolons(cleaned, blockOffset, lines, cssMistakes);

    for (const { text: part, offset: partOffset } of parts) {
      const trimmed = part.trim();
      if (!trimmed || trimmed.startsWith('@') || trimmed.includes('{') || trimmed.includes('}')) continue;

      const colonIdx = part.indexOf(':');
      if (colonIdx === -1) {
        const nonWsIdx = Math.max(0, part.search(/\S/));
        const { line, col } = getLineColFromOffset(lines, partOffset + nonWsIdx);
        const lineText = lines[line - 1] || '';
        cssMistakes.push({
          id: `css-colon-${line}-${col}`,
          kind: 'css',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, trimmed),
          shortLabel: `Missing ":" in "${trimmed}"`,
          message: `Invalid CSS syntax "${trimmed}" — missing colon (property: value;)`,
          hint: 'Write CSS rules using "property: value;" syntax.'
        });
        continue;
      }

      const rawProp = part.slice(0, colonIdx);
      const rawTrimmedProp = rawProp.trim();
      const prop = rawTrimmedProp.toLowerCase();
      const val = part.slice(colonIdx + 1).trim();
      const propOffset = partOffset + Math.max(0, rawProp.search(/\S|$/));
      const { line, col } = getLineColFromOffset(lines, propOffset);
      const lineText = lines[line - 1] || '';

      if (!prop || prop.startsWith('--')) continue;

      if (!KNOWN_CSS_PROPERTIES.has(prop)) {
        const closestProp = findClosestMatch(prop, KNOWN_CSS_PROPERTIES, 3);
        // Never report background-color / background / text color related errors
        if (closestProp === 'color' || closestProp === 'background-color' || closestProp === 'background') {
          continue;
        }
        cssMistakes.push({
          id: `css-prop-${line}-${prop}`,
          kind: 'css',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, rawTrimmedProp),
          shortLabel: closestProp ? `"${rawTrimmedProp}" → "${closestProp}"` : `Unknown "${prop}"`,
          message: closestProp
            ? `CSS property spelling mistake "${rawTrimmedProp}" — did you mean "${closestProp}"?`
            : `Unknown CSS property "${rawTrimmedProp}" — check property name`,
          hint: closestProp
            ? `Rename "${rawTrimmedProp}" to "${closestProp}".`
            : `Replace "${rawTrimmedProp}" with a valid CSS property.`,
          autoFixData: closestProp ? { type: 'css-prop-typo', from: rawTrimmedProp, to: closestProp } : null
        });
      } else if (!val) {
        if (prop === 'color' || prop === 'background-color' || prop === 'background') {
          continue;
        }
        cssMistakes.push({
          id: `css-empty-${line}-${prop}`,
          kind: 'css',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, rawTrimmedProp),
          shortLabel: `Empty "${prop}"`,
          message: `Missing CSS value for "${prop}:" — enter a value before ";"`,
          hint: `Provide a value after "${prop}:" (for example, check the Target Design).`
        });
      }
    }
  };

  // Preserve offsets while ignoring HTML comments (<!-- ... -->)
  const htmlClean = code.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));

  // 1) Scan <style> blocks even if closing </style> was misspelled or omitted
  const styleBlockRegex = /<style\b[^>]*>([\s\S]*?)(?:<\/style\s*>|(?=<\/\s*head\b|<\s*body\b)|$)/gi;
  let styleMatch;
  while ((styleMatch = styleBlockRegex.exec(htmlClean)) !== null) {
    const cssText = styleMatch[1];
    const cssStartOffset = styleMatch.index + styleMatch[0].indexOf(cssText);
    const cssClean = cssText.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));

    // Nested-aware CSS brace scanner (handles @media { .card { ... } } cleanly!)
    const braceStack = [];
    for (let i = 0; i < cssClean.length; i += 1) {
      const ch = cssClean[i];
      if (ch === '{') {
        braceStack.push(i);
      } else if (ch === '}') {
        if (braceStack.length === 0) {
          const { line, col } = getLineColFromOffset(lines, cssStartOffset + i);
          cssMistakes.push({
            id: `css-brace-${line}-${col}`,
            kind: 'css',
            severity: 'error',
            line,
            col,
            span: { start: Math.max(0, col - 1), end: col },
            shortLabel: 'Extra closing "}"',
            message: 'Unexpected closing brace "}" in <style>',
            hint: 'Remove this extra "}" or add the opening selector brace "{" above.'
          });
        } else {
          const openIdx = braceStack.pop();
          const inner = cssClean.slice(openIdx + 1, i);
          // Skip outer at-rule wrapper (@media) itself so inner selectors are checked once
          if (!inner.includes('{')) {
            checkDeclarations(inner, cssStartOffset + openIdx + 1);
          }
        }
      }
    }

    if (braceStack.length > 0) {
      const unclosedIdx = braceStack[braceStack.length - 1];
      const { line, col } = getLineColFromOffset(lines, cssStartOffset + unclosedIdx);
      cssMistakes.push({
        id: `css-open-brace-${line}-${col}`,
        kind: 'css',
        severity: 'error',
        line,
        col,
        span: { start: Math.max(0, col - 1), end: col },
        shortLabel: 'Missing closing "}"',
        message: `Unclosed CSS block "{" on Line ${line} — add a matching closing "}" brace`,
        hint: 'Add "}" at the end of this CSS selector rule.'
      });
      // Still lint inner declarations even while "}" is missing!
      const fallbackInner = cssClean.slice(unclosedIdx + 1);
      if (!fallbackInner.includes('{')) {
        checkDeclarations(fallbackInner, cssStartOffset + unclosedIdx + 1);
      }
    }
  }

  // 2) Scan inline style="..." attributes
  const inlineStyleRegex = /style\s*=\s*(["'])([\s\S]*?)\1/gi;
  let inlineMatch;
  while ((inlineMatch = inlineStyleRegex.exec(htmlClean)) !== null) {
    const val = inlineMatch[2];
    const valStart = inlineMatch.index + inlineMatch[0].indexOf(val);
    checkDeclarations(val, valStart);
  }

  return cssMistakes;
}

function findFallbackContentLine(lines, usedLines) {
  let bodyLine = null;
  let firstContentLine = null;
  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();
    if (!trimmed || /^<!doctype\b/i.test(trimmed) || isCommentOnlyLine(trimmed)) continue;
    const lineNum = i + 1;
    if (/^<body\b/i.test(trimmed) && bodyLine === null) {
      bodyLine = lineNum;
    }
    if (
      firstContentLine === null &&
      !/^<\/?(?:html|head|meta|title|link)\b/i.test(trimmed)
    ) {
      firstContentLine = lineNum;
    }
    if (!usedLines.has(lineNum) && firstContentLine !== null && lineNum >= firstContentLine) {
      return lineNum;
    }
  }
  return bodyLine || firstContentLine || Math.min(2, Math.max(1, lines.length));
}

export function analyzeCodeMistakes(code = '', template = {}, ruleResults = []) {
  const source = String(code || '');
  const lines = source.split('\n');
  const starterLines = String(template?.starterCode || '').split('\n');
  const category = String(template?.category || 'HTML').toUpperCase();

  const mistakes = [];
  const selectorSet = new Set();
  const usedLines = new Set();

  // 1) Rule-driven target mistakes (from unfixed expectedRules -> highlighted directly in editor + bottom preview)
  for (const rule of ruleResults || []) {
    if (rule.passed) continue;
    const kind = classifyRuleKind(rule, category);
    const located = findRuleLinesInCode(rule, lines, starterLines, usedLines);
    const targetLine = located.line || findFallbackContentLine(lines, usedLines);
    usedLines.add(targetLine);

    for (const sel of located.selectors) {
      selectorSet.add(sel);
    }

    mistakes.push({
      id: rule.id || `rule-${mistakes.length}`,
      kind,
      severity: 'rule',
      line: targetLine,
      col: located.span ? located.span.start + 1 : 1,
      span: located.span,
      shortLabel: rule.shortLabel || rule.description,
      message: rule.description || rule.hint || 'Fix this requirement to match the Target Design',
      hint: rule.hint || ''
    });
  }

  // 2) Structural HTML tag/attribute syntax errors (missing tag names, spelling typos, unclosed tags)
  const htmlSyntax = lintHtmlStructure(source, lines);
  for (const item of htmlSyntax) {
    const duplicateOnLine = mistakes.some(
      (m) => m.line === item.line && m.kind === item.kind && m.severity === 'error' && m.message === item.message
    );
    if (!duplicateOnLine) {
      mistakes.push(item);
    }
  }

  // 3) Live CSS property, semicolon, and color/background-color syntax errors
  const cssSyntax = lintCssProperties(source, lines);
  for (const item of cssSyntax) {
    const duplicateOnLine = mistakes.some(
      (m) => m.line === item.line && m.kind === 'css' && m.message === item.message
    );
    if (!duplicateOnLine) {
      mistakes.push(item);
    }
  }

  mistakes.sort((a, b) => a.line - b.line || a.col - b.col);

  const lineMap = {};
  const counts = { total: mistakes.length, tag: 0, css: 0, attribute: 0, class: 0 };

  for (const m of mistakes) {
    counts[m.kind] = (counts[m.kind] || 0) + 1;
    if (!lineMap[m.line]) {
      lineMap[m.line] = [];
    }
    lineMap[m.line].push(m);
  }

  return {
    mistakes,
    lineMap,
    previewSelectors: Array.from(selectorSet),
    counts
  };
}

function describeVisualImpact(mistake, lineSnippet) {
  const combined = `${mistake?.message || ''} ${mistake?.hint || ''} ${lineSnippet || ''}`.toLowerCase();
  if (/display\s*:\s*block/.test(lineSnippet?.toLowerCase() || '') && /flex|row|nav|hero/.test(combined)) {
    return 'Currently uses display: block on this line, so child elements stack vertically instead of lining up horizontally like the Top Target.';
  }
  if (/display\s*:\s*block/.test(lineSnippet?.toLowerCase() || '') && /grid/.test(combined)) {
    return 'Currently uses display: block instead of CSS Grid tracks, causing cards to collapse into one vertical column.';
  }
  if (/font-family:\s*serif/i.test(lineSnippet || '')) {
    return 'Typography on this line falls back to serif instead of matching the Top Target sans-serif Google Font.';
  }
  if (/top:\s*10px/i.test(lineSnippet || '')) {
    return 'Modal coordinates are pinned near top-left (10px) on this line instead of centered with top: 50%; left: 50% and translate(-50%, -50%).';
  }
  if (colspan4Or5Or2(lineSnippet)) {
    return 'Summary column colspan value does not match the 3-column table width, misaligning the row against the Target Design.';
  }
  if (/boder-radius|text-decoraton|pading|disply|tranform|transiton/i.test(lineSnippet || '')) {
    return 'CSS property name has a spelling mistake on this line, so the browser ignores the entire style rule!';
  }
  if (/<>/i.test(lineSnippet || '')) {
    return 'An HTML tag name was left blank (<>...</>), so the browser renders plain text instead of a styled table header cell.';
  }
  if (mistake?.severity === 'error') {
    return mistake.message;
  }
  if (mistake?.kind === 'tag') {
    return `This line uses wrong, misspelled, or missing HTML tags (${mistake.message}), making this section look different from the Target Design.`;
  }
  if (mistake?.kind === 'attribute') {
    return `Missing or incorrect HTML attribute on this line (${mistake.message}), changing control behavior/appearance from the Target Design.`;
  }
  if (mistake?.kind === 'class') {
    return `Missing or wrong Bootstrap layout class on this line (${mistake.message}), causing a layout mismatch against the Target Design.`;
  }
  return `CSS property or layout mismatch on this line (${mistake?.message || 'review styles'}), causing visual differences from the Target Design.`;
}

function colspan4Or5Or2(snippet = '') {
  return /colspan=["']?(?:2|4|5)\b/i.test(snippet || '');
}

export function buildLocalLineAssistance(code = '', template = {}, analysis = null, question = '') {
  const source = String(code || '');
  const lines = source.split('\n');
  const mistakes = Array.isArray(analysis?.mistakes) ? analysis.mistakes : [];

  const lineGuides = mistakes.map((m) => {
    const lineNum = Math.max(1, Math.min(lines.length || 1, Number(m.line) || 1));
    const snippet = (lines[lineNum - 1] || '').trim() || `Line ${lineNum}`;
    const mistakeType =
      m.kind === 'css'
        ? 'CSS Property'
        : m.kind === 'tag'
          ? 'Tag Mistake'
          : m.kind === 'attribute'
            ? 'HTML Attribute'
            : 'Bootstrap Class';

    return {
      ruleId: m.id,
      line: lineNum,
      kind: m.kind,
      mistakeType,
      brokenCodeSnippet: snippet,
      whatIsWrong: describeVisualImpact(m, snippet),
      howToFix: m.hint || m.message || `Inspect Line ${lineNum} and align it with the Target Design.`
    };
  });

  const clean = lineGuides.length === 0;
  let questionAnswer = '';
  const qClean = String(question || '').trim();
  if (qClean) {
    if (clean) {
      questionAnswer = 'All lines look good and match the Target Design checks. Click Check Code to finish.';
    } else {
      const explicitLineMatch = qClean.match(/(?:line|ln)\s*#?\s*(\d+)/i);
      const explicitNum = explicitLineMatch ? Number(explicitLineMatch[1]) : null;
      const qWords = qClean.toLowerCase().split(/\s+/).filter((w) => w.length >= 3);
      const matchedGuide =
        (explicitNum && lineGuides.find((g) => g.line === explicitNum)) ||
        lineGuides.find((g) =>
          qWords.some((w) =>
            `${g.brokenCodeSnippet} ${g.whatIsWrong} ${g.howToFix}`.toLowerCase().includes(w)
          )
        ) ||
        lineGuides[0];

      questionAnswer = `Look at Line ${matchedGuide.line} (${matchedGuide.mistakeType}): ${matchedGuide.whatIsWrong} Fix: ${matchedGuide.howToFix}`;
    }
  }

  return {
    sourceEngine: 'analyzer',
    overallSummary: clean
      ? 'No mistakes remaining — your code matches all expected HTML tags, attributes, and CSS properties.'
      : `Found ${lineGuides.length} mistake(s) to fix so your Live Preview matches the Target Design.`,
    visualMismatchReason:
      clean
        ? 'Your Live Preview matches the Target Design.'
        : template?.objective || 'Compare Live Preview against the Target Design, then fix each highlighted line.',
    lineGuides,
    questionAnswer
  };
}

function escapeRegExp(str) {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractCssRuleBlock(styleBody, selector) {
  const regex = new RegExp(`([ \\t]*)${escapeRegExp(selector)}\\s*\\{[^{}]*\\}`, 'i');
  const match = styleBody.match(regex);
  return match ? { full: match[0], indent: match[1] || '      ', index: match.index } : null;
}

function syncCssSelectorsFromTarget(code, targetHtml, selectors) {
  const codeStyleMatch = code.match(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/i);
  const targetStyleMatch = targetHtml.match(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/i);
  if (!codeStyleMatch || !targetStyleMatch) return code;

  let nextStyleBody = codeStyleMatch[2];
  const targetStyleBody = targetStyleMatch[2];

  for (const selector of selectors) {
    const targetBlock = extractCssRuleBlock(targetStyleBody, selector);
    if (!targetBlock) continue;

    const currentBlock = extractCssRuleBlock(nextStyleBody, selector);
    if (currentBlock) {
      nextStyleBody =
        nextStyleBody.slice(0, currentBlock.index) +
        targetBlock.full +
        nextStyleBody.slice(currentBlock.index + currentBlock.full.length);
    } else {
      const baseSelector = selector.split(':')[0];
      const baseBlock = baseSelector !== selector ? extractCssRuleBlock(nextStyleBody, baseSelector) : null;
      if (baseBlock) {
        const insertAt = baseBlock.index + baseBlock.full.length;
        nextStyleBody =
          nextStyleBody.slice(0, insertAt) + '\n' + targetBlock.full + nextStyleBody.slice(insertAt);
      } else {
        nextStyleBody = nextStyleBody.replace(/\s*$/, `\n${targetBlock.full}\n    `);
      }
    }
  }

  return code.replace(codeStyleMatch[0], `${codeStyleMatch[1]}${nextStyleBody}${codeStyleMatch[3]}`);
}

function extractBodyContent(html) {
  const match = String(html || '').match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  return match ? match[1] : String(html || '');
}

function replaceBodyContent(code, nextBodyInner) {
  const match = String(code || '').match(/(<body\b[^>]*>)([\s\S]*?)(<\/body>)/i);
  if (match) {
    return code.replace(match[0], `${match[1]}${nextBodyInner}${match[3]}`);
  }
  return nextBodyInner;
}

function applySyntaxLineAutoFix(code, mistake) {
  const auto = mistake?.autoFixData;
  if (!auto) return null;
  const lines = String(code || '').split('\n');
  const idx = Math.max(0, Math.min(lines.length - 1, (Number(mistake.line) || 1) - 1));
  const line = lines[idx];
  if (line === undefined) return null;

  let nextLine = line;
  if (auto.type === 'html-tag-typo' && auto.from && auto.to) {
    const prefix = auto.isClosing ? '<\\/' : '<';
    nextLine = line.replace(new RegExp(`${prefix}${escapeRegExp(auto.from)}(?=[\\s>/]|$)`, 'i'), `${auto.isClosing ? '</' : '<'}${auto.to}`);
  } else if (auto.type === 'css-prop-typo' && auto.from && auto.to) {
    nextLine = line.replace(new RegExp(`\\b${escapeRegExp(auto.from)}(?=\\s*:)`, 'i'), auto.to);
  } else if (auto.type === 'css-color-hex-hash' && auto.from && auto.to) {
    nextLine = line.replace(new RegExp(`(:\\s*)${escapeRegExp(auto.from)}\\b`, 'i'), `$1${auto.to}`);
  } else if (auto.type === 'css-color-typo' && auto.from && auto.to) {
    nextLine = line.replace(new RegExp(`(:\\s*)${escapeRegExp(auto.from)}\\b`, 'i'), `$1${auto.to}`);
  } else if (auto.type === 'css-semicolon') {
    if (!line.trimEnd().endsWith(';')) {
      nextLine = `${line.trimEnd()};`;
    }
  }

  if (nextLine === line) return null;
  lines[idx] = nextLine;
  return lines.join('\n');
}

function applyTargetedRuleFix(code, rule, targetHtml) {
  const id = String(rule?.id || '');
  let next = code;

  if (id === 'tbl-basic-tag-fix') {
    next = next.replace(/<tble\b/gi, '<table').replace(/<\/tble\s*>/gi, '</table>');
    next = next.replace(/<\/(?:trr|dev)\s*>/gi, '</tr>');
    return next;
  }

  if (id === 'tbl-basic-headers') {
    next = next.replace(/<>([\s\S]*?)<\/>/g, '<th>$1</th>');
    const firstRowRegex = /(<t(?:able|ble)\b[^>]*>(?:\s*<thead\b[^>]*>)?\s*<tr\b[^>]*>)([\s\S]*?)(<\/tr>)/i;
    next = next.replace(firstRowRegex, (_, open, cells, close) =>
      `${open}${cells.replace(/<td(\b[^>]*)>([\s\S]*?)<\/td>/gi, '<th$1>$2</th>')}${close}`
    );
    if (!/<thead\b/i.test(next) || !/<tbody\b/i.test(next)) {
      next = next.replace(/(<table\b[^>]*>)([\s\S]*?)(<\/table>)/i, (full, open, inner, close) => {
        if (/<thead\b/i.test(inner) && /<tbody\b/i.test(inner)) return full;
        const rows = inner.match(/<tr\b[\s\S]*?<\/tr>/gi);
        if (!rows || rows.length < 2) return full;
        const indentMatch = inner.match(/\n([ \t]*)<tr/i);
        const indent = indentMatch ? indentMatch[1] : '      ';
        const headRow = rows[0].replace(/\n/g, '\n  ');
        const bodyRows = rows.slice(1).map((r) => r.replace(/\n/g, '\n  ')).join(`\n${indent}  `);
        return `${open}\n${indent}<thead>\n${indent}  ${headRow}\n${indent}</thead>\n${indent}<tbody>\n${indent}  ${bodyRows}\n${indent}</tbody>\n${indent.slice(2)}${close}`;
      });
    }
    return next;
  }

  if (id === 'tbl-basic-border') {
    return next.replace(/<t(?:able|ble)\b(?![^>]*\bborder=)([^>]*)>/i, '<table border="1" cellpadding="8" cellspacing="0"$1>');
  }

  if (id === 'tbl-basic-thead-tbody') {
    if (/<thead\b/i.test(next) && /<tbody\b/i.test(next)) return next;
    return next.replace(/(<table\b[^>]*>)([\s\S]*?)(<\/table>)/i, (full, open, inner, close) => {
      if (/<thead\b/i.test(inner) && /<tbody\b/i.test(inner)) return full;
      const rows = inner.match(/<tr\b[\s\S]*?<\/tr>/gi);
      if (!rows || rows.length < 2) return full;
      const indentMatch = inner.match(/\n([ \t]*)<tr/i);
      const indent = indentMatch ? indentMatch[1] : '      ';
      const headRow = rows[0].replace(/\n/g, '\n  ');
      const bodyRows = rows.slice(1).map((r) => r.replace(/\n/g, '\n  ')).join(`\n${indent}  `);
      return `${open}\n${indent}<thead>\n${indent}  ${headRow}\n${indent}</thead>\n${indent}<tbody>\n${indent}  ${bodyRows}\n${indent}</tbody>\n${indent.slice(2)}${close}`;
    });
  }

  if (id === 'tbl-basic-th') {
    const scopeRegex = /(<thead\b[^>]*>[\s\S]*?<\/thead>)|(<table\b[^>]*>[\s\S]*?<tr\b[^>]*>[\s\S]*?<\/tr>)/i;
    return next.replace(scopeRegex, (segment) =>
      segment.replace(/<td(\b[^>]*)>([\s\S]*?)<\/td>/gi, '<th$1>$2</th>')
    );
  }

  if (id === 'tbl-med-caption-border') {
    next = next.replace(/<table\b(?![^>]*\bborder=)([^>]*)>/i, '<table border="1"$1>');
    next = next.replace(
      /<div[^>]*>\s*(<strong>Quarterly Revenue Summary<\/strong>)\s*<\/div>/i,
      '<caption>$1</caption>'
    );
    return next;
  }

  if (id === 'tbl-med-scope-col') {
    if (!/<thead\b/i.test(next)) {
      next = next.replace(/(<caption\b[\s\S]*?<\/caption>\s*)(<tr\b[\s\S]*?<\/tr>)/i, (_, cap, tr) => {
        const indentedTr = tr.replace(/\n/g, '\n  ');
        return `${cap}<thead>\n        ${indentedTr}\n      </thead>`;
      });
    }
    return next.replace(/<thead\b[^>]*>[\s\S]*?<\/thead>/i, (headBlock) =>
      headBlock.replace(/<th\b(?![^>]*\bscope=)([^>]*)>/gi, '<th scope="col"$1>')
    );
  }

  if (id === 'tbl-med-colspan-3') {
    next = next.replace(/colspan=["'](?:5|4)["']/gi, 'colspan="3"');
    if (!/<tbody\b/i.test(next)) {
      next = next.replace(/(<\/thead>\s*)([\s\S]*?)(\s*<\/table>)/i, (_, headEnd, bodyPart, tblEnd) => {
        const indented = bodyPart.trim().replace(/\n/g, '\n  ');
        return `${headEnd}\n      <tbody>\n        ${indented}\n      </tbody>${tblEnd}`;
      });
      if (!/<tbody\b/i.test(next)) {
        next = next.replace(/(<tr\b[\s\S]*?<\/tr>\s*)([\s\S]*?)(\s*<\/table>)/i, (_, firstTr, rest, tblEnd) => {
          const indented = rest.trim().replace(/\n/g, '\n  ');
          return `${firstTr}\n      <tbody>\n        ${indented}\n      </tbody>${tblEnd}`;
        });
      }
    }
    return next;
  }

  if (id === 'tbl-hard-rowspan') {
    return next.replace(/<td>\s*<strong>Frontend<\/strong>\s*<\/td>/i, '<td rowspan="2"><strong>Frontend</strong></td>');
  }

  if (id === 'tbl-hard-scope-attrs') {
    next = next.replace(/<thead\b[^>]*>[\s\S]*?<\/thead>/i, (headBlock) =>
      headBlock.replace(/<th\b(?![^>]*\bscope=)([^>]*)>/gi, '<th scope="col"$1>')
    );
    next = next.replace(
      /<td>\s*((?:HTML Tables &amp; Forms|CSS Flex &amp; Transform|Bootstrap Grid))\s*<\/td>/gi,
      '<th scope="row">$1</th>'
    );
    return next;
  }

  if (id === 'tbl-hard-tfoot') {
    next = next.replace(/<\/tbdy\s*>/gi, '</tbody>');
    next = next.replace(/colspan=["']2["']/gi, 'colspan="3"');
    if (!/<tfoot\b/i.test(next)) {
      next = next.replace(/(<\/tbody>\s*)(<tr\b[\s\S]*?Total Curated Practice Labs[\s\S]*?<\/tr>)(\s*<\/table>)/i, (_, bEnd, tr, tEnd) => {
        const indented = tr.trim().replace(/\n/g, '\n  ');
        return `${bEnd}\n      <tfoot>\n        ${indented}\n      </tfoot>${tEnd}`;
      });
    }
    return next;
  }

  if (id === 'frm-basic-tags' || id === 'frm-basic-form-btn') {
    next = next.replace(/<frm\b/gi, '<form').replace(/<\/frm\s*>/gi, '</form>');
    next = next.replace(/<buton\b/gi, '<button').replace(/<\/buton\s*>/gi, '</button>');
    next = next.replace(/<div\s+id=["']signup-box["']\s*>/i, '<form action="/login" method="POST">');
    next = next.replace(/<div\s+id=["']submit-action["']\s*>([\s\S]*?)<\/div>(\s*)<\/div>/i, '<button type="submit">$1</button>$2</form>');
    next = next.replace(/<button(?![^>]*\btype=)([^>]*)>/i, '<button type="submit"$1>');
    return next;
  }

  if (id === 'frm-basic-labels' || id === 'frm-basic-labels-types') {
    next = next.replace(/<lable\b/gi, '<label').replace(/<\/lable\s*>/gi, '</label>');
    next = next.replace(/<label>(\s*Work Email:\s*)<\/label>/i, '<label for="user-email">$1</label>');
    next = next.replace(/<label>(\s*Password:\s*)<\/label>/i, '<label for="user-pass">$1</label>');
    next = next.replace(/<input(?![^>]*\bid=)([^>]*placeholder=["']dev@studio\.com["'][^>]*)\/>/i, '<input id="user-email"$1/>');
    next = next.replace(/<input(?![^>]*\bid=)([^>]*placeholder=["']••••••••["'][^>]*)\/>/i, '<input id="user-pass"$1/>');
    if (id === 'frm-basic-labels') return next;
  }

  if (id === 'frm-basic-types-names' || id === 'frm-basic-labels-types') {
    next = next.replace(
      /<input([^>]*placeholder=["']dev@studio\.com["'][^>]*)\/>/i,
      (full, attrs) => {
        if (/type=["']email["']/i.test(attrs) && /name=["']email["']/i.test(attrs)) return full;
        const cleanAttrs = attrs
          .replace(/\bname=["'][^"']*["']\s*/gi, '')
          .replace(/\btype=["'][^"']*["']\s*/gi, '')
          .replace(/\brequired\b\s*/gi, '')
          .trim();
        return `<input ${cleanAttrs ? cleanAttrs + ' ' : ''}name="email" type="email" required />`;
      }
    );
    next = next.replace(
      /<input([^>]*placeholder=["']••••••••["'][^>]*)\/>/i,
      (full, attrs) => {
        if (/type=["']password["']/i.test(attrs) && /name=["']password["']/i.test(attrs)) return full;
        const cleanAttrs = attrs
          .replace(/\bname=["'][^"']*["']\s*/gi, '')
          .replace(/\btype=["'][^"']*["']\s*/gi, '')
          .replace(/\brequired\b\s*/gi, '')
          .trim();
        return `<input ${cleanAttrs ? cleanAttrs + ' ' : ''}name="password" type="password" required />`;
      }
    );
    return next;
  }

  if (id === 'frm-med-select') {
    const targetSelect = targetHtml.match(/<select\b[^>]*\bid=["']track["'][\s\S]*?<\/select>/i);
    if (targetSelect) {
      return next.replace(/<div\s+id=["']track-list["'][\s\S]*?<\/div>/i, targetSelect[0]);
    }
    return next;
  }

  if (id === 'frm-med-radios') {
    return next.replace(/name=["']lvl-\d+["']/gi, 'name="level"');
  }

  if (id === 'frm-med-textarea-btn') {
    const targetTextarea = targetHtml.match(/<textarea\b[^>]*\bid=["']goal-box["'][\s\S]*?<\/textarea>/i);
    if (targetTextarea) {
      next = next.replace(/<input[^>]*\bid=["']goal-box["'][^>]*\/?>/i, targetTextarea[0]);
    }
    next = next.replace(/<buton\b/gi, '<button').replace(/<\/buton\s*>/gi, '</button>');
    next = next.replace(/<button(?![^>]*\btype=)([^>]*)>/i, '<button type="submit"$1>');
    return next;
  }

  if (id === 'frm-hard-fieldset') {
    next = next.replace(
      /<div\s+id=["']group-(?:attendee|schedule)["']\s*>\s*<div>\s*<strong>([\s\S]*?)<\/strong>\s*<\/div>([\s\S]*?)<\/div>/gi,
      '<fieldset>\n        <legend>$1</legend>$2</fieldset>'
    );
    return next;
  }

  if (id === 'frm-hard-datalist') {
    next = next.replace(
      /<input\s+id=["']phone-num["'][^>]*\/>/i,
      '<input id="phone-num" name="phone" type="tel" pattern="[0-9]{10}" required placeholder="9876543210" />'
    );
    next = next.replace(/list=["']city-mismatch["']/gi, 'list="cities"');
    return next;
  }

  if (id === 'frm-hard-date-number-reset') {
    next = next.replace(
      /<input\s+id=["']session-date["'][^>]*type=["'][^"']*["']([^>]*)\/>/i,
      '<input id="session-date" name="date" type="date" required />'
    );
    next = next.replace(
      /<input\s+id=["']seat-count["'][^>]*\/>/i,
      '<input id="seat-count" name="seats" type="number" min="1" max="5" value="2" required />'
    );
    next = next.replace(
      /<button\s+type=["']button["']([^>]*)>(\s*Clear Form\s*)<\/button>/i,
      '<button type="reset"$1>$2</button>'
    );
    return next;
  }

  if (id === 'bs-basic-cdn' || id === 'bs-basic-head-cdn') {
    next = next.replace(/<lin\b/gi, '<link');
    if (/<link[^>]*bootstrap/i.test(next)) return next;
    const cdnMatch = targetHtml.match(/<link[^>]*bootstrap[^>]*>/i);
    const cdnTag = cdnMatch
      ? cdnMatch[0]
      : '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />';
    return next.replace(/(\s*)<\/head>/i, `\n    ${cdnTag}$1</head>`);
  }

  if (id === 'bs-basic-row-fluid') {
    next = next.replace(
      /class=["'](?:bg-dark text-white|bg-danger text-dark|bg-danger text-white) p-3 rounded-3 mb-3["']/i,
      'class="container-fluid bg-dark text-white p-3 rounded-3 mb-3"'
    );
    next = next.replace(/(<div\s+class=["']container p-0["']>\s*)<div\s+class=["']mb-3["']>/i, '$1<div class="row g-3">');
    return next;
  }

  if (id === 'bs-basic-col4') {
    next = next.replace(
      /<div>(\s*<div\s+class=["']card p-3 border-0 shadow-sm h-100[^"']*["']>)/gi,
      (_, innerCard) => `<div class="col-md-4">${innerCard.replace(' mb-2', '')}`
    );
    next = next.replace(/class=["']badge bg-secondary([^"']*)["']/i, 'class="badge bg-primary$1"');
    return next;
  }

  if (id === 'bs-med-kpi-grid') {
    next = next.replace(
      /(<div\s+class=["']container-fluid p-0["']>\s*)<div\s+class=["']mb-3["']>/i,
      '$1<div class="row g-3 mb-3">'
    );
    next = next.replace(
      /(?:<div\s+class=["']mb-2["']>|<div>)(\s*<div\s+class=["']p-3 bg-white border rounded-3["']>)/gi,
      '<div class="col-6 col-md-3">$1'
    );
    return next;
  }

  if (id === 'bs-med-split-row') {
    next = next.replace(
      /(<\/div>(?:\s*<!--[\s\S]*?-->)*\s*)<div>(\s*<div(?:\s+class=["']mb-2["'])?>\s*<div\s+class=["']p-3 bg-(?:dark|danger))/i,
      '$1<div class="row g-3">$2'
    );
    next = next.replace(
      /<div(?:\s+class=["']mb-2["'])?>(\s*<div\s+class=["']p-3 bg-(?:dark|danger) text-white rounded-3 h-100["']>)/i,
      (_, inner) => `<div class="col-12 col-md-8 col-lg-9">${inner.replace('bg-danger', 'bg-dark')}`
    );
    next = next.replace(
      /<div>(\s*<div\s+class=["']p-3 bg-light border rounded-3 h-100["']>)/i,
      '<div class="col-12 col-md-4 col-lg-3">$1'
    );
    return next;
  }

  if (id === 'bs-hard-order') {
    next = next.replace(/class=["']col-md-4["']/i, 'class="col-md-4 order-md-2"');
    next = next.replace(/class=["']col-md-8["']/i, 'class="col-md-8 order-md-1"');
    return next;
  }

  if (id === 'bs-hard-nested-rowcols') {
    return next.replace(
      /(<h6[^>]*>Nested Grid Matrix[^<]*<\/h6>\s*)<div>/i,
      '$1<div class="row row-cols-2 g-2">'
    );
  }

  if (id === 'bs-hard-offset') {
    next = next.replace(/class=["']col-md-6["']/i, 'class="col-md-8 offset-md-2"');
    next = next.replace(/bg-secondary text-dark/gi, 'bg-dark text-white');
    return next;
  }

  if (id === 'bs-offc-expand') {
    return next.replace(
      /<nav\s+class=["']navbar navbar-dark/i,
      '<nav class="navbar navbar-expand-md navbar-dark'
    );
  }

  if (id === 'bs-offc-toggle') {
    return next.replace(
      /data-bs-togle=["']offcnvas["']/gi,
      'data-bs-toggle="offcanvas"'
    );
  }

  if (id === 'bs-offc-drawer') {
    return next.replace(
      /class=["']d-none text-bg-dark["']/i,
      'class="offcanvas offcanvas-end text-bg-dark"'
    );
  }

  // CSS Rules (Flex & Transform + custom templates with <style>)
  const selectorSet = new Set();
  const ruleText = `${rule?.description || ''} ${rule?.hint || ''} ${rule?.pattern || ''} ${(rule?.allPatterns || []).join(' ')}`;
  const matches = ruleText.match(/\.[a-zA-Z][a-zA-Z0-9_-]*(?::[a-zA-Z-]+)?/g) || [];
  for (const rawSel of matches) {
    const cleanSel = rawSel.replace(/\\/g, '');
    if (!/^\.(?:com|css|js|html|min)$/i.test(cleanSel)) {
      selectorSet.add(cleanSel);
    }
  }
  if (/hover/i.test(ruleText)) {
    for (const sel of Array.from(selectorSet)) {
      if (!sel.includes(':hover')) selectorSet.add(`${sel}:hover`);
    }
  }
  if (selectorSet.size > 0) {
    return syncCssSelectorsFromTarget(next, targetHtml, Array.from(selectorSet));
  }

  return next;
}

export function applyAutoFixForMistake(code = '', targetMistakeOrLine = {}, template = {}, ruleResults = []) {
  const source = String(code || '');
  const targetHtml = String(template?.errorlessHtml || template?.targetHtml || '');
  if (!targetHtml) {
    return { fixed: false, code: source, reason: 'No reference template available for auto-fix.' };
  }

  const analysis = analyzeCodeMistakes(source, template, ruleResults);
  const targetLine = Number(targetMistakeOrLine?.line) || null;
  const unpassedRules = (ruleResults || []).filter((r) => !r.passed);
  const explicitRule =
    unpassedRules.find(
      (r) => r.id && (r.id === targetMistakeOrLine?.ruleId || r.id === targetMistakeOrLine?.id)
    ) || null;

  // 1) Try direct syntax / typo auto-fix first ONLY when not explicitly fixing a multi-part rule ID
  const syntaxMistake = !explicitRule
    ? analysis.mistakes.find(
        (m) =>
          m.autoFixData &&
          ((targetMistakeOrLine?.ruleId && m.id === targetMistakeOrLine.ruleId) ||
            (targetMistakeOrLine?.id && m.id === targetMistakeOrLine.id) ||
            (targetLine && m.line === targetLine))
      ) || null
    : null;

  if (syntaxMistake) {
    const directPatched = applySyntaxLineAutoFix(source, syntaxMistake);
    if (directPatched && directPatched !== source) {
      return {
        fixed: true,
        code: directPatched,
        summary: `Auto-fixed Line ${syntaxMistake.line}: ${syntaxMistake.shortLabel || syntaxMistake.message}`
      };
    }
  }

  let matchedRule =
    explicitRule ||
    unpassedRules.find((r) => {
      const m = analysis.mistakes.find((item) => item.id === r.id);
      return m && targetLine && m.line === targetLine;
    }) ||
    unpassedRules.find((r) => targetMistakeOrLine?.howToFix && r.hint === targetMistakeOrLine.howToFix);

  if (!matchedRule && targetLine) {
    // Check if targetLine sits inside a CSS selector block in <style>
    const lines = source.split('\n');
    const styleStartLine = lines.findIndex((l) => /<style\b/i.test(l));
    const styleEndLine = lines.findIndex((l) => /<\/(?:style|styel|styl)>/i.test(l));
    if (styleStartLine !== -1 && (styleEndLine === -1 || targetLine < styleEndLine + 1) && targetLine > styleStartLine + 1) {
      for (let i = targetLine - 1; i >= styleStartLine; i -= 1) {
        const selMatch = lines[i].match(/^\s*([.#][a-zA-Z0-9_:-]+)\s*\{/);
        if (selMatch) {
          const patchedCss = syncCssSelectorsFromTarget(source, targetHtml, [selMatch[1]]);
          if (patchedCss !== source) {
            return {
              fixed: true,
              code: patchedCss,
              summary: `Auto-fixed CSS selector ${selMatch[1]} on Line ${targetLine}.`
            };
          }
          break;
        }
      }
    }
  }

  if (matchedRule) {
    const patched = applyTargetedRuleFix(source, matchedRule, targetHtml);
    if (patched !== source && evaluateRule(matchedRule, patched)) {
      return {
        fixed: true,
        code: patched,
        summary: `Auto-fixed: ${matchedRule.description || matchedRule.id}`
      };
    }

    // Fallback: sync enclosing <style> or <body> section when a single rule spans heavily edited lines
    const isCssRule = /style|<style|\.[a-z]/i.test(`${matchedRule.pattern || ''} ${(matchedRule.allPatterns || []).join(' ')} ${matchedRule.description || ''}`);
    if (isCssRule) {
      const srcStyle = source.match(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/i);
      const tgtStyle = targetHtml.match(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/i);
      if (srcStyle && tgtStyle) {
        const synced = source.replace(srcStyle[0], tgtStyle[0]);
        if (synced !== source && evaluateRule(matchedRule, synced)) {
          return {
            fixed: true,
            code: synced,
            summary: `Auto-fixed stylesheet for: ${matchedRule.description || matchedRule.id}`
          };
        }
      }
    } else {
      const targetBody = extractBodyContent(targetHtml);
      const synced = replaceBodyContent(source, targetBody);
      if (synced !== source && evaluateRule(matchedRule, synced)) {
        return {
          fixed: true,
          code: synced,
          summary: `Auto-fixed HTML structure for: ${matchedRule.description || matchedRule.id}`
        };
      }
    }
  }

  return {
    fixed: false,
    code: source,
    reason: 'Could not determine an isolated single-line patch — inspect the hint or use Auto-Fix All.'
  };
}

export function applyAutoFixAll(template = {}) {
  const targetHtml = String(template?.errorlessHtml || template?.targetHtml || '');
  return targetHtml || null;
}
