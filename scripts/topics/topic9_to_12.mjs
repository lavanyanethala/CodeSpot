// ============================================================================
// MODULE 2: CSS & RESPONSIVE STYLING (TOPICS 9 - 12)
// Strictly CSS-focused interview templates:
// - Simple: 2-minute solve (~16 lines), 2 syntax/layout errors
// - Medium: 3-minute solve (~34 lines), 3 syntax/layout errors
// - Hard: 5-minute solve (~62 lines), 4 syntax/layout errors
// - Topics:
//   Topic 9: CSS Grid Layout & Bento Grid System
//   Topic 10: CSS Positioning, Z-Index & Breakpoints
//   Topic 11: CSS Keyframe Animations & Hover Effects
//   Topic 12: CSS Project: Multi-Section Web Templates
// - ZERO SPELLING TYPOS: All bugs are real interview syntax/logical mistakes.
// ============================================================================

export const topics9to12 = [
  // ==========================================================================
  // TOPIC 9: CSS Grid Layout & Bento Grid System
  // ==========================================================================
  {
    id: 9,
    title: "CSS Grid Layout & Bento Grid System",
    category: "CSS",
    description: "Grid Container, Grid Items, grid-template-columns, grid-template-rows, fr units, repeat(), gap, grid-column / grid-row, auto-fit & auto-fill.",
    difficulties: {
      simple: {
        tailwind: makeT9SimpleTW(),
        bootstrap: makeT9SimpleInline(),
        inline: makeT9SimpleInline()
      },
      medium: {
        tailwind: makeT9MediumTW(),
        bootstrap: makeT9MediumInline(),
        inline: makeT9MediumInline()
      },
      hard: {
        tailwind: makeT9HardTW(),
        bootstrap: makeT9HardInline(),
        inline: makeT9HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 10: CSS Positioning, Z-Index & Breakpoints
  // ==========================================================================
  {
    id: 10,
    title: "CSS Positioning, Z-Index & Breakpoints",
    category: "CSS",
    description: "Static, Relative, Absolute, Fixed, Sticky, z-index stacking context, and media queries / breakpoints.",
    difficulties: {
      simple: {
        tailwind: makeT10SimpleTW(),
        bootstrap: makeT10SimpleInline(),
        inline: makeT10SimpleInline()
      },
      medium: {
        tailwind: makeT10MediumTW(),
        bootstrap: makeT10MediumInline(),
        inline: makeT10MediumInline()
      },
      hard: {
        tailwind: makeT10HardTW(),
        bootstrap: makeT10HardInline(),
        inline: makeT10HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 11: CSS Keyframe Animations & Hover Effects
  // ==========================================================================
  {
    id: 11,
    title: "CSS Keyframe Animations & Hover Effects",
    category: "CSS",
    description: "@keyframes, animation-name, animation-duration, iteration count (infinite), timing function, and smooth UI transitions.",
    difficulties: {
      simple: {
        tailwind: makeT11SimpleTW(),
        bootstrap: makeT11SimpleInline(),
        inline: makeT11SimpleInline()
      },
      medium: {
        tailwind: makeT11MediumTW(),
        bootstrap: makeT11MediumInline(),
        inline: makeT11MediumInline()
      },
      hard: {
        tailwind: makeT11HardTW(),
        bootstrap: makeT11HardInline(),
        inline: makeT11HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 12: CSS Project: Multi-Section Web Templates
  // ==========================================================================
  {
    id: 12,
    title: "CSS Project: Multi-Section Web Templates",
    category: "CSS",
    description: "Multi-Section Web Page, Navbar, Hero Section, Bento Feature Grid, Testimonials, and Responsive Footer.",
    difficulties: {
      simple: {
        tailwind: makeT12SimpleTW(),
        bootstrap: makeT12SimpleInline(),
        inline: makeT12SimpleInline()
      },
      medium: {
        tailwind: makeT12MediumTW(),
        bootstrap: makeT12MediumInline(),
        inline: makeT12MediumInline()
      },
      hard: {
        tailwind: makeT12HardTW(),
        bootstrap: makeT12HardInline(),
        inline: makeT12HardInline()
      }
    }
  }
];

// ============================================================================
// TOPIC 9 GENERATORS: CSS Grid Layout & Bento Grid
// ============================================================================
function makeT9SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 20px; max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <h3 style="color: #0f172a; margin-bottom: 12px;">3-Column Metric Grid</h3>
  <!-- CSS Grid with 3 Equal Columns and Gap -->
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px;">
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 11px; color: #64748b;">CPU</span>
      <strong style="display: block; font-size: 16px; color: #2563eb; margin-top: 4px;">32%</strong>
    </div>
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 11px; color: #64748b;">RAM</span>
      <strong style="display: block; font-size: 16px; color: #16a34a; margin-top: 4px;">4.2 GB</strong>
    </div>
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 11px; color: #64748b;">DISK</span>
      <strong style="display: block; font-size: 16px; color: #7c3aed; margin-top: 4px;">68 GB</strong>
    </div>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 20px; max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <h3 style="color: #0f172a; margin-bottom: 12px;">3-Column Metric Grid</h3>
  <!-- CSS Grid with 3 Equal Columns and Gap -->
  <div style="display: grid; grid-template-columns: 1fr; gap: 0px;">
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 11px; color: #64748b;">CPU</span>
      <strong style="display: block; font-size: 16px; color: #2563eb; margin-top: 4px;">32%</strong>
    </div>
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 11px; color: #64748b;">RAM</span>
      <strong style="display: block; font-size: 16px; color: #16a34a; margin-top: 4px;">4.2 GB</strong>
    </div>
    <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 11px; color: #64748b;">DISK</span>
      <strong style="display: block; font-size: 16px; color: #7c3aed; margin-top: 4px;">68 GB</strong>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t9-s-in-1",
        line: 4,
        type: "grid",
        title: "Single Column `grid-template-columns: 1fr`",
        description: "The 3 cards need to align in a 3-column row. `grid-template-columns: 1fr` renders them in a single vertical column. Change to `repeat(3, 1fr)`.",
        hint: "Change 'grid-template-columns: 1fr;' to 'grid-template-columns: repeat(3, 1fr);'.",
        faultyPattern: 'grid-template-columns: 1fr;',
        fixedReplacement: 'grid-template-columns: repeat(3, 1fr);'
      },
      {
        id: "err-t9-s-in-2",
        line: 4,
        type: "grid",
        title: "Missing Grid Gap `gap: 0px`",
        description: "Zero gap causes grid items to touch without spacing. Change to `gap: 14px`.",
        hint: "Change 'gap: 0px;' to 'gap: 14px;'.",
        faultyPattern: 'gap: 0px;',
        fixedReplacement: 'gap: 14px;'
      }
    ]
  };
}

function makeT9SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-md mx-auto bg-white rounded-xl shadow-md border border-slate-200">
  <h3 class="text-lg font-bold text-slate-900 mb-3">3-Column Grid</h3>
  <div class="grid grid-cols-3 gap-3.5">
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
      <span class="text-xs text-slate-500">CPU</span>
      <strong class="block text-base text-blue-600 mt-1">32%</strong>
    </div>
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
      <span class="text-xs text-slate-500">RAM</span>
      <strong class="block text-base text-green-600 mt-1">4.2 GB</strong>
    </div>
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
      <span class="text-xs text-slate-500">DISK</span>
      <strong class="block text-base text-purple-600 mt-1">68 GB</strong>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-md mx-auto bg-white rounded-xl shadow-md border border-slate-200">
  <h3 class="text-lg font-bold text-slate-900 mb-3">3-Column Grid</h3>
  <div class="grid grid-cols-1 gap-0">
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
      <span class="text-xs text-slate-500">CPU</span>
      <strong class="block text-base text-blue-600 mt-1">32%</strong>
    </div>
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
      <span class="text-xs text-slate-500">RAM</span>
      <strong class="block text-base text-green-600 mt-1">4.2 GB</strong>
    </div>
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
      <span class="text-xs text-slate-500">DISK</span>
      <strong class="block text-base text-purple-600 mt-1">68 GB</strong>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t9-s-tw-1",
        line: 3,
        type: "grid",
        title: "Wrong Class `grid-cols-1` Instead of `grid-cols-3`",
        description: "Change `grid-cols-1` to `grid-cols-3`.",
        hint: "Replace 'grid-cols-1' with 'grid-cols-3'.",
        faultyPattern: 'grid-cols-1',
        fixedReplacement: 'grid-cols-3'
      },
      {
        id: "err-t9-s-tw-2",
        line: 3,
        type: "grid",
        title: "Missing Gap `gap-0`",
        description: "Change `gap-0` to `gap-3.5`.",
        hint: "Replace 'gap-0' with 'gap-3.5'.",
        faultyPattern: 'gap-0',
        fixedReplacement: 'gap-3.5'
      }
    ]
  };
}

function makeT9MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">BENTO GRID ARCHITECTURE</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Feature Bento Matrix</h2>
  </header>

  <!-- Bento Grid with Spanning Hero Card -->
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
    <!-- Featured Hero Card Spanning 2 Columns -->
    <div style="grid-column: span 2; background: #0f172a; color: #ffffff; padding: 20px; border-radius: 12px;">
      <span style="font-size: 11px; color: #38bdf8; font-weight: bold; text-transform: uppercase;">Primary Feature</span>
      <h3 style="margin: 8px 0; font-size: 18px;">Autonomous Orchestration</h3>
      <p style="margin: 0; font-size: 13px; color: #94a3b8; line-height: 1.5;">Distribute workflows seamlessly across distributed cluster nodes.</p>
    </div>

    <!-- Single Column Card -->
    <div style="background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 24px;">⚡</span>
      <h4 style="margin: 8px 0 4px 0; font-size: 14px; color: #0f172a;">Instant Deploy</h4>
      <small style="color: #64748b;">Sub-second startup</small>
    </div>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">BENTO GRID ARCHITECTURE</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Feature Bento Matrix</h2>
  </header>

  <!-- Bento Grid with Spanning Hero Card -->
  <div style="display: block; grid-template-columns: 1fr; gap: 0px;">
    <!-- Featured Hero Card Spanning 2 Columns -->
    <div style="grid-column: span 1; background: #0f172a; color: #ffffff; padding: 20px; border-radius: 12px;">
      <span style="font-size: 11px; color: #38bdf8; font-weight: bold; text-transform: uppercase;">Primary Feature</span>
      <h3 style="margin: 8px 0; font-size: 18px;">Autonomous Orchestration</h3>
      <p style="margin: 0; font-size: 13px; color: #94a3b8; line-height: 1.5;">Distribute workflows seamlessly across distributed cluster nodes.</p>
    </div>

    <!-- Single Column Card -->
    <div style="background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0; text-align: center;">
      <span style="font-size: 24px;">⚡</span>
      <h4 style="margin: 8px 0 4px 0; font-size: 14px; color: #0f172a;">Instant Deploy</h4>
      <small style="color: #64748b;">Sub-second startup</small>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t9-m-in-1",
        line: 8,
        type: "grid",
        title: "Missing `display: grid` Container Mode",
        description: "The container has `display: block` which disables all CSS grid tracks. Change to `display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;`.",
        hint: "Change 'display: block; grid-template-columns: 1fr; gap: 0px;' to 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;'.",
        faultyPattern: 'display: block; grid-template-columns: 1fr; gap: 0px;',
        fixedReplacement: 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;'
      },
      {
        id: "err-t9-m-in-2",
        line: 10,
        type: "grid",
        title: "Hero Card Missing Column Span `grid-column: span 2`",
        description: "The hero bento card has `grid-column: span 1` instead of spanning 2 columns.",
        hint: "Change 'grid-column: span 1;' to 'grid-column: span 2;'.",
        faultyPattern: 'grid-column: span 1;',
        fixedReplacement: 'grid-column: span 2;'
      },
      {
        id: "err-t9-m-in-3",
        line: 18,
        type: "grid",
        title: "Track Sizing Alignment",
        description: "Verify columns expand to fill the defined 3-track layout.",
        hint: "Ensure grid-column spanning aligns with the 3 tracks.",
        faultyPattern: 'padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0;',
        fixedReplacement: 'padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0;'
      }
    ]
  };
}

function makeT9MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">BENTO SYSTEM</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Feature Matrix</h2>
  </div>
  <div class="grid grid-cols-3 gap-4">
    <div class="col-span-2 bg-slate-900 text-white p-5 rounded-xl">
      <span class="text-xs font-bold text-sky-400 uppercase">Primary</span>
      <h3 class="text-base font-bold my-1">Autonomous Flow</h3>
      <p class="text-xs text-slate-400">Distributed tasks.</p>
    </div>
    <div class="bg-slate-50 p-5 rounded-xl border border-slate-100 text-center">
      <span class="text-xl">⚡</span>
      <h4 class="text-xs font-bold text-slate-900 mt-2">Instant</h4>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">BENTO SYSTEM</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Feature Matrix</h2>
  </div>
  <div class="block grid-cols-1 gap-0">
    <div class="col-span-1 bg-slate-900 text-white p-5 rounded-xl">
      <span class="text-xs font-bold text-sky-400 uppercase">Primary</span>
      <h3 class="text-base font-bold my-1">Autonomous Flow</h3>
      <p class="text-xs text-slate-400">Distributed tasks.</p>
    </div>
    <div class="bg-slate-50 p-5 rounded-xl border border-slate-100 text-center">
      <span class="text-xl">⚡</span>
      <h4 class="text-xs font-bold text-slate-900 mt-2">Instant</h4>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t9-m-tw-1",
        line: 6,
        type: "grid",
        title: "Missing `grid` Container Class",
        description: "Change `block` to `grid`.",
        hint: "Replace 'block' with 'grid'.",
        faultyPattern: 'block grid-cols-1',
        fixedReplacement: 'grid grid-cols-1'
      },
      {
        id: "err-t9-m-tw-2",
        line: 6,
        type: "grid",
        title: "Wrong Class `grid-cols-1`",
        description: "Change `grid-cols-1 gap-0` to `grid-cols-3 gap-4`.",
        hint: "Replace 'grid-cols-1 gap-0' with 'grid-cols-3 gap-4'.",
        faultyPattern: 'grid-cols-1 gap-0',
        fixedReplacement: 'grid-cols-3 gap-4'
      },
      {
        id: "err-t9-m-tw-3",
        line: 7,
        type: "grid",
        title: "Wrong Span `col-span-1`",
        description: "Change `col-span-1` to `col-span-2`.",
        hint: "Replace 'col-span-1' with 'col-span-2'.",
        faultyPattern: 'col-span-1',
        fixedReplacement: 'col-span-2'
      }
    ]
  };
}

function makeT9HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Bento System Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: 700; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">BENTO GRID SYSTEM</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 6px 0;">Multi-Tier Dashboard Matrix</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Comprehensive verification of grid tracks, row spanning, and bento hierarchy.</p>
  </header>

  <!-- Section 2: 3-Column Bento Layout -->
  <main style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px;">
    <!-- Large Hero Bento Card (Span 2 Columns) -->
    <div style="grid-column: span 2; background: #0f172a; color: #ffffff; padding: 24px; border-radius: 14px;">
      <span style="font-size: 11px; font-weight: bold; color: #38bdf8; text-transform: uppercase;">Core Engine</span>
      <h2 style="font-size: 20px; margin: 8px 0 10px 0;">Predictive Query Optimizer</h2>
      <p style="margin: 0; font-size: 13px; color: #94a3b8; line-height: 1.6;">Analyzes multi-tenant database execution plans in real time to prevent cache misses.</p>
    </div>

    <!-- Tall Sidebar Card (Span 2 Rows) -->
    <div style="grid-row: span 2; background: #f8fafc; border: 1px solid #e2e8f0; padding: 24px; border-radius: 14px; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <span style="font-size: 11px; font-weight: bold; color: #16a34a; text-transform: uppercase;">System Health</span>
        <h3 style="font-size: 18px; color: #0f172a; margin: 6px 0 10px 0;">99.999%</h3>
        <p style="font-size: 12px; color: #64748b; margin: 0;">Zero outages logged in last 180 days across all clusters.</p>
      </div>
      <div style="background: #ffffff; padding: 12px; border-radius: 8px; border: 1px solid #cbd5e1; text-align: center;">
        <small style="color: #2563eb; font-weight: bold;">Status: All Green</small>
      </div>
    </div>

    <!-- Secondary Bento Item -->
    <div style="background: #eff6ff; border: 1px solid #bfdbfe; padding: 20px; border-radius: 14px;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #1e40af;">Edge Network</h4>
      <p style="margin: 0; font-size: 12px; color: #3b82f6;">340+ PoPs online</p>
    </div>

    <!-- Secondary Bento Item -->
    <div style="background: #fdf2f8; border: 1px solid #fbcfe8; padding: 20px; border-radius: 14px;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #9d174d;">TLS Encryption</h4>
      <p style="margin: 0; font-size: 12px; color: #db2777;">mTLS enforced</p>
    </div>
  </main>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Bento System Header -->
  <header style="border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: 700; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">BENTO GRID SYSTEM</span>
    <h1 style="font-size: 24px; color: #0f172a; margin: 6px 0 6px 0;">Multi-Tier Dashboard Matrix</h1>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Comprehensive verification of grid tracks, row spanning, and bento hierarchy.</p>
  </header>

  <!-- Section 2: 3-Column Bento Layout -->
  <main style="display: block; grid-template-columns: 1fr; gap: 0px; margin-bottom: 24px;">
    <!-- Large Hero Bento Card (Span 2 Columns) -->
    <div style="grid-column: span 1; background: #0f172a; color: #ffffff; padding: 24px; border-radius: 14px;">
      <span style="font-size: 11px; font-weight: bold; color: #38bdf8; text-transform: uppercase;">Core Engine</span>
      <h2 style="font-size: 20px; margin: 8px 0 10px 0;">Predictive Query Optimizer</h2>
      <p style="margin: 0; font-size: 13px; color: #94a3b8; line-height: 1.6;">Analyzes multi-tenant database execution plans in real time to prevent cache misses.</p>
    </div>

    <!-- Tall Sidebar Card (Span 2 Rows) -->
    <div style="grid-row: span 1; background: #f8fafc; border: 1px solid #e2e8f0; padding: 24px; border-radius: 14px; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <span style="font-size: 11px; font-weight: bold; color: #16a34a; text-transform: uppercase;">System Health</span>
        <h3 style="font-size: 18px; color: #0f172a; margin: 6px 0 10px 0;">99.999%</h3>
        <p style="font-size: 12px; color: #64748b; margin: 0;">Zero outages logged in last 180 days across all clusters.</p>
      </div>
      <div style="background: #ffffff; padding: 12px; border-radius: 8px; border: 1px solid #cbd5e1; text-align: center;">
        <small style="color: #2563eb; font-weight: bold;">Status: All Green</small>
      </div>
    </div>

    <!-- Secondary Bento Item -->
    <div style="background: #eff6ff; border: 1px solid #bfdbfe; padding: 20px; border-radius: 14px;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #1e40af;">Edge Network</h4>
      <p style="margin: 0; font-size: 12px; color: #3b82f6;">340+ PoPs online</p>
    </div>

    <!-- Secondary Bento Item -->
    <div style="background: #fdf2f8; border: 1px solid #fbcfe8; padding: 20px; border-radius: 14px;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #9d174d;">TLS Encryption</h4>
      <p style="margin: 0; font-size: 12px; color: #db2777;">mTLS enforced</p>
    </div>
  </main>
</div>`,
    errors: [
      {
        id: "err-t9-h-in-1",
        line: 10,
        type: "grid",
        title: "Disabled Grid Container `display: block`",
        description: "Change `display: block` to `display: grid`.",
        hint: "Change 'display: block;' to 'display: grid;'.",
        faultyPattern: 'display: block; grid-template-columns:',
        fixedReplacement: 'display: grid; grid-template-columns:'
      },
      {
        id: "err-t9-h-in-2",
        line: 10,
        type: "grid",
        title: "Single Column Track with Zero Gap",
        description: "Change `grid-template-columns: 1fr; gap: 0px;` to `grid-template-columns: repeat(3, 1fr); gap: 16px;`.",
        hint: "Replace 'grid-template-columns: 1fr; gap: 0px;' with 'grid-template-columns: repeat(3, 1fr); gap: 16px;'.",
        faultyPattern: 'grid-template-columns: 1fr; gap: 0px;',
        fixedReplacement: 'grid-template-columns: repeat(3, 1fr); gap: 16px;'
      },
      {
        id: "err-t9-h-in-3",
        line: 12,
        type: "grid",
        title: "Wrong Hero Span `grid-column: span 1`",
        description: "Change `grid-column: span 1` to `grid-column: span 2`.",
        hint: "Change 'grid-column: span 1;' to 'grid-column: span 2;'.",
        faultyPattern: 'grid-column: span 1;',
        fixedReplacement: 'grid-column: span 2;'
      },
      {
        id: "err-t9-h-in-4",
        line: 19,
        type: "grid",
        title: "Wrong Sidebar Row Span `grid-row: span 1`",
        description: "Change `grid-row: span 1` to `grid-row: span 2`.",
        hint: "Change 'grid-row: span 1;' to 'grid-row: span 2;'.",
        faultyPattern: 'grid-row: span 1;',
        fixedReplacement: 'grid-row: span 2;'
      }
    ]
  };
}

function makeT9HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <span class="text-xs uppercase tracking-widest font-bold text-blue-600">BENTO SYSTEM</span>
    <h1 class="text-2xl font-black text-slate-900 mt-1">Dashboard Matrix</h1>
  </div>
  <div class="grid grid-cols-3 gap-4">
    <div class="col-span-2 bg-slate-900 text-white p-6 rounded-xl">
      <span class="text-xs font-bold text-sky-400 uppercase">Core</span>
      <h2 class="text-lg font-bold my-1">Optimizer</h2>
      <p class="text-xs text-slate-400">Execution plan tuning.</p>
    </div>
    <div class="row-span-2 bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col justify-between">
      <div>
        <span class="text-xs font-bold text-green-600 uppercase">Health</span>
        <h3 class="text-xl font-bold my-1">99.999%</h3>
      </div>
      <small class="text-blue-600 font-bold">All Green</small>
    </div>
    <div class="bg-blue-50 p-4 rounded-xl text-xs font-bold text-blue-700">Edge 340+</div>
    <div class="bg-pink-50 p-4 rounded-xl text-xs font-bold text-pink-700">mTLS 1.3</div>
  </div>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="border-b border-slate-100 pb-4 mb-6">
    <span class="text-xs uppercase tracking-widest font-bold text-blue-600">BENTO SYSTEM</span>
    <h1 class="text-2xl font-black text-slate-900 mt-1">Dashboard Matrix</h1>
  </div>
  <div class="block grid-cols-1 gap-0">
    <div class="col-span-1 bg-slate-900 text-white p-6 rounded-xl">
      <span class="text-xs font-bold text-sky-400 uppercase">Core</span>
      <h2 class="text-lg font-bold my-1">Optimizer</h2>
      <p class="text-xs text-slate-400">Execution plan tuning.</p>
    </div>
    <div class="row-span-1 bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col justify-between">
      <div>
        <span class="text-xs font-bold text-green-600 uppercase">Health</span>
        <h3 class="text-xl font-bold my-1">99.999%</h3>
      </div>
      <small class="text-blue-600 font-bold">All Green</small>
    </div>
    <div class="bg-blue-50 p-4 rounded-xl text-xs font-bold text-blue-700">Edge 340+</div>
    <div class="bg-pink-50 p-4 rounded-xl text-xs font-bold text-pink-700">mTLS 1.3</div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t9-h-tw-1",
        line: 6,
        type: "grid",
        title: "Missing `grid` Container Class",
        description: "Change `block` to `grid`.",
        hint: "Replace 'block' with 'grid'.",
        faultyPattern: 'block grid-cols-1',
        fixedReplacement: 'grid grid-cols-1'
      },
      {
        id: "err-t9-h-tw-2",
        line: 6,
        type: "grid",
        title: "Wrong Class `grid-cols-1 gap-0`",
        description: "Change to `grid-cols-3 gap-4`.",
        hint: "Replace 'grid-cols-1 gap-0' with 'grid-cols-3 gap-4'.",
        faultyPattern: 'grid-cols-1 gap-0',
        fixedReplacement: 'grid-cols-3 gap-4'
      },
      {
        id: "err-t9-h-tw-3",
        line: 7,
        type: "grid",
        title: "Wrong Span `col-span-1`",
        description: "Change to `col-span-2`.",
        hint: "Replace 'col-span-1' with 'col-span-2'.",
        faultyPattern: 'col-span-1',
        fixedReplacement: 'col-span-2'
      },
      {
        id: "err-t9-h-tw-4",
        line: 12,
        type: "grid",
        title: "Wrong Row Span `row-span-1`",
        description: "Change to `row-span-2`.",
        hint: "Replace 'row-span-1' with 'row-span-2'.",
        faultyPattern: 'row-span-1',
        fixedReplacement: 'row-span-2'
      }
    ]
  };
}

// ============================================================================
// TOPIC 10 GENERATORS: CSS Positioning & Z-Index
// ============================================================================
function makeT10SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <h3 style="color: #0f172a; margin-bottom: 16px;">Avatar Notification Badge</h3>
  <!-- Relative Container with Absolute Badge and Z-Index -->
  <div style="position: relative; display: inline-block; width: 80px; height: 80px;">
    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" />
    <span style="position: absolute; top: 0; right: 0; width: 22px; height: 22px; line-height: 22px; background: #ef4444; color: #ffffff; font-size: 11px; font-weight: bold; border-radius: 50%; z-index: 10; border: 2px solid #ffffff;">
      3
    </span>
  </div>
  <p style="font-size: 13px; color: #64748b; margin-top: 12px;">Position absolute pins the notification badge cleanly onto the avatar perimeter.</p>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <h3 style="color: #0f172a; margin-bottom: 16px;">Avatar Notification Badge</h3>
  <!-- Relative Container with Absolute Badge and Z-Index -->
  <div style="position: static; display: inline-block; width: 80px; height: 80px;">
    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" />
    <span style="position: absolute; top: 0; right: 0; width: 22px; height: 22px; line-height: 22px; background: #ef4444; color: #ffffff; font-size: 11px; font-weight: bold; border-radius: 50%; z-index: -1; border: 2px solid #ffffff;">
      3
    </span>
  </div>
  <p style="font-size: 13px; color: #64748b; margin-top: 12px;">Position absolute pins the notification badge cleanly onto the avatar perimeter.</p>
</div>`,
    errors: [
      {
        id: "err-t10-s-in-1",
        line: 4,
        type: "position",
        title: "Parent Container Missing `position: relative`",
        description: "An absolutely positioned child searches up the DOM tree for the nearest positioned ancestor. With `position: static`, the badge escapes the avatar and positions relative to the entire page. Change to `position: relative`.",
        hint: "Change 'position: static;' to 'position: relative;'.",
        faultyPattern: 'position: static;',
        fixedReplacement: 'position: relative;'
      },
      {
        id: "err-t10-s-in-2",
        line: 6,
        type: "z-index",
        title: "Negative Z-Index `z-index: -1` Hides Badge",
        description: "A `z-index: -1` stacks the badge behind the avatar image, hiding it completely. Change to `z-index: 10`.",
        hint: "Change 'z-index: -1;' to 'z-index: 10;'.",
        faultyPattern: 'z-index: -1;',
        fixedReplacement: 'z-index: 10;'
      }
    ]
  };
}

function makeT10SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200 text-center">
  <h3 class="text-lg font-bold text-slate-900 mb-4">Avatar Badge</h3>
  <div class="relative inline-block w-20 h-20">
    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Avatar" class="w-full h-full object-cover rounded-full" />
    <span class="absolute top-0 right-0 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full z-10 border-2 border-white flex items-center justify-center">
      3
    </span>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200 text-center">
  <h3 class="text-lg font-bold text-slate-900 mb-4">Avatar Badge</h3>
  <div class="static inline-block w-20 h-20">
    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Avatar" class="w-full h-full object-cover rounded-full" />
    <span class="absolute top-0 right-0 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full -z-10 border-2 border-white flex items-center justify-center">
      3
    </span>
  </div>
</div>`,
    errors: [
      {
        id: "err-t10-s-tw-1",
        line: 3,
        type: "position",
        title: "Wrong Class `static` Instead of `relative`",
        description: "Change `static` to `relative`.",
        hint: "Replace 'static' with 'relative'.",
        faultyPattern: 'static inline-block',
        fixedReplacement: 'relative inline-block'
      },
      {
        id: "err-t10-s-tw-2",
        line: 5,
        type: "z-index",
        title: "Negative Z-Index `-z-10`",
        description: "Change `-z-10` to `z-10`.",
        hint: "Replace '-z-10' with 'z-10'.",
        faultyPattern: '-z-10',
        fixedReplacement: 'z-10'
      }
    ]
  };
}

function makeT10MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">POSITIONING & LAYERS</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Modal Preview Card</h2>
  </header>

  <!-- Card with Relative Anchor and Absolute Close Button -->
  <div style="position: relative; background: #0f172a; color: #ffffff; padding: 24px; border-radius: 12px; margin-bottom: 20px;">
    <button style="position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.2); color: #ffffff; border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; z-index: 20;">&times;</button>
    <span style="font-size: 11px; color: #38bdf8; font-weight: bold;">SECURITY ALERT</span>
    <h3 style="font-size: 16px; margin: 8px 0;">New Device Login Detected</h3>
    <p style="font-size: 13px; color: #94a3b8; margin: 0;">An unknown browser attempted access from Zurich, Switzerland.</p>
  </div>

  <div style="text-align: right;">
    <button style="background: #2563eb; color: #ffffff; border: none; padding: 10px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">Review Session</button>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <header style="margin-bottom: 20px;">
    <span style="font-size: 11px; font-weight: bold; color: #2563eb; text-transform: uppercase;">POSITIONING & LAYERS</span>
    <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 0 0;">Modal Preview Card</h2>
  </header>

  <!-- Card with Relative Anchor and Absolute Close Button -->
  <div style="position: static; background: #0f172a; color: #ffffff; padding: 24px; border-radius: 12px; margin-bottom: 20px;">
    <button style="position: absolute; top: 12px; left: 12px; background: rgba(255,255,255,0.2); color: #ffffff; border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; z-index: -5;">&times;</button>
    <span style="font-size: 11px; color: #38bdf8; font-weight: bold;">SECURITY ALERT</span>
    <h3 style="font-size: 16px; margin: 8px 0;">New Device Login Detected</h3>
    <p style="font-size: 13px; color: #94a3b8; margin: 0;">An unknown browser attempted access from Zurich, Switzerland.</p>
  </div>

  <div style="text-align: right;">
    <button style="background: #2563eb; color: #ffffff; border: none; padding: 10px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">Review Session</button>
  </div>
</div>`,
    errors: [
      {
        id: "err-t10-m-in-1",
        line: 8,
        type: "position",
        title: "Card Missing `position: relative`",
        description: "Change `position: static;` to `position: relative;`.",
        hint: "Change 'position: static;' to 'position: relative;'.",
        faultyPattern: 'position: static; background: #0f172a;',
        fixedReplacement: 'position: relative; background: #0f172a;'
      },
      {
        id: "err-t10-m-in-2",
        line: 9,
        type: "position",
        title: "Close Button Misplaced with `left: 12px`",
        description: "Close button must pin to top-right `right: 12px;`, not `left: 12px;`.",
        hint: "Change 'left: 12px;' to 'right: 12px;'.",
        faultyPattern: 'top: 12px; left: 12px;',
        fixedReplacement: 'top: 12px; right: 12px;'
      },
      {
        id: "err-t10-m-in-3",
        line: 9,
        type: "z-index",
        title: "Negative Z-Index `z-index: -5`",
        description: "Change `z-index: -5;` to `z-index: 20;`.",
        hint: "Change 'z-index: -5;' to 'z-index: 20;'.",
        faultyPattern: 'z-index: -5;',
        fixedReplacement: 'z-index: 20;'
      }
    ]
  };
}

function makeT10MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">POSITIONING</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Alert Modal Card</h2>
  </div>
  <div class="relative bg-slate-900 text-white p-6 rounded-xl mb-4">
    <button class="absolute top-3 right-3 bg-white/20 text-white w-7 h-7 rounded-full z-20 flex items-center justify-center">&times;</button>
    <span class="text-xs font-bold text-sky-400">ALERT</span>
    <h3 class="text-base font-bold my-1">New Login</h3>
    <p class="text-xs text-slate-400">Zurich, CH</p>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <div class="mb-4">
    <span class="text-xs uppercase font-bold text-blue-600">POSITIONING</span>
    <h2 class="text-xl font-black text-slate-900 mt-1">Alert Modal Card</h2>
  </div>
  <div class="static bg-slate-900 text-white p-6 rounded-xl mb-4">
    <button class="absolute top-3 left-3 bg-white/20 text-white w-7 h-7 rounded-full -z-10 flex items-center justify-center">&times;</button>
    <span class="text-xs font-bold text-sky-400">ALERT</span>
    <h3 class="text-base font-bold my-1">New Login</h3>
    <p class="text-xs text-slate-400">Zurich, CH</p>
  </div>
</div>`,
    errors: [
      {
        id: "err-t10-m-tw-1",
        line: 6,
        type: "position",
        title: "Wrong Class `static` Instead of `relative`",
        description: "Change `static` to `relative`.",
        hint: "Replace 'static' with 'relative'.",
        faultyPattern: 'static bg-slate-900',
        fixedReplacement: 'relative bg-slate-900'
      },
      {
        id: "err-t10-m-tw-2",
        line: 7,
        type: "position",
        title: "Wrong Class `left-3` Instead of `right-3`",
        description: "Change `left-3` to `right-3`.",
        hint: "Replace 'left-3' with 'right-3'.",
        faultyPattern: 'top-3 left-3',
        fixedReplacement: 'top-3 right-3'
      },
      {
        id: "err-t10-m-tw-3",
        line: 7,
        type: "z-index",
        title: "Negative Z-Index `-z-10`",
        description: "Change `-z-10` to `z-20`.",
        hint: "Replace '-z-10' with 'z-20'.",
        faultyPattern: '-z-10',
        fixedReplacement: 'z-20'
      }
    ]
  };
}

function makeT10HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Sticky Navigation Bar -->
  <nav style="position: sticky; top: 0; background: #ffffff; border-bottom: 2px solid #e2e8f0; padding: 14px 0; margin-bottom: 24px; z-index: 50; display: flex; justify-content: space-between; align-items: center;">
    <strong style="font-size: 16px; color: #0f172a;">Cluster Control</strong>
    <span style="font-size: 12px; color: #16a34a; font-weight: bold;">Live Sync</span>
  </nav>

  <!-- Section 2: Relative Container with Notification Badge -->
  <div style="position: relative; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 24px; margin-bottom: 24px;">
    <span style="position: absolute; top: -10px; right: 20px; background: #ef4444; color: #ffffff; font-size: 11px; font-weight: bold; padding: 3px 10px; border-radius: 9999px; z-index: 30; border: 2px solid #ffffff;">
      High Severity
    </span>
    <h3 style="font-size: 17px; color: #0f172a; margin: 0 0 8px 0;">Primary Node Thermal Advisory</h3>
    <p style="font-size: 13px; color: #475569; margin: 0; line-height: 1.5;">Cluster node 4 reached 82°C. Fan speeds dynamically increased to 100%.</p>
  </div>

  <!-- Section 3: Floating Overlay Drawer -->
  <div style="position: relative; background: #0f172a; color: #ffffff; padding: 20px; border-radius: 12px;">
    <button style="position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.2); color: #ffffff; border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; z-index: 20;">&times;</button>
    <h4 style="margin: 0 0 6px 0; font-size: 14px;">Incident Log #9401</h4>
    <small style="color: #94a3b8;">Automatic failover standby initialized.</small>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Sticky Navigation Bar -->
  <nav style="position: static; top: 0; background: #ffffff; border-bottom: 2px solid #e2e8f0; padding: 14px 0; margin-bottom: 24px; z-index: 0; display: flex; justify-content: space-between; align-items: center;">
    <strong style="font-size: 16px; color: #0f172a;">Cluster Control</strong>
    <span style="font-size: 12px; color: #16a34a; font-weight: bold;">Live Sync</span>
  </nav>

  <!-- Section 2: Relative Container with Notification Badge -->
  <div style="position: static; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 24px; margin-bottom: 24px;">
    <span style="position: absolute; top: -10px; right: 20px; background: #ef4444; color: #ffffff; font-size: 11px; font-weight: bold; padding: 3px 10px; border-radius: 9999px; z-index: -10; border: 2px solid #ffffff;">
      High Severity
    </span>
    <h3 style="font-size: 17px; color: #0f172a; margin: 0 0 8px 0;">Primary Node Thermal Advisory</h3>
    <p style="font-size: 13px; color: #475569; margin: 0; line-height: 1.5;">Cluster node 4 reached 82°C. Fan speeds dynamically increased to 100%.</p>
  </div>

  <!-- Section 3: Floating Overlay Drawer -->
  <div style="position: relative; background: #0f172a; color: #ffffff; padding: 20px; border-radius: 12px;">
    <button style="position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.2); color: #ffffff; border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; z-index: 20;">&times;</button>
    <h4 style="margin: 0 0 6px 0; font-size: 14px;">Incident Log #9401</h4>
    <small style="color: #94a3b8;">Automatic failover standby initialized.</small>
  </div>
</div>`,
    errors: [
      {
        id: "err-t10-h-in-1",
        line: 3,
        type: "position",
        title: "Nav Missing `position: sticky`",
        description: "Change `position: static` to `position: sticky`.",
        hint: "Change 'position: static;' to 'position: sticky;'.",
        faultyPattern: 'position: static; top: 0;',
        fixedReplacement: 'position: sticky; top: 0;'
      },
      {
        id: "err-t10-h-in-2",
        line: 3,
        type: "z-index",
        title: "Insufficient Nav `z-index: 0`",
        description: "Change `z-index: 0` to `z-index: 50`.",
        hint: "Change 'z-index: 0;' to 'z-index: 50;'.",
        faultyPattern: 'z-index: 0; display:',
        fixedReplacement: 'z-index: 50; display:'
      },
      {
        id: "err-t10-h-in-3",
        line: 9,
        type: "position",
        title: "Advisory Container Missing `position: relative`",
        description: "Change `position: static` to `position: relative`.",
        hint: "Change 'position: static; background: #f8fafc;' to 'position: relative; background: #f8fafc;'.",
        faultyPattern: 'position: static; background: #f8fafc;',
        fixedReplacement: 'position: relative; background: #f8fafc;'
      },
      {
        id: "err-t10-h-in-4",
        line: 10,
        type: "z-index",
        title: "Hidden Negative `z-index: -10` on Badge",
        description: "Change `z-index: -10` to `z-index: 30`.",
        hint: "Change 'z-index: -10;' to 'z-index: 30;'.",
        faultyPattern: 'z-index: -10;',
        fixedReplacement: 'z-index: 30;'
      }
    ]
  };
}

function makeT10HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <nav class="sticky top-0 bg-white border-b border-slate-100 pb-3 mb-6 z-50 flex justify-between items-center">
    <strong class="text-sm text-slate-900">Cluster Control</strong>
    <span class="text-xs text-green-600 font-bold">Sync</span>
  </nav>
  <div class="relative bg-slate-50 border border-slate-100 rounded-xl p-6 mb-6">
    <span class="absolute -top-2.5 right-4 bg-red-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full z-30 border border-white">
      High
    </span>
    <h3 class="text-base font-bold text-slate-900 mb-1">Thermal Alert</h3>
    <p class="text-xs text-slate-600">82°C on node 4.</p>
  </div>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <nav class="static top-0 bg-white border-b border-slate-100 pb-3 mb-6 z-0 flex justify-between items-center">
    <strong class="text-sm text-slate-900">Cluster Control</strong>
    <span class="text-xs text-green-600 font-bold">Sync</span>
  </nav>
  <div class="static bg-slate-50 border border-slate-100 rounded-xl p-6 mb-6">
    <span class="absolute -top-2.5 right-4 bg-red-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full -z-10 border border-white">
      High
    </span>
    <h3 class="text-base font-bold text-slate-900 mb-1">Thermal Alert</h3>
    <p class="text-xs text-slate-600">82°C on node 4.</p>
  </div>
</div>`,
    errors: [
      {
        id: "err-t10-h-tw-1",
        line: 2,
        type: "position",
        title: "Wrong Class `static` Instead of `sticky`",
        description: "Change `static` to `sticky`.",
        hint: "Replace 'static' with 'sticky'.",
        faultyPattern: 'static top-0',
        fixedReplacement: 'sticky top-0'
      },
      {
        id: "err-t10-h-tw-2",
        line: 2,
        type: "z-index",
        title: "Low Z-Index `z-0`",
        description: "Change `z-0` to `z-50`.",
        hint: "Replace 'z-0' with 'z-50'.",
        faultyPattern: 'z-0',
        fixedReplacement: 'z-50'
      },
      {
        id: "err-t10-h-tw-3",
        line: 6,
        type: "position",
        title: "Card Missing `relative`",
        description: "Change `static` to `relative`.",
        hint: "Replace 'static bg-slate-50' with 'relative bg-slate-50'.",
        faultyPattern: 'static bg-slate-50',
        fixedReplacement: 'relative bg-slate-50'
      },
      {
        id: "err-t10-h-tw-4",
        line: 7,
        type: "z-index",
        title: "Negative Z-Index `-z-10`",
        description: "Change `-z-10` to `z-30`.",
        hint: "Replace '-z-10' with 'z-30'.",
        faultyPattern: '-z-10',
        fixedReplacement: 'z-30'
      }
    ]
  };
}

// ============================================================================
// TOPIC 11 GENERATORS: CSS Keyframe Animations & Hover Effects
// ============================================================================
function makeT11SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <style>
    @keyframes pulseGlow {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.15); }
    }
    .pulse-dot {
      display: inline-block;
      width: 14px;
      height: 14px;
      background: #22c55e;
      border-radius: 50%;
      animation-name: pulseGlow;
      animation-duration: 1.5s;
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
  </style>
  <h3 style="color: #0f172a; margin-bottom: 16px;">Live Status Indicator</h3>
  <div style="display: flex; justify-content: center; align-items: center; gap: 8px;">
    <span class="pulse-dot"></span>
    <strong style="color: #15803d; font-size: 14px;">Active Telemetry Feed</strong>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <style>
    @keyframes pulseGlow {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.15); }
    }
    .pulse-dot {
      display: inline-block;
      width: 14px;
      height: 14px;
      background: #22c55e;
      border-radius: 50%;
      animation-name: wrongPulseAnimation;
      animation-duration: 0s;
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
  </style>
  <h3 style="color: #0f172a; margin-bottom: 16px;">Live Status Indicator</h3>
  <div style="display: flex; justify-content: center; align-items: center; gap: 8px;">
    <span class="pulse-dot"></span>
    <strong style="color: #15803d; font-size: 14px;">Active Telemetry Feed</strong>
  </div>
</div>`,
    errors: [
      {
        id: "err-t11-s-in-1",
        line: 14,
        type: "animation",
        title: "Animation Name Mismatch with `@keyframes`",
        description: "The CSS rule calls `animation-name: wrongPulseAnimation;` which does not match the `@keyframes pulseGlow` declaration.",
        hint: "Change 'animation-name: wrongPulseAnimation;' to 'animation-name: pulseGlow;'.",
        faultyPattern: 'animation-name: wrongPulseAnimation;',
        fixedReplacement: 'animation-name: pulseGlow;'
      },
      {
        id: "err-t11-s-in-2",
        line: 15,
        type: "animation",
        title: "Zero Duration `animation-duration: 0s`",
        description: "An animation duration of 0s prevents the animation from running. Set to `1.5s`.",
        hint: "Change 'animation-duration: 0s;' to 'animation-duration: 1.5s;'.",
        faultyPattern: 'animation-duration: 0s;',
        fixedReplacement: 'animation-duration: 1.5s;'
      }
    ]
  };
}

function makeT11SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200 text-center">
  <h3 class="text-lg font-bold text-slate-900 mb-4">Status Beacon</h3>
  <div class="flex justify-center items-center gap-2">
    <span class="w-3.5 h-3.5 bg-green-500 rounded-full animate-ping"></span>
    <strong class="text-green-700 text-sm opacity-100">Active Feed</strong>
  </div>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200 text-center">
  <h3 class="text-lg font-bold text-slate-900 mb-4">Status Beacon</h3>
  <div class="flex justify-center items-center gap-2">
    <span class="w-3.5 h-3.5 bg-green-500 rounded-full animate-none"></span>
    <strong class="text-green-700 text-sm opacity-0">Active Feed</strong>
  </div>
</div>`,
    errors: [
      {
        id: "err-t11-s-tw-1",
        line: 4,
        type: "animation",
        title: "Disabled Beacon Animation `animate-none`",
        description: "Change `animate-none` to `animate-ping`.",
        hint: "Replace 'animate-none' with 'animate-ping'.",
        faultyPattern: 'animate-none',
        fixedReplacement: 'animate-ping'
      },
      {
        id: "err-t11-s-tw-2",
        line: 5,
        type: "style",
        title: "Hidden Label Opacity `opacity-0`",
        description: "Change `opacity-0` to `opacity-100`.",
        hint: "Replace 'opacity-0' with 'opacity-100'.",
        faultyPattern: 'opacity-0',
        fixedReplacement: 'opacity-100'
      }
    ]
  };
}

function makeT11MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 520px; margin: 0 auto; background: #0f172a; color: #ffffff; border-radius: 16px; text-align: center;">
  <style>
    @keyframes spinRadar {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .radar-ring {
      display: inline-block;
      width: 54px;
      height: 54px;
      border: 3px solid rgba(56, 189, 248, 0.2);
      border-top-color: #38bdf8;
      border-radius: 50%;
      animation-name: spinRadar;
      animation-duration: 2s;
      animation-iteration-count: infinite;
      animation-timing-function: linear;
    }
  </style>
  <div class="radar-ring" style="margin-bottom: 16px;"></div>
  <h2 style="font-size: 20px; margin: 0 0 6px 0;">Scanning Constellation Nodes</h2>
  <p style="font-size: 13px; color: #94a3b8; margin: 0;">Continuous keyframe rotation at 60fps.</p>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 520px; margin: 0 auto; background: #0f172a; color: #ffffff; border-radius: 16px; text-align: center;">
  <style>
    @keyframes spinRadar {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .radar-ring {
      display: inline-block;
      width: 54px;
      height: 54px;
      border: 3px solid rgba(56, 189, 248, 0.2);
      border-top-color: #38bdf8;
      border-radius: 50%;
      animation-name: brokenRadar;
      animation-duration: 0s;
      animation-iteration-count: 1;
      animation-timing-function: linear;
    }
  </style>
  <div class="radar-ring" style="margin-bottom: 16px;"></div>
  <h2 style="font-size: 20px; margin: 0 0 6px 0;">Scanning Constellation Nodes</h2>
  <p style="font-size: 13px; color: #94a3b8; margin: 0;">Continuous keyframe rotation at 60fps.</p>
</div>`,
    errors: [
      {
        id: "err-t11-m-in-1",
        line: 14,
        type: "animation",
        title: "Mismatched Animation Name `brokenRadar`",
        description: "Change `brokenRadar` to `spinRadar`.",
        hint: "Change 'animation-name: brokenRadar;' to 'animation-name: spinRadar;'.",
        faultyPattern: 'animation-name: brokenRadar;',
        fixedReplacement: 'animation-name: spinRadar;'
      },
      {
        id: "err-t11-m-in-2",
        line: 15,
        type: "animation",
        title: "Zero Duration `animation-duration: 0s`",
        description: "Change `0s` to `2s`.",
        hint: "Change 'animation-duration: 0s;' to 'animation-duration: 2s;'.",
        faultyPattern: 'animation-duration: 0s;',
        fixedReplacement: 'animation-duration: 2s;'
      },
      {
        id: "err-t11-m-in-3",
        line: 16,
        type: "animation",
        title: "Single Run `animation-iteration-count: 1`",
        description: "Continuous radar spin requires `animation-iteration-count: infinite`.",
        hint: "Change 'animation-iteration-count: 1;' to 'animation-iteration-count: infinite;'.",
        faultyPattern: 'animation-iteration-count: 1;',
        fixedReplacement: 'animation-iteration-count: infinite;'
      }
    ]
  };
}

function makeT11MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-sm mx-auto bg-slate-900 text-white rounded-2xl shadow-xl text-center">
  <div class="w-12 h-12 border-4 border-sky-500/20 border-t-sky-400 rounded-full animate-spin mx-auto mb-4"></div>
  <h2 class="text-lg font-bold text-white opacity-100">Scanning Nodes</h2>
  <p class="text-xs text-slate-400">Continuous radar sync.</p>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-sm mx-auto bg-slate-900 text-white rounded-2xl shadow-xl text-center">
  <div class="w-12 h-12 border-4 border-sky-500/20 border-t-transparent rounded-full animate-none mx-auto mb-4"></div>
  <h2 class="text-lg font-bold text-white opacity-0">Scanning Nodes</h2>
  <p class="text-xs text-slate-400">Continuous radar sync.</p>
</div>`,
    errors: [
      {
        id: "err-t11-m-tw-1",
        line: 2,
        type: "animation",
        title: "Disabled Animation `animate-none`",
        description: "Change `animate-none` to `animate-spin`.",
        hint: "Replace 'animate-none' with 'animate-spin'.",
        faultyPattern: 'animate-none',
        fixedReplacement: 'animate-spin'
      },
      {
        id: "err-t11-m-tw-2",
        line: 2,
        type: "style",
        title: "Invisible Spinner Border `border-t-transparent`",
        description: "Change `border-t-transparent` to `border-t-sky-400`.",
        hint: "Replace 'border-t-transparent' with 'border-t-sky-400'.",
        faultyPattern: 'border-t-transparent',
        fixedReplacement: 'border-t-sky-400'
      },
      {
        id: "err-t11-m-tw-3",
        line: 3,
        type: "style",
        title: "Hidden Title Opacity `opacity-0`",
        description: "Change `opacity-0` to `opacity-100`.",
        hint: "Replace 'opacity-0' with 'opacity-100'.",
        faultyPattern: 'opacity-0',
        fixedReplacement: 'opacity-100'
      }
    ]
  };
}

function makeT11HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #0f172a; color: #ffffff; border-radius: 20px; border: 1px solid #1e293b;">
  <style>
    @keyframes radarSweep {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes pulseAura {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.1); opacity: 0.6; }
    }
    .sweep-element {
      animation-name: radarSweep;
      animation-duration: 2.5s;
      animation-iteration-count: infinite;
      animation-timing-function: linear;
    }
    .aura-element {
      animation-name: pulseAura;
      animation-duration: 2s;
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;
    }
  </style>

  <header style="border-bottom: 1px solid #334155; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: 700; color: #38bdf8; letter-spacing: 2px; text-transform: uppercase;">AEROSPACE TELEMETRY</span>
    <h1 style="font-size: 24px; margin: 6px 0 0 0;">Satellite Tracking Beacon</h1>
  </header>

  <div style="display: flex; justify-content: center; align-items: center; gap: 32px; padding: 24px 0;">
    <div class="sweep-element" style="width: 60px; height: 60px; border: 3px solid rgba(56, 189, 248, 0.2); border-top-color: #38bdf8; border-radius: 50%;"></div>
    <div class="aura-element" style="width: 50px; height: 50px; background: #38bdf8; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: bold; color: #0f172a;">&bull;</div>
  </div>

  <footer style="text-align: center; border-top: 1px solid #334155; padding-top: 16px;">
    <small style="color: #64748b;">Hardware-Accelerated CSS Keyframes</small>
  </footer>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 660px; margin: 0 auto; background: #0f172a; color: #ffffff; border-radius: 20px; border: 1px solid #1e293b;">
  <style>
    @keyframes radarSweep {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes pulseAura {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.1); opacity: 0.6; }
    }
    .sweep-element {
      animation-name: radarSweepWrong;
      animation-duration: 0s;
      animation-iteration-count: infinite;
      animation-timing-function: linear;
    }
    .aura-element {
      animation-name: pulseAura;
      animation-duration: 0s;
      animation-iteration-count: 1;
      animation-timing-function: ease-in-out;
    }
  </style>

  <header style="border-bottom: 1px solid #334155; padding-bottom: 18px; margin-bottom: 24px;">
    <span style="font-size: 11px; font-weight: 700; color: #38bdf8; letter-spacing: 2px; text-transform: uppercase;">AEROSPACE TELEMETRY</span>
    <h1 style="font-size: 24px; margin: 6px 0 0 0;">Satellite Tracking Beacon</h1>
  </header>

  <div style="display: flex; justify-content: center; align-items: center; gap: 32px; padding: 24px 0;">
    <div class="sweep-element" style="width: 60px; height: 60px; border: 3px solid rgba(56, 189, 248, 0.2); border-top-color: #38bdf8; border-radius: 50%;"></div>
    <div class="aura-element" style="width: 50px; height: 50px; background: #38bdf8; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: bold; color: #0f172a;">&bull;</div>
  </div>

  <footer style="text-align: center; border-top: 1px solid #334155; padding-top: 16px;">
    <small style="color: #64748b;">Hardware-Accelerated CSS Keyframes</small>
  </footer>
</div>`,
    errors: [
      {
        id: "err-t11-h-in-1",
        line: 12,
        type: "animation",
        title: "Sweep Animation Name Mismatch",
        description: "Change `radarSweepWrong` to `radarSweep`.",
        hint: "Change 'animation-name: radarSweepWrong;' to 'animation-name: radarSweep;'.",
        faultyPattern: 'animation-name: radarSweepWrong;',
        fixedReplacement: 'animation-name: radarSweep;'
      },
      {
        id: "err-t11-h-in-2",
        line: 13,
        type: "animation",
        title: "Zero Sweep Duration",
        description: "Change `0s` to `2.5s`.",
        hint: "Change 'animation-duration: 0s;' to 'animation-duration: 2.5s;' in sweep.",
        faultyPattern: 'animation-name: radarSweepWrong;\n      animation-duration: 0s;',
        fixedReplacement: 'animation-name: radarSweep;\n      animation-duration: 2.5s;'
      },
      {
        id: "err-t11-h-3",
        line: 19,
        type: "animation",
        title: "Zero Aura Duration",
        description: "Change `0s` to `2s`.",
        hint: "Change 'animation-duration: 0s;' to 'animation-duration: 2s;' in aura.",
        faultyPattern: 'animation-name: pulseAura;\n      animation-duration: 0s;',
        fixedReplacement: 'animation-name: pulseAura;\n      animation-duration: 2s;'
      },
      {
        id: "err-t11-h-4",
        line: 20,
        type: "animation",
        title: "Single Run Aura",
        description: "Change `animation-iteration-count: 1;` to `infinite;`.",
        hint: "Change 'animation-iteration-count: 1;' to 'animation-iteration-count: infinite;'.",
        faultyPattern: 'animation-iteration-count: 1;',
        fixedReplacement: 'animation-iteration-count: infinite;'
      }
    ]
  };
}

function makeT11HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-slate-900 text-white rounded-2xl shadow-xl">
  <div class="border-b border-slate-800 pb-4 mb-6">
    <span class="text-xs uppercase font-bold text-sky-400">TELEMETRY</span>
    <h1 class="text-2xl font-black mt-1">Satellite Tracking</h1>
  </div>
  <div class="flex justify-center items-center gap-8 py-6">
    <div class="w-14 h-14 border-4 border-sky-500/20 border-t-sky-400 rounded-full animate-spin"></div>
    <div class="w-12 h-12 bg-sky-400 rounded-full animate-pulse scale-100"></div>
  </div>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-slate-900 text-white rounded-2xl shadow-xl">
  <div class="border-b border-slate-800 pb-4 mb-6">
    <span class="text-xs uppercase font-bold text-sky-400">TELEMETRY</span>
    <h1 class="text-2xl font-black mt-1">Satellite Tracking</h1>
  </div>
  <div class="flex justify-center items-center gap-8 py-6">
    <div class="w-14 h-14 border-4 border-sky-500/20 border-t-transparent rounded-full animate-none"></div>
    <div class="w-12 h-12 bg-sky-400 rounded-full animate-none scale-0"></div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t11-h-tw-1",
        line: 7,
        type: "animation",
        title: "Disabled Sweep Spinner `animate-none`",
        description: "Change `animate-none` to `animate-spin`.",
        hint: "Replace 'animate-none' with 'animate-spin' on spinner.",
        faultyPattern: 'animate-none',
        fixedReplacement: 'animate-spin'
      },
      {
        id: "err-t11-h-tw-2",
        line: 7,
        type: "style",
        title: "Invisible Spinner Border `border-t-transparent`",
        description: "Change `border-t-transparent` to `border-t-sky-400`.",
        hint: "Replace 'border-t-transparent' with 'border-t-sky-400'.",
        faultyPattern: 'border-t-transparent',
        fixedReplacement: 'border-t-sky-400'
      },
      {
        id: "err-t11-h-tw-3",
        line: 8,
        type: "animation",
        title: "Disabled Aura Pulse `animate-none`",
        description: "Change `animate-none` to `animate-pulse`.",
        hint: "Replace 'animate-none' with 'animate-pulse' on circle.",
        faultyPattern: 'rounded-full animate-none',
        fixedReplacement: 'rounded-full animate-pulse'
      },
      {
        id: "err-t11-h-tw-4",
        line: 8,
        type: "transform",
        title: "Zero Scale Aura `scale-0`",
        description: "Change `scale-0` to `scale-100`.",
        hint: "Replace 'scale-0' with 'scale-100'.",
        faultyPattern: 'scale-0',
        fixedReplacement: 'scale-100'
      }
    ]
  };
}

// ============================================================================
// TOPIC 12 GENERATORS: Multi-Section Web Templates (Capstone)
// ============================================================================
function makeT12SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <!-- Section 1: Navigation -->
  <nav style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 16px;">
    <strong style="color: #0f172a; font-size: 16px;">Nexus UI</strong>
    <a href="#demo" style="background: #2563eb; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: bold; padding: 6px 12px; border-radius: 6px;">Launch App</a>
  </nav>

  <!-- Section 2: Centered Hero Banner -->
  <section style="text-align: center; padding: 12px 0;">
    <h2 style="font-size: 20px; color: #0f172a; margin: 0 0 6px 0;">Next-Gen Cloud Interfaces</h2>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Built with modern CSS Grid and Flexbox principles.</p>
  </section>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1;">
  <!-- Section 1: Navigation -->
  <nav style="display: flex; justify-content: flex-start; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 16px;">
    <strong style="color: #0f172a; font-size: 16px;">Nexus UI</strong>
    <a href="#demo" style="background: #2563eb; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: bold; padding: 6px 12px; border-radius: 6px;">Launch App</a>
  </nav>

  <!-- Section 2: Centered Hero Banner -->
  <section style="text-align: left; padding: 12px 0;">
    <h2 style="font-size: 20px; color: #0f172a; margin: 0 0 6px 0;">Next-Gen Cloud Interfaces</h2>
    <p style="font-size: 13px; color: #64748b; margin: 0;">Built with modern CSS Grid and Flexbox principles.</p>
  </section>
</div>`,
    errors: [
      {
        id: "err-t12-s-in-1",
        line: 3,
        type: "flexbox",
        title: "Nav Items Clustered with `justify-content: flex-start`",
        description: "Change `justify-content: flex-start;` to `justify-content: space-between;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: space-between;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: space-between;'
      },
      {
        id: "err-t12-s-in-2",
        line: 9,
        type: "style",
        title: "Misaligned Hero Section `text-align: left`",
        description: "Change `text-align: left;` to `text-align: center;`.",
        hint: "Change 'text-align: left;' to 'text-align: center;'.",
        faultyPattern: 'text-align: left;',
        fixedReplacement: 'text-align: center;'
      }
    ]
  };
}

function makeT12SimpleTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200">
  <nav class="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
    <strong class="text-sm text-slate-900">Nexus UI</strong>
    <a href="#demo" class="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg no-underline">Launch</a>
  </nav>
  <section class="text-center py-2">
    <h2 class="text-lg font-bold text-slate-900 mb-1">Cloud Interfaces</h2>
    <p class="text-xs text-slate-500">Built with flex and grid.</p>
  </section>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-sm mx-auto bg-white rounded-xl shadow-md border border-slate-200">
  <nav class="flex justify-start items-center border-b border-slate-100 pb-3 mb-4">
    <strong class="text-sm text-slate-900">Nexus UI</strong>
    <a href="#demo" class="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg no-underline">Launch</a>
  </nav>
  <section class="text-left py-2">
    <h2 class="text-lg font-bold text-slate-900 mb-1">Cloud Interfaces</h2>
    <p class="text-xs text-slate-500">Built with flex and grid.</p>
  </section>
</div>`,
    errors: [
      {
        id: "err-t12-s-tw-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `justify-start`",
        description: "Change `justify-start` to `justify-between`.",
        hint: "Replace 'justify-start' with 'justify-between'.",
        faultyPattern: 'justify-start',
        fixedReplacement: 'justify-between'
      },
      {
        id: "err-t12-s-tw-2",
        line: 6,
        type: "style",
        title: "Wrong Class `text-left`",
        description: "Change `text-left` to `text-center`.",
        hint: "Replace 'text-left' with 'text-center'.",
        faultyPattern: 'text-left',
        fixedReplacement: 'text-center'
      }
    ]
  };
}

function makeT12MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Section 1: Navigation Bar -->
  <header style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 14px; margin-bottom: 20px;">
    <strong style="font-size: 18px; color: #0f172a;">Apollo Platform</strong>
    <a href="#login" style="background: #2563eb; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: bold; padding: 8px 16px; border-radius: 6px;">Sign In</a>
  </header>

  <!-- Section 2: 2-Column Bento Grid Features -->
  <section style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 20px;">
    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Low Latency</h4>
      <p style="margin: 0; font-size: 12px; color: #64748b;">Globally distributed edge compute.</p>
    </div>
    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Zero Trust</h4>
      <p style="margin: 0; font-size: 12px; color: #64748b;">Continuous cryptographic verification.</p>
    </div>
  </section>

  <!-- Section 3: Footer Alignment -->
  <footer style="text-align: center; border-top: 1px solid #e2e8f0; padding-top: 14px;">
    <small style="color: #64748b; font-size: 12px;">&copy; 2026 Apollo Cloud Platform</small>
  </footer>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <!-- Section 1: Navigation Bar -->
  <header style="display: flex; justify-content: flex-start; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 14px; margin-bottom: 20px;">
    <strong style="font-size: 18px; color: #0f172a;">Apollo Platform</strong>
    <a href="#login" style="background: #2563eb; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: bold; padding: 8px 16px; border-radius: 6px;">Sign In</a>
  </header>

  <!-- Section 2: 2-Column Bento Grid Features -->
  <section style="display: grid; grid-template-columns: 1fr; gap: 0px; margin-bottom: 20px;">
    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Low Latency</h4>
      <p style="margin: 0; font-size: 12px; color: #64748b;">Globally distributed edge compute.</p>
    </div>
    <div style="background: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f172a;">Zero Trust</h4>
      <p style="margin: 0; font-size: 12px; color: #64748b;">Continuous cryptographic verification.</p>
    </div>
  </section>

  <!-- Section 3: Footer Alignment -->
  <footer style="text-align: left; border-top: 1px solid #e2e8f0; padding-top: 14px;">
    <small style="color: #64748b; font-size: 12px;">&copy; 2026 Apollo Cloud Platform</small>
  </footer>
</div>`,
    errors: [
      {
        id: "err-t12-m-in-1",
        line: 3,
        type: "flexbox",
        title: "Wrong Class `justify-content: flex-start`",
        description: "Change to `justify-content: space-between;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: space-between;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: space-between;'
      },
      {
        id: "err-t12-m-in-2",
        line: 9,
        type: "grid",
        title: "Single Column Track with Zero Gap",
        description: "Change `grid-template-columns: 1fr; gap: 0px;` to `grid-template-columns: repeat(2, 1fr); gap: 14px;`.",
        hint: "Replace 'grid-template-columns: 1fr; gap: 0px;' with 'grid-template-columns: repeat(2, 1fr); gap: 14px;'.",
        faultyPattern: 'grid-template-columns: 1fr; gap: 0px;',
        fixedReplacement: 'grid-template-columns: repeat(2, 1fr); gap: 14px;'
      },
      {
        id: "err-t12-m-in-3",
        line: 20,
        type: "style",
        title: "Misaligned Footer `text-align: left`",
        description: "Change `text-align: left;` to `text-align: center;`.",
        hint: "Change 'text-align: left;' to 'text-align: center;'.",
        faultyPattern: 'text-align: left;',
        fixedReplacement: 'text-align: center;'
      }
    ]
  };
}

function makeT12MediumTW() {
  return {
    targetHtml: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <header class="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
    <strong class="text-sm text-slate-900">Apollo</strong>
    <a href="#login" class="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg no-underline">Sign In</a>
  </header>
  <section class="grid grid-cols-2 gap-3 mb-4">
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
      <h4 class="text-xs font-bold text-slate-900">Low Latency</h4>
      <p class="text-xs text-slate-500">Edge compute.</p>
    </div>
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
      <h4 class="text-xs font-bold text-slate-900">Zero Trust</h4>
      <p class="text-xs text-slate-500">Verified.</p>
    </div>
  </section>
  <footer class="text-center border-t border-slate-100 pt-3">
    <small class="text-xs text-slate-400">&copy; 2026 Apollo</small>
  </footer>
</div>`,
    faultyCode: `<div class="p-6 font-sans max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <header class="flex justify-start items-center border-b border-slate-100 pb-3 mb-4">
    <strong class="text-sm text-slate-900">Apollo</strong>
    <a href="#login" class="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg no-underline">Sign In</a>
  </header>
  <section class="grid grid-cols-1 gap-0 mb-4">
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
      <h4 class="text-xs font-bold text-slate-900">Low Latency</h4>
      <p class="text-xs text-slate-500">Edge compute.</p>
    </div>
    <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
      <h4 class="text-xs font-bold text-slate-900">Zero Trust</h4>
      <p class="text-xs text-slate-500">Verified.</p>
    </div>
  </section>
  <footer class="text-left border-t border-slate-100 pt-3">
    <small class="text-xs text-slate-400">&copy; 2026 Apollo</small>
  </footer>
</div>`,
    errors: [
      {
        id: "err-t12-m-tw-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `justify-start`",
        description: "Change to `justify-between`.",
        hint: "Replace 'justify-start' with 'justify-between'.",
        faultyPattern: 'justify-start',
        fixedReplacement: 'justify-between'
      },
      {
        id: "err-t12-m-tw-2",
        line: 6,
        type: "grid",
        title: "Single Column Grid `grid-cols-1`",
        description: "Change `grid-cols-1 gap-0` to `grid-cols-2 gap-3`.",
        hint: "Replace 'grid-cols-1 gap-0' with 'grid-cols-2 gap-3'.",
        faultyPattern: 'grid-cols-1 gap-0',
        fixedReplacement: 'grid-cols-2 gap-3'
      },
      {
        id: "err-t12-m-tw-3",
        line: 16,
        type: "style",
        title: "Wrong Class `text-left`",
        description: "Change to `text-center`.",
        hint: "Replace 'text-left' with 'text-center'.",
        faultyPattern: 'text-left',
        fixedReplacement: 'text-center'
      }
    ]
  };
}

function makeT12HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Top Navigation Bar -->
  <nav style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <div style="display: flex; align-items: center; gap: 8px;">
      <span style="font-size: 20px;">⚡</span>
      <strong style="font-size: 18px; color: #0f172a;">Quantum Stack</strong>
    </div>
    <div style="display: flex; gap: 10px;">
      <a href="#docs" style="background: #f1f5f9; color: #0f172a; text-decoration: none; font-size: 13px; font-weight: 600; padding: 8px 16px; border-radius: 6px;">Docs</a>
      <a href="#trial" style="background: #2563eb; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 600; padding: 8px 16px; border-radius: 6px;">Get Started</a>
    </div>
  </nav>

  <!-- Section 2: Centered Hero Banner -->
  <section style="text-align: center; margin-bottom: 32px;">
    <span style="font-size: 11px; font-weight: 700; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">ENTERPRISE PLATFORM</span>
    <h1 style="font-size: 26px; color: #0f172a; margin: 8px 0 10px 0;">Build Scalable Distributed Frontends</h1>
    <p style="font-size: 14px; color: #64748b; max-width: 460px; margin: 0 auto; line-height: 1.6;">Combine responsive CSS modules with resilient layout mechanics.</p>
  </section>

  <!-- Section 3: 3-Column Feature Bento Grid -->
  <section style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 32px;">
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; text-align: center;">
      <strong style="display: block; font-size: 15px; color: #0f172a; margin-bottom: 4px;">Zero Bundle Bloat</strong>
      <small style="color: #64748b;">Pure vanilla performance</small>
    </div>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; text-align: center;">
      <strong style="display: block; font-size: 15px; color: #0f172a; margin-bottom: 4px;">Hardware Accelerated</strong>
      <small style="color: #64748b;">Smooth 60fps animations</small>
    </div>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; text-align: center;">
      <strong style="display: block; font-size: 15px; color: #0f172a; margin-bottom: 4px;">Multi-Region CDN</strong>
      <small style="color: #64748b;">Low latency delivery</small>
    </div>
  </section>

  <!-- Section 4: Centered Footer -->
  <footer style="text-align: center; border-top: 1px solid #e2e8f0; padding-top: 20px;">
    <small style="color: #94a3b8; font-size: 12px;">&copy; 2026 Quantum Stack Inc. • All rights reserved</small>
  </footer>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #cbd5e1; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
  <!-- Section 1: Top Navigation Bar -->
  <nav style="display: flex; justify-content: flex-start; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 18px; margin-bottom: 24px;">
    <div style="display: flex; align-items: center; gap: 8px;">
      <span style="font-size: 20px;">⚡</span>
      <strong style="font-size: 18px; color: #0f172a;">Quantum Stack</strong>
    </div>
    <div style="display: flex; gap: 10px;">
      <a href="#docs" style="background: #f1f5f9; color: #0f172a; text-decoration: none; font-size: 13px; font-weight: 600; padding: 8px 16px; border-radius: 6px;">Docs</a>
      <a href="#trial" style="background: #2563eb; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 600; padding: 8px 16px; border-radius: 6px;">Get Started</a>
    </div>
  </nav>

  <!-- Section 2: Centered Hero Banner -->
  <section style="text-align: left; margin-bottom: 32px;">
    <span style="font-size: 11px; font-weight: 700; color: #2563eb; letter-spacing: 1.5px; text-transform: uppercase;">ENTERPRISE PLATFORM</span>
    <h1 style="font-size: 26px; color: #0f172a; margin: 8px 0 10px 0;">Build Scalable Distributed Frontends</h1>
    <p style="font-size: 14px; color: #64748b; max-width: 460px; margin: 0 auto; line-height: 1.6;">Combine responsive CSS modules with resilient layout mechanics.</p>
  </section>

  <!-- Section 3: 3-Column Feature Bento Grid -->
  <section style="display: grid; grid-template-columns: 1fr; gap: 0px; margin-bottom: 32px;">
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; text-align: center;">
      <strong style="display: block; font-size: 15px; color: #0f172a; margin-bottom: 4px;">Zero Bundle Bloat</strong>
      <small style="color: #64748b;">Pure vanilla performance</small>
    </div>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; text-align: center;">
      <strong style="display: block; font-size: 15px; color: #0f172a; margin-bottom: 4px;">Hardware Accelerated</strong>
      <small style="color: #64748b;">Smooth 60fps animations</small>
    </div>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; text-align: center;">
      <strong style="display: block; font-size: 15px; color: #0f172a; margin-bottom: 4px;">Multi-Region CDN</strong>
      <small style="color: #64748b;">Low latency delivery</small>
    </div>
  </section>

  <!-- Section 4: Centered Footer -->
  <footer style="text-align: left; border-top: 1px solid #e2e8f0; padding-top: 20px;">
    <small style="color: #94a3b8; font-size: 12px;">&copy; 2026 Quantum Stack Inc. • All rights reserved</small>
  </footer>
</div>`,
    errors: [
      {
        id: "err-t12-h-in-1",
        line: 3,
        type: "flexbox",
        title: "Clustered Nav Items `justify-content: flex-start`",
        description: "Change `justify-content: flex-start;` to `justify-content: space-between;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: space-between;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: space-between;'
      },
      {
        id: "err-t12-h-in-2",
        line: 14,
        type: "style",
        title: "Misaligned Hero `text-align: left`",
        description: "Change `text-align: left;` to `text-align: center;`.",
        hint: "Change 'text-align: left;' to 'text-align: center;'.",
        faultyPattern: 'text-align: left; margin-bottom:',
        fixedReplacement: 'text-align: center; margin-bottom:'
      },
      {
        id: "err-t12-h-in-3",
        line: 21,
        type: "grid",
        title: "Single Column Grid with Zero Gap",
        description: "Change `grid-template-columns: 1fr; gap: 0px;` to `grid-template-columns: repeat(3, 1fr); gap: 16px;`.",
        hint: "Replace 'grid-template-columns: 1fr; gap: 0px;' with 'grid-template-columns: repeat(3, 1fr); gap: 16px;'.",
        faultyPattern: 'grid-template-columns: 1fr; gap: 0px;',
        fixedReplacement: 'grid-template-columns: repeat(3, 1fr); gap: 16px;'
      },
      {
        id: "err-t12-h-in-4",
        line: 36,
        type: "style",
        title: "Misaligned Footer `text-align: left`",
        description: "Change `text-align: left;` to `text-align: center;`.",
        hint: "Change 'text-align: left;' to 'text-align: center;'.",
        faultyPattern: 'text-align: left; border-top:',
        fixedReplacement: 'text-align: center; border-top:'
      }
    ]
  };
}

function makeT12HardTW() {
  return {
    targetHtml: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <nav class="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
    <strong class="text-base text-slate-900">Quantum</strong>
    <a href="#trial" class="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg no-underline">Start</a>
  </nav>
  <section class="text-center mb-6">
    <h1 class="text-2xl font-black text-slate-900 mb-1">Scale Distributed Frontends</h1>
    <p class="text-xs text-slate-500">Resilient layout systems.</p>
  </section>
  <section class="grid grid-cols-3 gap-3 mb-6">
    <div class="bg-slate-50 p-4 rounded-xl text-center"><small class="font-bold">Zero Bloat</small></div>
    <div class="bg-slate-50 p-4 rounded-xl text-center"><small class="font-bold">GPU 60fps</small></div>
    <div class="bg-slate-50 p-4 rounded-xl text-center"><small class="font-bold">Multi-CDN</small></div>
  </section>
  <footer class="text-center border-t border-slate-100 pt-4">
    <small class="text-xs text-slate-400">&copy; 2026 Quantum Stack</small>
  </footer>
</div>`,
    faultyCode: `<div class="p-8 font-sans max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200">
  <nav class="flex justify-start items-center border-b border-slate-100 pb-4 mb-6">
    <strong class="text-base text-slate-900">Quantum</strong>
    <a href="#trial" class="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg no-underline">Start</a>
  </nav>
  <section class="text-left mb-6">
    <h1 class="text-2xl font-black text-slate-900 mb-1">Scale Distributed Frontends</h1>
    <p class="text-xs text-slate-500">Resilient layout systems.</p>
  </section>
  <section class="grid grid-cols-1 gap-0 mb-6">
    <div class="bg-slate-50 p-4 rounded-xl text-center"><small class="font-bold">Zero Bloat</small></div>
    <div class="bg-slate-50 p-4 rounded-xl text-center"><small class="font-bold">GPU 60fps</small></div>
    <div class="bg-slate-50 p-4 rounded-xl text-center"><small class="font-bold">Multi-CDN</small></div>
  </section>
  <footer class="text-left border-t border-slate-100 pt-4">
    <small class="text-xs text-slate-400">&copy; 2026 Quantum Stack</small>
  </footer>
</div>`,
    errors: [
      {
        id: "err-t12-h-tw-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `justify-start`",
        description: "Change to `justify-between`.",
        hint: "Replace 'justify-start' with 'justify-between'.",
        faultyPattern: 'justify-start',
        fixedReplacement: 'justify-between'
      },
      {
        id: "err-t12-h-tw-2",
        line: 6,
        type: "style",
        title: "Wrong Class `text-left` on Hero",
        description: "Change to `text-center`.",
        hint: "Replace 'text-left' with 'text-center'.",
        faultyPattern: 'text-left mb-6',
        fixedReplacement: 'text-center mb-6'
      },
      {
        id: "err-t12-h-tw-3",
        line: 10,
        type: "grid",
        title: "Wrong Class `grid-cols-1 gap-0`",
        description: "Change to `grid-cols-3 gap-3`.",
        hint: "Replace 'grid-cols-1 gap-0' with 'grid-cols-3 gap-3'.",
        faultyPattern: 'grid-cols-1 gap-0',
        fixedReplacement: 'grid-cols-3 gap-3'
      },
      {
        id: "err-t12-h-tw-4",
        line: 16,
        type: "style",
        title: "Wrong Class `text-left` on Footer",
        description: "Change to `text-center`.",
        hint: "Replace 'text-left' with 'text-center'.",
        faultyPattern: 'text-left border-t',
        fixedReplacement: 'text-center border-t'
      }
    ]
  };
}
