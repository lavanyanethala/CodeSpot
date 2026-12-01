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

function isCommentOnlyLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return true;
  return (
    (trimmed.startsWith('<!--') && trimmed.endsWith('-->')) ||
    (trimmed.startsWith('/*') && trimmed.endsWith('*/'))
  );
}

function getLineColFromOffset(lines, offset) {
  let running = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const lineLen = lines[i].length;
    if (offset <= running + lineLen) {
      return { line: i + 1, col: Math.max(1, offset - running + 1) };
    }
    running += lineLen + 1;
  }
  return { line: Math.max(1, lines.length), col: 1 };
}

function findTokenSpanInLine(lineText, needle) {
  if (!lineText || !needle) return null;
  const idx = lineText.toLowerCase().indexOf(needle.toLowerCase());
  if (idx === -1) return null;
  return { start: idx, end: idx + needle.length };
}

function classifyRuleKind(rule, templateCategory) {
  const text = `${rule?.id || ''} ${rule?.description || ''} ${rule?.hint || ''} ${rule?.pattern || ''}`.toLowerCase();
  const hasCssSignal =
    /display\s*:|justify-content\s*:|align-items\s*:|background-color\s*:|background-size\s*:|background-repeat\s*:|background-position\s*:|grid-template|grid-column|font-family\s*:|border-radius\s*:|box-sizing\s*:|padding\s*:|margin\s*:|transform\s*:|position\s*:|@media|:hover|top\s*:|left\s*:|gap\s*:/.test(
      text
    );
  const hasTagSignal =
    /semantic|<h[1-6]|<p\b|<header|<nav|<main|<article|<aside|<footer|<form|<button|<thead|<tbody|<th\b|<textarea|<table|<section/.test(
      text
    );
  const hasAttrSignal =
    /\bhref=|\btarget=|\balt=|\bwidth=|\bfor=|\bid=|\bname=|\bscope=|\bcolspan=|\bborder=|\btype=/.test(text);
  const hasClassSignal =
    templateCategory === 'BOOTSTRAP' ||
    /\bclass=|\bcol-md|\brow\b|\bd-flex|\bform-floating|\bform-control|\bnavbar-|\bbtn-|\bcard-body|\brounded-pill/.test(
      text
    );

  if (templateCategory === 'BOOTSTRAP') return hasTagSignal && !hasClassSignal ? 'tag' : 'class';
  if (templateCategory === 'CSS' || (hasCssSignal && !hasTagSignal)) return 'css';
  if (hasTagSignal) return 'tag';
  if (hasAttrSignal) return 'attribute';
  return templateCategory === 'HTML' ? 'tag' : 'css';
}

function extractCandidateTokensFromRule(rule) {
  const src = `${rule?.id || ''} ${rule?.description || ''} ${rule?.hint || ''} ${rule?.pattern || ''} ${rule?.forbidPattern || ''}`;
  const tokens = [];

  // Extract broken IDs mentioned in forbidPattern or hints (#broken-title, #portal-header, etc.)
  const idMatches = src.match(/#[a-zA-Z0-9_-]+/g) || [];
  for (const id of idMatches) {
    tokens.push({ needle: `id="${id.slice(1)}"`, selector: id, weight: 10 });
    tokens.push({ needle: `id='${id.slice(1)}'`, selector: id, weight: 10 });
  }

  // Extract CSS selectors (.nav-bar, .hero-box, .form-card, .projects-row, etc.)
  const classSelectors = src.match(/\.[a-zA-Z][a-zA-Z0-9_-]{2,}/g) || [];
  for (const cls of classSelectors) {
    const clean = cls.replace(/\\/g, '');
    if (!/^\.(?:com|css|js|html|org|net)$/i.test(clean)) {
      tokens.push({ needle: clean, selector: clean, weight: 9 });
      tokens.push({ needle: clean.slice(1), selector: clean, weight: 6 });
    }
  }

  // Extract broken attributes / classes / elements across HTML Table, HTML Form, CSS Flex, CSS Transform & Bootstrap Grid
  if (/tbl-basic-border|border=["']?1/i.test(src)) tokens.push({ needle: '<table', selector: 'table:not([border])', weight: 10 });
  if (/tbl-basic-thead-tbody/i.test(src)) tokens.push({ needle: '<td>Morning</td>', selector: 'table', weight: 9 });
  if (/tbl-basic-th|<th\b/i.test(src)) tokens.push({ needle: '<td>Session</td>', selector: 'table', weight: 10 });
  if (/tbl-med-caption|<caption/i.test(src)) tokens.push({ needle: 'Quarterly Revenue Summary', selector: 'table', weight: 10 });
  if (/tbl-med-scope-col/i.test(src)) tokens.push({ needle: '<th>Region</th>', selector: 'th:not([scope])', weight: 10 });
  if (/tbl-med-colspan|colspan=["']?3/i.test(src)) {
    tokens.push({ needle: 'colspan="5"', selector: 'td[colspan="5"]', weight: 10 });
    tokens.push({ needle: 'colspan="4"', selector: 'td[colspan="4"]', weight: 10 });
  }
  if (/tbl-hard-rowspan|rowspan/i.test(src)) tokens.push({ needle: '<td><strong>Frontend</strong></td>', selector: 'table', weight: 10 });
  if (/tbl-hard-scope-attrs|scope=["']?row/i.test(src)) tokens.push({ needle: '<td>HTML Tables &amp; Forms</td>', selector: 'table', weight: 10 });
  if (/tbl-hard-tfoot|<tfoot/i.test(src)) tokens.push({ needle: 'colspan="2"', selector: 'table', weight: 10 });

  if (/frm-basic-form-btn|signup-box/i.test(src)) tokens.push({ needle: 'id="signup-box"', selector: '#signup-box', weight: 10 });
  if (/frm-basic-labels|user-email/i.test(src)) tokens.push({ needle: '<label>Work Email:', selector: 'label', weight: 10 });
  if (/frm-basic-types-names|Secret/i.test(src)) tokens.push({ needle: 'value="Secret#94"', selector: 'input', weight: 10 });

  if (/frm-med-select|track-list/i.test(src)) tokens.push({ needle: 'id="track-list"', selector: '#track-list', weight: 10 });
  if (/frm-med-radios|name=["']?level/i.test(src)) tokens.push({ needle: 'name="lvl-1"', selector: 'input[type="radio"]', weight: 10 });
  if (/frm-med-textarea|goal-box/i.test(src)) tokens.push({ needle: 'id="goal-box"', selector: '#goal-box', weight: 10 });

  if (/frm-hard-fieldset|fieldset/i.test(src)) tokens.push({ needle: 'id="group-attendee"', selector: '#group-attendee', weight: 10 });
  if (/frm-hard-datalist|cities/i.test(src)) tokens.push({ needle: 'list="city-mismatch"', selector: '#city-input', weight: 10 });
  if (/frm-hard-date-number-reset/i.test(src)) tokens.push({ needle: 'id="session-date"', selector: '#session-date', weight: 10 });

  if (/hover/i.test(src) && /\.spot-card/i.test(src)) tokens.push({ needle: '.spot-card', selector: '.spot-card', weight: 10 });
  if (/hover/i.test(src) && /\.lift-card/i.test(src)) tokens.push({ needle: 'transition: none', selector: '.lift-card', weight: 10 });
  if (/translateZ/i.test(src)) tokens.push({ needle: 'translateZ(0px)', selector: '.chip-3d', weight: 10 });
  if (/preserve-3d|rotateX/i.test(src)) tokens.push({ needle: 'rotateX(14)', selector: '.card-3d', weight: 10 });

  if (/bs-basic-cdn|bootstrap.*\.min\.css/i.test(src)) tokens.push({ needle: '<head>', selector: 'body', weight: 10 });
  if (/bs-basic-row-fluid/i.test(src)) tokens.push({ needle: 'bg-dark text-white p-3 rounded-3 mb-3', selector: 'body', weight: 10 });
  if (/bs-basic-col4/i.test(src)) tokens.push({ needle: 'mb-2">4 / 12', selector: '.container', weight: 9 });
  if (/bs-med-kpi-grid/i.test(src)) tokens.push({ needle: 'text-primary">5 Tracks', selector: '.container-fluid', weight: 10 });
  if (/bs-med-split-row/i.test(src)) tokens.push({ needle: 'Main Workspace', selector: '.container-fluid', weight: 10 });
  if (/bs-hard-order/i.test(src)) tokens.push({ needle: 'class="col-md-4"', selector: '.row', weight: 10 });
  if (/bs-hard-nested-rowcols|row-cols-2/i.test(src)) tokens.push({ needle: 'Tile 1', selector: '.col-md-8', weight: 10 });
  if (/bs-hard-offset|offset-md-2/i.test(src)) tokens.push({ needle: 'class="col-md-6"', selector: '.row:last-child', weight: 10 });

  // Generic fallbacks for custom / uploaded templates
  if (/display\s*:\s*flex/i.test(src) || /justify-content\s*:/i.test(src)) {
    tokens.push({ needle: 'display: block', selector: 'div', weight: 8 });
    tokens.push({ needle: 'display:block', selector: 'div', weight: 8 });
  }
  if (/top\s*:\s*50%|transform\s*:\s*translate/i.test(src)) {
    tokens.push({ needle: 'top:10px', selector: 'div', weight: 8 });
    tokens.push({ needle: 'top: 12px', selector: 'div', weight: 8 });
  }

  return tokens;
}

function findRuleLinesInCode(rule, lines, starterLines, usedLines = new Set()) {
  const candidates = extractCandidateTokensFromRule(rule);
  let matchedLine = null;
  let matchedSpan = null;
  let bestScore = -1;
  const selectors = [];

  for (const cand of candidates) {
    if (cand.selector && !SKIP_CLASS_NAMES.has(cand.selector.replace(/^\./, ''))) {
      selectors.push(cand.selector);
    }
  }

  // First search active lines (preferring lines not already claimed by another rule)
  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    if (isCommentOnlyLine(lineText)) continue;
    const lineNum = i + 1;
    const reusePenalty = usedLines.has(lineNum) ? -0.5 : 0;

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

  // Fallback: look for comment markers matching starter hints like "<!-- FIX 1" or "<!-- HAZARD"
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
        // Highlight the code line immediately following the FIX comment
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
  const cleanRanges = [];

  // Mask <style>...</style>, <script>...</script>, and <!--...--> ranges cleanly while preserving offsets
  let masked = code.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));
  masked = masked.replace(/<(style|script)(\b[^>]*)?>[\s\S]*?<\/\1\s*>/gi, (full) => {
    return ' '.repeat(full.length);
  });

  // Extract CSS blocks separately for CSS linter
  void cleanRanges;

  const tagRegex = /<\/?\s*([a-zA-Z0-9!-]+)([^>]*)>/g;
  let match;

  while ((match = tagRegex.exec(masked)) !== null) {
    const rawTag = match[0];
    const tagName = match[1].toLowerCase();
    const attrs = match[2] || '';
    const offset = match.index;
    const { line, col } = getLineColFromOffset(lines, offset);
    const lineText = lines[line - 1] || '';

    if (tagName.startsWith('!')) continue;

    // 1. Typo / unknown HTML tag name
    if (!VALID_HTML_TAGS.has(tagName) && !tagName.includes('-')) {
      const span = findTokenSpanInLine(lineText, `<${match[1]}`) || findTokenSpanInLine(lineText, `</${match[1]}`);
      syntaxMistakes.push({
        id: `tag-unknown-${line}-${col}`,
        kind: 'tag',
        severity: 'error',
        line,
        col,
        span,
        message: `Unknown HTML tag <${match[1]}> — check tag spelling`
      });
      continue;
    }

    const isClosing = rawTag.startsWith('</');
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
          message: `Unclosed quote inside <${tagName}> attribute`
        });
      }

      if (!isSelfClosing) {
        stack.push({ tag: tagName, line, col, rawLen: rawTag.length });
      }
    } else {
      // Closing tag matching
      if (stack.length === 0) {
        syntaxMistakes.push({
          id: `tag-stray-close-${line}-${col}`,
          kind: 'tag',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, rawTag),
          message: `Unexpected closing tag </${tagName}> with no matching opening tag`
        });
      } else if (stack[stack.length - 1].tag === tagName) {
        stack.pop();
      } else {
        const foundIdx = stack.map((s) => s.tag).lastIndexOf(tagName);
        if (foundIdx === -1) {
          syntaxMistakes.push({
            id: `tag-mismatch-${line}-${col}`,
            kind: 'tag',
            severity: 'error',
            line,
            col,
            span: findTokenSpanInLine(lineText, rawTag),
            message: `Mismatched closing tag </${tagName}> (expected </${stack[stack.length - 1].tag}>)`
          });
        } else {
          // Anything left open inside foundIdx was unclosed
          while (stack.length - 1 > foundIdx) {
            const unclosed = stack.pop();
            const uLineText = lines[unclosed.line - 1] || '';
            syntaxMistakes.push({
              id: `tag-unclosed-${unclosed.line}-${unclosed.col}`,
              kind: 'tag',
              severity: 'error',
              line: unclosed.line,
              col: unclosed.col,
              span: findTokenSpanInLine(uLineText, `<${unclosed.tag}`),
              message: `Unclosed <${unclosed.tag}> tag (never properly closed before </${tagName}>)`
            });
          }
          stack.pop();
        }
      }
    }
  }

  for (const leftover of stack) {
    const uLineText = lines[leftover.line - 1] || '';
    syntaxMistakes.push({
      id: `tag-eof-${leftover.line}-${leftover.col}`,
      kind: 'tag',
      severity: 'error',
      line: leftover.line,
      col: leftover.col,
      span: findTokenSpanInLine(uLineText, `<${leftover.tag}`),
      message: `Missing closing </${leftover.tag}> tag`
    });
  }

  return syntaxMistakes;
}

function lintCssProperties(code, lines) {
  const cssMistakes = [];

  const checkDeclarations = (declBlock, blockOffset) => {
    const cleaned = declBlock.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));
    const parts = cleaned.split(';');
    let cursor = 0;

    for (const part of parts) {
      const partOffset = blockOffset + cursor;
      cursor += part.length + 1;
      const trimmed = part.trim();
      if (!trimmed || trimmed.startsWith('@') || trimmed.includes('{') || trimmed.includes('}')) continue;

      const colonIdx = part.indexOf(':');
      if (colonIdx === -1) {
        const { line, col } = getLineColFromOffset(lines, partOffset + part.search(/\S/));
        const lineText = lines[line - 1] || '';
        cssMistakes.push({
          id: `css-colon-${line}-${col}`,
          kind: 'css',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, trimmed),
          message: `Invalid CSS syntax "${trimmed}" — missing colon (property: value;)`
        });
        continue;
      }

      const rawProp = part.slice(0, colonIdx);
      const prop = rawProp.trim().toLowerCase();
      const val = part.slice(colonIdx + 1).trim();
      const propOffset = partOffset + rawProp.search(/\S|$/);
      const { line, col } = getLineColFromOffset(lines, propOffset);
      const lineText = lines[line - 1] || '';

      if (!prop || prop.startsWith('--')) continue;

      if (!KNOWN_CSS_PROPERTIES.has(prop)) {
        cssMistakes.push({
          id: `css-prop-${line}-${prop}`,
          kind: 'css',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, prop),
          message: `Unknown CSS property "${prop}" — check property name`
        });
      } else if (!val) {
        cssMistakes.push({
          id: `css-empty-${line}-${prop}`,
          kind: 'css',
          severity: 'error',
          line,
          col,
          span: findTokenSpanInLine(lineText, prop),
          message: `Empty CSS value for "${prop}:"`
        });
      }
    }
  };

  // Preserve offsets while ignoring HTML comments (<!-- ... -->)
  const htmlClean = code.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));

  // 1) Scan <style>...</style> blocks
  const styleBlockRegex = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let styleMatch;
  while ((styleMatch = styleBlockRegex.exec(htmlClean)) !== null) {
    const cssText = styleMatch[1];
    const cssStartOffset = styleMatch.index + styleMatch[0].indexOf(cssText);

    // Strip CSS comments cleanly preserving char offsets
    const cssClean = cssText.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));

    // Check unbalanced { } braces
    let depth = 0;
    for (let i = 0; i < cssClean.length; i += 1) {
      if (cssClean[i] === '{') depth += 1;
      else if (cssClean[i] === '}') depth -= 1;
      if (depth < 0) {
        const { line, col } = getLineColFromOffset(lines, cssStartOffset + i);
        cssMistakes.push({
          id: `css-brace-${line}-${col}`,
          kind: 'css',
          severity: 'error',
          line,
          col,
          span: { start: Math.max(0, col - 1), end: col },
          message: 'Unexpected closing brace "}" in <style>'
        });
        depth = 0;
      }
    }

    // Parse simple rule bodies
    const ruleBodyRegex = /\{([^{}]*)\}/g;
    let ruleBody;
    while ((ruleBody = ruleBodyRegex.exec(cssClean)) !== null) {
      const innerStart = cssStartOffset + ruleBody.index + 1;
      checkDeclarations(ruleBody[1], innerStart);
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
    const targetLine = located.line || 1;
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
      message: rule.description || rule.hint || 'Fix this requirement to match the Top Template',
      hint: rule.hint || ''
    });
  }

  // 2) Structural HTML tag/attribute syntax errors
  const htmlSyntax = lintHtmlStructure(source, lines);
  for (const item of htmlSyntax) {
    const duplicateOnLine = mistakes.some((m) => m.line === item.line && m.kind === item.kind && m.severity === 'error');
    if (!duplicateOnLine) {
      mistakes.push(item);
    }
  }

  // 3) Live CSS property & syntax errors
  const cssSyntax = lintCssProperties(source, lines);
  for (const item of cssSyntax) {
    const duplicateOnLine = mistakes.some((m) => m.line === item.line && m.kind === 'css' && m.message === item.message);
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
  if (/colspan=["']?4/i.test(lineSnippet || '')) {
    return 'This summary cell spans 4 columns in a 3-column table, overflowing and misaligning the table edge vs the Top Target.';
  }
  if (mistake?.severity === 'error') {
    return mistake.message;
  }
  if (mistake?.kind === 'tag') {
    return `This line uses wrong or missing semantic HTML tags (${mistake.message}), making this block render unformatted compared to the Top Target.`;
  }
  if (mistake?.kind === 'attribute') {
    return `Missing or incorrect HTML attribute on this line (${mistake.message}), changing behavior/appearance from the Top Target.`;
  }
  if (mistake?.kind === 'class') {
    return `Missing Bootstrap utility/layout class on this line (${mistake.message}), causing layout misalignment against the Top Target.`;
  }
  return `CSS styling or property mismatch on this line (${mistake?.message || 'review styles'}), causing visual differences from the Top Target.`;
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
      line: lineNum,
      kind: m.kind,
      mistakeType,
      brokenCodeSnippet: snippet,
      whatIsWrong: describeVisualImpact(m, snippet),
      howToFix: m.hint || m.message || `Inspect Line ${lineNum} and align it with the Top Target Design.`
    };
  });

  const clean = lineGuides.length === 0;
  let questionAnswer = '';
  const qClean = String(question || '').trim();
  if (qClean) {
    if (clean) {
      questionAnswer = 'All lines in your editor are clean and match the Top Target requirements. Click Run & Verify to submit.';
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
      ? 'No mistakes remaining — your Bottom Preview code matches all expected tags, attributes, and CSS properties.'
      : `Detected ${lineGuides.length} line(s) where the code differs from the Top Target Design.`,
    visualMismatchReason:
      clean
        ? 'Your Bottom Preview now matches the error-free Top Target Design.'
        : template?.objective || 'Compare the broken section in Practice View against Target Design above, then update each highlighted line.',
    lineGuides,
    questionAnswer
  };
}
