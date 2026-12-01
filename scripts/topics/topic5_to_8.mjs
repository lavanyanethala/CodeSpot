// ============================================================================
// MODULE 2: CSS & RESPONSIVE STYLING (TOPICS 5 - 8)
// Strictly CSS-focused interview templates:
// - Simple: 2-minute solve (~16 lines), 2 syntax/layout errors
// - Medium: 3-minute solve (~32 lines), 3 syntax/layout errors
// - Hard: 5-minute solve (~60 lines), 4 syntax/layout errors
// - Includes user's specific interview requirement:
//   Topic 8: Target has `flex-direction: column`, faulty code has `flex-direction: row`!
// - ZERO SPELLING TYPOS: All bugs are real interview syntax/logical mistakes.
// ============================================================================

export const topics5to8 = [
  // ==========================================================================
  // TOPIC 5: CSS Typography, Font Styling & Selectors
  // ==========================================================================
  {
    id: 5,
    title: "CSS Typography, Font Styling & Selectors",
    category: "CSS",
    description: "Inline, Internal & External CSS, Basic Selectors (Tag, ID, Class), Text Properties, and Font Properties.",
    difficulties: {
      simple: {
        tailwind: makeT5SimpleTW(),
        bootstrap: makeT5SimpleInline(),
        inline: makeT5SimpleInline()
      },
      medium: {
        tailwind: makeT5MediumTW(),
        bootstrap: makeT5MediumInline(),
        inline: makeT5MediumInline()
      },
      hard: {
        tailwind: makeT5HardTW(),
        bootstrap: makeT5HardInline(),
        inline: makeT5HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 6: CSS Box Model, Display & Sizing Units
  // ==========================================================================
  {
    id: 6,
    title: "CSS Box Model, Display & Sizing Units",
    category: "CSS",
    description: "Box Model (Content, Padding, Border, Margin, box-sizing), Display Properties (block, inline, inline-block), and CSS Units (px, %, rem, em, vh, vw).",
    difficulties: {
      simple: {
        tailwind: makeT6SimpleTW(),
        bootstrap: makeT6SimpleInline(),
        inline: makeT6SimpleInline()
      },
      medium: {
        tailwind: makeT6MediumTW(),
        bootstrap: makeT6MediumInline(),
        inline: makeT6MediumInline()
      },
      hard: {
        tailwind: makeT6HardTW(),
        bootstrap: makeT6HardInline(),
        inline: makeT6HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 7: CSS Advanced Selectors, Transforms & States
  // ==========================================================================
  {
    id: 7,
    title: "CSS Advanced Selectors, Transforms & States",
    category: "CSS",
    description: "Pseudo-classes (:hover, :focus), Pseudo-elements (::before, ::after), Combinators, Overflow, CSS Transforms (translate, rotate, scale), and Transitions.",
    difficulties: {
      simple: {
        tailwind: makeT7SimpleTW(),
        bootstrap: makeT7SimpleInline(),
        inline: makeT7SimpleInline()
      },
      medium: {
        tailwind: makeT7MediumTW(),
        bootstrap: makeT7MediumInline(),
        inline: makeT7MediumInline()
      },
      hard: {
        tailwind: makeT7HardTW(),
        bootstrap: makeT7HardInline(),
        inline: makeT7HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 8: CSS Flexbox Responsive Layout (flex-direction: column vs row)
  // ==========================================================================
  {
    id: 8,
    title: "CSS Flexbox Responsive Layout",
    category: "CSS",
    description: "Flex Container, Flex Items, flex-direction (column vs row), justify-content, align-items, flex-wrap, and gap.",
    difficulties: {
      simple: {
        tailwind: makeT8SimpleTW(),
        bootstrap: makeT8SimpleInline(),
        inline: makeT8SimpleInline()
      },
      medium: {
        tailwind: makeT8MediumTW(),
        bootstrap: makeT8MediumInline(),
        inline: makeT8MediumInline()
      },
      hard: {
        tailwind: makeT8HardTW(),
        bootstrap: makeT8HardInline(),
        inline: makeT8HardInline()
      }
    }
  }
];

// ============================================================================
// TOPIC 5 GENERATORS: Typography, Font Styling & Selectors
// ============================================================================
function makeT5SimpleInline() {
  return {
    targetHtml: `<div style="font-family: 'Segoe UI', sans-serif; padding: 24px; max-width: 420px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; text-align: center;">
  <!-- Typographic Hero Card -->
  <span style="font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #6366f1;">DESIGN SYSTEM</span>
  <h2 style="font-size: 22px; font-weight: 800; color: #0f172a; margin: 8px 0; line-height: 1.3;">Typography Hierarchy</h2>
  <p style="font-size: 14px; line-height: 1.6; color: #475569; margin-bottom: 16px;">
    Proper typographic contrast establishes clear visual reading order for users.
  </p>
  <a href="#explore" style="display: inline-block; background: #6366f1; color: #ffffff; text-decoration: none; font-weight: 600; font-size: 13px; padding: 10px 20px; border-radius: 8px;">Explore Font Scale</a>
</div>`,
    faultyCode: `<div style="font-family: 'Segoe UI', sans-serif; padding: 24px; max-width: 420px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; text-align: left;">
  <!-- Typographic Hero Card -->
  <span style="font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #6366f1;">DESIGN SYSTEM</span>
  <h2 style="font-size: 22px; font-weight: 300; color: #0f172a; margin: 8px 0; line-height: 1.3;">Typography Hierarchy</h2>
  <p style="font-size: 14px; line-height: 1.6; color: #475569; margin-bottom: 16px;">
    Proper typographic contrast establishes clear visual reading order for users.
  </p>
  <a href="#explore" style="display: inline-block; background: #6366f1; color: #ffffff; text-decoration: underline; font-weight: 600; font-size: 13px; padding: 10px 20px; border-radius: 8px;">Explore Font Scale</a>
</div>`,
    errors: [
      {
        id: "err-t5-s-in-1",
        line: 1,
        type: "style",
        title: "Misaligned `text-align: left` in Centered Hero Card",
        description: "The card content was styled with `text-align: left` instead of `text-align: center`, breaking the centered hero balance.",
        hint: "Change 'text-align: left;' to 'text-align: center;'.",
        faultyPattern: 'text-align: left;',
        fixedReplacement: 'text-align: center;'
      },
      {
        id: "err-t5-s-in-2",
        line: 4,
        type: "style",
        title: "Insufficient Heading `font-weight: 300`",
        description: "Heading text uses light `font-weight: 300` instead of bold `font-weight: 800`, eliminating necessary hierarchy.",
        hint: "Change 'font-weight: 300;' to 'font-weight: 800;'.",
        faultyPattern: 'font-weight: 300;',
        fixedReplacement: 'font-weight: 800;'
      }
    ]
  };
}

function makeT5SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans flex justify-center">
  <div class="bg-white border border-slate-200 text-slate-900 p-6 rounded-xl shadow-lg max-w-sm w-full text-center">
    <span class="text-xs uppercase tracking-widest font-bold text-indigo-600">DESIGN SYSTEM</span>
    <h3 class="text-2xl font-black tracking-tight my-2">Typography Hierarchy</h3>
    <p class="text-slate-600 text-xs leading-relaxed mb-4">
      Font weight 800 with proportional letter tracking establishes clear visual hierarchy.
    </p>
    <a href="#explore" class="inline-block bg-indigo-600 text-white font-bold no-underline px-4 py-2 rounded-lg text-xs shadow hover:bg-indigo-700 transition-all">
      Explore Font Scale
    </a>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans flex justify-center">
  <div class="bg-white border border-slate-200 text-slate-900 p-6 rounded-xl shadow-lg max-w-sm w-full text-left">
    <span class="text-xs uppercase tracking-widest font-bold text-indigo-600">DESIGN SYSTEM</span>
    <h3 class="text-2xl font-light tracking-tight my-2">Typography Hierarchy</h3>
    <p class="text-slate-600 text-xs leading-relaxed mb-4">
      Font weight 800 with proportional letter tracking establishes clear visual hierarchy.
    </p>
    <a href="#explore" class="inline-block bg-indigo-600 text-white font-bold underline px-4 py-2 rounded-lg text-xs shadow hover:bg-indigo-700 transition-all">
      Explore Font Scale
    </a>
  </div>
</div>`,
    errors: [
      {
        id: "err-t5-s-tw-1",
        line: 2,
        type: "style",
        title: "Misaligned `text-left` Instead of `text-center`",
        description: "The container specifies `text-left` where `text-center` is required for the card.",
        hint: "Change 'text-left' to 'text-center'.",
        faultyPattern: 'text-left',
        fixedReplacement: 'text-center'
      },
      {
        id: "err-t5-s-tw-2",
        line: 4,
        type: "style",
        title: "Wrong Font Weight `font-light` on Heading",
        description: "Heading has class `font-light` (weight 300) instead of `font-black` (weight 900).",
        hint: "Replace 'font-light' with 'font-black'.",
        faultyPattern: 'font-light',
        fixedReplacement: 'font-black'
      }
    ]
  };
}

function makeT5MediumInline() {
  return {
    targetHtml: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Editorial Article Header -->
  <header style="border-bottom: 2px solid #f1f5f9; padding-bottom: 16px; margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: 700; color: #4338ca; letter-spacing: 2px; text-transform: uppercase;">EDITORIAL ARTICLE</span>
    <h1 style="font-size: 24px; font-weight: 800; color: #0f172a; margin: 6px 0 8px 0; line-height: 1.25;">The Future of Digital Typefaces</h1>
    <div style="font-size: 12px; color: #64748b;">By Elena Rostova • Published on <span style="font-weight: 600; color: #334155;">Nov 12, 2026</span></div>
  </header>

  <article>
    <p style="font-size: 15px; line-height: 1.7; color: #334155; margin-bottom: 16px;">
      Legibility in responsive web interfaces depends critically on <strong style="color: #0f172a;">line-height</strong> and proportional tracking. When line-height is too compressed, text lines overlap and fatigue the reader's eye.
    </p>
    <div style="background: #f8fafc; border-left: 4px solid #6366f1; padding: 14px; border-radius: 0 8px 8px 0; margin-bottom: 20px;">
      <p style="font-style: italic; font-size: 14px; color: #475569; margin: 0;">
        "Great typography is invisible when working well, but unforgettable in user experience."
      </p>
    </div>
    <div style="text-align: right;">
      <a href="#subscribe" style="background: #0f172a; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 600; padding: 10px 18px; border-radius: 8px;">Read Full Essay &rarr;</a>
    </div>
  </article>
</div>`,
    faultyCode: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Editorial Article Header -->
  <header style="border-bottom: 2px solid #f1f5f9; padding-bottom: 16px; margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: 700; color: #4338ca; letter-spacing: 2px; text-transform: lowercase;">EDITORIAL ARTICLE</span>
    <h1 style="font-size: 24px; font-weight: 300; color: #0f172a; margin: 6px 0 8px 0; line-height: 1.25;">The Future of Digital Typefaces</h1>
    <div style="font-size: 12px; color: #64748b;">By Elena Rostova • Published on <span style="font-weight: 600; color: #334155;">Nov 12, 2026</span></div>
  </header>

  <article>
    <p style="font-size: 15px; line-height: 0.8; color: #334155; margin-bottom: 16px;">
      Legibility in responsive web interfaces depends critically on <strong style="color: #0f172a;">line-height</strong> and proportional tracking. When line-height is too compressed, text lines overlap and fatigue the reader's eye.
    </p>
    <div style="background: #f8fafc; border-left: 4px solid #6366f1; padding: 14px; border-radius: 0 8px 8px 0; margin-bottom: 20px;">
      <p style="font-style: italic; font-size: 14px; color: #475569; margin: 0;">
        "Great typography is invisible when working well, but unforgettable in user experience."
      </p>
    </div>
    <div style="text-align: right;">
      <a href="#subscribe" style="background: #0f172a; color: #ffffff; text-decoration: underline; font-size: 13px; font-weight: 600; padding: 10px 18px; border-radius: 8px;">Read Full Essay &rarr;</a>
    </div>
  </article>
</div>`,
    errors: [
      {
        id: "err-t5-m-in-1",
        line: 4,
        type: "style",
        title: "Wrong `text-transform: lowercase` on Category Tag",
        description: "The category banner requires `text-transform: uppercase` for small uppercase tracking, but was given `lowercase`.",
        hint: "Change 'text-transform: lowercase;' to 'text-transform: uppercase;'.",
        faultyPattern: 'text-transform: lowercase;',
        fixedReplacement: 'text-transform: uppercase;'
      },
      {
        id: "err-t5-m-in-2",
        line: 5,
        type: "style",
        title: "Insufficient Font Weight `font-weight: 300` on H1",
        description: "Article headline has light font weight 300 instead of bold 800.",
        hint: "Change 'font-weight: 300;' to 'font-weight: 800;'.",
        faultyPattern: 'font-weight: 300;',
        fixedReplacement: 'font-weight: 800;'
      },
      {
        id: "err-t5-m-in-3",
        line: 10,
        type: "style",
        title: "Collapsed Line Height `line-height: 0.8`",
        description: "A line-height of 0.8 collapses the paragraph lines directly into each other. Standard paragraph readability requires `line-height: 1.7`.",
        hint: "Change 'line-height: 0.8;' to 'line-height: 1.7;'.",
        faultyPattern: 'line-height: 0.8;',
        fixedReplacement: 'line-height: 1.7;'
      }
    ]
  };
}

function makeT5MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-4">
    <span class="text-xs uppercase tracking-widest font-bold text-indigo-600">EDITORIAL ARTICLE</span>
    <h2 class="text-2xl font-black text-slate-900 mt-1 mb-2">The Future of Digital Typefaces</h2>
    <div class="text-xs text-slate-500">By Elena Rostova • Published 2026</div>
  </div>
  <p class="text-slate-700 text-sm leading-relaxed mb-4">
    Legibility in responsive web interfaces depends critically on line-height and proportional tracking.
  </p>
  <div class="text-right">
    <a href="#subscribe" class="inline-block bg-slate-900 text-white font-bold no-underline text-xs px-4 py-2 rounded-lg hover:bg-slate-800 transition">
      Read Full Essay &rarr;
    </a>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-4">
    <span class="text-xs lowercase tracking-widest font-bold text-indigo-600">EDITORIAL ARTICLE</span>
    <h2 class="text-2xl font-light text-slate-900 mt-1 mb-2">The Future of Digital Typefaces</h2>
    <div class="text-xs text-slate-500">By Elena Rostova • Published 2026</div>
  </div>
  <p class="text-slate-700 text-sm leading-none mb-4">
    Legibility in responsive web interfaces depends critically on line-height and proportional tracking.
  </p>
  <div class="text-right">
    <a href="#subscribe" class="inline-block bg-slate-900 text-white font-bold underline text-xs px-4 py-2 rounded-lg hover:bg-slate-800 transition">
      Read Full Essay &rarr;
    </a>
  </div>
</div>`,
    errors: [
      {
        id: "err-t5-m-tw-1",
        line: 3,
        type: "style",
        title: "Wrong Text Transform `lowercase`",
        description: "Category label uses `lowercase` instead of `uppercase`.",
        hint: "Change 'lowercase' to 'uppercase'.",
        faultyPattern: 'lowercase',
        fixedReplacement: 'uppercase'
      },
      {
        id: "err-t5-m-tw-2",
        line: 4,
        type: "style",
        title: "Light Font Weight `font-light` on Heading",
        description: "Heading has `font-light` instead of `font-black`.",
        hint: "Change 'font-light' to 'font-black'.",
        faultyPattern: 'font-light',
        fixedReplacement: 'font-black'
      },
      {
        id: "err-t5-m-tw-3",
        line: 7,
        type: "style",
        title: "Collapsed Line Height `leading-none`",
        description: "Paragraph uses `leading-none` causing compressed line overlap.",
        hint: "Change 'leading-none' to 'leading-relaxed'.",
        faultyPattern: 'leading-none',
        fixedReplacement: 'leading-relaxed'
      }
    ]
  };
}

function makeT5HardInline() {
  return {
    targetHtml: `<div style="font-family: 'Inter', system-ui, sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Typography System Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
      <span style="font-size: 11px; font-weight: 700; color: #4f46e5; letter-spacing: 2px; text-transform: uppercase;">DESIGN TOKENS</span>
      <span style="font-size: 12px; color: #64748b; font-family: monospace;">scale: 1.250 (Major Third)</span>
    </div>
    <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 0 0 10px 0; line-height: 1.2;">Design System Typography Guidelines</h1>
    <p style="font-size: 15px; color: #64748b; margin: 0; line-height: 1.5;">Foundational rules for font pairing, contrast ratios, and responsive text scaling.</p>
  </header>

  <!-- Section 2: Type Hierarchy Showcase -->
  <main>
    <section style="margin-bottom: 24px;">
      <h2 style="font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 12px; border-left: 4px solid #4f46e5; padding-left: 12px;">Typeface Rules</h2>
      <p style="font-size: 14px; line-height: 1.7; color: #334155; margin-bottom: 12px;">
        All body text must maintain a minimum contrast ratio of 4.5:1 against the background surface. Headings must use bold weights (700-800) to distinguish content hierarchy.
      </p>
    </section>

    <!-- Section 3: Callout Banner with Centered Text -->
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 700; color: #0f172a; margin: 0 0 6px 0;">Interactive Accessibility Standard</h3>
      <p style="font-size: 13px; color: #64748b; margin: 0 0 14px 0;">Avoid underlining text unless it functions as an interactive hyperlink.</p>
      <a href="#docs" style="display: inline-block; background: #4f46e5; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 600; padding: 10px 22px; border-radius: 8px;">View Specification Docs</a>
    </div>
  </main>

  <footer style="border-top: 1px solid #e2e8f0; padding-top: 16px; text-align: center;">
    <small style="color: #94a3b8; font-size: 12px;">Design System Specification • Version 4.0</small>
  </footer>
</div>`,
    faultyCode: `<div style="font-family: 'Inter', system-ui, sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Typography System Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
      <span style="font-size: 11px; font-weight: 700; color: #4f46e5; letter-spacing: 2px; text-transform: lowercase;">DESIGN TOKENS</span>
      <span style="font-size: 12px; color: #64748b; font-family: monospace;">scale: 1.250 (Major Third)</span>
    </div>
    <h1 style="font-size: 28px; font-weight: 300; color: #0f172a; margin: 0 0 10px 0; line-height: 1.2;">Design System Typography Guidelines</h1>
    <p style="font-size: 15px; color: #64748b; margin: 0; line-height: 1.5;">Foundational rules for font pairing, contrast ratios, and responsive text scaling.</p>
  </header>

  <!-- Section 2: Type Hierarchy Showcase -->
  <main>
    <section style="margin-bottom: 24px;">
      <h2 style="font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 12px; border-left: 4px solid #4f46e5; padding-left: 12px;">Typeface Rules</h2>
      <p style="font-size: 14px; line-height: 0.9; color: #334155; margin-bottom: 12px;">
        All body text must maintain a minimum contrast ratio of 4.5:1 against the background surface. Headings must use bold weights (700-800) to distinguish content hierarchy.
      </p>
    </section>

    <!-- Section 3: Callout Banner with Centered Text -->
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; text-align: left; margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 700; color: #0f172a; margin: 0 0 6px 0;">Interactive Accessibility Standard</h3>
      <p style="font-size: 13px; color: #64748b; margin: 0 0 14px 0;">Avoid underlining text unless it functions as an interactive hyperlink.</p>
      <a href="#docs" style="display: inline-block; background: #4f46e5; color: #ffffff; text-decoration: underline; font-size: 13px; font-weight: 600; padding: 10px 22px; border-radius: 8px;">View Specification Docs</a>
    </div>
  </main>

  <footer style="border-top: 1px solid #e2e8f0; padding-top: 16px; text-align: center;">
    <small style="color: #94a3b8; font-size: 12px;">Design System Specification • Version 4.0</small>
  </footer>
</div>`,
    errors: [
      {
        id: "err-t5-h-in-1",
        line: 5,
        type: "style",
        title: "Wrong Text Transform `lowercase`",
        description: "Category token requires uppercase transform `text-transform: uppercase`.",
        hint: "Change 'text-transform: lowercase;' to 'text-transform: uppercase;'.",
        faultyPattern: 'text-transform: lowercase;',
        fixedReplacement: 'text-transform: uppercase;'
      },
      {
        id: "err-t5-h-in-2",
        line: 8,
        type: "style",
        title: "Weak Heading Font Weight `font-weight: 300`",
        description: "Primary H1 heading requires bold weight 800.",
        hint: "Change 'font-weight: 300;' to 'font-weight: 800;'.",
        faultyPattern: 'font-weight: 300;',
        fixedReplacement: 'font-weight: 800;'
      },
      {
        id: "err-t5-h-in-3",
        line: 16,
        type: "style",
        title: "Collapsed Line Height `line-height: 0.9`",
        description: "Body line height of 0.9 collides text lines. Change to 1.7.",
        hint: "Change 'line-height: 0.9;' to 'line-height: 1.7;'.",
        faultyPattern: 'line-height: 0.9;',
        fixedReplacement: 'line-height: 1.7;'
      },
      {
        id: "err-t5-h-in-4",
        line: 22,
        type: "style",
        title: "Misaligned Callout `text-align: left`",
        description: "The callout banner must be centered with `text-align: center`.",
        hint: "Change 'text-align: left;' to 'text-align: center;'.",
        faultyPattern: 'text-align: left;',
        fixedReplacement: 'text-align: center;'
      }
    ]
  };
}

function makeT5HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <div class="flex justify-between items-center mb-2">
      <span class="text-xs uppercase tracking-widest font-bold text-indigo-600">DESIGN TOKENS</span>
      <span class="text-xs font-mono text-slate-400">Scale 1.250</span>
    </div>
    <h1 class="text-3xl font-black text-slate-900 tracking-tight mb-2">Design System Typography</h1>
    <p class="text-slate-500 text-sm">Rules for responsive text hierarchy and contrast.</p>
  </div>
  <div class="space-y-4">
    <h2 class="text-lg font-bold text-slate-800 border-l-4 border-indigo-600 pl-3">Typeface Hierarchy</h2>
    <p class="text-slate-700 text-sm leading-relaxed">
      All body text must maintain contrast against surface backgrounds.
    </p>
    <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
      <h3 class="text-base font-bold text-slate-900 mb-1">Accessibility Standard</h3>
      <p class="text-slate-600 text-xs mb-4">Never underline text unless functioning as an interactive anchor link.</p>
      <a href="#docs" class="inline-block bg-indigo-600 text-white font-bold no-underline text-xs px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition">
        View Specification Docs
      </a>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <div class="flex justify-between items-center mb-2">
      <span class="text-xs lowercase tracking-widest font-bold text-indigo-600">DESIGN TOKENS</span>
      <span class="text-xs font-mono text-slate-400">Scale 1.250</span>
    </div>
    <h1 class="text-3xl font-light text-slate-900 tracking-tight mb-2">Design System Typography</h1>
    <p class="text-slate-500 text-sm">Rules for responsive text hierarchy and contrast.</p>
  </div>
  <div class="space-y-4">
    <h2 class="text-lg font-bold text-slate-800 border-l-4 border-indigo-600 pl-3">Typeface Hierarchy</h2>
    <p class="text-slate-700 text-sm leading-none">
      All body text must maintain contrast against surface backgrounds.
    </p>
    <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 text-left">
      <h3 class="text-base font-bold text-slate-900 mb-1">Accessibility Standard</h3>
      <p class="text-slate-600 text-xs mb-4">Never underline text unless functioning as an interactive anchor link.</p>
      <a href="#docs" class="inline-block bg-indigo-600 text-white font-bold underline text-xs px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition">
        View Specification Docs
      </a>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t5-h-tw-1",
        line: 4,
        type: "style",
        title: "Wrong Transform `lowercase`",
        description: "Change `lowercase` to `uppercase`.",
        hint: "Change 'lowercase' to 'uppercase'.",
        faultyPattern: 'lowercase',
        fixedReplacement: 'uppercase'
      },
      {
        id: "err-t5-h-tw-2",
        line: 7,
        type: "style",
        title: "Thin Font `font-light` on H1",
        description: "Change `font-light` to `font-black`.",
        hint: "Replace 'font-light' with 'font-black'.",
        faultyPattern: 'font-light',
        fixedReplacement: 'font-black'
      },
      {
        id: "err-t5-h-tw-3",
        line: 14,
        type: "style",
        title: "Collapsed Line Height `leading-none`",
        description: "Change `leading-none` to `leading-relaxed`.",
        hint: "Change 'leading-none' to 'leading-relaxed'.",
        faultyPattern: 'leading-none',
        fixedReplacement: 'leading-relaxed'
      },
      {
        id: "err-t5-h-tw-4",
        line: 17,
        type: "style",
        title: "Misaligned Callout `text-left`",
        description: "Change `text-left` to `text-center`.",
        hint: "Change 'text-left' to 'text-center'.",
        faultyPattern: 'text-left',
        fixedReplacement: 'text-center'
      }
    ]
  };
}

// ============================================================================
// TOPIC 6 GENERATORS: Box Model, Display & Sizing Units
// ============================================================================
function makeT6SimpleInline() {
  return {
    targetHtml: `<div style="box-sizing: border-box; font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <h3 style="color: #0f172a; margin-bottom: 12px;">Box Model Sizing Test</h3>
  <!-- Container with Border-Box and Inline-Block Button -->
  <div style="box-sizing: border-box; width: 100%; padding: 16px; background: #f8fafc; border: 2px solid #3b82f6; border-radius: 8px; margin-bottom: 16px;">
    <p style="margin: 0; font-size: 14px; color: #334155;">With border-box, padding and border stay inside the specified width.</p>
  </div>
  <a href="#action" style="display: inline-block; width: 100%; box-sizing: border-box; text-align: center; background: #3b82f6; color: #ffffff; text-decoration: none; padding: 10px 16px; border-radius: 6px; font-weight: bold;">
    Full Width Button
  </a>
</div>`,
    faultyCode: `<div style="box-sizing: border-box; font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <h3 style="color: #0f172a; margin-bottom: 12px;">Box Model Sizing Test</h3>
  <!-- Container with Border-Box and Inline-Block Button -->
  <div style="box-sizing: content-box; width: 100%; padding: 16px; background: #f8fafc; border: 2px solid #3b82f6; border-radius: 8px; margin-bottom: 16px;">
    <p style="margin: 0; font-size: 14px; color: #334155;">With border-box, padding and border stay inside the specified width.</p>
  </div>
  <a href="#action" style="display: inline; width: 100%; box-sizing: border-box; text-align: center; background: #3b82f6; color: #ffffff; text-decoration: none; padding: 10px 16px; border-radius: 6px; font-weight: bold;">
    Full Width Button
  </a>
</div>`,
    errors: [
      {
        id: "err-t6-s-in-1",
        line: 5,
        type: "box-model",
        title: "Overflowing `box-sizing: content-box` on 100% Width Element",
        description: "When `box-sizing: content-box` is paired with `width: 100%`, adding 16px padding and 2px borders causes the box to overflow beyond its parent container. Change to `box-sizing: border-box`.",
        hint: "Change 'box-sizing: content-box;' to 'box-sizing: border-box;'.",
        faultyPattern: 'box-sizing: content-box;',
        fixedReplacement: 'box-sizing: border-box;'
      },
      {
        id: "err-t6-s-in-2",
        line: 8,
        type: "display",
        title: "Ineffective `width: 100%` on `display: inline` Element",
        description: "Elements with `display: inline` ignore `width`, `height`, and vertical margins. To make the button take 100% width, use `display: inline-block` or `display: block`.",
        hint: "Change 'display: inline;' to 'display: inline-block;'.",
        faultyPattern: 'display: inline;',
        fixedReplacement: 'display: inline-block;'
      }
    ]
  };
}

function makeT6SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200">
  <h3 class="text-lg font-bold text-slate-900 mb-3">Box Model Calculation</h3>
  <div class="box-border w-full p-4 bg-blue-50 border-2 border-blue-500 rounded-lg mb-4">
    <p class="text-xs text-slate-700">Border-box encapsulates padding and border within the dimensions.</p>
  </div>
  <a href="#btn" class="inline-block w-full text-center bg-blue-600 text-white font-bold no-underline py-2.5 rounded-lg text-sm">
    Full Width Button
  </a>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200">
  <h3 class="text-lg font-bold text-slate-900 mb-3">Box Model Calculation</h3>
  <div class="box-content w-full p-4 bg-blue-50 border-2 border-blue-500 rounded-lg mb-4">
    <p class="text-xs text-slate-700">Border-box encapsulates padding and border within the dimensions.</p>
  </div>
  <a href="#btn" class="inline w-full text-center bg-blue-600 text-white font-bold no-underline py-2.5 rounded-lg text-sm">
    Full Width Button
  </a>
</div>`,
    errors: [
      {
        id: "err-t6-s-tw-1",
        line: 3,
        type: "box-model",
        title: "Wrong Class `box-content` Causes Horizontal Overflow",
        description: "Change `box-content` to `box-border`.",
        hint: "Replace 'box-content' with 'box-border'.",
        faultyPattern: 'box-content',
        fixedReplacement: 'box-border'
      },
      {
        id: "err-t6-s-tw-2",
        line: 6,
        type: "display",
        title: "Ignored Width on `inline` Element",
        description: "Change `inline` to `inline-block`.",
        hint: "Replace 'inline' with 'inline-block'.",
        faultyPattern: 'inline w-full',
        fixedReplacement: 'inline-block w-full'
      }
    ]
  };
}

function makeT6MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1; box-sizing: border-box;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">Box Model & Dimensions</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Component Margin, Padding & Sizing</h2>
  </header>

  <div style="box-sizing: border-box; width: 100%; padding: 20px; background: #f8fafc; border: 2px solid #2563eb; border-radius: 10px; margin-bottom: 20px;">
    <h3 style="margin: 0 0 8px 0; font-size: 15px; color: #0f172a;">Container Width Integrity</h3>
    <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">
      Box sizing set to border-box guarantees that width: 100% calculates padding and borders internally.
    </p>
  </div>

  <div style="text-align: center; margin-bottom: 20px;">
    <div style="display: block; width: 280px; margin: 0 auto; background: #f1f5f9; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0;">
      <small style="color: #64748b; font-weight: bold;">Centered Block Box (margin: 0 auto)</small>
    </div>
  </div>

  <a href="#action" style="display: block; width: 100%; box-sizing: border-box; text-align: center; background: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 14px; padding: 12px; border-radius: 8px;">
    Save Component Changes
  </a>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1; box-sizing: border-box;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">Box Model & Dimensions</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Component Margin, Padding & Sizing</h2>
  </header>

  <div style="box-sizing: content-box; width: 100%; padding: 20px; background: #f8fafc; border: 2px solid #2563eb; border-radius: 10px; margin-bottom: 20px;">
    <h3 style="margin: 0 0 8px 0; font-size: 15px; color: #0f172a;">Container Width Integrity</h3>
    <p style="margin: 0; font-size: 13px; color: #475569; line-height: 1.5;">
      Box sizing set to border-box guarantees that width: 100% calculates padding and borders internally.
    </p>
  </div>

  <div style="text-align: center; margin-bottom: 20px;">
    <div style="display: inline; width: 280px; margin: 0 auto; background: #f1f5f9; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0;">
      <small style="color: #64748b; font-weight: bold;">Centered Block Box (margin: 0 auto)</small>
    </div>
  </div>

  <a href="#action" style="display: inline; width: 100%; box-sizing: border-box; text-align: center; background: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 14px; padding: 12px; border-radius: 8px;">
    Save Component Changes
  </a>
</div>`,
    errors: [
      {
        id: "err-t6-m-in-1",
        line: 7,
        type: "box-model",
        title: "Overflowing `box-sizing: content-box`",
        description: "Change `box-sizing: content-box;` to `box-sizing: border-box;`.",
        hint: "Change 'box-sizing: content-box;' to 'box-sizing: border-box;'.",
        faultyPattern: 'box-sizing: content-box;',
        fixedReplacement: 'box-sizing: border-box;'
      },
      {
        id: "err-t6-m-in-2",
        line: 15,
        type: "display",
        title: "Ignored `margin: 0 auto` on `display: inline` Element",
        description: "Auto horizontal margins require block formatting. Change `display: inline` to `display: block`.",
        hint: "Change 'display: inline;' to 'display: block;'.",
        faultyPattern: 'display: inline; width: 280px;',
        fixedReplacement: 'display: block; width: 280px;'
      },
      {
        id: "err-t6-m-in-3",
        line: 20,
        type: "display",
        title: "Ignored Width on `display: inline` Button",
        description: "An inline element ignores `width: 100%`. Change to `display: block`.",
        hint: "Change 'display: inline;' to 'display: block;'.",
        faultyPattern: 'display: inline; width: 100%;',
        fixedReplacement: 'display: block; width: 100%;'
      }
    ]
  };
}

function makeT6MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">Box Model System</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Component Margin & Display</h2>
  </div>
  <div class="box-border w-full p-5 bg-blue-50 border-2 border-blue-500 rounded-xl mb-4">
    <p class="text-xs text-slate-700">Border box prevents dimension distortion.</p>
  </div>
  <div class="block w-64 mx-auto bg-slate-100 p-3 rounded-lg text-center mb-4">
    <small class="text-slate-600 font-bold">Centered Box</small>
  </div>
  <a href="#save" class="block w-full text-center bg-blue-600 text-white font-bold no-underline py-3 rounded-lg text-sm">
    Save Changes
  </a>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">Box Model System</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Component Margin & Display</h2>
  </div>
  <div class="box-content w-full p-5 bg-blue-50 border-2 border-blue-500 rounded-xl mb-4">
    <p class="text-xs text-slate-700">Border box prevents dimension distortion.</p>
  </div>
  <div class="inline w-64 mx-auto bg-slate-100 p-3 rounded-lg text-center mb-4">
    <small class="text-slate-600 font-bold">Centered Box</small>
  </div>
  <a href="#save" class="inline w-full text-center bg-blue-600 text-white font-bold no-underline py-3 rounded-lg text-sm">
    Save Changes
  </a>
</div>`,
    errors: [
      {
        id: "err-t6-m-tw-1",
        line: 6,
        type: "box-model",
        title: "Wrong Class `box-content`",
        description: "Change `box-content` to `box-border`.",
        hint: "Replace 'box-content' with 'box-border'.",
        faultyPattern: 'box-content',
        fixedReplacement: 'box-border'
      },
      {
        id: "err-t6-m-tw-2",
        line: 9,
        type: "display",
        title: "Ignored `mx-auto` on `inline` Element",
        description: "Change `inline` to `block`.",
        hint: "Replace 'inline w-64' with 'block w-64'.",
        faultyPattern: 'inline w-64',
        fixedReplacement: 'block w-64'
      },
      {
        id: "err-t6-m-tw-3",
        line: 12,
        type: "display",
        title: "Ignored `w-full` on `inline` Anchor",
        description: "Change `inline` to `block`.",
        hint: "Replace 'inline w-full' with 'block w-full'.",
        faultyPattern: 'inline w-full',
        fixedReplacement: 'block w-full'
      }
    ]
  };
}

function makeT6HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-sizing: border-box;">
  <!-- Section 1: Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">LAYOUT ENGINEERING</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 6px 0;">CSS Box Model & Dimensional Constraints</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Comprehensive verification of border-box, display blocks, and viewport units.</p>
  </header>

  <!-- Section 2: Full Width Container with Border Box -->
  <div style="box-sizing: border-box; width: 100%; padding: 24px; background: #f0fdf4; border: 2px solid #22c55e; border-radius: 12px; margin-bottom: 24px;">
    <h3 style="margin: 0 0 8px 0; font-size: 16px; color: #15803d;">Padding Containment Guarantee</h3>
    <p style="margin: 0; font-size: 14px; color: #166534; line-height: 1.6;">
      By explicitly declaring box-sizing: border-box, horizontal padding (24px) and borders (2px) will never expand this card past the maximum width boundary.
    </p>
  </div>

  <!-- Section 3: Centered Modal Callout -->
  <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
    <div style="display: block; width: 320px; margin: 0 auto; background: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid #cbd5e1; text-align: center;">
      <strong style="display: block; font-size: 14px; color: #0f172a; margin-bottom: 4px;">Centered Block Dimension</strong>
      <small style="color: #64748b;">Display block with auto margins centers reliably.</small>
    </div>
  </div>

  <!-- Section 4: Full Width Call to Action Button -->
  <a href="#checkout" style="display: block; width: 100%; box-sizing: border-box; text-align: center; background: #0f172a; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 14px; padding: 14px; border-radius: 10px;">
    Confirm Layout Specifications &rarr;
  </a>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-sizing: content-box;">
  <!-- Section 1: Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">LAYOUT ENGINEERING</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 6px 0;">CSS Box Model & Dimensional Constraints</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Comprehensive verification of border-box, display blocks, and viewport units.</p>
  </header>

  <!-- Section 2: Full Width Container with Border Box -->
  <div style="box-sizing: content-box; width: 100%; padding: 24px; background: #f0fdf4; border: 2px solid #22c55e; border-radius: 12px; margin-bottom: 24px;">
    <h3 style="margin: 0 0 8px 0; font-size: 16px; color: #15803d;">Padding Containment Guarantee</h3>
    <p style="margin: 0; font-size: 14px; color: #166534; line-height: 1.6;">
      By explicitly declaring box-sizing: border-box, horizontal padding (24px) and borders (2px) will never expand this card past the maximum width boundary.
    </p>
  </div>

  <!-- Section 3: Centered Modal Callout -->
  <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
    <div style="display: inline; width: 320px; margin: 0 auto; background: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid #cbd5e1; text-align: center;">
      <strong style="display: block; font-size: 14px; color: #0f172a; margin-bottom: 4px;">Centered Block Dimension</strong>
      <small style="color: #64748b;">Display block with auto margins centers reliably.</small>
    </div>
  </div>

  <!-- Section 4: Full Width Call to Action Button -->
  <a href="#checkout" style="display: inline; width: 100%; box-sizing: border-box; text-align: center; background: #0f172a; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 14px; padding: 14px; border-radius: 10px;">
    Confirm Layout Specifications &rarr;
  </a>
</div>`,
    errors: [
      {
        id: "err-t6-h-in-1",
        line: 1,
        type: "box-model",
        title: "Root Container `box-sizing: content-box`",
        description: "Change root `box-sizing: content-box` to `box-sizing: border-box`.",
        hint: "Change 'box-sizing: content-box;' to 'box-sizing: border-box;' in root div.",
        faultyPattern: '<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-sizing: content-box;">',
        fixedReplacement: '<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-sizing: border-box;">'
      },
      {
        id: "err-t6-h-in-2",
        line: 10,
        type: "box-model",
        title: "Inner Card `box-sizing: content-box`",
        description: "Change inner card `box-sizing: content-box` to `box-sizing: border-box`.",
        hint: "Change 'box-sizing: content-box;' to 'box-sizing: border-box;' in card div.",
        faultyPattern: 'box-sizing: content-box; width: 100%; padding: 24px;',
        fixedReplacement: 'box-sizing: border-box; width: 100%; padding: 24px;'
      },
      {
        id: "err-t6-h-in-3",
        line: 19,
        type: "display",
        title: "Ignored `margin: 0 auto` on `display: inline` Element",
        description: "Change `display: inline` to `display: block`.",
        hint: "Change 'display: inline;' to 'display: block;'.",
        faultyPattern: 'display: inline; width: 320px;',
        fixedReplacement: 'display: block; width: 320px;'
      },
      {
        id: "err-t6-h-in-4",
        line: 26,
        type: "display",
        title: "Ignored Width on `display: inline` Button",
        description: "Change `display: inline` to `display: block`.",
        hint: "Change 'display: inline; width: 100%;' to 'display: block; width: 100%;'.",
        faultyPattern: 'display: inline; width: 100%;',
        fixedReplacement: 'display: block; width: 100%;'
      }
    ]
  };
}

function makeT6HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 box-border">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <span class="text-xs uppercase tracking-widest font-bold text-blue-600">LAYOUT ENGINEERING</span>
    <h1 class="text-2xl font-black text-slate-900 mt-1">CSS Box Model Integrity</h1>
  </div>
  <div class="box-border w-full p-6 bg-green-50 border-2 border-green-500 rounded-xl mb-6">
    <p class="text-xs text-green-800">Box sizing prevents padding blowout.</p>
  </div>
  <div class="block w-72 mx-auto bg-slate-100 p-4 rounded-xl text-center mb-6">
    <strong class="text-slate-800 text-sm">Centered Box</strong>
  </div>
  <a href="#confirm" class="block w-full text-center bg-slate-900 text-white font-bold no-underline py-3.5 rounded-xl text-sm">
    Confirm Layout
  </a>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 box-content">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <span class="text-xs uppercase tracking-widest font-bold text-blue-600">LAYOUT ENGINEERING</span>
    <h1 class="text-2xl font-black text-slate-900 mt-1">CSS Box Model Integrity</h1>
  </div>
  <div class="box-content w-full p-6 bg-green-50 border-2 border-green-500 rounded-xl mb-6">
    <p class="text-xs text-green-800">Box sizing prevents padding blowout.</p>
  </div>
  <div class="inline w-72 mx-auto bg-slate-100 p-4 rounded-xl text-center mb-6">
    <strong class="text-slate-800 text-sm">Centered Box</strong>
  </div>
  <a href="#confirm" class="inline w-full text-center bg-slate-900 text-white font-bold no-underline py-3.5 rounded-xl text-sm">
    Confirm Layout
  </a>
</div>`,
    errors: [
      {
        id: "err-t6-h-tw-1",
        line: 1,
        type: "box-model",
        title: "Root `box-content` Class",
        description: "Change `box-content` to `box-border`.",
        hint: "Replace 'box-content' with 'box-border' on root div.",
        faultyPattern: 'border-slate-200 box-content',
        fixedReplacement: 'border-slate-200 box-border'
      },
      {
        id: "err-t6-h-tw-2",
        line: 6,
        type: "box-model",
        title: "Inner Card `box-content` Class",
        description: "Change `box-content` to `box-border`.",
        hint: "Replace 'box-content' with 'box-border' on card.",
        faultyPattern: '<div class="box-content w-full p-6 bg-green-50',
        fixedReplacement: '<div class="box-border w-full p-6 bg-green-50'
      },
      {
        id: "err-t6-h-tw-3",
        line: 9,
        type: "display",
        title: "Ignored `mx-auto` on `inline`",
        description: "Change `inline` to `block`.",
        hint: "Replace 'inline w-72' with 'block w-72'.",
        faultyPattern: 'inline w-72',
        fixedReplacement: 'block w-72'
      },
      {
        id: "err-t6-h-tw-4",
        line: 12,
        type: "display",
        title: "Ignored `w-full` on `inline` Button",
        description: "Change `inline` to `block`.",
        hint: "Replace 'inline w-full' with 'block w-full'.",
        faultyPattern: 'inline w-full',
        fixedReplacement: 'block w-full'
      }
    ]
  };
}

// ============================================================================
// TOPIC 7 GENERATORS: Advanced Selectors, Transforms & States
// ============================================================================
function makeT7SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <h3 style="color: #0f172a; margin-bottom: 12px;">Interactive Card Transform</h3>
  <!-- Transform Scale and Hidden Overflow -->
  <div style="overflow: hidden; border-radius: 8px; margin-bottom: 14px;">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" alt="Abstract Art" style="width: 100%; height: 160px; object-fit: cover; transform: scale(1.05); transition: transform 0.3s ease;" />
  </div>
  <button style="background: #7c3aed; color: #ffffff; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">Interactive Button</button>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 20px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <h3 style="color: #0f172a; margin-bottom: 12px;">Interactive Card Transform</h3>
  <!-- Transform Scale and Hidden Overflow -->
  <div style="overflow: visible; border-radius: 8px; margin-bottom: 14px;">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" alt="Abstract Art" style="width: 100%; height: 160px; object-fit: cover; transform: scale(0.4); transition: transform 0.3s ease;" />
  </div>
  <button style="background: #7c3aed; color: #ffffff; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">Interactive Button</button>
</div>`,
    errors: [
      {
        id: "err-t7-s-in-1",
        line: 4,
        type: "style",
        title: "Broken Clipping with `overflow: visible`",
        description: "To clip child transformed images cleanly inside rounded corners, the wrapper must declare `overflow: hidden`, not `visible`.",
        hint: "Change 'overflow: visible;' to 'overflow: hidden;'.",
        faultyPattern: 'overflow: visible;',
        fixedReplacement: 'overflow: hidden;'
      },
      {
        id: "err-t7-s-in-2",
        line: 5,
        type: "transform",
        title: "Incorrect Transform Scale `scale(0.4)`",
        description: "The zoom effect requires a slight magnification `transform: scale(1.05)`. Using `scale(0.4)` severely shrinks the hero graphic.",
        hint: "Change 'transform: scale(0.4);' to 'transform: scale(1.05);'.",
        faultyPattern: 'transform: scale(0.4);',
        fixedReplacement: 'transform: scale(1.05);'
      }
    ]
  };
}

function makeT7SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200 text-center">
  <h3 class="text-lg font-bold text-slate-900 mb-3">Interactive Transform</h3>
  <div class="overflow-hidden rounded-lg mb-4">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" alt="Abstract Art" class="w-full h-36 object-cover scale-105 transition-transform duration-300" />
  </div>
  <button class="bg-purple-600 text-white font-bold px-4 py-2 rounded-lg text-xs">Interactive Button</button>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200 text-center">
  <h3 class="text-lg font-bold text-slate-900 mb-3">Interactive Transform</h3>
  <div class="overflow-visible rounded-lg mb-4">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" alt="Abstract Art" class="w-full h-36 object-cover scale-50 transition-transform duration-300" />
  </div>
  <button class="bg-purple-600 text-white font-bold px-4 py-2 rounded-lg text-xs">Interactive Button</button>
</div>`,
    errors: [
      {
        id: "err-t7-s-tw-1",
        line: 3,
        type: "style",
        title: "Wrong Class `overflow-visible`",
        description: "Change `overflow-visible` to `overflow-hidden`.",
        hint: "Replace 'overflow-visible' with 'overflow-hidden'.",
        faultyPattern: 'overflow-visible',
        fixedReplacement: 'overflow-hidden'
      },
      {
        id: "err-t7-s-tw-2",
        line: 4,
        type: "transform",
        title: "Shrunk Scale `scale-50`",
        description: "Change `scale-50` to `scale-105`.",
        hint: "Replace 'scale-50' with 'scale-105'.",
        faultyPattern: 'scale-50',
        fixedReplacement: 'scale-105'
      }
    ]
  };
}

function makeT7MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #7c3aed; text-transform: uppercase;">TRANSFORMS & STATES</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Interactive Feature Showcase</h2>
  </header>

  <div style="overflow: hidden; border-radius: 12px; margin-bottom: 20px; border: 1px solid #e2e8f0;">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80" alt="Feature banner" style="width: 100%; height: 200px; object-fit: cover; transform: scale(1.05); transition: transform 0.4s ease;" />
  </div>

  <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 16px; border-radius: 10px;">
    <div>
      <h4 style="margin: 0; font-size: 14px; color: #0f172a;">Dynamic Tilt Interaction</h4>
      <small style="color: #64748b;">Smoothed transition timing</small>
    </div>
    <button style="background: #7c3aed; color: #ffffff; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; transform: translateY(-2px); transition: transform 0.2s ease;">
      Activate Sensor
    </button>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #7c3aed; text-transform: uppercase;">TRANSFORMS & STATES</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Interactive Feature Showcase</h2>
  </header>

  <div style="overflow: visible; border-radius: 12px; margin-bottom: 20px; border: 1px solid #e2e8f0;">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80" alt="Feature banner" style="width: 100%; height: 200px; object-fit: cover; transform: scale(0.3); transition: transform 0.4s ease;" />
  </div>

  <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 16px; border-radius: 10px;">
    <div>
      <h4 style="margin: 0; font-size: 14px; color: #0f172a;">Dynamic Tilt Interaction</h4>
      <small style="color: #64748b;">Smoothed transition timing</small>
    </div>
    <button style="background: #7c3aed; color: #ffffff; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; transform: translateY(20px); transition: transform 0.2s ease;">
      Activate Sensor
    </button>
  </div>
</div>`,
    errors: [
      {
        id: "err-t7-m-in-1",
        line: 7,
        type: "style",
        title: "Broken Image Clipping `overflow: visible`",
        description: "Change `overflow: visible` to `overflow: hidden`.",
        hint: "Change 'overflow: visible;' to 'overflow: hidden;'.",
        faultyPattern: 'overflow: visible;',
        fixedReplacement: 'overflow: hidden;'
      },
      {
        id: "err-t7-m-in-2",
        line: 8,
        type: "transform",
        title: "Excessive Scale Shrink `scale(0.3)`",
        description: "Change `scale(0.3)` to `scale(1.05)`.",
        hint: "Change 'transform: scale(0.3);' to 'transform: scale(1.05);'.",
        faultyPattern: 'transform: scale(0.3);',
        fixedReplacement: 'transform: scale(1.05);'
      },
      {
        id: "err-t7-m-in-3",
        line: 16,
        type: "transform",
        title: "Inverted Button Elevation `translateY(20px)`",
        description: "Elevation hover effect requires negative translation `translateY(-2px)`, but `translateY(20px)` pushes the button downward.",
        hint: "Change 'transform: translateY(20px);' to 'transform: translateY(-2px);'.",
        faultyPattern: 'transform: translateY(20px);',
        fixedReplacement: 'transform: translateY(-2px);'
      }
    ]
  };
}

function makeT7MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-purple-600">Transforms</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Interactive Feature</h2>
  </div>
  <div class="overflow-hidden rounded-xl mb-4 border border-slate-100">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80" alt="Banner" class="w-full h-44 object-cover scale-105 transition-transform duration-300" />
  </div>
  <div class="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
    <div>
      <h4 class="font-bold text-sm text-slate-900">Elevation Sensor</h4>
      <small class="text-slate-500">Smooth hover transition</small>
    </div>
    <button class="bg-purple-600 text-white font-bold px-4 py-2 rounded-lg text-xs -translate-y-0.5 transition-transform">
      Activate
    </button>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-purple-600">Transforms</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Interactive Feature</h2>
  </div>
  <div class="overflow-visible rounded-xl mb-4 border border-slate-100">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80" alt="Banner" class="w-full h-44 object-cover scale-50 transition-transform duration-300" />
  </div>
  <div class="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
    <div>
      <h4 class="font-bold text-sm text-slate-900">Elevation Sensor</h4>
      <small class="text-slate-500">Smooth hover transition</small>
    </div>
    <button class="bg-purple-600 text-white font-bold px-4 py-2 rounded-lg text-xs translate-y-6 transition-transform">
      Activate
    </button>
  </div>
</div>`,
    errors: [
      {
        id: "err-t7-m-tw-1",
        line: 6,
        type: "style",
        title: "Wrong Class `overflow-visible`",
        description: "Change `overflow-visible` to `overflow-hidden`.",
        hint: "Replace 'overflow-visible' with 'overflow-hidden'.",
        faultyPattern: 'overflow-visible',
        fixedReplacement: 'overflow-hidden'
      },
      {
        id: "err-t7-m-tw-2",
        line: 7,
        type: "transform",
        title: "Shrunk Scale `scale-50`",
        description: "Change `scale-50` to `scale-105`.",
        hint: "Replace 'scale-50' with 'scale-105'.",
        faultyPattern: 'scale-50',
        fixedReplacement: 'scale-105'
      },
      {
        id: "err-t7-m-tw-3",
        line: 14,
        type: "transform",
        title: "Downward Translation `translate-y-6`",
        description: "Change `translate-y-6` to `-translate-y-0.5`.",
        hint: "Replace 'translate-y-6' with '-translate-y-0.5'.",
        faultyPattern: 'translate-y-6',
        fixedReplacement: '-translate-y-0.5'
      }
    ]
  };
}

function makeT7HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-sizing: border-box;">
  <!-- Section 1: Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #7c3aed; letter-spacing: 1.5px; text-transform: uppercase;">INTERACTIVE MOTION MATRIX</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 6px 0;">Transforms, States & Clipping Architecture</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Comprehensive verification of 2D transforms, transition timing, and overflow boundaries.</p>
  </header>

  <!-- Section 2: Transformed Hero Media -->
  <div style="overflow: hidden; border-radius: 12px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" alt="Graphic" style="width: 100%; height: 220px; object-fit: cover; transform: scale(1.05); transition: transform 0.4s ease;" />
  </div>

  <!-- Section 3: Dual Interactive Action Cards -->
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; text-align: center;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Rotational Axis</h4>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 12px;">Gentle tilt indicator</p>
      <div style="display: inline-block; width: 40px; height: 40px; line-height: 40px; background: #7c3aed; color: #ffffff; font-weight: bold; border-radius: 8px; transform: rotate(12deg); transition: transform 0.3s ease;">
        &Delta;
      </div>
    </div>

    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; text-align: center;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Elevation Axis</h4>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 12px;">Upward hover translation</p>
      <button style="background: #0f172a; color: #ffffff; border: none; padding: 10px 18px; border-radius: 6px; font-weight: bold; cursor: pointer; transform: translateY(-4px); transition: transform 0.2s ease;">
        Hover State
      </button>
    </div>
  </div>

  <!-- Section 4: Footer Confirmation -->
  <div style="border-top: 1px solid #e2e8f0; padding-top: 16px; text-align: center;">
    <small style="color: #64748b;">Hardware-accelerated CSS 2D Transforms Verified</small>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-sizing: border-box;">
  <!-- Section 1: Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: bold; color: #7c3aed; letter-spacing: 1.5px; text-transform: uppercase;">INTERACTIVE MOTION MATRIX</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 6px 0;">Transforms, States & Clipping Architecture</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Comprehensive verification of 2D transforms, transition timing, and overflow boundaries.</p>
  </header>

  <!-- Section 2: Transformed Hero Media -->
  <div style="overflow: visible; border-radius: 12px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" alt="Graphic" style="width: 100%; height: 220px; object-fit: cover; transform: scale(0.2); transition: transform 0.4s ease;" />
  </div>

  <!-- Section 3: Dual Interactive Action Cards -->
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; text-align: center;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Rotational Axis</h4>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 12px;">Gentle tilt indicator</p>
      <div style="display: inline-block; width: 40px; height: 40px; line-height: 40px; background: #7c3aed; color: #ffffff; font-weight: bold; border-radius: 8px; transform: rotate(180deg); transition: transform 0.3s ease;">
        &Delta;
      </div>
    </div>

    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; text-align: center;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Elevation Axis</h4>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 12px;">Upward hover translation</p>
      <button style="background: #0f172a; color: #ffffff; border: none; padding: 10px 18px; border-radius: 6px; font-weight: bold; cursor: pointer; transform: translateY(30px); transition: transform 0.2s ease;">
        Hover State
      </button>
    </div>
  </div>

  <!-- Section 4: Footer Confirmation -->
  <div style="border-top: 1px solid #e2e8f0; padding-top: 16px; text-align: center;">
    <small style="color: #64748b;">Hardware-accelerated CSS 2D Transforms Verified</small>
  </div>
</div>`,
    errors: [
      {
        id: "err-t7-h-in-1",
        line: 10,
        type: "style",
        title: "Broken Image Clipping `overflow: visible`",
        description: "Change `overflow: visible` to `overflow: hidden`.",
        hint: "Change 'overflow: visible;' to 'overflow: hidden;'.",
        faultyPattern: 'overflow: visible; border-radius: 12px;',
        fixedReplacement: 'overflow: hidden; border-radius: 12px;'
      },
      {
        id: "err-t7-h-in-2",
        line: 11,
        type: "transform",
        title: "Extreme Shrink `scale(0.2)`",
        description: "Change `scale(0.2)` to `scale(1.05)`.",
        hint: "Change 'transform: scale(0.2);' to 'transform: scale(1.05);'.",
        faultyPattern: 'transform: scale(0.2);',
        fixedReplacement: 'transform: scale(1.05);'
      },
      {
        id: "err-t7-h-in-3",
        line: 20,
        type: "transform",
        title: "Upside Down Inversion `rotate(180deg)`",
        description: "Change `rotate(180deg)` to gentle tilt `rotate(12deg)`.",
        hint: "Change 'transform: rotate(180deg);' to 'transform: rotate(12deg);'.",
        faultyPattern: 'transform: rotate(180deg);',
        fixedReplacement: 'transform: rotate(12deg);'
      },
      {
        id: "err-t7-h-in-4",
        line: 29,
        type: "transform",
        title: "Depressing Button Translation `translateY(30px)`",
        description: "Change `translateY(30px)` to elevation `translateY(-4px)`.",
        hint: "Change 'transform: translateY(30px);' to 'transform: translateY(-4px);'.",
        faultyPattern: 'transform: translateY(30px);',
        fixedReplacement: 'transform: translateY(-4px);'
      }
    ]
  };
}

function makeT7HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <span class="text-xs uppercase tracking-widest font-bold text-purple-600">MOTION MATRIX</span>
    <h1 class="text-2xl font-black text-slate-900 mt-1">CSS 2D Transforms & States</h1>
  </div>
  <div class="overflow-hidden rounded-xl mb-6 border border-slate-100">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" alt="Graphic" class="w-full h-48 object-cover scale-105 transition-transform duration-300" />
  </div>
  <div class="grid grid-cols-2 gap-4 mb-6">
    <div class="bg-slate-50 p-4 rounded-xl text-center">
      <h4 class="font-bold text-xs text-slate-700 mb-2">Rotate</h4>
      <div class="inline-block w-8 h-8 bg-purple-600 text-white font-bold rounded-lg rotate-12 transition-transform">
        &Delta;
      </div>
    </div>
    <div class="bg-slate-50 p-4 rounded-xl text-center">
      <h4 class="font-bold text-xs text-slate-700 mb-2">Elevation</h4>
      <button class="bg-slate-900 text-white font-bold px-3 py-1.5 rounded-lg text-xs -translate-y-1 transition-transform">
        Elevate
      </button>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <span class="text-xs uppercase tracking-widest font-bold text-purple-600">MOTION MATRIX</span>
    <h1 class="text-2xl font-black text-slate-900 mt-1">CSS 2D Transforms & States</h1>
  </div>
  <div class="overflow-visible rounded-xl mb-6 border border-slate-100">
    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" alt="Graphic" class="w-full h-48 object-cover scale-50 transition-transform duration-300" />
  </div>
  <div class="grid grid-cols-2 gap-4 mb-6">
    <div class="bg-slate-50 p-4 rounded-xl text-center">
      <h4 class="font-bold text-xs text-slate-700 mb-2">Rotate</h4>
      <div class="inline-block w-8 h-8 bg-purple-600 text-white font-bold rounded-lg rotate-180 transition-transform">
        &Delta;
      </div>
    </div>
    <div class="bg-slate-50 p-4 rounded-xl text-center">
      <h4 class="font-bold text-xs text-slate-700 mb-2">Elevation</h4>
      <button class="bg-slate-900 text-white font-bold px-3 py-1.5 rounded-lg text-xs translate-y-8 transition-transform">
        Elevate
      </button>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t7-h-tw-1",
        line: 6,
        type: "style",
        title: "Wrong Class `overflow-visible`",
        description: "Change `overflow-visible` to `overflow-hidden`.",
        hint: "Replace 'overflow-visible' with 'overflow-hidden'.",
        faultyPattern: 'overflow-visible',
        fixedReplacement: 'overflow-hidden'
      },
      {
        id: "err-t7-h-tw-2",
        line: 7,
        type: "transform",
        title: "Shrunk Scale `scale-50`",
        description: "Change `scale-50` to `scale-105`.",
        hint: "Replace 'scale-50' with 'scale-105'.",
        faultyPattern: 'scale-50',
        fixedReplacement: 'scale-105'
      },
      {
        id: "err-t7-h-tw-3",
        line: 13,
        type: "transform",
        title: "Inverted `rotate-180`",
        description: "Change `rotate-180` to `rotate-12`.",
        hint: "Replace 'rotate-180' with 'rotate-12'.",
        faultyPattern: 'rotate-180',
        fixedReplacement: 'rotate-12'
      },
      {
        id: "err-t7-h-tw-4",
        line: 19,
        type: "transform",
        title: "Downward `translate-y-8`",
        description: "Change `translate-y-8` to `-translate-y-1`.",
        hint: "Replace 'translate-y-8' with '-translate-y-1'.",
        faultyPattern: 'translate-y-8',
        fixedReplacement: '-translate-y-1'
      }
    ]
  };
}

// ============================================================================
// TOPIC 8 GENERATORS: CSS Flexbox Responsive Layout
// USER'S EXPLICIT EXAMPLE: Target has `flex-direction: column`, faulty has `row`!
// ============================================================================
function makeT8SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
  <!-- User Profile Card: Vertically Stacked Flex Layout -->
  <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 12px;">
    <div style="width: 64px; height: 64px; background: #3b82f6; color: #ffffff; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 24px; font-weight: bold;">
      JD
    </div>
    <h3 style="margin: 0; font-size: 18px; color: #0f172a;">Jane Doe</h3>
    <p style="margin: 0; font-size: 13px; color: #64748b;">Senior Frontend Engineer</p>
    <button style="background: #3b82f6; color: #ffffff; border: none; padding: 8px 18px; border-radius: 6px; font-weight: bold; cursor: pointer; margin-top: 6px;">Connect</button>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
  <!-- User Profile Card: Vertically Stacked Flex Layout -->
  <div style="display: flex; flex-direction: row; justify-content: flex-start; align-items: center; text-align: center; gap: 12px;">
    <div style="width: 64px; height: 64px; background: #3b82f6; color: #ffffff; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 24px; font-weight: bold;">
      JD
    </div>
    <h3 style="margin: 0; font-size: 18px; color: #0f172a;">Jane Doe</h3>
    <p style="margin: 0; font-size: 13px; color: #64748b;">Senior Frontend Engineer</p>
    <button style="background: #3b82f6; color: #ffffff; border: none; padding: 8px 18px; border-radius: 6px; font-weight: bold; cursor: pointer; margin-top: 6px;">Connect</button>
  </div>
</div>`,
    errors: [
      {
        id: "err-t8-s-in-1",
        line: 3,
        type: "flexbox",
        title: "Wrong `flex-direction: row` Instead of `column`",
        description: "The profile card is designed as a centered vertical stack. With `flex-direction: row`, the avatar, heading, description, and button stretch out horizontally. Change to `flex-direction: column`.",
        hint: "Change 'flex-direction: row;' to 'flex-direction: column;'.",
        faultyPattern: 'flex-direction: row;',
        fixedReplacement: 'flex-direction: column;'
      },
      {
        id: "err-t8-s-in-2",
        line: 3,
        type: "flexbox",
        title: "Off-Center `justify-content: flex-start`",
        description: "Elements are shifted to the top/start instead of being centered along the main axis. Change to `justify-content: center`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: center;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: center;'
      }
    ]
  };
}

function makeT8SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-2xl shadow-lg border border-slate-200">
  <div class="flex flex-col justify-center items-center text-center gap-3">
    <div class="w-16 h-16 bg-blue-600 text-white rounded-full flex justify-center items-center text-xl font-bold">
      JD
    </div>
    <h3 class="text-lg font-bold text-slate-900 m-0">Jane Doe</h3>
    <p class="text-xs text-slate-500 m-0">Senior Frontend Engineer</p>
    <button class="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg text-xs mt-1">Connect</button>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-2xl shadow-lg border border-slate-200">
  <div class="flex flex-row justify-start items-center text-center gap-3">
    <div class="w-16 h-16 bg-blue-600 text-white rounded-full flex justify-center items-center text-xl font-bold">
      JD
    </div>
    <h3 class="text-lg font-bold text-slate-900 m-0">Jane Doe</h3>
    <p class="text-xs text-slate-500 m-0">Senior Frontend Engineer</p>
    <button class="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg text-xs mt-1">Connect</button>
  </div>
</div>`,
    errors: [
      {
        id: "err-t8-s-tw-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `flex-row` Instead of `flex-col`",
        description: "Change `flex-row` to `flex-col` to vertically stack profile elements.",
        hint: "Change 'flex-row' to 'flex-col'.",
        faultyPattern: 'flex-row',
        fixedReplacement: 'flex-col'
      },
      {
        id: "err-t8-s-tw-2",
        line: 2,
        type: "flexbox",
        title: "Off-Center `justify-start`",
        description: "Change `justify-start` to `justify-center`.",
        hint: "Change 'justify-start' to 'justify-center'.",
        faultyPattern: 'justify-start',
        fixedReplacement: 'justify-center'
      }
    ]
  };
}

function makeT8MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">RESPONSIVE FLEXBOX</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Metric Summary Stack</h2>
  </header>

  <!-- Vertically Stacked Metric Cards (Target flex-direction: column) -->
  <div style="display: flex; flex-direction: column; justify-content: center; align-items: stretch; gap: 14px; margin-bottom: 20px;">
    <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 14px 18px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <span style="font-size: 13px; color: #475569; font-weight: 600;">Total Active Users</span>
      <strong style="font-size: 16px; color: #0f172a;">48,290</strong>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 14px 18px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <span style="font-size: 13px; color: #475569; font-weight: 600;">Average Response Latency</span>
      <strong style="font-size: 16px; color: #16a34a;">18ms</strong>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 14px 18px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <span style="font-size: 13px; color: #475569; font-weight: 600;">Server Cluster Health</span>
      <strong style="font-size: 16px; color: #2563eb;">99.99%</strong>
    </div>
  </div>

  <!-- Tag Pills with Wrap -->
  <div style="display: flex; flex-wrap: wrap; gap: 8px;">
    <span style="background: #e0f2fe; color: #0369a1; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">Cloud Native</span>
    <span style="background: #f1f5f9; color: #475569; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">HTTP/3 Enabled</span>
    <span style="background: #dcfce7; color: #15803d; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">TLS 1.3 Certified</span>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">RESPONSIVE FLEXBOX</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Metric Summary Stack</h2>
  </header>

  <!-- Vertically Stacked Metric Cards (Target flex-direction: column) -->
  <div style="display: flex; flex-direction: row; justify-content: flex-start; align-items: stretch; gap: 14px; margin-bottom: 20px;">
    <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 14px 18px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <span style="font-size: 13px; color: #475569; font-weight: 600;">Total Active Users</span>
      <strong style="font-size: 16px; color: #0f172a;">48,290</strong>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 14px 18px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <span style="font-size: 13px; color: #475569; font-weight: 600;">Average Response Latency</span>
      <strong style="font-size: 16px; color: #16a34a;">18ms</strong>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 14px 18px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <span style="font-size: 13px; color: #475569; font-weight: 600;">Server Cluster Health</span>
      <strong style="font-size: 16px; color: #2563eb;">99.99%</strong>
    </div>
  </div>

  <!-- Tag Pills with Wrap -->
  <div style="display: flex; flex-wrap: nowrap; gap: 8px;">
    <span style="background: #e0f2fe; color: #0369a1; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">Cloud Native</span>
    <span style="background: #f1f5f9; color: #475569; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">HTTP/3 Enabled</span>
    <span style="background: #dcfce7; color: #15803d; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 9999px;">TLS 1.3 Certified</span>
  </div>
</div>`,
    errors: [
      {
        id: "err-t8-m-in-1",
        line: 8,
        type: "flexbox",
        title: "Wrong `flex-direction: row` Instead of `column`",
        description: "The metric cards are designed to stack vertically as separate rows. Having `flex-direction: row` squashes all 3 metric blocks horizontally into one crowded row.",
        hint: "Change 'flex-direction: row;' to 'flex-direction: column;'.",
        faultyPattern: 'flex-direction: row;',
        fixedReplacement: 'flex-direction: column;'
      },
      {
        id: "err-t8-m-in-2",
        line: 8,
        type: "flexbox",
        title: "Main Axis Misalignment `justify-content: flex-start`",
        description: "Change `justify-content: flex-start;` to `justify-content: center;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: center;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: center;'
      },
      {
        id: "err-t8-m-in-3",
        line: 25,
        type: "flexbox",
        title: "Restricted Pill Squeeze with `flex-wrap: nowrap`",
        description: "Tag badges must wrap onto new lines when viewport narrows, requiring `flex-wrap: wrap` instead of `flex-wrap: nowrap`.",
        hint: "Change 'flex-wrap: nowrap;' to 'flex-wrap: wrap;'.",
        faultyPattern: 'flex-wrap: nowrap;',
        fixedReplacement: 'flex-wrap: wrap;'
      }
    ]
  };
}

function makeT8MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">FLEXBOX</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Metric Summary Stack</h2>
  </div>
  <div class="flex flex-col justify-center items-stretch gap-3 mb-4">
    <div class="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-100">
      <span class="text-xs text-slate-600 font-bold">Active Users</span>
      <strong class="text-sm text-slate-900">48,290</strong>
    </div>
    <div class="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-100">
      <span class="text-xs text-slate-600 font-bold">Latency</span>
      <strong class="text-sm text-green-600">18ms</strong>
    </div>
  </div>
  <div class="flex flex-wrap gap-2">
    <span class="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Cloud Native</span>
    <span class="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">HTTP/3</span>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">FLEXBOX</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Metric Summary Stack</h2>
  </div>
  <div class="flex flex-row justify-start items-stretch gap-3 mb-4">
    <div class="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-100">
      <span class="text-xs text-slate-600 font-bold">Active Users</span>
      <strong class="text-sm text-slate-900">48,290</strong>
    </div>
    <div class="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-100">
      <span class="text-xs text-slate-600 font-bold">Latency</span>
      <strong class="text-sm text-green-600">18ms</strong>
    </div>
  </div>
  <div class="flex flex-nowrap gap-2">
    <span class="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Cloud Native</span>
    <span class="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">HTTP/3</span>
  </div>
</div>`,
    errors: [
      {
        id: "err-t8-m-tw-1",
        line: 6,
        type: "flexbox",
        title: "Wrong Class `flex-row` Instead of `flex-col`",
        description: "Change `flex-row` to `flex-col`.",
        hint: "Change 'flex-row' to 'flex-col'.",
        faultyPattern: 'flex-row',
        fixedReplacement: 'flex-col'
      },
      {
        id: "err-t8-m-tw-2",
        line: 6,
        type: "flexbox",
        title: "Wrong Class `justify-start`",
        description: "Change `justify-start` to `justify-center`.",
        hint: "Change 'justify-start' to 'justify-center'.",
        faultyPattern: 'justify-start',
        fixedReplacement: 'justify-center'
      },
      {
        id: "err-t8-m-tw-3",
        line: 16,
        type: "flexbox",
        title: "Overflowing `flex-nowrap` on Tags",
        description: "Change `flex-nowrap` to `flex-wrap`.",
        hint: "Change 'flex-nowrap' to 'flex-wrap'.",
        faultyPattern: 'flex-nowrap',
        fixedReplacement: 'flex-wrap'
      }
    ]
  };
}

function makeT8HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Dashboard Flex Header -->
  <header style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 24px;">
    <div>
      <span style="font-size: 11px; font-weight: 700; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">CLOUD OPERATIONS</span>
      <h1 style="font-size: 24px; color: #0f172a; margin: 4px 0 0 0;">Infrastructure Telemetry</h1>
    </div>
    <div style="display: flex; gap: 8px;">
      <button style="background: #2563eb; color: #ffffff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 13px;">Deploy Node</button>
    </div>
  </header>

  <!-- Section 2: Primary Metrics (Target flex-direction: column) -->
  <main>
    <div style="display: flex; flex-direction: column; justify-content: center; align-items: stretch; gap: 16px; margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 18px 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="width: 44px; height: 44px; background: #eff6ff; color: #2563eb; font-weight: bold; border-radius: 10px; display: flex; justify-content: center; align-items: center; font-size: 18px;">&uarr;</div>
          <div>
            <h4 style="margin: 0; font-size: 15px; color: #0f172a;">API Gateway Throughput</h4>
            <small style="color: #64748b;">Peak queries per second</small>
          </div>
        </div>
        <strong style="font-size: 18px; color: #0f172a;">128,400 QPS</strong>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 18px 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="width: 44px; height: 44px; background: #f0fdf4; color: #16a34a; font-weight: bold; border-radius: 10px; display: flex; justify-content: center; align-items: center; font-size: 18px;">&check;</div>
          <div>
            <h4 style="margin: 0; font-size: 15px; color: #0f172a;">Global CDN Availability</h4>
            <small style="color: #64748b;">All edge locations healthy</small>
          </div>
        </div>
        <strong style="font-size: 18px; color: #16a34a;">100.0%</strong>
      </div>
    </div>

    <!-- Section 3: Tag Cluster with Flex Wrap -->
    <div style="display: flex; flex-wrap: wrap; gap: 10px; padding: 18px; background: #f1f5f9; border-radius: 12px;">
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Kubernetes v1.30</span>
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Prometheus Scrape</span>
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Zero Packet Drop</span>
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Multi-AZ Fallback</span>
    </div>
  </main>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Dashboard Flex Header -->
  <header style="display: flex; justify-content: flex-start; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 24px;">
    <div>
      <span style="font-size: 11px; font-weight: 700; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">CLOUD OPERATIONS</span>
      <h1 style="font-size: 24px; color: #0f172a; margin: 4px 0 0 0;">Infrastructure Telemetry</h1>
    </div>
    <div style="display: flex; gap: 8px;">
      <button style="background: #2563eb; color: #ffffff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 13px;">Deploy Node</button>
    </div>
  </header>

  <!-- Section 2: Primary Metrics (Target flex-direction: column) -->
  <main>
    <div style="display: flex; flex-direction: row; justify-content: flex-start; align-items: stretch; gap: 16px; margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 18px 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="width: 44px; height: 44px; background: #eff6ff; color: #2563eb; font-weight: bold; border-radius: 10px; display: flex; justify-content: center; align-items: center; font-size: 18px;">&uarr;</div>
          <div>
            <h4 style="margin: 0; font-size: 15px; color: #0f172a;">API Gateway Throughput</h4>
            <small style="color: #64748b;">Peak queries per second</small>
          </div>
        </div>
        <strong style="font-size: 18px; color: #0f172a;">128,400 QPS</strong>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 18px 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="width: 44px; height: 44px; background: #f0fdf4; color: #16a34a; font-weight: bold; border-radius: 10px; display: flex; justify-content: center; align-items: center; font-size: 18px;">&check;</div>
          <div>
            <h4 style="margin: 0; font-size: 15px; color: #0f172a;">Global CDN Availability</h4>
            <small style="color: #64748b;">All edge locations healthy</small>
          </div>
        </div>
        <strong style="font-size: 18px; color: #16a34a;">100.0%</strong>
      </div>
    </div>

    <!-- Section 3: Tag Cluster with Flex Wrap -->
    <div style="display: flex; flex-wrap: nowrap; gap: 10px; padding: 18px; background: #f1f5f9; border-radius: 12px;">
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Kubernetes v1.30</span>
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Prometheus Scrape</span>
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Zero Packet Drop</span>
      <span style="background: #ffffff; color: #0f172a; font-size: 12px; font-weight: bold; padding: 6px 14px; border-radius: 8px; border: 1px solid #cbd5e1;">Multi-AZ Fallback</span>
    </div>
  </main>
</div>`,
    errors: [
      {
        id: "err-t8-h-in-1",
        line: 3,
        type: "flexbox",
        title: "Header Misalignment `justify-content: flex-start`",
        description: "The header items are clustered together on the left instead of pushed to opposite edges with `justify-content: space-between`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: space-between;'.",
        faultyPattern: 'justify-content: flex-start; align-items: center; border-bottom:',
        fixedReplacement: 'justify-content: space-between; align-items: center; border-bottom:'
      },
      {
        id: "err-t8-h-in-2",
        line: 14,
        type: "flexbox",
        title: "Wrong `flex-direction: row` Instead of `column`",
        description: "User's interview requirement: Target output must be `column`, but faulty code is `row`. Metric cards need to stack vertically.",
        hint: "Change 'flex-direction: row;' to 'flex-direction: column;'.",
        faultyPattern: 'flex-direction: row;',
        fixedReplacement: 'flex-direction: column;'
      },
      {
        id: "err-t8-h-in-3",
        line: 14,
        type: "flexbox",
        title: "Main Axis Off-Center `justify-content: flex-start`",
        description: "Change `justify-content: flex-start;` to `justify-content: center;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: center;'.",
        faultyPattern: 'justify-content: flex-start; align-items: stretch;',
        fixedReplacement: 'justify-content: center; align-items: stretch;'
      },
      {
        id: "err-t8-h-in-4",
        line: 41,
        type: "flexbox",
        title: "Horizontal Tag Blowout with `flex-wrap: nowrap`",
        description: "Tag badges overflow their container unless `flex-wrap: wrap` is applied.",
        hint: "Change 'flex-wrap: nowrap;' to 'flex-wrap: wrap;'.",
        faultyPattern: 'flex-wrap: nowrap;',
        fixedReplacement: 'flex-wrap: wrap;'
      }
    ]
  };
}

function makeT8HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
    <div>
      <span class="text-xs uppercase tracking-widest font-bold text-blue-600">CLOUD OPS</span>
      <h1 class="text-2xl font-black text-slate-900 mt-1">Infrastructure Telemetry</h1>
    </div>
    <button class="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg text-xs">Deploy</button>
  </div>
  <div class="flex flex-col justify-center items-stretch gap-4 mb-6">
    <div class="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
      <span class="text-xs font-bold text-slate-700">API Throughput</span>
      <strong class="text-sm text-slate-900">128k QPS</strong>
    </div>
    <div class="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
      <span class="text-xs font-bold text-slate-700">CDN Health</span>
      <strong class="text-sm text-green-600">100.0%</strong>
    </div>
  </div>
  <div class="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-xl">
    <span class="bg-white border border-slate-200 text-slate-800 text-xs font-bold px-3 py-1 rounded-lg">K8s v1.30</span>
    <span class="bg-white border border-slate-200 text-slate-800 text-xs font-bold px-3 py-1 rounded-lg">Prometheus</span>
  </div>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="flex justify-start items-center border-b border-slate-100 pb-4 mb-6">
    <div>
      <span class="text-xs uppercase tracking-widest font-bold text-blue-600">CLOUD OPS</span>
      <h1 class="text-2xl font-black text-slate-900 mt-1">Infrastructure Telemetry</h1>
    </div>
    <button class="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg text-xs">Deploy</button>
  </div>
  <div class="flex flex-row justify-start items-stretch gap-4 mb-6">
    <div class="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
      <span class="text-xs font-bold text-slate-700">API Throughput</span>
      <strong class="text-sm text-slate-900">128k QPS</strong>
    </div>
    <div class="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
      <span class="text-xs font-bold text-slate-700">CDN Health</span>
      <strong class="text-sm text-green-600">100.0%</strong>
    </div>
  </div>
  <div class="flex flex-nowrap gap-2 p-4 bg-slate-50 rounded-xl">
    <span class="bg-white border border-slate-200 text-slate-800 text-xs font-bold px-3 py-1 rounded-lg">K8s v1.30</span>
    <span class="bg-white border border-slate-200 text-slate-800 text-xs font-bold px-3 py-1 rounded-lg">Prometheus</span>
  </div>
</div>`,
    errors: [
      {
        id: "err-t8-h-tw-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `justify-start`",
        description: "Change `justify-start` to `justify-between`.",
        hint: "Change 'justify-start' to 'justify-between'.",
        faultyPattern: 'justify-start items-center',
        fixedReplacement: 'justify-between items-center'
      },
      {
        id: "err-t8-h-tw-2",
        line: 8,
        type: "flexbox",
        title: "Wrong Class `flex-row` Instead of `flex-col`",
        description: "Change `flex-row` to `flex-col`.",
        hint: "Change 'flex-row' to 'flex-col'.",
        faultyPattern: 'flex-row',
        fixedReplacement: 'flex-col'
      },
      {
        id: "err-t8-h-tw-3",
        line: 8,
        type: "flexbox",
        title: "Wrong Class `justify-start`",
        description: "Change `justify-start` to `justify-center`.",
        hint: "Change 'justify-start' to 'justify-center'.",
        faultyPattern: 'justify-start items-stretch',
        fixedReplacement: 'justify-center items-stretch'
      },
      {
        id: "err-t8-h-tw-4",
        line: 18,
        type: "flexbox",
        title: "Wrong Class `flex-nowrap`",
        description: "Change `flex-nowrap` to `flex-wrap`.",
        hint: "Change 'flex-nowrap' to 'flex-wrap'.",
        faultyPattern: 'flex-nowrap',
        fixedReplacement: 'flex-wrap'
      }
    ]
  };
}
