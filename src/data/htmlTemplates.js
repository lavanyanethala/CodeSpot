/**
 * HTML Syllabus Templates (7 Topics × 3 Levels = 21 Templates)
 * Topics:
 * 1. Headings (h1–h6)
 * 2. Paragraph (p)
 * 3. Anchor tag (a)
 * 4. Image tag (img)
 * 5. Tables (table, tr, th, td)
 * 6. Forms (text, email, password, label, button, radio, checkbox, select, textarea)
 * 7. Semantic elements (header, nav, section, footer)
 */

export const HTML_TEMPLATES = [
  // =========================================================================
  // 1. HEADINGS (h1–h6)
  // =========================================================================
  {
    id: 'html-headings-basic',
    category: 'HTML',
    topic: 'Headings (h1–h6)',
    subtopic: 'Headings (h1–h6) · Basic',
    title: 'Headings Basic: Fix Heading Tag Typos',
    difficulty: 'Basic',
    summary: 'Fix misspelled heading tags (<h11>, </h22>) and restore proper <h1> and <h2> tags.',
    objective: 'Rename <h11>...</h11> to <h1>...</h1> and fix </h22> to </h2>.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Headings Basic</title>
  </head>
  <body>
    <h1>Welcome to CodeSpot</h1>
    <h2>Frontend Practice Studio</h2>
    <h3>HTML Fundamentals</h3>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Headings Basic</title>
  </head>
  <body>
    <!-- BUG 1: Misspelled h1 tag -->
    <h11>Welcome to CodeSpot</h11>
    <!-- BUG 2: Misspelled closing tag -->
    <h2>
      Frontend Practice Studio
    </h22>
    <h3>HTML Fundamentals</h3>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'hd-basic-h1',
        shortLabel: 'Fix <h1> tag',
        description: 'Replace <h11>...</h11> with <h1>...</h1>',
        hint: 'Change <h11>Welcome to CodeSpot</h11> to <h1>Welcome to CodeSpot</h1>.',
        allPatterns: ['<h1\\b[^>]*>[\\s\\S]*?<\\/h1>'],
        forbidPattern: '<\\/?h11\\b'
      },
      {
        id: 'hd-basic-h2',
        shortLabel: 'Fix </h2> closing tag',
        description: 'Fix </h22> to </h2>',
        hint: 'Change </h22> to </h2>.',
        allPatterns: ['<h2\\b[^>]*>[\\s\\S]*?<\\/h2>'],
        forbidPattern: '<\\/h22\\b'
      }
    ],
    hints: ['HTML headings only range from <h1> to <h6>.', 'Always match opening and closing tag numbers.']
  },
  {
    id: 'html-headings-medium',
    category: 'HTML',
    topic: 'Headings (h1–h6)',
    subtopic: 'Headings (h1–h6) · Medium',
    title: 'Headings Medium: Course Outline Hierarchy',
    difficulty: 'Medium',
    summary: 'Fix skipped heading levels and replace plain <p> with proper <h4> and <h5> subheadings.',
    objective: 'Use <h1> for main title, <h2> for module, <h3> for lesson, and <h4>/<h5> for sub-items.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Headings Medium</title>
  </head>
  <body>
    <h1>Web Development Track</h1>
    <h2>Module 1: HTML</h2>
    <h3>Lesson 1: Document Structure</h3>
    <h4>Key Tags</h4>
    <h5>Notes</h5>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Headings Medium</title>
  </head>
  <body>
    <h1>Web Development Track</h1>
    <!-- BUG 1: Invalid <h7> tag -->
    <h7>Module 1: HTML</h7>
    <h3>Lesson 1: Document Structure</h3>
    <!-- BUG 2: Missing <h4> and <h5> tags -->
    <p>Key Tags</p>
    <p>Notes</p>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'hd-med-h2',
        shortLabel: 'Use <h2> instead of <h7>',
        description: 'Replace invalid <h7> with <h2>',
        hint: 'HTML only has h1–h6. Change <h7>...</h7> to <h2>...</h2>.',
        allPatterns: ['<h2\\b[^>]*>[\\s\\S]*?<\\/h2>'],
        forbidPattern: '<\\/?h7\\b'
      },
      {
        id: 'hd-med-h4-h5',
        shortLabel: 'Add <h4> and <h5>',
        description: 'Use <h4> for Key Tags and <h5> for Notes',
        hint: 'Replace <p>Key Tags</p> with <h4>Key Tags</h4> and <p>Notes</p> with <h5>Notes</h5>.',
        allPatterns: ['<h4\\b[^>]*>[\\s\\S]*?<\\/h4>', '<h5\\b[^>]*>[\\s\\S]*?<\\/h5>']
      }
    ],
    hints: ['<h7> is not a valid HTML tag.', 'Follow sequential heading hierarchy: h1 → h2 → h3 → h4 → h5.']
  },
  {
    id: 'html-headings-hard',
    category: 'HTML',
    topic: 'Headings (h1–h6)',
    subtopic: 'Headings (h1–h6) · Hard',
    title: 'Headings Hard: Full h1–h6 Documentation Page',
    difficulty: 'Hard',
    summary: 'Repair a complete h1–h6 documentation hierarchy with mismatched tags and missing <h6>.',
    objective: 'Ensure all six heading levels <h1> through <h6> are properly opened, closed, and ordered.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Headings Hard</title>
  </head>
  <body>
    <h1>API Reference</h1>
    <h2>Authentication</h2>
    <h3>Bearer Token</h3>
    <h4>Header Format</h4>
    <h5>Example</h5>
    <h6>Note: Keep tokens secret.</h6>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Headings Hard</title>
  </head>
  <body>
    <h1>API Reference</h1>
    <h2>
      Authentication
    </h3>
    <h3>Bearer Token</h3>
    <heading>Header Format</heading>
    <h5>Example</h5>
    <p>Note: Keep tokens secret.</p>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'hd-hard-h2',
        shortLabel: 'Fix <h2> closing tag',
        description: 'Close <h2> with </h2> instead of </h3>',
        hint: 'Change <h2>Authentication</h3> to <h2>Authentication</h2>.',
        allPatterns: ['<h2\\b[^>]*>Authentication<\\/h2>']
      },
      {
        id: 'hd-hard-h4',
        shortLabel: 'Replace <heading> with <h4>',
        description: 'Use <h4> instead of invalid <heading>',
        hint: 'Change <heading>Header Format</heading> to <h4>Header Format</h4>.',
        allPatterns: ['<h4\\b[^>]*>[\\s\\S]*?<\\/h4>'],
        forbidPattern: '<\\/?heading\\b'
      },
      {
        id: 'hd-hard-h6',
        shortLabel: 'Add <h6>',
        description: 'Use <h6> for the final note',
        hint: 'Change <p>Note: Keep tokens secret.</p> to <h6>Note: Keep tokens secret.</h6>.',
        allPatterns: ['<h6\\b[^>]*>[\\s\\S]*?<\\/h6>']
      }
    ],
    hints: ['Check that every heading tag closes with the same level.', 'Use all six levels h1 through h6.']
  },

  // =========================================================================
  // 2. PARAGRAPH (p)
  // =========================================================================
  {
    id: 'html-paragraph-basic',
    category: 'HTML',
    topic: 'Paragraph (p)',
    subtopic: 'Paragraph (p) · Basic',
    title: 'Paragraph Basic: Fix <p> Tag Typos',
    difficulty: 'Basic',
    summary: 'Fix misspelled <para> and unclosed <p> tags.',
    objective: 'Replace <para>...</para> with <p>...</p> and close the second paragraph properly.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Paragraph Basic</title>
  </head>
  <body>
    <h2>About CodeSpot</h2>
    <p>CodeSpot helps beginners practice HTML and CSS step by step.</p>
    <p>Start with small templates and build confidence daily.</p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Paragraph Basic</title>
  </head>
  <body>
    <h2>About CodeSpot</h2>
    <!-- BUG 1: Invalid <para> tag -->
    <para>CodeSpot helps beginners practice HTML and CSS step by step.</para>
    <!-- BUG 2: Misspelled closing tag </pp> -->
    <p>
      Start with small templates and build confidence daily.
    </pp>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'p-basic-tag',
        shortLabel: 'Replace <para> with <p>',
        description: 'Use <p> instead of <para>',
        hint: 'Change <para>...</para> to <p>...</p>.',
        allPatterns: ['<p\\b[^>]*>CodeSpot helps[\\s\\S]*?<\\/p>'],
        forbidPattern: '<\\/?para\\b'
      },
      {
        id: 'p-basic-close',
        shortLabel: 'Fix </pp> closing tag',
        description: 'Close the second paragraph with </p>',
        hint: 'Change </pp> to </p>.',
        allPatterns: ['<p\\b[^>]*>Start with small[\\s\\S]*?<\\/p>'],
        forbidPattern: '<\\/pp\\b'
      }
    ],
    hints: ['Paragraphs in HTML use <p> and </p>, never <para>.']
  },
  {
    id: 'html-paragraph-medium',
    category: 'HTML',
    topic: 'Paragraph (p)',
    subtopic: 'Paragraph (p) · Medium',
    title: 'Paragraph Medium: Multi-Paragraph Article',
    difficulty: 'Medium',
    summary: 'Separate merged text into three clean <p> elements and add <br> where needed.',
    objective: 'Wrap each paragraph in its own <p>...</p> tag and use <strong> inside the key sentence.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Paragraph Medium</title>
  </head>
  <body>
    <h2>Why Practice Matters</h2>
    <p>Reading syntax is helpful, but writing code builds muscle memory.</p>
    <p>
      <strong>Consistency</strong>
      beats cramming every single time.
    </p>
    <p>Try solving two templates every morning.</p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Paragraph Medium</title>
  </head>
  <body>
    <h2>Why Practice Matters</h2>
    <div>Reading syntax is helpful, but writing code builds muscle memory.</div>
    <p>
      <strong>Consistency</strong>
      beats cramming every single time.
      <span>Try solving two templates every morning.</span>
    </body>
  </html>`,
    expectedRules: [
      {
        id: 'p-med-three',
        shortLabel: 'Use 3 <p> tags',
        description: 'Wrap all three sentences in <p>...</p> tags',
        hint: 'Replace <div> and <span> with <p>...</p>, and close the middle <p> tag.',
        pattern: '(<p\\b[^>]*>[\\s\\S]*?<\\/p>[\\s\\S]*?){3}'
      }
    ],
    hints: ['Use <p> for paragraphs instead of <div> or <span>.', 'Make sure the second <p> has a closing </p>.']
  },
  {
    id: 'html-paragraph-hard',
    category: 'HTML',
    topic: 'Paragraph (p)',
    subtopic: 'Paragraph (p) · Hard',
    title: 'Paragraph Hard: Formatted Address & Quote',
    difficulty: 'Hard',
    summary: 'Fix nested block tags inside <p>, add <br /> line breaks, and close all paragraphs.',
    objective: 'Use <p> with <br /> for the address block, fix invalid nesting, and keep <em> emphasis.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Paragraph Hard</title>
  </head>
  <body>
    <h2>Campus Office</h2>
    <p>
      CodeSpot Lab
      <br />
      42 Tech Park Road
      <br />
      Hyderabad, India
    </p>
    <p>
      Office hours:
      <em>Monday to Friday, 9 AM – 6 PM</em>
      .
    </p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Paragraph Hard</title>
  </head>
  <body>
    <h2>Campus Office</h2>
    <p>
      CodeSpot Lab
      <break />
      42 Tech Park Road
      <break />
      Hyderabad, India
    </p>
    <p>
      Office hours:
      <italic>Monday to Friday, 9 AM – 6 PM</italic>
      .
    </pp>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'p-hard-br',
        shortLabel: 'Use <br /> instead of <break />',
        description: 'Replace <break /> with <br />',
        hint: 'HTML line breaks use <br> or <br />.',
        allPatterns: ['<br\\s*\\/?>'],
        forbidPattern: '<break\\b'
      },
      {
        id: 'p-hard-em',
        shortLabel: 'Use <em> instead of <italic>',
        description: 'Replace <italic> with <em> and fix </pp>',
        hint: 'Change <italic>...</italic> to <em>...</em> and </pp> to </p>.',
        allPatterns: ['<em\\b[^>]*>[\\s\\S]*?<\\/em>'],
        forbidPattern: '<\\/?italic\\b|<\\/pp\\b'
      }
    ],
    hints: ['Line break in HTML is <br />.', 'Emphasis text uses <em>, not <italic>.']
  },

  // =========================================================================
  // 3. ANCHOR TAG (a)
  // =========================================================================
  {
    id: 'html-anchor-basic',
    category: 'HTML',
    topic: 'Anchor tag (a)',
    subtopic: 'Anchor tag (a) · Basic',
    title: 'Anchor Basic: Fix Link Tag & href',
    difficulty: 'Basic',
    summary: 'Fix misspelled <link> / src attributes on an HTML anchor tag.',
    objective: 'Use <a href="https://developer.mozilla.org">Visit MDN Docs</a>.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Anchor Basic</title>
  </head>
  <body>
    <h3>Helpful Resource</h3>
    <p>
      Learn more at
      <a href="https://developer.mozilla.org">Visit MDN Docs</a>
      .
    </p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Anchor Basic</title>
  </head>
  <body>
    <h3>Helpful Resource</h3>
    <!-- BUG: Anchor uses <a> and href, not src -->
    <p>
      Learn more at
      <a src="https://developer.mozilla.org">
        Visit MDN Docs
      </aa>
      .
    </p>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'a-basic-href',
        shortLabel: 'Use href attribute on <a>',
        description: 'Replace src= with href= and fix </aa> to </a>',
        hint: 'Change <a src="...">...</a> to <a href="...">...</a>.',
        allPatterns: ['<a\\b[^>]*\\bhref=["\']https:\\/\\/developer\\.mozilla\\.org["\'][^>]*>[\\s\\S]*?<\\/a>'],
        forbidPattern: '<\\/aa\\b'
      }
    ],
    hints: ['Links use <a href="...">...</a>, not src.']
  },
  {
    id: 'html-anchor-medium',
    category: 'HTML',
    topic: 'Anchor tag (a)',
    subtopic: 'Anchor tag (a) · Medium',
    title: 'Anchor Medium: External Link & Email Link',
    difficulty: 'Medium',
    summary: 'Open external link in a new tab with target="_blank" and fix a mailto: link.',
    objective: 'Add target="_blank" rel="noopener noreferrer" to the docs link and href="mailto:help@codespot.dev" to the email link.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Anchor Medium</title>
  </head>
  <body>
    <p>
      <a href="https://web.dev" target="_blank" rel="noopener noreferrer">Open Web.dev</a>
    </p>
    <p>
      <a href="mailto:help@codespot.dev">Email Support</a>
    </p>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Anchor Medium</title>
  </head>
  <body>
    <!-- BUG 1: Wrong target value -->
    <p>
      <a href="https://web.dev" target="newtab">Open Web.dev</a>
    </p>
    <!-- BUG 2: Missing mailto: prefix -->
    <p>
      <a href="help@codespot.dev">Email Support</a>
    </p>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'a-med-blank',
        shortLabel: 'Use target="_blank"',
        description: 'Set target="_blank" on the external link',
        hint: 'Replace target="newtab" with target="_blank".',
        allPatterns: ['<a\\b[^>]*\\btarget=["\']_blank["\']']
      },
      {
        id: 'a-med-mailto',
        shortLabel: 'Add mailto: prefix',
        description: 'Use href="mailto:help@codespot.dev"',
        hint: 'Change href="help@codespot.dev" to href="mailto:help@codespot.dev".',
        allPatterns: ['href=["\']mailto:help@codespot\\.dev["\']']
      }
    ],
    hints: ['New tab requires target="_blank".', 'Email links require the mailto: scheme.']
  },
  {
    id: 'html-anchor-hard',
    category: 'HTML',
    topic: 'Anchor tag (a)',
    subtopic: 'Anchor tag (a) · Hard',
    title: 'Anchor Hard: Navigation & In-Page Section Jump',
    difficulty: 'Hard',
    summary: 'Wire both external links and in-page #id anchor jumps cleanly.',
    objective: 'Link "Jump to Pricing" to #pricing, ensure the target section has id="pricing", and fix the phone link with tel:.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Anchor Hard</title>
  </head>
  <body>
    <nav>
      <a href="#pricing">Jump to Pricing</a>
      |
      <a href="tel:+919876543210">Call Us</a>
    </nav>
    <section id="pricing">
      <h3>Pricing</h3>
      <p>Free for all students.</p>
    </section>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Anchor Hard</title>
  </head>
  <body>
    <nav>
      <!-- BUG 1: Missing # in section jump -->
      <a href="pricing">Jump to Pricing</a>
      |
      <!-- BUG 2: Missing tel: prefix -->
      <a href="+919876543210">Call Us</a>
    </nav>
    <!-- BUG 3: Missing id="pricing" -->
    <section>
      <h3>Pricing</h3>
      <p>Free for all students.</p>
    </section>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'a-hard-hash',
        shortLabel: 'Use href="#pricing"',
        description: 'Link to #pricing and add id="pricing" on <section>',
        hint: 'Set href="#pricing" on the link and id="pricing" on <section>.',
        allPatterns: ['href=["\']#pricing["\']', '<section[^>]*\\bid=["\']pricing["\']']
      },
      {
        id: 'a-hard-tel',
        shortLabel: 'Use tel: link',
        description: 'Add tel: prefix for phone link',
        hint: 'Change href="+919876543210" to href="tel:+919876543210".',
        allPatterns: ['href=["\']tel:\\+919876543210["\']']
      }
    ],
    hints: ['In-page links need #id matching the element id attribute.']
  },

  // =========================================================================
  // 4. IMAGE TAG (img)
  // =========================================================================
  {
    id: 'html-img-basic',
    category: 'HTML',
    topic: 'Image tag (img)',
    subtopic: 'Image tag (img) · Basic',
    title: 'Image Basic: Fix <img> Tag & src',
    difficulty: 'Basic',
    summary: 'Fix misspelled <image> tag and href attribute on an image.',
    objective: 'Use <img src="https://picsum.photos/320/180" alt="Sample workspace" />.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Image Basic</title>
  </head>
  <body>
    <h3>Workspace Preview</h3>
    <img src="https://picsum.photos/320/180" alt="Sample workspace" />
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Image Basic</title>
  </head>
  <body>
    <h3>Workspace Preview</h3>
    <!-- BUG: Tag is <img> with src, not <image> with href -->
    <image href="https://picsum.photos/320/180" alt="Sample workspace" />
  </body>
</html>`,
    expectedRules: [
      {
        id: 'img-basic-tag',
        shortLabel: 'Use <img> and src=',
        description: 'Replace <image href=...> with <img src=...>',
        hint: 'Change <image href="..."> to <img src="...">.',
        allPatterns: ['<img\\b[^>]*\\bsrc=["\']https:\\/\\/picsum\\.photos\\/320\\/180["\']'],
        forbidPattern: '<\\/?image\\b'
      }
    ],
    hints: ['Images use <img> (self-closing) and the src attribute.']
  },
  {
    id: 'html-img-medium',
    category: 'HTML',
    topic: 'Image tag (img)',
    subtopic: 'Image tag (img) · Medium',
    title: 'Image Medium: Alt Text & Dimensions',
    difficulty: 'Medium',
    summary: 'Add accessible alt text and explicit width/height attributes to prevent layout shift.',
    objective: 'Include alt="Mountain sunrise", width="360", and height="200" on the <img> element.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Image Medium</title>
  </head>
  <body>
    <h3>Gallery Card</h3>
    <img src="https://picsum.photos/360/200" alt="Mountain sunrise" width="360" height="200" />
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Image Medium</title>
  </head>
  <body>
    <h3>Gallery Card</h3>
    <!-- BUG: Missing alt, and width/height have wrong attribute names -->
    <img src="https://picsum.photos/360/200" w="360" h="200" />
  </body>
</html>`,
    expectedRules: [
      {
        id: 'img-med-alt',
        shortLabel: 'Add alt attribute',
        description: 'Add a descriptive alt attribute on <img>',
        hint: 'Add alt="Mountain sunrise" to <img>.',
        allPatterns: ['<img\\b[^>]*\\balt=["\'][^"\']+["\']']
      },
      {
        id: 'img-med-size',
        shortLabel: 'Use width and height',
        description: 'Replace w/h with width="360" and height="200"',
        hint: 'Replace w="360" h="200" with width="360" height="200".',
        allPatterns: ['<img\\b[^>]*\\bwidth=["\']360["\']', '<img\\b[^>]*\\bheight=["\']200["\']']
      }
    ],
    hints: ['Always include alt text for accessibility.', 'HTML image size attributes are width and height.']
  },
  {
    id: 'html-img-hard',
    category: 'HTML',
    topic: 'Image tag (img)',
    subtopic: 'Image tag (img) · Hard',
    title: 'Image Hard: Clickable Figure with Caption',
    difficulty: 'Hard',
    summary: 'Wrap a linked image inside semantic <figure> and <figcaption> tags.',
    objective: 'Fix <fig> to <figure>, <caption> to <figcaption>, and ensure <img> has src, alt, and loading="lazy".',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Image Hard</title>
  </head>
  <body>
    <figure>
      <a href="https://picsum.photos/600/320" target="_blank" rel="noopener noreferrer">
        <img src="https://picsum.photos/320/180" alt="Studio desk setup" loading="lazy" />
      </a>
      <figcaption>Clean developer desk setup</figcaption>
    </figure>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Image Hard</title>
  </head>
  <body>
    <fig>
      <a href="https://picsum.photos/600/320" target="_blank" rel="noopener noreferrer">
        <img src="https://picsum.photos/320/180" loading="lazy" />
      </a>
      <caption>Clean developer desk setup</caption>
    </fig>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'img-hard-figure',
        shortLabel: 'Use <figure> and <figcaption>',
        description: 'Replace <fig> with <figure> and <caption> with <figcaption>',
        hint: 'Use <figure>...</figure> and <figcaption>...</figcaption>.',
        allPatterns: ['<figure\\b[^>]*>[\\s\\S]*?<\\/figure>', '<figcaption\\b[^>]*>[\\s\\S]*?<\\/figcaption>'],
        forbidPattern: '<\\/?fig\\b'
      },
      {
        id: 'img-hard-alt',
        shortLabel: 'Add alt text to <img>',
        description: 'Add alt attribute on <img>',
        hint: 'Add alt="Studio desk setup" on <img>.',
        allPatterns: ['<img\\b[^>]*\\balt=["\'][^"\']+["\']']
      }
    ],
    hints: ['Image captions outside tables use <figure> and <figcaption>.']
  },

  // =========================================================================
  // 5. TABLES (table, tr, th, td)
  // =========================================================================
  {
    id: 'html-table-basic',
    category: 'HTML',
    topic: 'Tables (table, tr, th, td)',
    subtopic: 'Tables · Basic',
    title: 'Tables Basic: Fix Tag Typos & Headers',
    difficulty: 'Basic',
    summary: 'Fix misspelled <tble> / </trr> tags, add border="1", and use <th> for header cells.',
    objective: 'Rename <tble> to <table border="1">, </trr> to </tr>, and header cells to <th>.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tables Basic</title>
  </head>
  <body>
    <h3>Daily Study Schedule</h3>
    <table border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>Session</th>
          <th>Subject</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Morning</td>
          <td>HTML Tables</td>
          <td>45 mins</td>
        </tr>
        <tr>
          <td>Afternoon</td>
          <td>HTML Forms</td>
          <td>50 mins</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tables Basic</title>
  </head>
  <body>
    <h3>Daily Study Schedule</h3>
    <tble>
      <tr>
        <td>Session</td>
        <td>Subject</td>
        <td>Duration</td>
      </tr>
      <tr>
        <td>Morning</td>
        <td>HTML Tables</td>
        <td>45 mins</td>
      </tr>
      <tr>
        <td>Afternoon</td>
        <td>HTML Forms</td>
        <td>50 mins</td>
      </trr>
    </tble>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-basic-tags',
        shortLabel: 'Fix <table> and </tr>',
        description: 'Fix <tble> → <table> and </trr> → </tr>',
        hint: 'Rename <tble> to <table> and </trr> to </tr>.',
        allPatterns: ['<table\\b', '<\\/table>'],
        forbidPattern: '<\\/?tble\\b|<\\/trr\\b'
      },
      {
        id: 'tbl-basic-border',
        shortLabel: 'Add border="1"',
        description: 'Add border="1" on <table>',
        hint: 'Update <table> to <table border="1" cellpadding="8" cellspacing="0">.',
        pattern: '<table[^>]*\\bborder=["\']1["\']'
      },
      {
        id: 'tbl-basic-th',
        shortLabel: 'Use <th> headers',
        description: 'Use 3 <th> tags for Session, Subject, Duration',
        hint: 'Replace header <td> tags with <th>.',
        pattern: '(<th\\b[^>]*>[\\s\\S]*?<\\/th>[\\s\\S]*?){3}'
      }
    ],
    hints: ['Header cells in HTML tables use <th>, not <td>.']
  },
  {
    id: 'html-table-medium',
    category: 'HTML',
    topic: 'Tables (table, tr, th, td)',
    subtopic: 'Tables · Medium',
    title: 'Tables Medium: Revenue Report with Colspan',
    difficulty: 'Medium',
    summary: 'Add <caption>, scope="col", and colspan="3" on the summary row.',
    objective: 'Fix <cap> to <caption>, add scope="col" on headers, and set colspan="3" on the total row.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tables Medium</title>
  </head>
  <body>
    <table border="1" cellpadding="8" cellspacing="0">
      <caption>Q1 Revenue</caption>
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">Orders</th>
          <th scope="col">Revenue</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>January</td>
          <td>120</td>
          <td>$4,800</td>
        </tr>
        <tr>
          <td>February</td>
          <td>155</td>
          <td>$6,200</td>
        </tr>
        <tr>
          <td colspan="3">
            <strong>Total: $11,000</strong>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tables Medium</title>
  </head>
  <body>
    <table border="1" cellpadding="8" cellspacing="0">
      <cap>Q1 Revenue</cap>
      <thead>
        <tr>
          <th>Month</th>
          <th>Orders</th>
          <th>Revenue</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>January</td>
          <td>120</td>
          <td>$4,800</td>
        </tr>
        <tr>
          <td>February</td>
          <td>155</td>
          <td>$6,200</td>
        </tr>
        <tr>
          <td col-span="3">
            <strong>Total: $11,000</strong>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-med-cap',
        shortLabel: 'Fix <caption>',
        description: 'Replace <cap> with <caption>',
        hint: 'Change <cap>...</cap> to <caption>...</caption>.',
        allPatterns: ['<caption\\b[^>]*>[\\s\\S]*?<\\/caption>'],
        forbidPattern: '<\\/?cap\\b'
      },
      {
        id: 'tbl-med-colspan',
        shortLabel: 'Fix colspan="3"',
        description: 'Replace col-span="3" with colspan="3"',
        hint: 'HTML uses colspan without a hyphen.',
        allPatterns: ['\\bcolspan=["\']3["\']'],
        forbidPattern: 'col-span='
      }
    ],
    hints: ['Table titles use <caption>.', 'colspan has no hyphen.']
  },
  {
    id: 'html-table-hard',
    category: 'HTML',
    topic: 'Tables (table, tr, th, td)',
    subtopic: 'Tables · Hard',
    title: 'Tables Hard: Shift Matrix with Rowspan & Tfoot',
    difficulty: 'Hard',
    summary: 'Fix hyphenated row-span, add <tfoot>, and wrap cells inside <tr>.',
    objective: 'Replace row-span="2" with rowspan="2" and wrap the footer row in <tfoot>...</tfoot>.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tables Hard</title>
  </head>
  <body>
    <table border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>Team</th>
          <th>Member</th>
          <th>Shift</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="2">Frontend</td>
          <td>Asha</td>
          <td>Morning</td>
        </tr>
        <tr>
          <td>Ravi</td>
          <td>Evening</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">2 Active Engineers</td>
        </tr>
      </tfoot>
    </table>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Tables Hard</title>
  </head>
  <body>
    <table border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>Team</th>
          <th>Member</th>
          <th>Shift</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td row-span="2">Frontend</td>
          <td>Asha</td>
          <td>Morning</td>
        </tr>
        <tr>
          <td>Ravi</td>
          <td>Evening</td>
        </tr>
      </tbody>
      <tfooter>
        <tr>
          <td colspan="3">2 Active Engineers</td>
        </tr>
      </tfooter>
    </table>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-hard-rowspan',
        shortLabel: 'Fix rowspan="2"',
        description: 'Replace row-span="2" with rowspan="2"',
        hint: 'Change row-span="2" to rowspan="2".',
        allPatterns: ['\\browspan=["\']2["\']'],
        forbidPattern: 'row-span='
      },
      {
        id: 'tbl-hard-tfoot',
        shortLabel: 'Fix <tfoot>',
        description: 'Replace <tfooter> with <tfoot>',
        hint: 'Change <tfooter>...</tfooter> to <tfoot>...</tfoot>.',
        allPatterns: ['<tfoot\\b[^>]*>[\\s\\S]*?<\\/tfoot>'],
        forbidPattern: '<\\/?tfooter\\b'
      }
    ],
    hints: ['rowspan has no hyphen.', 'Table footer uses <tfoot>, not <tfooter>.']
  },

  // =========================================================================
  // 6. FORMS (text, email, password, label, button, radio, checkbox, select, textarea)
  // =========================================================================
  {
    id: 'html-form-basic',
    category: 'HTML',
    topic: 'Forms & Inputs',
    subtopic: 'Forms & Inputs · Basic',
    title: 'Forms Basic: Label, Text, Email, Password & Button',
    difficulty: 'Basic',
    summary: 'Fix <from> typo, label for= attribute, type="password", and <button>.',
    objective: 'Fix <from> to <form>, target= to for=, type="pass" to type="password", and <btn> to <button>.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Forms Basic</title>
  </head>
  <body>
    <h3>Student Sign Up</h3>
    <form>
      <p>
        <label for="name">Name:</label>
        <input id="name" type="text" placeholder="Your name" />
      </p>
      <p>
        <label for="email">Email:</label>
        <input id="email" type="email" placeholder="you@example.com" />
      </p>
      <p>
        <label for="pass">Password:</label>
        <input id="pass" type="password" />
      </p>
      <button type="submit">Register</button>
    </form>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Forms Basic</title>
  </head>
  <body>
    <h3>Student Sign Up</h3>
    <from>
      <p>
        <label for="name">Name:</label>
        <input id="name" type="text" placeholder="Your name" />
      </p>
      <p>
        <label target="email">Email:</label>
        <input id="email" type="email" placeholder="you@example.com" />
      </p>
      <p>
        <label for="pass">Password:</label>
        <input id="pass" type="pass" />
      </p>
      <btn type="submit">Register</btn>
    </from>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-basic-form',
        shortLabel: 'Fix <form> and <button>',
        description: 'Rename <from> to <form> and <btn> to <button>',
        hint: 'Change <from>...</from> to <form>...</form> and <btn>...</btn> to <button>...</button>.',
        allPatterns: ['<form\\b', '<\\/form>', '<button\\b[^>]*>[\\s\\S]*?<\\/button>'],
        forbidPattern: '<\\/?from\\b|<\\/?btn\\b'
      },
      {
        id: 'frm-basic-pass',
        shortLabel: 'Fix label for & type="password"',
        description: 'Use for="email" and type="password"',
        hint: 'Replace target="email" with for="email" and type="pass" with type="password".',
        allPatterns: ['\\bfor=["\']email["\']', '\\btype=["\']password["\']']
      }
    ],
    hints: ['Labels use for= matching the input id.', 'Password fields use type="password".']
  },
  {
    id: 'html-form-medium',
    category: 'HTML',
    topic: 'Forms & Inputs',
    subtopic: 'Forms & Inputs · Medium',
    title: 'Forms Medium: Radio Buttons, Checkboxes & Select Dropdown',
    difficulty: 'Medium',
    summary: 'Group radio buttons with matching name, fix type="checkbox", and replace <dropdown> with <select>.',
    objective: 'Give both radio buttons name="track", fix type="check" to type="checkbox", and use <select>.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Forms Medium</title>
  </head>
  <body>
    <form>
      <p>
        Track:
        <label>
          <input type="radio" name="track" value="html" />
          HTML
        </label>
        <label>
          <input type="radio" name="track" value="css" />
          CSS
        </label>
      </p>
      <p>
        <label for="level">Level:</label>
        <select id="level">
          <option value="basic">Basic</option>
          <option value="medium">Medium</option>
        </select>
      </p>
      <p>
        <label>
          <input type="checkbox" />
          Subscribe to updates
        </label>
      </p>
      <button type="submit">Save</button>
    </form>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Forms Medium</title>
  </head>
  <body>
    <form>
      <p>
        Track:
        <label>
          <input type="radio" name="track1" value="html" />
          HTML
        </label>
        <label>
          <input type="radio" name="track2" value="css" />
          CSS
        </label>
      </p>
      <p>
        <label for="level">Level:</label>
        <dropdown id="level">
          <option value="basic">Basic</option>
          <option value="medium">Medium</option>
        </dropdown>
      </p>
      <p>
        <label>
          <input type="check" />
          Subscribe to updates
        </label>
      </p>
      <button type="submit">Save</button>
    </form>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-med-radio',
        shortLabel: 'Group radios with name="track"',
        description: 'Both radio inputs must share the same name="track"',
        hint: 'Change name="track1" and name="track2" to name="track".',
        pattern: '(<input[^>]*type=["\']radio["\'][^>]*name=["\']track["\'][^>]*>[\\s\\S]*?){2}'
      },
      {
        id: 'frm-med-select',
        shortLabel: 'Use <select> & type="checkbox"',
        description: 'Replace <dropdown> with <select> and type="check" with type="checkbox"',
        hint: 'Use <select>...</select> and type="checkbox".',
        allPatterns: ['<select\\b[^>]*>[\\s\\S]*?<\\/select>', 'type=["\']checkbox["\']'],
        forbidPattern: '<\\/?dropdown\\b'
      }
    ],
    hints: ['Radio buttons only toggle together when they share the exact same name attribute.']
  },
  {
    id: 'html-form-hard',
    category: 'HTML',
    topic: 'Forms & Inputs',
    subtopic: 'Forms & Inputs · Hard',
    title: 'Forms Hard: Complete Feedback Form with Textarea',
    difficulty: 'Hard',
    summary: 'Fix <textarea> (which is not self-closing), required fields, select, radio, and checkbox.',
    objective: 'Fix <text-area /> to <textarea rows="4"></textarea> and add required on email.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Forms Hard</title>
  </head>
  <body>
    <form>
      <p>
        <label for="fb-email">Email:</label>
        <input id="fb-email" type="email" required />
      </p>
      <p>
        <label for="fb-msg">Feedback:</label>
        <br />
        <textarea id="fb-msg" rows="4" placeholder="Write your feedback">
        </textarea>
      </p>
      <p>
        <label>
          <input type="checkbox" required />
          I confirm my feedback
        </label>
      </p>
      <button type="submit">Submit Feedback</button>
    </form>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Forms Hard</title>
  </head>
  <body>
    <form>
      <p>
        <label for="fb-email">Email:</label>
        <input id="fb-email" type="email" />
      </p>
      <p>
        <label for="fb-msg">Feedback:</label>
        <br />
        <text-area id="fb-msg" rows="4" placeholder="Write your feedback" />
      </p>
      <p>
        <label>
          <input type="checkbox" required />
          I confirm my feedback
        </label>
      </p>
      <button type="submit">Submit Feedback</button>
    </form>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-hard-textarea',
        shortLabel: 'Use <textarea>...</textarea>',
        description: 'Replace <text-area ... /> with <textarea ...></textarea>',
        hint: '<textarea> requires a closing </textarea> tag and no hyphen.',
        allPatterns: ['<textarea\\b[^>]*>[\\s\\S]*?<\\/textarea>'],
        forbidPattern: '<text-area\\b'
      },
      {
        id: 'frm-hard-req',
        shortLabel: 'Add required on email',
        description: 'Add required attribute on email input',
        hint: 'Add required to <input id="fb-email" type="email" required />.',
        allPatterns: ['<input[^>]*type=["\']email["\'][^>]*\\brequired\\b']
      }
    ],
    hints: ['<textarea> is not a void element—it must have </textarea>.']
  },

  // =========================================================================
  // 7. SEMANTIC ELEMENTS (header, nav, section, footer)
  // =========================================================================
  {
    id: 'html-semantic-basic',
    category: 'HTML',
    topic: 'Semantic elements',
    subtopic: 'Semantic elements · Basic',
    title: 'Semantic Basic: Replace Divs with Header & Footer',
    difficulty: 'Basic',
    summary: 'Replace generic <div class="header"> and <fotter> with <header> and <footer>.',
    objective: 'Use <header>...</header> at the top and <footer>...</footer> at the bottom.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Semantic Basic</title>
  </head>
  <body>
    <header>
      <h1>CodeSpot Blog</h1>
    </header>
    <section>
      <p>Welcome to our semantic HTML guide.</p>
    </section>
    <footer>
      <p>© 2026 CodeSpot</p>
    </footer>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Semantic Basic</title>
  </head>
  <body>
    <headr>
      <h1>CodeSpot Blog</h1>
    </headr>
    <section>
      <p>Welcome to our semantic HTML guide.</p>
    </section>
    <fotter>
      <p>© 2026 CodeSpot</p>
    </fotter>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'sem-basic-hf',
        shortLabel: 'Fix <header> and <footer>',
        description: 'Rename <headr> to <header> and <fotter> to <footer>',
        hint: 'Use <header>...</header> and <footer>...</footer>.',
        allPatterns: ['<header\\b[^>]*>[\\s\\S]*?<\\/header>', '<footer\\b[^>]*>[\\s\\S]*?<\\/footer>'],
        forbidPattern: '<\\/?headr\\b|<\\/?fotter\\b'
      }
    ],
    hints: ['Check spelling of <header> and <footer>.']
  },
  {
    id: 'html-semantic-medium',
    category: 'HTML',
    topic: 'Semantic elements',
    subtopic: 'Semantic elements · Medium',
    title: 'Semantic Medium: Header with Nav & Sections',
    difficulty: 'Medium',
    summary: 'Use <nav> inside <header> and wrap content blocks in <section>.',
    objective: 'Replace <navigation> with <nav> and <sec> with <section>.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Semantic Medium</title>
  </head>
  <body>
    <header>
      <h2>Frontend Docs</h2>
      <nav>
        <a href="#intro">Intro</a>
        ·
        <a href="#examples">Examples</a>
      </nav>
    </header>
    <section id="intro">
      <h3>Introduction</h3>
      <p>Semantic tags describe meaning to browsers and screen readers.</p>
    </section>
    <footer>
      <p>Updated 2026</p>
    </footer>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Semantic Medium</title>
  </head>
  <body>
    <header>
      <h2>Frontend Docs</h2>
      <navigation>
        <a href="#intro">Intro</a>
        ·
        <a href="#examples">Examples</a>
      </navigation>
    </header>
    <sec id="intro">
      <h3>Introduction</h3>
      <p>Semantic tags describe meaning to browsers and screen readers.</p>
    </sec>
    <footer>
      <p>Updated 2026</p>
    </footer>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'sem-med-nav-sec',
        shortLabel: 'Use <nav> and <section>',
        description: 'Replace <navigation> with <nav> and <sec> with <section>',
        hint: 'Use <nav>...</nav> and <section>...</section>.',
        allPatterns: ['<nav\\b[^>]*>[\\s\\S]*?<\\/nav>', '<section\\b[^>]*>[\\s\\S]*?<\\/section>'],
        forbidPattern: '<\\/?navigation\\b|<\\/?sec\\b'
      }
    ],
    hints: ['HTML5 navigation links belong inside <nav>.', 'Sections use <section>, not <sec>.']
  },
  {
    id: 'html-semantic-hard',
    category: 'HTML',
    topic: 'Semantic elements',
    subtopic: 'Semantic elements · Hard',
    title: 'Semantic Hard: Complete Semantic Page Layout',
    difficulty: 'Hard',
    summary: 'Convert a div-soup page into clean <header>, <nav>, <main>, <section>, and <footer>.',
    objective: 'Ensure <header>, <nav>, two <section> blocks inside <main>, and <footer> are all properly structured.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Semantic Hard</title>
  </head>
  <body>
    <header>
      <h1>Portfolio</h1>
      <nav>
        <a href="#about">About</a>
        ·
        <a href="#projects">Projects</a>
      </nav>
    </header>
    <main>
      <section id="about">
        <h2>About Me</h2>
        <p>Fresher frontend developer.</p>
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <p>CodeSpot Practice App</p>
      </section>
    </main>
    <footer>
      <p>Contact: hello@codespot.dev</p>
    </footer>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Semantic Hard</title>
  </head>
  <body>
    <div class="header">
      <h1>Portfolio</h1>
      <nav>
        <a href="#about">About</a>
        ·
        <a href="#projects">Projects</a>
      </nav>
    </div>
    <main>
      <div id="about">
        <h2>About Me</h2>
        <p>Fresher frontend developer.</p>
      </div>
      <section id="projects">
        <h2>Projects</h2>
        <p>CodeSpot Practice App</p>
      </section>
    </main>
    <div class="footer">
      <p>Contact: hello@codespot.dev</p>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'sem-hard-all',
        shortLabel: 'Use <header>, 2 <section>s, <footer>',
        description: 'Replace div.header with <header>, div#about with <section>, and div.footer with <footer>',
        hint: 'Replace <div class="header">, <div id="about">, and <div class="footer"> with semantic tags.',
        allPatterns: [
          '<header\\b[^>]*>[\\s\\S]*?<\\/header>',
          '(<section\\b[^>]*>[\\s\\S]*?<\\/section>[\\s\\S]*?){2}',
          '<footer\\b[^>]*>[\\s\\S]*?<\\/footer>'
        ]
      }
    ],
    hints: ['Replace <div class="header"> with <header> and <div class="footer"> with <footer>.']
  }
];
