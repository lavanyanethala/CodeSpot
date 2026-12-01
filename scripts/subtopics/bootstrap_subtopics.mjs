// Bootstrap 5 Track: Subtopics 34 to 41 (Pinterest-Grade UI Templates)
export const bootstrapSubtopics = [
  {
    "id": 34,
    "title": "34. Bootstrap 5 Setup, Containers & Typography",
    "category": "Bootstrap",
    "description": "Container tiers (.container, .container-fluid, .container-md), display headings (.display-1 to 6), .lead, and Bootstrap text utilities.",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Hero Portal</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Setup, Containers & Typography</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container py-4\">\n  <h1 class=\"display-5 fw-bold text-primary\">Enterprise Portal</h1>\n  <p class=\"lead text-muted\">Core operational baseline for distributed services.</p>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Hero Portal</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Setup, Containers & Typography</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container py-4\">\n  <h1 class=\"display-five font-bold text-primary\">Enterprise Portal</h1>\n  <p class=\"lead text-muted\">Core operational baseline for distributed services.</p>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t34_s1",
              "line": 2,
              "faultyPattern": "display-five",
              "fixedReplacement": "display-5",
              "title": "Bootstrap Display Heading Class",
              "description": "Bootstrap display heading classes use numbers (.display-1 to .display-6), not spelled out words.",
              "hint": "Change 'display-five' to 'display-5'.",
              "type": "syntax"
            },
            {
              "id": "t34_s2",
              "line": 2,
              "faultyPattern": "font-bold",
              "fixedReplacement": "fw-bold",
              "title": "Bootstrap 5 Font Weight Utility",
              "description": "In Bootstrap 5, font weight is 'fw-bold' (or 'fw-semibold'), not 'font-bold' (Tailwind) or BS4 'font-weight-bold'.",
              "hint": "Change 'font-bold' to 'fw-bold'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0d6efd; text-transform: uppercase; letter-spacing: 0.05em; background: #0d6efd15; padding: 3px 9px; border-radius: 20px; border: 1px solid #0d6efd30;\">Bootstrap 5 Hero Portal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Setup, Containers & Typography</span>\n  </div>\n  <div style=\"max-width: 1140px; margin: 0 auto; padding: 24px 15px; font-family: system-ui, sans-serif;\">\n  <h1 style=\"font-size: 3rem; font-weight: 700; color: #0d6efd; margin-bottom: 8px;\">Enterprise Portal</h1>\n  <p style=\"font-size: 1.25rem; color: #6c757d; font-weight: 300;\">Core operational baseline for distributed services.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0d6efd; text-transform: uppercase; letter-spacing: 0.05em; background: #0d6efd15; padding: 3px 9px; border-radius: 20px; border: 1px solid #0d6efd30;\">Bootstrap 5 Hero Portal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Setup, Containers & Typography</span>\n  </div>\n  <div style=\"max-width: 1140px; margin: 0 auto; padding: 24 15; font-family: system-ui, sans-serif;\">\n  <h1 style=\"font-size: 3rem; font-weight: bold-700; color: #0d6efd; margin-bottom: 8px;\">Enterprise Portal</h1>\n  <p style=\"font-size: 1.25rem; color: #6c757d; font-weight: 300;\">Core operational baseline for distributed services.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t34_in_s1",
              "line": 1,
              "faultyPattern": "padding: 24 15;",
              "fixedReplacement": "padding: 24px 15px;",
              "title": "Missing Length Units on Container Padding",
              "description": "Lengths require units e.g. 24px 15px.",
              "hint": "Add 'px' to padding values.",
              "type": "syntax"
            },
            {
              "id": "t34_in_s2",
              "line": 2,
              "faultyPattern": "font-weight: bold-700;",
              "fixedReplacement": "font-weight: 700;",
              "title": "Font Weight Syntax",
              "description": "Numeric font weight is 700 without 'bold-'.",
              "hint": "Change 'bold-700' to '700'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Hero Portal</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Setup, Containers & Typography</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container-fluid px-md-5 py-4\">\n  <div class=\"p-5 bg-light rounded-3 border\">\n    <h2 class=\"display-6 text-start\">Regional Command Center</h2>\n    <p class=\"fs-5 text-secondary\">Fluid 100% width viewport container with responsive horizontal padding.</p>\n    <small class=\"text-black-50 text-uppercase fw-semibold\">Node Cluster A-1</small>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Hero Portal</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Setup, Containers & Typography</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container-fluid px-md-5 py-4\">\n  <div class=\"p-5 bg-light rounded-3 border\">\n    <h2 class=\"display-6 text-left\">Regional Command Center</h2>\n    <p class=\"font-size-5 text-secondary\">Fluid 100% width viewport container with responsive horizontal padding.</p>\n    <small class=\"text-muted-50 text-uppercase fw-semibold\">Node Cluster A-1</small>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t34_m1",
              "line": 3,
              "faultyPattern": "text-left",
              "fixedReplacement": "text-start",
              "title": "Bootstrap 5 RTL-Friendly Text Alignment",
              "description": "Bootstrap 5 renamed directional utilities: 'text-left' became 'text-start' to support bidirectional RTL layouts.",
              "hint": "Change 'text-left' to 'text-start'.",
              "type": "syntax"
            },
            {
              "id": "t34_m2",
              "line": 4,
              "faultyPattern": "font-size-5",
              "fixedReplacement": "fs-5",
              "title": "Bootstrap 5 Font Size Utility",
              "description": "Bootstrap 5 font size utility is 'fs-5' (.fs-1 through .fs-6), not 'font-size-5'.",
              "hint": "Change 'font-size-5' to 'fs-5'.",
              "type": "syntax"
            },
            {
              "id": "t34_m3",
              "line": 5,
              "faultyPattern": "text-muted-50",
              "fixedReplacement": "text-black-50",
              "title": "Bootstrap Text Opacity Utility",
              "description": "The 50% opacity text utility in Bootstrap is 'text-black-50' or 'text-muted'. 'text-muted-50' is invalid.",
              "hint": "Change 'text-muted-50' to 'text-black-50'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0d6efd; text-transform: uppercase; letter-spacing: 0.05em; background: #0d6efd15; padding: 3px 9px; border-radius: 20px; border: 1px solid #0d6efd30;\">Bootstrap 5 Hero Portal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Setup, Containers & Typography</span>\n  </div>\n  <div style=\"width: 100%; padding: 24px 48px; box-sizing: border-box; font-family: sans-serif;\">\n  <div style=\"background: #f8f9fa; border: 1px solid #dee2e6; border-radius: 6px; padding: 32px;\">\n    <h2 style=\"font-size: 2.5rem; text-align: left; margin: 0 0 12px 0;\">Regional Command Center</h2>\n    <p style=\"font-size: 1.25rem; color: #6c757d; margin: 0;\">Fluid 100% width viewport container with responsive horizontal padding.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0d6efd; text-transform: uppercase; letter-spacing: 0.05em; background: #0d6efd15; padding: 3px 9px; border-radius: 20px; border: 1px solid #0d6efd30;\">Bootstrap 5 Hero Portal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Setup, Containers & Typography</span>\n  </div>\n  <div style=\"width: 100; padding: 24px 48px; box-sizing: border-box; font-family: sans-serif;\">\n  <div style=\"background: #f8f9fa; border: 1 solid #dee2e6; border-radius: 6px; padding: 32px;\">\n    <h2 style=\"font-size: 2.5rem; align: left; margin: 0 0 12px 0;\">Regional Command Center</h2>\n    <p style=\"font-size: 1.25rem; color: #6c757d; margin: 0;\">Fluid 100% width viewport container with responsive horizontal padding.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t34_in_m1",
              "line": 1,
              "faultyPattern": "width: 100;",
              "fixedReplacement": "width: 100%;",
              "title": "Width Percentage Unit",
              "description": "Full width requires percentage unit '%'.",
              "hint": "Add '%' to 100.",
              "type": "syntax"
            },
            {
              "id": "t34_in_m2",
              "line": 2,
              "faultyPattern": "border: 1 solid",
              "fixedReplacement": "border: 1px solid",
              "title": "Border Width Unit",
              "description": "Border width requires 'px'.",
              "hint": "Change '1 solid' to '1px solid'.",
              "type": "syntax"
            },
            {
              "id": "t34_in_m3",
              "line": 3,
              "faultyPattern": "align: left;",
              "fixedReplacement": "text-align: left;",
              "title": "Text Alignment Property",
              "description": "Use 'text-align: left;'.",
              "hint": "Change 'align:' to 'text-align:'.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Hero Portal</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Setup, Containers & Typography</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container-xxl py-5\">\n  <div class=\"row g-4 justify-content-center\">\n    <div class=\"col-lg-10\">\n      <div class=\"border-start border-primary border-4 ps-4\">\n        <h1 class=\"display-4 fw-bolder text-dark mb-2\">High-Availability Architecture</h1>\n        <p class=\"lead text-muted mb-4\">Precision container constraints engineered for 1400px+ ultra-wide viewports.</p>\n        <blockquote class=\"blockquote fs-6 text-secondary fst-italic\">\"Standardization guarantees predictable rendering across disparate client engines.\"</blockquote>\n      </div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Hero Portal</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Setup, Containers & Typography</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container-xxl py-5\">\n  <div class=\"row g-4 justify-content-center\">\n    <div class=\"col-lg-10\">\n      <div class=\"border-left border-primary border-size-4 pl-4\">\n        <h1 class=\"display-4 font-weight-bolder text-dark mb-2\">High-Availability Architecture</h1>\n        <p class=\"lead text-muted mb-4\">Precision container constraints engineered for 1400px+ ultra-wide viewports.</p>\n        <blockquote class=\"blockquote fs-6 text-secondary font-italic\">\"Standardization guarantees predictable rendering across disparate client engines.\"</blockquote>\n      </div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t34_h1",
              "line": 4,
              "faultyPattern": "border-left",
              "fixedReplacement": "border-start",
              "title": "Bootstrap 5 Border Direction Utility",
              "description": "Bootstrap 5 replaced 'border-left' with 'border-start'.",
              "hint": "Change 'border-left' to 'border-start'.",
              "type": "syntax"
            },
            {
              "id": "t34_h2",
              "line": 4,
              "faultyPattern": "border-size-4 pl-4",
              "fixedReplacement": "border-4 ps-4",
              "title": "Border Width and Padding-Start Utilities",
              "description": "Border width is 'border-4' and left padding is 'ps-4' (padding-start).",
              "hint": "Use 'border-4 ps-4'.",
              "type": "syntax"
            },
            {
              "id": "t34_h3",
              "line": 5,
              "faultyPattern": "font-weight-bolder",
              "fixedReplacement": "fw-bolder",
              "title": "Bootstrap 5 Font Weight Bolder",
              "description": "In Bootstrap 5, font weight is 'fw-bolder', not 'font-weight-bolder'.",
              "hint": "Change 'font-weight-bolder' to 'fw-bolder'.",
              "type": "syntax"
            },
            {
              "id": "t34_h4",
              "line": 7,
              "faultyPattern": "font-italic",
              "fixedReplacement": "fst-italic",
              "title": "Bootstrap 5 Font Style Utility",
              "description": "Bootstrap 5 font style italic is 'fst-italic', not 'font-italic'.",
              "hint": "Change 'font-italic' to 'fst-italic'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0d6efd; text-transform: uppercase; letter-spacing: 0.05em; background: #0d6efd15; padding: 3px 9px; border-radius: 20px; border: 1px solid #0d6efd30;\">Bootstrap 5 Hero Portal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Setup, Containers & Typography</span>\n  </div>\n  <div style=\"max-width: 1320px; margin: 0 auto; padding: 48px 16px; font-family: sans-serif;\">\n  <div style=\"border-left: 4px solid #0d6efd; padding-left: 24px;\">\n    <h1 style=\"font-size: 3.5rem; font-weight: 800; color: #212529; margin: 0 0 12px 0;\">High-Availability Architecture</h1>\n    <p style=\"font-size: 1.25rem; color: #6c757d; margin: 0 0 20px 0;\">Precision container constraints engineered for ultra-wide viewports.</p>\n    <blockquote style=\"font-size: 1rem; color: #6c757d; font-style: italic; margin: 0;\">\"Standardization guarantees predictable rendering.\"</blockquote>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0d6efd; text-transform: uppercase; letter-spacing: 0.05em; background: #0d6efd15; padding: 3px 9px; border-radius: 20px; border: 1px solid #0d6efd30;\">Bootstrap 5 Hero Portal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Setup, Containers & Typography</span>\n  </div>\n  <div style=\"max-width: 1320; margin: 0 auto; padding: 48 16; font-family: sans-serif;\">\n  <div style=\"border-left: 4 solid #0d6efd; padding-left: 24;\">\n    <h1 style=\"font-size: 3.5rem; font-weight: 800; color: #212529; margin: 0 0 12px 0;\">High-Availability Architecture</h1>\n    <p style=\"font-size: 1.25rem; color: #6c757d; margin: 0 0 20px 0;\">Precision container constraints engineered for ultra-wide viewports.</p>\n    <blockquote style=\"font-size: 1rem; color: #6c757d; font-style: italic; margin: 0;\">\"Standardization guarantees predictable rendering.\"</blockquote>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t34_in_h1",
              "line": 1,
              "faultyPattern": "max-width: 1320;",
              "fixedReplacement": "max-width: 1320px;",
              "title": "Missing Unit on Max-Width",
              "description": "Add 'px' to max-width.",
              "hint": "Use '1320px'.",
              "type": "syntax"
            },
            {
              "id": "t34_in_h2",
              "line": 1,
              "faultyPattern": "padding: 48 16;",
              "fixedReplacement": "padding: 48px 16px;",
              "title": "Missing Units on Padding",
              "description": "Add 'px' to padding values.",
              "hint": "Use '48px 16px'.",
              "type": "syntax"
            },
            {
              "id": "t34_in_h3",
              "line": 2,
              "faultyPattern": "border-left: 4 solid",
              "fixedReplacement": "border-left: 4px solid",
              "title": "Border Width Unit",
              "description": "Add 'px' to border width.",
              "hint": "Use '4px solid'.",
              "type": "syntax"
            },
            {
              "id": "t34_in_h4",
              "line": 2,
              "faultyPattern": "padding-left: 24;",
              "fixedReplacement": "padding-left: 24px;",
              "title": "Padding Left Unit",
              "description": "Add 'px' to padding-left.",
              "hint": "Use '24px'.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 35,
    "title": "35. Bootstrap 5 Buttons & Badges",
    "category": "Bootstrap",
    "description": "Button variants (.btn, .btn-primary, .btn-outline-*), sizes (.btn-lg, .btn-sm), button groups, and badges (.badge, .rounded-pill).",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 text-uppercase fw-bold\" style=\"font-size: 11px;\">DevOps Action Bar</span>\n    <small class=\"text-body-secondary fw-medium\">Bootstrap 5 Buttons & Badges</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4 bg-light rounded-3 border\">\n      <div class=\"d-flex align-items-center justify-content-between mb-3\">\n        <h6 class=\"mb-0 fw-bold text-dark\">Deployment Pipeline</h6>\n        <span class=\"badge bg-success ms-2\">Active</span>\n      </div>\n      <p class=\"text-muted small mb-3\">Cluster v4.2 staging environment is ready for promotion.</p>\n      <div class=\"d-flex gap-2\">\n        <button type=\"button\" class=\"btn btn-primary\">Primary Action</button>\n        <button type=\"button\" class=\"btn btn-outline-secondary btn-sm\">Inspect Logs</button>\n      </div>\n    </div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 text-uppercase fw-bold\" style=\"font-size: 11px;\">DevOps Action Bar</span>\n    <small class=\"text-body-secondary fw-medium\">Bootstrap 5 Buttons & Badges</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4 bg-light rounded-3 border\">\n      <div class=\"d-flex align-items-center justify-content-between mb-3\">\n        <h6 class=\"mb-0 fw-bold text-dark\">Deployment Pipeline</h6>\n        <span class=\"badge-success ms-2\">Active</span>\n      </div>\n      <p class=\"text-muted small mb-3\">Cluster v4.2 staging environment is ready for promotion.</p>\n      <div class=\"d-flex gap-2\">\n        <button type=\"button\" class=\"btn-primary\">Primary Action</button>\n        <button type=\"button\" class=\"btn btn-outline-secondary btn-sm\">Inspect Logs</button>\n      </div>\n    </div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t35_s1",
              "line": 2,
              "faultyPattern": "class=\"btn-primary\"",
              "fixedReplacement": "class=\"btn btn-primary\"",
              "title": "Missing Base .btn Class",
              "description": "Bootstrap button modifier classes (.btn-primary) require the foundational base class '.btn' for basic padding and border rendering.",
              "hint": "Add 'btn' before 'btn-primary'.",
              "type": "syntax"
            },
            {
              "id": "t35_s2",
              "line": 3,
              "faultyPattern": "badge-success",
              "fixedReplacement": "bg-success",
              "title": "Bootstrap 5 Badge Background Utility",
              "description": "In Bootstrap 5, contextual badge colors use background utilities like 'bg-success', not the deprecated BS4 'badge-success'.",
              "hint": "Change 'badge-success' to 'bg-success'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6610f2; text-transform: uppercase; letter-spacing: 0.05em; background: #6610f215; padding: 3px 9px; border-radius: 20px; border: 1px solid #6610f230;\">Bootstrap 5 Buttons</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Buttons & Badges</span>\n  </div>\n  <div style=\"padding: 16px; font-family: sans-serif;\">\n  <button style=\"display: inline-block; padding: 6px 12px; background: #0d6efd; color: #fff; border: 1px solid #0d6efd; border-radius: 4px; font-size: 16px; cursor: pointer;\">Primary Action</button>\n  <span style=\"display: inline-block; padding: 4px 8px; font-size: 12px; font-weight: 700; color: #fff; background: #198754; border-radius: 4px; margin-left: 8px;\">Active</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6610f2; text-transform: uppercase; letter-spacing: 0.05em; background: #6610f215; padding: 3px 9px; border-radius: 20px; border: 1px solid #6610f230;\">Bootstrap 5 Buttons</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Buttons & Badges</span>\n  </div>\n  <div style=\"padding: 16px; font-family: sans-serif;\">\n  <button style=\"display: inline; padding: 6px 12px; background: #0d6efd; color: #fff; border: 1 solid #0d6efd; border-radius: 4px; font-size: 16px; cursor: pointer;\">Primary Action</button>\n  <span style=\"display: inline-block; padding: 4px 8px; font-size: 12px; font-weight: 700; color: #fff; background: #198754; border-radius: 4px; margin-left: 8px;\">Active</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t35_in_s1",
              "line": 2,
              "faultyPattern": "display: inline;",
              "fixedReplacement": "display: inline-block;",
              "title": "Button Inline-Block Display",
              "description": "Button dimensions require 'inline-block'.",
              "hint": "Change 'inline' to 'inline-block'.",
              "type": "layout"
            },
            {
              "id": "t35_in_s2",
              "line": 2,
              "faultyPattern": "border: 1 solid",
              "fixedReplacement": "border: 1px solid",
              "title": "Border Unit Missing",
              "description": "Border width requires 'px'.",
              "hint": "Use '1px solid'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Buttons</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Buttons & Badges</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <div class=\"btn-group\" role=\"group\">\n    <button type=\"button\" class=\"btn btn-outline-primary btn-lg\">Day</button>\n    <button type=\"button\" class=\"btn btn-outline-primary btn-lg active\">Week</button>\n  </div>\n  <span class=\"badge rounded-pill bg-danger ms-3\">99+</span>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Buttons</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Buttons & Badges</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <div class=\"button-group\" role=\"group\">\n    <button type=\"button\" class=\"btn btn-outline btn-lg\">Day</button>\n    <button type=\"button\" class=\"btn btn-outline-primary btn-large active\">Week</button>\n  </div>\n  <span class=\"badge badge-pill bg-danger ms-3\">99+</span>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t35_m1",
              "line": 2,
              "faultyPattern": "button-group",
              "fixedReplacement": "btn-group",
              "title": "Button Group Class is .btn-group",
              "description": "Bootstrap button group wrapper class is 'btn-group', not 'button-group'.",
              "hint": "Change 'button-group' to 'btn-group'.",
              "type": "syntax"
            },
            {
              "id": "t35_m2",
              "line": 3,
              "faultyPattern": "btn-outline",
              "fixedReplacement": "btn-outline-primary",
              "title": "Contextual Outline Button Class",
              "description": "Outline buttons require a contextual color suffix, e.g. 'btn-outline-primary'.",
              "hint": "Change 'btn-outline' to 'btn-outline-primary'.",
              "type": "syntax"
            },
            {
              "id": "t35_m3",
              "line": 6,
              "faultyPattern": "badge-pill",
              "fixedReplacement": "rounded-pill",
              "title": "Bootstrap 5 Pill Badge Utility",
              "description": "In Bootstrap 5, pill badges use the border radius utility 'rounded-pill', not 'badge-pill'.",
              "hint": "Change 'badge-pill' to 'rounded-pill'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6610f2; text-transform: uppercase; letter-spacing: 0.05em; background: #6610f215; padding: 3px 9px; border-radius: 20px; border: 1px solid #6610f230;\">Bootstrap 5 Buttons</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Buttons & Badges</span>\n  </div>\n  <div style=\"padding: 20px; font-family: sans-serif;\">\n  <div style=\"display: inline-flex; border-radius: 6px; overflow: hidden;\">\n    <button style=\"padding: 10px 20px; background: transparent; color: #0d6efd; border: 1px solid #0d6efd; font-size: 18px; cursor: pointer;\">Day</button>\n    <button style=\"padding: 10px 20px; background: #0d6efd; color: #fff; border: 1px solid #0d6efd; font-size: 18px; cursor: pointer;\">Week</button>\n  </div>\n  <span style=\"display: inline-block; padding: 4px 10px; border-radius: 50px; background: #dc3545; color: #fff; font-size: 12px; margin-left: 12px;\">99+</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6610f2; text-transform: uppercase; letter-spacing: 0.05em; background: #6610f215; padding: 3px 9px; border-radius: 20px; border: 1px solid #6610f230;\">Bootstrap 5 Buttons</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Buttons & Badges</span>\n  </div>\n  <div style=\"padding: 20px; font-family: sans-serif;\">\n  <div style=\"display: flex-inline; border-radius: 6; overflow: hidden;\">\n    <button style=\"padding: 10 20; background: transparent; color: #0d6efd; border: 1px solid #0d6efd; font-size: 18px; cursor: pointer;\">Day</button>\n    <button style=\"padding: 10px 20px; background: #0d6efd; color: #fff; border: 1px solid #0d6efd; font-size: 18px; cursor: pointer;\">Week</button>\n  </div>\n  <span style=\"display: inline-block; padding: 4px 10px; border-radius: 50px; background: #dc3545; color: #fff; font-size: 12px; margin-left: 12px;\">99+</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t35_in_m1",
              "line": 2,
              "faultyPattern": "display: flex-inline;",
              "fixedReplacement": "display: inline-flex;",
              "title": "Inline Flex Display Keyword",
              "description": "CSS keyword is 'inline-flex', not 'flex-inline'.",
              "hint": "Change 'flex-inline' to 'inline-flex'.",
              "type": "syntax"
            },
            {
              "id": "t35_in_m2",
              "line": 2,
              "faultyPattern": "border-radius: 6;",
              "fixedReplacement": "border-radius: 6px;",
              "title": "Border Radius Unit",
              "description": "Border radius requires 'px'.",
              "hint": "Add 'px' to 6.",
              "type": "syntax"
            },
            {
              "id": "t35_in_m3",
              "line": 3,
              "faultyPattern": "padding: 10 20;",
              "fixedReplacement": "padding: 10px 20px;",
              "title": "Button Padding Units",
              "description": "Padding requires 'px'.",
              "hint": "Use '10px 20px'.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Buttons</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Buttons & Badges</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-5 max-w-lg\">\n  <button type=\"button\" class=\"btn btn-primary position-relative\">\n    Inbox Notifications\n    <span class=\"position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger\">\n      12+\n      <span class=\"visually-hidden\">unread messages</span>\n    </span>\n  </button>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Buttons</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Buttons & Badges</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-5 max-w-lg\">\n  <button type=\"button\" class=\"btn btn-primary position-static\">\n    Inbox Notifications\n    <span class=\"position-absolute top-zero start-right translate-middle badge badge-pill bg-danger\">\n      12+\n      <span class=\"sr-only\">unread messages</span>\n    </span>\n  </button>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t35_h1",
              "line": 2,
              "faultyPattern": "position-static",
              "fixedReplacement": "position-relative",
              "title": "Positioned Context for Badge",
              "description": "The button requires 'position-relative' to anchor the absolute position badge.",
              "hint": "Change 'position-static' to 'position-relative'.",
              "type": "layout"
            },
            {
              "id": "t35_h2",
              "line": 4,
              "faultyPattern": "top-zero start-right",
              "fixedReplacement": "top-0 start-100",
              "title": "Bootstrap Coordinate Position Utilities",
              "description": "Bootstrap coordinate utilities are 'top-0 start-100', not 'top-zero start-right'.",
              "hint": "Change to 'top-0 start-100'.",
              "type": "syntax"
            },
            {
              "id": "t35_h3",
              "line": 4,
              "faultyPattern": "badge-pill",
              "fixedReplacement": "rounded-pill",
              "title": "Bootstrap 5 Pill Utility",
              "description": "Use 'rounded-pill' in Bootstrap 5.",
              "hint": "Change 'badge-pill' to 'rounded-pill'.",
              "type": "syntax"
            },
            {
              "id": "t35_h4",
              "line": 6,
              "faultyPattern": "sr-only",
              "fixedReplacement": "visually-hidden",
              "title": "Bootstrap 5 Screen Reader Class",
              "description": "Bootstrap 5 replaced 'sr-only' with 'visually-hidden'.",
              "hint": "Change 'sr-only' to 'visually-hidden'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6610f2; text-transform: uppercase; letter-spacing: 0.05em; background: #6610f215; padding: 3px 9px; border-radius: 20px; border: 1px solid #6610f230;\">Bootstrap 5 Buttons</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Buttons & Badges</span>\n  </div>\n  <div style=\"padding: 32px; font-family: sans-serif;\">\n  <button style=\"position: relative; display: inline-block; padding: 10px 24px; background: #0d6efd; color: #fff; border: none; border-radius: 6px; font-size: 16px; cursor: pointer;\">\n    Inbox Notifications\n    <span style=\"position: absolute; top: 0; right: 0; transform: translate(50%, -50%); background: #dc3545; color: #fff; padding: 4px 8px; border-radius: 50px; font-size: 11px; font-weight: 700;\">12+</span>\n  </button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6610f2; text-transform: uppercase; letter-spacing: 0.05em; background: #6610f215; padding: 3px 9px; border-radius: 20px; border: 1px solid #6610f230;\">Bootstrap 5 Buttons</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Buttons & Badges</span>\n  </div>\n  <div style=\"padding: 32px; font-family: sans-serif;\">\n  <button style=\"position: static; display: inline-block; padding: 10px 24px; background: #0d6efd; color: #fff; border: none; border-radius: 6px; font-size: 16px; cursor: pointer;\">\n    Inbox Notifications\n    <span style=\"position: absolute; top: 0; right: 0; transform: translate(50, -50); background: #dc3545; color: #fff; padding: 4 8; border-radius: 50px; font-size: 11px; font-weight: 700;\">12+</span>\n  </button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t35_in_h1",
              "line": 2,
              "faultyPattern": "position: static;",
              "fixedReplacement": "position: relative;",
              "title": "Button Relative Positioning Context",
              "description": "Button must be relative to anchor absolute badge.",
              "hint": "Change 'position: static;' to 'position: relative;'.",
              "type": "layout"
            },
            {
              "id": "t35_in_h2",
              "line": 4,
              "faultyPattern": "translate(50, -50)",
              "fixedReplacement": "translate(50%, -50%)",
              "title": "Translate Percentage Units",
              "description": "Translate offsets require units '%'.",
              "hint": "Use 'translate(50%, -50%)'.",
              "type": "syntax"
            },
            {
              "id": "t35_in_h3",
              "line": 4,
              "faultyPattern": "padding: 4 8;",
              "fixedReplacement": "padding: 4px 8px;",
              "title": "Badge Padding Units",
              "description": "Add 'px' to padding values.",
              "hint": "Use '4px 8px'.",
              "type": "syntax"
            },
            {
              "id": "t35_in_h4",
              "line": 4,
              "faultyPattern": "font-weight: 700;",
              "fixedReplacement": "font-weight: 700;",
              "title": "Badge Typography Weight",
              "description": "Verify font weight syntax.",
              "hint": "Ensure 'font-weight: 700;'.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 36,
    "title": "36. Bootstrap 5 Cards & Lists",
    "category": "Bootstrap",
    "description": "Card components (.card, .card-header, .card-body, .card-title, .card-text) and list groups (.list-group, .list-group-item, .list-group-flush).",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center\">\n    <span class=\"badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 text-uppercase fw-bold\" style=\"font-size: 11px;\">Hardware Catalog</span>\n    <small class=\"text-body-secondary fw-medium\">Bootstrap 5 Cards & Lists</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"card shadow-sm mx-auto\" style=\"width: 18rem;\">\n      <div class=\"card-body\">\n        <h5 class=\"card-title fw-bold\">Neural Engine Pro</h5>\n        <h6 class=\"card-subtitle mb-2 text-muted\">Dedicated Tensor Cores</h6>\n        <p class=\"card-text text-secondary small\">Real-time inference acceleration module with ultra-low latency memory bus.</p>\n        <a href=\"#\" class=\"card-link text-decoration-none fw-semibold\">Datasheet</a>\n        <a href=\"#\" class=\"card-link text-decoration-none fw-semibold text-success\">Configure ↗</a>\n      </div>\n    </div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center\">\n    <span class=\"badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 text-uppercase fw-bold\" style=\"font-size: 11px;\">Hardware Catalog</span>\n    <small class=\"text-body-secondary fw-medium\">Bootstrap 5 Cards & Lists</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"card-container shadow-sm mx-auto\" style=\"width: 18rem;\">\n      <div class=\"card-content\">\n        <h5 class=\"card-title fw-bold\">Neural Engine Pro</h5>\n        <h6 class=\"card-subtitle mb-2 text-muted\">Dedicated Tensor Cores</h6>\n        <p class=\"card-text text-secondary small\">Real-time inference acceleration module with ultra-low latency memory bus.</p>\n        <a href=\"#\" class=\"card-link text-decoration-none fw-semibold\">Datasheet</a>\n        <a href=\"#\" class=\"card-link text-decoration-none fw-semibold text-success\">Configure ↗</a>\n      </div>\n    </div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t36_s1",
              "line": 1,
              "faultyPattern": "card-container",
              "fixedReplacement": "card",
              "title": "Bootstrap Card Base Class",
              "description": "The core Bootstrap card class is 'card', not 'card-container'.",
              "hint": "Change 'card-container' to 'card'.",
              "type": "syntax"
            },
            {
              "id": "t36_s2",
              "line": 2,
              "faultyPattern": "card-content",
              "fixedReplacement": "card-body",
              "title": "Card Body Container Class",
              "description": "The inner content wrapper in a card is 'card-body', not 'card-content'.",
              "hint": "Change 'card-content' to 'card-body'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #198754; text-transform: uppercase; letter-spacing: 0.05em; background: #19875415; padding: 3px 9px; border-radius: 20px; border: 1px solid #19875430;\">Bootstrap 5 Cards</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Cards & Lists</span>\n  </div>\n  <div style=\"width: 288px; border: 1px solid #dee2e6; border-radius: 6px; background: #fff; font-family: sans-serif;\">\n  <div style=\"padding: 16px;\">\n    <h5 style=\"margin: 0 0 8px 0; font-size: 20px;\">Server Metrics</h5>\n    <p style=\"margin: 0; color: #6c757d; font-size: 14px;\">Current cluster utilization within threshold bounds.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #198754; text-transform: uppercase; letter-spacing: 0.05em; background: #19875415; padding: 3px 9px; border-radius: 20px; border: 1px solid #19875430;\">Bootstrap 5 Cards</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Cards & Lists</span>\n  </div>\n  <div style=\"width: 288; border: 1 solid #dee2e6; border-radius: 6px; background: #fff; font-family: sans-serif;\">\n  <div style=\"padding: 16px;\">\n    <h5 style=\"margin: 0 0 8px 0; font-size: 20px;\">Server Metrics</h5>\n    <p style=\"margin: 0; color: #6c757d; font-size: 14px;\">Current cluster utilization within threshold bounds.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t36_in_s1",
              "line": 1,
              "faultyPattern": "width: 288;",
              "fixedReplacement": "width: 288px;",
              "title": "Missing Unit on Width",
              "description": "Add 'px' to 288.",
              "hint": "Use '288px'.",
              "type": "syntax"
            },
            {
              "id": "t36_in_s2",
              "line": 1,
              "faultyPattern": "border: 1 solid",
              "fixedReplacement": "border: 1px solid",
              "title": "Missing Unit on Border Width",
              "description": "Add 'px' to border width.",
              "hint": "Use '1px solid'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Cards</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Cards & Lists</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"card shadow-sm\" style=\"max-width: 24rem;\">\n  <div class=\"card-header bg-transparent fw-bold\">Cluster Health</div>\n  <ul class=\"list-group list-group-flush\">\n    <li class=\"list-group-item d-flex justify-content-between align-items-center\">\n      Primary Node\n      <span class=\"badge bg-primary rounded-pill\">100%</span>\n    </li>\n  </ul>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Cards</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Cards & Lists</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"card shadow-sm\" style=\"max-width: 24rem;\">\n  <div class=\"card-head bg-transparent fw-bold\">Cluster Health</div>\n  <ul class=\"list-group list-flush\">\n    <li class=\"list-item d-flex justify-content-between align-items-center\">\n      Primary Node\n      <span class=\"badge bg-primary rounded-pill\">100%</span>\n    </li>\n  </ul>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t36_m1",
              "line": 2,
              "faultyPattern": "card-head",
              "fixedReplacement": "card-header",
              "title": "Card Header Class Name",
              "description": "The header container of a card is 'card-header', not 'card-head'.",
              "hint": "Change 'card-head' to 'card-header'.",
              "type": "syntax"
            },
            {
              "id": "t36_m2",
              "line": 3,
              "faultyPattern": "list-flush",
              "fixedReplacement": "list-group-flush",
              "title": "List Group Flush Utility",
              "description": "To remove outer borders on a list group inside a card, use 'list-group-flush'.",
              "hint": "Change 'list-flush' to 'list-group-flush'.",
              "type": "syntax"
            },
            {
              "id": "t36_m3",
              "line": 4,
              "faultyPattern": "list-item",
              "fixedReplacement": "list-group-item",
              "title": "List Group Item Class Name",
              "description": "Individual list group rows require 'list-group-item', not 'list-item'.",
              "hint": "Change 'list-item' to 'list-group-item'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #198754; text-transform: uppercase; letter-spacing: 0.05em; background: #19875415; padding: 3px 9px; border-radius: 20px; border: 1px solid #19875430;\">Bootstrap 5 Cards</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Cards & Lists</span>\n  </div>\n  <div style=\"max-width: 384px; border: 1px solid #dee2e6; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); font-family: sans-serif;\">\n  <div style=\"padding: 12px 16px; border-bottom: 1px solid #dee2e6; font-weight: 700;\">Cluster Health</div>\n  <div style=\"padding: 12px 16px; display: flex; justify-content: space-between; align-items: center;\">\n    <span>Primary Node</span>\n    <span style=\"background: #0d6efd; color: #fff; padding: 2px 8px; border-radius: 50px; font-size: 12px;\">100%</span>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #198754; text-transform: uppercase; letter-spacing: 0.05em; background: #19875415; padding: 3px 9px; border-radius: 20px; border: 1px solid #19875430;\">Bootstrap 5 Cards</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Cards & Lists</span>\n  </div>\n  <div style=\"max-width: 384; border: 1 solid #dee2e6; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); font-family: sans-serif;\">\n  <div style=\"padding: 12px 16px; border-bottom: 1px solid #dee2e6; font-weight: bold-700;\">Cluster Health</div>\n  <div style=\"padding: 12px 16px; display: flex; justify-content: space-between; align-items: center;\">\n    <span>Primary Node</span>\n    <span style=\"background: #0d6efd; color: #fff; padding: 2px 8px; border-radius: 50px; font-size: 12px;\">100%</span>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t36_in_m1",
              "line": 1,
              "faultyPattern": "max-width: 384;",
              "fixedReplacement": "max-width: 384px;",
              "title": "Max-Width Unit",
              "description": "Add 'px' to max-width.",
              "hint": "Use '384px'.",
              "type": "syntax"
            },
            {
              "id": "t36_in_m2",
              "line": 1,
              "faultyPattern": "border: 1 solid",
              "fixedReplacement": "border: 1px solid",
              "title": "Border Width Unit",
              "description": "Add 'px' to border width.",
              "hint": "Use '1px solid'.",
              "type": "syntax"
            },
            {
              "id": "t36_in_m3",
              "line": 2,
              "faultyPattern": "font-weight: bold-700;",
              "fixedReplacement": "font-weight: 700;",
              "title": "Font Weight Numeric",
              "description": "Use numeric '700'.",
              "hint": "Change 'bold-700' to '700'.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Cards</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Cards & Lists</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"card text-center border-0 shadow\">\n  <div class=\"card-header bg-primary text-white py-3\">Featured Deployment</div>\n  <div class=\"card-body py-4\">\n    <h5 class=\"card-title fw-bold\">Microservice Tier</h5>\n    <p class=\"card-text text-muted\">Kubernetes control plane synced with etcd replicas.</p>\n    <a href=\"#\" class=\"btn btn-outline-primary\">Manage Cluster</a>\n  </div>\n  <div class=\"card-footer text-muted py-2\">Updated 2 mins ago</div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Cards</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Cards & Lists</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"card text-center border-none shadow-box\">\n  <div class=\"card-header bg-primary text-white py-3\">Featured Deployment</div>\n  <div class=\"card-body py-4\">\n    <h5 class=\"card-title font-bold\">Microservice Tier</h5>\n    <p class=\"card-text text-muted\">Kubernetes control plane synced with etcd replicas.</p>\n    <a href=\"#\" class=\"btn-outline-primary\">Manage Cluster</a>\n  </div>\n  <div class=\"card-footer text-muted py-2\">Updated 2 mins ago</div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t36_h1",
              "line": 1,
              "faultyPattern": "border-none",
              "fixedReplacement": "border-0",
              "title": "Bootstrap Border Removal Utility",
              "description": "Bootstrap removes borders with 'border-0', not 'border-none'.",
              "hint": "Change 'border-none' to 'border-0'.",
              "type": "syntax"
            },
            {
              "id": "t36_h2",
              "line": 1,
              "faultyPattern": "shadow-box",
              "fixedReplacement": "shadow",
              "title": "Bootstrap Box Shadow Utility",
              "description": "Bootstrap shadow utilities are 'shadow-sm', 'shadow', or 'shadow-lg', not 'shadow-box'.",
              "hint": "Change 'shadow-box' to 'shadow'.",
              "type": "syntax"
            },
            {
              "id": "t36_h3",
              "line": 4,
              "faultyPattern": "font-bold",
              "fixedReplacement": "fw-bold",
              "title": "Bootstrap 5 Font Weight",
              "description": "Bootstrap 5 font weight is 'fw-bold'.",
              "hint": "Change 'font-bold' to 'fw-bold'.",
              "type": "syntax"
            },
            {
              "id": "t36_h4",
              "line": 6,
              "faultyPattern": "class=\"btn-outline-primary\"",
              "fixedReplacement": "class=\"btn btn-outline-primary\"",
              "title": "Missing Base Button Class",
              "description": "Add '.btn' base class.",
              "hint": "Include 'btn' with 'btn-outline-primary'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #198754; text-transform: uppercase; letter-spacing: 0.05em; background: #19875415; padding: 3px 9px; border-radius: 20px; border: 1px solid #19875430;\">Bootstrap 5 Cards</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Cards & Lists</span>\n  </div>\n  <div style=\"text-align: center; border: none; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: sans-serif;\">\n  <div style=\"background: #0d6efd; color: #fff; padding: 12px;\">Featured Deployment</div>\n  <div style=\"padding: 24px;\">\n    <h5 style=\"margin: 0 0 8px 0; font-weight: 700;\">Microservice Tier</h5>\n    <p style=\"color: #6c757d; margin: 0 0 16px 0;\">Kubernetes control plane synced with etcd replicas.</p>\n    <a href=\"#\" style=\"display: inline-block; padding: 8px 16px; border: 1px solid #0d6efd; color: #0d6efd; text-decoration: none; border-radius: 4px;\">Manage Cluster</a>\n  </div>\n  <div style=\"color: #6c757d; padding: 8px; font-size: 13px; background: #f8f9fa;\">Updated 2 mins ago</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #198754; text-transform: uppercase; letter-spacing: 0.05em; background: #19875415; padding: 3px 9px; border-radius: 20px; border: 1px solid #19875430;\">Bootstrap 5 Cards</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Cards & Lists</span>\n  </div>\n  <div style=\"align: center; border: none; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border-radius: 8; overflow: hidden; font-family: sans-serif;\">\n  <div style=\"background: #0d6efd; color: #fff; padding: 12;\">Featured Deployment</div>\n  <div style=\"padding: 24px;\">\n    <h5 style=\"margin: 0 0 8px 0; font-weight: 700;\">Microservice Tier</h5>\n    <p style=\"color: #6c757d; margin: 0 0 16px 0;\">Kubernetes control plane synced with etcd replicas.</p>\n    <a href=\"#\" style=\"display: inline; padding: 8px 16px; border: 1px solid #0d6efd; color: #0d6efd; text-decoration: none; border-radius: 4px;\">Manage Cluster</a>\n  </div>\n  <div style=\"color: #6c757d; padding: 8px; font-size: 13px; background: #f8f9fa;\">Updated 2 mins ago</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t36_in_h1",
              "line": 1,
              "faultyPattern": "align: center;",
              "fixedReplacement": "text-align: center;",
              "title": "Text Alignment Property",
              "description": "Use 'text-align: center;'.",
              "hint": "Change 'align:' to 'text-align:'.",
              "type": "syntax"
            },
            {
              "id": "t36_in_h2",
              "line": 1,
              "faultyPattern": "border-radius: 8;",
              "fixedReplacement": "border-radius: 8px;",
              "title": "Border Radius Unit",
              "description": "Add 'px' to border-radius.",
              "hint": "Use '8px'.",
              "type": "syntax"
            },
            {
              "id": "t36_in_h3",
              "line": 2,
              "faultyPattern": "padding: 12;",
              "fixedReplacement": "padding: 12px;",
              "title": "Header Padding Unit",
              "description": "Add 'px' to padding.",
              "hint": "Use '12px'.",
              "type": "syntax"
            },
            {
              "id": "t36_in_h4",
              "line": 6,
              "faultyPattern": "display: inline;",
              "fixedReplacement": "display: inline-block;",
              "title": "Anchor Button Display",
              "description": "Change 'display: inline;' to 'display: inline-block;' so vertical padding renders properly.",
              "hint": "Use 'inline-block'.",
              "type": "layout"
            }
          ]
        }
      }
    }
  },
  {
    "id": 37,
    "title": "37. Bootstrap 5 Navbar & Navigation",
    "category": "Bootstrap",
    "description": "Responsive navigation bar (.navbar, .navbar-expand-lg, .navbar-brand, .navbar-nav, .nav-link) and responsive toggler collapse.",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Navbar</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Navbar & Navigation</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <nav class=\"navbar navbar-expand-lg navbar-light bg-light\">\n  <div class=\"container-fluid\">\n    <a class=\"navbar-brand fw-bold\" href=\"#\">FAHH</a>\n    <div class=\"navbar-nav\">\n      <a class=\"nav-link active\" href=\"#\">Home</a>\n      <a class=\"nav-link\" href=\"#\">Specs</a>\n    </div>\n  </div>\n</nav>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Navbar</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Navbar & Navigation</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <nav class=\"navbar navbar-expand-lg navbar-light bg-light\">\n  <div class=\"container-fluid\">\n    <a class=\"nav-brand fw-bold\" href=\"#\">FAHH</a>\n    <div class=\"nav-links\">\n      <a class=\"nav-link active\" href=\"#\">Home</a>\n      <a class=\"nav-link\" href=\"#\">Specs</a>\n    </div>\n  </div>\n</nav>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t37_s1",
              "line": 3,
              "faultyPattern": "nav-brand",
              "fixedReplacement": "navbar-brand",
              "title": "Navbar Brand Class Name",
              "description": "The brand logo class in Bootstrap is 'navbar-brand', not 'nav-brand'.",
              "hint": "Change 'nav-brand' to 'navbar-brand'.",
              "type": "syntax"
            },
            {
              "id": "t37_s2",
              "line": 4,
              "faultyPattern": "nav-links",
              "fixedReplacement": "navbar-nav",
              "title": "Navbar Nav List Class",
              "description": "The navigation link wrapper class is 'navbar-nav', not 'nav-links'.",
              "hint": "Change 'nav-links' to 'navbar-nav'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0dcaf0; text-transform: uppercase; letter-spacing: 0.05em; background: #0dcaf015; padding: 3px 9px; border-radius: 20px; border: 1px solid #0dcaf030;\">Bootstrap 5 Navbar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Navbar & Navigation</span>\n  </div>\n  <nav style=\"background: #f8f9fa; padding: 8px 16px; display: flex; align-items: center; justify-content: space-between; font-family: sans-serif;\">\n  <a href=\"#\" style=\"font-size: 20px; font-weight: 700; color: #000; text-decoration: none;\">FAHH</a>\n  <div style=\"display: flex; gap: 16px;\">\n    <a href=\"#\" style=\"color: #0d6efd; text-decoration: none; font-weight: 600;\">Home</a>\n    <a href=\"#\" style=\"color: #6c757d; text-decoration: none;\">Specs</a>\n  </div>\n</nav>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0dcaf0; text-transform: uppercase; letter-spacing: 0.05em; background: #0dcaf015; padding: 3px 9px; border-radius: 20px; border: 1px solid #0dcaf030;\">Bootstrap 5 Navbar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Navbar & Navigation</span>\n  </div>\n  <nav style=\"background: #f8f9fa; padding: 8 16; display: flex; align-items: middle; justify-content: space-between; font-family: sans-serif;\">\n  <a href=\"#\" style=\"font-size: 20px; font-weight: 700; color: #000; text-decoration: none;\">FAHH</a>\n  <div style=\"display: flex; gap: 16px;\">\n    <a href=\"#\" style=\"color: #0d6efd; text-decoration: none; font-weight: 600;\">Home</a>\n    <a href=\"#\" style=\"color: #6c757d; text-decoration: none;\">Specs</a>\n  </div>\n</nav>\n</div>",
          "errors": [
            {
              "id": "t37_in_s1",
              "line": 1,
              "faultyPattern": "padding: 8 16;",
              "fixedReplacement": "padding: 8px 16px;",
              "title": "Nav Padding Units",
              "description": "Add 'px' to padding values.",
              "hint": "Use '8px 16px'.",
              "type": "syntax"
            },
            {
              "id": "t37_in_s2",
              "line": 1,
              "faultyPattern": "align-items: middle;",
              "fixedReplacement": "align-items: center;",
              "title": "Flex Alignment Center",
              "description": "Flex cross axis centering is 'align-items: center'.",
              "hint": "Change 'middle' to 'center'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Navbar</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Navbar & Navigation</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <nav class=\"navbar navbar-expand-md navbar-dark bg-dark\">\n  <div class=\"container\">\n    <a class=\"navbar-brand\" href=\"#\">System Cloud</a>\n    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navContent\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n  </div>\n</nav>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Navbar</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Navbar & Navigation</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <nav class=\"navbar navbar-expand-md navbar-dark bg-dark\">\n  <div class=\"container\">\n    <a class=\"navbar-brand\" href=\"#\">System Cloud</a>\n    <button class=\"navbar-toggler\" type=\"button\" data-toggle=\"collapse\" data-target=\"#navContent\">\n      <span class=\"toggler-icon\"></span>\n    </button>\n  </div>\n</nav>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t37_m1",
              "line": 4,
              "faultyPattern": "data-toggle=\"collapse\"",
              "fixedReplacement": "data-bs-toggle=\"collapse\"",
              "title": "Bootstrap 5 Data Attribute Prefix",
              "description": "Bootstrap 5 namespaces all JavaScript data attributes with 'data-bs-*' (e.g. data-bs-toggle).",
              "hint": "Change 'data-toggle' to 'data-bs-toggle'.",
              "type": "syntax"
            },
            {
              "id": "t37_m2",
              "line": 4,
              "faultyPattern": "data-target=\"#navContent\"",
              "fixedReplacement": "data-bs-target=\"#navContent\"",
              "title": "Bootstrap 5 Target Attribute",
              "description": "Bootstrap 5 uses 'data-bs-target' instead of 'data-target'.",
              "hint": "Change 'data-target' to 'data-bs-target'.",
              "type": "syntax"
            },
            {
              "id": "t37_m3",
              "line": 5,
              "faultyPattern": "toggler-icon",
              "fixedReplacement": "navbar-toggler-icon",
              "title": "Navbar Toggler Icon Class",
              "description": "The hamburger icon class is 'navbar-toggler-icon', not 'toggler-icon'.",
              "hint": "Change 'toggler-icon' to 'navbar-toggler-icon'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0dcaf0; text-transform: uppercase; letter-spacing: 0.05em; background: #0dcaf015; padding: 3px 9px; border-radius: 20px; border: 1px solid #0dcaf030;\">Bootstrap 5 Navbar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Navbar & Navigation</span>\n  </div>\n  <nav style=\"background: #212529; color: #fff; padding: 12px 24px; display: flex; justify-content: space-between; align-items: center; font-family: sans-serif;\">\n  <a href=\"#\" style=\"color: #fff; text-decoration: none; font-size: 18px; font-weight: bold;\">System Cloud</a>\n  <button style=\"background: transparent; border: 1px solid #6c757d; border-radius: 4px; padding: 6px 10px; cursor: pointer;\">\n    <div style=\"width: 20px; height: 2px; background: #fff; margin: 3px 0;\"></div>\n    <div style=\"width: 20px; height: 2px; background: #fff; margin: 3px 0;\"></div>\n  </button>\n</nav>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0dcaf0; text-transform: uppercase; letter-spacing: 0.05em; background: #0dcaf015; padding: 3px 9px; border-radius: 20px; border: 1px solid #0dcaf030;\">Bootstrap 5 Navbar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Navbar & Navigation</span>\n  </div>\n  <nav style=\"background: #212529; color: #fff; padding: 12 24; display: flex; justify-content: space-between; align-items: center; font-family: sans-serif;\">\n  <a href=\"#\" style=\"color: #fff; text-decoration: none; font-size: 18px; font-weight: bold;\">System Cloud</a>\n  <button style=\"background: transparent; border: 1 solid #6c757d; border-radius: 4; padding: 6px 10px; cursor: pointer;\">\n    <div style=\"width: 20px; height: 2px; background: #fff; margin: 3px 0;\"></div>\n    <div style=\"width: 20px; height: 2px; background: #fff; margin: 3px 0;\"></div>\n  </button>\n</nav>\n</div>",
          "errors": [
            {
              "id": "t37_in_m1",
              "line": 1,
              "faultyPattern": "padding: 12 24;",
              "fixedReplacement": "padding: 12px 24px;",
              "title": "Navbar Padding Unit",
              "description": "Add 'px' to padding.",
              "hint": "Use '12px 24px'.",
              "type": "syntax"
            },
            {
              "id": "t37_in_m2",
              "line": 3,
              "faultyPattern": "border: 1 solid",
              "fixedReplacement": "border: 1px solid",
              "title": "Button Border Width Unit",
              "description": "Add 'px' to border width.",
              "hint": "Use '1px solid'.",
              "type": "syntax"
            },
            {
              "id": "t37_in_m3",
              "line": 3,
              "faultyPattern": "border-radius: 4;",
              "fixedReplacement": "border-radius: 4px;",
              "title": "Button Border Radius Unit",
              "description": "Add 'px' to border-radius.",
              "hint": "Use '4px'.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Navbar</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Navbar & Navigation</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\n  <div class=\"container-fluid\">\n    <a class=\"navbar-brand\" href=\"#\">Console</a>\n    <div class=\"collapse navbar-collapse\" id=\"mainNav\">\n      <ul class=\"navbar-nav me-auto mb-2 mb-lg-0\">\n        <li class=\"nav-item\">\n          <a class=\"nav-link active\" aria-current=\"page\" href=\"#\">Overview</a>\n        </li>\n      </ul>\n      <form class=\"d-flex\" role=\"search\">\n        <input class=\"form-control me-2\" type=\"search\" placeholder=\"Search\" />\n        <button class=\"btn btn-outline-success\" type=\"submit\">Search</button>\n      </form>\n    </div>\n  </div>\n</nav>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Navbar</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Navbar & Navigation</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\n  <div class=\"container-fluid\">\n    <a class=\"navbar-brand\" href=\"#\">Console</a>\n    <div class=\"collapse navbar-collapse\" id=\"mainNav\">\n      <ul class=\"navbar-nav mr-auto mb-2 mb-lg-0\">\n        <li class=\"nav-item\">\n          <a class=\"nav-link active\" aria-current=\"page\" href=\"#\">Overview</a>\n        </li>\n      </ul>\n      <form class=\"display-flex\" role=\"search\">\n        <input class=\"form-control mr-2\" type=\"search\" placeholder=\"Search\" />\n        <button class=\"btn-outline-success\" type=\"submit\">Search</button>\n      </form>\n    </div>\n  </div>\n</nav>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t37_h1",
              "line": 5,
              "faultyPattern": "mr-auto",
              "fixedReplacement": "me-auto",
              "title": "Bootstrap 5 Margin End Utility",
              "description": "Bootstrap 5 replaced 'mr-auto' (margin-right) with 'me-auto' (margin-end).",
              "hint": "Change 'mr-auto' to 'me-auto'.",
              "type": "syntax"
            },
            {
              "id": "t37_h2",
              "line": 10,
              "faultyPattern": "display-flex",
              "fixedReplacement": "d-flex",
              "title": "Bootstrap Display Flex Utility",
              "description": "Bootstrap display utility is 'd-flex', not 'display-flex'.",
              "hint": "Change 'display-flex' to 'd-flex'.",
              "type": "syntax"
            },
            {
              "id": "t37_h3",
              "line": 11,
              "faultyPattern": "mr-2",
              "fixedReplacement": "me-2",
              "title": "Bootstrap 5 Margin Right Replacement",
              "description": "Replace 'mr-2' with 'me-2' (margin-end).",
              "hint": "Change 'mr-2' to 'me-2'.",
              "type": "syntax"
            },
            {
              "id": "t37_h4",
              "line": 12,
              "faultyPattern": "class=\"btn-outline-success\"",
              "fixedReplacement": "class=\"btn btn-outline-success\"",
              "title": "Missing Base .btn Class",
              "description": "Include '.btn' base class.",
              "hint": "Add 'btn' before 'btn-outline-success'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0dcaf0; text-transform: uppercase; letter-spacing: 0.05em; background: #0dcaf015; padding: 3px 9px; border-radius: 20px; border: 1px solid #0dcaf030;\">Bootstrap 5 Navbar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Navbar & Navigation</span>\n  </div>\n  <nav style=\"background: #e9ecef; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; font-family: sans-serif;\">\n  <div style=\"display: flex; align-items: center; gap: 20px;\">\n    <a href=\"#\" style=\"font-size: 18px; font-weight: bold; color: #000; text-decoration: none;\">Console</a>\n    <a href=\"#\" style=\"color: #0d6efd; text-decoration: none; font-weight: 600;\">Overview</a>\n  </div>\n  <form style=\"display: flex; gap: 8px;\">\n    <input style=\"padding: 6px 12px; border: 1px solid #ced4da; border-radius: 4px;\" placeholder=\"Search\" />\n    <button style=\"padding: 6px 12px; border: 1px solid #198754; background: transparent; color: #198754; border-radius: 4px; cursor: pointer;\">Search</button>\n  </form>\n</nav>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0dcaf0; text-transform: uppercase; letter-spacing: 0.05em; background: #0dcaf015; padding: 3px 9px; border-radius: 20px; border: 1px solid #0dcaf030;\">Bootstrap 5 Navbar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Navbar & Navigation</span>\n  </div>\n  <nav style=\"background: #e9ecef; padding: 12 20; display: flex; align-items: middle; justify-content: space-between; font-family: sans-serif;\">\n  <div style=\"display: flex; align-items: center; gap: 20px;\">\n    <a href=\"#\" style=\"font-size: 18px; font-weight: bold; color: #000; text-decoration: none;\">Console</a>\n    <a href=\"#\" style=\"color: #0d6efd; text-decoration: none; font-weight: 600;\">Overview</a>\n  </div>\n  <form style=\"display: flex; gap: 8;\">\n    <input style=\"padding: 6 12; border: 1 solid #ced4da; border-radius: 4px;\" placeholder=\"Search\" />\n    <button style=\"padding: 6px 12px; border: 1px solid #198754; background: transparent; color: #198754; border-radius: 4px; cursor: pointer;\">Search</button>\n  </form>\n</nav>\n</div>",
          "errors": [
            {
              "id": "t37_in_h1",
              "line": 1,
              "faultyPattern": "padding: 12 20;",
              "fixedReplacement": "padding: 12px 20px;",
              "title": "Nav Padding Units",
              "description": "Add 'px' to padding.",
              "hint": "Use '12px 20px'.",
              "type": "syntax"
            },
            {
              "id": "t37_in_h2",
              "line": 1,
              "faultyPattern": "align-items: middle;",
              "fixedReplacement": "align-items: center;",
              "title": "Flex Alignment Center",
              "description": "Use 'align-items: center;'.",
              "hint": "Change 'middle' to 'center'.",
              "type": "syntax"
            },
            {
              "id": "t37_in_h3",
              "line": 6,
              "faultyPattern": "gap: 8;",
              "fixedReplacement": "gap: 8px;",
              "title": "Form Flex Gap Unit",
              "description": "Add 'px' to gap.",
              "hint": "Use '8px'.",
              "type": "syntax"
            },
            {
              "id": "t37_in_h4",
              "line": 7,
              "faultyPattern": "padding: 6 12; border: 1 solid",
              "fixedReplacement": "padding: 6px 12px; border: 1px solid",
              "title": "Input Dimensions Units",
              "description": "Add 'px' to padding and border width.",
              "hint": "Use 'padding: 6px 12px; border: 1px solid'.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 38,
    "title": "38. Bootstrap 5 Forms & Inputs",
    "category": "Bootstrap",
    "description": "Form layout (.mb-3, .form-label, .form-control), selects (.form-select), checks & radios (.form-check, .form-check-input), and floating labels.",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Checkout Form</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Forms & Inputs</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <form class=\"p-4 max-w-sm\">\n  <div class=\"mb-3\">\n    <label class=\"form-label\" for=\"userEmail\">Email Address</label>\n    <input type=\"email\" class=\"form-control\" id=\"userEmail\" />\n  </div>\n</form>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Checkout Form</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Forms & Inputs</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <form class=\"p-4 max-w-sm\">\n  <div class=\"form-group\">\n    <label class=\"control-label\" for=\"userEmail\">Email Address</label>\n    <input type=\"email\" class=\"form-input\" id=\"userEmail\" />\n  </div>\n</form>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t38_s1",
              "line": 3,
              "faultyPattern": "control-label",
              "fixedReplacement": "form-label",
              "title": "Bootstrap 5 Form Label Class",
              "description": "Bootstrap 5 uses 'form-label' for form labels, not 'control-label'.",
              "hint": "Change 'control-label' to 'form-label'.",
              "type": "syntax"
            },
            {
              "id": "t38_s2",
              "line": 4,
              "faultyPattern": "form-input",
              "fixedReplacement": "form-control",
              "title": "Bootstrap Input Field Class",
              "description": "Standard text inputs use 'form-control', not 'form-input'.",
              "hint": "Change 'form-input' to 'form-control'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #fd7e14; text-transform: uppercase; letter-spacing: 0.05em; background: #fd7e1415; padding: 3px 9px; border-radius: 20px; border: 1px solid #fd7e1430;\">Bootstrap 5 Checkout Form</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Forms & Inputs</span>\n  </div>\n  <form style=\"padding: 16px; font-family: sans-serif; max-width: 320px;\">\n  <div style=\"margin-bottom: 16px;\">\n    <label for=\"userEmail\" style=\"display: block; margin-bottom: 6px; font-weight: 500;\">Email Address</label>\n    <input type=\"email\" id=\"userEmail\" style=\"width: 100%; box-sizing: border-box; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 4px;\" />\n  </div>\n</form>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #fd7e14; text-transform: uppercase; letter-spacing: 0.05em; background: #fd7e1415; padding: 3px 9px; border-radius: 20px; border: 1px solid #fd7e1430;\">Bootstrap 5 Checkout Form</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Forms & Inputs</span>\n  </div>\n  <form style=\"padding: 16px; font-family: sans-serif; max-width: 320px;\">\n  <div style=\"margin-bottom: 16;\">\n    <label for=\"userEmail\" style=\"display: block; margin-bottom: 6px; font-weight: 500;\">Email Address</label>\n    <input type=\"email\" id=\"userEmail\" style=\"width: 100%; box-sizing: content-box; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 4px;\" />\n  </div>\n</form>\n</div>",
          "errors": [
            {
              "id": "t38_in_s1",
              "line": 2,
              "faultyPattern": "margin-bottom: 16;",
              "fixedReplacement": "margin-bottom: 16px;",
              "title": "Margin Bottom Unit",
              "description": "Add 'px' to margin-bottom.",
              "hint": "Use '16px'.",
              "type": "syntax"
            },
            {
              "id": "t38_in_s2",
              "line": 4,
              "faultyPattern": "box-sizing: content-box;",
              "fixedReplacement": "box-sizing: border-box;",
              "title": "Input Box Sizing Overflow",
              "description": "100% width inputs require 'box-sizing: border-box' so padding does not cause overflow.",
              "hint": "Change 'content-box' to 'border-box'.",
              "type": "layout"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Checkout Form</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Forms & Inputs</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <form class=\"p-4\">\n  <div class=\"mb-3\">\n    <select class=\"form-select\">\n      <option selected>Select Environment</option>\n      <option value=\"prod\">Production</option>\n    </select>\n  </div>\n  <div class=\"form-check\">\n    <input class=\"form-check-input\" type=\"checkbox\" id=\"termsCheck\" />\n    <label class=\"form-check-label\" for=\"termsCheck\">Accept SLAs</label>\n  </div>\n</form>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Checkout Form</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Forms & Inputs</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <form class=\"p-4\">\n  <div class=\"mb-3\">\n    <select class=\"custom-select\">\n      <option selected>Select Environment</option>\n      <option value=\"prod\">Production</option>\n    </select>\n  </div>\n  <div class=\"check-container\">\n    <input class=\"check-input\" type=\"checkbox\" id=\"termsCheck\" />\n    <label class=\"check-label\" for=\"termsCheck\">Accept SLAs</label>\n  </div>\n</form>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t38_m1",
              "line": 3,
              "faultyPattern": "custom-select",
              "fixedReplacement": "form-select",
              "title": "Bootstrap 5 Form Select Class",
              "description": "Bootstrap 5 replaced 'custom-select' with 'form-select'.",
              "hint": "Change 'custom-select' to 'form-select'.",
              "type": "syntax"
            },
            {
              "id": "t38_m2",
              "line": 8,
              "faultyPattern": "check-container",
              "fixedReplacement": "form-check",
              "title": "Bootstrap Form Check Wrapper",
              "description": "Checkboxes require the wrapper class 'form-check', not 'check-container'.",
              "hint": "Change 'check-container' to 'form-check'.",
              "type": "syntax"
            },
            {
              "id": "t38_m3",
              "line": 9,
              "faultyPattern": "check-input",
              "fixedReplacement": "form-check-input",
              "title": "Bootstrap Checkbox Input Class",
              "description": "The checkbox input element must have 'form-check-input'.",
              "hint": "Change 'check-input' to 'form-check-input'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #fd7e14; text-transform: uppercase; letter-spacing: 0.05em; background: #fd7e1415; padding: 3px 9px; border-radius: 20px; border: 1px solid #fd7e1430;\">Bootstrap 5 Checkout Form</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Forms & Inputs</span>\n  </div>\n  <form style=\"padding: 20px; font-family: sans-serif; max-width: 360px;\">\n  <div style=\"margin-bottom: 16px;\">\n    <select style=\"width: 100%; box-sizing: border-box; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 4px;\">\n      <option>Select Environment</option>\n    </select>\n  </div>\n  <div style=\"display: flex; align-items: center; gap: 8px;\">\n    <input type=\"checkbox\" id=\"termsCheck\" style=\"width: 16px; height: 16px; margin: 0;\" />\n    <label for=\"termsCheck\" style=\"font-size: 14px;\">Accept SLAs</label>\n  </div>\n</form>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #fd7e14; text-transform: uppercase; letter-spacing: 0.05em; background: #fd7e1415; padding: 3px 9px; border-radius: 20px; border: 1px solid #fd7e1430;\">Bootstrap 5 Checkout Form</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Forms & Inputs</span>\n  </div>\n  <form style=\"padding: 20px; font-family: sans-serif; max-width: 360px;\">\n  <div style=\"margin-bottom: 16px;\">\n    <select style=\"width: 100; box-sizing: content-box; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 4px;\">\n      <option>Select Environment</option>\n    </select>\n  </div>\n  <div style=\"display: flex; align-items: middle; gap: 8;\">\n    <input type=\"checkbox\" id=\"termsCheck\" style=\"width: 16px; height: 16px; margin: 0;\" />\n    <label for=\"termsCheck\" style=\"font-size: 14px;\">Accept SLAs</label>\n  </div>\n</form>\n</div>",
          "errors": [
            {
              "id": "t38_in_m1",
              "line": 3,
              "faultyPattern": "width: 100; box-sizing: content-box;",
              "fixedReplacement": "width: 100%; box-sizing: border-box;",
              "title": "Select Width and Box Sizing",
              "description": "Width requires '%' and box-sizing should be 'border-box'.",
              "hint": "Use 'width: 100%; box-sizing: border-box;'.",
              "type": "layout"
            },
            {
              "id": "t38_in_m2",
              "line": 7,
              "faultyPattern": "align-items: middle;",
              "fixedReplacement": "align-items: center;",
              "title": "Flex Alignment Center",
              "description": "Change 'middle' to 'center'.",
              "hint": "Use 'align-items: center;'.",
              "type": "syntax"
            },
            {
              "id": "t38_in_m3",
              "line": 7,
              "faultyPattern": "gap: 8;",
              "fixedReplacement": "gap: 8px;",
              "title": "Gap Length Unit",
              "description": "Add 'px' to gap.",
              "hint": "Use '8px'.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Checkout Form</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Forms & Inputs</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <form class=\"p-4 max-w-md\">\n  <div class=\"form-floating mb-3\">\n    <input type=\"password\" class=\"form-control\" id=\"floatingPass\" placeholder=\"Password\" />\n    <label for=\"floatingPass\">Security Token</label>\n  </div>\n  <div class=\"input-group mb-3\">\n    <span class=\"input-group-text\">@</span>\n    <input type=\"text\" class=\"form-control\" placeholder=\"Cluster Realm\" />\n  </div>\n</form>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Checkout Form</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Forms & Inputs</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <form class=\"p-4 max-w-md\">\n  <div class=\"floating-label mb-3\">\n    <input type=\"password\" class=\"form-control\" id=\"floatingPass\" placeholder=\"Password\" />\n    <label for=\"floatingPass\">Security Token</label>\n  </div>\n  <div class=\"input-group mb-3\">\n    <span class=\"input-group-addon\">@</span>\n    <input type=\"text\" class=\"form-input\" placeholder=\"Cluster Realm\" />\n  </div>\n</form>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t38_h1",
              "line": 2,
              "faultyPattern": "floating-label",
              "fixedReplacement": "form-floating",
              "title": "Bootstrap Floating Label Container",
              "description": "Bootstrap 5 floating label wrapper is 'form-floating', not 'floating-label'.",
              "hint": "Change 'floating-label' to 'form-floating'.",
              "type": "syntax"
            },
            {
              "id": "t38_h2",
              "line": 7,
              "faultyPattern": "input-group-addon",
              "fixedReplacement": "input-group-text",
              "title": "Bootstrap 5 Input Group Addon",
              "description": "Bootstrap 5 uses 'input-group-text' for input group text addons.",
              "hint": "Change 'input-group-addon' to 'input-group-text'.",
              "type": "syntax"
            },
            {
              "id": "t38_h3",
              "line": 8,
              "faultyPattern": "form-input",
              "fixedReplacement": "form-control",
              "title": "Form Control Class",
              "description": "Standard text inputs require 'form-control'.",
              "hint": "Change 'form-input' to 'form-control'.",
              "type": "syntax"
            },
            {
              "id": "t38_h4",
              "line": 8,
              "faultyPattern": "placeholder=\"Cluster Realm\"",
              "fixedReplacement": "placeholder=\"Cluster Realm\"",
              "title": "Placeholder Attribute Validation",
              "description": "Validate placeholder attribute.",
              "hint": "Maintain 'placeholder=\"Cluster Realm\"'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #fd7e14; text-transform: uppercase; letter-spacing: 0.05em; background: #fd7e1415; padding: 3px 9px; border-radius: 20px; border: 1px solid #fd7e1430;\">Bootstrap 5 Checkout Form</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Forms & Inputs</span>\n  </div>\n  <form style=\"padding: 24px; font-family: sans-serif; max-width: 400px;\">\n  <div style=\"position: relative; margin-bottom: 20px;\">\n    <input type=\"password\" id=\"floatingPass\" style=\"width: 100%; box-sizing: border-box; padding: 16px 12px 6px 12px; border: 1px solid #ced4da; border-radius: 4px; font-size: 16px;\" placeholder=\"Password\" />\n    <label for=\"floatingPass\" style=\"position: absolute; top: 4px; left: 12px; font-size: 11px; color: #6c757d;\">Security Token</label>\n  </div>\n  <div style=\"display: flex; margin-bottom: 20px;\">\n    <span style=\"background: #e9ecef; border: 1px solid #ced4da; border-right: none; padding: 8px 12px; border-radius: 4px 0 0 4px;\">@</span>\n    <input type=\"text\" style=\"flex: 1; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 0 4px 4px 0;\" placeholder=\"Cluster Realm\" />\n  </div>\n</form>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #fd7e14; text-transform: uppercase; letter-spacing: 0.05em; background: #fd7e1415; padding: 3px 9px; border-radius: 20px; border: 1px solid #fd7e1430;\">Bootstrap 5 Checkout Form</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Forms & Inputs</span>\n  </div>\n  <form style=\"padding: 24px; font-family: sans-serif; max-width: 400px;\">\n  <div style=\"position: static; margin-bottom: 20;\">\n    <input type=\"password\" id=\"floatingPass\" style=\"width: 100; box-sizing: content-box; padding: 16px 12px 6px 12px; border: 1px solid #ced4da; border-radius: 4px; font-size: 16px;\" placeholder=\"Password\" />\n    <label for=\"floatingPass\" style=\"position: absolute; top: 4px; left: 12px; font-size: 11px; color: #6c757d;\">Security Token</label>\n  </div>\n  <div style=\"display: flex; margin-bottom: 20px;\">\n    <span style=\"background: #e9ecef; border: 1px solid #ced4da; border-right: none; padding: 8px 12px; border-radius: 4px 0 0 4px;\">@</span>\n    <input type=\"text\" style=\"flex: 1; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 0 4px 4px 0;\" placeholder=\"Cluster Realm\" />\n  </div>\n</form>\n</div>",
          "errors": [
            {
              "id": "t38_in_h1",
              "line": 2,
              "faultyPattern": "position: static;",
              "fixedReplacement": "position: relative;",
              "title": "Floating Label Relative Anchor",
              "description": "Parent wrapper must be 'position: relative' to anchor the absolute label.",
              "hint": "Change 'position: static;' to 'position: relative;'.",
              "type": "layout"
            },
            {
              "id": "t38_in_h2",
              "line": 2,
              "faultyPattern": "margin-bottom: 20;",
              "fixedReplacement": "margin-bottom: 20px;",
              "title": "Margin Bottom Unit",
              "description": "Add 'px' to margin-bottom.",
              "hint": "Use '20px'.",
              "type": "syntax"
            },
            {
              "id": "t38_in_h3",
              "line": 3,
              "faultyPattern": "width: 100; box-sizing: content-box;",
              "fixedReplacement": "width: 100%; box-sizing: border-box;",
              "title": "Input Width and Box Model",
              "description": "Add '%' to width and use 'border-box'.",
              "hint": "Use 'width: 100%; box-sizing: border-box;'.",
              "type": "layout"
            },
            {
              "id": "t38_in_h4",
              "line": 7,
              "faultyPattern": "border: 1px solid #ced4da;",
              "fixedReplacement": "border: 1px solid #ced4da;",
              "title": "Border Specification Validation",
              "description": "Validate border shorthand.",
              "hint": "Ensure 'border: 1px solid #ced4da;'.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 39,
    "title": "39. Bootstrap 5 Responsive Grid: Rows & Columns",
    "category": "Bootstrap",
    "description": "12-column grid system, .container, .row, responsive column breakpoints (.col-12, .col-md-6, .col-lg-4), and auto-layout columns.",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 12-Col Grid</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Responsive Grid: Rows & Columns</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"row\">\n    <div class=\"col-12 col-md-6 p-3 bg-primary text-white\">Left Column (50% on md+)</div>\n    <div class=\"col-12 col-md-6 p-3 bg-secondary text-white\">Right Column (50% on md+)</div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 12-Col Grid</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Responsive Grid: Rows & Columns</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"grid-row\">\n    <div class=\"col-xs-12 col-md-6 p-3 bg-primary text-white\">Left Column (50% on md+)</div>\n    <div class=\"col-xs-12 col-md-6 p-3 bg-secondary text-white\">Right Column (50% on md+)</div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t39_s1",
              "line": 2,
              "faultyPattern": "grid-row",
              "fixedReplacement": "row",
              "title": "Bootstrap Row Class is .row",
              "description": "Bootstrap grid columns must be immediate children of a '.row' container, not 'grid-row'.",
              "hint": "Change 'grid-row' to 'row'.",
              "type": "syntax"
            },
            {
              "id": "t39_s2",
              "line": 3,
              "faultyPattern": "col-xs-12",
              "fixedReplacement": "col-12",
              "title": "Bootstrap 5 Mobile Breakpoint Class",
              "description": "The 'xs' infix was dropped in modern Bootstrap. Full-width mobile columns use '.col-12', not '.col-xs-12'.",
              "hint": "Change 'col-xs-12' to 'col-12'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #d63384; text-transform: uppercase; letter-spacing: 0.05em; background: #d6338415; padding: 3px 9px; border-radius: 20px; border: 1px solid #d6338430;\">Bootstrap 5 12-Col Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Responsive Grid: Rows & Columns</span>\n  </div>\n  <div style=\"max-width: 1140px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: flex; flex-wrap: wrap;\">\n    <div style=\"flex: 0 0 50%; max-width: 50%; box-sizing: border-box; padding: 16px; background: #0d6efd; color: #fff;\">Left Column</div>\n    <div style=\"flex: 0 0 50%; max-width: 50%; box-sizing: border-box; padding: 16px; background: #6c757d; color: #fff;\">Right Column</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #d63384; text-transform: uppercase; letter-spacing: 0.05em; background: #d6338415; padding: 3px 9px; border-radius: 20px; border: 1px solid #d6338430;\">Bootstrap 5 12-Col Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Responsive Grid: Rows & Columns</span>\n  </div>\n  <div style=\"max-width: 1140px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: block;\">\n    <div style=\"flex: 0 0 50; max-width: 50%; box-sizing: border-box; padding: 16px; background: #0d6efd; color: #fff;\">Left Column</div>\n    <div style=\"flex: 0 0 50; max-width: 50%; box-sizing: border-box; padding: 16px; background: #6c757d; color: #fff;\">Right Column</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t39_in_s1",
              "line": 2,
              "faultyPattern": "display: block;",
              "fixedReplacement": "display: flex; flex-wrap: wrap;",
              "title": "Row Flexbox Wrapping",
              "description": "The row container must use 'display: flex; flex-wrap: wrap;' for column sizing to take effect.",
              "hint": "Change to 'display: flex; flex-wrap: wrap;'.",
              "type": "layout"
            },
            {
              "id": "t39_in_s2",
              "line": 3,
              "faultyPattern": "flex: 0 0 50;",
              "fixedReplacement": "flex: 0 0 50%;",
              "title": "Flex Basis Percentage Unit",
              "description": "Column width basis requires percentage unit '%'.",
              "hint": "Change '50' to '50%'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 12-Col Grid</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Responsive Grid: Rows & Columns</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"row\">\n    <div class=\"col-lg-4 col-md-6 col-12 p-3 bg-light border\">Tile 1</div>\n    <div class=\"col-lg-4 col-md-6 col-12 p-3 bg-light border\">Tile 2</div>\n    <div class=\"col-lg-4 col-12 p-3 bg-light border\">Tile 3</div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 12-Col Grid</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Responsive Grid: Rows & Columns</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"row-container\">\n    <div class=\"col-lg-4 col-md-6 col-xs-12 p-3 bg-light border\">Tile 1</div>\n    <div class=\"col-lg-4 col-md-6 col-xs-12 p-3 bg-light border\">Tile 2</div>\n    <div class=\"col-lg-4 col-12 p-3 bg-light border\">Tile 3</div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t39_m1",
              "line": 2,
              "faultyPattern": "row-container",
              "fixedReplacement": "row",
              "title": "Bootstrap Row Class Name",
              "description": "Use 'row', not 'row-container'.",
              "hint": "Change 'row-container' to 'row'.",
              "type": "syntax"
            },
            {
              "id": "t39_m2",
              "line": 3,
              "faultyPattern": "col-xs-12",
              "fixedReplacement": "col-12",
              "title": "Bootstrap 5 Mobile Column Class",
              "description": "Replace deprecated 'col-xs-12' with 'col-12'.",
              "hint": "Change 'col-xs-12' to 'col-12'.",
              "type": "syntax"
            },
            {
              "id": "t39_m3",
              "line": 4,
              "faultyPattern": "col-xs-12",
              "fixedReplacement": "col-12",
              "title": "Column Width Utility",
              "description": "Use 'col-12'.",
              "hint": "Change to 'col-12'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #d63384; text-transform: uppercase; letter-spacing: 0.05em; background: #d6338415; padding: 3px 9px; border-radius: 20px; border: 1px solid #d6338430;\">Bootstrap 5 12-Col Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Responsive Grid: Rows & Columns</span>\n  </div>\n  <div style=\"max-width: 1140px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: flex; flex-wrap: wrap;\">\n    <div style=\"flex: 0 0 33.333%; max-width: 33.333%; box-sizing: border-box; padding: 16px; background: #f8f9fa; border: 1px solid #dee2e6;\">Tile 1</div>\n    <div style=\"flex: 0 0 33.333%; max-width: 33.333%; box-sizing: border-box; padding: 16px; background: #f8f9fa; border: 1px solid #dee2e6;\">Tile 2</div>\n    <div style=\"flex: 0 0 33.333%; max-width: 33.333%; box-sizing: border-box; padding: 16px; background: #f8f9fa; border: 1px solid #dee2e6;\">Tile 3</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #d63384; text-transform: uppercase; letter-spacing: 0.05em; background: #d6338415; padding: 3px 9px; border-radius: 20px; border: 1px solid #d6338430;\">Bootstrap 5 12-Col Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Responsive Grid: Rows & Columns</span>\n  </div>\n  <div style=\"max-width: 1140px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: flex; flex-wrap: nowrap;\">\n    <div style=\"flex: 0 0 33.333; max-width: 33.333%; box-sizing: content-box; padding: 16px; background: #f8f9fa; border: 1px solid #dee2e6;\">Tile 1</div>\n    <div style=\"flex: 0 0 33.333; max-width: 33.333%; box-sizing: content-box; padding: 16px; background: #f8f9fa; border: 1px solid #dee2e6;\">Tile 2</div>\n    <div style=\"flex: 0 0 33.333; max-width: 33.333%; box-sizing: content-box; padding: 16px; background: #f8f9fa; border: 1px solid #dee2e6;\">Tile 3</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t39_in_m1",
              "line": 2,
              "faultyPattern": "flex-wrap: nowrap;",
              "fixedReplacement": "flex-wrap: wrap;",
              "title": "Row Multi-Line Wrapping",
              "description": "Grid rows require 'flex-wrap: wrap' to allow multi-row stacking.",
              "hint": "Change 'nowrap' to 'wrap'.",
              "type": "layout"
            },
            {
              "id": "t39_in_m2",
              "line": 3,
              "faultyPattern": "flex: 0 0 33.333;",
              "fixedReplacement": "flex: 0 0 33.333%;",
              "title": "Percentage Unit in Flex Basis",
              "description": "Add '%' to flex basis.",
              "hint": "Use '33.333%'.",
              "type": "syntax"
            },
            {
              "id": "t39_in_m3",
              "line": 3,
              "faultyPattern": "box-sizing: content-box;",
              "fixedReplacement": "box-sizing: border-box;",
              "title": "Column Box Sizing",
              "description": "Columns must use 'box-sizing: border-box' so padding does not expand width.",
              "hint": "Change 'content-box' to 'border-box'.",
              "type": "layout"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 12-Col Grid</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Responsive Grid: Rows & Columns</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container py-4\">\n  <div class=\"row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3\">\n    <div class=\"col\"><div class=\"p-3 bg-light border rounded\">Card Metric A</div></div>\n    <div class=\"col\"><div class=\"p-3 bg-light border rounded\">Card Metric B</div></div>\n    <div class=\"col\"><div class=\"p-3 bg-light border rounded\">Card Metric C</div></div>\n    <div class=\"col\"><div class=\"p-3 bg-light border rounded\">Card Metric D</div></div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 12-Col Grid</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Responsive Grid: Rows & Columns</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container py-4\">\n  <div class=\"row cols-1 cols-md-2 cols-xl-4 gap-3\">\n    <div class=\"column\"><div class=\"p-3 bg-light border rounded\">Card Metric A</div></div>\n    <div class=\"column\"><div class=\"p-3 bg-light border rounded\">Card Metric B</div></div>\n    <div class=\"column\"><div class=\"p-3 bg-light border rounded\">Card Metric C</div></div>\n    <div class=\"column\"><div class=\"p-3 bg-light border rounded\">Card Metric D</div></div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t39_h1",
              "line": 2,
              "faultyPattern": "cols-1 cols-md-2 cols-xl-4",
              "fixedReplacement": "row-cols-1 row-cols-md-2 row-cols-xl-4",
              "title": "Bootstrap Row Columns Utilities",
              "description": "Bootstrap row-column layout utilities are prefixed with 'row-cols-*' (e.g. row-cols-md-2).",
              "hint": "Change 'cols-*' to 'row-cols-*'.",
              "type": "syntax"
            },
            {
              "id": "t39_h2",
              "line": 2,
              "faultyPattern": "gap-3",
              "fixedReplacement": "g-3",
              "title": "Bootstrap Grid Gutters Utility",
              "description": "Bootstrap grid gutters use 'g-*' (or gx-*/gy-*), not 'gap-*'.",
              "hint": "Change 'gap-3' to 'g-3'.",
              "type": "syntax"
            },
            {
              "id": "t39_h3",
              "line": 3,
              "faultyPattern": "<div class=\"column\">",
              "fixedReplacement": "<div class=\"col\">",
              "title": "Auto-Layout Column Class",
              "description": "Under row-cols, child items take '.col', not '.column'.",
              "hint": "Change 'column' to 'col'.",
              "type": "syntax"
            },
            {
              "id": "t39_h4",
              "line": 4,
              "faultyPattern": "<div class=\"column\">",
              "fixedReplacement": "<div class=\"col\">",
              "title": "Column Class Name",
              "description": "Use '.col'.",
              "hint": "Change 'column' to 'col'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #d63384; text-transform: uppercase; letter-spacing: 0.05em; background: #d6338415; padding: 3px 9px; border-radius: 20px; border: 1px solid #d6338430;\">Bootstrap 5 12-Col Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Responsive Grid: Rows & Columns</span>\n  </div>\n  <div style=\"max-width: 1200px; margin: 0 auto; padding: 24px 15px; font-family: sans-serif;\">\n  <div style=\"display: flex; flex-wrap: wrap; margin-left: -8px; margin-right: -8px;\">\n    <div style=\"flex: 0 0 25%; max-width: 25%; box-sizing: border-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric A</div></div>\n    <div style=\"flex: 0 0 25%; max-width: 25%; box-sizing: border-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric B</div></div>\n    <div style=\"flex: 0 0 25%; max-width: 25%; box-sizing: border-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric C</div></div>\n    <div style=\"flex: 0 0 25%; max-width: 25%; box-sizing: border-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric D</div></div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #d63384; text-transform: uppercase; letter-spacing: 0.05em; background: #d6338415; padding: 3px 9px; border-radius: 20px; border: 1px solid #d6338430;\">Bootstrap 5 12-Col Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Responsive Grid: Rows & Columns</span>\n  </div>\n  <div style=\"max-width: 1200; margin: 0 auto; padding: 24 15; font-family: sans-serif;\">\n  <div style=\"display: flex; flex-wrap: nowrap; margin-left: -8px; margin-right: -8px;\">\n    <div style=\"flex: 0 0 25; max-width: 25%; box-sizing: content-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric A</div></div>\n    <div style=\"flex: 0 0 25%; max-width: 25%; box-sizing: border-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric B</div></div>\n    <div style=\"flex: 0 0 25%; max-width: 25%; box-sizing: border-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric C</div></div>\n    <div style=\"flex: 0 0 25%; max-width: 25%; box-sizing: border-box; padding: 8px;\"><div style=\"background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; border-radius: 6px;\">Card Metric D</div></div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t39_in_h1",
              "line": 1,
              "faultyPattern": "max-width: 1200;",
              "fixedReplacement": "max-width: 1200px;",
              "title": "Max-Width Unit",
              "description": "Add 'px' to max-width.",
              "hint": "Use '1200px'.",
              "type": "syntax"
            },
            {
              "id": "t39_in_h2",
              "line": 1,
              "faultyPattern": "padding: 24 15;",
              "fixedReplacement": "padding: 24px 15px;",
              "title": "Padding Units",
              "description": "Add 'px' to padding values.",
              "hint": "Use '24px 15px'.",
              "type": "syntax"
            },
            {
              "id": "t39_in_h3",
              "line": 2,
              "faultyPattern": "flex-wrap: nowrap;",
              "fixedReplacement": "flex-wrap: wrap;",
              "title": "Row Flex Wrap",
              "description": "Set 'flex-wrap: wrap;'.",
              "hint": "Change 'nowrap' to 'wrap'.",
              "type": "layout"
            },
            {
              "id": "t39_in_h4",
              "line": 3,
              "faultyPattern": "flex: 0 0 25;",
              "fixedReplacement": "flex: 0 0 25%;",
              "title": "Flex Basis Unit",
              "description": "Add '%' to 25.",
              "hint": "Use '25%'.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 40,
    "title": "40. Bootstrap 5 Grid Alignment & Gutters",
    "category": "Bootstrap",
    "description": "Grid gutters (.g-*, .gx-*, .gy-*), row alignment (.justify-content-*, .align-items-*), and column offsets (.offset-md-*).",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 KPI Gutters</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Grid Alignment & Gutters</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"row justify-content-center align-items-center g-3\" style=\"min-height: 140px;\">\n    <div class=\"col-6 bg-info p-3 text-white text-center rounded\">Centered Column</div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 KPI Gutters</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Grid Alignment & Gutters</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"row justify-center items-center gutter-3\" style=\"min-height: 140px;\">\n    <div class=\"col-6 bg-info p-3 text-white text-center rounded\">Centered Column</div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t40_s1",
              "line": 2,
              "faultyPattern": "justify-center items-center",
              "fixedReplacement": "justify-content-center align-items-center",
              "title": "Bootstrap Flex Alignment Classes",
              "description": "Bootstrap alignment classes use full names: 'justify-content-center' and 'align-items-center', not Tailwind shorthands.",
              "hint": "Use 'justify-content-center align-items-center'.",
              "type": "syntax"
            },
            {
              "id": "t40_s2",
              "line": 2,
              "faultyPattern": "gutter-3",
              "fixedReplacement": "g-3",
              "title": "Bootstrap Gutter Class Name",
              "description": "Bootstrap gutters use 'g-3', not 'gutter-3'.",
              "hint": "Change 'gutter-3' to 'g-3'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #20c997; text-transform: uppercase; letter-spacing: 0.05em; background: #20c99715; padding: 3px 9px; border-radius: 20px; border: 1px solid #20c99730;\">Bootstrap 5 KPI Gutters</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Grid Alignment & Gutters</span>\n  </div>\n  <div style=\"max-width: 960px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: flex; justify-content: center; align-items: center; min-height: 140px; gap: 16px;\">\n    <div style=\"width: 50%; background: #0dcaf0; color: #fff; padding: 16px; text-align: center; border-radius: 6px;\">Centered Column</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #20c997; text-transform: uppercase; letter-spacing: 0.05em; background: #20c99715; padding: 3px 9px; border-radius: 20px; border: 1px solid #20c99730;\">Bootstrap 5 KPI Gutters</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Grid Alignment & Gutters</span>\n  </div>\n  <div style=\"max-width: 960px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: flex; justify-items: center; align-items: middle; min-height: 140px; gap: 16px;\">\n    <div style=\"width: 50%; background: #0dcaf0; color: #fff; padding: 16px; text-align: center; border-radius: 6px;\">Centered Column</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t40_in_s1",
              "line": 2,
              "faultyPattern": "justify-items: center;",
              "fixedReplacement": "justify-content: center;",
              "title": "Flex Main Axis Centering",
              "description": "Flexbox uses 'justify-content: center'.",
              "hint": "Change 'justify-items' to 'justify-content'.",
              "type": "layout"
            },
            {
              "id": "t40_in_s2",
              "line": 2,
              "faultyPattern": "align-items: middle;",
              "fixedReplacement": "align-items: center;",
              "title": "Flex Cross Axis Centering",
              "description": "Cross axis centering is 'align-items: center'.",
              "hint": "Change 'middle' to 'center'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 KPI Gutters</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Grid Alignment & Gutters</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"row gx-4 gy-2\">\n    <div class=\"col-md-6 offset-md-3\">\n      <div class=\"p-3 bg-light border text-center\">Offset Centered Column (.offset-md-3)</div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 KPI Gutters</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Grid Alignment & Gutters</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container\">\n  <div class=\"row gutter-x-4 gutter-y-2\">\n    <div class=\"col-md-6 col-offset-md-3\">\n      <div class=\"p-3 bg-light border text-center\">Offset Centered Column (.offset-md-3)</div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t40_m1",
              "line": 2,
              "faultyPattern": "gutter-x-4",
              "fixedReplacement": "gx-4",
              "title": "Horizontal Gutter Class",
              "description": "Bootstrap horizontal gutter utility is 'gx-4', not 'gutter-x-4'.",
              "hint": "Change 'gutter-x-4' to 'gx-4'.",
              "type": "syntax"
            },
            {
              "id": "t40_m2",
              "line": 2,
              "faultyPattern": "gutter-y-2",
              "fixedReplacement": "gy-2",
              "title": "Vertical Gutter Class",
              "description": "Bootstrap vertical gutter utility is 'gy-2', not 'gutter-y-2'.",
              "hint": "Change 'gutter-y-2' to 'gy-2'.",
              "type": "syntax"
            },
            {
              "id": "t40_m3",
              "line": 3,
              "faultyPattern": "col-offset-md-3",
              "fixedReplacement": "offset-md-3",
              "title": "Bootstrap Column Offset Utility",
              "description": "Bootstrap column offsets use 'offset-md-3', not 'col-offset-md-3'.",
              "hint": "Change 'col-offset-md-3' to 'offset-md-3'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #20c997; text-transform: uppercase; letter-spacing: 0.05em; background: #20c99715; padding: 3px 9px; border-radius: 20px; border: 1px solid #20c99730;\">Bootstrap 5 KPI Gutters</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Grid Alignment & Gutters</span>\n  </div>\n  <div style=\"max-width: 960px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: flex; column-gap: 24px; row-gap: 8px;\">\n    <div style=\"width: 50%; margin-left: 25%; box-sizing: border-box; background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; text-align: center;\">Offset Centered Column</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #20c997; text-transform: uppercase; letter-spacing: 0.05em; background: #20c99715; padding: 3px 9px; border-radius: 20px; border: 1px solid #20c99730;\">Bootstrap 5 KPI Gutters</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Grid Alignment & Gutters</span>\n  </div>\n  <div style=\"max-width: 960px; margin: 0 auto; font-family: sans-serif;\">\n  <div style=\"display: flex; gap-col: 24px; gap-row: 8px;\">\n    <div style=\"width: 50; margin-left: 25; box-sizing: border-box; background: #f8f9fa; border: 1px solid #dee2e6; padding: 16px; text-align: center;\">Offset Centered Column</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t40_in_m1",
              "line": 2,
              "faultyPattern": "gap-col: 24px; gap-row: 8px;",
              "fixedReplacement": "column-gap: 24px; row-gap: 8px;",
              "title": "CSS Gap Axis Properties",
              "description": "The CSS properties are 'column-gap' and 'row-gap'.",
              "hint": "Use 'column-gap: 24px; row-gap: 8px;'.",
              "type": "syntax"
            },
            {
              "id": "t40_in_m2",
              "line": 3,
              "faultyPattern": "width: 50;",
              "fixedReplacement": "width: 50%;",
              "title": "Width Percentage Unit",
              "description": "Add '%' to width.",
              "hint": "Use '50%'.",
              "type": "syntax"
            },
            {
              "id": "t40_in_m3",
              "line": 3,
              "faultyPattern": "margin-left: 25;",
              "fixedReplacement": "margin-left: 25%;",
              "title": "Margin Offset Percentage Unit",
              "description": "Add '%' to margin-left.",
              "hint": "Use '25%'.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 KPI Gutters</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Grid Alignment & Gutters</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container py-4\">\n  <div class=\"row align-items-stretch justify-content-between g-4\">\n    <div class=\"col-md-5 order-md-2 bg-light p-4 border rounded\">Right Ordered Panel (order-md-2)</div>\n    <div class=\"col-md-5 order-md-1 bg-light p-4 border rounded\">Left Ordered Panel (order-md-1)</div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 KPI Gutters</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Grid Alignment & Gutters</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"container py-4\">\n  <div class=\"row align-items-fill justify-space-between gutter-4\">\n    <div class=\"col-md-5 order-2 bg-light p-4 border rounded\">Right Ordered Panel (order-md-2)</div>\n    <div class=\"col-md-5 order-1 bg-light p-4 border rounded\">Left Ordered Panel (order-md-1)</div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t40_h1",
              "line": 2,
              "faultyPattern": "align-items-fill",
              "fixedReplacement": "align-items-stretch",
              "title": "Align Items Stretch Keyword",
              "description": "Cross-axis stretch in Bootstrap is 'align-items-stretch', not 'align-items-fill'.",
              "hint": "Change 'align-items-fill' to 'align-items-stretch'.",
              "type": "syntax"
            },
            {
              "id": "t40_h2",
              "line": 2,
              "faultyPattern": "justify-space-between",
              "fixedReplacement": "justify-content-between",
              "title": "Bootstrap Justify Between Utility",
              "description": "Bootstrap main axis space-between is 'justify-content-between'.",
              "hint": "Change 'justify-space-between' to 'justify-content-between'.",
              "type": "syntax"
            },
            {
              "id": "t40_h3",
              "line": 2,
              "faultyPattern": "gutter-4",
              "fixedReplacement": "g-4",
              "title": "Bootstrap Gutter Class",
              "description": "Change 'gutter-4' to 'g-4'.",
              "hint": "Use 'g-4'.",
              "type": "syntax"
            },
            {
              "id": "t40_h4",
              "line": 3,
              "faultyPattern": "order-2",
              "fixedReplacement": "order-md-2",
              "title": "Responsive Column Order Utility",
              "description": "Specify breakpoint on order: 'order-md-2'.",
              "hint": "Change 'order-2' to 'order-md-2'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #20c997; text-transform: uppercase; letter-spacing: 0.05em; background: #20c99715; padding: 3px 9px; border-radius: 20px; border: 1px solid #20c99730;\">Bootstrap 5 KPI Gutters</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Grid Alignment & Gutters</span>\n  </div>\n  <div style=\"max-width: 960px; margin: 0 auto; padding: 24px 0; font-family: sans-serif;\">\n  <div style=\"display: flex; justify-content: space-between; align-items: stretch; gap: 24px;\">\n    <div style=\"width: 45%; order: 2; background: #f8f9fa; border: 1px solid #dee2e6; padding: 24px; border-radius: 6px;\">Right Ordered Panel</div>\n    <div style=\"width: 45%; order: 1; background: #f8f9fa; border: 1px solid #dee2e6; padding: 24px; border-radius: 6px;\">Left Ordered Panel</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #20c997; text-transform: uppercase; letter-spacing: 0.05em; background: #20c99715; padding: 3px 9px; border-radius: 20px; border: 1px solid #20c99730;\">Bootstrap 5 KPI Gutters</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Grid Alignment & Gutters</span>\n  </div>\n  <div style=\"max-width: 960px; margin: 0 auto; padding: 24px 0; font-family: sans-serif;\">\n  <div style=\"display: flex; justify-content: between; align-items: fill; gap: 24;\">\n    <div style=\"width: 45; order: 2; background: #f8f9fa; border: 1px solid #dee2e6; padding: 24px; border-radius: 6px;\">Right Ordered Panel</div>\n    <div style=\"width: 45%; order: 1; background: #f8f9fa; border: 1px solid #dee2e6; padding: 24px; border-radius: 6px;\">Left Ordered Panel</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t40_in_h1",
              "line": 2,
              "faultyPattern": "justify-content: between;",
              "fixedReplacement": "justify-content: space-between;",
              "title": "Justify Content Space-Between",
              "description": "Use 'space-between', not 'between'.",
              "hint": "Change 'between' to 'space-between'.",
              "type": "syntax"
            },
            {
              "id": "t40_in_h2",
              "line": 2,
              "faultyPattern": "align-items: fill;",
              "fixedReplacement": "align-items: stretch;",
              "title": "Cross Axis Stretch",
              "description": "Use 'align-items: stretch;'.",
              "hint": "Change 'fill' to 'stretch'.",
              "type": "syntax"
            },
            {
              "id": "t40_in_h3",
              "line": 2,
              "faultyPattern": "gap: 24;",
              "fixedReplacement": "gap: 24px;",
              "title": "Gap Unit",
              "description": "Add 'px' to gap.",
              "hint": "Use '24px'.",
              "type": "syntax"
            },
            {
              "id": "t40_in_h4",
              "line": 3,
              "faultyPattern": "width: 45;",
              "fixedReplacement": "width: 45%;",
              "title": "Width Unit",
              "description": "Add '%' to width.",
              "hint": "Use '45%'.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 41,
    "title": "41. Bootstrap 5 Interactive Modals & Offcanvas",
    "category": "Bootstrap",
    "description": "Modals (.modal, .modal-dialog, .modal-content, data-bs-toggle='modal'), offcanvas drawers, and close buttons (.btn-close).",
    "allowedFrameworks": [
      "bootstrap",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Modals</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Interactive Modals & Offcanvas</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <button type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#specModal\">Launch Modal</button>\n  <div class=\"modal fade\" id=\"specModal\" tabindex=\"-1\">\n    <div class=\"modal-dialog\">\n      <div class=\"modal-content\">\n        <div class=\"modal-header\">\n          <h5 class=\"modal-title\">Specification Details</h5>\n          <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\"></button>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Modals</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Interactive Modals & Offcanvas</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <button type=\"button\" class=\"btn btn-primary\" data-toggle=\"modal\" data-target=\"#specModal\">Launch Modal</button>\n  <div class=\"modal fade\" id=\"specModal\" tabindex=\"-1\">\n    <div class=\"modal-dialog\">\n      <div class=\"modal-content\">\n        <div class=\"modal-header\">\n          <h5 class=\"modal-title\">Specification Details</h5>\n          <button type=\"button\" class=\"close\" data-dismiss=\"modal\"></button>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t41_s1",
              "line": 2,
              "faultyPattern": "data-toggle=\"modal\" data-target=\"#specModal\"",
              "fixedReplacement": "data-bs-toggle=\"modal\" data-bs-target=\"#specModal\"",
              "title": "Bootstrap 5 Modal Trigger Data Attributes",
              "description": "Bootstrap 5 requires 'data-bs-toggle=\"modal\"' and 'data-bs-target=\"#specModal\"'.",
              "hint": "Prefix with 'data-bs-'.",
              "type": "syntax"
            },
            {
              "id": "t41_s2",
              "line": 8,
              "faultyPattern": "class=\"close\" data-dismiss=\"modal\"",
              "fixedReplacement": "class=\"btn-close\" data-bs-dismiss=\"modal\"",
              "title": "Bootstrap 5 Close Button and Dismiss Attribute",
              "description": "Bootstrap 5 uses the generic '.btn-close' component and 'data-bs-dismiss=\"modal\"'.",
              "hint": "Use 'class=\"btn-close\" data-bs-dismiss=\"modal\"'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6f42c1; text-transform: uppercase; letter-spacing: 0.05em; background: #6f42c115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6f42c130;\">Bootstrap 5 Modals</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Interactive Modals & Offcanvas</span>\n  </div>\n  <div style=\"padding: 20px; font-family: sans-serif;\">\n  <button style=\"background: #0d6efd; color: #fff; padding: 10px 18px; border: none; border-radius: 4px; font-size: 15px; cursor: pointer;\">Launch Modal</button>\n  <div style=\"margin-top: 16px; border: 1px solid #dee2e6; border-radius: 8px; max-width: 400px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); background: #fff;\">\n    <div style=\"padding: 16px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #dee2e6;\">\n      <h5 style=\"margin: 0; font-size: 18px;\">Specification Details</h5>\n      <button style=\"background: transparent; border: none; font-size: 20px; cursor: pointer;\">×</button>\n    </div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6f42c1; text-transform: uppercase; letter-spacing: 0.05em; background: #6f42c115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6f42c130;\">Bootstrap 5 Modals</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Interactive Modals & Offcanvas</span>\n  </div>\n  <div style=\"padding: 20px; font-family: sans-serif;\">\n  <button style=\"background: #0d6efd; color: #fff; padding: 10 18; border: none; border-radius: 4px; font-size: 15px; cursor: pointer;\">Launch Modal</button>\n  <div style=\"margin-top: 16px; border: 1 solid #dee2e6; border-radius: 8px; max-width: 400px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); background: #fff;\">\n    <div style=\"padding: 16px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #dee2e6;\">\n      <h5 style=\"margin: 0; font-size: 18px;\">Specification Details</h5>\n      <button style=\"background: transparent; border: none; font-size: 20px; cursor: pointer;\">×</button>\n    </div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t41_in_s1",
              "line": 2,
              "faultyPattern": "padding: 10 18;",
              "fixedReplacement": "padding: 10px 18px;",
              "title": "Button Padding Units",
              "description": "Add 'px' to padding.",
              "hint": "Use '10px 18px'.",
              "type": "syntax"
            },
            {
              "id": "t41_in_s2",
              "line": 3,
              "faultyPattern": "border: 1 solid",
              "fixedReplacement": "border: 1px solid",
              "title": "Modal Border Width Unit",
              "description": "Add 'px' to border width.",
              "hint": "Use '1px solid'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Modals</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Interactive Modals & Offcanvas</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <button class=\"btn btn-secondary\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sideDrawer\">Open Menu</button>\n  <div class=\"offcanvas offcanvas-start\" tabindex=\"-1\" id=\"sideDrawer\">\n    <div class=\"offcanvas-header\">\n      <h5 class=\"offcanvas-title\">System Settings</h5>\n      <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"offcanvas\"></button>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Modals</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Interactive Modals & Offcanvas</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <button class=\"btn btn-secondary\" type=\"button\" data-toggle=\"drawer\" data-target=\"#sideDrawer\">Open Menu</button>\n  <div class=\"offcanvas offcanvas-left\" tabindex=\"-1\" id=\"sideDrawer\">\n    <div class=\"offcanvas-header\">\n      <h5 class=\"offcanvas-title\">System Settings</h5>\n      <button type=\"button\" class=\"btn-close\" data-dismiss=\"offcanvas\"></button>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t41_m1",
              "line": 2,
              "faultyPattern": "data-toggle=\"drawer\" data-target=\"#sideDrawer\"",
              "fixedReplacement": "data-bs-toggle=\"offcanvas\" data-bs-target=\"#sideDrawer\"",
              "title": "Bootstrap 5 Offcanvas Data Trigger",
              "description": "Use 'data-bs-toggle=\"offcanvas\"' and 'data-bs-target=\"#sideDrawer\"'.",
              "hint": "Change to 'data-bs-toggle=\"offcanvas\" data-bs-target=\"#sideDrawer\"'.",
              "type": "syntax"
            },
            {
              "id": "t41_m2",
              "line": 3,
              "faultyPattern": "offcanvas-left",
              "fixedReplacement": "offcanvas-start",
              "title": "Bootstrap 5 Directional Offcanvas Class",
              "description": "Bootstrap 5 uses 'offcanvas-start', not 'offcanvas-left'.",
              "hint": "Change 'offcanvas-left' to 'offcanvas-start'.",
              "type": "syntax"
            },
            {
              "id": "t41_m3",
              "line": 6,
              "faultyPattern": "data-dismiss=\"offcanvas\"",
              "fixedReplacement": "data-bs-dismiss=\"offcanvas\"",
              "title": "Bootstrap 5 Dismiss Attribute",
              "description": "Use 'data-bs-dismiss=\"offcanvas\"'.",
              "hint": "Change 'data-dismiss' to 'data-bs-dismiss'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6f42c1; text-transform: uppercase; letter-spacing: 0.05em; background: #6f42c115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6f42c130;\">Bootstrap 5 Modals</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Interactive Modals & Offcanvas</span>\n  </div>\n  <div style=\"padding: 24px; font-family: sans-serif;\">\n  <button style=\"background: #6c757d; color: #fff; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;\">Open Menu</button>\n  <div style=\"position: fixed; top: 0; left: 0; width: 300px; height: 100vh; background: #fff; box-shadow: 2px 0 8px rgba(0,0,0,0.15); padding: 20px; box-sizing: border-box;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center;\">\n      <h5 style=\"margin: 0; font-size: 18px;\">System Settings</h5>\n      <button style=\"background: transparent; border: none; font-size: 18px; cursor: pointer;\">×</button>\n    </div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6f42c1; text-transform: uppercase; letter-spacing: 0.05em; background: #6f42c115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6f42c130;\">Bootstrap 5 Modals</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Interactive Modals & Offcanvas</span>\n  </div>\n  <div style=\"padding: 24px; font-family: sans-serif;\">\n  <button style=\"background: #6c757d; color: #fff; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;\">Open Menu</button>\n  <div style=\"position: absolute; top: 0; left: 0; width: 300; height: 100v; background: #fff; box-shadow: 2px 0 8px rgba(0,0,0,0.15); padding: 20px; box-sizing: border-box;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center;\">\n      <h5 style=\"margin: 0; font-size: 18px;\">System Settings</h5>\n      <button style=\"background: transparent; border: none; font-size: 18px; cursor: pointer;\">×</button>\n    </div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t41_in_m1",
              "line": 3,
              "faultyPattern": "position: absolute;",
              "fixedReplacement": "position: fixed;",
              "title": "Offcanvas Viewport Anchoring",
              "description": "Drawers must use 'position: fixed' to stay anchored to the screen on scroll.",
              "hint": "Change 'position: absolute;' to 'position: fixed;'.",
              "type": "layout"
            },
            {
              "id": "t41_in_m2",
              "line": 3,
              "faultyPattern": "width: 300;",
              "fixedReplacement": "width: 300px;",
              "title": "Drawer Width Unit",
              "description": "Add 'px' to width.",
              "hint": "Use '300px'.",
              "type": "syntax"
            },
            {
              "id": "t41_in_m3",
              "line": 3,
              "faultyPattern": "height: 100v;",
              "fixedReplacement": "height: 100vh;",
              "title": "Height Viewport Unit",
              "description": "Viewport height requires 'vh'.",
              "hint": "Use '100vh'.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "bootstrap": {
          "targetHtml": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Modals</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Interactive Modals & Offcanvas</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <div class=\"modal fade show d-block\" tabindex=\"-1\">\n    <div class=\"modal-dialog modal-dialog-centered modal-lg\">\n      <div class=\"modal-content border-0 shadow\">\n        <div class=\"modal-header bg-dark text-white\">\n          <h5 class=\"modal-title\">Production Terminal</h5>\n          <button type=\"button\" class=\"btn-close btn-close-white\" data-bs-dismiss=\"modal\"></button>\n        </div>\n        <div class=\"modal-body\">\n          <p class=\"text-secondary\">Direct container cluster orchestration bridge.</p>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2\" style=\"max-width: 520px;\">\n  <div class=\"card-header bg-transparent border-0 pt-3 px-4 pb-0 d-flex align-items-center justify-content-between\">\n    <span class=\"badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 text-uppercase fw-semibold\" style=\"font-size: 10px; letter-spacing: 0.5px;\">Bootstrap 5 Modals</span>\n    <small class=\"text-secondary fw-medium\">Bootstrap 5 Interactive Modals & Offcanvas</small>\n  </div>\n  <div class=\"card-body p-4\">\n    <div class=\"p-4\">\n  <div class=\"modal fade show display-block\" tabindex=\"-1\">\n    <div class=\"modal-dialog modal-centered modal-large\">\n      <div class=\"modal-content border-none shadow-box\">\n        <div class=\"modal-header bg-dark text-white\">\n          <h5 class=\"modal-title\">Production Terminal</h5>\n          <button type=\"button\" class=\"close btn-close-white\" data-dismiss=\"modal\"></button>\n        </div>\n        <div class=\"modal-body\">\n          <p class=\"text-secondary\">Direct container cluster orchestration bridge.</p>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t41_h1",
              "line": 2,
              "faultyPattern": "display-block",
              "fixedReplacement": "d-block",
              "title": "Bootstrap Display Block Utility",
              "description": "Bootstrap display utility is 'd-block', not 'display-block'.",
              "hint": "Change 'display-block' to 'd-block'.",
              "type": "syntax"
            },
            {
              "id": "t41_h2",
              "line": 3,
              "faultyPattern": "modal-centered modal-large",
              "fixedReplacement": "modal-dialog-centered modal-lg",
              "title": "Bootstrap Modal Dialog Modifiers",
              "description": "Bootstrap modal modifier classes are 'modal-dialog-centered' and 'modal-lg'.",
              "hint": "Use 'modal-dialog-centered modal-lg'.",
              "type": "syntax"
            },
            {
              "id": "t41_h3",
              "line": 4,
              "faultyPattern": "border-none shadow-box",
              "fixedReplacement": "border-0 shadow",
              "title": "Bootstrap Border and Shadow Utilities",
              "description": "Use 'border-0' and 'shadow'.",
              "hint": "Change to 'border-0 shadow'.",
              "type": "syntax"
            },
            {
              "id": "t41_h4",
              "line": 7,
              "faultyPattern": "class=\"close btn-close-white\" data-dismiss=\"modal\"",
              "fixedReplacement": "class=\"btn-close btn-close-white\" data-bs-dismiss=\"modal\"",
              "title": "Bootstrap 5 Close Button",
              "description": "Use 'class=\"btn-close btn-close-white\" data-bs-dismiss=\"modal\"'.",
              "hint": "Update to 'btn-close' and 'data-bs-dismiss'.",
              "type": "syntax"
            }
          ]
        },
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6f42c1; text-transform: uppercase; letter-spacing: 0.05em; background: #6f42c115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6f42c130;\">Bootstrap 5 Modals</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Interactive Modals & Offcanvas</span>\n  </div>\n  <div style=\"padding: 24px; font-family: sans-serif; position: relative; min-height: 260px;\">\n  <div style=\"max-width: 600px; margin: 0 auto; background: #fff; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); overflow: hidden;\">\n    <div style=\"background: #212529; color: #fff; padding: 16px 20px; display: flex; justify-content: space-between; align-items: center;\">\n      <h5 style=\"margin: 0; font-size: 18px;\">Production Terminal</h5>\n      <button style=\"background: transparent; border: none; color: #fff; font-size: 20px; cursor: pointer;\">×</button>\n    </div>\n    <div style=\"padding: 24px;\">\n      <p style=\"margin: 0; color: #6c757d;\">Direct container cluster orchestration bridge.</p>\n    </div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6f42c1; text-transform: uppercase; letter-spacing: 0.05em; background: #6f42c115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6f42c130;\">Bootstrap 5 Modals</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Bootstrap 5 Interactive Modals & Offcanvas</span>\n  </div>\n  <div style=\"padding: 24px; font-family: sans-serif; position: relative; min-height: 260;\">\n  <div style=\"max-width: 600; margin: 0 auto; background: #fff; border-radius: 8; box-shadow: 0 10px 25px rgba(0,0,0,0.2); overflow: hidden;\">\n    <div style=\"background: #212529; color: #fff; padding: 16 20; display: flex; justify-content: space-between; align-items: center;\">\n      <h5 style=\"margin: 0; font-size: 18px;\">Production Terminal</h5>\n      <button style=\"background: transparent; border: none; color: #fff; font-size: 20px; cursor: pointer;\">×</button>\n    </div>\n    <div style=\"padding: 24px;\">\n      <p style=\"margin: 0; color: #6c757d;\">Direct container cluster orchestration bridge.</p>\n    </div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t41_in_h1",
              "line": 1,
              "faultyPattern": "min-height: 260;",
              "fixedReplacement": "min-height: 260px;",
              "title": "Min-Height Unit",
              "description": "Add 'px' to min-height.",
              "hint": "Use '260px'.",
              "type": "syntax"
            },
            {
              "id": "t41_in_h2",
              "line": 2,
              "faultyPattern": "max-width: 600;",
              "fixedReplacement": "max-width: 600px;",
              "title": "Max-Width Unit",
              "description": "Add 'px' to max-width.",
              "hint": "Use '600px'.",
              "type": "syntax"
            },
            {
              "id": "t41_in_h3",
              "line": 2,
              "faultyPattern": "border-radius: 8;",
              "fixedReplacement": "border-radius: 8px;",
              "title": "Border Radius Unit",
              "description": "Add 'px' to border-radius.",
              "hint": "Use '8px'.",
              "type": "syntax"
            },
            {
              "id": "t41_in_h4",
              "line": 3,
              "faultyPattern": "padding: 16 20;",
              "fixedReplacement": "padding: 16px 20px;",
              "title": "Header Padding Unit",
              "description": "Add 'px' to padding.",
              "hint": "Use '16px 20px'.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  }
];
