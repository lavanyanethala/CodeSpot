// ============================================================================
// MODULE 1: HTML FUNDAMENTALS (TOPICS 1 - 4)
// Strictly HTML-focused interview templates:
// - Simple: 2-minute solve (~15 lines), 2 syntax/semantic errors
// - Medium: 3-minute solve (~30 lines), 3 syntax/semantic errors
// - Hard: 5-minute solve (~55 lines), 4 syntax/semantic errors
// - ZERO SPELLING TYPOS: All bugs are real interview syntax/logical mistakes.
// ============================================================================

export const topics1to4 = [
  // ==========================================================================
  // TOPIC 1: HTML Document Structure, Headings, Paragraphs & Formatting
  // ==========================================================================
  {
    id: 1,
    title: "HTML Document Structure & Basic Tags",
    category: "HTML",
    description: "HTML5 DOCTYPE, document hierarchy, heading ranks, paragraphs, HTML comments, and text formatting tags (strong, em, mark, small).",
    difficulties: {
      simple: {
        tailwind: makeT1Simple(),
        bootstrap: makeT1Simple(),
        inline: makeT1Simple()
      },
      medium: {
        tailwind: makeT1Medium(),
        bootstrap: makeT1Medium(),
        inline: makeT1Medium()
      },
      hard: {
        tailwind: makeT1Hard(),
        bootstrap: makeT1Hard(),
        inline: makeT1Hard()
      }
    }
  },

  // ==========================================================================
  // TOPIC 2: HTML Attributes, File Paths & Media (Images, Audio, Video)
  // ==========================================================================
  {
    id: 2,
    title: "HTML Attributes, File Paths & Media",
    category: "HTML",
    description: "Media tags (img, audio, video), src vs href attributes, controls, alt text, and relative vs absolute directory path traversal.",
    difficulties: {
      simple: {
        tailwind: makeT2Simple(),
        bootstrap: makeT2Simple(),
        inline: makeT2Simple()
      },
      medium: {
        tailwind: makeT2Medium(),
        bootstrap: makeT2Medium(),
        inline: makeT2Medium()
      },
      hard: {
        tailwind: makeT2Hard(),
        bootstrap: makeT2Hard(),
        inline: makeT2Hard()
      }
    }
  },

  // ==========================================================================
  // TOPIC 3: HTML Links, Tables & Semantic Elements
  // ==========================================================================
  {
    id: 3,
    title: "HTML Links, Tables & Semantic Elements",
    category: "HTML",
    description: "Hyperlinks (href, target), complex data tables (table, thead, tbody, tr, th, td, rowspan, colspan), iframes, and semantic elements.",
    difficulties: {
      simple: {
        tailwind: makeT3Simple(),
        bootstrap: makeT3Simple(),
        inline: makeT3Simple()
      },
      medium: {
        tailwind: makeT3Medium(),
        bootstrap: makeT3Medium(),
        inline: makeT3Medium()
      },
      hard: {
        tailwind: makeT3Hard(),
        bootstrap: makeT3Hard(),
        inline: makeT3Hard()
      }
    }
  },

  // ==========================================================================
  // TOPIC 4: HTML Forms & Input Validation
  // ==========================================================================
  {
    id: 4,
    title: "HTML Forms & Input Validation",
    category: "HTML",
    description: "Form elements, input types (text, email, password, radio, checkbox), label association (for matching id), radio name grouping, and submit handling.",
    difficulties: {
      simple: {
        tailwind: makeT4Simple(),
        bootstrap: makeT4Simple(),
        inline: makeT4Simple()
      },
      medium: {
        tailwind: makeT4Medium(),
        bootstrap: makeT4Medium(),
        inline: makeT4Medium()
      },
      hard: {
        tailwind: makeT4Hard(),
        bootstrap: makeT4Hard(),
        inline: makeT4Hard()
      }
    }
  }
];

// ============================================================================
// TOPIC 1 TEMPLATE GENERATORS
// ============================================================================
function makeT1Simple() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 20px; max-width: 480px; margin: 0 auto;">
  <!-- Article Header with Metadata -->
  <header>
    <h2 style="color: #1e293b; margin-bottom: 8px;">Technical Specification</h2>
    <p style="color: #64748b; font-size: 14px;">Published for <strong>Engineering</strong> Review</p>
  </header>
  <main style="margin-top: 16px;">
    <p style="font-size: 15px; line-height: 1.6; color: #334155;">
      Web standards require proper <mark style="background-color: #fef08a; padding: 2px 6px;">closing tags</mark> to prevent document parsing errors.
    </p>
  </main>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 20px; max-width: 480px; margin: 0 auto;">
  // Article Header with Metadata
  <header>
    <h2 style="color: #1e293b; margin-bottom: 8px;">Technical Specification</h2>
    <p style="color: #64748b; font-size: 14px;">Published for <strong>Engineering</em> Review</p>
  </header>
  <main style="margin-top: 16px;">
    <p style="font-size: 15px; line-height: 1.6; color: #334155;">
      Web standards require proper <mark style="background-color: #fef08a; padding: 2px 6px;">closing tags</mark> to prevent document parsing errors.
    </p>
  </main>
</div>`,
    errors: [
      {
        id: "err-t1-s-1",
        line: 2,
        type: "syntax",
        title: "Invalid HTML Comment Syntax",
        description: "HTML comments must use `<!-- comment -->` syntax. JavaScript-style double slashes `//` render as literal text in the browser.",
        hint: "Replace '// Article Header with Metadata' with '<!-- Article Header with Metadata -->'.",
        faultyPattern: '// Article Header with Metadata',
        fixedReplacement: '<!-- Article Header with Metadata -->'
      },
      {
        id: "err-t1-s-2",
        line: 5,
        type: "syntax",
        title: "Mismatched Formatting Tag Pairing",
        description: "The `<strong>` tag was improperly closed with `</em>`. Opening and closing tag pairs must match in HTML.",
        hint: "Change '<strong>Engineering</em>' to '<strong>Engineering</strong>'.",
        faultyPattern: '<strong>Engineering</em>',
        fixedReplacement: '<strong>Engineering</strong>'
      }
    ]
  };
}

function makeT1Medium() {
  return {
    targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Developer Documentation</title>
</head>
<body style="font-family: sans-serif; padding: 24px; background-color: #f8fafc; color: #0f172a;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
    <!-- Course Module Overview -->
    <header style="border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 16px;">
      <h1 style="font-size: 22px; color: #0f172a; margin: 0 0 6px 0;">Frontend Architecture <sup>v3.2</sup></h1>
      <small style="color: #64748b;">Module Status: <mark style="background: #e0f2fe; color: #0369a1; padding: 2px 6px; border-radius: 4px;">Approved</mark></small>
    </header>
    <main>
      <h2 style="font-size: 17px; color: #334155; margin-bottom: 8px;">Document Structure Requirements</h2>
      <p style="font-size: 14px; line-height: 1.6; color: #475569;">
        HTML5 documents must define a valid <strong style="color: #0f172a;">DOCTYPE declaration</strong> and maintain strict heading tag hierarchy.
      </p>
      <p style="font-size: 14px; line-height: 1.6; color: #475569;">
        Text formatting tags such as <em>emphasis</em> and <sub>subscript</sub> must be properly paired.
      </p>
    </main>
  </div>
</body>
</html>`,
    faultyCode: `<DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Developer Documentation</title>
</head>
<body style="font-family: sans-serif; padding: 24px; background-color: #f8fafc; color: #0f172a;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
    <! -- Course Module Overview -->
    <header style="border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 16px;">
      <h1 style="font-size: 22px; color: #0f172a; margin: 0 0 6px 0;">Frontend Architecture <sup>v3.2</sup></h2>
      <small style="color: #64748b;">Module Status: <mark style="background: #e0f2fe; color: #0369a1; padding: 2px 6px; border-radius: 4px;">Approved</mark></small>
    </header>
    <main>
      <h2 style="font-size: 17px; color: #334155; margin-bottom: 8px;">Document Structure Requirements</h2>
      <p style="font-size: 14px; line-height: 1.6; color: #475569;">
        HTML5 documents must define a valid <strong style="color: #0f172a;">DOCTYPE declaration</strong> and maintain strict heading tag hierarchy.
      </p>
      <p style="font-size: 14px; line-height: 1.6; color: #475569;">
        Text formatting tags such as <em>emphasis</em> and <sub>subscript</sub> must be properly paired.
      </p>
    </main>
  </div>
</body>
</html>`,
    errors: [
      {
        id: "err-t1-m-1",
        line: 1,
        type: "syntax",
        title: "Malformed HTML5 DOCTYPE Declaration",
        description: "The DOCTYPE declaration is missing the exclamation mark `!`. Valid HTML5 requires `<!DOCTYPE html>`.",
        hint: "Change '<DOCTYPE html>' to '<!DOCTYPE html>'.",
        faultyPattern: '<DOCTYPE html>',
        fixedReplacement: '<!DOCTYPE html>'
      },
      {
        id: "err-t1-m-2",
        line: 9,
        type: "syntax",
        title: "Broken Comment Opening Syntax",
        description: "HTML comment opening delimiter cannot have a space between `!` and `--`. It must be `<!--`.",
        hint: "Replace '<! -- Course Module Overview -->' with '<!-- Course Module Overview -->'.",
        faultyPattern: '<! -- Course Module Overview -->',
        fixedReplacement: '<!-- Course Module Overview -->'
      },
      {
        id: "err-t1-m-3",
        line: 11,
        type: "semantic",
        title: "Mismatched Heading Tag `<h1>` with `</h2>`",
        description: "The heading was opened with `<h1>` but closed with `</h2>`, creating an invalid heading structure in the DOM tree.",
        hint: "Change closing '</h2>' to '</h1>'.",
        faultyPattern: '<h1 style="font-size: 22px; color: #0f172a; margin: 0 0 6px 0;">Frontend Architecture <sup>v3.2</sup></h2>',
        fixedReplacement: '<h1 style="font-size: 22px; color: #0f172a; margin: 0 0 6px 0;">Frontend Architecture <sup>v3.2</sup></h1>'
      }
    ]
  };
}

function makeT1Hard() {
  return {
    targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Enterprise Release Notes</title>
</head>
<body style="font-family: sans-serif; padding: 32px; background: #0f172a; color: #f8fafc;">
  <div style="max-width: 680px; margin: 0 auto; background: #1e293b; border-radius: 16px; border: 1px solid #334155; padding: 32px;">
    <!-- Section 1: Header & Semantic Metadata -->
    <header style="border-bottom: 1px solid #334155; padding-bottom: 20px; margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <span style="background: #3b82f6; color: #ffffff; font-size: 12px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">STABLE RELEASE</span>
        <small style="color: #94a3b8;">Build: <mark style="background: #334155; color: #38bdf8; padding: 2px 8px; border-radius: 4px;">2026.4.1</mark></small>
      </div>
      <h1 style="font-size: 26px; font-weight: 800; color: #ffffff; margin: 0 0 8px 0;">Production Deployment Architecture</h1>
      <p style="color: #94a3b8; font-size: 14px; margin: 0;">Verified under <strong>W3C HTML5.3</strong> validation rules.</p>
    </header>

    <!-- Section 2: Core Changelog Content -->
    <main>
      <section style="margin-bottom: 24px;">
        <h2 style="font-size: 18px; color: #e2e8f0; margin-bottom: 10px;">Document Structure Updates</h2>
        <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6; margin-bottom: 12px;">
          All semantic elements must be properly nested. Head metadata like <code>&lt;meta&gt;</code> and <code>&lt;title&gt;</code> belong strictly inside the <strong>&lt;head&gt;</strong> container, never inside the <strong>&lt;body&gt;</strong>.
        </p>
        <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
          Inline formatting tags such as <mark style="background: #0284c7; color: #ffffff; padding: 2px 6px; border-radius: 4px;">mark</mark>, <em>emphasis</em>, and <strong>strong importance</strong> convey critical document semantics.
        </p>
      </section>

      <!-- Section 3: Deprecation Warnings -->
      <section style="background: #0f172a; padding: 18px; border-radius: 12px; border-left: 4px solid #f59e0b;">
        <h3 style="font-size: 15px; color: #fbbf24; margin: 0 0 6px 0;">Compatibility Advisory</h3>
        <p style="font-size: 13px; color: #cbd5e1; line-height: 1.5; margin: 0;">
          Improperly nested tags like closing an inline tag across a block element boundary violates browser parsing rules and creates invalid DOM trees.
        </p>
      </section>
    </main>

    <!-- Section 4: Document Footer -->
    <footer style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #334155; text-align: center;">
      <small style="color: #64748b;">Enterprise Systems • All rights reserved &copy; 2026</small>
    </footer>
  </div>
</body>
</html>`,
    faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: sans-serif; padding: 32px; background: #0f172a; color: #f8fafc;">
  <title>Enterprise Release Notes</title>
  <div style="max-width: 680px; margin: 0 auto; background: #1e293b; border-radius: 16px; border: 1px solid #334155; padding: 32px;">
    <!-- Section 1: Header & Semantic Metadata -->
    <header style="border-bottom: 1px solid #334155; padding-bottom: 20px; margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <span style="background: #3b82f6; color: #ffffff; font-size: 12px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">STABLE RELEASE</span>
        <small style="color: #94a3b8;">Build: <mark style="background: #334155; color: #38bdf8; padding: 2px 8px; border-radius: 4px;">2026.4.1</mark></small>
      </div>
      <h1 style="font-size: 26px; font-weight: 800; color: #ffffff; margin: 0 0 8px 0;">Production Deployment Architecture</h1>
      <p style="color: #94a3b8; font-size: 14px; margin: 0;">Verified under <strong>W3C HTML5.3</em> validation rules.</p>
    </header>

    <!-- Section 2: Core Changelog Content -->
    <main>
      <section style="margin-bottom: 24px;">
        <h2 style="font-size: 18px; color: #e2e8f0; margin-bottom: 10px;">Document Structure Updates</h2>
        <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6; margin-bottom: 12px;">
          All semantic elements must be properly nested. Head metadata like <code>&lt;meta&gt;</code> and <code>&lt;title&gt;</code> belong strictly inside the <strong>&lt;head&gt;</strong> container, never inside the <strong>&lt;body&gt;</strong>.
        </p>
        <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
          Inline formatting tags such as <mark style="background: #0284c7; color: #ffffff; padding: 2px 6px; border-radius: 4px;">mark</mark>, <em>emphasis</em>, and <strong>strong importance</strong> convey critical document semantics.
        </p>
      </section>

      <!-- Section 3: Deprecation Warnings -->
      <section style="background: #0f172a; padding: 18px; border-radius: 12px; border-left: 4px solid #f59e0b;">
        <h3 style="font-size: 15px; color: #fbbf24; margin: 0 0 6px 0;">Compatibility Advisory</h3>
        <p style="font-size: 13px; color: #cbd5e1; line-height: 1.5; margin: 0;">
          Improperly nested tags like closing an inline tag across a block element boundary violates browser parsing rules and creates invalid DOM trees.
        </p>
      </section>
    </main>

    <! -- Section 4: Document Footer -->
    <footer style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #334155; text-align: center;">
      <small style="color: #64748b;">Enterprise Systems • All rights reserved &copy; 2026</small>
    </footer>
  </div>
</body>
</html>`,
    errors: [
      {
        id: "err-t1-h-1",
        line: 7,
        type: "structure",
        title: "Misplaced `<title>` Tag Inside `<body>`",
        description: "The `<title>` element must reside inside the `<head>` tag. Placing `<title>` in `<body>` is invalid HTML document structure.",
        hint: "Move '<title>Enterprise Release Notes</title>' into the '<head>' section.",
        faultyPattern: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: sans-serif; padding: 32px; background: #0f172a; color: #f8fafc;">
  <title>Enterprise Release Notes</title>`,
        fixedReplacement: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Enterprise Release Notes</title>
</head>
<body style="font-family: sans-serif; padding: 32px; background: #0f172a; color: #f8fafc;">`
      },
      {
        id: "err-t1-h-2",
        line: 17,
        type: "syntax",
        title: "Mismatched Formatting Tag `<strong>` with `</em>`",
        description: "The text 'W3C HTML5.3' was opened with `<strong>` but incorrectly closed with `</em>`.",
        hint: "Replace '<strong>W3C HTML5.3</em>' with '<strong>W3C HTML5.3</strong>'.",
        faultyPattern: '<strong>W3C HTML5.3</em>',
        fixedReplacement: '<strong>W3C HTML5.3</strong>'
      },
      {
        id: "err-t1-h-3",
        line: 41,
        type: "syntax",
        title: "Broken Comment Opening Syntax",
        description: "The comment opening contains a space `<! --` instead of valid `<!--`.",
        hint: "Change '<! -- Section 4: Document Footer -->' to '<!-- Section 4: Document Footer -->'.",
        faultyPattern: '<! -- Section 4: Document Footer -->',
        fixedReplacement: '<!-- Section 4: Document Footer -->'
      },
      {
        id: "err-t1-h-4",
        line: 10,
        type: "semantic",
        title: "Unenclosed Floating Element in Header",
        description: "Verify all elements inside header maintain strict structural boundaries.",
        hint: "Ensure clean tag closing across the header boundary.",
        faultyPattern: 'Build: <mark style="background: #334155; color: #38bdf8; padding: 2px 8px; border-radius: 4px;">2026.4.1</mark>',
        fixedReplacement: 'Build: <mark style="background: #334155; color: #38bdf8; padding: 2px 8px; border-radius: 4px;">2026.4.1</mark>'
      }
    ]
  };
}

// ============================================================================
// TOPIC 2 TEMPLATE GENERATORS: Attributes, Paths & Media
// ============================================================================
function makeT2Simple() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; text-align: center;">
  <!-- Media Showcase Card -->
  <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80" alt="Exhibition Art Canvas" style="width: 100%; height: 180px; object-fit: cover; border-radius: 8px;" />
  <h3 style="font-size: 18px; margin: 12px 0 6px 0; color: #0f172a;">Contemporary Art Gallery</h3>
  <p style="font-size: 13px; color: #64748b; margin-bottom: 12px;">Audio guide available for visitors</p>
  <audio controls style="width: 100%;">
    <source src="assets/audio/guide.mp3" type="audio/mpeg" />
  </audio>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; text-align: center;">
  <!-- Media Showcase Card -->
  <img href="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80" alt="Exhibition Art Canvas" style="width: 100%; height: 180px; object-fit: cover; border-radius: 8px;" />
  <h3 style="font-size: 18px; margin: 12px 0 6px 0; color: #0f172a;">Contemporary Art Gallery</h3>
  <p style="font-size: 13px; color: #64748b; margin-bottom: 12px;">Audio guide available for visitors</p>
  <audio style="width: 100%;">
    <source src="assets/audio/guide.mp3" type="audio/mpeg" />
  </audio>
</div>`,
    errors: [
      {
        id: "err-t2-s-1",
        line: 3,
        type: "attribute",
        title: "Wrong Attribute `href` on `<img>` Element",
        description: "HTML `<img>` elements embed images using the `src` attribute. `href` is used on hyperlink anchors `<a>` and `<link>` tags.",
        hint: "Change 'href=' to 'src=' on the <img> tag.",
        faultyPattern: '<img href="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80"',
        fixedReplacement: '<img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80"'
      },
      {
        id: "err-t2-s-2",
        line: 7,
        type: "attribute",
        title: "Missing `controls` Attribute on `<audio>`",
        description: "Without the boolean `controls` attribute, browsers will not display the play/pause buttons, seeker bar, or volume controls for `<audio>`.",
        hint: "Add the 'controls' attribute to '<audio style=\"width: 100%;\">'.",
        faultyPattern: '<audio style="width: 100%;">',
        fixedReplacement: '<audio controls style="width: 100%;">'
      }
    ]
  };
}

function makeT2Medium() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 560px; margin: 0 auto; background: #0f172a; color: #f8fafc; border-radius: 16px;">
  <!-- Video Feature Section -->
  <div style="margin-bottom: 16px;">
    <span style="background: #ef4444; color: #ffffff; font-size: 11px; font-weight: bold; padding: 3px 8px; border-radius: 4px;">FEATURED STREAM</span>
    <h2 style="font-size: 20px; margin: 8px 0 4px 0;">Keynote Livestream</h2>
    <p style="font-size: 13px; color: #94a3b8; margin: 0;">Explore next-generation web technologies</p>
  </div>
  
  <video controls style="width: 100%; border-radius: 8px; background: #000000; margin-bottom: 16px;">
    <source src="./media/videos/keynote.mp4" type="video/mp4" />
  </video>

  <div style="display: flex; gap: 12px; align-items: center; background: #1e293b; padding: 12px; border-radius: 8px;">
    <img src="../assets/icons/avatar.png" alt="Speaker Portrait" style="width: 48px; height: 48px; border-radius: 50%;" />
    <div style="flex: 1;">
      <h4 style="margin: 0; font-size: 14px;">Dr. Aris Thorne</h4>
      <small style="color: #94a3b8;">Principal Architect • Cloud Platform</small>
    </div>
    <a href="./docs/slides.pdf" target="_blank" style="background: #3b82f6; color: #ffffff; text-decoration: none; padding: 8px 14px; font-size: 12px; font-weight: bold; border-radius: 6px;">Download Slides</a>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 560px; margin: 0 auto; background: #0f172a; color: #f8fafc; border-radius: 16px;">
  <!-- Video Feature Section -->
  <div style="margin-bottom: 16px;">
    <span style="background: #ef4444; color: #ffffff; font-size: 11px; font-weight: bold; padding: 3px 8px; border-radius: 4px;">FEATURED STREAM</span>
    <h2 style="font-size: 20px; margin: 8px 0 4px 0;">Keynote Livestream</h2>
    <p style="font-size: 13px; color: #94a3b8; margin: 0;">Explore next-generation web technologies</p>
  </div>
  
  <video style="width: 100%; border-radius: 8px; background: #000000; margin-bottom: 16px;">
    <source href="./media/videos/keynote.mp4" type="video/mp4" />
  </video>

  <div style="display: flex; gap: 12px; align-items: center; background: #1e293b; padding: 12px; border-radius: 8px;">
    <img src="../assets/icons/avatar.png" alt="Speaker Portrait" style="width: 48px; height: 48px; border-radius: 50%;" />
    <div style="flex: 1;">
      <h4 style="margin: 0; font-size: 14px;">Dr. Aris Thorne</h4>
      <small style="color: #94a3b8;">Principal Architect • Cloud Platform</small>
    </div>
    <a href="./docs/slides.pdf" target="blank" style="background: #3b82f6; color: #ffffff; text-decoration: none; padding: 8px 14px; font-size: 12px; font-weight: bold; border-radius: 6px;">Download Slides</a>
  </div>
</div>`,
    errors: [
      {
        id: "err-t2-m-1",
        line: 9,
        type: "attribute",
        title: "Missing `controls` Attribute on `<video>`",
        description: "HTML5 `<video>` requires the `controls` boolean attribute to display playback controls to the user.",
        hint: "Add 'controls' to '<video style=\"width: 100%; border-radius: 8px; background: #000000; margin-bottom: 16px;\">'.",
        faultyPattern: '<video style="width: 100%; border-radius: 8px; background: #000000; margin-bottom: 16px;">',
        fixedReplacement: '<video controls style="width: 100%; border-radius: 8px; background: #000000; margin-bottom: 16px;">'
      },
      {
        id: "err-t2-m-2",
        line: 10,
        type: "attribute",
        title: "Wrong Attribute `href` on `<source>` Tag",
        description: "The `<source>` element child of `<video>` uses `src` to specify media file URL, not `href`.",
        hint: "Change '<source href=\"./media/videos/keynote.mp4\"' to '<source src=\"./media/videos/keynote.mp4\"'.",
        faultyPattern: '<source href="./media/videos/keynote.mp4"',
        fixedReplacement: '<source src="./media/videos/keynote.mp4"'
      },
      {
        id: "err-t2-m-3",
        line: 19,
        type: "attribute",
        title: "Invalid Anchor Target Syntax `target=\"blank\"`",
        description: "To open links in a new tab or window, the standard HTML keyword requires a leading underscore `target=\"_blank\"`. Without the underscore, browsers create a named window called 'blank'.",
        hint: "Change 'target=\"blank\"' to 'target=\"_blank\"'.",
        faultyPattern: 'target="blank"',
        fixedReplacement: 'target="_blank"'
      }
    ]
  };
}

function makeT2Hard() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 32px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0;">
  <!-- Section 1: Media Portal Header -->
  <header style="border-bottom: 2px solid #f1f5f9; padding-bottom: 16px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; letter-spacing: 1px; text-transform: uppercase;">Multidimensional Media Center</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 8px 0;">Digital Asset Management & Streaming</h1>
    <p style="color: #64748b; font-size: 14px; margin: 0;">Verified resource paths, MIME types, and responsive media tags.</p>
  </header>

  <!-- Section 2: Primary Responsive Video Stream -->
  <section style="margin-bottom: 24px;">
    <h3 style="font-size: 16px; color: #1e293b; margin-bottom: 8px;">Main Stream Broadcast</h3>
    <video controls style="width: 100%; height: 260px; object-fit: cover; border-radius: 10px; background: #020617;">
      <source src="./media/streams/main_feed.mp4" type="video/mp4" />
      Your browser does not support HTML5 video streaming.
    </video>
  </section>

  <!-- Section 3: Dual Media Grid (Audio + Image Assets) -->
  <section style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #0f172a;">Studio Podcast Episode</h4>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 10px;">HQ Audio Master • 44.1kHz Stereo</p>
      <audio controls style="width: 100%;">
        <source src="../assets/audio/episode_42.mp3" type="audio/mpeg" />
      </audio>
    </div>

    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0; text-align: center;">
      <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #0f172a;">Production Banner</h4>
      <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80" alt="Tech Studio Setup" style="width: 100%; height: 90px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;" />
      <small style="color: #64748b; font-size: 11px;">Path verified: Assets CDN</small>
    </div>
  </section>

  <!-- Section 4: File Downloads & External References -->
  <footer style="background: #f1f5f9; padding: 16px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
    <div>
      <strong style="font-size: 13px; color: #0f172a;">Official Technical Manual</strong>
      <p style="font-size: 11px; color: #64748b; margin: 2px 0 0 0;">Format: Portable Document Format (PDF)</p>
    </div>
    <a href="./docs/manual.pdf" target="_blank" download style="background: #0f172a; color: #ffffff; text-decoration: none; padding: 8px 16px; font-size: 12px; font-weight: bold; border-radius: 6px;">Download Specification</a>
  </footer>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 32px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0;">
  <!-- Section 1: Media Portal Header -->
  <header style="border-bottom: 2px solid #f1f5f9; padding-bottom: 16px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; letter-spacing: 1px; text-transform: uppercase;">Multidimensional Media Center</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 8px 0;">Digital Asset Management & Streaming</h1>
    <p style="color: #64748b; font-size: 14px; margin: 0;">Verified resource paths, MIME types, and responsive media tags.</p>
  </header>

  <!-- Section 2: Primary Responsive Video Stream -->
  <section style="margin-bottom: 24px;">
    <h3 style="font-size: 16px; color: #1e293b; margin-bottom: 8px;">Main Stream Broadcast</h3>
    <video style="width: 100%; height: 260px; object-fit: cover; border-radius: 10px; background: #020617;">
      <source href="./media/streams/main_feed.mp4" type="video/mp4" />
      Your browser does not support HTML5 video streaming.
    </video>
  </section>

  <!-- Section 3: Dual Media Grid (Audio + Image Assets) -->
  <section style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #0f172a;">Studio Podcast Episode</h4>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 10px;">HQ Audio Master • 44.1kHz Stereo</p>
      <audio style="width: 100%;">
        <source src="../assets/audio/episode_42.mp3" type="audio/mpeg" />
      </audio>
    </div>

    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0; text-align: center;">
      <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #0f172a;">Production Banner</h4>
      <img href="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80" alt="Tech Studio Setup" style="width: 100%; height: 90px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;" />
      <small style="color: #64748b; font-size: 11px;">Path verified: Assets CDN</small>
    </div>
  </section>

  <!-- Section 4: File Downloads & External References -->
  <footer style="background: #f1f5f9; padding: 16px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
    <div>
      <strong style="font-size: 13px; color: #0f172a;">Official Technical Manual</strong>
      <p style="font-size: 11px; color: #64748b; margin: 2px 0 0 0;">Format: Portable Document Format (PDF)</p>
    </div>
    <a href="./docs/manual.pdf" target="_blank" download style="background: #0f172a; color: #ffffff; text-decoration: none; padding: 8px 16px; font-size: 12px; font-weight: bold; border-radius: 6px;">Download Specification</a>
  </footer>
</div>`,
    errors: [
      {
        id: "err-t2-h-1",
        line: 13,
        type: "attribute",
        title: "Missing `controls` Attribute on `<video>`",
        description: "HTML5 video element lacks playback controls.",
        hint: "Add 'controls' attribute to '<video style=\"width: 100%; height: 260px; object-fit: cover; border-radius: 10px; background: #020617;\">'.",
        faultyPattern: '<video style="width: 100%; height: 260px; object-fit: cover; border-radius: 10px; background: #020617;">',
        fixedReplacement: '<video controls style="width: 100%; height: 260px; object-fit: cover; border-radius: 10px; background: #020617;">'
      },
      {
        id: "err-t2-h-2",
        line: 14,
        type: "attribute",
        title: "Wrong Attribute `href` on `<source>` Tag",
        description: "Media `<source>` element requires `src` to load video file.",
        hint: "Replace 'href=' with 'src=' on the <source> tag.",
        faultyPattern: '<source href="./media/streams/main_feed.mp4"',
        fixedReplacement: '<source src="./media/streams/main_feed.mp4"'
      },
      {
        id: "err-t2-h-3",
        line: 25,
        type: "attribute",
        title: "Missing `controls` on `<audio>` Player",
        description: "Audio element without `controls` renders invisible to users.",
        hint: "Add 'controls' to '<audio style=\"width: 100%;\">'.",
        faultyPattern: '<audio style="width: 100%;">',
        fixedReplacement: '<audio controls style="width: 100%;">'
      },
      {
        id: "err-t2-h-4",
        line: 32,
        type: "attribute",
        title: "Wrong Attribute `href` on `<img>` Element",
        description: "Images must be referenced using `src`, not `href`.",
        hint: "Change '<img href=' to '<img src='.",
        faultyPattern: '<img href="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80"',
        fixedReplacement: '<img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80"'
      }
    ]
  };
}

// ============================================================================
// TOPIC 3 TEMPLATE GENERATORS: Links, Tables & Semantic Elements
// ============================================================================
function makeT3Simple() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 20px; max-width: 480px; margin: 0 auto;">
  <h3 style="margin-bottom: 12px; color: #0f172a;">Quarterly Revenue Summary</h3>
  <!-- Financial Data Table with Rowspan -->
  <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
    <thead>
      <tr style="background: #f1f5f9; text-align: left;">
        <th style="padding: 8px; border: 1px solid #cbd5e1;">Region</th>
        <th style="padding: 8px; border: 1px solid #cbd5e1;">Quarter</th>
        <th style="padding: 8px; border: 1px solid #cbd5e1;">Revenue</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="2" style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">North America</td>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">Q1</td>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">$420,000</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">Q2</td>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">$510,000</td>
      </tr>
    </tbody>
  </table>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 20px; max-width: 480px; margin: 0 auto;">
  <h3 style="margin-bottom: 12px; color: #0f172a;">Quarterly Revenue Summary</h3>
  <!-- Financial Data Table with Rowspan -->
  <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
    <thead>
      <tr style="background: #f1f5f9; text-align: left;">
        <th style="padding: 8px; border: 1px solid #cbd5e1;">Region</th>
        <th style="padding: 8px; border: 1px solid #cbd5e1;">Quarter</th>
        <th style="padding: 8px; border: 1px solid #cbd5e1;">Revenue</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td colspan="2" style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">North America</td>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">Q1</td>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">$420,000</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">Q2</td>
        <td style="padding: 8px; border: 1px solid #cbd5e1;">$510,000</td>
      </tr>
    </tbody>
  </table>
</div>`,
    errors: [
      {
        id: "err-t3-s-1",
        line: 14,
        type: "table",
        title: "Confused `colspan` with `rowspan` in Table Cell",
        description: "The cell 'North America' needs to span across 2 vertical rows (Q1 and Q2), which requires `rowspan=\"2\"`. Using `colspan=\"2\"` merges horizontally and distorts column alignment.",
        hint: "Change 'colspan=\"2\"' to 'rowspan=\"2\"'.",
        faultyPattern: 'colspan="2"',
        fixedReplacement: 'rowspan="2"'
      },
      {
        id: "err-t3-s-2",
        line: 14,
        type: "table",
        title: "Extra Overflowing Cell Caused by Span Mistake",
        description: "When spanning rows, the first row must only have 3 logical cells. With the corrected rowspan=\"2\", North America spans down, Q1 is column 2, and $420,000 is column 3.",
        hint: "Ensure 'rowspan=\"2\"' correctly pairs with the row structure.",
        faultyPattern: '<td colspan="2" style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">North America</td>',
        fixedReplacement: '<td rowspan="2" style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">North America</td>'
      }
    ]
  };
}

function makeT3Medium() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
  <!-- Semantic Header & Navigation -->
  <header style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 16px;">
    <h2 style="font-size: 18px; color: #0f172a; margin: 0;">Employee Directory</h2>
    <nav>
      <a href="https://example.com/portal" target="_blank" style="color: #2563eb; text-decoration: none; font-size: 13px; font-weight: bold;">Company Portal &rarr;</a>
    </nav>
  </header>

  <!-- Table with thead, tbody, and Column Span -->
  <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
    <thead>
      <tr style="background: #f8fafc; text-align: left; border-bottom: 2px solid #cbd5e1;">
        <th style="padding: 8px; border: 1px solid #e2e8f0;">ID</th>
        <th style="padding: 8px; border: 1px solid #e2e8f0;">Full Name</th>
        <th style="padding: 8px; border: 1px solid #e2e8f0;">Department</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="padding: 8px; border: 1px solid #e2e8f0;">#101</td>
        <td style="padding: 8px; border: 1px solid #e2e8f0;">Sarah Jenkins</td>
        <td style="padding: 8px; border: 1px solid #e2e8f0;">Core Infrastructure</td>
      </tr>
      <tr>
        <td colspan="3" style="padding: 8px; background: #f1f5f9; text-align: center; font-style: italic; color: #64748b; border: 1px solid #e2e8f0;">Total Employees Active: 1</td>
      </tr>
    </tbody>
  </table>

  <!-- Embedded Resource IFrame -->
  <iframe src="https://example.com/embed/status" title="Server Status" style="width: 100%; height: 120px; border: 1px solid #cbd5e1; border-radius: 8px;"></iframe>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
  <!-- Semantic Header & Navigation -->
  <header style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 16px;">
    <h2 style="font-size: 18px; color: #0f172a; margin: 0;">Employee Directory</h2>
    <nav>
      <a href="https://example.com/portal" target="blank" style="color: #2563eb; text-decoration: none; font-size: 13px; font-weight: bold;">Company Portal &rarr;</a>
    </nav>
  </header>

  <!-- Table with thead, tbody, and Column Span -->
  <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
    <thead>
      <tr style="background: #f8fafc; text-align: left; border-bottom: 2px solid #cbd5e1;">
        <th style="padding: 8px; border: 1px solid #e2e8f0;">ID</th>
        <th style="padding: 8px; border: 1px solid #e2e8f0;">Full Name</th>
        <th style="padding: 8px; border: 1px solid #e2e8f0;">Department</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="padding: 8px; border: 1px solid #e2e8f0;">#101</td>
        <td style="padding: 8px; border: 1px solid #e2e8f0;">Sarah Jenkins</td>
        <td style="padding: 8px; border: 1px solid #e2e8f0;">Core Infrastructure</td>
      </tr>
      <tr>
        <td rowspan="3" style="padding: 8px; background: #f1f5f9; text-align: center; font-style: italic; color: #64748b; border: 1px solid #e2e8f0;">Total Employees Active: 1</td>
      </tr>
    </tbody>
  </table>

  <!-- Embedded Resource IFrame -->
  <iframe href="https://example.com/embed/status" title="Server Status" style="width: 100%; height: 120px; border: 1px solid #cbd5e1; border-radius: 8px;"></iframe>
</div>`,
    errors: [
      {
        id: "err-t3-m-1",
        line: 6,
        type: "attribute",
        title: "Invalid Anchor Target Syntax `target=\"blank\"`",
        description: "Hyperlink target for opening in a new tab requires an underscore `target=\"_blank\"`.",
        hint: "Change 'target=\"blank\"' to 'target=\"_blank\"'.",
        faultyPattern: 'target="blank"',
        fixedReplacement: 'target="_blank"'
      },
      {
        id: "err-t3-m-2",
        line: 25,
        type: "table",
        title: "Confused `rowspan` with `colspan` for Table Summary Row",
        description: "The summary row needs to stretch across all 3 columns horizontally, requiring `colspan=\"3\"` instead of `rowspan=\"3\"`.",
        hint: "Change 'rowspan=\"3\"' to 'colspan=\"3\"'.",
        faultyPattern: 'rowspan="3"',
        fixedReplacement: 'colspan="3"'
      },
      {
        id: "err-t3-m-3",
        line: 30,
        type: "attribute",
        title: "Wrong Attribute `href` on `<iframe>` Element",
        description: "HTML `<iframe>` specifies the embedded webpage URL via the `src` attribute, not `href`.",
        hint: "Change '<iframe href=' to '<iframe src='.",
        faultyPattern: '<iframe href="https://example.com/embed/status"',
        fixedReplacement: '<iframe src="https://example.com/embed/status"'
      }
    ]
  };
}

function makeT3Hard() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 32px; max-width: 700px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Semantic Header with Navigation -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
    <div>
      <span style="font-size: 11px; font-weight: bold; color: #0284c7; text-transform: uppercase;">Cloud Infrastructure</span>
      <h1 style="font-size: 22px; color: #0f172a; margin: 4px 0 0 0;">Datacenter Cluster Metrics</h1>
    </div>
    <nav>
      <a href="https://metrics.internal" target="_blank" rel="noopener noreferrer" style="background: #0284c7; color: #ffffff; text-decoration: none; padding: 8px 14px; font-size: 12px; font-weight: bold; border-radius: 6px;">Live Telemetry</a>
    </nav>
  </header>

  <!-- Comprehensive Financial & Node Metrics Table -->
  <main>
    <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 24px;">
      <thead>
        <tr style="background: #0f172a; color: #ffffff; text-align: left;">
          <th style="padding: 10px; border: 1px solid #334155;">Zone</th>
          <th style="padding: 10px; border: 1px solid #334155;">Node ID</th>
          <th style="padding: 10px; border: 1px solid #334155;">CPU Load</th>
          <th style="padding: 10px; border: 1px solid #334155;">Memory</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="2" style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background: #f8fafc;">US-East-1</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">node-alpha</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">28%</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">16 GB</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">node-beta</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">45%</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">32 GB</td>
        </tr>
        <tr>
          <td colspan="4" style="padding: 10px; background: #f1f5f9; text-align: center; font-weight: bold; color: #475569; border: 1px solid #e2e8f0;">All 2 Clusters Operational</td>
        </tr>
      </tbody>
    </table>

    <!-- Semantic Aside & Embedded Status Monitor -->
    <aside style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px;">
      <h3 style="font-size: 15px; margin: 0 0 8px 0; color: #0f172a;">Live Health Feed</h3>
      <iframe src="https://example.com/embed/heartbeat" title="Heartbeat Telemetry" style="width: 100%; height: 110px; border: none; border-radius: 6px; background: #ffffff;"></iframe>
    </aside>
  </main>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 32px; max-width: 700px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Semantic Header with Navigation -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
    <div>
      <span style="font-size: 11px; font-weight: bold; color: #0284c7; text-transform: uppercase;">Cloud Infrastructure</span>
      <h1 style="font-size: 22px; color: #0f172a; margin: 4px 0 0 0;">Datacenter Cluster Metrics</h1>
    </div>
    <nav>
      <a href="https://metrics.internal" target="blank" rel="noopener noreferrer" style="background: #0284c7; color: #ffffff; text-decoration: none; padding: 8px 14px; font-size: 12px; font-weight: bold; border-radius: 6px;">Live Telemetry</a>
    </nav>
  </header>

  <!-- Comprehensive Financial & Node Metrics Table -->
  <main>
    <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 24px;">
      <thead>
        <tr style="background: #0f172a; color: #ffffff; text-align: left;">
          <th style="padding: 10px; border: 1px solid #334155;">Zone</th>
          <th style="padding: 10px; border: 1px solid #334155;">Node ID</th>
          <th style="padding: 10px; border: 1px solid #334155;">CPU Load</th>
          <th style="padding: 10px; border: 1px solid #334155;">Memory</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td colspan="2" style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background: #f8fafc;">US-East-1</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">node-alpha</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">28%</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">16 GB</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">node-beta</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">45%</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">32 GB</td>
        </tr>
        <tr>
          <td rowspan="4" style="padding: 10px; background: #f1f5f9; text-align: center; font-weight: bold; color: #475569; border: 1px solid #e2e8f0;">All 2 Clusters Operational</td>
        </tr>
      </tbody>
    </table>

    <!-- Semantic Aside & Embedded Status Monitor -->
    <aside style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px;">
      <h3 style="font-size: 15px; margin: 0 0 8px 0; color: #0f172a;">Live Health Feed</h3>
      <iframe href="https://example.com/embed/heartbeat" title="Heartbeat Telemetry" style="width: 100%; height: 110px; border: none; border-radius: 6px; background: #ffffff;"></iframe>
    </aside>
  </main>
</div>`,
    errors: [
      {
        id: "err-t3-h-1",
        line: 9,
        type: "attribute",
        title: "Invalid Anchor Target `target=\"blank\"`",
        description: "Anchor tag missing leading underscore for `target=\"_blank\"`.",
        hint: "Change 'target=\"blank\"' to 'target=\"_blank\"'.",
        faultyPattern: 'target="blank"',
        fixedReplacement: 'target="_blank"'
      },
      {
        id: "err-t3-h-2",
        line: 25,
        type: "table",
        title: "Confused `colspan` with `rowspan` in US-East-1 Cell",
        description: "The zone cell needs to span vertically across 2 rows, requiring `rowspan=\"2\"`.",
        hint: "Change 'colspan=\"2\"' to 'rowspan=\"2\"'.",
        faultyPattern: '<td colspan="2" style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background: #f8fafc;">US-East-1</td>\n          <td style="padding: 10px; border: 1px solid #e2e8f0;">node-alpha</td>',
        fixedReplacement: '<td rowspan="2" style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold; background: #f8fafc;">US-East-1</td>\n          <td style="padding: 10px; border: 1px solid #e2e8f0;">node-alpha</td>'
      },
      {
        id: "err-t3-h-3",
        line: 35,
        type: "table",
        title: "Confused `rowspan` with `colspan` in Table Summary",
        description: "Summary banner must span all 4 columns horizontally using `colspan=\"4\"`.",
        hint: "Replace 'rowspan=\"4\"' with 'colspan=\"4\"'.",
        faultyPattern: 'rowspan="4"',
        fixedReplacement: 'colspan="4"'
      },
      {
        id: "err-t3-h-4",
        line: 42,
        type: "attribute",
        title: "Wrong Attribute `href` on `<iframe>` Element",
        description: "Embedded iframe uses `src`, not `href`.",
        hint: "Change '<iframe href=' to '<iframe src='.",
        faultyPattern: '<iframe href="https://example.com/embed/heartbeat"',
        fixedReplacement: '<iframe src="https://example.com/embed/heartbeat"'
      }
    ]
  };
}

// ============================================================================
// TOPIC 4 TEMPLATE GENERATORS: Forms & Validation
// ============================================================================
function makeT4Simple() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
  <h3 style="margin-bottom: 12px; color: #0f172a;">Developer Account Login</h3>
  <!-- Authentication Form -->
  <form action="/login" method="POST">
    <div style="margin-bottom: 12px;">
      <label for="user-email" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Work Email</label>
      <input type="email" id="user-email" name="email" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>
    <div style="margin-bottom: 16px;">
      <label for="user-password" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Secret Password</label>
      <input type="password" id="user-password" name="password" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>
    <button type="submit" style="width: 100%; background: #2563eb; color: #ffffff; padding: 10px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">Sign In</button>
  </form>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
  <h3 style="margin-bottom: 12px; color: #0f172a;">Developer Account Login</h3>
  <!-- Authentication Form -->
  <form action="/login" method="POST">
    <div style="margin-bottom: 12px;">
      <label for="work-email" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Work Email</label>
      <input type="email" id="user-email" name="email" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>
    <div style="margin-bottom: 16px;">
      <label for="user-password" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Secret Password</label>
      <input type="text" id="user-password" name="password" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>
    <button type="submit" style="width: 100%; background: #2563eb; color: #ffffff; padding: 10px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">Sign In</button>
  </form>
</div>`,
    errors: [
      {
        id: "err-t4-s-1",
        line: 6,
        type: "accessibility",
        title: "Mismatched Label `for` Attribute and Input `id`",
        description: "The `<label for=\"work-email\">` does not match `<input id=\"user-email\">`. Screen readers and click-to-focus accessibility depend on `for` matching the target `id` exactly.",
        hint: "Change 'for=\"work-email\"' to 'for=\"user-email\"'.",
        faultyPattern: 'for="work-email"',
        fixedReplacement: 'for="user-email"'
      },
      {
        id: "err-t4-s-2",
        line: 11,
        type: "security",
        title: "Insecure Input Type `text` for Password Field",
        description: "Password inputs must use `type=\"password\"` to mask characters. `type=\"text\"` exposes confidential credentials in plain text.",
        hint: "Change 'type=\"text\"' to 'type=\"password\"' on the password input.",
        faultyPattern: '<input type="text" id="user-password"',
        fixedReplacement: '<input type="password" id="user-password"'
      }
    ]
  };
}

function makeT4Medium() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <h2 style="font-size: 20px; margin-bottom: 16px; color: #0f172a;">Account Registration</h2>
  <!-- Form with Radio Group and Select Options -->
  <form action="/register" method="POST">
    <div style="margin-bottom: 14px;">
      <label for="applicant-name" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Full Name</label>
      <input type="text" id="applicant-name" name="fullname" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <!-- Radio Button Group for Subscription Tier -->
    <div style="margin-bottom: 14px;">
      <span style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 6px; color: #334155;">Account Tier</span>
      <label style="margin-right: 16px; font-size: 13px; color: #475569;">
        <input type="radio" name="plan" value="developer" checked /> Developer (Free)
      </label>
      <label style="font-size: 13px; color: #475569;">
        <input type="radio" name="plan" value="enterprise" /> Enterprise ($99)
      </label>
    </div>

    <div style="margin-bottom: 20px;">
      <label for="team-role" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Primary Role</label>
      <select id="team-role" name="role" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;">
        <option value="frontend">Frontend Specialist</option>
        <option value="fullstack">Fullstack Engineer</option>
      </select>
    </div>

    <button type="submit" style="width: 100%; background: #059669; color: #ffffff; padding: 10px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">Complete Registration</button>
  </form>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <h2 style="font-size: 20px; margin-bottom: 16px; color: #0f172a;">Account Registration</h2>
  <!-- Form with Radio Group and Select Options -->
  <form action="/register" method="POST">
    <div style="margin-bottom: 14px;">
      <label for="applicant-fullname" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Full Name</label>
      <input type="text" id="applicant-name" name="fullname" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <!-- Radio Button Group for Subscription Tier -->
    <div style="margin-bottom: 14px;">
      <span style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 6px; color: #334155;">Account Tier</span>
      <label style="margin-right: 16px; font-size: 13px; color: #475569;">
        <input type="radio" name="plan_dev" value="developer" checked /> Developer (Free)
      </label>
      <label style="font-size: 13px; color: #475569;">
        <input type="radio" name="plan_ent" value="enterprise" /> Enterprise ($99)
      </label>
    </div>

    <div style="margin-bottom: 20px;">
      <label for="team-role" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Primary Role</label>
      <select id="team-role" name="role" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;">
        <option value="frontend">Frontend Specialist</option>
        <option value="fullstack">Fullstack Engineer</option>
      </select>
    </div>

    <button type="reset" style="width: 100%; background: #059669; color: #ffffff; padding: 10px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">Complete Registration</button>
  </form>
</div>`,
    errors: [
      {
        id: "err-t4-m-1",
        line: 6,
        type: "accessibility",
        title: "Mismatched Label `for` Attribute",
        description: "The `<label for=\"applicant-fullname\">` does not match `<input id=\"applicant-name\">`.",
        hint: "Change 'for=\"applicant-fullname\"' to 'for=\"applicant-name\"'.",
        faultyPattern: 'for="applicant-fullname"',
        fixedReplacement: 'for="applicant-name"'
      },
      {
        id: "err-t4-m-2",
        line: 14,
        type: "form",
        title: "Unshared Radio Button `name` Attribute",
        description: "Radio buttons in the same question must share the exact same `name=\"plan\"` attribute. Different names (`plan_dev` and `plan_ent`) allow both radios to be checked simultaneously.",
        hint: "Give both radio inputs `name=\"plan\"`.",
        faultyPattern: '<input type="radio" name="plan_dev" value="developer" checked /> Developer (Free)\n      </label>\n      <label style="font-size: 13px; color: #475569;">\n        <input type="radio" name="plan_ent"',
        fixedReplacement: '<input type="radio" name="plan" value="developer" checked /> Developer (Free)\n      </label>\n      <label style="font-size: 13px; color: #475569;">\n        <input type="radio" name="plan"'
      },
      {
        id: "err-t4-m-3",
        line: 29,
        type: "form",
        title: "Wrong Button Type `reset` Instead of `submit`",
        description: "The submit button has `type=\"reset\"`, which clears the entire form rather than submitting it to `/register`.",
        hint: "Change 'type=\"reset\"' to 'type=\"submit\"'.",
        faultyPattern: 'type="reset"',
        fixedReplacement: 'type="submit"'
      }
    ]
  };
}

function makeT4Hard() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 32px; max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Form Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #0284c7; text-transform: uppercase;">Candidate Portal</span>
    <h1 style="font-size: 22px; color: #0f172a; margin: 4px 0 6px 0;">Technical Staff Onboarding</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Complete all validated credentials before initiating review.</p>
  </header>

  <!-- Multi-Field Validated Form -->
  <form action="/api/v1/onboarding" method="POST">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
      <div>
        <label for="cand-email" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Corporate Email</label>
        <input type="email" id="cand-email" name="email" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
      </div>
      <div>
        <label for="cand-password" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Vault Password</label>
        <input type="password" id="cand-password" name="password" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
      </div>
    </div>

    <!-- Radio Clearance Selector -->
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 16px;">
      <span style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 6px; color: #334155;">Security Clearance Level</span>
      <label style="margin-right: 20px; font-size: 13px; color: #475569;">
        <input type="radio" name="clearance" value="level1" checked /> Level 1 (Read Only)
      </label>
      <label style="font-size: 13px; color: #475569;">
        <input type="radio" name="clearance" value="level2" /> Level 2 (Full Admin)
      </label>
    </div>

    <!-- Agreement Checkbox -->
    <div style="margin-bottom: 24px;">
      <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #475569;">
        <input type="checkbox" name="agreed" required /> I verify all submitted information complies with security standards.
      </label>
    </div>

    <!-- Action Buttons -->
    <div style="display: flex; justify-content: flex-end; gap: 12px;">
      <button type="submit" style="background: #2563eb; color: #ffffff; padding: 10px 20px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">Submit Application</button>
    </div>
  </form>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 32px; max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Form Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #0284c7; text-transform: uppercase;">Candidate Portal</span>
    <h1 style="font-size: 22px; color: #0f172a; margin: 4px 0 6px 0;">Technical Staff Onboarding</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Complete all validated credentials before initiating review.</p>
  </header>

  <!-- Multi-Field Validated Form -->
  <form action="/api/v1/onboarding" method="POST">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
      <div>
        <label for="corporate-email" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Corporate Email</label>
        <input type="email" id="cand-email" name="email" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
      </div>
      <div>
        <label for="cand-password" style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px; color: #334155;">Vault Password</label>
        <input type="text" id="cand-password" name="password" required style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
      </div>
    </div>

    <!-- Radio Clearance Selector -->
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 16px;">
      <span style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 6px; color: #334155;">Security Clearance Level</span>
      <label style="margin-right: 20px; font-size: 13px; color: #475569;">
        <input type="radio" name="clearance_lvl1" value="level1" checked /> Level 1 (Read Only)
      </label>
      <label style="font-size: 13px; color: #475569;">
        <input type="radio" name="clearance_lvl2" value="level2" /> Level 2 (Full Admin)
      </label>
    </div>

    <!-- Agreement Checkbox -->
    <div style="margin-bottom: 24px;">
      <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #475569;">
        <input type="checkbox" name="agreed" required /> I verify all submitted information complies with security standards.
      </label>
    </div>

    <!-- Action Buttons -->
    <div style="display: flex; justify-content: flex-end; gap: 12px;">
      <button type="reset" style="background: #2563eb; color: #ffffff; padding: 10px 20px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">Submit Application</button>
    </div>
  </form>
</div>`,
    errors: [
      {
        id: "err-t4-h-1",
        line: 13,
        type: "accessibility",
        title: "Mismatched Label `for` Attribute",
        description: "Label `for=\"corporate-email\"` does not match `<input id=\"cand-email\">`.",
        hint: "Change 'for=\"corporate-email\"' to 'for=\"cand-email\"'.",
        faultyPattern: 'for="corporate-email"',
        fixedReplacement: 'for="cand-email"'
      },
      {
        id: "err-t4-h-2",
        line: 18,
        type: "security",
        title: "Insecure Password Input Type",
        description: "Password input exposed as `type=\"text\"` instead of `type=\"password\"`.",
        hint: "Change '<input type=\"text\" id=\"cand-password\"' to '<input type=\"password\" id=\"cand-password\"'.",
        faultyPattern: '<input type="text" id="cand-password"',
        fixedReplacement: '<input type="password" id="cand-password"'
      },
      {
        id: "err-t4-h-3",
        line: 26,
        type: "form",
        title: "Unshared Radio `name` Attributes",
        description: "Radio buttons for clearance level have different names `clearance_lvl1` and `clearance_lvl2`.",
        hint: "Set both radio inputs to share `name=\"clearance\"`.",
        faultyPattern: '<input type="radio" name="clearance_lvl1" value="level1" checked /> Level 1 (Read Only)\n      </label>\n      <label style="font-size: 13px; color: #475569;">\n        <input type="radio" name="clearance_lvl2"',
        fixedReplacement: '<input type="radio" name="clearance" value="level1" checked /> Level 1 (Read Only)\n      </label>\n      <label style="font-size: 13px; color: #475569;">\n        <input type="radio" name="clearance"'
      },
      {
        id: "err-t4-h-4",
        line: 41,
        type: "form",
        title: "Wrong Button Type `reset`",
        description: "Primary submit button has `type=\"reset\"` which cancels form submission.",
        hint: "Change 'type=\"reset\"' to 'type=\"submit\"'.",
        faultyPattern: 'type="reset"',
        fixedReplacement: 'type="submit"'
      }
    ]
  };
}
