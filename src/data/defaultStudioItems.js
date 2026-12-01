// Default built-in Studio Items for CodeSpot
// Styled with CodieGen UI theme (#08090A, #0E1015, #8F7CE4)

export const DEFAULT_STUDIO_ITEMS = [
  // HTML Data Tables: Enterprise Financial Metrics & Asset Breakdown
  {
  "_id": "topic-html-tables",
  "title": "HTML Data Tables: Enterprise Financial Metrics & Asset Breakdown",
  "summary": "Inspect and resolve critical semantic and accessibility defects in an enterprise tabular dataset: invalid column spanning, missing grouping elements, and unscoped header cells.",
  "itemType": "challenge",
  "category": "HTML Tables",
  "difficulty": "Beginner",
  "order": 1,
  "hazardCount": 3,
  "starterCode": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Asset Table</title>\n  <style>\n    body {\n      background: #0B0F17;\n      color: #F8FAFC;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n      padding: 24px;\n    }\n    .table-container {\n      max-width: 650px;\n      margin: 0 auto;\n      border: 1px solid #1E293B;\n      border-radius: 12px;\n      overflow: hidden;\n      background: #0E131B;\n    }\n    table {\n      width: 100%;\n      border-collapse: collapse;\n      text-align: left;\n      font-size: 13px;\n    }\n    th {\n      padding: 14px 16px;\n      color: #22D3EE;\n      font-size: 11px;\n      background: #121824;\n      border-bottom: 2px solid #22D3EE;\n    }\n    td {\n      padding: 12px 16px;\n      border-bottom: 1px solid #1A2234;\n      color: #CBD5E1;\n    }\n    .banner-cell {\n      background: rgba(16, 185, 129, 0.1);\n      color: #10B981;\n      font-weight: 600;\n      text-align: center;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"table-container\">\n    <!-- MISTAKE 2: Missing <thead> and <tbody> semantic wrappers -->\n    <table>\n      <!-- MISTAKE 3: <th> tags are missing scope=\"col\" attribute -->\n      <tr>\n        <th>Asset Name</th>\n        <th>Market Capitalization</th>\n        <th>24h Trading Volume</th>\n      </tr>\n      <tr>\n        <td>Bitcoin Core</td>\n        <td>$1,340,920,000</td>\n        <td>$48,120,400</td>\n      </tr>\n      <tr>\n        <td>Ethereum Node</td>\n        <td>$412,850,000</td>\n        <td>$24,680,100</td>\n      </tr>\n      <tr>\n        <!-- MISTAKE 1: colspan=\"4\" in a 3-column table spills out of bounds! -->\n        <td colspan=\"4\" class=\"banner-cell\">\n          Verified Real-Time Telemetry Feed Across 3 Verified Markets\n        </td>\n      </tr>\n    </table>\n  </div>\n</body>\n</html>",
  "expectedRules": [
    {
      "id": "tab-col-overflow",
      "description": "Fix Colspan Over-Allocation: The summary banner row uses colspan=\"4\" in a 3-column table, which forces subsequent cells to spill outside the table boundary.",
      "hint": "Count the total columns in the header (Asset Name, Market Cap, 24h Volume = 3 columns). Set colspan=\"3\" on the summary cell so it spans the exact width.",
      "ruleType": "regex",
      "pattern": "colspan\\s*=\\s*[\"']3[\"']"
    },
    {
      "id": "tab-missing-thead",
      "description": "Implement Semantic Table Partitioning (thead & tbody): Table rows are rendered as loose children inside <table> without <thead> or <tbody> grouping elements, violating HTML5 semantic structure.",
      "hint": "Wrap the header <tr> with <thead>...</thead> and the data rows with <tbody>...</tbody>.",
      "ruleType": "regex",
      "pattern": "<thead[\\s\\S]*?<\\/thead>[\\s\\S]*?<tbody[\\s\\S]*?<\\/tbody>"
    },
    {
      "id": "tab-unscoped-th",
      "description": "Add Accessible Column Scope (scope=\"col\"): Header cells in the first row are plain <th> elements missing the scope=\"col\" attribute required for assistive screen readers.",
      "hint": "Add scope=\"col\" to all column header cells: <th scope=\"col\">Asset Name</th>.",
      "ruleType": "regex",
      "pattern": "<th[^>]*scope\\s*=\\s*[\"']col[\"'][^>]*>"
    }
  ]
},

  // HTML Form: Developer Onboarding & Validation Gateway
  {
  "_id": "topic-html-forms",
  "title": "HTML Form: Developer Onboarding & Validation Gateway",
  "summary": "Fix missing input types, broken label associations, unvalidated constraints, and missing payload attributes in a registration form.",
  "itemType": "challenge",
  "category": "HTML Forms",
  "difficulty": "Beginner",
  "order": 2,
  "hazardCount": 3,
  "starterCode": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Developer Portal Form</title>\n  <style>\n    body {\n      background: #0B0F17;\n      color: #F8FAFC;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n      padding: 24px;\n    }\n    .form-card {\n      max-width: 440px;\n      margin: 0 auto;\n      background: #0E131B;\n      border: 1px solid #1E293B;\n      border-radius: 16px;\n      padding: 32px;\n    }\n    .field-group { margin-bottom: 20px; }\n    label { display: block; font-size: 12px; font-weight: 600; color: #38BDF8; margin-bottom: 6px; }\n    input {\n      width: 100%;\n      box-sizing: border-box;\n      padding: 12px 14px;\n      background: #080C12;\n      border: 1px solid #1E293B;\n      border-radius: 8px;\n      color: #FFFFFF;\n      font-size: 14px;\n    }\n    button {\n      width: 100%;\n      padding: 12px;\n      border-radius: 8px;\n      border: none;\n      background: linear-gradient(135deg, #22D3EE 0%, #10B981 100%);\n      color: #07090D;\n      font-weight: 700;\n      cursor: pointer;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"form-card\">\n    <h2>Developer Registration</h2>\n    <form action=\"/api/register\" method=\"POST\">\n      <!-- MISTAKE 1 & 3: Label lacks for attribute, input lacks id & name attributes -->\n      <div class=\"field-group\">\n        <label>Work Email Address</label>\n        <!-- MISTAKE 2: type=\"text\" instead of type=\"email\" with required -->\n        <input type=\"text\" placeholder=\"developer@company.com\" />\n      </div>\n\n      <!-- MISTAKE 1 & 3: Label lacks for attribute, input lacks id & name attributes -->\n      <div class=\"field-group\">\n        <label>Master Password</label>\n        <!-- MISTAKE 2: type=\"text\" instead of type=\"password\" with required -->\n        <input type=\"text\" placeholder=\"••••••••••••\" />\n      </div>\n\n      <button type=\"submit\">Complete Registration →</button>\n    </form>\n  </div>\n</body>\n</html>",
  "expectedRules": [
    {
      "id": "form-unlinked-label",
      "description": "Bind Labels to Inputs with for & id Attributes: Labels are orphaned with no for attribute, preventing clicks on labels from focusing the corresponding form controls.",
      "hint": "Add matching for and id attributes to each pair, e.g. <label for=\"user-email\"> and <input id=\"user-email\">.",
      "ruleType": "regex",
      "pattern": "<label[^>]*for\\s*=\\s*[\"'][^\"']+[\"'][\\s\\S]*?<input[^>]*id\\s*=\\s*[\"'][^\"']+[\"']"
    },
    {
      "id": "form-missing-types",
      "description": "Assign Dedicated type=\"email\" and type=\"password\": Email and password fields are using generic type=\"text\", which leaves passwords exposed as plain text and skips browser email validation.",
      "hint": "Update inputs to use type=\"email\" and type=\"password\" with the required attribute.",
      "ruleType": "regex",
      "pattern": "type\\s*=\\s*[\"']email[\"'][\\s\\S]*?type\\s*=\\s*[\"']password[\"']"
    },
    {
      "id": "form-missing-names",
      "description": "Provide Form Control name Attributes for Payload Serialization: Input fields lack name attributes, causing them to be completely ignored when the form is submitted via FormData.",
      "hint": "Add name=\"email\" and name=\"password\" to the respective input elements.",
      "ruleType": "regex",
      "pattern": "name\\s*=\\s*[\"']email[\"'][\\s\\S]*?name\\s*=\\s*[\"']password[\"']"
    }
  ]
},

  // CSS Transforms: 3D Isometric Card & Perspective Stage
  {
  "_id": "topic-css-transforms",
  "title": "CSS Transforms: 3D Isometric Card & Perspective Stage",
  "summary": "Debug syntax errors, transform origin clipping, and missing 3D perspective depth on an isometric interactive card stack.",
  "itemType": "challenge",
  "category": "CSS Transforms",
  "difficulty": "Intermediate",
  "order": 3,
  "hazardCount": 3,
  "starterCode": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>3D Transform Practice</title>\n  <style>\n    body {\n      background: #07090D;\n      color: #F8FAFC;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      min-height: 100vh;\n      margin: 0;\n    }\n    /* MISTAKE 2: Parent is missing perspective property (e.g. perspective: 1000px) */\n    .perspective-stage {\n      /* perspective needed here */\n    }\n    .card-3d {\n      width: 320px;\n      height: 200px;\n      background: linear-gradient(135deg, #0E131B 0%, #161F2E 100%);\n      border: 1px solid rgba(34, 211, 238, 0.4);\n      border-radius: 16px;\n      padding: 24px;\n      /* MISTAKE 3: Missing transform-style: preserve-3d */\n\n      /* MISTAKE 1: Unitless translate(20, -10) is rejected by browser CSS engines! */\n      transform: rotateX(16deg) rotateY(-18deg) translate(20, -10);\n    }\n    .chip {\n      display: inline-block;\n      padding: 4px 10px;\n      border-radius: 6px;\n      background: rgba(34, 211, 238, 0.15);\n      color: #22D3EE;\n      font-size: 11px;\n    }\n    h3 { margin: 16px 0 8px 0; color: #FFFFFF; font-size: 18px; }\n    p { color: #94A3B8; font-size: 12px; }\n  </style>\n</head>\n<body>\n  <div class=\"perspective-stage\">\n    <div class=\"card-3d\">\n      <span class=\"chip\">3D SPATIAL ENGINE</span>\n      <h3>Isometric Transform Node</h3>\n      <p>Fix unitless translate, add perspective, and preserve 3D coordinate space.</p>\n    </div>\n  </div>\n</body>\n</html>",
  "expectedRules": [
    {
      "id": "tf-unitless-translate",
      "description": "Add Required Units to translate() Function: The translate(30, 20) call has unitless numbers, causing browsers to reject the entire transform declaration as invalid syntax.",
      "hint": "CSS translate() requires explicit units like px, rem, or %, e.g. translate(30px, 20px).",
      "ruleType": "regex",
      "pattern": "translate\\s*\\(\\s*-?\\d+px\\s*,\\s*-?\\d+px\\s*\\)"
    },
    {
      "id": "tf-missing-perspective",
      "description": "Declare perspective on the Parent Stage: The parent container is missing a perspective property, which flattens rotateX and rotateY 3D rotations into distorted 2D skew.",
      "hint": "Add perspective: 1000px (or similar depth value) to .perspective-stage.",
      "ruleType": "regex",
      "pattern": "perspective\\s*:\\s*\\d+px"
    },
    {
      "id": "tf-broken-origin",
      "description": "Configure transform-style: preserve-3d: The card stack children lose their spatial Z-index because transform-style: preserve-3d is missing.",
      "hint": "Add transform-style: preserve-3d to the rotating card element so child layers maintain their 3D coordinate space.",
      "ruleType": "regex",
      "pattern": "transform-style\\s*:\\s*preserve-3d"
    }
  ]
},

  // CSS Flexbox: Responsive Header Bar & Ellipsis Safeguard
  {
  "_id": "topic-css-flexbox",
  "title": "CSS Flexbox: Responsive Header Bar & Ellipsis Safeguard",
  "summary": "Resolve text truncation clipping, axis alignment conflict, and rigid flex-shrink overflow on a responsive navigation bar.",
  "itemType": "challenge",
  "category": "CSS Flexbox",
  "difficulty": "Intermediate",
  "order": 4,
  "hazardCount": 3,
  "starterCode": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Flexbox Navbar Practice</title>\n  <style>\n    body {\n      background: #07090D;\n      color: #F8FAFC;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n      padding: 24px;\n    }\n    .navbar {\n      display: flex;\n      /* MISTAKE 2: justify-content: center bunches all elements in the center! */\n      justify-content: center;\n      align-items: center;\n      background: #0E131B;\n      border: 1px solid #1E293B;\n      border-radius: 14px;\n      padding: 12px 20px;\n      max-width: 780px;\n      margin: 0 auto;\n      gap: 16px;\n    }\n    .brand {\n      color: #22D3EE;\n      font-weight: 700;\n      flex-shrink: 0;\n    }\n    .user-profile {\n      display: flex;\n      align-items: center;\n      /* MISTAKE 1: Missing min-width: 0 causes flex item to blow out container width! */\n      flex: 1;\n    }\n    .user-info {\n      /* min-width: 0 needed to allow text-overflow: ellipsis */\n    }\n    .user-email {\n      font-size: 11px;\n      color: #64748B;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n    .actions {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      /* MISTAKE 3: Missing flex-wrap: wrap causes action buttons to clip off-screen */\n      flex-shrink: 0;\n    }\n    .btn {\n      padding: 6px 12px;\n      border-radius: 8px;\n      border: 1px solid #1E293B;\n      background: #121824;\n      color: #CBD5E1;\n      font-size: 12px;\n    }\n  </style>\n</head>\n<body>\n  <nav class=\"navbar\">\n    <div class=\"brand\">&lt;/&gt; CodeSpot</div>\n    <div class=\"user-profile\">\n      <div class=\"user-info\">\n        <div class=\"user-email\">lavanyanethala73_enterprise_verified_domain_account@platform.dev</div>\n      </div>\n    </div>\n    <div class=\"actions\">\n      <button class=\"btn\">Settings</button>\n      <button class=\"btn\">Publish</button>\n    </div>\n  </nav>\n</body>\n</html>",
  "expectedRules": [
    {
      "id": "flex-min-width-zero",
      "description": "Apply min-width: 0 on Flex Item with Ellipsis: By default, flex items have min-width: auto. Without min-width: 0, text truncation fails and forces the container to blow out horizontally.",
      "hint": "Add min-width: 0 to the flex item holding the user email title to allow text-overflow: ellipsis to engage.",
      "ruleType": "regex",
      "pattern": "min-width\\s*:\\s*0"
    },
    {
      "id": "flex-axis-alignment",
      "description": "Align Main Axis with justify-content: space-between: The navbar is using justify-content: center, which clumps the brand logo, search bar, and action buttons together in the middle.",
      "hint": "Change justify-content to space-between to evenly distribute items along the main axis.",
      "ruleType": "regex",
      "pattern": "justify-content\\s*:\\s*space-between"
    },
    {
      "id": "flex-wrap-responsive",
      "description": "Enable Flex Wrapping for Responsive Adaptation: Action chips become clipped on narrower viewports because flex-wrap: wrap is missing from the actions container.",
      "hint": "Add flex-wrap: wrap (or flex-shrink: 1) so secondary buttons gracefully wrap when container space contracts.",
      "ruleType": "regex",
      "pattern": "flex-wrap\\s*:\\s*wrap"
    }
  ]
},

  // 1. FLEXBOX ARENA GAME
  {
    _id: 'seed-game-flexbox-01',
    title: 'Flexbox Arena: Space Shuttle Docking Bay',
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
    background: #0E1015;
    border: 2px dashed #232838;
    border-radius: 12px;
    padding: 16px;
    /* TODO: Apply flexbox rules to align capsules */
  }
  .capsule {
    width: 70px;
    height: 70px;
    background: #12151D;
    color: #8F7CE4;
    border: 1px solid #8F7CE4;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: monospace;
    font-weight: bold;
    font-size: 13px;
    box-shadow: 0 0 15px rgba(143, 124, 228, 0.15);
  }
</style>

<div class="docking-bay">
  <div class="capsule">CAP-A</div>
  <div class="capsule">CAP-B</div>
  <div class="capsule">CAP-C</div>
</div>`,
    targetHtml: `<div style="height:240px;background:#0E1015;border:2px solid #8F7CE4;border-radius:12px;padding:16px;display:flex;justify-content:space-between;align-items:center;">
  <div style="width:70px;height:70px;background:#12151D;color:#8F7CE4;border:1px solid #8F7CE4;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:bold;box-shadow:0 0 15px rgba(143, 124, 228,0.2);">CAP-A</div>
  <div style="width:70px;height:70px;background:#12151D;color:#8F7CE4;border:1px solid #8F7CE4;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:bold;box-shadow:0 0 15px rgba(143, 124, 228,0.2);">CAP-B</div>
  <div style="width:70px;height:70px;background:#12151D;color:#8F7CE4;border:1px solid #8F7CE4;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:bold;box-shadow:0 0 15px rgba(143, 124, 228,0.2);">CAP-C</div>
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

  // 2. GRID SNIPER GAME
  {
    _id: 'seed-game-grid-02',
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
    background: #08090A;
    border: 2px solid #232838;
    border-radius: 12px;
    padding: 16px;
    /* TODO: Set display grid, columns 1fr 2fr 1fr, and 16px gap */
  }
  .node {
    background: #0E1015;
    border: 1px solid #1F2430;
    border-radius: 8px;
    padding: 20px;
    text-align: center;
    color: #94A3B8;
    font-family: monospace;
    font-size: 13px;
  }
  .node.center {
    background: #12151D;
    color: #8F7CE4;
    border-color: #8F7CE4;
    font-weight: bold;
    box-shadow: 0 0 15px rgba(143, 124, 228, 0.15);
  }
</style>

<div class="radar-grid">
  <div class="node">TRACK // LEFT (1fr)</div>
  <div class="node center">TARGET SCANNER (2fr)</div>
  <div class="node">TRACK // RIGHT (1fr)</div>
</div>`,
    targetHtml: `<div style="background:#08090A;border:2px solid #8F7CE4;border-radius:12px;padding:16px;display:grid;grid-template-columns:1fr 2fr 1fr;gap:16px;">
  <div style="background:#0E1015;border:1px solid #1F2430;border-radius:8px;padding:20px;text-align:center;color:#94A3B8;font-family:monospace;font-size:13px;">TRACK // LEFT (1fr)</div>
  <div style="background:#12151D;color:#8F7CE4;border:1px solid #8F7CE4;border-radius:8px;padding:20px;text-align:center;font-family:monospace;font-size:13px;font-weight:bold;box-shadow:0 0 15px rgba(143, 124, 228,0.15);">TARGET SCANNER (2fr)</div>
  <div style="background:#0E1015;border:1px solid #1F2430;border-radius:8px;padding:20px;text-align:center;color:#94A3B8;font-family:monospace;font-size:13px;">TRACK // RIGHT (1fr)</div>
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

  // 3. HAZARD: Z-INDEX STACKING CONTEXT
  {
    _id: 'seed-hazard-zindex-03',
    title: 'Stacking Context: Dropdown Clipped Behind Card',
    summary: 'A positioned dropdown menu is trapped beneath a neighboring card due to opacity creating an isolated stacking context.',
    itemType: 'challenge',
    category: 'CSS Stacking',
    difficulty: 'Medium',
    order: 3,
    hazardCount: 2,
    starterCode: `<!-- HAZARD // 03: Z-INDEX STACKING CONTEXT TRAP -->
<style>
  .dashboard {
    display: flex;
    gap: 20px;
    background: #08090A;
    padding: 30px;
    font-family: 'Inter', sans-serif;
  }
  .card-left {
    position: relative;
    /* BUG: opacity 0.99 creates a new stacking context that traps its z-index children! */
    opacity: 0.99;
    z-index: 10;
    background: #0E1015;
    border: 1px solid #1F2430;
    border-radius: 12px;
    padding: 24px;
    width: 220px;
  }
  .dropdown {
    position: absolute;
    top: 60px;
    left: 20px;
    width: 260px;
    background: #12151D;
    border: 1px solid #8F7CE4;
    border-radius: 8px;
    padding: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.8);
    /* Despite z-index: 9999, it cannot escape card-left context! */
    z-index: 9999;
  }
  .card-right {
    position: relative;
    z-index: 20;
    background: #12151D;
    border: 1px solid #232838;
    border-radius: 12px;
    padding: 24px;
    width: 220px;
  }
</style>

<div class="dashboard">
  <div class="card-left">
    <div style="color: #8F7CE4; font-weight: bold;">User Profile</div>
    <div class="dropdown">
      <div style="color: white; font-weight: bold; margin-bottom: 4px;">Account Settings</div>
      <div style="color: #94A3B8; font-size: 12px;">This dropdown must appear in front of Card Right!</div>
    </div>
  </div>
  
  <div class="card-right">
    <div style="color: white; font-weight: bold;">Analytics Feed</div>
    <p style="color: #94A3B8; font-size: 12px; margin-top: 8px;">Notice how this card sits above or below the dropdown.</p>
  </div>
</div>`,
    targetHtml: `<div style="display:flex;gap:20px;background:#08090A;padding:30px;font-family:sans-serif;">
  <div style="position:relative;z-index:30;background:#0E1015;border:1px solid #1F2430;border-radius:12px;padding:24px;width:220px;">
    <div style="color:#8F7CE4;font-weight:bold;">User Profile</div>
    <div style="position:absolute;top:60px;left:20px;width:260px;background:#12151D;border:1px solid #8F7CE4;border-radius:8px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,0.8);z-index:9999;">
      <div style="color:white;font-weight:bold;margin-bottom:4px;">Account Settings</div>
      <div style="color:#94A3B8;font-size:12px;">This dropdown must appear in front of Card Right!</div>
    </div>
  </div>
  <div style="position:relative;z-index:20;background:#12151D;border:1px solid #232838;border-radius:12px;padding:24px;width:220px;">
    <div style="color:white;font-weight:bold;">Analytics Feed</div>
    <p style="color:#94A3B8;font-size:12px;margin-top:8px;">Notice how this card sits above or below the dropdown.</p>
  </div>
</div>`,
    expectedRules: [
      {
        id: 'remove-opacity-trap',
        description: 'Remove opacity: 0.99 from .card-left (or set card-left z-index higher than card-right)',
        pattern: 'card-left[\\s\\S]*?z-index\\s*:\\s*(?:3[0-9]|[4-9][0-9]|[1-9][0-9]{2,})',
        ruleType: 'regex'
      },
      {
        id: 'proper-stacking',
        description: 'Ensure dropdown has high z-index and card-left is elevated',
        pattern: 'dropdown[\\s\\S]*?z-index',
        ruleType: 'regex'
      }
    ],
    hints: [
      'In CSS, opacity < 1 creates a new stacking context that traps all child z-index values inside!',
      'To make the dropdown float over Card Right, remove "opacity: 0.99" from .card-left and give .card-left a z-index higher than .card-right (e.g. z-index: 30).'
    ]
  },

  // 4. HAZARD: FLEXBOX MIN-WIDTH CHILD OVERFLOW
  {
    _id: 'seed-hazard-flex-overflow-04',
    title: 'Flexbox Hazard: Truncated Text Overflow Squeeze',
    summary: 'A long URL inside a flex child refuses to truncate and breaks parent container bounds due to default min-width: auto.',
    itemType: 'challenge',
    category: 'CSS Flexbox',
    difficulty: 'Easy',
    order: 4,
    hazardCount: 2,
    starterCode: `<!-- HAZARD // 04: FLEXBOX CHILD MIN-WIDTH OVERFLOW -->
<style>
  .card-container {
    max-width: 380px;
    background: #0E1015;
    border: 1px solid #1F2430;
    border-radius: 12px;
    padding: 20px;
    font-family: sans-serif;
  }
  .flex-row {
    display: flex;
    align-items: center;
    gap: 12px;
    /* BUG: In flexbox, flex children default to min-width: auto instead of 0! */
  }
  .icon-box {
    width: 40px;
    height: 40px;
    background: #12151D;
    border: 1px solid #232838;
    color: #8F7CE4;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    flex-shrink: 0;
  }
  .content-col {
    flex: 1;
    /* BUG: Without min-width: 0, text-overflow: ellipsis will NEVER work in flex children! */
  }
  .truncate-text {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #8F7CE4;
    font-family: monospace;
    font-size: 13px;
  }
</style>

<div class="card-container">
  <div class="flex-row">
    <div class="icon-box">⚡</div>
    <div class="content-col">
      <div style="font-weight: bold; color: white; margin-bottom: 2px;">Webhook Endpoint</div>
      <!-- Very long URL that overflows unless min-width: 0 is on the flex item -->
      <div class="truncate-text">https://api.codespot.dev/v2/webhooks/deployments/cluster-primary-us-east-zone-4a9f82d1c0</div>
    </div>
  </div>
</div>`,
    targetHtml: `<div style="max-width:380px;background:#0E1015;border:1px solid #1F2430;border-radius:12px;padding:20px;font-family:sans-serif;">
  <div style="display:flex;align-items:center;gap:12px;">
    <div style="width:40px;height:40px;background:#12151D;border:1px solid #232838;color:#8F7CE4;display:flex;align-items:center;justify-content:center;border-radius:8px;flex-shrink:0;">⚡</div>
    <div style="flex:1;min-width:0;">
      <div style="font-weight:bold;color:white;margin-bottom:2px;">Webhook Endpoint</div>
      <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#8F7CE4;font-family:monospace;font-size:13px;">https://api.codespot.dev/v2/webhooks/deployments/cluster-primary-us-east-zone-4a9f82d1c0</div>
    </div>
  </div>
</div>`,
    expectedRules: [
      {
        id: 'min-width-zero',
        description: 'Add min-width: 0 to .content-col to allow flex child truncation',
        pattern: 'min-width\\s*:\\s*0',
        ruleType: 'regex'
      },
      {
        id: 'truncate-rules',
        description: 'Verify text-overflow: ellipsis is retained',
        pattern: 'text-overflow\\s*:\\s*ellipsis',
        ruleType: 'regex'
      }
    ],
    hints: [
      'In Flexbox and Grid, children default to "min-width: auto". This prevents items from shrinking smaller than their text content!',
      'Add "min-width: 0;" inside ".content-col" to allow the browser to shrink it and enable text-overflow: ellipsis.'
    ]
  },

  // 5. CUSTOM TEMPLATE: BENTO HERO SHOWCASE
  {
    _id: 'seed-template-hero-05',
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
        easyExplanation: 'Create the outer section with an obsidian background (#08090A) and subtle border (#1F2430).',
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
        easyExplanation: 'Add the main h1 title with high contrast and neon highlight.',
        howToBuild: 'Add <h1>Front-End Precision &amp; <span>Code Agility</span></h1>.',
        checkRule: '<h1>'
      },
      {
        stepNumber: 4,
        title: 'Assemble the Action Button Group',
        easyExplanation: 'Create two rounded pill buttons for primary and secondary actions.',
        howToBuild: 'Add a container with .btn-primary (#8F7CE4) and .btn-outline buttons.',
        checkRule: 'btn-primary'
      }
    ],
    starterCode: `<!-- CUSTOM TEMPLATE STEP-BY-STEP BUILDER -->
<style>
  body {
    background: #08090A;
    color: #F8FAFC;
    font-family: 'Inter', sans-serif;
    padding: 32px;
  }
  .bento-hero {
    background: #0E1015;
    border: 1px solid #1F2430;
    border-radius: 16px;
    padding: 36px;
  }
  .telemetry-pill {
    display: inline-block;
    background: rgba(143, 124, 228, 0.1);
    color: #8F7CE4;
    border: 1px solid rgba(143, 124, 228, 0.3);
    font-family: monospace;
    font-size: 11px;
    font-weight: bold;
    padding: 4px 12px;
    border-radius: 20px;
    letter-spacing: 1px;
    margin-bottom: 16px;
  }
  .btn-primary {
    background: #8F7CE4;
    color: #08090A;
    border: none;
    padding: 10px 24px;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
  }
</style>

<!-- STEP 1: Add container with class="bento-hero" -->
<div class="bento-hero">
  <!-- STEP 2: Add div with class="telemetry-pill" -->
  <div class="telemetry-pill">SYSTEM STATUS // OPTIMAL</div>
  
  <!-- STEP 3: Add <h1> title with <span> highlight -->
  <h1 style="font-size: 32px; font-weight: bold; margin: 0 0 12px 0;">
    Front-End Precision &amp; <span style="color: #8F7CE4;">Code Agility</span>
  </h1>
  <p style="color: #94A3B8; font-size: 14px; max-width: 520px; margin-bottom: 24px;">
    Master modern layout mechanics, eradicate UI hazards, and build resilient frontend architectures.
  </p>
  
  <!-- STEP 4: Add button with class="btn-primary" -->
  <button class="btn-primary">Launch Practice Studio</button>
</div>`,
    targetHtml: `<section class="bento-hero" style="background:#0E1015;border:1px solid #1F2430;border-radius:16px;padding:36px;font-family:sans-serif;">
  <div class="telemetry-pill" style="display:inline-block;background:rgba(143, 124, 228,0.1);color:#8F7CE4;border:1px solid rgba(143, 124, 228,0.3);font-family:monospace;font-size:11px;font-weight:bold;padding:4px 12px;border-radius:20px;letter-spacing:1px;margin-bottom:16px;">
    SYSTEM STATUS // OPTIMAL
  </div>
  <h1 style="font-size:32px;font-weight:bold;margin:0 0 12px 0;color:#F8FAFC;">
    Front-End Precision &amp; <span style="color:#8F7CE4;">Code Agility</span>
  </h1>
  <p style="color:#94A3B8;font-size:14px;max-width:520px;margin-bottom:24px;">
    Master modern layout mechanics, eradicate UI hazards, and build resilient frontend architectures.
  </p>
  <button class="btn-primary" style="background:#8F7CE4;color:#08090A;border:none;padding:10px 24px;border-radius:8px;font-weight:bold;cursor:pointer;">
    Launch Practice Studio
  </button>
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
      'Step 3: Add <h1>Front-End Precision & <span style="color:#8F7CE4;">Code Agility</span></h1>',
      'Step 4: Add <button class="btn-primary">Launch Practice Studio</button>'
    ]
  }
];

export const DEFAULT_USER_PROGRESS = {
  userId: 'default_dev_user',
  solvedChallengeIds: [],
  pinnedIds: [],
  savedDrafts: {},
  gameStats: {},
  totalAttempts: 0,
  successfulPasses: 0,
  streakDays: 0,
  lastActiveDate: new Date().toISOString(),
  lastOpenedChallengeId: 'html-tables'
};
