/**
 * Lightweight deterministic HTML + CSS formatter and rule evaluator for CodeSpot.
 * Turns minified single-line or unevenly indented markup into clean
 * 2-space indented VS Code style formatting, and provides comment-safe rule checks.
 */

const VOID_TAGS = new Set([
  '!doctype',
  'meta',
  'link',
  'img',
  'input',
  'br',
  'hr',
  'source',
  'wbr'
]);

const INLINE_TAGS = new Set([
  'a',
  'abbr',
  'b',
  'cite',
  'code',
  'em',
  'i',
  'kbd',
  'label',
  'mark',
  'option',
  'small',
  'span',
  'strong',
  'sub',
  'sup',
  'time',
  'u'
]);

export function stripCodeComments(rawCode = '') {
  return String(rawCode || '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ');
}

export function evaluateRule(rule, code = '') {
  if (!rule) return false;
  const clean = stripCodeComments(code);
  const patterns =
    Array.isArray(rule.allPatterns) && rule.allPatterns.length > 0
      ? rule.allPatterns
      : rule.pattern
        ? [rule.pattern]
        : [];

  if (patterns.length === 0) return false;

  const collapsed = clean.replace(/\s+/g, ' ').trim();
  const compactTags = collapsed.replace(/>\s+/g, '>').replace(/\s+</g, '<');
  for (const pat of patterns) {
    try {
      const re = new RegExp(pat, 'is');
      if (!re.test(clean) && !re.test(collapsed) && !re.test(compactTags)) {
        return false;
      }
    } catch {
      const lowerPat = String(pat).toLowerCase();
      if (
        !clean.toLowerCase().includes(lowerPat) &&
        !collapsed.toLowerCase().includes(lowerPat) &&
        !compactTags.toLowerCase().includes(lowerPat)
      ) {
        return false;
      }
    }
  }

  if (rule.forbidPattern) {
    try {
      if (new RegExp(rule.forbidPattern, 'i').test(clean)) {
        return false;
      }
    } catch {
      // Ignore invalid forbidPattern
    }
  }

  return true;
}

export function formatCssBlock(cssText, baseIndent = '  ') {
  const clean = String(cssText || '').replace(/\r\n?/g, '\n').trim();
  if (!clean) return '';

  let out = '';
  let depth = 0;
  let parenDepth = 0;
  let inQuote = null;
  let inComment = false;
  let token = '';

  const indent = (level) => baseIndent + '  '.repeat(Math.max(0, level));

  const flushLine = () => {
    const t = token.replace(/\s+/g, ' ').trim();
    token = '';
    return t;
  };

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    const next = clean[i + 1] || '';

    if (inComment) {
      token += ch;
      if (ch === '*' && next === '/') {
        token += '/';
        i += 1;
        inComment = false;
        const cLine = flushLine();
        if (cLine) {
          out += `${indent(depth)}${cLine}\n`;
        }
      }
      continue;
    }

    if (inQuote) {
      token += ch;
      if (ch === inQuote && clean[i - 1] !== '\\') {
        inQuote = null;
      }
      continue;
    }

    if (ch === '/' && next === '*') {
      const pre = flushLine();
      if (pre) out += `${indent(depth)}${pre}\n`;
      token = '/*';
      i += 1;
      inComment = true;
      continue;
    }

    if (ch === '"' || ch === "'") {
      inQuote = ch;
      token += ch;
      continue;
    }

    if (ch === '(') {
      parenDepth += 1;
      token += ch;
      continue;
    }

    if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
      token += ch;
      continue;
    }

    if (ch === '{' && parenDepth === 0) {
      const sel = flushLine();
      out += sel ? `${indent(depth)}${sel} {\n` : `${indent(depth)}{\n`;
      depth += 1;
      continue;
    }

    if (ch === ';' && parenDepth === 0) {
      const decl = flushLine();
      if (decl) {
        out += `${indent(depth)}${decl};\n`;
      }
      continue;
    }

    if (ch === '}' && parenDepth === 0) {
      const rem = flushLine();
      if (rem) {
        out += `${indent(depth)}${rem}${rem.endsWith(';') ? '' : ';'}\n`;
      }
      depth = Math.max(0, depth - 1);
      out += `${indent(depth)}}\n`;
      if (depth === 0) out += '\n';
      continue;
    }

    token += ch;
  }

  const tail = flushLine();
  if (tail) out += `${indent(depth)}${tail}\n`;

  return out.replace(/\n{3,}/g, '\n\n').trimEnd();
}

export function formatHtmlCss(rawCode = '') {
  let code = String(rawCode || '').replace(/\r\n?/g, '\n').trim();
  if (!code) return '';

  // Unescape literal "\n" when a model double-escapes JSON newlines
  if (!code.includes('\n') && /\\n/.test(code)) {
    code = code.replace(/\\n/g, '\n').replace(/\\t/g, '  ');
  }

  // For HTML snippets (not full <html> docs) where <style> was appended at the end, move <style> cleanly to top
  const isFullDoc = /<!doctype\s+html|<html[\s>]/i.test(code);
  if (!isFullDoc) {
    const trailingStyles = [];
    const stripped = code.replace(/<style(\b[^>]*)?>([\s\S]*?)<\/style>/gi, (full) => {
      trailingStyles.push(full);
      return '';
    }).trim();
    if (trailingStyles.length > 0 && !code.trimStart().toLowerCase().startsWith('<style')) {
      code = `${trailingStyles.join('\n')}\n\n${stripped}`;
    }
  }

  // Extract <style> blocks to protect CSS formatting inside HTML parsing
  const stylePlaceholders = [];
  const withoutStyles = code.replace(/<style(\b[^>]*)?>([\s\S]*?)<\/style>/gi, (_, attrs = '', css) => {
    const idx = stylePlaceholders.length;
    const formattedCss = formatCssBlock(css, '  ');
    const open = `<style${attrs || ''}>`;
    stylePlaceholders.push(
      formattedCss ? `${open}\n${formattedCss}\n</style>` : `${open}</style>`
    );
    return `\n<!--__CODESPOT_STYLE_${idx}__-->\n`;
  });

  // Tokenize comments, tags (handling > inside quoted attribute strings & empty <> tags), and text runs
  const tokens =
    withoutStyles.match(/<!--[\s\S]*?-->|<\/?\s*>|<\/?[a-zA-Z0-9!-](?:[^>"']|"[^"]*"|'[^']*')*>|<\s+[^>]*>|[^<]+/g) || [];

  const lines = [];
  let depth = 0;

  const getTagInfo = (tok) => {
    const trimmed = tok.trim();
    if (trimmed.startsWith('<!--')) return { type: 'comment', text: trimmed };
    if (trimmed.startsWith('<!')) return { type: 'doctype', text: trimmed };
    if (trimmed === '<>') return { type: 'open', tag: '', text: '<>' };
    if (trimmed === '</>') return { type: 'close', tag: '', text: '</>' };
    const closeMatch = trimmed.match(/^<\/\s*([a-zA-Z0-9-]+)\s*>$/);
    if (closeMatch) return { type: 'close', tag: closeMatch[1].toLowerCase(), text: trimmed };
    const openEmptyTag = trimmed.match(/^<\s+([a-zA-Z-]+\s*=[\s\S]*)$/);
    if (openEmptyTag) {
      return { type: trimmed.endsWith('/>') ? 'void' : 'open', tag: '', text: trimmed };
    }
    const openMatch = trimmed.match(/^<\s*([a-zA-Z0-9-]+)/);
    if (openMatch) {
      const tag = openMatch[1].toLowerCase();
      const selfClosing = trimmed.endsWith('/>') || VOID_TAGS.has(tag);
      return { type: selfClosing ? 'void' : 'open', tag, text: trimmed };
    }
    return { type: 'text', text: trimmed };
  };

  for (let i = 0; i < tokens.length; i += 1) {
    const rawTok = tokens[i];
    if (!rawTok || !rawTok.trim()) continue;

    const info = getTagInfo(rawTok);

    if (info.type === 'comment') {
      const styleRef = info.text.match(/^<!--__CODESPOT_STYLE_(\d+)__-->$/);
      if (styleRef) {
        const blockLines = stylePlaceholders[Number(styleRef[1])].split('\n');
        blockLines.forEach((line) => {
          lines.push(line.trim() ? `${'  '.repeat(depth)}${line}` : '');
        });
      } else {
        lines.push(`${'  '.repeat(depth)}${info.text}`);
      }
      continue;
    }

    if (info.type === 'doctype' || info.type === 'void') {
      lines.push(`${'  '.repeat(depth)}${info.text.replace(/\s+/g, ' ')}`);
      continue;
    }

    if (info.type === 'open') {
      const cleanOpen = info.text.replace(/\s+/g, ' ');
      const nextTok = tokens[i + 1];
      const thirdTok = tokens[i + 2];
      const nextIsText = nextTok && !nextTok.trim().startsWith('<');
      const thirdIsClose =
        thirdTok &&
        getTagInfo(thirdTok).type === 'close' &&
        getTagInfo(thirdTok).tag === info.tag;

      if (nextIsText && thirdIsClose) {
        const inlineText = nextTok.replace(/\s+/g, ' ').trim();
        if (inlineText.length <= 120) {
          lines.push(`${'  '.repeat(depth)}${cleanOpen}${inlineText}</${info.tag}>`);
          i += 2;
          continue;
        }
      }

      if (
        nextTok &&
        getTagInfo(nextTok).type === 'close' &&
        getTagInfo(nextTok).tag === info.tag
      ) {
        lines.push(`${'  '.repeat(depth)}${cleanOpen}</${info.tag}>`);
        i += 1;
        continue;
      }

      if (INLINE_TAGS.has(info.tag) && !nextTok?.includes('<!--')) {
        lines.push(`${'  '.repeat(depth)}${cleanOpen}`);
        depth += 1;
        continue;
      }

      lines.push(`${'  '.repeat(depth)}${cleanOpen}`);
      depth += 1;
      continue;
    }

    if (info.type === 'close') {
      depth = Math.max(0, depth - 1);
      lines.push(`${'  '.repeat(depth)}</${info.tag}>`);
      continue;
    }

    if (info.type === 'text') {
      const textClean = info.text.replace(/\s+/g, ' ').trim();
      if (textClean) {
        lines.push(`${'  '.repeat(depth)}${textClean}`);
      }
    }
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
