import StudioItem from './models/StudioItem.js';
import { isMongoLive, FileStore } from './db.js';

export const SEED_DATA = [
  // --- 1. FRONTEND CODING GAME: FLEXBOX ARENA ---
  {
    title: 'Flexbox Arena: Central Space Shuttle Dock',
    summary: 'Align 3 docked supply capsules along both axes using display flex, justify-content, and align-items.',
    itemType: 'game',
    gameMechanic: 'flexbox-arena',
    category: 'CSS Flexbox',
    difficulty: 'Easy',
    order: 1,
    hazardCount: 3,
    targetSpec: {
      targetLayout: 'space-between along main axis, centered along cross axis',
      targetSelector: '.docking-bay',
      parMoves: 3,
      parTimeSeconds: 90,
      objectives: [
        'Set container display to flex',
        'Distribute capsules with justify-content: space-between',
        'Center vertically with align-items: center'
      ]
    },
    starterCode: `<!-- FLEXBOX ARENA // MISSION 01: DOCKING BAY -->
<style>
  .docking-bay {
    height: 240px;
    background: #081819;
    border: 2px dashed #1B4D50;
    border-radius: 12px;
    padding: 16px;
    /* TODO: Apply flexbox rules to align capsules */
  }
  .capsule {
    width: 64px;
    height: 64px;
    background: #116466;
    color: #D9B08C;
    border: 1px solid #D9B08C;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: monospace;
    font-weight: bold;
    font-size: 13px;
  }
</style>

<div class="docking-bay">
  <div class="capsule">CAP-A</div>
  <div class="capsule">CAP-B</div>
  <div class="capsule">CAP-C</div>
</div>`,
    targetHtml: `<div style="height:240px;background:#081819;border:2px solid #D9B08C;border-radius:12px;padding:16px;display:flex;justify-content:space-between;align-items:center;">
  <div style="width:64px;height:64px;background:#116466;color:#D9B08C;border:1px solid #D9B08C;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:bold;">CAP-A</div>
  <div style="width:64px;height:64px;background:#116466;color:#D9B08C;border:1px solid #D9B08C;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:bold;">CAP-B</div>
  <div style="width:64px;height:64px;background:#116466;color:#D9B08C;border:1px solid #D9B08C;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:bold;">CAP-C</div>
</div>`,
    expectedRules: [
      {
        id: 'flex-display',
        description: 'Set .docking-bay display to flex',
        pattern: 'display\\s*:\\s*flex',
        ruleType: 'regex'
      },
      {
        id: 'flex-justify',
        description: 'Distribute items using justify-content: space-between',
        pattern: 'justify-content\\s*:\\s*space-between',
        ruleType: 'regex'
      },
      {
        id: 'flex-align',
        description: 'Center items on cross axis using align-items: center',
        pattern: 'align-items\\s*:\\s*center',
        ruleType: 'regex'
      }
    ],
    hints: [
      'In .docking-bay, start by activating the flex formatting context with display: flex;',
      'To push capsules to the edges with equal spacing between them, add justify-content: space-between;',
      'To center the capsules vertically in the 240px bay, declare align-items: center;'
    ]
  },

  // --- 2. FRONTEND CODING GAME: GRID SNIPER ---
  {
    title: 'Grid Sniper: 3-Column Radar Array',
    summary: 'Configure a responsive 3-column CSS Grid with 1fr 2fr 1fr proportions and 16px gap to lock radar targets.',
    itemType: 'game',
    gameMechanic: 'grid-sniper',
    category: 'CSS Grid',
    difficulty: 'Medium',
    order: 2,
    hazardCount: 3,
    targetSpec: {
      targetLayout: '3-column grid with 1fr 2fr 1fr tracks and 16px gap',
      targetSelector: '.radar-grid',
      parMoves: 3,
      parTimeSeconds: 120,
      objectives: [
        'Set container display to grid',
        'Define grid-template-columns: 1fr 2fr 1fr',
        'Add gap: 16px between array nodes'
      ]
    },
    starterCode: `<!-- GRID SNIPER // MISSION 02: RADAR ARRAY -->
<style>
  .radar-grid {
    background: #081819;
    border: 2px solid #1B4D50;
    border-radius: 12px;
    padding: 16px;
    /* TODO: Set display grid, columns 1fr 2fr 1fr, and 16px gap */
  }
  .node {
    background: #0D2426;
    border: 1px solid #116466;
    border-radius: 8px;
    padding: 20px;
    text-align: center;
    color: #F2F7F7;
    font-family: monospace;
    font-size: 13px;
  }
  .node.center {
    background: #116466;
    color: #D9B08C;
    border-color: #D9B08C;
    font-weight: bold;
  }
</style>

<div class="radar-grid">
  <div class="node">TRACK // LEFT (1fr)</div>
  <div class="node center">TARGET SCANNER (2fr)</div>
  <div class="node">TRACK // RIGHT (1fr)</div>
</div>`,
    targetHtml: `<div style="background:#081819;border:2px solid #D9B08C;border-radius:12px;padding:16px;display:grid;grid-template-columns:1fr 2fr 1fr;gap:16px;">
  <div style="background:#0D2426;border:1px solid #116466;border-radius:8px;padding:20px;text-align:center;color:#F2F7F7;font-family:monospace;font-size:13px;">TRACK // LEFT (1fr)</div>
  <div style="background:#116466;color:#D9B08C;border:1px solid #D9B08C;border-radius:8px;padding:20px;text-align:center;font-family:monospace;font-size:13px;font-weight:bold;">TARGET SCANNER (2fr)</div>
  <div style="background:#0D2426;border:1px solid #116466;border-radius:8px;padding:20px;text-align:center;color:#F2F7F7;font-family:monospace;font-size:13px;">TRACK // RIGHT (1fr)</div>
</div>`,
    expectedRules: [
      {
        id: 'grid-display',
        description: 'Set .radar-grid display to grid',
        pattern: 'display\\s*:\\s*grid',
        ruleType: 'regex'
      },
      {
        id: 'grid-columns',
        description: 'Set grid-template-columns to 1fr 2fr 1fr',
        pattern: 'grid-template-columns\\s*:\\s*1fr\\s+2fr\\s+1fr',
        ruleType: 'regex'
      },
      {
        id: 'grid-gap',
        description: 'Define track gap of 16px',
        pattern: 'gap\\s*:\\s*16px',
        ruleType: 'regex'
      }
    ],
    hints: [
      'Enable CSS Grid on the container with display: grid;',
      'Configure the three column widths using grid-template-columns: 1fr 2fr 1fr;',
      'Separate grid items cleanly with gap: 16px;'
    ]
  },

  // --- 3. DEBUGGING CHALLENGE: HTML5 SEMANTIC NAV & ACCESSIBILITY ---
  {
    title: 'Semantic HTML5: Accessible Navbar & Landmark Traps',
    summary: 'Replace generic <div> tags with semantic <header>, <nav>, and <button> elements with proper aria-labels.',
    itemType: 'challenge',
    category: 'HTML5 Semantics',
    difficulty: 'Easy',
    order: 3,
    hazardCount: 3,
    starterCode: `<!-- HAZARD // 03: NON-SEMANTIC NAVIGATION TRAP -->
<style>
  .site-header {
    background: #081819;
    border-bottom: 2px solid #1B4D50;
    padding: 12px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: sans-serif;
  }
  .nav-links {
    display: flex;
    gap: 16px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .nav-links a {
    color: #D9B08C;
    text-decoration: none;
    font-size: 14px;
  }
  .action-btn {
    background: #116466;
    color: white;
    padding: 8px 16px;
    border-radius: 20px;
    cursor: pointer;
    border: none;
  }
</style>

<!-- BUG: Generic div used instead of semantic <header> -->
<div class="site-header">
  <div class="brand-logo" style="color:#D9B08C;font-weight:bold;">CodeSpot</div>

  <!-- BUG: Generic div used instead of <nav> -->
  <div class="nav-links">
    <a href="#studio">Studio</a>
    <a href="#games">Games</a>
    <a href="#docs">Docs</a>
  </div>

  <!-- BUG: Non-interactive div used as click target instead of <button> -->
  <div class="action-btn" onclick="alert('Launch')">
    Launch Studio
  </div>
</div>`,
    targetHtml: `<header class="site-header" style="background:#081819;border-bottom:2px solid #1B4D50;padding:12px 24px;display:flex;justify-content:space-between;align-items:center;font-family:sans-serif;">
  <div class="brand-logo" style="color:#D9B08C;font-weight:bold;">CodeSpot</div>
  <nav class="nav-links" style="display:flex;gap:16px;">
    <a href="#studio" style="color:#D9B08C;text-decoration:none;font-size:14px;">Studio</a>
    <a href="#games" style="color:#D9B08C;text-decoration:none;font-size:14px;">Games</a>
    <a href="#docs" style="color:#D9B08C;text-decoration:none;font-size:14px;">Docs</a>
  </nav>
  <button class="action-btn" aria-label="Launch Studio" style="background:#116466;color:white;padding:8px 16px;border-radius:20px;border:none;cursor:pointer;">
    Launch Studio
  </button>
</header>`,
    expectedRules: [
      {
        id: 'header-tag',
        description: 'Wrap outer navigation bar in a semantic <header> tag',
        pattern: '<header[\\s\\S]*?<\\/header>',
        ruleType: 'regex'
      },
      {
        id: 'nav-tag',
        description: 'Wrap navigation links inside a semantic <nav> tag',
        pattern: '<nav[\\s\\S]*?<\\/nav>',
        ruleType: 'regex'
      },
      {
        id: 'button-tag',
        description: 'Use a proper <button> tag with aria-label for action trigger',
        pattern: '<button[\\s\\S]*?aria-label=[\\s\\S]*?<\\/button>',
        ruleType: 'regex'
      }
    ],
    hints: [
      'Replace <div class="site-header"> and its closing tag with <header class="site-header"> ... </header>',
      'Replace <div class="nav-links"> with <nav class="nav-links"> ... </nav>',
      'Replace <div class="action-btn"> with <button class="action-btn" aria-label="Launch Studio"> ... </button>'
    ]
  },

  // --- 4. DEBUGGING CHALLENGE: BOOTSTRAP 5 RESPONSIVE CARD GRID ---
  {
    title: 'Bootstrap 5: Responsive Breakpoint Alignment',
    summary: 'Fix broken row-column classes so cards stack on mobile (col-12), show 2 on tablet (col-md-6), and 3 on desktop (col-lg-4).',
    itemType: 'challenge',
    category: 'Bootstrap 5',
    difficulty: 'Medium',
    order: 4,
    hazardCount: 3,
    starterCode: `<!-- HAZARD // 04: BROKEN BOOTSTRAP 5 GRID COLUMNS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<style>
  body { background-color: #081819; color: #F2F7F7; font-family: sans-serif; padding: 20px; }
  .bs-card {
    background: #0D2426;
    border: 1px solid #1B4D50;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 16px;
  }
  .badge-tag {
    background: #116466;
    color: #D9B08C;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
  }
</style>

<div class="container">
  <!-- BUG: Missing Bootstrap 'row' wrapper container -->
  <div class="broken-wrapper">
    <!-- BUG: Hardcoded static column widths without responsive breakpoints -->
    <div class="col-4">
      <div class="bs-card">
        <span class="badge-tag">MODULE 01</span>
        <h4 class="mt-2 text-white">Syntax Inspection</h4>
        <p class="text-secondary small">Identify unclosed HTML tags and broken parent-child nesting.</p>
      </div>
    </div>

    <div class="col-4">
      <div class="bs-card">
        <span class="badge-tag">MODULE 02</span>
        <h4 class="mt-2 text-white">Flexbox Mastery</h4>
        <p class="text-secondary small">Direct container axes, justify distribution, and alignment.</p>
      </div>
    </div>

    <div class="col-4">
      <div class="bs-card">
        <span class="badge-tag">MODULE 03</span>
        <h4 class="mt-2 text-white">Grid Proportions</h4>
        <p class="text-secondary small">Multi-track fractional layouts and gap distribution.</p>
      </div>
    </div>
  </div>
</div>`,
    targetHtml: `<div class="container" style="background:#081819;color:#F2F7F7;font-family:sans-serif;padding:20px;">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div style="background:#0D2426;border:1px solid #1B4D50;border-radius:12px;padding:20px;">
        <span style="background:#116466;color:#D9B08C;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:700;">MODULE 01</span>
        <h4 style="margin-top:8px;color:white;">Syntax Inspection</h4>
        <p style="color:#94B4B5;font-size:13px;">Identify unclosed HTML tags and broken parent-child nesting.</p>
      </div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div style="background:#0D2426;border:1px solid #1B4D50;border-radius:12px;padding:20px;">
        <span style="background:#116466;color:#D9B08C;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:700;">MODULE 02</span>
        <h4 style="margin-top:8px;color:white;">Flexbox Mastery</h4>
        <p style="color:#94B4B5;font-size:13px;">Direct container axes, justify distribution, and alignment.</p>
      </div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div style="background:#0D2426;border:1px solid #1B4D50;border-radius:12px;padding:20px;">
        <span style="background:#116466;color:#D9B08C;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:700;">MODULE 03</span>
        <h4 style="margin-top:8px;color:white;">Grid Proportions</h4>
        <p style="color:#94B4B5;font-size:13px;">Multi-track fractional layouts and gap distribution.</p>
      </div>
    </div>
  </div>
</div>`,
    expectedRules: [
      {
        id: 'row-class',
        description: 'Wrap column elements inside a Bootstrap class="row" (or class="row g-3")',
        pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*["\']',
        ruleType: 'regex'
      },
      {
        id: 'col-12-class',
        description: 'Provide col-12 for mobile viewport stacking',
        pattern: 'col-12',
        ruleType: 'regex'
      },
      {
        id: 'col-lg-4-class',
        description: 'Provide col-lg-4 for 3-card desktop distribution',
        pattern: 'col-lg-4',
        ruleType: 'regex'
      }
    ],
    hints: [
      'Change <div class="broken-wrapper"> to <div class="row g-3"> to create the grid row',
      'Change each column class to class="col-12 col-md-6 col-lg-4" so cards resize responsively across mobile, tablet, and desktop'
    ]
  },

  // --- 5. CUSTOM TEMPLATE: DEVELOPER HERO SHOWCASE (STEP-BY-STEP) ---
  {
    title: 'Custom Template: Bento Developer Hero Showcase',
    summary: 'Construct a responsive high-impact developer hero showcase section with live badge, headline, and CTA group.',
    itemType: 'custom-template',
    category: 'Templates',
    difficulty: 'Medium',
    order: 5,
    hazardCount: 4,
    recognizedSections: [
      '1. Hero Blueprint Header & Telemetry Tag',
      '2. Display Heading & Subtitle Value Proposition',
      '3. High-Contrast Action Button Group',
      '4. Live Metrics Pill Strip'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Construct the Blueprint Hero Container',
        easyExplanation: 'Create the outer section with a deep dark background (#081819) and subtle border (#1B4D50).',
        howToBuild: 'Use <section class="bento-hero"> with padding and border radius.',
        checkRule: 'bento-hero'
      },
      {
        stepNumber: 2,
        title: 'Add the Telemetry Status Badge',
        easyExplanation: 'Add a small monospace status pill showing live system readiness.',
        howToBuild: 'Add <div class="telemetry-pill">SYSTEM STATUS // OPTIMAL</div>.',
        checkRule: 'telemetry-pill'
      },
      {
        stepNumber: 3,
        title: 'Insert the Editorial Display Heading',
        easyExplanation: 'Add the main h1 title with high contrast and italic emphasis.',
        howToBuild: 'Add <h1>Front-End Precision &amp; <span>Code Agility</span></h1>.',
        checkRule: '<h1>'
      },
      {
        stepNumber: 4,
        title: 'Assemble the Action Button Group',
        easyExplanation: 'Create two rounded pill buttons for primary and secondary actions.',
        howToBuild: 'Add a container with .btn-primary (#D9B08C) and .btn-outline buttons.',
        checkRule: 'btn-primary'
      }
    ],
    starterCode: `<!-- CUSTOM TEMPLATE STEP-BY-STEP BUILDER -->
<style>
  body {
    background: #081819;
    color: #F2F7F7;
    font-family: 'Inter', sans-serif;
    padding: 32px;
  }
  /* TODO: Complete step 1 to 4 styling */
</style>

<!-- STEP 1: Add container with class="bento-hero" -->
<div>
  <!-- STEP 2: Add div with class="telemetry-pill" -->
  
  <!-- STEP 3: Add <h1> title with <span> highlight -->
  
  <!-- STEP 4: Add button with class="btn-primary" -->
</div>`,
    targetHtml: `<section class="bento-hero" style="background:#0D2426;border:1px solid #1B4D50;border-radius:16px;padding:36px;font-family:sans-serif;">
  <div class="telemetry-pill" style="display:inline-block;background:#116466;color:#D9B08C;border:1px solid #D9B08C;font-family:monospace;font-size:11px;font-weight:bold;padding:4px 12px;border-radius:20px;letter-spacing:1px;margin-bottom:16px;">
    SYSTEM STATUS // OPTIMAL
  </div>
  <h1 style="font-size:32px;font-weight:bold;margin:0 0 12px 0;color:#F2F7F7;">
    Front-End Precision &amp; <span style="color:#D9B08C;font-style:italic;">Code Agility</span>
  </h1>
  <p style="color:#94B4B5;font-size:15px;max-width:540px;margin-bottom:24px;">
    Build scalable UI modules, isolate layout regressions, and benchmark rendering efficiency in real time.
  </p>
  <div style="display:flex;gap:12px;">
    <button class="btn-primary" style="background:#D9B08C;color:#081819;border:none;padding:10px 24px;border-radius:9999px;font-weight:bold;cursor:pointer;">
      Get Started Now
    </button>
  </div>
</section>`,
    expectedRules: [
      {
        id: 'hero-class',
        description: 'Add class="bento-hero" to the outer container',
        pattern: 'class=["\'][^"\']*\\bbento-hero\\b[^"\']*["\']',
        ruleType: 'regex'
      },
      {
        id: 'telemetry-class',
        description: 'Add class="telemetry-pill" with status text',
        pattern: 'class=["\'][^"\']*\\btelemetry-pill\\b[^"\']*["\']',
        ruleType: 'regex'
      },
      {
        id: 'heading-tag',
        description: 'Add an <h1> heading element',
        pattern: '<h1[\\s\\S]*?<\\/h1>',
        ruleType: 'regex'
      },
      {
        id: 'btn-primary-class',
        description: 'Add a button with class="btn-primary"',
        pattern: 'class=["\'][^"\']*\\bbtn-primary\\b[^"\']*["\']',
        ruleType: 'regex'
      }
    ],
    hints: [
      'Step 1: Set <section class="bento-hero"> on the outer wrapper',
      'Step 2: Add <div class="telemetry-pill">SYSTEM STATUS // OPTIMAL</div>',
      'Step 3: Add <h1>Front-End Precision & <span>Code Agility</span></h1>',
      'Step 4: Add <button class="btn-primary">Get Started Now</button>'
    ]
  }
];

export async function seedDatabase() {
  if (isMongoLive) {
    try {
      const count = await StudioItem.countDocuments();
      if (count === 0) {
        console.log('[Seed] Seeding Studio items into MongoDB...');
        await StudioItem.insertMany(SEED_DATA);
        console.log(`[Seed] Seeded ${SEED_DATA.length} Studio challenges & games.`);
      } else {
        console.log(`[Seed] MongoDB already contains ${count} studio items.`);
      }
    } catch (err) {
      console.error('[Seed] MongoDB seed error:', err.message);
    }
  } else {
    // Check file store
    const existing = FileStore.getStudioItems();
    if (existing.length === 0) {
      console.log('[Seed] Seeding Studio items into persistent file store...');
      SEED_DATA.forEach(item => FileStore.saveStudioItem(item));
      console.log(`[Seed] Seeded ${SEED_DATA.length} items to db.json.`);
    } else {
      console.log(`[Seed] File store already contains ${existing.length} studio items.`);
    }
  }
}
