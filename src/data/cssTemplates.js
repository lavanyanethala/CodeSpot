/**
 * CSS Syllabus Templates (11 Topics × 3 Levels = 33 Templates)
 * Topics:
 * 1. Class selector
 * 2. Descendant selector
 * 3. :hover selector
 * 4. Color and background-color
 * 5. Background properties (color, image, size, repeat, position)
 * 6. Box model (margin, padding, border)
 * 7. Border radius
 * 8. text-align
 * 9. text-decoration
 * 10. Flexbox (flex-direction, justify-content, align-items)
 * 11. Media queries & Breakpoints (mobile, tablet, desktop)
 */

export const CSS_TEMPLATES = [
  // 1. CLASS SELECTOR
  {
    id: 'css-class-basic',
    category: 'CSS',
    topic: 'Class selector',
    subtopic: 'Class selector · Basic',
    title: 'Class Selector Basic: Missing Dot Prefix',
    difficulty: 'Basic',
    summary: 'Fix a CSS class selector missing the leading dot (.) so the card styles apply.',
    objective: 'Change `card {` to `.card {` in the <style> block.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      background: #f8fafc;
      }
      .card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 16px;
      color: #0f172a;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h3>Class Selector</h3>
      <p>Styled with .card</p>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      background: #f8fafc;
      }
      /* BUG: Missing dot (.) before class name */
      card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 16px;
      color: #0f172a;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h3>Class Selector</h3>
      <p>Styled with .card</p>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'cls-b1', shortLabel: 'Add . before card', description: 'Use .card { ... } class selector', hint: 'Prefix card with a dot: .card {', pattern: '\\.card\\s*\\{' }
    ],
    hints: ['CSS class selectors always start with a dot (.).']
  },
  {
    id: 'css-class-medium',
    category: 'CSS',
    topic: 'Class selector',
    subtopic: 'Class selector · Medium',
    title: 'Class Selector Medium: Multiple Classes on One Element',
    difficulty: 'Medium',
    summary: 'Fix mismatched class names between HTML and CSS for primary and pill badges.',
    objective: 'Match `.badge` and `.badge-primary` in CSS with `<span class="badge badge-primary">`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      }
      .badge-primary {
      background: #3b66ff;
      color: #ffffff;
      }
    </style>
  </head>
  <body>
    <span class="badge badge-primary">Active Track</span>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      }
      /* BUG: Using #id selector instead of .class selector */
      #badge-primary {
      background: #3b66ff;
      color: #ffffff;
      }
    </style>
  </head>
  <body>
    <span class="badge badge-primary">Active Track</span>
  </body>
</html>`,
    expectedRules: [
      { id: 'cls-m1', shortLabel: 'Use .badge-primary', description: 'Change #badge-primary to .badge-primary', hint: 'Replace #badge-primary with .badge-primary.', pattern: '\\.badge-primary\\s*\\{', forbidPattern: '#badge-primary' }
    ],
    hints: ['Use . for class attributes and # only for id attributes.']
  },
  {
    id: 'css-class-hard',
    category: 'CSS',
    topic: 'Class selector',
    subtopic: 'Class selector · Hard',
    title: 'Class Selector Hard: Chained .btn.btn-coral Selector',
    difficulty: 'Hard',
    summary: 'Style a button using a chained class selector `.btn.btn-coral` and fix HTML class typos.',
    objective: 'Use `.btn.btn-coral` in CSS and `class="btn btn-coral"` in HTML.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 10px;
      font-weight: 700;
      cursor: pointer;
      }
      .btn.btn-coral {
      background: #ff6b4a;
      color: #ffffff;
      }
    </style>
  </head>
  <body>
    <button class="btn btn-coral">Start Challenge</button>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 10px;
      font-weight: 700;
      cursor: pointer;
      }
      /* BUG: Space between .btn and .btn-coral targets a child instead of the same element */
      .btn .btn-coral {
      background: #ff6b4a;
      color: #ffffff;
      }
    </style>
  </head>
  <body>
    <button class="btn btn-coral">Start Challenge</button>
  </body>
</html>`,
    expectedRules: [
      { id: 'cls-h1', shortLabel: 'Chain .btn.btn-coral', description: 'Remove space between .btn and .btn-coral', hint: 'Write .btn.btn-coral { without a space.', pattern: '\\.btn\\.btn-coral\\s*\\{' }
    ],
    hints: ['.btn.btn-coral (no space) matches an element with BOTH classes.']
  },

  // 2. DESCENDANT SELECTOR
  {
    id: 'css-desc-basic',
    category: 'CSS',
    topic: 'Descendant selector',
    subtopic: 'Descendant selector · Basic',
    title: 'Descendant Selector Basic: Style Links Inside Nav',
    difficulty: 'Basic',
    summary: 'Target only `<a>` tags inside `.nav` without affecting links outside.',
    objective: 'Fix `.nav, a` to `.nav a` so only navbar links turn white.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .nav {
      background: #0f172a;
      padding: 12px 16px;
      border-radius: 10px;
      }
      .nav a {
      color: #ffffff;
      margin-right: 14px;
      text-decoration: none;
      font-weight: 600;
      }
    </style>
  </head>
  <body>
    <div class="nav">
      <a href="#">Home</a>
      <a href="#">Docs</a>
    </div>
    <p>
      <a href="#">External Link</a>
    </p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .nav {
      background: #0f172a;
      padding: 12px 16px;
      border-radius: 10px;
      }
      /* BUG: Comma targets .nav AND all <a> tags everywhere */
      .nav, a {
      color: #ffffff;
      margin-right: 14px;
      text-decoration: none;
      font-weight: 600;
      }
    </style>
  </head>
  <body>
    <div class="nav">
      <a href="#">Home</a>
      <a href="#">Docs</a>
    </div>
    <p>
      <a href="#">External Link</a>
    </p>
  </body>
</html>`,
    expectedRules: [
      { id: 'desc-b1', shortLabel: 'Use .nav a', description: 'Remove comma to make .nav a a descendant selector', hint: 'Change .nav, a { to .nav a {.', pattern: '\\.nav\\s+a\\s*\\{' }
    ],
    hints: ['A space between selectors (.nav a) selects descendants inside .nav.']
  },
  {
    id: 'css-desc-medium',
    category: 'CSS',
    topic: 'Descendant selector',
    subtopic: 'Descendant selector · Medium',
    title: 'Descendant Selector Medium: Card Headings & Paragraphs',
    difficulty: 'Medium',
    summary: 'Style `h3` and `p` inside `.feature-card` using descendant selectors.',
    objective: 'Fix `.feature-card>h3` / missing `.feature-card p` so both heading and paragraph inside `.feature-card` are styled.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .feature-card {
      background: #eef2ff;
      padding: 16px;
      border-radius: 12px;
      }
      .feature-card h3 {
      color: #1e3a8a;
      margin: 0 0 6px;
      }
      .feature-card p {
      color: #475569;
      margin: 0;
      }
    </style>
  </head>
  <body>
    <div class="feature-card">
      <div>
        <h3>Fast Preview</h3>
        <p>Updates as you type.</p>
      </div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .feature-card {
      background: #eef2ff;
      padding: 16px;
      border-radius: 12px;
      }
      .feature-card h3 {
      color: #1e3a8a;
      margin: 0 0 6px;
      }
      /* BUG: Missing .feature-card parent selector */
      p {
      color: #475569;
      margin: 0;
      }
    </style>
  </head>
  <body>
    <div class="feature-card">
      <div>
        <h3>Fast Preview</h3>
        <p>Updates as you type.</p>
      </div>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'desc-m1', shortLabel: 'Use .feature-card p', description: 'Scope paragraph styling with .feature-card p', hint: 'Change p { to .feature-card p {.', pattern: '\\.feature-card\\s+p\\s*\\{' }
    ],
    hints: ['Descendant selectors match elements at any nesting depth inside the parent.']
  },
  {
    id: 'css-desc-hard',
    category: 'CSS',
    topic: 'Descendant selector',
    subtopic: 'Descendant selector · Hard',
    title: 'Descendant Selector Hard: Multi-Level Menu List',
    difficulty: 'Hard',
    summary: 'Style `.sidebar ul li a` without affecting `.content a` links.',
    objective: 'Write `.sidebar ul li a { color: #38bdf8; text-decoration: none; }` and fix the broken selector.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      display: flex;
      gap: 16px;
      padding: 16px;
      }
      .sidebar {
      background: #0f172a;
      padding: 14px;
      border-radius: 10px;
      }
      .sidebar ul {
      list-style: none;
      padding: 0;
      margin: 0;
      }
      .sidebar ul li a {
      color: #38bdf8;
      text-decoration: none;
      display: block;
      padding: 4px 0;
      }
    </style>
  </head>
  <body>
    <aside class="sidebar">
      <ul>
        <li>
          <a href="#">Overview</a>
        </li>
        <li>
          <a href="#">Tasks</a>
        </li>
      </ul>
    </aside>
    <main class="content">
      <a href="#">Read Guide</a>
    </main>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      display: flex;
      gap: 16px;
      padding: 16px;
      }
      .sidebar {
      background: #0f172a;
      padding: 14px;
      border-radius: 10px;
      }
      .sidebar ul {
      list-style: none;
      padding: 0;
      margin: 0;
      }
      /* BUG: Typo in descendant chain (.sidebar ul il a) */
      .sidebar ul il a {
      color: #38bdf8;
      text-decoration: none;
      display: block;
      padding: 4px 0;
      }
    </style>
  </head>
  <body>
    <aside class="sidebar">
      <ul>
        <li>
          <a href="#">Overview</a>
        </li>
        <li>
          <a href="#">Tasks</a>
        </li>
      </ul>
    </aside>
    <main class="content">
      <a href="#">Read Guide</a>
    </main>
  </body>
</html>`,
    expectedRules: [
      { id: 'desc-h1', shortLabel: 'Fix .sidebar ul li a', description: 'Fix il typo to li in .sidebar ul li a', hint: 'Change .sidebar ul il a to .sidebar ul li a.', pattern: '\\.sidebar\\s+ul\\s+li\\s+a\\s*\\{' }
    ],
    hints: ['Check every tag name in the descendant chain: .sidebar ul li a.']
  },

  // 3. :HOVER SELECTOR
  {
    id: 'css-hover-basic',
    category: 'CSS',
    topic: ':hover selector',
    subtopic: ':hover selector · Basic',
    title: ':hover Basic: Button Hover Color',
    difficulty: 'Basic',
    summary: 'Fix a `:hover` pseudo-class syntax typo (space before `:hover` or wrong colon).',
    objective: 'Change `.cta-btn :hover` to `.cta-btn:hover` so the button itself changes color on hover.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      }
      .cta-btn {
      background: #3b66ff;
      color: #fff;
      border: none;
      padding: 10px 18px;
      border-radius: 999px;
      cursor: pointer;
      }
      .cta-btn:hover {
      background: #ff6b4a;
      }
    </style>
  </head>
  <body>
    <button class="cta-btn">Hover Me</button>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      }
      .cta-btn {
      background: #3b66ff;
      color: #fff;
      border: none;
      padding: 10px 18px;
      border-radius: 999px;
      cursor: pointer;
      }
      /* BUG: Space before :hover targets children instead of the button */
      .cta-btn :hover {
      background: #ff6b4a;
      }
    </style>
  </head>
  <body>
    <button class="cta-btn">Hover Me</button>
  </body>
</html>`,
    expectedRules: [
      { id: 'hov-b1', shortLabel: 'Use .cta-btn:hover', description: 'Remove space before :hover', hint: 'Write .cta-btn:hover { with no space before :hover.', pattern: '\\.cta-btn:hover\\s*\\{' }
    ],
    hints: ['Pseudo-classes attach directly with no space: .cta-btn:hover.']
  },
  {
    id: 'css-hover-medium',
    category: 'CSS',
    topic: ':hover selector',
    subtopic: ':hover selector · Medium',
    title: ':hover Medium: Card Lift & Border Highlight',
    difficulty: 'Medium',
    summary: 'Add smooth transition and `:hover` border/transform on `.info-card`.',
    objective: 'Fix `.info-card::hover` (double colon) to `.info-card:hover`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      }
      .info-card {
      padding: 16px;
      border: 2px solid #e2e8f0;
      border-radius: 14px;
      transition: all 0.2s ease;
      }
      .info-card:hover {
      border-color: #3b66ff;
      transform: translateY(-4px);
      }
    </style>
  </head>
  <body>
    <div class="info-card">
      <h4>Interactive Card</h4>
      <p>Hover to highlight</p>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      }
      .info-card {
      padding: 16px;
      border: 2px solid #e2e8f0;
      border-radius: 14px;
      transition: all 0.2s ease;
      }
      /* BUG: Pseudo-class uses single colon (:hover), not ::hover */
      .info-card::hover {
      border-color: #3b66ff;
      transform: translateY(-4px);
      }
    </style>
  </head>
  <body>
    <div class="info-card">
      <h4>Interactive Card</h4>
      <p>Hover to highlight</p>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'hov-m1', shortLabel: 'Use single colon :hover', description: 'Change ::hover to :hover', hint: 'Replace .info-card::hover with .info-card:hover.', pattern: '\\.info-card:hover\\s*\\{', forbidPattern: '::hover' }
    ],
    hints: [':hover is a pseudo-class and uses a single colon (:).']
  },
  {
    id: 'css-hover-hard',
    category: 'CSS',
    topic: ':hover selector',
    subtopic: ':hover selector · Hard',
    title: ':hover Hard: Reveal Child Badge on Card Hover',
    difficulty: 'Hard',
    summary: 'Combine `:hover` with a descendant selector (`.tile:hover .tile-tag`) to reveal a badge.',
    objective: 'Fix `.tile .tile-tag:hover` to `.tile:hover .tile-tag` so hovering anywhere on `.tile` reveals `.tile-tag`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      }
      .tile {
      padding: 18px;
      border-radius: 14px;
      background: #0f172a;
      color: #fff;
      cursor: pointer;
      }
      .tile-tag {
      opacity: 0.2;
      color: #38bdf8;
      font-size: 12px;
      transition: opacity 0.2s;
      }
      .tile:hover .tile-tag {
      opacity: 1;
      }
    </style>
  </head>
  <body>
    <div class="tile">
      <h4>Hover Card</h4>
      <span class="tile-tag">Unlocked!</span>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      }
      .tile {
      padding: 18px;
      border-radius: 14px;
      background: #0f172a;
      color: #fff;
      cursor: pointer;
      }
      .tile-tag {
      opacity: 0.2;
      color: #38bdf8;
      font-size: 12px;
      transition: opacity 0.2s;
      }
      /* BUG: :hover is on .tile-tag instead of .tile */
      .tile .tile-tag:hover {
      opacity: 1;
      }
    </style>
  </head>
  <body>
    <div class="tile">
      <h4>Hover Card</h4>
      <span class="tile-tag">Unlocked!</span>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'hov-h1', shortLabel: 'Use .tile:hover .tile-tag', description: 'Move :hover onto .tile', hint: 'Change .tile .tile-tag:hover to .tile:hover .tile-tag.', pattern: '\\.tile:hover\\s+\\.tile-tag\\s*\\{' }
    ],
    hints: ['Put :hover on the parent (.tile:hover .tile-tag) to style a child when the parent is hovered.']
  },

  // 4. COLOR AND BACKGROUND-COLOR
  {
    id: 'css-color-basic',
    category: 'CSS',
    topic: 'Color & background-color',
    subtopic: 'Color & background-color · Basic',
    title: 'Color Basic: Fix Text & Background Properties',
    difficulty: 'Basic',
    summary: 'Fix `text-color` (invalid) and `bgcolor` (invalid CSS) to `color` and `background-color`.',
    objective: 'Use `color: #ffffff;` and `background-color: #0f172a;` inside `.banner`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .banner {
      background-color: #0f172a;
      color: #ffffff;
      padding: 20px;
      border-radius: 12px;
      font-family: sans-serif;
      }
    </style>
  </head>
  <body>
    <div class="banner">
      <h3>Dark Banner</h3>
      <p>Readable contrast</p>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .banner {
      bgcolor: #0f172a;
      text-color: #ffffff;
      padding: 20px;
      border-radius: 12px;
      font-family: sans-serif;
      }
    </style>
  </head>
  <body>
    <div class="banner">
      <h3>Dark Banner</h3>
      <p>Readable contrast</p>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'clr-b1', shortLabel: 'Use background-color and color', description: 'Replace bgcolor and text-color with background-color and color', hint: 'Use background-color: #0f172a; and color: #ffffff;.', allPatterns: ['background-color\\s*:', '(?:^|[;\\s{])color\\s*:'], forbidPattern: '\\b(bgcolor|text-color)\\s*:' }
    ],
    hints: ['CSS uses color for text and background-color for backgrounds.']
  },
  {
    id: 'css-color-medium',
    category: 'CSS',
    topic: 'Color & background-color',
    subtopic: 'Color & background-color · Medium',
    title: 'Color Medium: Hex, RGB & Status Pills',
    difficulty: 'Medium',
    summary: 'Apply accessible foreground and background colors to success and warning alerts.',
    objective: 'Fix `background-colour` spelling and set `color: #065f46;` on `.alert-ok`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .alert-ok {
      background-color: #d1fae5;
      color: #065f46;
      padding: 12px 16px;
      border-radius: 10px;
      font-weight: 600;
      }
    </style>
  </head>
  <body>
    <div class="alert-ok">All checks passed!</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .alert-ok {
      background-colour: #d1fae5;
      colour: #065f46;
      padding: 12px 16px;
      border-radius: 10px;
      font-weight: 600;
      }
    </style>
  </head>
  <body>
    <div class="alert-ok">All checks passed!</div>
  </body>
</html>`,
    expectedRules: [
      { id: 'clr-m1', shortLabel: 'Fix American spelling color', description: 'Replace colour with color', hint: 'Use background-color and color (no "u").', allPatterns: ['background-color\\s*:', '(?:^|[;\\s{])color\\s*:'], forbidPattern: 'colour' }
    ],
    hints: ['CSS always uses American spelling: color and background-color.']
  },
  {
    id: 'css-color-hard',
    category: 'CSS',
    topic: 'Color & background-color',
    subtopic: 'Color & background-color · Hard',
    title: 'Color Hard: RGBA Transparency & Contrast Card',
    difficulty: 'Hard',
    summary: 'Use `rgba()` for a translucent overlay card and high-contrast text.',
    objective: 'Fix `rgb(15, 23, 42, 0.85)` to `rgba(15, 23, 42, 0.85)` and set `color: #f8fafc;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      background: #e0f2fe;
      }
      .glass-box {
      background-color: rgba(15, 23, 42, 0.85);
      color: #f8fafc;
      padding: 20px;
      border-radius: 14px;
      }
    </style>
  </head>
  <body>
    <div class="glass-box">
      <h4>Translucent Card</h4>
      <p>85% dark slate background</p>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 24px;
      background: #e0f2fe;
      }
      .glass-box {
      background-color: rgba(15, 23, 42);
      color: #0f172a;
      padding: 20px;
      border-radius: 14px;
      }
    </style>
  </head>
  <body>
    <div class="glass-box">
      <h4>Translucent Card</h4>
      <p>85% dark slate background</p>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'clr-h1', shortLabel: 'Use 4-arg rgba() & light text', description: 'Set rgba(15, 23, 42, 0.85) and light color #f8fafc', hint: 'Use background-color: rgba(15, 23, 42, 0.85); and color: #f8fafc;.', allPatterns: ['rgba\\(\\s*15\\s*,\\s*23\\s*,\\s*42\\s*,\\s*0\\.85\\s*\\)', 'color\\s*:\\s*#f8fafc'] }
    ],
    hints: ['rgba(r, g, b, alpha) takes 4 values.', 'Dark backgrounds need light text for contrast.']
  },

  // 5. BACKGROUND PROPERTIES (color, image, size, repeat, position)
  {
    id: 'css-bg-basic',
    category: 'CSS',
    topic: 'Background properties',
    subtopic: 'Background properties · Basic',
    title: 'Background Basic: Image & No-Repeat',
    difficulty: 'Basic',
    summary: 'Fix `background-image` URL syntax and stop the background from repeating.',
    objective: 'Set `background-image: url("https://picsum.photos/400/200");` and `background-repeat: no-repeat;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .hero {
      height: 180px;
      background-color: #1e293b;
      background-image: url("https://picsum.photos/400/200");
      background-repeat: no-repeat;
      border-radius: 12px;
      }
    </style>
  </head>
  <body>
    <div class="hero">
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .hero {
      height: 180px;
      background-color: #1e293b;
      background-image: "https://picsum.photos/400/200";
      background-repeat: none;
      border-radius: 12px;
      }
    </style>
  </head>
  <body>
    <div class="hero">
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'bg-b1', shortLabel: 'Use url(...) & no-repeat', description: 'Wrap image in url(...) and use no-repeat', hint: 'Use background-image: url("https://picsum.photos/400/200"); and background-repeat: no-repeat;.', allPatterns: ['background-image\\s*:\\s*url\\(', 'background-repeat\\s*:\\s*no-repeat'] }
    ],
    hints: ['background-image requires url(...).', 'Use no-repeat instead of none.']
  },
  {
    id: 'css-bg-medium',
    category: 'CSS',
    topic: 'Background properties',
    subtopic: 'Background properties · Medium',
    title: 'Background Medium: Cover Size & Center Position',
    difficulty: 'Medium',
    summary: 'Make a hero background image fill the container cleanly without stretching.',
    objective: 'Set `background-size: cover;` and `background-position: center;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .banner {
      height: 200px;
      background-color: #0f172a;
      background-image: url("https://picsum.photos/600/300");
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      border-radius: 14px;
      }
    </style>
  </head>
  <body>
    <div class="banner">
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .banner {
      height: 200px;
      background-color: #0f172a;
      background-image: url("https://picsum.photos/600/300");
      background-size: full;
      background-position: middle;
      background-repeat: no-repeat;
      border-radius: 14px;
      }
    </style>
  </head>
  <body>
    <div class="banner">
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'bg-m1', shortLabel: 'Use cover and center', description: 'Set background-size: cover and background-position: center', hint: 'Replace full with cover and middle with center.', allPatterns: ['background-size\\s*:\\s*cover', 'background-position\\s*:\\s*center'] }
    ],
    hints: ['Valid values are background-size: cover; and background-position: center;.']
  },
  {
    id: 'css-bg-hard',
    category: 'CSS',
    topic: 'Background properties',
    subtopic: 'Background properties · Hard',
    title: 'Background Hard: Full 5-Property Hero Banner',
    difficulty: 'Hard',
    summary: 'Configure color, image, size, repeat, and position together on a hero card.',
    objective: 'Set `background-color`, `background-image`, `background-size: cover`, `background-repeat: no-repeat`, and `background-position: center`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .stage {
      height: 220px;
      padding: 24px;
      color: #fff;
      font-family: sans-serif;
      border-radius: 16px;
      background-color: #0f172a;
      background-image: url("https://picsum.photos/700/350");
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <h3>Hero Stage</h3>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .stage {
      height: 220px;
      padding: 24px;
      color: #fff;
      font-family: sans-serif;
      border-radius: 16px;
      background-color: #0f172a;
      background-image: url("https://picsum.photos/700/350");
      background-size: 100%;
      background-repeat: repeat-none;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <h3>Hero Stage</h3>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'bg-h1', shortLabel: 'Set all 5 background properties', description: 'Use cover, no-repeat, and center position', hint: 'Set background-size: cover; background-repeat: no-repeat; background-position: center;.', allPatterns: ['background-color\\s*:', 'background-image\\s*:', 'background-size\\s*:\\s*cover', 'background-repeat\\s*:\\s*no-repeat', 'background-position\\s*:\\s*center'] }
    ],
    hints: ['Add background-position: center; and fix background-size/repeat.']
  },

  // 6. BOX MODEL (margin, padding, border)
  {
    id: 'css-box-basic',
    category: 'CSS',
    topic: 'Box model',
    subtopic: 'Box model · Basic',
    title: 'Box Model Basic: Padding & Border',
    difficulty: 'Basic',
    summary: 'Add breathing room inside a card with `padding` and a visible `border`.',
    objective: 'Fix `pading` typo to `padding: 16px;` and `border: 2px solid #3b66ff;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .box {
      font-family: sans-serif;
      padding: 16px;
      border: 2px solid #3b66ff;
      margin: 12px;
      }
    </style>
  </head>
  <body>
    <div class="box">Box Model Card</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .box {
      font-family: sans-serif;
      pading: 16px;
      border: 2px #3b66ff;
      margin: 12px;
      }
    </style>
  </head>
  <body>
    <div class="box">Box Model Card</div>
  </body>
</html>`,
    expectedRules: [
      { id: 'box-b1', shortLabel: 'Fix padding & solid border', description: 'Fix pading → padding and add solid to border', hint: 'Use padding: 16px; and border: 2px solid #3b66ff;.', allPatterns: ['padding\\s*:\\s*16px', 'border\\s*:\\s*2px\\s+solid'], forbidPattern: 'pading' }
    ],
    hints: ['border shorthand requires width, style (solid), and color.']
  },
  {
    id: 'css-box-medium',
    category: 'CSS',
    topic: 'Box model',
    subtopic: 'Box model · Medium',
    title: 'Box Model Medium: Centered Container with Margin Auto',
    difficulty: 'Medium',
    summary: 'Center a fixed-width card horizontally using `margin: 24px auto;` and `box-sizing: border-box;`.',
    objective: 'Set `margin: 24px auto;` and `box-sizing: border-box;` on `.panel`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .panel {
      font-family: sans-serif;
      width: 320px;
      padding: 20px;
      border: 2px solid #cbd5e1;
      margin: 24px auto;
      box-sizing: border-box;
      }
    </style>
  </head>
  <body>
    <div class="panel">Centered Box</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .panel {
      font-family: sans-serif;
      width: 320px;
      padding: 20px;
      border: 2px solid #cbd5e1;
      margin: 24px 0;
      }
    </style>
  </head>
  <body>
    <div class="panel">Centered Box</div>
  </body>
</html>`,
    expectedRules: [
      { id: 'box-m1', shortLabel: 'Use margin: 24px auto & border-box', description: 'Center with margin: 24px auto and add box-sizing: border-box', hint: 'Set margin: 24px auto; and box-sizing: border-box;.', allPatterns: ['margin\\s*:\\s*24px\\s+auto', 'box-sizing\\s*:\\s*border-box'] }
    ],
    hints: ['Horizontal centering of a block with width uses auto left/right margins.']
  },
  {
    id: 'css-box-hard',
    category: 'CSS',
    topic: 'Box model',
    subtopic: 'Box model · Hard',
    title: 'Box Model Hard: Asymmetric Spacing & Accent Border',
    difficulty: 'Hard',
    summary: 'Apply directional padding, margin, and a left accent border.',
    objective: 'Set `padding: 14px 20px;`, `margin-bottom: 16px;`, and `border-left: 4px solid #ff6b4a;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .callout {
      font-family: sans-serif;
      background: #fff1ee;
      padding: 14px 20px;
      margin-bottom: 16px;
      border-left: 4px solid #ff6b4a;
      }
    </style>
  </head>
  <body>
    <div class="callout">Important tip for learners!</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .callout {
      font-family: sans-serif;
      background: #fff1ee;
      padding: 14px 20px;
      margin-bottom: 16px;
      border-left: 4px #ff6b4a;
      }
    </style>
  </head>
  <body>
    <div class="callout">Important tip for learners!</div>
  </body>
</html>`,
    expectedRules: [
      { id: 'box-h1', shortLabel: 'Fix border-left style', description: 'Include solid in border-left: 4px solid #ff6b4a', hint: 'Change border-left: 4px #ff6b4a; to border-left: 4px solid #ff6b4a;.', pattern: 'border-left\\s*:\\s*4px\\s+solid\\s+#ff6b4a' }
    ],
    hints: ['border-left also needs a border-style like solid to render.']
  },

  // 7. BORDER RADIUS
  {
    id: 'css-radius-basic',
    category: 'CSS',
    topic: 'Border radius',
    subtopic: 'Border radius · Basic',
    title: 'Border Radius Basic: Rounded Card Corners',
    difficulty: 'Basic',
    summary: 'Fix the `border-curve` typo to `border-radius: 16px;`.',
    objective: 'Replace `border-curve: 16px;` with `border-radius: 16px;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .card {
      font-family: sans-serif;
      background: #eef2ff;
      padding: 20px;
      border-radius: 16px;
      }
    </style>
  </head>
  <body>
    <div class="card">Rounded Card</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .card {
      font-family: sans-serif;
      background: #eef2ff;
      padding: 20px;
      border-curve: 16px;
      }
    </style>
  </head>
  <body>
    <div class="card">Rounded Card</div>
  </body>
</html>`,
    expectedRules: [
      { id: 'rad-b1', shortLabel: 'Use border-radius: 16px', description: 'Replace border-curve with border-radius', hint: 'Change border-curve: 16px; to border-radius: 16px;.', pattern: 'border-radius\\s*:\\s*16px', forbidPattern: 'border-curve' }
    ],
    hints: ['Rounded corners use the border-radius property.']
  },
  {
    id: 'css-radius-medium',
    category: 'CSS',
    topic: 'Border radius',
    subtopic: 'Border radius · Medium',
    title: 'Border Radius Medium: Circle Avatar & Pill Button',
    difficulty: 'Medium',
    summary: 'Turn a square box into a circle (`50%`) and a button into a pill (`9999px`).',
    objective: 'Set `border-radius: 50%;` on `.avatar` and `border-radius: 9999px;` on `.pill`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .avatar {
      width: 56px;
      height: 56px;
      background: #3b66ff;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      font-family: sans-serif;
      font-weight: 700;
      }
      .pill {
      margin-top: 12px;
      padding: 8px 18px;
      background: #ff6b4a;
      color: #fff;
      border: none;
      border-radius: 9999px;
      }
    </style>
  </head>
  <body>
    <div class="avatar">CS</div>
    <button class="pill">Pill CTA</button>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .avatar {
      width: 56px;
      height: 56px;
      background: #3b66ff;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 10px;
      font-family: sans-serif;
      font-weight: 700;
      }
      .pill {
      margin-top: 12px;
      padding: 8px 18px;
      background: #ff6b4a;
      color: #fff;
      border: none;
      border-radius: 4px;
      }
    </style>
  </head>
  <body>
    <div class="avatar">CS</div>
    <button class="pill">Pill CTA</button>
  </body>
</html>`,
    expectedRules: [
      { id: 'rad-m1', shortLabel: 'Use 50% and 9999px', description: 'Set 50% on .avatar and 9999px on .pill', hint: 'Use border-radius: 50%; for .avatar and border-radius: 9999px; for .pill.', allPatterns: ['\\.avatar[\\s\\S]*?border-radius\\s*:\\s*50%', '\\.pill[\\s\\S]*?border-radius\\s*:\\s*9999px'] }
    ],
    hints: ['50% makes a square element a perfect circle.']
  },
  {
    id: 'css-radius-hard',
    category: 'CSS',
    topic: 'Border radius',
    subtopic: 'Border radius · Hard',
    title: 'Border Radius Hard: Custom Corner Shorthand',
    difficulty: 'Hard',
    summary: 'Apply different radii to top-left/bottom-right vs top-right/bottom-left.',
    objective: 'Set `border-radius: 24px 4px 24px 4px;` on `.leaf-card`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .leaf-card {
      font-family: sans-serif;
      background: #ecfdf5;
      border: 2px solid #10b981;
      padding: 20px;
      border-radius: 24px 4px 24px 4px;
      }
    </style>
  </head>
  <body>
    <div class="leaf-card">Asymmetric Corners</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .leaf-card {
      font-family: sans-serif;
      background: #ecfdf5;
      border: 2px solid #10b981;
      padding: 20px;
      border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <div class="leaf-card">Asymmetric Corners</div>
  </body>
</html>`,
    expectedRules: [
      { id: 'rad-h1', shortLabel: 'Use 4-corner radius', description: 'Set border-radius: 24px 4px 24px 4px', hint: 'Change border-radius: 8px; to border-radius: 24px 4px 24px 4px;.', pattern: 'border-radius\\s*:\\s*24px\\s+4px\\s+24px\\s+4px' }
    ],
    hints: ['4-value border-radius order is top-left, top-right, bottom-right, bottom-left.']
  },

  // 8. TEXT-ALIGN
  {
    id: 'css-align-basic',
    category: 'CSS',
    topic: 'text-align',
    subtopic: 'text-align · Basic',
    title: 'text-align Basic: Center Hero Heading',
    difficulty: 'Basic',
    summary: 'Fix `align: center;` to `text-align: center;`.',
    objective: 'Replace `align: center;` with `text-align: center;` inside `.hero`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .hero {
      font-family: sans-serif;
      text-align: center;
      padding: 24px;
      background: #f8fafc;
      }
    </style>
  </head>
  <body>
    <div class="hero">
      <h2>Centered Title</h2>
      <p>Subtitle text</p>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .hero {
      font-family: sans-serif;
      align: center;
      padding: 24px;
      background: #f8fafc;
      }
    </style>
  </head>
  <body>
    <div class="hero">
      <h2>Centered Title</h2>
      <p>Subtitle text</p>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'ta-b1', shortLabel: 'Use text-align: center', description: 'Replace align: center with text-align: center', hint: 'Change align: center; to text-align: center;.', pattern: 'text-align\\s*:\\s*center', forbidPattern: '(?:^|[;\\s{])align\\s*:' }
    ],
    hints: ['Text alignment in CSS is controlled by text-align.']
  },
  {
    id: 'css-align-medium',
    category: 'CSS',
    topic: 'text-align',
    subtopic: 'text-align · Medium',
    title: 'text-align Medium: Left, Center & Right Alignment',
    difficulty: 'Medium',
    summary: 'Align a price right and a title left inside a summary box.',
    objective: 'Set `text-align: right;` on `.amount` and `text-align: center;` on `.title`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .title {
      text-align: center;
      }
      .amount {
      text-align: right;
      font-weight: 700;
      color: #3b66ff;
      }
    </style>
  </head>
  <body>
    <h3 class="title">Invoice</h3>
    <p class="amount">$29.00</p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .title {
      text-align: left;
      }
      .amount {
      text-align: left;
      font-weight: 700;
      color: #3b66ff;
      }
    </style>
  </head>
  <body>
    <h3 class="title">Invoice</h3>
    <p class="amount">$29.00</p>
  </body>
</html>`,
    expectedRules: [
      { id: 'ta-m1', shortLabel: 'Center title & right-align amount', description: 'Use text-align: center on .title and text-align: right on .amount', hint: 'Update .title to center and .amount to right.', allPatterns: ['\\.title[\\s\\S]*?text-align\\s*:\\s*center', '\\.amount[\\s\\S]*?text-align\\s*:\\s*right'] }
    ],
    hints: ['Use text-align: right; for numeric totals.']
  },
  {
    id: 'css-align-hard',
    category: 'CSS',
    topic: 'text-align',
    subtopic: 'text-align · Hard',
    title: 'text-align Hard: Justified Article Copy',
    difficulty: 'Hard',
    summary: 'Use `text-align: justify;` for article body and `text-align: center;` for the heading.',
    objective: 'Set `text-align: center;` on `h2` and `text-align: justify;` on `.article-body`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      h2 {
      text-align: center;
      }
      .article-body {
      text-align: justify;
      line-height: 1.6;
      color: #334155;
      }
    </style>
  </head>
  <body>
    <h2>Editorial</h2>
    <p class="article-body">
      Consistent daily practice helps frontend developers build clean layouts, understand responsive breakpoints, and debug CSS faster.
    </p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      h2 {
      text-align: left;
      }
      .article-body {
      text-align: left;
      line-height: 1.6;
      color: #334155;
      }
    </style>
  </head>
  <body>
    <h2>Editorial</h2>
    <p class="article-body">
      Consistent daily practice helps frontend developers build clean layouts, understand responsive breakpoints, and debug CSS faster.
    </p>
  </body>
</html>`,
    expectedRules: [
      { id: 'ta-h1', shortLabel: 'Use center & justify', description: 'Center h2 and justify .article-body', hint: 'Set h2 { text-align: center; } and .article-body { text-align: justify; }.', allPatterns: ['h2[\\s\\S]*?text-align\\s*:\\s*center', '\\.article-body[\\s\\S]*?text-align\\s*:\\s*justify'] }
    ],
    hints: ['text-align: justify; aligns both left and right edges of paragraph lines.']
  },

  // 9. TEXT-DECORATION
  {
    id: 'css-deco-basic',
    category: 'CSS',
    topic: 'text-decoration',
    subtopic: 'text-decoration · Basic',
    title: 'text-decoration Basic: Remove Link Underline',
    difficulty: 'Basic',
    summary: 'Remove the default underline on `.nav-link` using `text-decoration: none;`.',
    objective: 'Fix `underline: none;` to `text-decoration: none;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .nav-link {
      font-family: sans-serif;
      color: #3b66ff;
      font-weight: 600;
      text-decoration: none;
      }
    </style>
  </head>
  <body>
    <a class="nav-link" href="#">Open Workspace</a>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .nav-link {
      font-family: sans-serif;
      color: #3b66ff;
      font-weight: 600;
      underline: none;
      }
    </style>
  </head>
  <body>
    <a class="nav-link" href="#">Open Workspace</a>
  </body>
</html>`,
    expectedRules: [
      { id: 'dec-b1', shortLabel: 'Use text-decoration: none', description: 'Replace underline: none with text-decoration: none', hint: 'Change underline: none; to text-decoration: none;.', pattern: 'text-decoration\\s*:\\s*none', forbidPattern: '\\bunderline\\s*:' }
    ],
    hints: ['Link underlines are removed with text-decoration: none;.']
  },
  {
    id: 'css-deco-medium',
    category: 'CSS',
    topic: 'text-decoration',
    subtopic: 'text-decoration · Medium',
    title: 'text-decoration Medium: Strikethrough Old Price',
    difficulty: 'Medium',
    summary: 'Use `line-through` on `.old-price` and `underline` on `.link:hover`.',
    objective: 'Fix `strike-through` to `line-through` on `.old-price`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .old-price {
      text-decoration: line-through;
      color: #94a3b8;
      margin-right: 8px;
      }
      .new-price {
      font-weight: 700;
      color: #10b981;
      }
    </style>
  </head>
  <body>
    <span class="old-price">$49</span>
    <span class="new-price">$19</span>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 16px;
      }
      .old-price {
      text-decoration: strike-through;
      color: #94a3b8;
      margin-right: 8px;
      }
      .new-price {
      font-weight: 700;
      color: #10b981;
      }
    </style>
  </head>
  <body>
    <span class="old-price">$49</span>
    <span class="new-price">$19</span>
  </body>
</html>`,
    expectedRules: [
      { id: 'dec-m1', shortLabel: 'Use line-through', description: 'Replace strike-through with line-through', hint: 'Change text-decoration: strike-through; to text-decoration: line-through;.', pattern: 'text-decoration\\s*:\\s*line-through' }
    ],
    hints: ['The valid CSS value is line-through, not strike-through.']
  },
  {
    id: 'css-deco-hard',
    category: 'CSS',
    topic: 'text-decoration',
    subtopic: 'text-decoration · Hard',
    title: 'text-decoration Hard: Wavy Accent Underline',
    difficulty: 'Hard',
    summary: 'Style a highlighted word with `text-decoration: underline wavy #ff6b4a;`.',
    objective: 'Set `text-decoration: underline wavy #ff6b4a;` on `.highlight-link`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .highlight-link {
      color: #0f172a;
      font-weight: 700;
      text-decoration: underline wavy #ff6b4a;
      }
    </style>
  </head>
  <body>
    <a class="highlight-link" href="#">Interactive Docs</a>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
      font-family: sans-serif;
      padding: 20px;
      }
      .highlight-link {
      color: #0f172a;
      font-weight: 700;
      text-decoration: none;
      }
    </style>
  </head>
  <body>
    <a class="highlight-link" href="#">Interactive Docs</a>
  </body>
</html>`,
    expectedRules: [
      { id: 'dec-h1', shortLabel: 'Use underline wavy #ff6b4a', description: 'Set text-decoration: underline wavy #ff6b4a', hint: 'Change text-decoration: none; to text-decoration: underline wavy #ff6b4a;.', pattern: 'text-decoration\\s*:\\s*underline\\s+wavy\\s+#ff6b4a' }
    ],
    hints: ['text-decoration shorthand supports line, style (wavy), and color.']
  },

  // 10. FLEXBOX (flex-direction, justify-content, align-items)
  {
    id: 'css-flex-basic',
    category: 'CSS',
    topic: 'Flexbox',
    subtopic: 'Flexbox · Basic',
    title: 'Flexbox Basic: Horizontal Navbar Row',
    difficulty: 'Basic',
    summary: 'Turn a stacked navbar into a horizontal row using `display: flex`, `justify-content: space-between`, and `align-items: center`.',
    objective: 'Fix `display: inline;` to `display: flex;` and add `justify-content: space-between; align-items: center;`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .navbar {
      font-family: sans-serif;
      background: #0f172a;
      color: #fff;
      padding: 12px 18px;
      border-radius: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      }
    </style>
  </head>
  <body>
    <div class="navbar">
      <strong>CodeSpot</strong>
      <span>Login</span>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .navbar {
      font-family: sans-serif;
      background: #0f172a;
      color: #fff;
      padding: 12px 18px;
      border-radius: 10px;
      display: block;
      }
    </style>
  </head>
  <body>
    <div class="navbar">
      <strong>CodeSpot</strong>
      <span>Login</span>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'flx-b1', shortLabel: 'Use flex, space-between & center', description: 'Add display: flex, justify-content: space-between, align-items: center', hint: 'Set display: flex; justify-content: space-between; align-items: center;.', allPatterns: ['display\\s*:\\s*flex', 'justify-content\\s*:\\s*space-between', 'align-items\\s*:\\s*center'] }
    ],
    hints: ['Flexbox requires display: flex; on the parent container.']
  },
  {
    id: 'css-flex-medium',
    category: 'CSS',
    topic: 'Flexbox',
    subtopic: 'Flexbox · Medium',
    title: 'Flexbox Medium: Vertical Column Card Stack',
    difficulty: 'Medium',
    summary: 'Use `flex-direction: column` and `justify-content: space-between` so card footers align.',
    objective: 'Set `display: flex; flex-direction: column; justify-content: space-between;` on `.card`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .card {
      font-family: sans-serif;
      height: 180px;
      padding: 16px;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div>
        <h4>Flex Card</h4>
        <p>Top content</p>
      </div>
      <strong>Action →</strong>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .card {
      font-family: sans-serif;
      height: 180px;
      padding: 16px;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      display: flex;
      flex-direction: row;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div>
        <h4>Flex Card</h4>
        <p>Top content</p>
      </div>
      <strong>Action →</strong>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'flx-m1', shortLabel: 'Use flex-direction: column', description: 'Set flex-direction: column and justify-content: space-between', hint: 'Change flex-direction: row; to flex-direction: column; justify-content: space-between;.', allPatterns: ['flex-direction\\s*:\\s*column', 'justify-content\\s*:\\s*space-between'] }
    ],
    hints: ['flex-direction: column stacks children vertically.']
  },
  {
    id: 'css-flex-hard',
    category: 'CSS',
    topic: 'Flexbox',
    subtopic: 'Flexbox · Hard',
    title: 'Flexbox Hard: Centered Stage & Responsive Gap',
    difficulty: 'Hard',
    summary: 'Center items on both axes (`justify-content: center; align-items: center;`) with `gap: 12px;`.',
    objective: 'Set `display: flex; justify-content: center; align-items: center; gap: 12px;` on `.stage`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .stage {
      height: 200px;
      background: #eef2ff;
      border-radius: 14px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 12px;
      font-family: sans-serif;
      }
      .pill {
      padding: 10px 16px;
      background: #3b66ff;
      color: #fff;
      border-radius: 10px;
      font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="pill">HTML</div>
      <div class="pill">CSS</div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .stage {
      height: 200px;
      background: #eef2ff;
      border-radius: 14px;
      display: flex;
      justify-content: flex-start;
      align-items: flex-start;
      font-family: sans-serif;
      }
      .pill {
      padding: 10px 16px;
      background: #3b66ff;
      color: #fff;
      border-radius: 10px;
      font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="pill">HTML</div>
      <div class="pill">CSS</div>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'flx-h1', shortLabel: 'Center both axes with gap', description: 'Use justify-content: center, align-items: center, and gap: 12px', hint: 'Set justify-content: center; align-items: center; gap: 12px;.', allPatterns: ['justify-content\\s*:\\s*center', 'align-items\\s*:\\s*center', 'gap\\s*:\\s*12px'] }
    ],
    hints: ['Use justify-content: center and align-items: center together to center on both axes.']
  },

  // 11. MEDIA QUERIES & BREAKPOINTS (MOBILE, TABLET, DESKTOP)
  {
    id: 'css-mq-basic',
    category: 'CSS',
    topic: 'Media queries & Breakpoints',
    subtopic: 'Media queries · Basic',
    title: 'Media Queries Basic: Mobile Background Switch',
    difficulty: 'Basic',
    summary: 'Fix a broken `@media` query syntax so mobile (`max-width: 600px`) stacks vertically.',
    objective: 'Fix `@media (max-width 600px)` (missing colon) to `@media (max-width: 600px)`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .row {
      display: flex;
      gap: 12px;
      font-family: sans-serif;
      }
      .box {
      flex: 1;
      padding: 16px;
      background: #dbeafe;
      border-radius: 10px;
      }
      @media (max-width: 600px) {
      .row {
      flex-direction: column;
      }
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="box">Left</div>
      <div class="box">Right</div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .row {
      display: flex;
      gap: 12px;
      font-family: sans-serif;
      }
      .box {
      flex: 1;
      padding: 16px;
      background: #dbeafe;
      border-radius: 10px;
      }
      /* BUG: Missing colon after max-width */
      @media (max-width 600px) {
      .row {
      flex-direction: column;
      }
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="box">Left</div>
      <div class="box">Right</div>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'mq-b1', shortLabel: 'Fix @media (max-width: 600px)', description: 'Add colon inside (max-width: 600px)', hint: 'Change @media (max-width 600px) to @media (max-width: 600px).', pattern: '@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)' }
    ],
    hints: ['Media query conditions use property: value syntax with a colon.']
  },
  {
    id: 'css-mq-medium',
    category: 'CSS',
    topic: 'Media queries & Breakpoints',
    subtopic: 'Media queries · Medium',
    title: 'Media Queries Medium: Mobile-First Tablet Breakpoint',
    difficulty: 'Medium',
    summary: 'Switch from 1 column on mobile to 2 columns on tablet (`min-width: 768px`).',
    objective: 'Add `@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
      font-family: sans-serif;
      }
      .item {
      padding: 16px;
      background: #eef2ff;
      border-radius: 10px;
      }
      @media (min-width: 768px) {
      .grid {
      grid-template-columns: repeat(2, 1fr);
      }
      }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="item">Card 1</div>
      <div class="item">Card 2</div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
      font-family: sans-serif;
      }
      .item {
      padding: 16px;
      background: #eef2ff;
      border-radius: 10px;
      }
      /* BUG: Using max-width instead of min-width for mobile-first tablet */
      @media (max-width: 768px) {
      .grid {
      grid-template-columns: repeat(2, 1fr);
      }
      }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="item">Card 1</div>
      <div class="item">Card 2</div>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'mq-m1', shortLabel: 'Use @media (min-width: 768px)', description: 'Switch max-width to min-width: 768px', hint: 'Change max-width: 768px to min-width: 768px.', pattern: '@media\\s*\\(\\s*min-width\\s*:\\s*768px\\s*\\)' }
    ],
    hints: ['Mobile-first breakpoints scale up with min-width.']
  },
  {
    id: 'css-mq-hard',
    category: 'CSS',
    topic: 'Media queries & Breakpoints',
    subtopic: 'Media queries · Hard',
    title: 'Media Queries Hard: Mobile, Tablet & Desktop Breakpoints',
    difficulty: 'Hard',
    summary: 'Configure both Tablet (`768px`) and Desktop (`1024px`) breakpoints for a 1 → 2 → 3 column layout.',
    objective: 'Include `@media (min-width: 768px)` for 2 columns and `@media (min-width: 1024px)` for 3 columns.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .cards {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
      font-family: sans-serif;
      }
      .card {
      padding: 16px;
      background: #ecfdf5;
      border-radius: 10px;
      }
      @media (min-width: 768px) {
      .cards {
      grid-template-columns: repeat(2, 1fr);
      }
      }
      @media (min-width: 1024px) {
      .cards {
      grid-template-columns: repeat(3, 1fr);
      }
      }
    </style>
  </head>
  <body>
    <div class="cards">
      <div class="card">1</div>
      <div class="card">2</div>
      <div class="card">3</div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .cards {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
      font-family: sans-serif;
      }
      .card {
      padding: 16px;
      background: #ecfdf5;
      border-radius: 10px;
      }
      @media (min-width: 768px) {
      .cards {
      grid-template-columns: repeat(2, 1fr);
      }
      }
      /* TODO: Add @media (min-width: 1024px) for 3 columns */
    </style>
  </head>
  <body>
    <div class="cards">
      <div class="card">1</div>
      <div class="card">2</div>
      <div class="card">3</div>
    </div>
  </body>
</html>`,
    expectedRules: [
      { id: 'mq-h1', shortLabel: 'Add 768px & 1024px breakpoints', description: 'Include both min-width: 768px and min-width: 1024px', hint: 'Add @media (min-width: 1024px) { .cards { grid-template-columns: repeat(3, 1fr); } }.', allPatterns: ['min-width\\s*:\\s*768px', 'min-width\\s*:\\s*1024px', 'repeat\\(\\s*3\\s*,\\s*1fr\\s*\\)'] }
    ],
    hints: ['Test your layout with the Desktop, Tablet, and Mobile viewport buttons!']
  },

  // 12. POSITION (relative, absolute, sticky)
  {
    id: 'css-position-basic',
    category: 'CSS',
    topic: 'Position',
    subtopic: 'Position · Basic',
    title: 'Position Basic: Relative Parent & Absolute Badge',
    difficulty: 'Basic',
    summary: 'Anchor a corner badge inside a card using `position: relative` on the card and `position: absolute` on the badge.',
    objective: 'Set `position: relative;` on `.card` and `position: absolute; top: 10px; right: 10px;` on `.badge`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .card {
        font-family: sans-serif;
        position: relative;
        padding: 20px;
        background: #f8fafc;
        border: 1px solid #cbd5e1;
        border-radius: 12px;
      }
      .badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: #ff6b4a;
        color: #fff;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <span class="badge">NEW</span>
      <h4>Position Card</h4>
      <p>Badge anchored to top-right.</p>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .card {
        font-family: sans-serif;
        position: static;
        padding: 20px;
        background: #f8fafc;
        border: 1px solid #cbd5e1;
        border-radius: 12px;
      }
      .badge {
        position: fixed;
        top: 10px;
        right: 10px;
        background: #ff6b4a;
        color: #fff;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <span class="badge">NEW</span>
      <h4>Position Card</h4>
      <p>Badge anchored to top-right.</p>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'pos-b1',
        shortLabel: 'Use relative & absolute',
        description: 'Set position: relative on .card and position: absolute on .badge',
        hint: 'Change position: static to position: relative on .card and position: fixed to position: absolute on .badge.',
        allPatterns: ['\\.card[\\s\\S]*?position\\s*:\\s*relative', '\\.badge[\\s\\S]*?position\\s*:\\s*absolute']
      }
    ],
    hints: ['position: absolute positions relative to the nearest position: relative ancestor.']
  },
  {
    id: 'css-position-medium',
    category: 'CSS',
    topic: 'Position',
    subtopic: 'Position · Medium',
    title: 'Position Medium: Center Overlay with top/left 50%',
    difficulty: 'Medium',
    summary: 'Center an overlay label inside a box using `top: 50%; left: 50%; transform: translate(-50%, -50%);`.',
    objective: 'Set `top: 50%; left: 50%; transform: translate(-50%, -50%);` on `.overlay`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .stage {
        position: relative;
        height: 160px;
        background: #0f172a;
        border-radius: 12px;
        font-family: sans-serif;
      }
      .overlay {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #3b66ff;
        color: #fff;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="overlay">Centered Overlay</div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .stage {
        position: relative;
        height: 160px;
        background: #0f172a;
        border-radius: 12px;
        font-family: sans-serif;
      }
      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: #3b66ff;
        color: #fff;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="overlay">Centered Overlay</div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'pos-m1',
        shortLabel: 'Center with 50% & translate(-50%, -50%)',
        description: 'Set top: 50%, left: 50%, and transform: translate(-50%, -50%)',
        hint: 'Use top: 50%; left: 50%; transform: translate(-50%, -50%);.',
        allPatterns: ['top\\s*:\\s*50%', 'left\\s*:\\s*50%', 'translate\\(\\s*-50%\\s*,\\s*-50%\\s*\\)']
      }
    ],
    hints: ['top: 50%; left: 50%; puts the top-left corner in the center; translate(-50%, -50%) centers the element itself.']
  },
  {
    id: 'css-position-hard',
    category: 'CSS',
    topic: 'Position',
    subtopic: 'Position · Hard',
    title: 'Position Hard: Sticky Header & z-index Layering',
    difficulty: 'Hard',
    summary: 'Pin a header at the top of a scroll box using `position: sticky; top: 0; z-index: 10;`.',
    objective: 'Set `position: sticky; top: 0; z-index: 10;` on `.sticky-head`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .scroll-box {
        height: 140px;
        overflow-y: auto;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        font-family: sans-serif;
      }
      .sticky-head {
        position: sticky;
        top: 0;
        z-index: 10;
        background: #3b66ff;
        color: #fff;
        padding: 8px 12px;
        font-weight: 700;
      }
      .body-copy {
        padding: 12px;
      }
    </style>
  </head>
  <body>
    <div class="scroll-box">
      <div class="sticky-head">Sticky Header</div>
      <div class="body-copy">
        <p>Row 1</p>
        <p>Row 2</p>
        <p>Row 3</p>
        <p>Row 4</p>
      </div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .scroll-box {
        height: 140px;
        overflow-y: auto;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        font-family: sans-serif;
      }
      .sticky-head {
        position: relative;
        z-index: 1;
        background: #3b66ff;
        color: #fff;
        padding: 8px 12px;
        font-weight: 700;
      }
      .body-copy {
        padding: 12px;
      }
    </style>
  </head>
  <body>
    <div class="scroll-box">
      <div class="sticky-head">Sticky Header</div>
      <div class="body-copy">
        <p>Row 1</p>
        <p>Row 2</p>
        <p>Row 3</p>
        <p>Row 4</p>
      </div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'pos-h1',
        shortLabel: 'Use sticky, top: 0 & z-index: 10',
        description: 'Set position: sticky, top: 0, and z-index: 10',
        hint: 'Add position: sticky; top: 0; z-index: 10; on .sticky-head.',
        allPatterns: ['position\\s*:\\s*sticky', 'top\\s*:\\s*0', 'z-index\\s*:\\s*10']
      }
    ],
    hints: ['position: sticky requires an offset like top: 0 to stick during scroll.']
  },

  // 13. TRANSFORMS (translate, rotate, scale, skew)
  {
    id: 'css-transforms-basic',
    category: 'CSS',
    topic: 'Transforms',
    subtopic: 'Transforms · Basic',
    title: 'Transforms Basic: Rotate & Scale',
    difficulty: 'Basic',
    summary: 'Fix `rotate: 0deg;` to `transform: rotate(12deg) scale(1.05);`.',
    objective: 'Use `transform: rotate(12deg) scale(1.05);` on `.tilted-badge`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 36px;
        font-family: sans-serif;
      }
      .tilted-badge {
        display: inline-block;
        padding: 10px 18px;
        background: #ff6b4a;
        color: #fff;
        border-radius: 10px;
        font-weight: 700;
        transform: rotate(12deg) scale(1.05);
      }
    </style>
  </head>
  <body>
    <div class="tilted-badge">Rotated Badge</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 36px;
        font-family: sans-serif;
      }
      .tilted-badge {
        display: inline-block;
        padding: 10px 18px;
        background: #ff6b4a;
        color: #fff;
        border-radius: 10px;
        font-weight: 700;
        transform: rotate(0deg);
      }
    </style>
  </head>
  <body>
    <div class="tilted-badge">Rotated Badge</div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'trf-b1',
        shortLabel: 'Use rotate(12deg) scale(1.05)',
        description: 'Set transform: rotate(12deg) scale(1.05)',
        hint: 'Change transform: rotate(0deg); to transform: rotate(12deg) scale(1.05);.',
        pattern: 'transform\\s*:\\s*rotate\\(\\s*12deg\\s*\\)\\s+scale\\(\\s*1\\.05\\s*\\)'
      }
    ],
    hints: ['Combine multiple transform functions in one transform property separated by spaces.']
  },
  {
    id: 'css-transforms-medium',
    category: 'CSS',
    topic: 'Transforms',
    subtopic: 'Transforms · Medium',
    title: 'Transforms Medium: Hover Lift & Scale',
    difficulty: 'Medium',
    summary: 'Animate a card on `:hover` using `transform: translateY(-6px) scale(1.03);`.',
    objective: 'Set `transform: translateY(-6px) scale(1.03);` inside `.card:hover`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 28px;
        font-family: sans-serif;
      }
      .card {
        padding: 18px;
        background: #eef2ff;
        border: 1px solid #c7d2fe;
        border-radius: 12px;
        transition: transform 0.25s ease;
      }
      .card:hover {
        transform: translateY(-6px) scale(1.03);
      }
    </style>
  </head>
  <body>
    <div class="card">Hover to Lift</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 28px;
        font-family: sans-serif;
      }
      .card {
        padding: 18px;
        background: #eef2ff;
        border: 1px solid #c7d2fe;
        border-radius: 12px;
        transition: transform 0.25s ease;
      }
      .card:hover {
        transform: translateY(0px);
      }
    </style>
  </head>
  <body>
    <div class="card">Hover to Lift</div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'trf-m1',
        shortLabel: 'Use translateY(-6px) scale(1.03)',
        description: 'Set transform: translateY(-6px) scale(1.03) on :hover',
        hint: 'Update .card:hover to transform: translateY(-6px) scale(1.03);.',
        pattern: 'translateY\\(\\s*-6px\\s*\\)\\s+scale\\(\\s*1\\.03\\s*\\)'
      }
    ],
    hints: ['Negative translateY moves an element upward.']
  },
  {
    id: 'css-transforms-hard',
    category: 'CSS',
    topic: 'Transforms',
    subtopic: 'Transforms · Hard',
    title: 'Transforms Hard: Skewed Ribbon & Transform Origin',
    difficulty: 'Hard',
    summary: 'Create a skewed ribbon using `transform: skewX(-12deg)` and `transform-origin: center;`.',
    objective: 'Set `transform: skewX(-12deg);` and `transform-origin: center;` on `.ribbon`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 32px;
        font-family: sans-serif;
      }
      .ribbon {
        display: inline-block;
        padding: 10px 22px;
        background: #3b66ff;
        color: #fff;
        font-weight: 700;
        transform: skewX(-12deg);
        transform-origin: center;
      }
    </style>
  </head>
  <body>
    <div class="ribbon">PRO TRACK</div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 32px;
        font-family: sans-serif;
      }
      .ribbon {
        display: inline-block;
        padding: 10px 22px;
        background: #3b66ff;
        color: #fff;
        font-weight: 700;
        transform: skewX(0deg);
        transform-origin: top left;
      }
    </style>
  </head>
  <body>
    <div class="ribbon">PRO TRACK</div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'trf-h1',
        shortLabel: 'Use skewX(-12deg) & origin center',
        description: 'Set transform: skewX(-12deg) and transform-origin: center',
        hint: 'Use transform: skewX(-12deg); and transform-origin: center;.',
        allPatterns: ['transform\\s*:\\s*skewX\\(\\s*-12deg\\s*\\)', 'transform-origin\\s*:\\s*center']
      }
    ],
    hints: ['skewX(-12deg) slants the element horizontally; transform-origin sets the pivot point.']
  },

  // 14. ANIMATIONS (@keyframes, loading, pulse, staggered bounce)
  {
    id: 'css-animations-basic',
    category: 'CSS',
    topic: 'Animations',
    subtopic: 'Animations · Basic',
    title: 'Animations Basic: Loading Spinner (@keyframes)',
    difficulty: 'Basic',
    summary: 'Animate a circular loading spinner using `@keyframes spin` and `animation: spin 1s linear infinite;`.',
    objective: 'Fix `animation: spin 1s;` to `animation: spin 1s linear infinite;` so the loader spins continuously.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 32px;
        font-family: sans-serif;
      }
      .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid #e2e8f0;
        border-top-color: #3b66ff;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    </style>
  </head>
  <body>
    <div class="spinner"></div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 32px;
        font-family: sans-serif;
      }
      .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid #e2e8f0;
        border-top-color: #3b66ff;
        border-radius: 50%;
        animation: spin 1s;
      }
      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    </style>
  </head>
  <body>
    <div class="spinner"></div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'ani-b1',
        shortLabel: 'Use linear infinite',
        description: 'Set animation: spin 1s linear infinite',
        hint: 'Add linear infinite to animation: spin 1s linear infinite;.',
        allPatterns: ['@keyframes\\s+spin', 'animation\\s*:\\s*spin\\s+1s\\s+linear\\s+infinite']
      }
    ],
    hints: ['Use infinite so a loading spinner keeps rotating forever.']
  },
  {
    id: 'css-animations-medium',
    category: 'CSS',
    topic: 'Animations',
    subtopic: 'Animations · Medium',
    title: 'Animations Medium: Live Pulse Badge',
    difficulty: 'Medium',
    summary: 'Create a pulsing live status dot using `@keyframes pulse` and `alternate infinite`.',
    objective: 'Fix `@keyframe pulse` typo to `@keyframes pulse` and add `alternate infinite`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 28px;
        font-family: sans-serif;
      }
      .live-dot {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #10b981;
        animation: pulse 0.9s ease-in-out infinite alternate;
      }
      @keyframes pulse {
        0% {
          transform: scale(0.9);
          opacity: 0.6;
        }
        100% {
          transform: scale(1.25);
          opacity: 1;
        }
      }
    </style>
  </head>
  <body>
    <div class="live-dot"></div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        padding: 28px;
        font-family: sans-serif;
      }
      .live-dot {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #10b981;
        animation: pulse 0.9s ease-in-out;
      }
      @keyframe pulse {
        0% {
          transform: scale(0.9);
          opacity: 0.6;
        }
        100% {
          transform: scale(1.25);
          opacity: 1;
        }
      }
    </style>
  </head>
  <body>
    <div class="live-dot"></div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'ani-m1',
        shortLabel: 'Fix @keyframes & infinite alternate',
        description: 'Use @keyframes pulse and infinite alternate',
        hint: 'Fix @keyframe to @keyframes and add infinite alternate.',
        allPatterns: ['@keyframes\\s+pulse', 'infinite\\s+alternate'],
        forbidPattern: '@keyframe\\s+'
      }
    ],
    hints: ['The CSS at-rule is @keyframes (plural).']
  },
  {
    id: 'css-animations-hard',
    category: 'CSS',
    topic: 'Animations',
    subtopic: 'Animations · Hard',
    title: 'Animations Hard: Staggered 3-Dot Bouncing Loader',
    difficulty: 'Hard',
    summary: 'Build a 3-dot bouncing loader with `@keyframes bounce` and staggered `animation-delay`.',
    objective: 'Add `@keyframes bounce` and set `animation-delay: 0.15s;` on `.d2` and `animation-delay: 0.3s;` on `.d3`.',
    errorlessHtml: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .loader {
        display: flex;
        gap: 8px;
        padding: 32px;
      }
      .dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #ff6b4a;
        animation: bounce 0.6s ease-in-out infinite alternate;
      }
      .d2 {
        animation-delay: 0.15s;
      }
      .d3 {
        animation-delay: 0.3s;
      }
      @keyframes bounce {
        0% {
          transform: translateY(0);
        }
        100% {
          transform: translateY(-12px);
        }
      }
    </style>
  </head>
  <body>
    <div class="loader">
      <div class="dot d1"></div>
      <div class="dot d2"></div>
      <div class="dot d3"></div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      .loader {
        display: flex;
        gap: 8px;
        padding: 32px;
      }
      .dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #ff6b4a;
        animation: bounce 0.6s ease-in-out infinite alternate;
      }
      .d2 {
        animation-delay: 0s;
      }
      .d3 {
        animation-delay: 0s;
      }
      @keyframes bounce {
        0% {
          transform: translateY(0);
        }
        100% {
          transform: translateY(-12px);
        }
      }
    </style>
  </head>
  <body>
    <div class="loader">
      <div class="dot d1"></div>
      <div class="dot d2"></div>
      <div class="dot d3"></div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'ani-h1',
        shortLabel: 'Stagger .d2 & .d3 animation-delay',
        description: 'Set animation-delay: 0.15s on .d2 and 0.3s on .d3',
        hint: 'Update .d2 to 0.15s and .d3 to 0.3s.',
        allPatterns: ['\\.d2[\\s\\S]*?animation-delay\\s*:\\s*0\\.15s', '\\.d3[\\s\\S]*?animation-delay\\s*:\\s*0\\.3s']
      }
    ],
    hints: ['Staggering animation-delay creates a wave effect across loader dots.']
  }
];
