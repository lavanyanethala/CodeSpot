import React, { useState, useRef, useMemo, useCallback, useEffect, useLayoutEffect } from 'react';
import {
  Copy,
  Check,
  RotateCcw,
  ChevronRight,
  AlignLeft,
  AlertTriangle,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { formatHtmlCss } from '../utils/formatHtmlCss';

/**
 * Tokenizer for HTML, CSS (inline styles & <style> blocks)
 * Outputting Visual Studio Dark+ theme token types.
 */
function tokenizeHtmlCss(code) {
  if (!code) return [];
  const tokens = [];
  let i = 0;
  const len = code.length;

  while (i < len) {
    // 1. HTML Comments: <!-- ... -->
    if (code.startsWith('<!--', i)) {
      const end = code.indexOf('-->', i + 4);
      const text = end === -1 ? code.slice(i) : code.slice(i, end + 3);
      tokens.push({ type: 'comment', text });
      i += text.length;
      continue;
    }

    // 2. CSS Comments: /* ... */
    if (code.startsWith('/*', i)) {
      const end = code.indexOf('*/', i + 2);
      const text = end === -1 ? code.slice(i) : code.slice(i, end + 2);
      tokens.push({ type: 'comment', text });
      i += text.length;
      continue;
    }

    // 3. HTML Tags: <... >
    if (code[i] === '<') {
      let isClosing = false;
      i++; // skip '<'
      if (code[i] === '/') {
        isClosing = true;
        i++;
      }
      tokens.push({ type: 'tag-bracket', text: isClosing ? '</' : '<' });

      // Match tag name
      let tagMatch = code.slice(i).match(/^[a-zA-Z0-9-]+/);
      let tagName = '';
      if (tagMatch) {
        tagName = tagMatch[0].toLowerCase();
        tokens.push({ type: 'tag-name', text: tagMatch[0] });
        i += tagMatch[0].length;
      }

      // Inside tag: parse attributes and whitespace until '>'
      while (i < len && code[i] !== '>') {
        if (code[i] === '/' && code[i + 1] === '>') {
          tokens.push({ type: 'tag-bracket', text: '/>' });
          i += 2;
          break;
        }

        // Whitespace
        let wsMatch = code.slice(i).match(/^\s+/);
        if (wsMatch) {
          tokens.push({ type: 'plain', text: wsMatch[0] });
          i += wsMatch[0].length;
          continue;
        }

        // Attribute name
        let attrMatch = code.slice(i).match(/^[a-zA-Z0-9-:_]+/);
        if (attrMatch) {
          const attrName = attrMatch[0];
          tokens.push({ type: 'attr-name', text: attrName });
          i += attrName.length;

          // Check if followed by '='
          let afterWs = code.slice(i).match(/^\s*=\s*/);
          if (afterWs) {
            tokens.push({ type: 'operator', text: afterWs[0] });
            i += afterWs[0].length;

            if (code[i] === '"' || code[i] === "'") {
              const quote = code[i];
              i++;
              const endQuote = code.indexOf(quote, i);
              const val = endQuote === -1 ? code.slice(i) : code.slice(i, endQuote);

              if (attrName.toLowerCase() === 'style') {
                tokens.push({ type: 'quote', text: quote });
                tokenizeCssString(val, tokens);
                tokens.push({ type: 'quote', text: quote });
              } else {
                tokens.push({ type: 'attr-value', text: quote + val + (endQuote !== -1 ? quote : '') });
              }
              i = endQuote === -1 ? len : endQuote + 1;
            } else {
              let valMatch = code.slice(i).match(/^[^\s>]+/);
              if (valMatch) {
                tokens.push({ type: 'attr-value', text: valMatch[0] });
                i += valMatch[0].length;
              }
            }
          }
          continue;
        }

        tokens.push({ type: 'plain', text: code[i] });
        i++;
      }

      if (i < len && code[i] === '>') {
        tokens.push({ type: 'tag-bracket', text: '>' });
        i++;

        // If this was an opening <style> tag, parse body as CSS safely (even if </style> is misspelled)
        if (!isClosing && tagName === 'style') {
          const restLower = code.toLowerCase();
          const closeStyleIdx = restLower.indexOf('</style', i);
          const fallbackStop = restLower.slice(i).search(/<\/(?:st[a-z]{1,4}|head|body)\b|<body\b/i);
          const stopOffset =
            closeStyleIdx !== -1
              ? closeStyleIdx
              : fallbackStop !== -1
                ? i + fallbackStop
                : len;
          const cssBody = code.slice(i, stopOffset);
          tokenizeCssBlock(cssBody, tokens);
          i += cssBody.length;
        }
      }
      continue;
    }

    // 4. Entities: &...;
    if (code[i] === '&') {
      let entMatch = code.slice(i).match(/^&[a-zA-Z0-9#]+;/);
      if (entMatch) {
        tokens.push({ type: 'entity', text: entMatch[0] });
        i += entMatch[0].length;
        continue;
      }
    }

    // 5. Plain text until next '<' or '&'
    let nextSpecial = code.indexOf('<', i);
    let nextAmp = code.indexOf('&', i);
    let end = len;
    if (nextSpecial !== -1 && nextAmp !== -1) {
      end = Math.min(nextSpecial, nextAmp);
    } else if (nextSpecial !== -1) {
      end = nextSpecial;
    } else if (nextAmp !== -1) {
      end = nextAmp;
    }

    tokens.push({ type: 'plain', text: code.slice(i, end) });
    i = end;
  }

  return tokens;
}

function findMatchingCssBrace(css, openIndex) {
  let depth = 0;
  let inComment = false;
  for (let k = openIndex; k < css.length; k += 1) {
    if (inComment) {
      if (css[k] === '*' && css[k + 1] === '/') {
        inComment = false;
        k += 1;
      }
      continue;
    }
    if (css[k] === '/' && css[k + 1] === '*') {
      inComment = true;
      k += 1;
      continue;
    }
    if (css[k] === '{') depth += 1;
    else if (css[k] === '}') {
      depth -= 1;
      if (depth === 0) return k;
    }
  }
  return -1;
}

function tokenizeCssBlock(css, tokens) {
  let j = 0;
  const len = css.length;

  while (j < len) {
    let ws = css.slice(j).match(/^\s+/);
    if (ws) {
      tokens.push({ type: 'plain', text: ws[0] });
      j += ws[0].length;
      continue;
    }

    if (css.startsWith('/*', j)) {
      const end = css.indexOf('*/', j + 2);
      const text = end === -1 ? css.slice(j) : css.slice(j, end + 2);
      tokens.push({ type: 'comment', text });
      j += text.length;
      continue;
    }

    let braceIdx = css.indexOf('{', j);
    let nextComment = css.indexOf('/*', j);
    if (braceIdx !== -1 && (nextComment === -1 || braceIdx < nextComment)) {
      let selector = css.slice(j, braceIdx);
      tokens.push({ type: 'css-selector', text: selector });
      tokens.push({ type: 'operator', text: '{' });
      j = braceIdx + 1;

      const closeBrace = findMatchingCssBrace(css, braceIdx);
      const ruleBody = closeBrace === -1 ? css.slice(j) : css.slice(j, closeBrace);
      if (ruleBody.includes('{')) {
        tokenizeCssBlock(ruleBody, tokens);
      } else {
        tokenizeCssString(ruleBody, tokens);
      }
      j += ruleBody.length;

      if (j < len && css[j] === '}') {
        tokens.push({ type: 'operator', text: '}' });
        j++;
      }
      continue;
    }

    tokens.push({ type: 'plain', text: css[j] });
    j++;
  }
}

function tokenizeCssString(css, tokens) {
  let j = 0;
  const len = css.length;

  while (j < len) {
    let ws = css.slice(j).match(/^\s+/);
    if (ws) {
      tokens.push({ type: 'plain', text: ws[0] });
      j += ws[0].length;
      continue;
    }

    if (css.startsWith('/*', j)) {
      const end = css.indexOf('*/', j + 2);
      const text = end === -1 ? css.slice(j) : css.slice(j, end + 2);
      tokens.push({ type: 'comment', text });
      j += text.length;
      continue;
    }

    let propMatch = css.slice(j).match(/^([a-zA-Z-]+)(\s*:)/);
    if (propMatch) {
      tokens.push({ type: 'css-property', text: propMatch[1] });
      tokens.push({ type: 'operator', text: propMatch[2] });
      j += propMatch[0].length;

      let valEnd = css.indexOf(';', j);
      let valStr = valEnd === -1 ? css.slice(j) : css.slice(j, valEnd);

      tokenizeCssValue(valStr, tokens);
      j += valStr.length;

      if (j < len && css[j] === ';') {
        tokens.push({ type: 'operator', text: ';' });
        j++;
      }
      continue;
    }

    tokens.push({ type: 'plain', text: css[j] });
    j++;
  }
}

function tokenizeCssValue(val, tokens) {
  let k = 0;
  const len = val.length;

  while (k < len) {
    let ws = val.slice(k).match(/^\s+/);
    if (ws) {
      tokens.push({ type: 'plain', text: ws[0] });
      k += ws[0].length;
      continue;
    }

    let hex = val.slice(k).match(/^#[a-fA-F0-9]{3,8}/);
    if (hex) {
      tokens.push({ type: 'css-color', text: hex[0] });
      k += hex[0].length;
      continue;
    }

    let num = val.slice(k).match(/^-?\d*\.?\d+(px|rem|em|%|vh|vw|ms|s|fr|deg)?/);
    if (num && num[0].length > 0) {
      tokens.push({ type: 'css-number', text: num[0] });
      k += num[0].length;
      continue;
    }

    let word = val.slice(k).match(/^[a-zA-Z-]+/);
    if (word) {
      tokens.push({ type: 'css-keyword', text: word[0] });
      k += word[0].length;
      continue;
    }

    tokens.push({ type: 'operator', text: val[k] });
    k++;
  }
}

/**
 * Returns Tailwind/CSS syntax classes using a crisp unified Dark+ palette
 */
function getTokenClass(type) {
  switch (type) {
    case 'comment':
      return 'text-[#6A9955] italic';
    case 'tag-bracket':
      return 'text-[#808080]';
    case 'tag-name':
      return 'text-[#569CD6] font-normal';
    case 'attr-name':
      return 'text-[#9CDCFE]';
    case 'attr-value':
    case 'quote':
      return 'text-[#CE9178]';
    case 'css-selector':
      return 'text-[#D7BA7D]';
    case 'css-property':
      return 'text-[#9CDCFE]';
    case 'css-keyword':
      return 'text-[#CE9178]';
    case 'css-number':
      return 'text-[#B5CEA8]';
    case 'css-color':
      return 'text-[#CE9178]';
    case 'entity':
      return 'text-[#569CD6]';
    case 'operator':
    default:
      return 'text-[#D4D4D4]';
  }
}

const MISTAKE_THEME = {
  tag: {
    label: 'Tag',
    rowBg: 'bg-[#FF5E3A]/[0.14] border-l-2 border-[#FF6B4A]',
    gutterRow: 'bg-[#FF5E3A]/[0.16] text-[#FF8A70] font-bold',
    dot: 'bg-[#FF6B4A]',
    tokenClass: 'underline decoration-wavy decoration-[#FF6B4A] underline-offset-[3px] bg-[#FF5E3A]/[0.24] rounded-[2px]',
    chip: 'bg-[#FF5E3A]/[0.16] text-[#FFA28D] border-[#FF5E3A]/40 hover:bg-[#FF5E3A]/25'
  },
  css: {
    label: 'CSS',
    rowBg: 'bg-[#F59E0B]/[0.13] border-l-2 border-[#FBBF24]',
    gutterRow: 'bg-[#F59E0B]/[0.15] text-[#FCD34D] font-bold',
    dot: 'bg-[#FBBF24]',
    tokenClass: 'underline decoration-wavy decoration-[#FBBF24] underline-offset-[3px] bg-[#F59E0B]/[0.22] rounded-[2px]',
    chip: 'bg-[#F59E0B]/[0.15] text-[#FDE68A] border-[#F59E0B]/40 hover:bg-[#F59E0B]/25'
  },
  attribute: {
    label: 'Attr',
    rowBg: 'bg-[#FB7185]/[0.13] border-l-2 border-[#FB7185]',
    gutterRow: 'bg-[#FB7185]/[0.15] text-[#FDA4AF] font-bold',
    dot: 'bg-[#FB7185]',
    tokenClass: 'underline decoration-wavy decoration-[#FB7185] underline-offset-[3px] bg-[#FB7185]/[0.22] rounded-[2px]',
    chip: 'bg-[#FB7185]/[0.15] text-[#FECDD3] border-[#FB7185]/40 hover:bg-[#FB7185]/25'
  },
  class: {
    label: 'Class',
    rowBg: 'bg-[#38BDF8]/[0.13] border-l-2 border-[#38BDF8]',
    gutterRow: 'bg-[#38BDF8]/[0.15] text-[#7DD3FC] font-bold',
    dot: 'bg-[#38BDF8]',
    tokenClass: 'underline decoration-wavy decoration-[#38BDF8] underline-offset-[3px] bg-[#38BDF8]/[0.22] rounded-[2px]',
    chip: 'bg-[#38BDF8]/[0.15] text-[#BAE6FD] border-[#38BDF8]/40 hover:bg-[#38BDF8]/25'
  }
};

function getMistakeStyle(kind) {
  return MISTAKE_THEME[kind] || MISTAKE_THEME.tag;
}

/**
 * Splits tokenized HTML/CSS stream into line-aware slices so spans overlapping active
 * mistake columns render wavy underlines without disturbing monospace alignment.
 */
function buildHighlightedTokenSegments(tokens, lineMap, highlightEnabled) {
  if (!highlightEnabled || !lineMap || Object.keys(lineMap).length === 0) {
    return tokens.map((token) => ({ ...token, mistakeKind: null }));
  }

  const out = [];
  let lineNum = 1;
  let col = 0;

  const pushSlice = (text, type, currentLine, sliceStartCol) => {
    const lineMistakes = lineMap[currentLine];
    if (!lineMistakes || lineMistakes.length === 0 || text.length === 0) {
      out.push({ text, type, mistakeKind: null });
      return;
    }

    const sliceEndCol = sliceStartCol + text.length;
    const matchedSpans = [];
    for (const m of lineMistakes) {
      if (m.span && m.span.end > sliceStartCol && m.span.start < sliceEndCol) {
        matchedSpans.push({
          start: Math.max(sliceStartCol, m.span.start),
          end: Math.min(sliceEndCol, m.span.end),
          kind: m.kind
        });
      }
    }

    if (matchedSpans.length === 0) {
      // Fallback: underline non-whitespace portion of highlighted line if no narrow span matched
      const hasAnySpan = lineMistakes.some((m) => Boolean(m.span));
      if (!hasAnySpan && type !== 'comment' && text.trim().length > 0) {
        out.push({ text, type, mistakeKind: lineMistakes[0].kind });
      } else {
        out.push({ text, type, mistakeKind: null });
      }
      return;
    }

    matchedSpans.sort((a, b) => a.start - b.start);
    let cursor = sliceStartCol;
    for (const seg of matchedSpans) {
      if (seg.start > cursor) {
        out.push({
          text: text.slice(cursor - sliceStartCol, seg.start - sliceStartCol),
          type,
          mistakeKind: null
        });
      }
      if (seg.end > cursor) {
        out.push({
          text: text.slice(Math.max(0, cursor - sliceStartCol), seg.end - sliceStartCol),
          type,
          mistakeKind: seg.kind
        });
        cursor = seg.end;
      }
    }
    if (cursor < sliceEndCol) {
      out.push({
        text: text.slice(cursor - sliceStartCol),
        type,
        mistakeKind: null
      });
    }
  };

  for (const token of tokens) {
    if (!token.text.includes('\n')) {
      pushSlice(token.text, token.type, lineNum, col);
      col += token.text.length;
      continue;
    }

    const parts = token.text.split('\n');
    for (let idx = 0; idx < parts.length; idx += 1) {
      const part = parts[idx];
      if (part.length > 0) {
        pushSlice(part, token.type, lineNum, col);
        col += part.length;
      }
      if (idx < parts.length - 1) {
        out.push({ text: '\n', type: token.type, mistakeKind: null });
        lineNum += 1;
        col = 0;
      }
    }
  }

  return out;
}

export default function VsCodeEditor({
  code = '',
  onChange,
  onReset,
  onCopy,
  title = 'index.html',
  mistakes = [],
  lineMap = {},
  highlightEnabled = true,
  onToggleHighlight,
  onQuickFixMistake = null,
  allPassed = false,
  jumpRequest = null,
  className = ''
}) {
  const normalizedCode = useMemo(() => String(code || '').replace(/\r\n?/g, '\n'), [code]);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef(null);
  const preRef = useRef(null);
  const lineLayerRef = useRef(null);
  const gutterRef = useRef(null);
  const codeRef = useRef(normalizedCode);
  const lastHandledJumpRef = useRef(null);

  // Split code into lines for gutter
  const codeLines = useMemo(() => normalizedCode.split('\n'), [normalizedCode]);

  // Synchronized tokenization + inline mistake spans
  const rawTokens = useMemo(() => tokenizeHtmlCss(normalizedCode), [normalizedCode]);
  const highlightedSegments = useMemo(
    () => buildHighlightedTokenSegments(rawTokens, lineMap, highlightEnabled),
    [rawTokens, lineMap, highlightEnabled]
  );

  // Scroll sync between textarea, highlighted pre, line layer, and gutter
  const handleScroll = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const { scrollTop, scrollLeft } = textarea;
    if (preRef.current) {
      preRef.current.scrollTop = scrollTop;
      preRef.current.scrollLeft = scrollLeft;
    }
    if (lineLayerRef.current) {
      lineLayerRef.current.scrollTop = scrollTop;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = scrollTop;
    }
  }, []);

  // Keep ref and scroll layers in sync after React commits code changes
  useLayoutEffect(() => {
    codeRef.current = normalizedCode;
    handleScroll();
  }, [normalizedCode, handleScroll]);

  // Update cursor position Ln, Col directly from live textarea value (never stale props)
  const updateCursorPosition = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const val = textarea.value || '';
    const pos = Math.min(textarea.selectionStart || 0, val.length);
    const textBefore = val.slice(0, pos);
    const lines = textBefore.split('\n');
    const line = lines.length;
    const col = lines[lines.length - 1].length + 1;
    setCursorPos({ line, col });
  }, []);

  const jumpToLine = useCallback((targetLine, targetCol = 1) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const val = textarea.value || codeRef.current || '';
    const lines = val.split('\n');
    const clampedLine = Math.max(1, Math.min(targetLine, lines.length));
    let offset = 0;
    for (let i = 0; i < clampedLine - 1; i += 1) {
      offset += lines[i].length + 1;
    }
    const lineLen = lines[clampedLine - 1].length;
    const colOffset = Math.max(0, Math.min(targetCol - 1, lineLen));
    const finalPos = offset + colOffset;

    textarea.focus();
    textarea.setSelectionRange(finalPos, finalPos);
    setCursorPos({ line: clampedLine, col: colOffset + 1 });

    const targetScrollTop = Math.max(0, (clampedLine - 4) * 22);
    textarea.scrollTop = targetScrollTop;
    if (preRef.current) preRef.current.scrollTop = targetScrollTop;
    if (lineLayerRef.current) lineLayerRef.current.scrollTop = targetScrollTop;
    if (gutterRef.current) gutterRef.current.scrollTop = targetScrollTop;
  }, []);

  useEffect(() => {
    if (!jumpRequest?.line) return undefined;
    if (jumpRequest.ts && lastHandledJumpRef.current === jumpRequest.ts) return undefined;
    lastHandledJumpRef.current = jumpRequest.ts || `${jumpRequest.line}:${jumpRequest.col || 1}`;
    const rafId = window.requestAnimationFrame(() => {
      jumpToLine(jumpRequest.line, jumpRequest.col || 1);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [jumpRequest, jumpToLine]);

  // Key handler for VS Code-like Tab / Shift+Tab indentation
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const val = target.value;

      if (e.shiftKey) {
        const lineStart = val.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
        if (val.slice(lineStart, lineStart + 2) === '  ') {
          const updated = val.slice(0, lineStart) + val.slice(lineStart + 2);
          if (onChange) onChange(updated);
          requestAnimationFrame(() => {
            const nextPos = Math.max(lineStart, start - 2);
            target.selectionStart = target.selectionEnd = nextPos;
            updateCursorPosition();
          });
        }
        return;
      }

      const updated = val.substring(0, start) + '  ' + val.substring(end);
      if (onChange) onChange(updated);

      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
        updateCursorPosition();
      });
    }
  };

  const handleCopyClick = () => {
    if (onCopy) {
      onCopy();
    } else {
      navigator.clipboard.writeText(code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      data-vscode-editor="true"
      className={`vscode-editor vscode-editor-dark bg-[#131A2B] flex flex-col h-full min-h-0 select-none ${className}`}
    >
      {/* 1. EDITOR TAB BAR */}
      <div className="h-9 border-b bg-[#141C21] border-white/[0.08] flex items-center justify-between px-2.5 text-xs select-none shrink-0">
        <div className="flex items-center h-full min-w-0">
          {/* Active File Tab */}
          <div className="h-full px-3.5 border-t-2 border-[#FF6B4A] border-r bg-[#19242B] border-r-white/[0.06] text-white flex items-center gap-2 font-sans text-xs cursor-default min-w-0">
            <span className="text-[#FF6B4A] font-mono font-bold text-[11px] shrink-0">&lt;/&gt;</span>
            <span className="font-semibold truncate">{title}</span>
            {mistakes.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FF5E3A]/20 text-[#FFA28D] shrink-0 tabular-nums">
                {mistakes.length}
              </span>
            )}
          </div>
        </div>

        {/* Tab Actions (Highlight Toggle / Format / Copy / Reset) */}
        <div className="flex items-center gap-1 shrink-0 text-slate-400">
          {onToggleHighlight && (
            <button
              type="button"
              onClick={onToggleHighlight}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                highlightEnabled
                  ? 'bg-[#FF5E3A]/20 text-[#FFA28D] border border-[#FF5E3A]/35'
                  : 'hover:bg-white/[0.08] hover:text-slate-100'
              }`}
              title={highlightEnabled ? 'Hide mistake highlights' : 'Highlight tag & CSS mistakes'}
            >
              <Eye className="w-3 h-3" />
              <span className="hidden sm:inline">Highlights</span>
            </button>
          )}

          {onChange && (
            <button
              type="button"
              onClick={() => onChange(formatHtmlCss(code))}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer hover:bg-white/[0.08] hover:text-slate-100"
              title="Format HTML & CSS Code"
            >
              <AlignLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Format</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyClick}
            className="p-1.5 rounded-md transition-colors cursor-pointer hover:bg-white/[0.08] hover:text-slate-100"
            title="Copy Code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="p-1.5 rounded-md transition-colors cursor-pointer hover:bg-white/[0.08] hover:text-slate-100"
              title="Reset Code"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. BREADCRUMB + HIGHLIGHTED MISTAKES STRIP */}
      <div className="border-b bg-[#19242B] border-white/[0.06] shrink-0 select-none">
        <div className="h-6 px-2.5 sm:px-3 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 overflow-hidden whitespace-nowrap">
          <div className="flex items-center gap-1 min-w-0">
            <span className="hidden sm:inline shrink-0">codespot</span>
            <ChevronRight className="hidden sm:inline w-3 h-3 opacity-60 shrink-0" />
            <span className="hidden sm:inline shrink-0">bottom-preview</span>
            <ChevronRight className="hidden sm:inline w-3 h-3 opacity-60 shrink-0" />
            <span className="font-medium truncate text-slate-200">{title}</span>
          </div>

          {allPassed && mistakes.length === 0 ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 shrink-0">
              <CheckCircle2 className="w-3 h-3" />
              <span>0 Mistakes • Fixed</span>
            </span>
          ) : mistakes.length > 0 ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#FFA28D] shrink-0">
              <AlertTriangle className="w-3 h-3 text-[#FF6B4A]" />
              <span>Click pill to jump</span>
            </span>
          ) : null}
        </div>

        {highlightEnabled && (
          <div className="h-8 px-3 border-t border-white/[0.04] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {mistakes.length === 0 ? (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>All highlighted syntax and rule checks look clean</span>
              </span>
            ) : (
              mistakes.map((m) => {
                const style = getMistakeStyle(m.kind);
                const kindTitle =
                  m.kind === 'css'
                    ? 'CSS Property'
                    : m.kind === 'tag'
                      ? 'Tag Mistake'
                      : m.kind === 'attribute'
                        ? 'Attribute'
                        : 'Class';
                const shortLabel = m.shortLabel || (m.severity === 'error' ? m.message : kindTitle);
                const isCursorLine = m.line === cursorPos.line;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => jumpToLine(m.line, m.col)}
                    title={`${m.message}${m.hint ? ` — Tip: ${m.hint}` : ''}`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono shrink-0 transition-all cursor-pointer ${style.chip} ${
                      isCursorLine ? 'ring-1 ring-white/40 font-semibold' : ''
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                    <span className="font-bold">Ln {m.line}</span>
                    <span className="opacity-90 truncate max-w-[210px]">· {shortLabel}</span>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* 3. EDITOR WORKSPACE */}
      <div
        className="vscode-code-surface flex-1 min-h-0 flex overflow-hidden relative font-mono text-[12.5px] sm:text-[14px] bg-[#19242B]"
        style={{ fontFamily: "Consolas, 'Cascadia Code', 'Segoe UI Mono', 'Courier New', monospace" }}
      >
        {/* Line Numbers Gutter */}
        <div
          ref={gutterRef}
          className="w-10 sm:w-14 select-none overflow-hidden shrink-0 text-right pr-2 sm:pr-2.5 pt-3 pb-10 border-r text-[12px] sm:text-[13px] font-mono leading-[22px] bg-[#162026] border-white/[0.06] text-slate-500"
          style={{ fontFamily: "Consolas, 'Cascadia Code', 'Segoe UI Mono', 'Courier New', monospace" }}
        >
          {codeLines.map((_, i) => {
            const lineNum = i + 1;
            const isCurrentLine = lineNum === cursorPos.line;
            const lineMistakes = highlightEnabled ? lineMap[lineNum] : null;
            const hasMistake = Array.isArray(lineMistakes) && lineMistakes.length > 0;
            const primaryStyle = hasMistake ? getMistakeStyle(lineMistakes[0].kind) : null;

            return (
              <div
                key={lineNum}
                title={
                  hasMistake
                    ? lineMistakes
                        .map((m) =>
                          m.severity === 'error'
                            ? m.message
                            : `${getMistakeStyle(m.kind).label} mistake — compare Target vs Practice View`
                        )
                        .join('\n')
                    : undefined
                }
                onClick={() => jumpToLine(lineNum, 1)}
                className={`h-[22px] leading-[22px] flex items-center justify-end gap-1.5 tabular-nums transition-colors cursor-pointer -mr-2.5 pr-2.5 ${
                  hasMistake
                    ? primaryStyle.gutterRow
                    : isCurrentLine
                      ? 'text-[#FF8566] font-bold bg-white/[0.05]'
                      : 'text-slate-500'
                }`}
                style={{ fontFamily: "Consolas, 'Cascadia Code', 'Segoe UI Mono', 'Courier New', monospace" }}
              >
                {hasMistake && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${primaryStyle.dot}`} />}
                <span>{lineNum}</span>
              </div>
            );
          })}
        </div>

        {/* Code Container (Synchronized Layer Stack) */}
        <div className="flex-1 min-w-0 relative overflow-hidden bg-[#19242B]">
          {/* Mistake Line Background Layer (Synced vertical scroll) */}
          <div
            ref={lineLayerRef}
            aria-hidden="true"
            className="absolute inset-0 pt-3 pb-10 pointer-events-none select-none overflow-hidden"
          >
            {codeLines.map((_, i) => {
              const lineNum = i + 1;
              const lineMistakes = highlightEnabled ? lineMap[lineNum] : null;
              const hasMistake = Array.isArray(lineMistakes) && lineMistakes.length > 0;
              const isCurrentLine = lineNum === cursorPos.line;
              const rowClass = hasMistake
                ? getMistakeStyle(lineMistakes[0].kind).rowBg
                : isCurrentLine
                  ? 'bg-white/[0.025]'
                  : '';
              return <div key={lineNum} className={`h-[22px] w-full ${rowClass}`} />;
            })}
          </div>

          {/* Syntax Highlighted Background (<pre>) */}
          <pre
            ref={preRef}
            aria-hidden="true"
            className="absolute inset-0 m-0 pt-3 pl-2 sm:pl-3 pr-10 pb-10 pointer-events-none select-none whitespace-pre font-mono text-[12.5px] sm:text-[14px] leading-[22px] overflow-hidden font-normal text-[#D4D4D4]"
            style={{
              tabSize: 2,
              fontFamily: "Consolas, 'Cascadia Code', 'Segoe UI Mono', 'Courier New', monospace"
            }}
          >
            <code style={{ fontFamily: "Consolas, 'Cascadia Code', 'Segoe UI Mono', 'Courier New', monospace" }}>
              {highlightedSegments.map((token, idx) => {
                const tokenClass = getTokenClass(token.type);
                const mistakeClass = token.mistakeKind ? ` ${getMistakeStyle(token.mistakeKind).tokenClass}` : '';
                return (
                  <span
                    key={idx}
                    className={`${tokenClass}${mistakeClass}`}
                    style={{ fontFamily: "Consolas, 'Cascadia Code', 'Segoe UI Mono', 'Courier New', monospace" }}
                  >
                    {token.text}
                  </span>
                );
              })}
              {/* Extra newline buffer to ensure identical scroll height */}
              {normalizedCode.endsWith('\n') && '\n '}
            </code>
          </pre>

          {/* Editable Transparent Foreground (<textarea>) */}
          <textarea
            ref={textareaRef}
            value={normalizedCode}
            onChange={(e) => {
              if (onChange) onChange(e.target.value);
              updateCursorPosition();
              requestAnimationFrame(handleScroll);
            }}
            onScroll={handleScroll}
            onClick={updateCursorPosition}
            onKeyUp={updateCursorPosition}
            onKeyDown={handleKeyDown}
            spellCheck="false"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            className="select-text absolute inset-0 w-full h-full m-0 pt-3 pl-2 sm:pl-3 pr-10 pb-10 bg-transparent text-transparent selection:text-transparent outline-none resize-none whitespace-pre font-mono text-[12.5px] sm:text-[14px] leading-[22px] overflow-auto border-none font-normal caret-[#60A5FA] selection:bg-[#3B66FF]/35"
            style={{
              tabSize: 2,
              fontFamily: "Consolas, 'Cascadia Code', 'Segoe UI Mono', 'Courier New', monospace"
            }}
          />
        </div>
      </div>

      {/* 3.5 FIXED-HEIGHT ACTIVE LINE DIAGNOSTIC BAR (No vertical jump on Backspace) */}
      {highlightEnabled && (
        <div className="h-8 px-3 border-t border-white/[0.06] bg-[#162026] flex items-center justify-between gap-2 text-[11px] shrink-0">
          {Array.isArray(lineMap[cursorPos.line]) && lineMap[cursorPos.line].length > 0 ? (
            <>
              <div className="min-w-0 flex items-center gap-2 text-slate-200 truncate">
                <span
                  className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold shrink-0 ${
                    getMistakeStyle(lineMap[cursorPos.line][0].kind).chip
                  }`}
                >
                  Ln {cursorPos.line}
                </span>
                <span className="truncate font-medium">
                  {lineMap[cursorPos.line][0].message}
                </span>
                {lineMap[cursorPos.line][0].hint && (
                  <span className="hidden md:inline text-slate-400 truncate">
                    — {lineMap[cursorPos.line][0].hint}
                  </span>
                )}
              </div>
              {onQuickFixMistake && (
                <button
                  type="button"
                  onClick={() => onQuickFixMistake(lineMap[cursorPos.line][0])}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#3B66FF] hover:bg-[#2F56E0] text-white text-[10px] font-semibold shrink-0 cursor-pointer transition-colors"
                  title="Apply single-line fix for this mistake"
                >
                  <Check className="w-2.5 h-2.5" />
                  <span>Fix Line</span>
                </button>
              )}
            </>
          ) : (
            <div className="min-w-0 flex items-center gap-2 text-slate-400 truncate">
              <span className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-white/[0.05] text-slate-300 shrink-0">
                Ln {cursorPos.line}
              </span>
              <span className="truncate">
                {mistakes.length > 0
                  ? 'Line syntax looks clean — click any pill above or move cursor to an underlined line for tips.'
                  : 'All checks passed on this line! Click Check Code above to complete.'}
              </span>
            </div>
          )}
        </div>
      )}

      {/* 4. EDITOR STATUS BAR */}
      <div className="h-7 border-t px-3 flex items-center justify-between gap-2 text-[11px] font-mono shrink-0 select-none overflow-hidden bg-[#141C21] border-white/[0.08] text-slate-400">
        {/* Left Status info */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="flex items-center gap-1.5 font-medium text-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B66FF]" />
            <span>HTML / CSS</span>
          </span>
          <span className="hidden sm:inline opacity-75 tabular-nums">{codeLines.length} lines</span>
          {mistakes.length > 0 && (
            <span className="text-[#FFA28D] tabular-nums">{mistakes.length} active issue{mistakes.length === 1 ? '' : 's'}</span>
          )}
        </div>

        {/* Right Status info */}
        <div className="flex items-center gap-3 shrink-0 tabular-nums">
          <span>Ln {cursorPos.line}, Col {cursorPos.col}</span>
          <span className="hidden sm:inline opacity-75">Spaces: 2</span>
          <span className="hidden md:inline opacity-75">UTF-8</span>
        </div>
      </div>
    </div>
  );
}
