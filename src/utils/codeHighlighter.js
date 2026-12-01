/**
 * VS Code Syntax Highlighter for CodeSpot
 * Implements pixel-perfect VS Code Dark+ and Light+ theme tokenization for HTML & CSS.
 */

export const VSCODE_THEMES = {
  dark: {
    bg: '#212127',
    gutterBg: '#212127',
    gutterBorder: '#32323D',
    gutterText: '#79798C',
    activeGutterText: '#8F7CE4',
    activeLineBg: 'rgba(143, 124, 228, 0.14)',
    text: '#DEEEEE',
    tagBracket: '#4D4D5C',
    tagName: '#8F7CE4',
    attrName: '#D3E9E9',
    attrValue: '#B8A8F8',
    comment: '#79798C',
    cssProp: '#D3E9E9',
    cssVal: '#B8A8F8',
    cssNumber: '#8F7CE4',
    cssFunc: '#8F7CE4',
    cssPunct: '#79798C',
    cssBracket: '#8F7CE4',
    cssSelector: '#8F7CE4',
    selection: 'rgba(143, 124, 228, 0.35)',
    caret: '#8F7CE4'
  },
  light: {
    bg: '#DEEEEE',
    gutterBg: '#D3E9E9',
    gutterBorder: '#BFDEDE',
    gutterText: '#545760',
    activeGutterText: '#8F7CE4',
    activeLineBg: 'rgba(143, 124, 228, 0.12)',
    text: '#212127',
    tagBracket: '#889898',
    tagName: '#8F7CE4',
    attrName: '#212127',
    attrValue: '#6A56C6',
    comment: '#64748B',
    cssProp: '#212127',
    cssVal: '#6A56C6',
    cssNumber: '#8F7CE4',
    cssFunc: '#8F7CE4',
    cssPunct: '#64748B',
    cssBracket: '#8F7CE4',
    cssSelector: '#8F7CE4',
    selection: 'rgba(143, 124, 228, 0.25)',
    caret: '#8F7CE4'
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Highlights CSS content (inside <style> or style attributes)
 */
function highlightCssContent(css, theme) {
  return css.replace(
    /(\/\*[\s\S]*?\*\/)|([.#]?[a-zA-Z0-9_-]+(?:\s*,\s*[.#]?[a-zA-Z0-9_-]+)*\s*\{)|([a-zA-Z-]+)\s*(:)|([a-zA-Z-]+)\(|(#[a-fA-F0-9]{3,8}\b)|(-?\d+(?:\.\d+)?(?:px|%|rem|em|vh|vw|s|ms|deg|fr)?)|([a-zA-Z-]+)|([{}();,])/g,
    (match, comment, selectorRule, prop, colon, func, hex, num, ident, punct) => {
      if (comment) {
        return `<span style="color:${theme.comment};font-style:italic">${escapeHtml(comment)}</span>`;
      }
      if (selectorRule) {
        // e.g. ".card {" or "h1 {"
        const braceIdx = selectorRule.lastIndexOf('{');
        const selectorText = selectorRule.slice(0, braceIdx);
        return `<span style="color:${theme.cssSelector}">${escapeHtml(selectorText)}</span><span style="color:${theme.cssBracket}">{</span>`;
      }
      if (prop) {
        return `<span style="color:${theme.cssProp}">${escapeHtml(prop)}</span><span style="color:${theme.cssPunct}">${escapeHtml(colon)}</span>`;
      }
      if (func) {
        return `<span style="color:${theme.cssFunc}">${escapeHtml(func)}</span><span style="color:${theme.cssPunct}">(</span>`;
      }
      if (hex) {
        return `<span style="color:${theme.cssVal}">${escapeHtml(hex)}</span>`;
      }
      if (num) {
        return `<span style="color:${theme.cssNumber}">${escapeHtml(num)}</span>`;
      }
      if (ident) {
        return `<span style="color:${theme.cssVal}">${escapeHtml(ident)}</span>`;
      }
      if (punct) {
        const color = (punct === '{' || punct === '}') ? theme.cssBracket : theme.cssPunct;
        return `<span style="color:${color}">${escapeHtml(punct)}</span>`;
      }
      return escapeHtml(match);
    }
  );
}

/**
 * Highlights attributes inside an HTML tag
 */
function highlightAttributes(attrsString, theme) {
  let out = '';
  const regex = /([\s]+)|([a-zA-Z0-9_\-:@.]+)(?:(=)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  let lastIndex = 0;

  while ((match = regex.exec(attrsString)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(attrsString.slice(lastIndex, match.index));
    }
    lastIndex = regex.lastIndex;

    const [, ws, attrName, eq, doubleVal, singleVal, rawVal] = match;

    if (ws) {
      out += ws;
      continue;
    }

    if (attrName) {
      out += `<span style="color:${theme.attrName}">${escapeHtml(attrName)}</span>`;
    }

    if (eq) {
      out += `<span style="color:${theme.text}">=</span>`;
    }

    if (doubleVal !== undefined) {
      if (attrName && attrName.toLowerCase() === 'style') {
        out += `<span style="color:${theme.attrValue}">&quot;</span>`;
        out += highlightCssContent(doubleVal, theme);
        out += `<span style="color:${theme.attrValue}">&quot;</span>`;
      } else {
        out += `<span style="color:${theme.attrValue}">&quot;${escapeHtml(doubleVal)}&quot;</span>`;
      }
    } else if (singleVal !== undefined) {
      if (attrName && attrName.toLowerCase() === 'style') {
        out += `<span style="color:${theme.attrValue}">&#39;</span>`;
        out += highlightCssContent(singleVal, theme);
        out += `<span style="color:${theme.attrValue}">&#39;</span>`;
      } else {
        out += `<span style="color:${theme.attrValue}">&#39;${escapeHtml(singleVal)}&#39;</span>`;
      }
    } else if (rawVal !== undefined) {
      out += `<span style="color:${theme.attrValue}">${escapeHtml(rawVal)}</span>`;
    }
  }

  if (lastIndex < attrsString.length) {
    out += escapeHtml(attrsString.slice(lastIndex));
  }

  return out;
}

/**
 * Main HTML syntax highlighter function
 * Returns sanitized, colored HTML span markup.
 */
export function highlightHtml(rawCode, isDark = true) {
  if (!rawCode) return '';
  const theme = isDark ? VSCODE_THEMES.dark : VSCODE_THEMES.light;
  
  let result = '';
  let i = 0;
  const len = rawCode.length;

  while (i < len) {
    // 1. HTML Comments <!-- ... -->
    if (rawCode.slice(i, i + 4) === '<!--') {
      const endComment = rawCode.indexOf('-->', i + 4);
      if (endComment === -1) {
        result += `<span style="color:${theme.comment};font-style:italic">${escapeHtml(rawCode.slice(i))}</span>`;
        break;
      } else {
        const comment = rawCode.slice(i, endComment + 3);
        result += `<span style="color:${theme.comment};font-style:italic">${escapeHtml(comment)}</span>`;
        i = endComment + 3;
        continue;
      }
    }

    // 2. <style> block
    const styleOpenMatch = rawCode.slice(i).match(/^<style\b([^>]*)>/i);
    if (styleOpenMatch) {
      const fullOpenTag = styleOpenMatch[0];
      const attrsStr = styleOpenMatch[1];
      result += `<span style="color:${theme.tagBracket}">&lt;</span><span style="color:${theme.tagName}">style</span>`;
      if (attrsStr) {
        result += highlightAttributes(attrsStr, theme);
      }
      result += `<span style="color:${theme.tagBracket}">&gt;</span>`;
      i += fullOpenTag.length;

      const endStyle = rawCode.slice(i).search(/<\/style>/i);
      if (endStyle === -1) {
        result += highlightCssContent(rawCode.slice(i), theme);
        break;
      } else {
        const cssContent = rawCode.slice(i, i + endStyle);
        result += highlightCssContent(cssContent, theme);
        i += endStyle;
        result += `<span style="color:${theme.tagBracket}">&lt;/</span><span style="color:${theme.tagName}">style</span><span style="color:${theme.tagBracket}">&gt;</span>`;
        i += 8; // '</style>'.length
        continue;
      }
    }

    // 3. DOCTYPE
    const doctypeMatch = rawCode.slice(i).match(/^<!DOCTYPE\s+([^>]+)>/i);
    if (doctypeMatch) {
      result += `<span style="color:${theme.tagBracket}">&lt;!</span><span style="color:${theme.tagName}">DOCTYPE</span> <span style="color:${theme.attrName}">${escapeHtml(doctypeMatch[1])}</span><span style="color:${theme.tagBracket}">&gt;</span>`;
      i += doctypeMatch[0].length;
      continue;
    }

    // 4. Closing Tag </tag>
    const closeTagMatch = rawCode.slice(i).match(/^<\/([a-zA-Z0-9-]+)\s*>/);
    if (closeTagMatch) {
      result += `<span style="color:${theme.tagBracket}">&lt;/</span><span style="color:${theme.tagName}">${escapeHtml(closeTagMatch[1])}</span><span style="color:${theme.tagBracket}">&gt;</span>`;
      i += closeTagMatch[0].length;
      continue;
    }

    // 5. Opening or Self-closing Tag <tag ...> or <tag .../>
    const openTagMatch = rawCode.slice(i).match(/^<([a-zA-Z0-9-]+)([\s\S]*?)(\/?)>/);
    if (openTagMatch) {
      const tagName = openTagMatch[1];
      const attrs = openTagMatch[2];
      const isSelfClosing = openTagMatch[3] === '/';
      
      result += `<span style="color:${theme.tagBracket}">&lt;</span><span style="color:${theme.tagName}">${escapeHtml(tagName)}</span>`;
      if (attrs) {
        result += highlightAttributes(attrs, theme);
      }
      result += `<span style="color:${theme.tagBracket}">${isSelfClosing ? '/&gt;' : '&gt;'}</span>`;
      i += openTagMatch[0].length;
      continue;
    }

    // 6. Plain text / content between tags
    const nextTag = rawCode.indexOf('<', i);
    if (nextTag === -1) {
      result += `<span style="color:${theme.text}">${escapeHtml(rawCode.slice(i))}</span>`;
      break;
    } else if (nextTag === i) {
      // Stray '<' or unclosed bracket
      result += `<span style="color:${theme.tagBracket}">&lt;</span>`;
      i++;
    } else {
      const textContent = rawCode.slice(i, nextTag);
      result += `<span style="color:${theme.text}">${escapeHtml(textContent)}</span>`;
      i = nextTag;
    }
  }

  return result;
}
