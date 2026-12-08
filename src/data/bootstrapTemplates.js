/**
 * Bootstrap 5 Syllabus Templates (13 Topics × 3 Levels = 39 Templates)
 * Topics:
 * 1. Containers (container, container-fluid)
 * 2. Grid system (row, col)
 * 3. Breakpoints (xs, sm, md, lg, xl, xxl)
 * 4. Navbar
 * 5. Buttons (btn, variants)
 * 6. Colors and backgrounds
 * 7. Cards
 * 8. Spacing utilities (margin, padding)
 * 9. Carousel
 * 10. Forms in Bootstrap
 * 11. Position utilities
 * 12. Overflow utilities
 * 13. Alignment utilities
 */

export const BOOTSTRAP_TEMPLATES = [
  // 1. CONTAINERS
  {
    id: 'bs-container-basic',
    category: 'BOOTSTRAP',
    topic: 'Containers',
    subtopic: 'Containers · Basic',
    title: 'Containers Basic: Fix .container Class',
    difficulty: 'Basic',
    summary: 'Fix misspelled `contaner` class to `container` so content is centered with responsive padding.',
    objective: 'Change `class="contaner bg-light p-4"` to `class="container bg-light p-4"`.',
    errorlessHtml: `<div class="container bg-light p-4 rounded-3 border">
  <h4>Bootstrap Container</h4>
  <p class="mb-0">Centered responsive width.</p>
</div>`,
    starterCode: `<div class="contaner bg-light p-4 rounded-3 border">
  <h4>Bootstrap Container</h4>
  <p class="mb-0">Centered responsive width.</p>
</div>`,
    expectedRules: [
      { id: 'bsc-b1', shortLabel: 'Use .container', description: 'Fix contaner typo to container', hint: 'Rename contaner to container.', allPatterns: ['\\bcontainer\\b'], forbidPattern: '\\bcontaner\\b' }
    ],
    hints: ['Bootstrap uses .container for fixed-width responsive containers.']
  },
  {
    id: 'bs-container-medium',
    category: 'BOOTSTRAP',
    topic: 'Containers',
    subtopic: 'Containers · Medium',
    title: 'Containers Medium: Full-Width container-fluid',
    difficulty: 'Medium',
    summary: 'Use `container-fluid` for an edge-to-edge header banner.',
    objective: 'Replace `container-full` with `container-fluid`.',
    errorlessHtml: `<div class="container-fluid bg-primary text-white p-4">
  <h4>Full-Width Fluid Banner</h4>
</div>`,
    starterCode: `<div class="container-full bg-primary text-white p-4">
  <h4>Full-Width Fluid Banner</h4>
</div>`,
    expectedRules: [
      { id: 'bsc-m1', shortLabel: 'Use .container-fluid', description: 'Replace container-full with container-fluid', hint: 'Change container-full to container-fluid.', allPatterns: ['\\bcontainer-fluid\\b'], forbidPattern: '\\bcontainer-full\\b' }
    ],
    hints: ['Full-width containers in Bootstrap use container-fluid.']
  },
  {
    id: 'bs-container-hard',
    category: 'BOOTSTRAP',
    topic: 'Containers',
    subtopic: 'Containers · Hard',
    title: 'Containers Hard: Responsive container-md Breakpoint',
    difficulty: 'Hard',
    summary: 'Combine a `container-fluid` outer bar with a `container-md` inner content wrapper.',
    objective: 'Use `container-fluid` on the outer wrapper and `container-md` on the inner box.',
    errorlessHtml: `<div class="container-fluid bg-dark text-white py-3">
  <div class="container-md bg-secondary p-3 rounded">Responsive MD Container</div>
</div>`,
    starterCode: `<div class="container-fluid bg-dark text-white py-3">
  <div class="container-medium bg-secondary p-3 rounded">Responsive MD Container</div>
</div>`,
    expectedRules: [
      { id: 'bsc-h1', shortLabel: 'Use container-fluid & container-md', description: 'Replace container-medium with container-md', hint: 'Change container-medium to container-md.', allPatterns: ['\\bcontainer-fluid\\b', '\\bcontainer-md\\b'], forbidPattern: '\\bcontainer-medium\\b' }
    ],
    hints: ['Bootstrap responsive containers use container-sm, container-md, container-lg, etc.']
  },

  // 2. GRID SYSTEM (row, col)
  {
    id: 'bs-grid-basic',
    category: 'BOOTSTRAP',
    topic: 'Grid system (row, col)',
    subtopic: 'Grid system · Basic',
    title: 'Grid System Basic: Equal 3-Column Row',
    difficulty: 'Basic',
    summary: 'Fix missing `.row` wrapper and `.col` typo so 3 columns sit side by side.',
    objective: 'Wrap columns in `<div class="row g-3">` and fix `cols` to `col`.',
    errorlessHtml: `<div class="container py-3">
  <div class="row g-3">
    <div class="col">
      <div class="p-3 bg-primary text-white rounded">Col 1</div>
    </div>
    <div class="col">
      <div class="p-3 bg-primary text-white rounded">Col 2</div>
    </div>
    <div class="col">
      <div class="p-3 bg-primary text-white rounded">Col 3</div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container py-3">
  <div class="rows g-3">
    <div class="cols">
      <div class="p-3 bg-primary text-white rounded">Col 1</div>
    </div>
    <div class="col">
      <div class="p-3 bg-primary text-white rounded">Col 2</div>
    </div>
    <div class="col">
      <div class="p-3 bg-primary text-white rounded">Col 3</div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsg-b1', shortLabel: 'Use .row and .col', description: 'Fix rows → row and cols → col', hint: 'Change class="rows g-3" to class="row g-3" and cols to col.', allPatterns: ['\\brow\\b', '\\bcol\\b'], forbidPattern: '\\b(rows|cols)\\b' }
    ],
    hints: ['Bootstrap grid rows use .row and columns use .col.']
  },
  {
    id: 'bs-grid-medium',
    category: 'BOOTSTRAP',
    topic: 'Grid system (row, col)',
    subtopic: 'Grid system · Medium',
    title: 'Grid System Medium: 12-Column Split (8 + 4)',
    difficulty: 'Medium',
    summary: 'Fix an overflowing 12-column row (`col-8` + `col-6` = 14) to `col-8` + `col-4`.',
    objective: 'Change `col-6` to `col-4` so the main content and sidebar fit on one 12-column row.',
    errorlessHtml: `<div class="container py-3">
  <div class="row g-3">
    <div class="col-8">
      <div class="p-3 bg-light border rounded">Main (8)</div>
    </div>
    <div class="col-4">
      <div class="p-3 bg-dark text-white rounded">Sidebar (4)</div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container py-3">
  <div class="row g-3">
    <div class="col-8">
      <div class="p-3 bg-light border rounded">Main (8)</div>
    </div>
    <div class="col-6">
      <div class="p-3 bg-dark text-white rounded">Sidebar (4)</div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsg-m1', shortLabel: 'Use col-8 and col-4', description: 'Change col-6 to col-4 to total 12 columns', hint: 'Change col-6 to col-4.', allPatterns: ['\\bcol-8\\b', '\\bcol-4\\b'] }
    ],
    hints: ['Bootstrap grid rows have 12 columns total: 8 + 4 = 12.']
  },
  {
    id: 'bs-grid-hard',
    category: 'BOOTSTRAP',
    topic: 'Grid system (row, col)',
    subtopic: 'Grid system · Hard',
    title: 'Grid System Hard: Nested Row Inside Column',
    difficulty: 'Hard',
    summary: 'Fix a nested `.row` inside a `.col-12` with two equal `.col-6` child columns.',
    objective: 'Wrap the two `.col-6` blocks inside a nested `<div class="row g-2">`.',
    errorlessHtml: `<div class="container py-3">
  <div class="row">
    <div class="col-12 p-3 bg-light border rounded">
      <div class="row g-2">
        <div class="col-6">
          <div class="p-2 bg-primary text-white rounded">Nested A</div>
        </div>
        <div class="col-6">
          <div class="p-2 bg-primary text-white rounded">Nested B</div>
        </div>
      </div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container py-3">
  <div class="row">
    <div class="col-12 p-3 bg-light border rounded">
      <div class="g-2">
        <div class="col-6">
          <div class="p-2 bg-primary text-white rounded">Nested A</div>
        </div>
        <div class="col-6">
          <div class="p-2 bg-primary text-white rounded">Nested B</div>
        </div>
      </div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsg-h1', shortLabel: 'Add nested .row', description: 'Include class="row g-2" around nested col-6 elements', hint: 'Change <div class="g-2"> to <div class="row g-2">.', pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*g-2' }
    ],
    hints: ['Nested columns always need their own .row parent.']
  },

  // 3. BREAKPOINTS (xs, sm, md, lg, xl, xxl)
  {
    id: 'bs-bp-basic',
    category: 'BOOTSTRAP',
    topic: 'Breakpoints (xs–xxl)',
    subtopic: 'Breakpoints · Basic',
    title: 'Breakpoints Basic: Stack on Mobile, 2-Col on Medium',
    difficulty: 'Basic',
    summary: 'Fix `col-12 col-medium-6` to `col-12 col-md-6`.',
    objective: 'Replace `col-medium-6` with `col-md-6` on both cards.',
    errorlessHtml: `<div class="container py-3">
  <div class="row g-3">
    <div class="col-12 col-md-6">
      <div class="p-3 bg-info text-dark rounded">Card 1</div>
    </div>
    <div class="col-12 col-md-6">
      <div class="p-3 bg-info text-dark rounded">Card 2</div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container py-3">
  <div class="row g-3">
    <div class="col-12 col-medium-6">
      <div class="p-3 bg-info text-dark rounded">Card 1</div>
    </div>
    <div class="col-12 col-medium-6">
      <div class="p-3 bg-info text-dark rounded">Card 2</div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsbp-b1', shortLabel: 'Use col-md-6', description: 'Replace col-medium-6 with col-md-6', hint: 'Change col-medium-6 to col-md-6.', pattern: '(\\bcol-md-6\\b[\\s\\S]*?){2}', forbidPattern: 'col-medium-' }
    ],
    hints: ['Bootstrap medium breakpoint infix is md, not medium.']
  },
  {
    id: 'bs-bp-medium',
    category: 'BOOTSTRAP',
    topic: 'Breakpoints (xs–xxl)',
    subtopic: 'Breakpoints · Medium',
    title: 'Breakpoints Medium: Mobile (12), Tablet (sm-6), Desktop (lg-3)',
    difficulty: 'Medium',
    summary: 'Configure 1 column on xs, 2 on sm, and 4 on lg (`col-12 col-sm-6 col-lg-3`).',
    objective: 'Fix `col-xs-12` (invalid in BS5) to `col-12` and add `col-sm-6 col-lg-3`.',
    errorlessHtml: `<div class="container py-3">
  <div class="row g-2">
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">1</div>
    </div>
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">2</div>
    </div>
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">3</div>
    </div>
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">4</div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container py-3">
  <div class="row g-2">
    <div class="col-xs-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">1</div>
    </div>
    <div class="col-xs-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">2</div>
    </div>
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">3</div>
    </div>
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="p-3 bg-light border rounded">4</div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsbp-m1', shortLabel: 'Use col-12 (no -xs- in BS5)', description: 'Replace col-xs-12 with col-12', hint: 'In Bootstrap 5, extra-small uses col-12 without xs.', allPatterns: ['\\bcol-12\\b', '\\bcol-sm-6\\b', '\\bcol-lg-3\\b'], forbidPattern: 'col-xs-' }
    ],
    hints: ['Bootstrap 5 dropped -xs-; use col-12 for extra-small screens.']
  },
  {
    id: 'bs-bp-hard',
    category: 'BOOTSTRAP',
    topic: 'Breakpoints (xs–xxl)',
    subtopic: 'Breakpoints · Hard',
    title: 'Breakpoints Hard: Full sm → md → xl → xxl Scaling',
    difficulty: 'Hard',
    summary: 'Apply `col-12 col-sm-6 col-md-4 col-xl-3 col-xxl-2` responsive scaling.',
    objective: 'Fix `col-2xl-2` to `col-xxl-2` and ensure `col-xl-3` is present.',
    errorlessHtml: `<div class="container-fluid py-3">
  <div class="row g-2">
    <div class="col-12 col-sm-6 col-md-4 col-xl-3 col-xxl-2">
      <div class="p-3 bg-dark text-white rounded">Tile</div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container-fluid py-3">
  <div class="row g-2">
    <div class="col-12 col-sm-6 col-md-4 col-xl-3 col-2xl-2">
      <div class="p-3 bg-dark text-white rounded">Tile</div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsbp-h1', shortLabel: 'Use col-xl-3 & col-xxl-2', description: 'Replace col-2xl-2 with col-xxl-2', hint: 'Bootstrap uses xxl (not 2xl): col-xxl-2.', allPatterns: ['\\bcol-xl-3\\b', '\\bcol-xxl-2\\b'], forbidPattern: 'col-2xl-' }
    ],
    hints: ['Bootstrap 5 largest breakpoint is xxl, not 2xl.']
  },

  // 4. NAVBAR
  {
    id: 'bs-navbar-basic',
    category: 'BOOTSTRAP',
    topic: 'Navbar',
    subtopic: 'Navbar · Basic',
    title: 'Navbar Basic: Brand & Nav Links',
    difficulty: 'Basic',
    summary: 'Fix `nav-bar` typo to `navbar` and add `navbar-brand` on the logo link.',
    objective: 'Use `navbar navbar-expand-lg bg-light` and `navbar-brand`.',
    errorlessHtml: `<nav class="navbar navbar-expand-lg bg-light px-3 border rounded">
  <a class="navbar-brand fw-bold" href="#">CodeSpot</a>
  <div class="navbar-nav">
    <a class="nav-link active" href="#">Home</a>
    <a class="nav-link" href="#">Tasks</a>
  </div>
</nav>`,
    starterCode: `<nav class="nav-bar navbar-expand-lg bg-light px-3 border rounded">
  <a class="brand fw-bold" href="#">CodeSpot</a>
  <div class="navbar-nav">
    <a class="nav-link active" href="#">Home</a>
    <a class="nav-link" href="#">Tasks</a>
  </div>
</nav>`,
    expectedRules: [
      { id: 'bsnav-b1', shortLabel: 'Use .navbar and .navbar-brand', description: 'Fix nav-bar → navbar and brand → navbar-brand', hint: 'Change nav-bar to navbar and brand to navbar-brand.', allPatterns: ['\\bnavbar\\b', '\\bnavbar-brand\\b'], forbidPattern: '\\bnav-bar\\b' }
    ],
    hints: ['Bootstrap navbar wrapper uses .navbar and logo uses .navbar-brand.']
  },
  {
    id: 'bs-navbar-medium',
    category: 'BOOTSTRAP',
    topic: 'Navbar',
    subtopic: 'Navbar · Medium',
    title: 'Navbar Medium: Dark Theme & Toggler',
    difficulty: 'Medium',
    summary: 'Configure `navbar-dark bg-dark` and fix `navbar-toggler` attributes.',
    objective: 'Add `navbar-dark bg-dark` and `navbar-toggler` on the menu button.',
    errorlessHtml: `<nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3 rounded">
  <a class="navbar-brand" href="#">CodeSpot</a>
  <button class="navbar-toggler" type="button">
    <span class="navbar-toggler-icon">
    </span>
  </button>
</nav>`,
    starterCode: `<nav class="navbar navbar-expand-lg bg-dark px-3 rounded">
  <a class="navbar-brand" href="#">CodeSpot</a>
  <button class="nav-toggle" type="button">
    <span class="navbar-toggler-icon">
    </span>
  </button>
</nav>`,
    expectedRules: [
      { id: 'bsnav-m1', shortLabel: 'Use navbar-dark & navbar-toggler', description: 'Add navbar-dark and replace nav-toggle with navbar-toggler', hint: 'Add navbar-dark to <nav> and change nav-toggle to navbar-toggler.', allPatterns: ['\\bnavbar-dark\\b', '\\bnavbar-toggler\\b'] }
    ],
    hints: ['Dark navbars need navbar-dark so text and toggler icon turn light.']
  },
  {
    id: 'bs-navbar-hard',
    category: 'BOOTSTRAP',
    topic: 'Navbar',
    subtopic: 'Navbar · Hard',
    title: 'Navbar Hard: Collapsible Menu with Search Form',
    difficulty: 'Hard',
    summary: 'Fix `collapse navbar-collapse` and `d-flex` search form inside a Bootstrap navbar.',
    objective: 'Ensure `navbar-collapse`, `me-auto`, and `d-flex` are properly set.',
    errorlessHtml: `<nav class="navbar navbar-expand-md bg-light px-3 border rounded">
  <a class="navbar-brand" href="#">CodeSpot</a>
  <div class="collapse navbar-collapse show">
    <ul class="navbar-nav me-auto">
      <li class="nav-item">
        <a class="nav-link" href="#">Docs</a>
      </li>
    </ul>
    <form class="d-flex">
      <input class="form-control form-control-sm" type="search" placeholder="Search" />
    </form>
  </div>
</nav>`,
    starterCode: `<nav class="navbar navbar-expand-md bg-light px-3 border rounded">
  <a class="navbar-brand" href="#">CodeSpot</a>
  <div class="navbar-menu">
    <ul class="navbar-nav me-auto">
      <li class="nav-item">
        <a class="nav-link" href="#">Docs</a>
      </li>
    </ul>
    <form class="flex">
      <input class="form-control form-control-sm" type="search" placeholder="Search" />
    </form>
  </div>
</nav>`,
    expectedRules: [
      { id: 'bsnav-h1', shortLabel: 'Use navbar-collapse & d-flex', description: 'Replace navbar-menu with collapse navbar-collapse show and flex with d-flex', hint: 'Use class="collapse navbar-collapse show" and class="d-flex".', allPatterns: ['\\bnavbar-collapse\\b', '\\bd-flex\\b'] }
    ],
    hints: ['Bootstrap flex utility is d-flex, not flex.']
  },

  // 5. BUTTONS (btn, variants)
  {
    id: 'bs-btn-basic',
    category: 'BOOTSTRAP',
    topic: 'Buttons (btn, variants)',
    subtopic: 'Buttons · Basic',
    title: 'Buttons Basic: Primary & Secondary Variants',
    difficulty: 'Basic',
    summary: 'Fix missing `btn` base class and `btn-blue` typo.',
    objective: 'Use `class="btn btn-primary"` and `class="btn btn-secondary"`.',
    errorlessHtml: `<div class="p-3 d-flex gap-2">
  <button class="btn btn-primary">Save</button>
  <button class="btn btn-secondary">Cancel</button>
</div>`,
    starterCode: `<div class="p-3 d-flex gap-2">
  <button class="btn-primary">Save</button>
  <button class="btn btn-blue">Cancel</button>
</div>`,
    expectedRules: [
      { id: 'bsbtn-b1', shortLabel: 'Use btn btn-primary & btn-secondary', description: 'Include base .btn class and valid variants', hint: 'Change class="btn-primary" to class="btn btn-primary" and btn-blue to btn-secondary.', allPatterns: ['\\bbtn\\s+btn-primary\\b', '\\bbtn-secondary\\b'] }
    ],
    hints: ['Every Bootstrap button needs the base .btn class plus a variant like btn-primary.']
  },
  {
    id: 'bs-btn-medium',
    category: 'BOOTSTRAP',
    topic: 'Buttons (btn, variants)',
    subtopic: 'Buttons · Medium',
    title: 'Buttons Medium: Outline Variants & Sizes',
    difficulty: 'Medium',
    summary: 'Use `btn-outline-danger` and `btn-lg` / `btn-sm` sizing classes.',
    objective: 'Fix `btn-border-danger` to `btn-outline-danger` and `btn-large` to `btn-lg`.',
    errorlessHtml: `<div class="p-3 d-flex align-items-center gap-2">
  <button class="btn btn-success btn-lg">Start</button>
  <button class="btn btn-outline-danger btn-sm">Delete</button>
</div>`,
    starterCode: `<div class="p-3 d-flex align-items-center gap-2">
  <button class="btn btn-success btn-large">Start</button>
  <button class="btn btn-border-danger btn-sm">Delete</button>
</div>`,
    expectedRules: [
      { id: 'bsbtn-m1', shortLabel: 'Use btn-lg & btn-outline-danger', description: 'Fix btn-large → btn-lg and btn-border-danger → btn-outline-danger', hint: 'Use btn-lg and btn-outline-danger.', allPatterns: ['\\bbtn-lg\\b', '\\bbtn-outline-danger\\b'] }
    ],
    hints: ['Outline buttons use btn-outline-*, and large buttons use btn-lg.']
  },
  {
    id: 'bs-btn-hard',
    category: 'BOOTSTRAP',
    topic: 'Buttons (btn, variants)',
    subtopic: 'Buttons · Hard',
    title: 'Buttons Hard: Full-Width Button Group',
    difficulty: 'Hard',
    summary: 'Create a full-width button stack using `d-grid gap-2` and `btn-dark`.',
    objective: 'Wrap buttons in `<div class="d-grid gap-2">` and use `btn btn-dark`.',
    errorlessHtml: `<div class="p-3 d-grid gap-2">
  <button class="btn btn-dark" type="button">Deploy App</button>
  <button class="btn btn-outline-secondary" type="button">Preview</button>
</div>`,
    starterCode: `<div class="p-3 grid gap-2">
  <button class="btn btn-black" type="button">Deploy App</button>
  <button class="btn btn-outline-secondary" type="button">Preview</button>
</div>`,
    expectedRules: [
      { id: 'bsbtn-h1', shortLabel: 'Use d-grid & btn-dark', description: 'Replace grid with d-grid and btn-black with btn-dark', hint: 'Use class="p-3 d-grid gap-2" and btn-dark.', allPatterns: ['\\bd-grid\\b', '\\bbtn-dark\\b'] }
    ],
    hints: ['Bootstrap uses d-grid for full-width block buttons and btn-dark for dark buttons.']
  },

  // 6. COLORS AND BACKGROUNDS
  {
    id: 'bs-colors-basic',
    category: 'BOOTSTRAP',
    topic: 'Colors & backgrounds',
    subtopic: 'Colors & backgrounds · Basic',
    title: 'Colors Basic: Text & Background Utilities',
    difficulty: 'Basic',
    summary: 'Fix `bg-blue` and `text-green` to Bootstrap `bg-primary` and `text-success`.',
    objective: 'Use `bg-primary text-white` on the banner and `text-success` on the status text.',
    errorlessHtml: `<div class="p-3">
  <div class="p-3 bg-primary text-white rounded mb-2">Primary Banner</div>
  <p class="text-success fw-bold mb-0">Status: Ready</p>
</div>`,
    starterCode: `<div class="p-3">
  <div class="p-3 bg-blue text-white rounded mb-2">Primary Banner</div>
  <p class="text-green fw-bold mb-0">Status: Ready</p>
</div>`,
    expectedRules: [
      { id: 'bsclr-b1', shortLabel: 'Use bg-primary & text-success', description: 'Replace bg-blue with bg-primary and text-green with text-success', hint: 'Use bg-primary and text-success.', allPatterns: ['\\bbg-primary\\b', '\\btext-success\\b'] }
    ],
    hints: ['Bootstrap uses semantic names: primary, success, danger, warning, info, dark, light.']
  },
  {
    id: 'bs-colors-medium',
    category: 'BOOTSTRAP',
    topic: 'Colors & backgrounds',
    subtopic: 'Colors & backgrounds · Medium',
    title: 'Colors Medium: Subtle Backgrounds & Text Contrast',
    difficulty: 'Medium',
    summary: 'Use `bg-warning-subtle` / `text-warning-emphasis` or `bg-warning text-dark` for readable alerts.',
    objective: 'Set `bg-warning text-dark` on the warning box.',
    errorlessHtml: `<div class="p-3">
  <div class="p-3 bg-warning text-dark rounded fw-semibold">Warning: Save your draft!</div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="p-3 bg-yellow text-black rounded fw-semibold">Warning: Save your draft!</div>
</div>`,
    expectedRules: [
      { id: 'bsclr-m1', shortLabel: 'Use bg-warning text-dark', description: 'Replace bg-yellow text-black with bg-warning text-dark', hint: 'Change bg-yellow text-black to bg-warning text-dark.', allPatterns: ['\\bbg-warning\\b', '\\btext-dark\\b'] }
    ],
    hints: ['Yellow in Bootstrap is warning, and dark text is text-dark.']
  },
  {
    id: 'bs-colors-hard',
    category: 'BOOTSTRAP',
    topic: 'Colors & backgrounds',
    subtopic: 'Colors & backgrounds · Hard',
    title: 'Colors Hard: Gradient & Opacity Utilities',
    difficulty: 'Hard',
    summary: 'Apply `bg-primary bg-gradient text-white` and `bg-opacity-75`.',
    objective: 'Fix `bg-grad` to `bg-gradient` and `opacity-bg-75` to `bg-opacity-75`.',
    errorlessHtml: `<div class="p-3">
  <div class="p-4 bg-primary bg-gradient bg-opacity-75 text-white rounded-3">Gradient Card</div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="p-4 bg-primary bg-grad opacity-bg-75 text-white rounded-3">Gradient Card</div>
</div>`,
    expectedRules: [
      { id: 'bsclr-h1', shortLabel: 'Use bg-gradient & bg-opacity-75', description: 'Fix bg-grad and opacity-bg-75', hint: 'Use bg-gradient and bg-opacity-75.', allPatterns: ['\\bbg-gradient\\b', '\\bbg-opacity-75\\b'] }
    ],
    hints: ['Bootstrap gradient utility is bg-gradient and background opacity is bg-opacity-75.']
  },

  // 7. CARDS
  {
    id: 'bs-cards-basic',
    category: 'BOOTSTRAP',
    topic: 'Cards',
    subtopic: 'Cards · Basic',
    title: 'Cards Basic: Card Body & Title',
    difficulty: 'Basic',
    summary: 'Fix `card-content` to `card-body` and `card-heading` to `card-title`.',
    objective: 'Use `card`, `card-body`, `card-title`, and `card-text`.',
    errorlessHtml: `<div class="p-3">
  <div class="card" style="max-width: 320px;">
    <div class="card-body">
      <h5 class="card-title">HTML Track</h5>
      <p class="card-text">Learn tags and forms.</p>
      <a href="#" class="btn btn-primary btn-sm">Open</a>
    </div>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="card" style="max-width: 320px;">
    <div class="card-content">
      <h5 class="card-heading">HTML Track</h5>
      <p class="card-text">Learn tags and forms.</p>
      <a href="#" class="btn btn-primary btn-sm">Open</a>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bscard-b1', shortLabel: 'Use card-body & card-title', description: 'Replace card-content with card-body and card-heading with card-title', hint: 'Use card-body and card-title.', allPatterns: ['\\bcard-body\\b', '\\bcard-title\\b'] }
    ],
    hints: ['Bootstrap cards use .card > .card-body > .card-title & .card-text.']
  },
  {
    id: 'bs-cards-medium',
    category: 'BOOTSTRAP',
    topic: 'Cards',
    subtopic: 'Cards · Medium',
    title: 'Cards Medium: Card Header, Image & Footer',
    difficulty: 'Medium',
    summary: 'Add `card-header`, `card-img-top`, and `card-footer` to a structured card.',
    objective: 'Fix `card-top` to `card-header` and `card-bottom` to `card-footer`.',
    errorlessHtml: `<div class="p-3">
  <div class="card" style="max-width: 320px;">
    <div class="card-header fw-bold">Featured</div>
    <div class="card-body">
      <h5 class="card-title">CSS Grid</h5>
      <p class="card-text">2D layouts made easy.</p>
    </div>
    <div class="card-footer text-muted">Updated today</div>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="card" style="max-width: 320px;">
    <div class="card-top fw-bold">Featured</div>
    <div class="card-body">
      <h5 class="card-title">CSS Grid</h5>
      <p class="card-text">2D layouts made easy.</p>
    </div>
    <div class="card-bottom text-muted">Updated today</div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bscard-m1', shortLabel: 'Use card-header & card-footer', description: 'Replace card-top with card-header and card-bottom with card-footer', hint: 'Use card-header and card-footer.', allPatterns: ['\\bcard-header\\b', '\\bcard-footer\\b'] }
    ],
    hints: ['Bootstrap card sections use card-header and card-footer.']
  },
  {
    id: 'bs-cards-hard',
    category: 'BOOTSTRAP',
    topic: 'Cards',
    subtopic: 'Cards · Hard',
    title: 'Cards Hard: Equal-Height Card Deck (h-100)',
    difficulty: 'Hard',
    summary: 'Make cards in a 2-column row match height using `h-100` and `mt-auto` on the button.',
    objective: 'Add `h-100` on `.card` and `d-flex flex-column` on `.card-body` with `mt-auto` on the button.',
    errorlessHtml: `<div class="container py-3">
  <div class="row g-3">
    <div class="col-6">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">Short</h5>
          <p class="card-text">Brief info.</p>
          <a href="#" class="btn btn-primary btn-sm mt-auto">Go</a>
        </div>
      </div>
    </div>
    <div class="col-6">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">Longer</h5>
          <p class="card-text">This card has extra lines of description text.</p>
          <a href="#" class="btn btn-primary btn-sm mt-auto">Go</a>
        </div>
      </div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container py-3">
  <div class="row g-3">
    <div class="col-6">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">Short</h5>
          <p class="card-text">Brief info.</p>
          <a href="#" class="btn btn-primary btn-sm">Go</a>
        </div>
      </div>
    </div>
    <div class="col-6">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">Longer</h5>
          <p class="card-text">This card has extra lines of description text.</p>
          <a href="#" class="btn btn-primary btn-sm">Go</a>
        </div>
      </div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bscard-h1', shortLabel: 'Use h-100 & mt-auto', description: 'Add h-100 on cards and d-flex flex-column + mt-auto', hint: 'Add h-100 to .card, d-flex flex-column to .card-body, and mt-auto to the button.', allPatterns: ['\\bh-100\\b', '\\bd-flex\\s+flex-column\\b', '\\bmt-auto\\b'] }
    ],
    hints: ['h-100 stretches cards to full row height; mt-auto pushes the button to the bottom.']
  },

  // 8. SPACING UTILITIES (margin, padding)
  {
    id: 'bs-spacing-basic',
    category: 'BOOTSTRAP',
    topic: 'Spacing utilities',
    subtopic: 'Spacing utilities · Basic',
    title: 'Spacing Basic: Margin (m-*) & Padding (p-*)',
    difficulty: 'Basic',
    summary: 'Fix `pad-4` and `mar-3` to Bootstrap `p-4` and `m-3`.',
    objective: 'Replace `pad-4` with `p-4` and `mar-3` with `m-3`.',
    errorlessHtml: `<div class="m-3 p-4 bg-light border rounded">Spaced Box (m-3 p-4)</div>`,
    starterCode: `<div class="mar-3 pad-4 bg-light border rounded">Spaced Box (m-3 p-4)</div>`,
    expectedRules: [
      { id: 'bssp-b1', shortLabel: 'Use m-3 and p-4', description: 'Replace mar-3 and pad-4 with m-3 and p-4', hint: 'Use m-3 p-4.', allPatterns: ['\\bm-3\\b', '\\bp-4\\b'], forbidPattern: '\\b(mar-|pad-)' }
    ],
    hints: ['Bootstrap spacing uses m-* for margin and p-* for padding.']
  },
  {
    id: 'bs-spacing-medium',
    category: 'BOOTSTRAP',
    topic: 'Spacing utilities',
    subtopic: 'Spacing utilities · Medium',
    title: 'Spacing Medium: Directional px, py, mt, mb',
    difficulty: 'Medium',
    summary: 'Use `px-4 py-2` on a button and `mb-3` on a heading.',
    objective: 'Replace `pl-4 pr-4` with `px-4` and `pt-2 pb-2` with `py-2`.',
    errorlessHtml: `<div class="p-3">
  <h4 class="mb-3">Title</h4>
  <button class="btn btn-primary px-4 py-2">Button</button>
</div>`,
    starterCode: `<div class="p-3">
  <h4 class="mb-3">Title</h4>
  <button class="btn btn-primary px-0 py-0">Button</button>
</div>`,
    expectedRules: [
      { id: 'bssp-m1', shortLabel: 'Use px-4 py-2', description: 'Set px-4 and py-2 on the button', hint: 'Change px-0 py-0 to px-4 py-2.', allPatterns: ['\\bpx-4\\b', '\\bpy-2\\b', '\\bmb-3\\b'] }
    ],
    hints: ['x = left + right, y = top + bottom.']
  },
  {
    id: 'bs-spacing-hard',
    category: 'BOOTSTRAP',
    topic: 'Spacing utilities',
    subtopic: 'Spacing utilities · Hard',
    title: 'Spacing Hard: Centering with mx-auto & Responsive Gap',
    difficulty: 'Hard',
    summary: 'Center a block with `mx-auto` and add `gap-3` between flex items.',
    objective: 'Set `mx-auto` on `.card` and `d-flex gap-3` on the button row.',
    errorlessHtml: `<div class="p-3">
  <div class="card mx-auto p-3" style="max-width: 300px;">
    <div class="d-flex gap-3">
      <button class="btn btn-primary btn-sm">Yes</button>
      <button class="btn btn-light btn-sm">No</button>
    </div>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="card m-center p-3" style="max-width: 300px;">
    <div class="d-flex gap-0">
      <button class="btn btn-primary btn-sm">Yes</button>
      <button class="btn btn-light btn-sm">No</button>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bssp-h1', shortLabel: 'Use mx-auto & gap-3', description: 'Replace m-center with mx-auto and gap-0 with gap-3', hint: 'Use mx-auto and gap-3.', allPatterns: ['\\bmx-auto\\b', '\\bgap-3\\b'] }
    ],
    hints: ['Horizontal auto margin in Bootstrap is mx-auto.']
  },

  // 9. CAROUSEL
  {
    id: 'bs-carousel-basic',
    category: 'BOOTSTRAP',
    topic: 'Carousel',
    subtopic: 'Carousel · Basic',
    title: 'Carousel Basic: Slide Wrapper & Active Item',
    difficulty: 'Basic',
    summary: 'Fix `carousel-items` and missing `active` class on the first slide.',
    objective: 'Use `carousel-inner` and `carousel-item active` on the first slide.',
    errorlessHtml: `<div id="demoCarousel" class="carousel slide bg-dark text-white rounded p-4">
  <div class="carousel-inner">
    <div class="carousel-item active text-center py-4">
      <h5>Slide 1</h5>
    </div>
    <div class="carousel-item text-center py-4">
      <h5>Slide 2</h5>
    </div>
  </div>
</div>`,
    starterCode: `<div id="demoCarousel" class="carousel slide bg-dark text-white rounded p-4">
  <div class="carousel-items">
    <div class="carousel-item text-center py-4">
      <h5>Slide 1</h5>
    </div>
    <div class="carousel-item text-center py-4">
      <h5>Slide 2</h5>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bscar-b1', shortLabel: 'Use carousel-inner & active', description: 'Fix carousel-items → carousel-inner and add active to first slide', hint: 'Use carousel-inner and carousel-item active.', allPatterns: ['\\bcarousel-inner\\b', '\\bcarousel-item\\s+active\\b'] }
    ],
    hints: ['A Bootstrap carousel requires .carousel-inner and at least one .carousel-item.active.']
  },
  {
    id: 'bs-carousel-medium',
    category: 'BOOTSTRAP',
    topic: 'Carousel',
    subtopic: 'Carousel · Medium',
    title: 'Carousel Medium: Prev & Next Controls',
    difficulty: 'Medium',
    summary: 'Wire `carousel-control-prev` and `carousel-control-next` buttons with `data-bs-target`.',
    objective: 'Fix `data-target` (BS4) to `data-bs-target="#heroSlide"` and `data-bs-slide`.',
    errorlessHtml: `<div id="heroSlide" class="carousel slide bg-primary text-white rounded p-4 position-relative">
  <div class="carousel-inner">
    <div class="carousel-item active text-center py-4">
      <h5>Featured</h5>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#heroSlide" data-bs-slide="prev">
    <span class="carousel-control-prev-icon">
    </span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#heroSlide" data-bs-slide="next">
    <span class="carousel-control-next-icon">
    </span>
  </button>
</div>`,
    starterCode: `<div id="heroSlide" class="carousel slide bg-primary text-white rounded p-4 position-relative">
  <div class="carousel-inner">
    <div class="carousel-item active text-center py-4">
      <h5>Featured</h5>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-target="#heroSlide" data-slide="prev">
    <span class="carousel-control-prev-icon">
    </span>
  </button>
  <button class="carousel-control-next" type="button" data-target="#heroSlide" data-slide="next">
    <span class="carousel-control-next-icon">
    </span>
  </button>
</div>`,
    expectedRules: [
      { id: 'bscar-m1', shortLabel: 'Use data-bs-target & data-bs-slide', description: 'Update Bootstrap 4 data-target/data-slide to data-bs-*', hint: 'Use data-bs-target="#heroSlide" and data-bs-slide="prev"/"next".', allPatterns: ['data-bs-target=["\']#heroSlide["\']', 'data-bs-slide=["\']prev["\']', 'data-bs-slide=["\']next["\']'] }
    ],
    hints: ['Bootstrap 5 data attributes always include -bs- (data-bs-target, data-bs-slide).']
  },
  {
    id: 'bs-carousel-hard',
    category: 'BOOTSTRAP',
    topic: 'Carousel',
    subtopic: 'Carousel · Hard',
    title: 'Carousel Hard: Indicators & Captions',
    difficulty: 'Hard',
    summary: 'Add `carousel-indicators` and `carousel-caption` inside a dark slide.',
    objective: 'Include `carousel-indicators` and `carousel-caption` on the active slide.',
    errorlessHtml: `<div id="capCarousel" class="carousel slide bg-dark text-white rounded p-4">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#capCarousel" data-bs-slide-to="0" class="active">
    </button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active text-center py-5">
      <div class="carousel-caption position-static">
        <h5>Slide Title</h5>
        <p>Caption text</p>
      </div>
    </div>
  </div>
</div>`,
    starterCode: `<div id="capCarousel" class="carousel slide bg-dark text-white rounded p-4">
  <div class="indicators">
    <button type="button" data-bs-target="#capCarousel" data-bs-slide-to="0" class="active">
    </button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active text-center py-5">
      <div class="caption position-static">
        <h5>Slide Title</h5>
        <p>Caption text</p>
      </div>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bscar-h1', shortLabel: 'Use carousel-indicators & carousel-caption', description: 'Fix indicators and caption class names', hint: 'Use carousel-indicators and carousel-caption.', allPatterns: ['\\bcarousel-indicators\\b', '\\bcarousel-caption\\b'] }
    ],
    hints: ['Use carousel-indicators and carousel-caption.']
  },

  // 10. FORMS IN BOOTSTRAP
  {
    id: 'bs-forms-basic',
    category: 'BOOTSTRAP',
    topic: 'Forms in Bootstrap',
    subtopic: 'Forms in Bootstrap · Basic',
    title: 'Bootstrap Forms Basic: form-label & form-control',
    difficulty: 'Basic',
    summary: 'Fix `input-control` to `form-control` and add `form-label`.',
    objective: 'Use `form-label` on `<label>` and `form-control` on `<input>`.',
    errorlessHtml: `<form class="p-3">
  <div class="mb-3">
    <label for="bsEmail" class="form-label">Email</label>
    <input id="bsEmail" type="email" class="form-control" placeholder="you@example.com" />
  </div>
  <button class="btn btn-primary" type="submit">Submit</button>
</form>`,
    starterCode: `<form class="p-3">
  <div class="mb-3">
    <label for="bsEmail" class="label">Email</label>
    <input id="bsEmail" type="email" class="input-control" placeholder="you@example.com" />
  </div>
  <button class="btn btn-primary" type="submit">Submit</button>
</form>`,
    expectedRules: [
      { id: 'bsfrm-b1', shortLabel: 'Use form-label & form-control', description: 'Replace label with form-label and input-control with form-control', hint: 'Use class="form-label" and class="form-control".', allPatterns: ['\\bform-label\\b', '\\bform-control\\b'] }
    ],
    hints: ['Bootstrap text inputs use .form-control and labels use .form-label.']
  },
  {
    id: 'bs-forms-medium',
    category: 'BOOTSTRAP',
    topic: 'Forms in Bootstrap',
    subtopic: 'Forms in Bootstrap · Medium',
    title: 'Bootstrap Forms Medium: form-select & form-check',
    difficulty: 'Medium',
    summary: 'Style a `<select>` with `form-select` and a checkbox with `form-check` / `form-check-input`.',
    objective: 'Use `form-select` on `<select>` and `form-check-input` on `<input type="checkbox">`.',
    errorlessHtml: `<form class="p-3">
  <div class="mb-3">
    <select class="form-select">
      <option>HTML</option>
      <option>CSS</option>
    </select>
  </div>
  <div class="form-check mb-3">
    <input class="form-check-input" type="checkbox" id="agree" />
    <label class="form-check-label" for="agree">Agree</label>
  </div>
</form>`,
    starterCode: `<form class="p-3">
  <div class="mb-3">
    <select class="form-control">
      <option>HTML</option>
      <option>CSS</option>
    </select>
  </div>
  <div class="form-check mb-3">
    <input class="form-control" type="checkbox" id="agree" />
    <label class="form-check-label" for="agree">Agree</label>
  </div>
</form>`,
    expectedRules: [
      { id: 'bsfrm-m1', shortLabel: 'Use form-select & form-check-input', description: 'Use form-select on <select> and form-check-input on checkbox', hint: 'Change <select class="form-control"> to form-select and checkbox to form-check-input.', allPatterns: ['\\bform-select\\b', '\\bform-check-input\\b'] }
    ],
    hints: ['Dropdowns use form-select; checkboxes/radios use form-check-input.']
  },
  {
    id: 'bs-forms-hard',
    category: 'BOOTSTRAP',
    topic: 'Forms in Bootstrap',
    subtopic: 'Forms in Bootstrap · Hard',
    title: 'Bootstrap Forms Hard: Input Group & Floating Label',
    difficulty: 'Hard',
    summary: 'Combine `input-group` + `input-group-text` and `form-floating`.',
    objective: 'Fix `group-input` to `input-group` and `floating-form` to `form-floating`.',
    errorlessHtml: `<form class="p-3">
  <div class="input-group mb-3">
    <span class="input-group-text">@</span>
    <input type="text" class="form-control" placeholder="Username" />
  </div>
  <div class="form-floating">
    <input type="email" class="form-control" id="flEmail" placeholder="name@example.com" />
    <label for="flEmail">Email address</label>
  </div>
</form>`,
    starterCode: `<form class="p-3">
  <div class="group-input mb-3">
    <span class="input-group-text">@</span>
    <input type="text" class="form-control" placeholder="Username" />
  </div>
  <div class="floating-form">
    <input type="email" class="form-control" id="flEmail" placeholder="name@example.com" />
    <label for="flEmail">Email address</label>
  </div>
</form>`,
    expectedRules: [
      { id: 'bsfrm-h1', shortLabel: 'Use input-group & form-floating', description: 'Fix group-input and floating-form', hint: 'Use input-group and form-floating.', allPatterns: ['\\binput-group\\b', '\\bform-floating\\b'] }
    ],
    hints: ['Bootstrap uses input-group and form-floating.']
  },

  // 11. POSITION UTILITIES
  {
    id: 'bs-pos-basic',
    category: 'BOOTSTRAP',
    topic: 'Position utilities',
    subtopic: 'Position utilities · Basic',
    title: 'Position Basic: Relative Parent & Absolute Badge',
    difficulty: 'Basic',
    summary: 'Pin a notification badge to the top-right corner using `position-relative` and `position-absolute top-0 end-0`.',
    objective: 'Add `position-relative` on the button and `position-absolute top-0 end-0` on the badge.',
    errorlessHtml: `<div class="p-4">
  <button type="button" class="btn btn-primary position-relative">
    Inbox
    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">3</span>
  </button>
</div>`,
    starterCode: `<div class="p-4">
  <button type="button" class="btn btn-primary">
    Inbox
    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">3</span>
  </button>
</div>`,
    expectedRules: [
      { id: 'bspos-b1', shortLabel: 'Add position-relative', description: 'Add position-relative to the button', hint: 'Add position-relative to <button class="btn btn-primary position-relative">.', allPatterns: ['\\bposition-relative\\b', '\\bposition-absolute\\b'] }
    ],
    hints: ['position-absolute children anchor to the nearest position-relative parent.']
  },
  {
    id: 'bs-pos-medium',
    category: 'BOOTSTRAP',
    topic: 'Position utilities',
    subtopic: 'Position utilities · Medium',
    title: 'Position Medium: Center Overlay with translate-middle',
    difficulty: 'Medium',
    summary: 'Center an overlay badge inside a card using `top-50 start-50 translate-middle`.',
    objective: 'Use `position-absolute top-50 start-50 translate-middle`.',
    errorlessHtml: `<div class="p-3">
  <div class="position-relative bg-dark text-white rounded" style="height: 160px;">
    <span class="position-absolute top-50 start-50 translate-middle badge bg-warning text-dark">Centered</span>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="position-relative bg-dark text-white rounded" style="height: 160px;">
    <span class="position-absolute top-50 left-50 badge bg-warning text-dark">Centered</span>
  </div>
</div>`,
    expectedRules: [
      { id: 'bspos-m1', shortLabel: 'Use start-50 & translate-middle', description: 'Replace left-50 with start-50 translate-middle', hint: 'Use top-50 start-50 translate-middle.', allPatterns: ['\\btop-50\\b', '\\bstart-50\\b', '\\btranslate-middle\\b'] }
    ],
    hints: ['Bootstrap 5 uses start-50 (not left-50) and translate-middle to center.']
  },
  {
    id: 'bs-pos-hard',
    category: 'BOOTSTRAP',
    topic: 'Position utilities',
    subtopic: 'Position utilities · Hard',
    title: 'Position Hard: Sticky Header Inside Scroll Container',
    difficulty: 'Hard',
    summary: 'Pin a header bar with `sticky-top` inside a scrollable container.',
    objective: 'Replace `position-sticky-top` with `sticky-top`.',
    errorlessHtml: `<div class="p-3">
  <div class="border rounded" style="height: 140px; overflow-y: auto;">
    <div class="sticky-top bg-primary text-white px-3 py-2 fw-bold">Sticky Bar</div>
    <div class="p-3">
      <p>Line 1</p>
      <p>Line 2</p>
      <p>Line 3</p>
      <p>Line 4</p>
    </div>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="border rounded" style="height: 140px; overflow-y: auto;">
    <div class="position-sticky-top bg-primary text-white px-3 py-2 fw-bold">Sticky Bar</div>
    <div class="p-3">
      <p>Line 1</p>
      <p>Line 2</p>
      <p>Line 3</p>
      <p>Line 4</p>
    </div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bspos-h1', shortLabel: 'Use sticky-top', description: 'Replace position-sticky-top with sticky-top', hint: 'Change position-sticky-top to sticky-top.', pattern: '\\bsticky-top\\b', forbidPattern: 'position-sticky-top' }
    ],
    hints: ['Bootstrap sticky header utility is sticky-top.']
  },

  // 12. OVERFLOW UTILITIES
  {
    id: 'bs-overflow-basic',
    category: 'BOOTSTRAP',
    topic: 'Overflow utilities',
    subtopic: 'Overflow utilities · Basic',
    title: 'Overflow Basic: Scrollable Box (overflow-auto)',
    difficulty: 'Basic',
    summary: 'Enable scrolling on a fixed-height box using `overflow-auto`.',
    objective: 'Replace `overflow-scroll-auto` with `overflow-auto`.',
    errorlessHtml: `<div class="p-3">
  <div class="overflow-auto border rounded p-3 bg-light" style="height: 110px;">
    <p>Item 1</p>
    <p>Item 2</p>
    <p>Item 3</p>
    <p>Item 4</p>
    <p>Item 5</p>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="overflow-scroll-auto border rounded p-3 bg-light" style="height: 110px;">
    <p>Item 1</p>
    <p>Item 2</p>
    <p>Item 3</p>
    <p>Item 4</p>
    <p>Item 5</p>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsov-b1', shortLabel: 'Use overflow-auto', description: 'Replace overflow-scroll-auto with overflow-auto', hint: 'Use overflow-auto.', pattern: '\\boverflow-auto\\b', forbidPattern: 'overflow-scroll-auto' }
    ],
    hints: ['Bootstrap overflow classes are overflow-auto, overflow-hidden, overflow-visible, overflow-scroll.']
  },
  {
    id: 'bs-overflow-medium',
    category: 'BOOTSTRAP',
    topic: 'Overflow utilities',
    subtopic: 'Overflow utilities · Medium',
    title: 'Overflow Medium: Clipping Overflow (overflow-hidden)',
    difficulty: 'Medium',
    summary: 'Clip child content cleanly inside rounded corners using `overflow-hidden`.',
    objective: 'Add `overflow-hidden` to the rounded card wrapper.',
    errorlessHtml: `<div class="p-3">
  <div class="overflow-hidden rounded-4 border bg-light" style="max-width: 280px;">
    <div class="bg-primary text-white p-3 fw-bold">Clipped Header</div>
    <div class="p-3">Rounded corners stay crisp.</div>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="overflow-clip rounded-4 border bg-light" style="max-width: 280px;">
    <div class="bg-primary text-white p-3 fw-bold">Clipped Header</div>
    <div class="p-3">Rounded corners stay crisp.</div>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsov-m1', shortLabel: 'Use overflow-hidden', description: 'Replace overflow-clip with overflow-hidden', hint: 'Use overflow-hidden.', pattern: '\\boverflow-hidden\\b', forbidPattern: 'overflow-clip' }
    ],
    hints: ['Use overflow-hidden to clip inner corners inside a rounded container.']
  },
  {
    id: 'bs-overflow-hard',
    category: 'BOOTSTRAP',
    topic: 'Overflow utilities',
    subtopic: 'Overflow utilities · Hard',
    title: 'Overflow Hard: Horizontal Scroll Strip (overflow-x-auto)',
    difficulty: 'Hard',
    summary: 'Create a horizontal scrolling pill strip with `overflow-x-auto` and `text-nowrap`.',
    objective: 'Use `overflow-x-auto` and `d-flex gap-2 text-nowrap`.',
    errorlessHtml: `<div class="p-3">
  <div class="overflow-x-auto d-flex gap-2 text-nowrap pb-2">
    <span class="badge bg-primary p-2">HTML</span>
    <span class="badge bg-primary p-2">CSS</span>
    <span class="badge bg-primary p-2">Bootstrap</span>
    <span class="badge bg-primary p-2">Flexbox</span>
    <span class="badge bg-primary p-2">Grid</span>
    <span class="badge bg-primary p-2">Responsive</span>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="overflow-horizontal d-flex gap-2 pb-2">
    <span class="badge bg-primary p-2">HTML</span>
    <span class="badge bg-primary p-2">CSS</span>
    <span class="badge bg-primary p-2">Bootstrap</span>
    <span class="badge bg-primary p-2">Flexbox</span>
    <span class="badge bg-primary p-2">Grid</span>
    <span class="badge bg-primary p-2">Responsive</span>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsov-h1', shortLabel: 'Use overflow-x-auto & text-nowrap', description: 'Replace overflow-horizontal with overflow-x-auto and add text-nowrap', hint: 'Use overflow-x-auto d-flex gap-2 text-nowrap.', allPatterns: ['\\boverflow-x-auto\\b', '\\btext-nowrap\\b'] }
    ],
    hints: ['Horizontal scrolling in Bootstrap 5.3 uses overflow-x-auto.']
  },

  // 13. ALIGNMENT UTILITIES
  {
    id: 'bs-align-basic',
    category: 'BOOTSTRAP',
    topic: 'Alignment utilities',
    subtopic: 'Alignment utilities · Basic',
    title: 'Alignment Basic: Text & Flex Centering',
    difficulty: 'Basic',
    summary: 'Center text with `text-center` and flex items with `justify-content-center align-items-center`.',
    objective: 'Fix `text-align-center` to `text-center` and `justify-center` to `justify-content-center`.',
    errorlessHtml: `<div class="p-3">
  <div class="d-flex justify-content-center align-items-center bg-light border rounded text-center" style="height: 120px;">
    <span>Centered Content</span>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="d-flex justify-center align-items-center bg-light border rounded text-align-center" style="height: 120px;">
    <span>Centered Content</span>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsal-b1', shortLabel: 'Use justify-content-center & text-center', description: 'Fix Bootstrap alignment class names', hint: 'Use justify-content-center and text-center.', allPatterns: ['\\bjustify-content-center\\b', '\\btext-center\\b'], forbidPattern: '\\b(justify-center|text-align-center)\\b' }
    ],
    hints: ['Bootstrap uses justify-content-center and text-center.']
  },
  {
    id: 'bs-align-medium',
    category: 'BOOTSTRAP',
    topic: 'Alignment utilities',
    subtopic: 'Alignment utilities · Medium',
    title: 'Alignment Medium: Space-Between Header Bar',
    difficulty: 'Medium',
    summary: 'Align a title left and a button right using `d-flex justify-content-between align-items-center`.',
    objective: 'Use `justify-content-between` and `align-items-center`.',
    errorlessHtml: `<div class="p-3">
  <div class="d-flex justify-content-between align-items-center p-3 bg-dark text-white rounded">
    <span class="fw-bold">Dashboard</span>
    <button class="btn btn-sm btn-primary">New Task</button>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="d-flex justify-between align-center p-3 bg-dark text-white rounded">
    <span class="fw-bold">Dashboard</span>
    <button class="btn btn-sm btn-primary">New Task</button>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsal-m1', shortLabel: 'Use justify-content-between & align-items-center', description: 'Fix justify-between and align-center', hint: 'Use justify-content-between align-items-center.', allPatterns: ['\\bjustify-content-between\\b', '\\balign-items-center\\b'] }
    ],
    hints: ['Bootstrap flex alignment utilities spell out justify-content-* and align-items-*.']
  },
  {
    id: 'bs-align-hard',
    category: 'BOOTSTRAP',
    topic: 'Alignment utilities',
    subtopic: 'Alignment utilities · Hard',
    title: 'Alignment Hard: Responsive Text & Self Alignment',
    difficulty: 'Hard',
    summary: 'Use `text-center text-md-start` and `align-self-end` inside a flex card.',
    objective: 'Set `text-center text-md-start` on the heading and `align-self-end` on the action button.',
    errorlessHtml: `<div class="p-3">
  <div class="d-flex flex-column p-3 border rounded bg-light" style="height: 150px;">
    <h5 class="text-center text-md-start">Responsive Title</h5>
    <button class="btn btn-sm btn-dark mt-auto align-self-end">Next →</button>
  </div>
</div>`,
    starterCode: `<div class="p-3">
  <div class="d-flex flex-column p-3 border rounded bg-light" style="height: 150px;">
    <h5 class="text-center text-md-left">Responsive Title</h5>
    <button class="btn btn-sm btn-dark mt-auto self-end">Next →</button>
  </div>
</div>`,
    expectedRules: [
      { id: 'bsal-h1', shortLabel: 'Use text-md-start & align-self-end', description: 'Replace text-md-left with text-md-start and self-end with align-self-end', hint: 'Use text-md-start and align-self-end.', allPatterns: ['\\btext-md-start\\b', '\\balign-self-end\\b'] }
    ],
    hints: ['Bootstrap 5 uses start/end instead of left/right, and align-self-end for cross-axis self-alignment.']
  }
];
