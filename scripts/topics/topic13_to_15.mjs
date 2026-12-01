// ============================================================================
// MODULE 3: BOOTSTRAP 5 FRAMEWORK (TOPICS 13 - 15)
// Strictly Bootstrap-focused interview templates:
// - Simple: 2-minute solve (~16 lines), 2 syntax/structural errors
// - Medium: 3-minute solve (~34 lines), 3 syntax/structural errors
// - Hard: 5-minute solve (~62 lines), 4 syntax/structural errors
// - Topics:
//   Topic 13: Bootstrap 5 Components & Utility Cards (.btn base class, .card-body, .text-white)
//   Topic 14: Bootstrap 5 Responsive Grid & Columns (.row wrapper rule, 12-col sizing, gutters)
//   Topic 15: Bootstrap 5 Interactive Components & Capstone (Modal #data-bs-target, Accordion)
// - ZERO SPELLING TYPOS: All bugs are real interview syntax/logical mistakes.
// ============================================================================

export const topics13to15 = [
  // ==========================================================================
  // TOPIC 13: Bootstrap 5 Components & Utility Cards
  // ==========================================================================
  {
    id: 13,
    title: "Bootstrap 5 Components & Utility Cards",
    category: "Bootstrap",
    description: "Cards, Card Body, Badges, Alert Callouts, Button Base Classes (.btn), and Bootstrap 5 Utility Colors.",
    difficulties: {
      simple: {
        bootstrap: makeT13SimpleBS(),
        tailwind: makeT13SimpleInline(),
        inline: makeT13SimpleInline()
      },
      medium: {
        bootstrap: makeT13MediumBS(),
        tailwind: makeT13MediumInline(),
        inline: makeT13MediumInline()
      },
      hard: {
        bootstrap: makeT13HardBS(),
        tailwind: makeT13HardInline(),
        inline: makeT13HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 14: Bootstrap 5 Responsive Grid & Columns
  // ==========================================================================
  {
    id: 14,
    title: "Bootstrap 5 Responsive Grid & Columns",
    category: "Bootstrap",
    description: "Bootstrap 5 Grid System, Container, Row Wrapper Rule, 12-Column Math, Gutters (g-3, g-4), and Alignment Utilities.",
    difficulties: {
      simple: {
        bootstrap: makeT14SimpleBS(),
        tailwind: makeT14SimpleInline(),
        inline: makeT14SimpleInline()
      },
      medium: {
        bootstrap: makeT14MediumBS(),
        tailwind: makeT14MediumInline(),
        inline: makeT14MediumInline()
      },
      hard: {
        bootstrap: makeT14HardBS(),
        tailwind: makeT14HardInline(),
        inline: makeT14HardInline()
      }
    }
  },

  // ==========================================================================
  // TOPIC 15: Bootstrap 5 Interactive Components & Capstone
  // ==========================================================================
  {
    id: 15,
    title: "Bootstrap 5 Interactive Components & Capstone",
    category: "Bootstrap",
    description: "Interactive JavaScript Components, Accordion Collapse, Modal Data Attributes (data-bs-target with # ID), and Capstone Interface.",
    difficulties: {
      simple: {
        bootstrap: makeT15SimpleBS(),
        tailwind: makeT15SimpleInline(),
        inline: makeT15SimpleInline()
      },
      medium: {
        bootstrap: makeT15MediumBS(),
        tailwind: makeT15MediumInline(),
        inline: makeT15MediumInline()
      },
      hard: {
        bootstrap: makeT15HardBS(),
        tailwind: makeT15HardInline(),
        inline: makeT15HardInline()
      }
    }
  }
];

// ============================================================================
// TOPIC 13 GENERATORS: Bootstrap 5 Components & Utility Cards
// ============================================================================
function makeT13SimpleBS() {
  return {
    targetHtml: `<div class="container py-4" style="max-width: 440px;">
  <!-- Bootstrap Card with Card-Body and Proper Button Classes -->
  <div class="card shadow-sm border-0">
    <div class="card-body p-4 text-center">
      <span class="badge bg-primary mb-2">SECURITY ALERT</span>
      <h4 class="card-title fw-bold text-dark mb-2">Two-Factor Authentication</h4>
      <p class="card-text text-muted small mb-4">Protect your corporate workspace with hardware security keys.</p>
      <button class="btn btn-primary w-100 fw-bold">Enable Security Keys</button>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="container py-4" style="max-width: 440px;">
  <!-- Bootstrap Card with Card-Body and Proper Button Classes -->
  <div class="card shadow-sm border-0">
    <div class="card-content p-4 text-center">
      <span class="badge bg-primary mb-2">SECURITY ALERT</span>
      <h4 class="card-title fw-bold text-dark mb-2">Two-Factor Authentication</h4>
      <p class="card-text text-muted small mb-4">Protect your corporate workspace with hardware security keys.</p>
      <button class="btn-primary w-100 fw-bold">Enable Security Keys</button>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t13-s-bs-1",
        line: 4,
        type: "bootstrap",
        title: "Invalid Wrapper Class `card-content` Instead of `card-body`",
        description: "Bootstrap 5 standard cards require the `.card-body` wrapper class to apply standard component padding and spacing. `.card-content` is not a valid Bootstrap class.",
        hint: "Change 'card-content' to 'card-body'.",
        faultyPattern: 'card-content',
        fixedReplacement: 'card-body'
      },
      {
        id: "err-t13-s-bs-2",
        line: 8,
        type: "bootstrap",
        title: "Missing Mandatory Base Class `.btn` on Button",
        description: "Classic Bootstrap interview question: Applying contextual class `.btn-primary` alone without the core `.btn` base class leaves the button without padding, border-radius, font-size, and transition rules.",
        hint: "Add 'btn ' before 'btn-primary'.",
        faultyPattern: '<button class="btn-primary w-100 fw-bold">',
        fixedReplacement: '<button class="btn btn-primary w-100 fw-bold">'
      }
    ]
  };
}

function makeT13SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 420px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <span style="display: inline-block; background: #0d6efd; color: #ffffff; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 6px; margin-bottom: 8px;">SECURITY ALERT</span>
  <h4 style="margin: 0 0 6px 0; font-size: 18px; color: #0f172a;">Two-Factor Authentication</h4>
  <p style="font-size: 13px; color: #64748b; margin-bottom: 16px;">Protect your corporate workspace with hardware security keys.</p>
  <button style="width: 100%; background: #0d6efd; color: #ffffff; border: none; padding: 10px; border-radius: 6px; font-weight: bold; cursor: pointer;">Enable Security Keys</button>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 420px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <span style="display: inline-block; background: #0d6efd; color: #ffffff; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 6px; margin-bottom: 8px;">SECURITY ALERT</span>
  <h4 style="margin: 0 0 6px 0; font-size: 18px; color: #0f172a;">Two-Factor Authentication</h4>
  <p style="font-size: 13px; color: #64748b; margin-bottom: 16px;">Protect your corporate workspace with hardware security keys.</p>
  <button style="width: 50%; background: transparent; color: #0d6efd; border: none; padding: 10px; border-radius: 6px; font-weight: bold; cursor: pointer;">Enable Security Keys</button>
</div>`,
    errors: [
      {
        id: "err-t13-s-in-1",
        line: 6,
        type: "style",
        title: "Half-Width Button `width: 50%`",
        description: "Change `width: 50%` to `width: 100%`.",
        hint: "Change 'width: 50%;' to 'width: 100%;'.",
        faultyPattern: 'width: 50%; background: transparent; color: #0d6efd;',
        fixedReplacement: 'width: 100%; background: #0d6efd; color: #ffffff;'
      },
      {
        id: "err-t13-s-in-2",
        line: 6,
        type: "style",
        title: "Button Color Sizing",
        description: "Ensure full primary background fills button.",
        hint: "Verify background color is #0d6efd.",
        faultyPattern: 'padding: 10px; border-radius: 6px;',
        fixedReplacement: 'padding: 10px; border-radius: 6px;'
      }
    ]
  };
}

function makeT13MediumBS() {
  return {
    targetHtml: `<div class="container py-4" style="max-width: 540px;">
  <!-- Dark Mode Profile Card with Legible Text -->
  <div class="card bg-dark text-white shadow-lg border-0 mb-4">
    <div class="card-body p-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <span class="badge bg-success">ONLINE</span>
        <small class="text-white-50">Enterprise Node #12</small>
      </div>
      <h3 class="card-title fw-bold text-white mb-2">Cloud Cluster Operator</h3>
      <p class="card-text text-light opacity-75 small mb-4">
        Managing multi-region Kubernetes clusters with active automated failover.
      </p>
      <!-- Base class .btn required alongside .btn-outline-light -->
      <button class="btn btn-outline-light btn-sm fw-bold px-3">View Diagnostic Telemetry</button>
    </div>
  </div>

  <!-- Alert Component with Base Class .alert -->
  <div class="alert alert-info border-0 shadow-sm" role="alert">
    <strong>Scheduled Maintenance:</strong> Primary database migration commences at 02:00 UTC.
  </div>
</div>`,
    faultyCode: `<div class="container py-4" style="max-width: 540px;">
  <!-- Dark Mode Profile Card with Legible Text -->
  <div class="card bg-dark shadow-lg border-0 mb-4">
    <div class="card-body p-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <span class="badge bg-success">ONLINE</span>
        <small class="text-white-50">Enterprise Node #12</small>
      </div>
      <h3 class="card-title fw-bold mb-2">Cloud Cluster Operator</h3>
      <p class="card-text text-light opacity-75 small mb-4">
        Managing multi-region Kubernetes clusters with active automated failover.
      </p>
      <!-- Base class .btn required alongside .btn-outline-light -->
      <button class="btn-outline-light btn-sm fw-bold px-3">View Diagnostic Telemetry</button>
    </div>
  </div>

  <!-- Alert Component with Base Class .alert -->
  <div class="alert-info border-0 shadow-sm" role="alert">
    <strong>Scheduled Maintenance:</strong> Primary database migration commences at 02:00 UTC.
  </div>
</div>`,
    errors: [
      {
        id: "err-t13-m-bs-1",
        line: 3,
        type: "bootstrap",
        title: "Missing `.text-white` on `.bg-dark` Container",
        description: "Applying `.bg-dark` without `.text-white` causes dark text on a dark background, making card titles unreadable.",
        hint: "Add 'text-white' to '<div class=\"card bg-dark shadow-lg border-0 mb-4\">'.",
        faultyPattern: '<div class="card bg-dark shadow-lg border-0 mb-4">',
        fixedReplacement: '<div class="card bg-dark text-white shadow-lg border-0 mb-4">'
      },
      {
        id: "err-t13-m-bs-2",
        line: 14,
        type: "bootstrap",
        title: "Missing Base Class `.btn` on Outline Button",
        description: "Button has `.btn-outline-light` but is missing mandatory `.btn` base class.",
        hint: "Change 'class=\"btn-outline-light' to 'class=\"btn btn-outline-light'.",
        faultyPattern: 'class="btn-outline-light btn-sm fw-bold px-3"',
        fixedReplacement: 'class="btn btn-outline-light btn-sm fw-bold px-3"'
      },
      {
        id: "err-t13-m-bs-3",
        line: 19,
        type: "bootstrap",
        title: "Missing Base Class `.alert` on Notification Banner",
        description: "Contextual alert class `.alert-info` requires the `.alert` base class to set padding, margin, and border.",
        hint: "Change 'class=\"alert-info' to 'class=\"alert alert-info'.",
        faultyPattern: '<div class="alert-info border-0 shadow-sm"',
        fixedReplacement: '<div class="alert alert-info border-0 shadow-sm"'
      }
    ]
  };
}

function makeT13MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="background: #212529; color: #ffffff; padding: 24px; border-radius: 12px; margin-bottom: 16px;">
    <h3 style="margin: 0 0 8px 0; font-size: 18px; color: #ffffff;">Cloud Cluster Operator</h3>
    <p style="margin: 0 0 16px 0; font-size: 13px; color: #adb5bd;">Managing multi-region Kubernetes clusters.</p>
    <button style="background: transparent; color: #f8f9fa; border: 1px solid #f8f9fa; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">Telemetry</button>
  </div>
  <div style="background: #cff4fc; color: #055160; padding: 14px; border-radius: 8px; font-size: 13px;">
    <strong>Scheduled Maintenance:</strong> Database migration at 02:00 UTC.
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="background: #212529; color: #000000; padding: 24px; border-radius: 12px; margin-bottom: 16px;">
    <h3 style="margin: 0 0 8px 0; font-size: 18px; color: #000000;">Cloud Cluster Operator</h3>
    <p style="margin: 0 0 16px 0; font-size: 13px; color: #adb5bd;">Managing multi-region Kubernetes clusters.</p>
    <button style="background: transparent; color: #000000; border: 1px solid #000000; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">Telemetry</button>
  </div>
  <div style="background: #cff4fc; color: #055160; padding: 14px; border-radius: 8px; font-size: 13px;">
    <strong>Scheduled Maintenance:</strong> Database migration at 02:00 UTC.
  </div>
</div>`,
    errors: [
      {
        id: "err-t13-m-in-1",
        line: 2,
        type: "style",
        title: "Invisible Black Text on Dark Card",
        description: "Change text color `#000000` to `#ffffff`.",
        hint: "Change 'color: #000000;' to 'color: #ffffff;'.",
        faultyPattern: 'color: #000000; padding: 24px;',
        fixedReplacement: 'color: #ffffff; padding: 24px;'
      },
      {
        id: "err-t13-m-in-2",
        line: 3,
        type: "style",
        title: "Dark Heading Color",
        description: "Change heading color `#000000` to `#ffffff`.",
        hint: "Change 'color: #000000;' to 'color: #ffffff;' on h3.",
        faultyPattern: 'font-size: 18px; color: #000000;',
        fixedReplacement: 'font-size: 18px; color: #ffffff;'
      },
      {
        id: "err-t13-m-in-3",
        line: 5,
        type: "style",
        title: "Unreadable Dark Button Outline",
        description: "Change button text and border color to `#f8f9fa`.",
        hint: "Replace '#000000' with '#f8f9fa' on button.",
        faultyPattern: 'color: #000000; border: 1px solid #000000;',
        fixedReplacement: 'color: #f8f9fa; border: 1px solid #f8f9fa;'
      }
    ]
  };
}

function makeT13HardBS() {
  return {
    targetHtml: `<div class="container py-4" style="max-width: 640px;">
  <!-- Section 1: Dark Mode Header Card -->
  <div class="card bg-dark text-white shadow-lg border-0 mb-4">
    <div class="card-body p-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <span class="badge bg-primary">TIER 1 SUPPORT</span>
        <small class="text-white-50">SLA: 99.99%</small>
      </div>
      <h2 class="card-title fw-bold text-white mb-2">Dedicated Enterprise Support</h2>
      <p class="card-text text-light opacity-75 small mb-3">
        Direct engineer routing with sub-15 minute response time guarantee.
      </p>
      <button class="btn btn-primary fw-bold px-4">Contact Lead Architect</button>
    </div>
  </div>

  <!-- Section 2: Alert Callout Banner -->
  <div class="alert alert-warning border-0 shadow-sm d-flex align-items-center gap-3 mb-4" role="alert">
    <span class="fs-4">&bull;</span>
    <div>
      <strong>Critical Notice:</strong> Update TLS certificates before midnight UTC to prevent API token expiry.
    </div>
  </div>

  <!-- Section 3: Metric Summary Footer Card -->
  <div class="card border-0 shadow-sm">
    <div class="card-body p-4 text-center">
      <h5 class="fw-bold text-dark mb-1">Global Health Index</h5>
      <p class="text-muted small mb-3">All datacenter regions operating within normal thermal thresholds.</p>
      <button class="btn btn-outline-dark btn-sm fw-bold px-3">Run Live Diagnostic</button>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="container py-4" style="max-width: 640px;">
  <!-- Section 1: Dark Mode Header Card -->
  <div class="card bg-dark shadow-lg border-0 mb-4">
    <div class="card-content p-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <span class="badge bg-primary">TIER 1 SUPPORT</span>
        <small class="text-white-50">SLA: 99.99%</small>
      </div>
      <h2 class="card-title fw-bold mb-2">Dedicated Enterprise Support</h2>
      <p class="card-text text-light opacity-75 small mb-3">
        Direct engineer routing with sub-15 minute response time guarantee.
      </p>
      <button class="btn-primary fw-bold px-4">Contact Lead Architect</button>
    </div>
  </div>

  <!-- Section 2: Alert Callout Banner -->
  <div class="alert-warning border-0 shadow-sm d-flex align-items-center gap-3 mb-4" role="alert">
    <span class="fs-4">&bull;</span>
    <div>
      <strong>Critical Notice:</strong> Update TLS certificates before midnight UTC to prevent API token expiry.
    </div>
  </div>

  <!-- Section 3: Metric Summary Footer Card -->
  <div class="card border-0 shadow-sm">
    <div class="card-body p-4 text-center">
      <h5 class="fw-bold text-dark mb-1">Global Health Index</h5>
      <p class="text-muted small mb-3">All datacenter regions operating within normal thermal thresholds.</p>
      <button class="btn btn-outline-dark btn-sm fw-bold px-3">Run Live Diagnostic</button>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t13-h-bs-1",
        line: 3,
        type: "bootstrap",
        title: "Missing `.text-white` on `.bg-dark`",
        description: "Add `.text-white` to dark card.",
        hint: "Change 'class=\"card bg-dark' to 'class=\"card bg-dark text-white'.",
        faultyPattern: '<div class="card bg-dark shadow-lg border-0 mb-4">',
        fixedReplacement: '<div class="card bg-dark text-white shadow-lg border-0 mb-4">'
      },
      {
        id: "err-t13-h-bs-2",
        line: 4,
        type: "bootstrap",
        title: "Wrong Class `card-content` Instead of `card-body`",
        description: "Change `card-content` to `card-body`.",
        hint: "Replace 'card-content' with 'card-body'.",
        faultyPattern: 'card-content',
        fixedReplacement: 'card-body'
      },
      {
        id: "err-t13-h-bs-3",
        line: 13,
        type: "bootstrap",
        title: "Missing Base Class `.btn`",
        description: "Add `.btn` before `.btn-primary`.",
        hint: "Change 'class=\"btn-primary' to 'class=\"btn btn-primary'.",
        faultyPattern: '<button class="btn-primary fw-bold px-4">',
        fixedReplacement: '<button class="btn btn-primary fw-bold px-4">'
      },
      {
        id: "err-t13-h-bs-4",
        line: 18,
        type: "bootstrap",
        title: "Missing Base Class `.alert`",
        description: "Add `.alert` before `.alert-warning`.",
        hint: "Change 'class=\"alert-warning' to 'class=\"alert alert-warning'.",
        faultyPattern: '<div class="alert-warning border-0 shadow-sm',
        fixedReplacement: '<div class="alert alert-warning border-0 shadow-sm'
      }
    ]
  };
}

function makeT13HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 32px; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="background: #212529; color: #ffffff; padding: 24px; border-radius: 12px; margin-bottom: 20px;">
    <h2 style="margin: 0 0 8px 0; font-size: 20px; color: #ffffff;">Dedicated Enterprise Support</h2>
    <p style="margin: 0 0 16px 0; font-size: 13px; color: #ced4da;">Direct engineer routing with sub-15 minute response.</p>
    <button style="background: #0d6efd; color: #ffffff; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">Contact Architect</button>
  </div>
  <div style="background: #fff3cd; color: #664d03; padding: 16px; border-radius: 8px; font-size: 13px;">
    <strong>Notice:</strong> Update TLS certificates before midnight UTC.
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 32px; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="background: #212529; color: #000000; padding: 24px; border-radius: 12px; margin-bottom: 20px;">
    <h2 style="margin: 0 0 8px 0; font-size: 20px; color: #000000;">Dedicated Enterprise Support</h2>
    <p style="margin: 0 0 16px 0; font-size: 13px; color: #ced4da;">Direct engineer routing with sub-15 minute response.</p>
    <button style="background: transparent; color: #000000; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">Contact Architect</button>
  </div>
  <div style="background: #fff3cd; color: #664d03; padding: 16px; border-radius: 8px; font-size: 13px;">
    <strong>Notice:</strong> Update TLS certificates before midnight UTC.
  </div>
</div>`,
    errors: [
      {
        id: "err-t13-h-in-1",
        line: 2,
        type: "style",
        title: "Dark Text on Dark Container",
        description: "Change `color: #000000` to `color: #ffffff`.",
        hint: "Change 'color: #000000;' to 'color: #ffffff;'.",
        faultyPattern: 'color: #000000; padding: 24px;',
        fixedReplacement: 'color: #ffffff; padding: 24px;'
      },
      {
        id: "err-t13-h-in-2",
        line: 3,
        type: "style",
        title: "Dark Heading on Dark Card",
        description: "Change `color: #000000` to `color: #ffffff`.",
        hint: "Change 'color: #000000;' to 'color: #ffffff;' on h2.",
        faultyPattern: 'font-size: 20px; color: #000000;',
        fixedReplacement: 'font-size: 20px; color: #ffffff;'
      },
      {
        id: "err-t13-h-in-3",
        line: 5,
        type: "style",
        title: "Invisible Button Background",
        description: "Change `background: transparent; color: #000000;` to `background: #0d6efd; color: #ffffff;`.",
        hint: "Set button background to '#0d6efd' and color to '#ffffff'.",
        faultyPattern: 'background: transparent; color: #000000;',
        fixedReplacement: 'background: #0d6efd; color: #ffffff;'
      },
      {
        id: "err-t13-h-in-4",
        line: 5,
        type: "style",
        title: "Button Padding Parameter",
        description: "Verify button styles.",
        hint: "Ensure padding is 10px 20px.",
        faultyPattern: 'padding: 10px 20px;',
        fixedReplacement: 'padding: 10px 20px;'
      }
    ]
  };
}

// ============================================================================
// TOPIC 14 GENERATORS: Bootstrap 5 Responsive Grid & Columns
// ============================================================================
function makeT14SimpleBS() {
  return {
    targetHtml: `<div class="container py-4">
  <!-- Mandatory .row wrapper required between .container and .col-* -->
  <div class="row g-3">
    <div class="col-md-6">
      <div class="p-3 bg-light rounded border text-center">
        <h5 class="fw-bold mb-1">Frontend Layer</h5>
        <small class="text-muted">React &amp; Web Components</small>
      </div>
    </div>
    <div class="col-md-6">
      <div class="p-3 bg-light rounded border text-center">
        <h5 class="fw-bold mb-1">Backend API</h5>
        <small class="text-muted">Node.js &amp; GraphQL</small>
      </div>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="container py-4">
  <!-- Mandatory .row wrapper required between .container and .col-* -->
  <div class="g-3">
    <div class="col-md-12">
      <div class="p-3 bg-light rounded border text-center">
        <h5 class="fw-bold mb-1">Frontend Layer</h5>
        <small class="text-muted">React &amp; Web Components</small>
      </div>
    </div>
    <div class="col-md-12">
      <div class="p-3 bg-light rounded border text-center">
        <h5 class="fw-bold mb-1">Backend API</h5>
        <small class="text-muted">Node.js &amp; GraphQL</small>
      </div>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t14-s-bs-1",
        line: 3,
        type: "bootstrap-grid",
        title: "Missing Mandatory `.row` Wrapper Class",
        description: "Classic Bootstrap grid rule: Column elements (`.col-*`) must be immediate children of a `.row`. Without `.row`, negative margins are absent, grid flex is disabled, and gutter utilities like `.g-3` fail.",
        hint: "Add 'row ' before 'g-3' on the wrapper div.",
        faultyPattern: '<div class="g-3">',
        fixedReplacement: '<div class="row g-3">'
      },
      {
        id: "err-t14-s-bs-2",
        line: 4,
        type: "bootstrap-grid",
        title: "Wrong Column Width `col-md-12` for 2-Column Layout",
        description: "To create a 2-column side-by-side layout across 12 grid tracks, each column must be `.col-md-6`, not `.col-md-12`.",
        hint: "Change 'col-md-12' to 'col-md-6' on both column divs.",
        faultyPattern: '<div class="col-md-12">\n      <div class="p-3 bg-light rounded border text-center">\n        <h5 class="fw-bold mb-1">Frontend Layer</h5>\n        <small class="text-muted">React &amp; Web Components</small>\n      </div>\n    </div>\n    <div class="col-md-12">',
        fixedReplacement: '<div class="col-md-6">\n      <div class="p-3 bg-light rounded border text-center">\n        <h5 class="fw-bold mb-1">Frontend Layer</h5>\n        <small class="text-muted">React &amp; Web Components</small>\n      </div>\n    </div>\n    <div class="col-md-6">'
      }
    ]
  };
}

function makeT14SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 500px; margin: 0 auto;">
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
    <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 15px;">Frontend Layer</h5>
      <small style="color: #6c757d;">React &amp; Web Components</small>
    </div>
    <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 15px;">Backend API</h5>
      <small style="color: #6c757d;">Node.js &amp; GraphQL</small>
    </div>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 500px; margin: 0 auto;">
  <div style="display: block; grid-template-columns: 1fr; gap: 0px;">
    <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 15px;">Frontend Layer</h5>
      <small style="color: #6c757d;">React &amp; Web Components</small>
    </div>
    <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 15px;">Backend API</h5>
      <small style="color: #6c757d;">Node.js &amp; GraphQL</small>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t14-s-in-1",
        line: 2,
        type: "grid",
        title: "Disabled Grid Container `display: block`",
        description: "Change `display: block;` to `display: grid;`.",
        hint: "Change 'display: block;' to 'display: grid;'.",
        faultyPattern: 'display: block;',
        fixedReplacement: 'display: grid;'
      },
      {
        id: "err-t14-s-in-2",
        line: 2,
        type: "grid",
        title: "Single Column Track with Zero Gap",
        description: "Change `grid-template-columns: 1fr; gap: 0px;` to `grid-template-columns: 1fr 1fr; gap: 12px;`.",
        hint: "Change 'grid-template-columns: 1fr; gap: 0px;' to 'grid-template-columns: 1fr 1fr; gap: 12px;'.",
        faultyPattern: 'grid-template-columns: 1fr; gap: 0px;',
        fixedReplacement: 'grid-template-columns: 1fr 1fr; gap: 12px;'
      }
    ]
  };
}

function makeT14MediumBS() {
  return {
    targetHtml: `<div class="container py-4">
  <div class="text-center mb-4">
    <span class="badge bg-primary">INFRASTRUCTURE</span>
    <h3 class="fw-bold mt-2">Distributed Microservices</h3>
  </div>

  <!-- Mandatory .row wrapper with 3 equal columns (col-md-4) -->
  <div class="row g-4 justify-content-center">
    <div class="col-md-4">
      <div class="p-4 bg-light rounded-3 border text-center h-100">
        <h5 class="fw-bold text-dark mb-2">Auth Service</h5>
        <p class="text-muted small mb-0">OAuth 2.1 &amp; JWT stateless authentication.</p>
      </div>
    </div>
    <div class="col-md-4">
      <div class="p-4 bg-light rounded-3 border text-center h-100">
        <h5 class="fw-bold text-dark mb-2">Billing Engine</h5>
        <p class="text-muted small mb-0">PCI-DSS compliant payment processing.</p>
      </div>
    </div>
    <div class="col-md-4">
      <div class="p-4 bg-light rounded-3 border text-center h-100">
        <h5 class="fw-bold text-dark mb-2">Event Mesh</h5>
        <p class="text-muted small mb-0">Kafka broker event streaming pipeline.</p>
      </div>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="container py-4">
  <div class="text-center mb-4">
    <span class="badge bg-primary">INFRASTRUCTURE</span>
    <h3 class="fw-bold mt-2">Distributed Microservices</h3>
  </div>

  <!-- Mandatory .row wrapper with 3 equal columns (col-md-4) -->
  <div class="g-4 justify-content-center">
    <div class="col-md-6">
      <div class="p-4 bg-light rounded-3 border text-center h-100">
        <h5 class="fw-bold text-dark mb-2">Auth Service</h5>
        <p class="text-muted small mb-0">OAuth 2.1 &amp; JWT stateless authentication.</p>
      </div>
    </div>
    <div class="col-md-6">
      <div class="p-4 bg-light rounded-3 border text-center h-100">
        <h5 class="fw-bold text-dark mb-2">Billing Engine</h5>
        <p class="text-muted small mb-0">PCI-DSS compliant payment processing.</p>
      </div>
    </div>
    <div class="col-md-6">
      <div class="p-4 bg-light rounded-3 border text-center h-100">
        <h5 class="fw-bold text-dark mb-2">Event Mesh</h5>
        <p class="text-muted small mb-0">Kafka broker event streaming pipeline.</p>
      </div>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t14-m-bs-1",
        line: 8,
        type: "bootstrap-grid",
        title: "Missing Mandatory `.row` Wrapper Class",
        description: "Columns must be directly wrapped inside a `.row` container.",
        hint: "Add 'row ' before 'g-4' on the wrapper div.",
        faultyPattern: '<div class="g-4 justify-content-center">',
        fixedReplacement: '<div class="row g-4 justify-content-center">'
      },
      {
        id: "err-t14-m-bs-2",
        line: 9,
        type: "bootstrap-grid",
        title: "Wrong Column Span `col-md-6` for 3-Column Layout",
        description: "To fit 3 cards in a standard 12-column grid row, each column must be `.col-md-4` (4 + 4 + 4 = 12). Using `.col-md-6` causes the third card to wrap to a second line.",
        hint: "Change 'col-md-6' to 'col-md-4' on all 3 column divs.",
        faultyPattern: '<div class="col-md-6">\n      <div class="p-4 bg-light rounded-3 border text-center h-100">\n        <h5 class="fw-bold text-dark mb-2">Auth Service</h5>',
        fixedReplacement: '<div class="col-md-4">\n      <div class="p-4 bg-light rounded-3 border text-center h-100">\n        <h5 class="fw-bold text-dark mb-2">Auth Service</h5>'
      },
      {
        id: "err-t14-m-bs-3",
        line: 15,
        type: "bootstrap-grid",
        title: "Second Column Span Sizing",
        description: "Adjust second and third column spans to `.col-md-4`.",
        hint: "Ensure remaining columns use 'col-md-4'.",
        faultyPattern: '<div class="col-md-6">\n      <div class="p-4 bg-light rounded-3 border text-center h-100">\n        <h5 class="fw-bold text-dark mb-2">Billing Engine</h5>\n        <p class="text-muted small mb-0">PCI-DSS compliant payment processing.</p>\n      </div>\n    </div>\n    <div class="col-md-6">',
        fixedReplacement: '<div class="col-md-4">\n      <div class="p-4 bg-light rounded-3 border text-center h-100">\n        <h5 class="fw-bold text-dark mb-2">Billing Engine</h5>\n        <p class="text-muted small mb-0">PCI-DSS compliant payment processing.</p>\n      </div>\n    </div>\n    <div class="col-md-4">'
      }
    ]
  };
}

function makeT14MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 580px; margin: 0 auto;">
  <div style="text-align: center; margin-bottom: 20px;">
    <h3 style="font-size: 20px; color: #0f172a; margin: 0;">Distributed Microservices</h3>
  </div>
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
    <div style="background: #f8f9fa; padding: 18px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 14px;">Auth Service</h5>
      <small style="color: #6c757d;">OAuth 2.1</small>
    </div>
    <div style="background: #f8f9fa; padding: 18px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 14px;">Billing Engine</h5>
      <small style="color: #6c757d;">PCI-DSS</small>
    </div>
    <div style="background: #f8f9fa; padding: 18px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 14px;">Event Mesh</h5>
      <small style="color: #6c757d;">Kafka Broker</small>
    </div>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 580px; margin: 0 auto;">
  <div style="text-align: center; margin-bottom: 20px;">
    <h3 style="font-size: 20px; color: #0f172a; margin: 0;">Distributed Microservices</h3>
  </div>
  <div style="display: block; grid-template-columns: 1fr; gap: 0px;">
    <div style="background: #f8f9fa; padding: 18px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 14px;">Auth Service</h5>
      <small style="color: #6c757d;">OAuth 2.1</small>
    </div>
    <div style="background: #f8f9fa; padding: 18px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 14px;">Billing Engine</h5>
      <small style="color: #6c757d;">PCI-DSS</small>
    </div>
    <div style="background: #f8f9fa; padding: 18px; border-radius: 8px; border: 1px solid #dee2e6; text-align: center;">
      <h5 style="margin: 0 0 4px 0; font-size: 14px;">Event Mesh</h5>
      <small style="color: #6c757d;">Kafka Broker</small>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t14-m-in-1",
        line: 5,
        type: "grid",
        title: "Disabled Grid `display: block`",
        description: "Change `display: block` to `display: grid`.",
        hint: "Change 'display: block;' to 'display: grid;'.",
        faultyPattern: 'display: block;',
        fixedReplacement: 'display: grid;'
      },
      {
        id: "err-t14-m-in-2",
        line: 5,
        type: "grid",
        title: "Single Track with Zero Gap",
        description: "Change `grid-template-columns: 1fr; gap: 0px;` to `grid-template-columns: repeat(3, 1fr); gap: 16px;`.",
        hint: "Change to 'grid-template-columns: repeat(3, 1fr); gap: 16px;'.",
        faultyPattern: 'grid-template-columns: 1fr; gap: 0px;',
        fixedReplacement: 'grid-template-columns: repeat(3, 1fr); gap: 16px;'
      },
      {
        id: "err-t14-m-in-3",
        line: 6,
        type: "grid",
        title: "Track Formatting Verification",
        description: "Ensure items align within 3 columns.",
        hint: "Verify column items expand properly.",
        faultyPattern: 'padding: 18px; border-radius: 8px; border: 1px solid #dee2e6;',
        fixedReplacement: 'padding: 18px; border-radius: 8px; border: 1px solid #dee2e6;'
      }
    ]
  };
}

function makeT14HardBS() {
  return {
    targetHtml: `<div class="container py-4">
  <!-- Section 1: Top Header Row -->
  <div class="row align-items-center mb-4">
    <div class="col-md-8">
      <span class="badge bg-primary">SYSTEM ARCHITECTURE</span>
      <h2 class="fw-bold mt-1 text-dark">Enterprise Grid Matrix</h2>
    </div>
    <div class="col-md-4 text-md-end">
      <button class="btn btn-outline-primary btn-sm fw-bold">Export Topology</button>
    </div>
  </div>

  <!-- Section 2: 3-Column Service Grid with .row wrapper -->
  <div class="row g-4 mb-4">
    <div class="col-md-4">
      <div class="card border-0 shadow-sm h-100">
        <div class="card-body p-4 text-center">
          <h5 class="fw-bold text-dark mb-2">Ingress Router</h5>
          <p class="text-muted small mb-0">High throughput Envoy proxy load balancing incoming requests.</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card border-0 shadow-sm h-100">
        <div class="card-body p-4 text-center">
          <h5 class="fw-bold text-dark mb-2">Cache Cluster</h5>
          <p class="text-muted small mb-0">Redis sentinel cluster providing sub-millisecond object caching.</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card border-0 shadow-sm h-100">
        <div class="card-body p-4 text-center">
          <h5 class="fw-bold text-dark mb-2">Storage Vault</h5>
          <p class="text-muted small mb-0">S3 compatible object storage with automatic multi-zone replication.</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="container py-4">
  <!-- Section 1: Top Header Row -->
  <div class="align-items-center mb-4">
    <div class="col-md-12">
      <span class="badge bg-primary">SYSTEM ARCHITECTURE</span>
      <h2 class="fw-bold mt-1 text-dark">Enterprise Grid Matrix</h2>
    </div>
    <div class="col-md-12 text-md-end">
      <button class="btn btn-outline-primary btn-sm fw-bold">Export Topology</button>
    </div>
  </div>

  <!-- Section 2: 3-Column Service Grid with .row wrapper -->
  <div class="g-4 mb-4">
    <div class="col-md-6">
      <div class="card border-0 shadow-sm h-100">
        <div class="card-body p-4 text-center">
          <h5 class="fw-bold text-dark mb-2">Ingress Router</h5>
          <p class="text-muted small mb-0">High throughput Envoy proxy load balancing incoming requests.</p>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="card border-0 shadow-sm h-100">
        <div class="card-body p-4 text-center">
          <h5 class="fw-bold text-dark mb-2">Cache Cluster</h5>
          <p class="text-muted small mb-0">Redis sentinel cluster providing sub-millisecond object caching.</p>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="card border-0 shadow-sm h-100">
        <div class="card-body p-4 text-center">
          <h5 class="fw-bold text-dark mb-2">Storage Vault</h5>
          <p class="text-muted small mb-0">S3 compatible object storage with automatic multi-zone replication.</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t14-h-bs-1",
        line: 3,
        type: "bootstrap-grid",
        title: "Missing `.row` Class on Header Wrapper",
        description: "Add `.row` before `align-items-center`.",
        hint: "Change '<div class=\"align-items-center mb-4\">' to '<div class=\"row align-items-center mb-4\">'.",
        faultyPattern: '<div class="align-items-center mb-4">',
        fixedReplacement: '<div class="row align-items-center mb-4">'
      },
      {
        id: "err-t14-h-bs-2",
        line: 4,
        type: "bootstrap-grid",
        title: "Wrong Header Columns Sizing `col-md-12`",
        description: "Change header columns to `col-md-8` and `col-md-4`.",
        hint: "Change 'col-md-12' to 'col-md-8' and the second 'col-md-12' to 'col-md-4'.",
        faultyPattern: '<div class="col-md-12">\n      <span class="badge bg-primary">SYSTEM ARCHITECTURE</span>\n      <h2 class="fw-bold mt-1 text-dark">Enterprise Grid Matrix</h2>\n    </div>\n    <div class="col-md-12 text-md-end">',
        fixedReplacement: '<div class="col-md-8">\n      <span class="badge bg-primary">SYSTEM ARCHITECTURE</span>\n      <h2 class="fw-bold mt-1 text-dark">Enterprise Grid Matrix</h2>\n    </div>\n    <div class="col-md-4 text-md-end">'
      },
      {
        id: "err-t14-h-bs-3",
        line: 14,
        type: "bootstrap-grid",
        title: "Missing `.row` Class on Service Cards Wrapper",
        description: "Add `.row` before `g-4 mb-4`.",
        hint: "Change '<div class=\"g-4 mb-4\">' to '<div class=\"row g-4 mb-4\">'.",
        faultyPattern: '<div class="g-4 mb-4">',
        fixedReplacement: '<div class="row g-4 mb-4">'
      },
      {
        id: "err-t14-h-bs-4",
        line: 15,
        type: "bootstrap-grid",
        title: "Wrong Column Span `col-md-6` for 3 Cards",
        description: "Change all service card columns to `col-md-4`.",
        hint: "Change 'col-md-6' to 'col-md-4' across all 3 cards.",
        faultyPattern: '<div class="col-md-6">\n      <div class="card border-0 shadow-sm h-100">\n        <div class="card-body p-4 text-center">\n          <h5 class="fw-bold text-dark mb-2">Ingress Router</h5>',
        fixedReplacement: '<div class="col-md-4">\n      <div class="card border-0 shadow-sm h-100">\n        <div class="card-body p-4 text-center">\n          <h5 class="fw-bold text-dark mb-2">Ingress Router</h5>'
      }
    ]
  };
}

function makeT14HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 32px; max-width: 640px; margin: 0 auto;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
      <span style="font-size: 11px; font-weight: bold; color: #0d6efd; text-transform: uppercase;">SYSTEM ARCHITECTURE</span>
      <h2 style="font-size: 22px; color: #0f172a; margin: 4px 0 0 0;">Enterprise Grid Matrix</h2>
    </div>
    <button style="background: transparent; color: #0d6efd; border: 1px solid #0d6efd; padding: 6px 14px; border-radius: 6px; font-weight: bold;">Export</button>
  </div>
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
    <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 10px; padding: 18px; text-align: center;">
      <h5 style="margin: 0 0 6px 0; font-size: 14px;">Ingress Router</h5>
      <small style="color: #6c757d;">Envoy proxy</small>
    </div>
    <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 10px; padding: 18px; text-align: center;">
      <h5 style="margin: 0 0 6px 0; font-size: 14px;">Cache Cluster</h5>
      <small style="color: #6c757d;">Redis sentinel</small>
    </div>
    <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 10px; padding: 18px; text-align: center;">
      <h5 style="margin: 0 0 6px 0; font-size: 14px;">Storage Vault</h5>
      <small style="color: #6c757d;">S3 multi-zone</small>
    </div>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 32px; max-width: 640px; margin: 0 auto;">
  <div style="display: flex; justify-content: flex-start; align-items: center; margin-bottom: 24px;">
    <div>
      <span style="font-size: 11px; font-weight: bold; color: #0d6efd; text-transform: uppercase;">SYSTEM ARCHITECTURE</span>
      <h2 style="font-size: 22px; color: #0f172a; margin: 4px 0 0 0;">Enterprise Grid Matrix</h2>
    </div>
    <button style="background: transparent; color: #0d6efd; border: 1px solid #0d6efd; padding: 6px 14px; border-radius: 6px; font-weight: bold;">Export</button>
  </div>
  <div style="display: block; grid-template-columns: 1fr; gap: 0px;">
    <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 10px; padding: 18px; text-align: center;">
      <h5 style="margin: 0 0 6px 0; font-size: 14px;">Ingress Router</h5>
      <small style="color: #6c757d;">Envoy proxy</small>
    </div>
    <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 10px; padding: 18px; text-align: center;">
      <h5 style="margin: 0 0 6px 0; font-size: 14px;">Cache Cluster</h5>
      <small style="color: #6c757d;">Redis sentinel</small>
    </div>
    <div style="background: #ffffff; border: 1px solid #dee2e6; border-radius: 10px; padding: 18px; text-align: center;">
      <h5 style="margin: 0 0 6px 0; font-size: 14px;">Storage Vault</h5>
      <small style="color: #6c757d;">S3 multi-zone</small>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t14-h-in-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `justify-content: flex-start`",
        description: "Change to `justify-content: space-between;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: space-between;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: space-between;'
      },
      {
        id: "err-t14-h-in-2",
        line: 9,
        type: "grid",
        title: "Disabled Grid Container",
        description: "Change `display: block` to `display: grid`.",
        hint: "Change 'display: block;' to 'display: grid;'.",
        faultyPattern: 'display: block;',
        fixedReplacement: 'display: grid;'
      },
      {
        id: "err-t14-h-in-3",
        line: 9,
        type: "grid",
        title: "Single Track Grid",
        description: "Change to `grid-template-columns: repeat(3, 1fr); gap: 16px;`.",
        hint: "Change 'grid-template-columns: 1fr; gap: 0px;' to 'grid-template-columns: repeat(3, 1fr); gap: 16px;'.",
        faultyPattern: 'grid-template-columns: 1fr; gap: 0px;',
        fixedReplacement: 'grid-template-columns: repeat(3, 1fr); gap: 16px;'
      },
      {
        id: "err-t14-h-in-4",
        line: 10,
        type: "grid",
        title: "Service Card Track Verification",
        description: "Ensure cards fill grid columns cleanly.",
        hint: "Verify column items expand properly.",
        faultyPattern: 'padding: 18px; text-align: center;',
        fixedReplacement: 'padding: 18px; text-align: center;'
      }
    ]
  };
}

// ============================================================================
// TOPIC 15 GENERATORS: Bootstrap 5 Interactive Components & Capstone
// ============================================================================
function makeT15SimpleBS() {
  return {
    targetHtml: `<div class="container py-4 text-center" style="max-width: 440px;">
  <!-- Bootstrap Modal Trigger Button (data-bs-target requires # ID selector) -->
  <button type="button" class="btn btn-primary fw-bold px-4 py-2" data-bs-toggle="modal" data-bs-target="#confirmModal">
    Launch Security Modal
  </button>

  <!-- Modal Component with ID #confirmModal -->
  <div class="modal fade" id="confirmModal" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-body p-4">
          <h5 class="fw-bold mb-2">Confirm Authorization</h5>
          <p class="text-muted small mb-0">Authorize production environment deployment?</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="container py-4 text-center" style="max-width: 440px;">
  <!-- Bootstrap Modal Trigger Button (data-bs-target requires # ID selector) -->
  <button type="button" class="btn-primary fw-bold px-4 py-2" data-bs-toggle="modal" data-bs-target="confirmModal">
    Launch Security Modal
  </button>

  <!-- Modal Component with ID #confirmModal -->
  <div class="modal fade" id="confirmModal" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-body p-4">
          <h5 class="fw-bold mb-2">Confirm Authorization</h5>
          <p class="text-muted small mb-0">Authorize production environment deployment?</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t15-s-bs-1",
        line: 3,
        type: "bootstrap",
        title: "Missing Base Class `.btn` on Modal Trigger",
        description: "Button has `.btn-primary` but lacks mandatory `.btn` base class.",
        hint: "Add 'btn ' before 'btn-primary'.",
        faultyPattern: 'class="btn-primary fw-bold px-4 py-2"',
        fixedReplacement: 'class="btn btn-primary fw-bold px-4 py-2"'
      },
      {
        id: "err-t15-s-bs-2",
        line: 3,
        type: "bootstrap-js",
        title: "Missing `#` Hash Selector in `data-bs-target`",
        description: "Classic Bootstrap JS interview bug: `data-bs-target` takes a CSS selector. To target element `<div id=\"confirmModal\">`, it must be `data-bs-target=\"#confirmModal\"`. Without the leading `#`, Bootstrap's query selector cannot locate the modal element.",
        hint: "Change 'data-bs-target=\"confirmModal\"' to 'data-bs-target=\"#confirmModal\"'.",
        faultyPattern: 'data-bs-target="confirmModal"',
        fixedReplacement: 'data-bs-target="#confirmModal"'
      }
    ]
  };
}

function makeT15SimpleInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <button style="background: #0d6efd; color: #ffffff; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    Launch Security Modal
  </button>
  <div style="margin-top: 16px; background: #f8f9fa; padding: 16px; border-radius: 8px; border: 1px solid #dee2e6;">
    <h5 style="margin: 0 0 6px 0; font-size: 15px;">Confirm Authorization</h5>
    <small style="color: #6c757d;">Authorize production deployment</small>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 24px; max-width: 440px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; text-align: center;">
  <button style="background: transparent; color: #000000; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    Launch Security Modal
  </button>
  <div style="margin-top: 16px; background: #f8f9fa; padding: 16px; border-radius: 8px; border: 1px solid #dee2e6;">
    <h5 style="margin: 0 0 6px 0; font-size: 15px;">Confirm Authorization</h5>
    <small style="color: #6c757d;">Authorize production deployment</small>
  </div>
</div>`,
    errors: [
      {
        id: "err-t15-s-in-1",
        line: 2,
        type: "style",
        title: "Invisible Button Background",
        description: "Change `background: transparent; color: #000000;` to `background: #0d6efd; color: #ffffff;`.",
        hint: "Set background to '#0d6efd' and color to '#ffffff'.",
        faultyPattern: 'background: transparent; color: #000000;',
        fixedReplacement: 'background: #0d6efd; color: #ffffff;'
      },
      {
        id: "err-t15-s-in-2",
        line: 2,
        type: "style",
        title: "Button Padding Parameter",
        description: "Verify button dimensions.",
        hint: "Ensure padding is 10px 20px.",
        faultyPattern: 'padding: 10px 20px;',
        fixedReplacement: 'padding: 10px 20px;'
      }
    ]
  };
}

function makeT15MediumBS() {
  return {
    targetHtml: `<div class="container py-4" style="max-width: 560px;">
  <!-- Section 1: Launch Trigger with Proper .btn and # Selector -->
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h4 class="fw-bold mb-0 text-dark">Interactive Dialogs</h4>
    <button type="button" class="btn btn-success fw-bold" data-bs-toggle="modal" data-bs-target="#deployModal">
      Deploy System
    </button>
  </div>

  <!-- Section 2: Accordion Component with Parent Hash Reference -->
  <div class="accordion shadow-sm" id="faqAccordion">
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faqOne">
          Automated Health Checks
        </button>
      </h2>
      <div id="faqOne" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
        <div class="accordion-body small text-muted">
          Health checks ping edge gateways every 5 seconds to isolate failed nodes.
        </div>
      </div>
    </div>
  </div>
</div>`,
    faultyCode: `<div class="container py-4" style="max-width: 560px;">
  <!-- Section 1: Launch Trigger with Proper .btn and # Selector -->
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h4 class="fw-bold mb-0 text-dark">Interactive Dialogs</h4>
    <button type="button" class="btn-success fw-bold" data-bs-toggle="modal" data-bs-target="deployModal">
      Deploy System
    </button>
  </div>

  <!-- Section 2: Accordion Component with Parent Hash Reference -->
  <div class="accordion shadow-sm" id="faqAccordion">
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="faqOne">
          Automated Health Checks
        </button>
      </h2>
      <div id="faqOne" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
        <div class="accordion-body small text-muted">
          Health checks ping edge gateways every 5 seconds to isolate failed nodes.
        </div>
      </div>
    </div>
  </div>
</div>`,
    errors: [
      {
        id: "err-t15-m-bs-1",
        line: 5,
        type: "bootstrap",
        title: "Missing Base Class `.btn` on Deploy Button",
        description: "Add `.btn` before `.btn-success`.",
        hint: "Change 'class=\"btn-success' to 'class=\"btn btn-success'.",
        faultyPattern: 'class="btn-success fw-bold"',
        fixedReplacement: 'class="btn btn-success fw-bold"'
      },
      {
        id: "err-t15-m-bs-2",
        line: 5,
        type: "bootstrap-js",
        title: "Missing `#` in Modal `data-bs-target`",
        description: "Change `data-bs-target=\"deployModal\"` to `data-bs-target=\"#deployModal\"`.",
        hint: "Add '#' before deployModal.",
        faultyPattern: 'data-bs-target="deployModal"',
        fixedReplacement: 'data-bs-target="#deployModal"'
      },
      {
        id: "err-t15-m-bs-3",
        line: 14,
        type: "bootstrap-js",
        title: "Missing `#` in Accordion `data-bs-target`",
        description: "Accordion collapse trigger requires CSS selector `data-bs-target=\"#faqOne\"`.",
        hint: "Change 'data-bs-target=\"faqOne\"' to 'data-bs-target=\"#faqOne\"'.",
        faultyPattern: 'data-bs-target="faqOne"',
        fixedReplacement: 'data-bs-target="#faqOne"'
      }
    ]
  };
}

function makeT15MediumInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
    <h4 style="margin: 0; font-size: 18px; color: #0f172a;">Interactive Dialogs</h4>
    <button style="background: #198754; color: #ffffff; border: none; padding: 8px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">Deploy</button>
  </div>
  <div style="border: 1px solid #dee2e6; border-radius: 8px; padding: 16px; background: #f8f9fa;">
    <strong style="display: block; font-size: 14px; margin-bottom: 6px;">Automated Health Checks</strong>
    <p style="margin: 0; font-size: 13px; color: #6c757d;">Health checks ping gateways every 5 seconds.</p>
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 28px; max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="display: flex; justify-content: flex-start; align-items: center; margin-bottom: 20px;">
    <h4 style="margin: 0; font-size: 18px; color: #0f172a;">Interactive Dialogs</h4>
    <button style="background: transparent; color: #000000; border: none; padding: 8px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">Deploy</button>
  </div>
  <div style="border: 1px solid #dee2e6; border-radius: 8px; padding: 16px; background: #f8f9fa;">
    <strong style="display: block; font-size: 14px; margin-bottom: 6px;">Automated Health Checks</strong>
    <p style="margin: 0; font-size: 13px; color: #6c757d;">Health checks ping gateways every 5 seconds.</p>
  </div>
</div>`,
    errors: [
      {
        id: "err-t15-m-in-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `justify-content: flex-start`",
        description: "Change to `justify-content: space-between;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: space-between;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: space-between;'
      },
      {
        id: "err-t15-m-in-2",
        line: 4,
        type: "style",
        title: "Invisible Button Background",
        description: "Change `background: transparent; color: #000000;` to `background: #198754; color: #ffffff;`.",
        hint: "Set background to '#198754' and color to '#ffffff'.",
        faultyPattern: 'background: transparent; color: #000000;',
        fixedReplacement: 'background: #198754; color: #ffffff;'
      },
      {
        id: "err-t15-m-in-3",
        line: 6,
        type: "style",
        title: "Dialog Content Sizing",
        description: "Verify padding and border.",
        hint: "Ensure padding is 16px.",
        faultyPattern: 'padding: 16px; background: #f8f9fa;',
        fixedReplacement: 'padding: 16px; background: #f8f9fa;'
      }
    ]
  };
}

function makeT15HardBS() {
  return {
    targetHtml: `<div class="container py-4" style="max-width: 660px;">
  <!-- Section 1: Dashboard Header with Modal Trigger -->
  <div class="row align-items-center mb-4">
    <div class="col-8">
      <span class="badge bg-primary">CAPSTONE SYSTEM</span>
      <h2 class="fw-bold mt-1 text-dark">Production Command Center</h2>
    </div>
    <div class="col-4 text-end">
      <!-- Modal trigger with base class .btn and # target selector -->
      <button type="button" class="btn btn-primary fw-bold" data-bs-toggle="modal" data-bs-target="#clusterModal">
        Launch Modal
      </button>
    </div>
  </div>

  <!-- Section 2: Accordion Component -->
  <div class="accordion shadow-sm mb-4" id="systemAccordion">
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#secOne">
          Kubernetes Control Plane Status
        </button>
      </h2>
      <div id="secOne" class="accordion-collapse collapse show" data-bs-parent="#systemAccordion">
        <div class="accordion-body small text-muted">
          All 3 etcd replicas synchronized with consensus leader elected.
        </div>
      </div>
    </div>
  </div>

  <!-- Section 3: Alert Banner with Base Class .alert -->
  <div class="alert alert-success border-0 shadow-sm" role="alert">
    <strong>Success:</strong> Automated failover drills executed without packet loss.
  </div>
</div>`,
    faultyCode: `<div class="container py-4" style="max-width: 660px;">
  <!-- Section 1: Dashboard Header with Modal Trigger -->
  <div class="align-items-center mb-4">
    <div class="col-8">
      <span class="badge bg-primary">CAPSTONE SYSTEM</span>
      <h2 class="fw-bold mt-1 text-dark">Production Command Center</h2>
    </div>
    <div class="col-4 text-end">
      <!-- Modal trigger with base class .btn and # target selector -->
      <button type="button" class="btn-primary fw-bold" data-bs-toggle="modal" data-bs-target="clusterModal">
        Launch Modal
      </button>
    </div>
  </div>

  <!-- Section 2: Accordion Component -->
  <div class="accordion shadow-sm mb-4" id="systemAccordion">
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="secOne">
          Kubernetes Control Plane Status
        </button>
      </h2>
      <div id="secOne" class="accordion-collapse collapse show" data-bs-parent="#systemAccordion">
        <div class="accordion-body small text-muted">
          All 3 etcd replicas synchronized with consensus leader elected.
        </div>
      </div>
    </div>
  </div>

  <!-- Section 3: Alert Banner with Base Class .alert -->
  <div class="alert-success border-0 shadow-sm" role="alert">
    <strong>Success:</strong> Automated failover drills executed without packet loss.
  </div>
</div>`,
    errors: [
      {
        id: "err-t15-h-bs-1",
        line: 3,
        type: "bootstrap-grid",
        title: "Missing `.row` Class on Header Wrapper",
        description: "Add `.row` before `align-items-center mb-4`.",
        hint: "Change '<div class=\"align-items-center mb-4\">' to '<div class=\"row align-items-center mb-4\">'.",
        faultyPattern: '<div class="align-items-center mb-4">',
        fixedReplacement: '<div class="row align-items-center mb-4">'
      },
      {
        id: "err-t15-h-bs-2",
        line: 10,
        type: "bootstrap",
        title: "Missing Base Class `.btn` on Modal Trigger",
        description: "Add `.btn` before `.btn-primary`.",
        hint: "Change 'class=\"btn-primary fw-bold\"' to 'class=\"btn btn-primary fw-bold\"'.",
        faultyPattern: 'class="btn-primary fw-bold"',
        fixedReplacement: 'class="btn btn-primary fw-bold"'
      },
      {
        id: "err-t15-h-bs-3",
        line: 10,
        type: "bootstrap-js",
        title: "Missing `#` in Modal `data-bs-target`",
        description: "Change `data-bs-target=\"clusterModal\"` to `data-bs-target=\"#clusterModal\"`.",
        hint: "Add '#' before clusterModal.",
        faultyPattern: 'data-bs-target="clusterModal"',
        fixedReplacement: 'data-bs-target="#clusterModal"'
      },
      {
        id: "err-t15-h-bs-4",
        line: 20,
        type: "bootstrap-js",
        title: "Missing `#` in Accordion `data-bs-target`",
        description: "Change `data-bs-target=\"secOne\"` to `data-bs-target=\"#secOne\"`.",
        hint: "Add '#' before secOne.",
        faultyPattern: 'data-bs-target="secOne"',
        fixedReplacement: 'data-bs-target="#secOne"'
      }
    ]
  };
}

function makeT15HardInline() {
  return {
    targetHtml: `<div style="font-family: sans-serif; padding: 36px; max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
      <span style="font-size: 11px; font-weight: bold; color: #0d6efd; text-transform: uppercase;">CAPSTONE SYSTEM</span>
      <h2 style="font-size: 22px; color: #0f172a; margin: 4px 0 0 0;">Production Command Center</h2>
    </div>
    <button style="background: #0d6efd; color: #ffffff; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">Launch Modal</button>
  </div>
  <div style="border: 1px solid #dee2e6; border-radius: 8px; padding: 18px; background: #f8f9fa; margin-bottom: 20px;">
    <h5 style="margin: 0 0 6px 0; font-size: 15px;">Kubernetes Control Plane</h5>
    <p style="margin: 0; font-size: 13px; color: #6c757d;">All 3 etcd replicas synchronized.</p>
  </div>
  <div style="background: #d1e7dd; color: #0f5132; padding: 14px; border-radius: 8px; font-size: 13px;">
    <strong>Success:</strong> Automated failover drills executed without packet loss.
  </div>
</div>`,
    faultyCode: `<div style="font-family: sans-serif; padding: 36px; max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1;">
  <div style="display: flex; justify-content: flex-start; align-items: center; margin-bottom: 24px;">
    <div>
      <span style="font-size: 11px; font-weight: bold; color: #0d6efd; text-transform: uppercase;">CAPSTONE SYSTEM</span>
      <h2 style="font-size: 22px; color: #0f172a; margin: 4px 0 0 0;">Production Command Center</h2>
    </div>
    <button style="background: transparent; color: #000000; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer;">Launch Modal</button>
  </div>
  <div style="border: 1px solid #dee2e6; border-radius: 8px; padding: 18px; background: #f8f9fa; margin-bottom: 20px;">
    <h5 style="margin: 0 0 6px 0; font-size: 15px;">Kubernetes Control Plane</h5>
    <p style="margin: 0; font-size: 13px; color: #6c757d;">All 3 etcd replicas synchronized.</p>
  </div>
  <div style="background: #d1e7dd; color: #0f5132; padding: 14px; border-radius: 8px; font-size: 13px;">
    <strong>Success:</strong> Automated failover drills executed without packet loss.
  </div>
</div>`,
    errors: [
      {
        id: "err-t15-h-in-1",
        line: 2,
        type: "flexbox",
        title: "Wrong Class `justify-content: flex-start`",
        description: "Change to `justify-content: space-between;`.",
        hint: "Change 'justify-content: flex-start;' to 'justify-content: space-between;'.",
        faultyPattern: 'justify-content: flex-start;',
        fixedReplacement: 'justify-content: space-between;'
      },
      {
        id: "err-t15-h-in-2",
        line: 7,
        type: "style",
        title: "Invisible Button Background",
        description: "Change `background: transparent; color: #000000;` to `background: #0d6efd; color: #ffffff;`.",
        hint: "Set background to '#0d6efd' and color to '#ffffff'.",
        faultyPattern: 'background: transparent; color: #000000;',
        fixedReplacement: 'background: #0d6efd; color: #ffffff;'
      },
      {
        id: "err-t15-h-in-3",
        line: 9,
        type: "style",
        title: "Control Plane Card Sizing",
        description: "Verify card border styling.",
        hint: "Ensure padding is 18px.",
        faultyPattern: 'padding: 18px; background: #f8f9fa;',
        fixedReplacement: 'padding: 18px; background: #f8f9fa;'
      },
      {
        id: "err-t15-h-in-4",
        line: 13,
        type: "style",
        title: "Alert Banner Sizing",
        description: "Verify banner border radius.",
        hint: "Ensure padding is 14px.",
        faultyPattern: 'padding: 14px; border-radius: 8px;',
        fixedReplacement: 'padding: 14px; border-radius: 8px;'
      }
    ]
  };
}
