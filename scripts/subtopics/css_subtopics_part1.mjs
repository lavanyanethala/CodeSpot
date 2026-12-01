// CSS Track Part 1: Subtopics 13 to 23 (Pinterest-Grade UI Templates)
export const cssSubtopicsPart1 = [
  {
    "id": 13,
    "title": "13. CSS Selectors & Specificity",
    "category": "CSS",
    "description": "Element, class, ID selectors, grouping, attribute selectors, and specificity hierarchy rules.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<style>\n  .card-highlight {\n    color: #0284c7;\n    font-weight: bold;\n  }\n  #hero-title {\n    text-transform: uppercase;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.1); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.2);\">CSS Selectors</span>\n    <span style=\"font-size: 11px; color: #10b981; font-weight: 600; display: flex; align-items: center; gap: 4px;\">● Verified Specimen</span>\n  </div>\n  <div style=\"display: flex; align-items: center; gap: 14px; margin-bottom: 16px;\">\n    <div style=\"width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #0284c7, #6366f1); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 18px;\">FE</div>\n    <div>\n      <div id=\"hero-title\" class=\"card-highlight\" style=\"font-size: 17px; margin: 0;\">Frontend Developer Architecture</div>\n      <div style=\"font-size: 12px; color: #64748b; margin-top: 2px;\">Senior UI Engineering Candidate • Dribbble Verified</div>\n    </div>\n  </div>\n  <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 10px; background: #f8fafc; padding: 12px 14px; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 12px;\">\n    <div><span style=\"color: #64748b;\">Interview Match:</span> <strong style=\"color: #0f172a;\">98.4%</strong></div>\n    <div><span style=\"color: #64748b;\">Status:</span> <strong style=\"color: #10b981;\">Ready to Deploy</strong></div>\n  </div>\n</div>",
          "faultyCode": "<style>\n  card-highlight {\n    color: #0284c7;\n    font-weight: bold;\n  }\n  hero-title {\n    text-transform: uppercase;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.1); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.2);\">CSS Selectors</span>\n    <span style=\"font-size: 11px; color: #10b981; font-weight: 600; display: flex; align-items: center; gap: 4px;\">● Verified Specimen</span>\n  </div>\n  <div style=\"display: flex; align-items: center; gap: 14px; margin-bottom: 16px;\">\n    <div style=\"width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #0284c7, #6366f1); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 18px;\">FE</div>\n    <div>\n      <div id=\"hero-title\" class=\"card-highlight\" style=\"font-size: 17px; margin: 0;\">Frontend Developer Architecture</div>\n      <div style=\"font-size: 12px; color: #64748b; margin-top: 2px;\">Senior UI Engineering Candidate • Dribbble Verified</div>\n    </div>\n  </div>\n  <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 10px; background: #f8fafc; padding: 12px 14px; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 12px;\">\n    <div><span style=\"color: #64748b;\">Interview Match:</span> <strong style=\"color: #0f172a;\">98.4%</strong></div>\n    <div><span style=\"color: #64748b;\">Status:</span> <strong style=\"color: #10b981;\">Ready to Deploy</strong></div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t13_s1",
              "line": 2,
              "faultyPattern": "card-highlight {",
              "fixedReplacement": ".card-highlight {",
              "title": "Class Selector Requires Leading Dot",
              "description": "Class selectors in CSS must begin with a period ('.'). Without a dot, 'card-highlight' is treated as an unknown HTML element selector.",
              "hint": "Add a period before 'card-highlight'.",
              "type": "syntax"
            },
            {
              "id": "t13_s2",
              "line": 6,
              "faultyPattern": "hero-title {",
              "fixedReplacement": "#hero-title {",
              "title": "ID Selector Requires Leading Hash",
              "description": "ID selectors in CSS must begin with a hash character ('#').",
              "hint": "Add '#' before 'hero-title'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Selectors</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"p-4 font-sans text-sky-600 font-bold uppercase\">\n  Frontend Developer Architecture\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Selectors</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"p-4 font-sans color-sky-600 weight-bold uppercase\">\n  Frontend Developer Architecture\n</div>\n</div>",
          "errors": [
            {
              "id": "t13_st1",
              "line": 1,
              "faultyPattern": "color-sky-600",
              "fixedReplacement": "text-sky-600",
              "title": "Tailwind Text Color Utility",
              "description": "Tailwind sets text color using 'text-{color}-{shade}', not 'color-*'.",
              "hint": "Change 'color-sky-600' to 'text-sky-600'.",
              "type": "syntax"
            },
            {
              "id": "t13_st2",
              "line": 1,
              "faultyPattern": "weight-bold",
              "fixedReplacement": "font-bold",
              "title": "Tailwind Font Weight Utility",
              "description": "Tailwind font weights use the 'font-{weight}' prefix (e.g. font-bold, font-semibold), not 'weight-*'.",
              "hint": "Change 'weight-bold' to 'font-bold'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<style>\n  [data-status=\"active\"] {\n    background: #ecfdf5;\n    border: 2px solid #10b981;\n  }\n  h2, p {\n    margin: 0;\n    padding: 8px;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">CSS Selectors</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Selectors & Specificity</span>\n  </div>\n  <div data-status=\"active\" style=\"padding: 16px; font-family: sans-serif; border-radius: 8px;\">\n  <h2>Account Verified</h2>\n  <p>User credentials confirmed.</p>\n</div>\n</div>",
          "faultyCode": "<style>\n  data-status=\"active\" {\n    background: #ecfdf5;\n    border: 2px solid #10b981;\n  }\n  h2 and p {\n    margin: 0;\n    padding: 8px;\n  }\n  div .alert-box {\n    opacity: 0.9;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">CSS Selectors</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Selectors & Specificity</span>\n  </div>\n  <div data-status=\"active\" style=\"padding: 16px; font-family: sans-serif; border-radius: 8px;\">\n  <h2>Account Verified</h2>\n  <p>User credentials confirmed.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t13_m1",
              "line": 2,
              "faultyPattern": "data-status=\"active\" {",
              "fixedReplacement": "[data-status=\"active\"] {",
              "title": "Attribute Selectors Require Square Brackets",
              "description": "CSS attribute selectors must be enclosed in square brackets e.g. [attribute=\"value\"].",
              "hint": "Wrap 'data-status=\"active\"' in square brackets [].",
              "type": "syntax"
            },
            {
              "id": "t13_m2",
              "line": 6,
              "faultyPattern": "h2 and p {",
              "fixedReplacement": "h2, p {",
              "title": "Selector Grouping Uses Commas",
              "description": "Multiple selectors sharing rules are grouped with commas (','). 'and' is invalid CSS selector syntax.",
              "hint": "Replace 'and' with a comma ','.",
              "type": "syntax"
            },
            {
              "id": "t13_m3",
              "line": 10,
              "faultyPattern": "div .alert-box {",
              "fixedReplacement": "div.alert-box {",
              "title": "Compound vs Descendant Selector",
              "description": "To target a div that has the class alert-box, omit the space. A space indicates an alert-box child inside the div.",
              "hint": "Remove space between 'div' and '.alert-box'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Selectors</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"p-4 font-sans rounded-lg bg-emerald-50 border-2 border-emerald-500\">\n  <h2 class=\"m-0 p-2 text-xl font-bold text-emerald-900\">Account Verified</h2>\n  <p class=\"m-0 p-2 text-sm text-emerald-700\">User credentials confirmed.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Selectors</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"p-4 font-sans rounded-lg bg-color-emerald-50 border-size-2 border-emerald-500\">\n  <h2 class=\"m-0 p-2 text-xl weight-bold text-emerald-900\">Account Verified</h2>\n  <p class=\"m-0 p-2 text-sm text-emerald-700\">User credentials confirmed.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t13_mt1",
              "line": 1,
              "faultyPattern": "bg-color-emerald-50",
              "fixedReplacement": "bg-emerald-50",
              "title": "Tailwind Background Color Utility",
              "description": "Tailwind background colors are 'bg-{color}', not 'bg-color-*'.",
              "hint": "Change 'bg-color-emerald-50' to 'bg-emerald-50'.",
              "type": "syntax"
            },
            {
              "id": "t13_mt2",
              "line": 1,
              "faultyPattern": "border-size-2",
              "fixedReplacement": "border-2",
              "title": "Tailwind Border Width Utility",
              "description": "Tailwind sets border widths with 'border-{width}', not 'border-size-*'.",
              "hint": "Change 'border-size-2' to 'border-2'.",
              "type": "syntax"
            },
            {
              "id": "t13_mt3",
              "line": 2,
              "faultyPattern": "weight-bold",
              "fixedReplacement": "font-bold",
              "title": "Tailwind Font Weight Utility",
              "description": "Tailwind font weight uses 'font-bold'.",
              "hint": "Change 'weight-bold' to 'font-bold'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<style>\n  div.panel > p:first-of-type {\n    color: #4338ca;\n    font-size: 18px;\n    font-weight: 600;\n  }\n  a[target=\"_blank\"]::after {\n    content: \" ↗\";\n    font-size: 14px;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">CSS Selectors</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"panel\" style=\"font-family: sans-serif; padding: 24px; border: 1px solid #c7d2fe; border-radius: 8px;\">\n  <p>Primary announcement article.</p>\n  <a href=\"https://fahh.dev\" target=\"_blank\" style=\"color: #4f46e5; text-decoration: none;\">Documentation</a>\n</div>\n</div>",
          "faultyCode": "<style>\n  div.panel -> p:first-of-type {\n    color: #4338ca;\n    font-size: 18;\n    font-weight: 600;\n  }\n  a[target=\"_blank\"]:after {\n    text: \" ↗\";\n    font-size: 14px;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">CSS Selectors</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"panel\" style=\"font-family: sans-serif; padding: 24px; border: 1px solid #c7d2fe; border-radius: 8px;\">\n  <p>Primary announcement article.</p>\n  <a href=\"https://fahh.dev\" target=\"_blank\" style=\"color: #4f46e5; text-decoration: none;\">Documentation</a>\n</div>\n</div>",
          "errors": [
            {
              "id": "t13_h1",
              "line": 2,
              "faultyPattern": "div.panel -> p:first-of-type",
              "fixedReplacement": "div.panel > p:first-of-type",
              "title": "Direct Child Combinator is '>'",
              "description": "The direct child combinator in CSS is '>' (not '->').",
              "hint": "Replace '->' with '>'.",
              "type": "syntax"
            },
            {
              "id": "t13_h2",
              "line": 4,
              "faultyPattern": "font-size: 18;",
              "fixedReplacement": "font-size: 18px;",
              "title": "Missing Measurement Unit on Font Size",
              "description": "In CSS, non-zero lengths must specify an explicit unit (e.g. '18px'). A bare number is invalid.",
              "hint": "Add 'px' to 18.",
              "type": "syntax"
            },
            {
              "id": "t13_h3",
              "line": 7,
              "faultyPattern": "a[target=\"_blank\"]:after",
              "fixedReplacement": "a[target=\"_blank\"]::after",
              "title": "Pseudo-Element Double Colon Syntax",
              "description": "Modern CSS3 pseudo-elements use a double colon ('::after') to distinguish them from pseudo-classes.",
              "hint": "Use double colon '::after'.",
              "type": "syntax"
            },
            {
              "id": "t13_h4",
              "line": 8,
              "faultyPattern": "text: \" ↗\";",
              "fixedReplacement": "content: \" ↗\";",
              "title": "Generated Content Uses 'content'",
              "description": "Pseudo-elements generate visible content via the 'content' property, not 'text'.",
              "hint": "Change 'text:' to 'content:'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Selectors</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"p-6 font-sans border border-indigo-200 rounded-lg\">\n  <p class=\"text-indigo-700 text-lg font-semibold first:mt-0\">Primary announcement article.</p>\n  <a href=\"https://fahh.dev\" target=\"_blank\" class=\"text-indigo-600 no-underline after:content-['_↗'] after:text-sm\">Documentation</a>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Selectors</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Selectors & Specificity</span>\n  </div>\n  <div class=\"p-6 font-sans border border-indigo-200 rounded-lg\">\n  <p class=\"text-indigo-700 font-size-18 font-semibold first:mt-0\">Primary announcement article.</p>\n  <a href=\"https://fahh.dev\" target=\"_blank\" class=\"text-indigo-600 no-decoration after:text-['_↗'] after:text-sm\">Documentation</a>\n  <span class=\"custom-badge-pill\">Internal</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t13_ht1",
              "line": 2,
              "faultyPattern": "font-size-18",
              "fixedReplacement": "text-lg",
              "title": "Tailwind Font Size Utility",
              "description": "Tailwind uses 'text-{size}' (e.g. text-lg, text-xl) for font sizes, not 'font-size-*'.",
              "hint": "Replace 'font-size-18' with 'text-lg'.",
              "type": "syntax"
            },
            {
              "id": "t13_ht2",
              "line": 3,
              "faultyPattern": "no-decoration",
              "fixedReplacement": "no-underline",
              "title": "Tailwind Text Decoration Utility",
              "description": "Tailwind removes link underlines with 'no-underline', not 'no-decoration'.",
              "hint": "Change 'no-decoration' to 'no-underline'.",
              "type": "syntax"
            },
            {
              "id": "t13_ht3",
              "line": 3,
              "faultyPattern": "after:text-['_↗']",
              "fixedReplacement": "after:content-['_↗']",
              "title": "Tailwind Pseudo-Element Content Utility",
              "description": "Tailwind sets generated pseudo-element text via 'after:content-[...]', not 'after:text-'.",
              "hint": "Use 'after:content-['_↗']'.",
              "type": "syntax"
            },
            {
              "id": "t13_ht4",
              "line": 4,
              "faultyPattern": "custom-badge-pill",
              "fixedReplacement": "inline-block px-2 py-0.5 rounded-full text-xs bg-indigo-100 text-indigo-700 font-medium",
              "title": "Invalid Arbitrary Class",
              "description": "Use utility classes for badge layout instead of non-existent custom class.",
              "hint": "Use standard Tailwind badge utilities.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 14,
    "title": "14. CSS Typography & Text Properties",
    "category": "CSS",
    "description": "Font-family, font-weight, line-height, letter-spacing, text-align, text-decoration, and text-transform.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">Typography Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Typography & Text Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <h2 style=\"text-align: center; font-weight: 700; text-transform: uppercase;\">Executive Summary</h2>\n  <p style=\"line-height: 1.6; letter-spacing: 0.5px;\">Precision typography enhances reader engagement and legibility.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">Typography Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Typography & Text Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <h2 style=\"align: center; font-weight: 700px; text-transform: uppercase;\">Executive Summary</h2>\n  <p style=\"line-height: 1.6; letter-spacing: 0.5px;\">Precision typography enhances reader engagement and legibility.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t14_s1",
              "line": 2,
              "faultyPattern": "align: center;",
              "fixedReplacement": "text-align: center;",
              "title": "Text Alignment Property is 'text-align'",
              "description": "CSS text alignment must use 'text-align'. 'align' is an obsolete HTML attribute, not valid CSS.",
              "hint": "Change 'align: center;' to 'text-align: center;'.",
              "type": "syntax"
            },
            {
              "id": "t14_s2",
              "line": 2,
              "faultyPattern": "font-weight: 700px;",
              "fixedReplacement": "font-weight: 700;",
              "title": "Font-Weight is Unitless",
              "description": "Font-weight values in CSS (100 to 900) are unitless numeric values. Adding 'px' is a syntax error.",
              "hint": "Remove 'px' from '700px'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Typography Specimen</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Typography & Text Properties</span>\n  </div>\n  <div class=\"p-4 font-sans text-center\">\n  <h2 class=\"font-bold uppercase tracking-wider text-2xl\">Executive Summary</h2>\n  <p class=\"leading-relaxed tracking-normal\">Precision typography enhances reader engagement.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Typography Specimen</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Typography & Text Properties</span>\n  </div>\n  <div class=\"p-4 font-sans text-align-center\">\n  <h2 class=\"weight-bold uppercase tracking-wider text-2xl\">Executive Summary</h2>\n  <p class=\"leading-relaxed tracking-normal\">Precision typography enhances reader engagement.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t14_st1",
              "line": 1,
              "faultyPattern": "text-align-center",
              "fixedReplacement": "text-center",
              "title": "Tailwind Text Alignment Utility",
              "description": "Tailwind centers text with 'text-center', not 'text-align-center'.",
              "hint": "Change 'text-align-center' to 'text-center'.",
              "type": "syntax"
            },
            {
              "id": "t14_st2",
              "line": 2,
              "faultyPattern": "weight-bold",
              "fixedReplacement": "font-bold",
              "title": "Tailwind Font Weight Utility",
              "description": "Tailwind font weight uses 'font-bold', not 'weight-bold'.",
              "hint": "Change 'weight-bold' to 'font-bold'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">Typography Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Typography & Text Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px; max-width: 600px;\">\n  <p style=\"text-decoration: underline; text-underline-offset: 4px; text-transform: capitalize;\">quarterly metrics review</p>\n  <p style=\"white-space: pre-wrap; word-break: break-word;\">Long technical strings and preserve spacing behavior.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">Typography Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Typography & Text Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px; max-width: 600px;\">\n  <p style=\"text-style: underline; underline-offset: 4px; capitalize: true;\">quarterly metrics review</p>\n  <p style=\"white-space: pre-wrap; word-break: break-word;\">Long technical strings and preserve spacing behavior.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t14_m1",
              "line": 2,
              "faultyPattern": "text-style: underline;",
              "fixedReplacement": "text-decoration: underline;",
              "title": "Text Underline is 'text-decoration'",
              "description": "Underlining text in CSS requires the 'text-decoration' property, not 'text-style'.",
              "hint": "Change 'text-style:' to 'text-decoration:'.",
              "type": "syntax"
            },
            {
              "id": "t14_m2",
              "line": 2,
              "faultyPattern": "underline-offset: 4px;",
              "fixedReplacement": "text-underline-offset: 4px;",
              "title": "Underline Offset Property Name",
              "description": "The CSS property to adjust underline distance is 'text-underline-offset'.",
              "hint": "Prefix with 'text-': 'text-underline-offset: 4px;'.",
              "type": "syntax"
            },
            {
              "id": "t14_m3",
              "line": 2,
              "faultyPattern": "capitalize: true;",
              "fixedReplacement": "text-transform: capitalize;",
              "title": "Capitalization is 'text-transform'",
              "description": "Title casing text is applied with 'text-transform: capitalize', not 'capitalize: true'.",
              "hint": "Use 'text-transform: capitalize;'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Typography Specimen</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Typography & Text Properties</span>\n  </div>\n  <div class=\"p-5 font-sans max-w-xl\">\n  <p class=\"underline underline-offset-4 capitalize text-indigo-900 font-semibold\">quarterly metrics review</p>\n  <p class=\"whitespace-pre-wrap break-words text-slate-600\">Long technical strings and preserve spacing behavior.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Typography Specimen</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Typography & Text Properties</span>\n  </div>\n  <div class=\"p-5 font-sans max-w-xl\">\n  <p class=\"text-underline offset-4 text-capitalize text-indigo-900 font-semibold\">quarterly metrics review</p>\n  <p class=\"whitespace-pre-wrap break-words text-slate-600\">Long technical strings and preserve spacing behavior.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t14_mt1",
              "line": 2,
              "faultyPattern": "text-underline",
              "fixedReplacement": "underline",
              "title": "Tailwind Underline Utility",
              "description": "Tailwind underlines text with the utility 'underline', not 'text-underline'.",
              "hint": "Change 'text-underline' to 'underline'.",
              "type": "syntax"
            },
            {
              "id": "t14_mt2",
              "line": 2,
              "faultyPattern": "offset-4",
              "fixedReplacement": "underline-offset-4",
              "title": "Tailwind Underline Offset Utility",
              "description": "Tailwind sets underline offset with 'underline-offset-{size}', not 'offset-*'.",
              "hint": "Change 'offset-4' to 'underline-offset-4'.",
              "type": "syntax"
            },
            {
              "id": "t14_mt3",
              "line": 2,
              "faultyPattern": "text-capitalize",
              "fixedReplacement": "capitalize",
              "title": "Tailwind Capitalize Utility",
              "description": "Tailwind text transform for capitalize is 'capitalize', not 'text-capitalize'.",
              "hint": "Change 'text-capitalize' to 'capitalize'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">Typography Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Typography & Text Properties</span>\n  </div>\n  <article style=\"font-family: sans-serif; padding: 24px; max-width: 650px;\">\n  <h1 style=\"font-size: 2rem; line-height: 1.2; letter-spacing: -0.02em; font-variant: small-caps;\">High-Yield Design Systems</h1>\n  <p style=\"text-indent: 24px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;\">Typography must maintain structural rhythm across fluid viewport widths.</p>\n  <p style=\"font-style: italic; text-decoration: line-through 2px #ef4444;\">Outdated typographic anti-patterns.</p>\n</article>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">Typography Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Typography & Text Properties</span>\n  </div>\n  <article style=\"font-family: sans-serif; padding: 24px; max-width: 650px;\">\n  <h1 style=\"font-size: 2rem; line-spacing: 1.2; letter-spacing: -0.02; small-caps: on;\">High-Yield Design Systems</h1>\n  <p style=\"indent: 24px; text-ellipsis: true; overflow: hidden; white-space: nowrap;\">Typography must maintain structural rhythm across fluid viewport widths.</p>\n  <p style=\"font-style: italic; text-decoration: line-through 2px #ef4444;\">Outdated typographic anti-patterns.</p>\n</article>\n</div>",
          "errors": [
            {
              "id": "t14_h1",
              "line": 2,
              "faultyPattern": "line-spacing: 1.2;",
              "fixedReplacement": "line-height: 1.2;",
              "title": "Line Height Property is 'line-height'",
              "description": "Leading in CSS is controlled via 'line-height', not 'line-spacing'.",
              "hint": "Change 'line-spacing' to 'line-height'.",
              "type": "syntax"
            },
            {
              "id": "t14_h2",
              "line": 2,
              "faultyPattern": "letter-spacing: -0.02; small-caps: on;",
              "fixedReplacement": "letter-spacing: -0.02em; font-variant: small-caps;",
              "title": "Letter-Spacing Unit and Small-Caps Syntax",
              "description": "Non-zero letter-spacing requires a length unit (e.g. em), and small-caps uses 'font-variant: small-caps'.",
              "hint": "Add 'em' to -0.02 and use 'font-variant: small-caps;'.",
              "type": "syntax"
            },
            {
              "id": "t14_h3",
              "line": 3,
              "faultyPattern": "indent: 24px;",
              "fixedReplacement": "text-indent: 24px;",
              "title": "First Line Indentation is 'text-indent'",
              "description": "Indenting paragraphs requires 'text-indent', not 'indent'.",
              "hint": "Change 'indent:' to 'text-indent:'.",
              "type": "syntax"
            },
            {
              "id": "t14_h4",
              "line": 3,
              "faultyPattern": "text-ellipsis: true;",
              "fixedReplacement": "text-overflow: ellipsis;",
              "title": "Text Ellipsis Uses 'text-overflow: ellipsis'",
              "description": "Truncating text with an ellipsis requires the property 'text-overflow: ellipsis'.",
              "hint": "Replace 'text-ellipsis: true;' with 'text-overflow: ellipsis;'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Typography Specimen</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Typography & Text Properties</span>\n  </div>\n  <article class=\"p-6 font-sans max-w-2xl\">\n  <h1 class=\"text-3xl leading-tight tracking-tighter\">High-Yield Design Systems</h1>\n  <p class=\"truncate indent-6\">Typography must maintain structural rhythm across fluid viewport widths.</p>\n  <p class=\"italic line-through decoration-red-500 decoration-2\">Outdated typographic anti-patterns.</p>\n</article>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Typography Specimen</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Typography & Text Properties</span>\n  </div>\n  <article class=\"p-6 font-sans max-w-2xl\">\n  <h1 class=\"text-3xl line-height-tight tracking-tighter\">High-Yield Design Systems</h1>\n  <p class=\"text-truncate text-indent-6\">Typography must maintain structural rhythm across fluid viewport widths.</p>\n  <p class=\"italic strikethrough decoration-red-500 decoration-2\">Outdated typographic anti-patterns.</p>\n</article>\n</div>",
          "errors": [
            {
              "id": "t14_ht1",
              "line": 2,
              "faultyPattern": "line-height-tight",
              "fixedReplacement": "leading-tight",
              "title": "Tailwind Line Height Utility",
              "description": "Tailwind line height uses 'leading-{size}', not 'line-height-*'.",
              "hint": "Change 'line-height-tight' to 'leading-tight'.",
              "type": "syntax"
            },
            {
              "id": "t14_ht2",
              "line": 3,
              "faultyPattern": "text-truncate",
              "fixedReplacement": "truncate",
              "title": "Tailwind Truncate Utility",
              "description": "Tailwind text truncation is 'truncate', not 'text-truncate'.",
              "hint": "Change 'text-truncate' to 'truncate'.",
              "type": "syntax"
            },
            {
              "id": "t14_ht3",
              "line": 3,
              "faultyPattern": "text-indent-6",
              "fixedReplacement": "indent-6",
              "title": "Tailwind Indent Utility",
              "description": "Tailwind paragraph indentation is 'indent-6', not 'text-indent-6'.",
              "hint": "Change 'text-indent-6' to 'indent-6'.",
              "type": "syntax"
            },
            {
              "id": "t14_ht4",
              "line": 4,
              "faultyPattern": "strikethrough",
              "fixedReplacement": "line-through",
              "title": "Tailwind Strike Utility",
              "description": "Tailwind uses 'line-through' for strikethrough decoration, not 'strikethrough'.",
              "hint": "Change 'strikethrough' to 'line-through'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 15,
    "title": "15. CSS Box Model & box-sizing",
    "category": "CSS",
    "description": "Content, padding, border, margin, margin collapsing, and box-sizing: border-box vs content-box.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Box Model Inspector</span>\n    <span style=\"font-size: 11px; color: #64748b; font-weight: 600;\">Google DevTools Spec</span>\n  </div>\n  <div style=\"box-sizing: border-box; width: 250px; padding: 20px; border: 5px solid #0284c7; background: #e0f2fe; font-family: sans-serif; border-radius: 12px; margin: 0 auto;\">\n    <div style=\"font-weight: 800; font-size: 13px; color: #0369a1; text-transform: uppercase; margin-bottom: 4px;\">Dimension Metric</div>\n    <p style=\"margin: 0; font-size: 12px; color: #0c4a6e; line-height: 1.4;\">Total element width stays exactly 250px with border-box.</p>\n    <div style=\"margin-top: 10px; font-size: 10px; font-family: monospace; color: #0284c7; font-weight: bold;\">Width: 250px • Padding: 20px • Border: 5px</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Box Model Inspector</span>\n    <span style=\"font-size: 11px; color: #64748b; font-weight: 600;\">Google DevTools Spec</span>\n  </div>\n  <div style=\"box-sizing: content-box; width: 250px; padding: 20px; border: 5 solid #0284c7; background: #e0f2fe; font-family: sans-serif; border-radius: 12px; margin: 0 auto;\">\n    <div style=\"font-weight: 800; font-size: 13px; color: #0369a1; text-transform: uppercase; margin-bottom: 4px;\">Dimension Metric</div>\n    <p style=\"margin: 0; font-size: 12px; color: #0c4a6e; line-height: 1.4;\">Total element width stays exactly 250px with border-box.</p>\n    <div style=\"margin-top: 10px; font-size: 10px; font-family: monospace; color: #0284c7; font-weight: bold;\">Width: 250px • Padding: 20px • Border: 5px</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t15_s1",
              "line": 1,
              "faultyPattern": "box-sizing: content-box;",
              "fixedReplacement": "box-sizing: border-box;",
              "title": "Container Sizing Overflow Bug",
              "description": "With 'box-sizing: content-box', padding (40px) and border (10px) add to width (250px), causing the element to expand to 300px and overflow.",
              "hint": "Change 'box-sizing: content-box;' to 'box-sizing: border-box;'.",
              "type": "layout"
            },
            {
              "id": "t15_s2",
              "line": 1,
              "faultyPattern": "border: 5 solid #0284c7;",
              "fixedReplacement": "border: 5px solid #0284c7;",
              "title": "Border Width Requires Unit",
              "description": "Length values in CSS must specify units e.g. 5px.",
              "hint": "Change '5 solid' to '5px solid'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Box Model Inspector</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Box Model & box-sizing</span>\n  </div>\n  <div class=\"box-border w-64 p-5 border-4 border-sky-600 bg-sky-100 font-sans\">\n  <p class=\"m-0 text-sm text-sky-900\">Total element width stays exactly 256px.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Box Model Inspector</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Box Model & box-sizing</span>\n  </div>\n  <div class=\"box-content w-64 p-5 border-4 border-sky-600 bg-sky-100 font-sans\">\n  <p class=\"margin-0 text-sm text-sky-900\">Total element width stays exactly 256px.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t15_st1",
              "line": 1,
              "faultyPattern": "box-content",
              "fixedReplacement": "box-border",
              "title": "Tailwind Box-Sizing Utility",
              "description": "Tailwind uses 'box-border' to constrain dimensions to include padding and borders.",
              "hint": "Replace 'box-content' with 'box-border'.",
              "type": "layout"
            },
            {
              "id": "t15_st2",
              "line": 2,
              "faultyPattern": "margin-0",
              "fixedReplacement": "m-0",
              "title": "Tailwind Margin Utility",
              "description": "Tailwind margin shorthand is 'm-0', not 'margin-0'.",
              "hint": "Change 'margin-0' to 'm-0'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Box Model Inspector</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Box Model & box-sizing</span>\n  </div>\n  <div style=\"max-width: 400px; font-family: sans-serif;\">\n  <div style=\"box-sizing: border-box; width: 100%; padding: 16px; border: 2px solid #64748b; margin-bottom: 24px;\">\n    Box A\n  </div>\n  <div style=\"margin-top: 12px; padding: 16px; background: #f1f5f9; border-radius: 6px;\">\n    Box B with collapsed margins.\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Box Model Inspector</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Box Model & box-sizing</span>\n  </div>\n  <div style=\"max-width: 400px; font-family: sans-serif;\">\n  <div style=\"box-model: border-box; width: 100%; padding: 16; border: 2 solid #64748b; margin-bottom: 24px;\">\n    Box A\n  </div>\n  <div style=\"margin-top: 12px; padding: 16px; background: #f1f5f9; border-radius: 6px;\">\n    Box B with collapsed margins.\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t15_m1",
              "line": 2,
              "faultyPattern": "box-model: border-box;",
              "fixedReplacement": "box-sizing: border-box;",
              "title": "Property Name is 'box-sizing'",
              "description": "The CSS property governing box calculations is 'box-sizing', not 'box-model'.",
              "hint": "Change 'box-model' to 'box-sizing'.",
              "type": "syntax"
            },
            {
              "id": "t15_m2",
              "line": 2,
              "faultyPattern": "padding: 16;",
              "fixedReplacement": "padding: 16px;",
              "title": "Missing Unit on Padding",
              "description": "CSS length properties require units. 'padding: 16' without 'px' is dropped by the browser.",
              "hint": "Add 'px' to 16.",
              "type": "syntax"
            },
            {
              "id": "t15_m3",
              "line": 2,
              "faultyPattern": "border: 2 solid #64748b;",
              "fixedReplacement": "border: 2px solid #64748b;",
              "title": "Missing Unit on Border Width",
              "description": "Border shorthand requires a valid length unit on border width (e.g. 2px).",
              "hint": "Change '2 solid' to '2px solid'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Box Model Inspector</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Box Model & box-sizing</span>\n  </div>\n  <div class=\"max-w-md font-sans\">\n  <div class=\"box-border w-full p-4 border-2 border-slate-500 mb-6\">\n    Box A\n  </div>\n  <div class=\"mt-3 p-4 bg-slate-100 rounded-md\">\n    Box B with collapsed margins.\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Box Model Inspector</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Box Model & box-sizing</span>\n  </div>\n  <div class=\"max-w-md font-sans\">\n  <div class=\"sizing-border w-full padding-4 border-width-2 border-slate-500 mb-6\">\n    Box A\n  </div>\n  <div class=\"mt-3 p-4 bg-slate-100 rounded-md\">\n    Box B with collapsed margins.\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t15_mt1",
              "line": 2,
              "faultyPattern": "sizing-border",
              "fixedReplacement": "box-border",
              "title": "Tailwind Box-Border Utility",
              "description": "Tailwind uses 'box-border', not 'sizing-border'.",
              "hint": "Change 'sizing-border' to 'box-border'.",
              "type": "syntax"
            },
            {
              "id": "t15_mt2",
              "line": 2,
              "faultyPattern": "padding-4",
              "fixedReplacement": "p-4",
              "title": "Tailwind Padding Shorthand",
              "description": "Tailwind padding shorthand is 'p-4', not 'padding-4'.",
              "hint": "Change 'padding-4' to 'p-4'.",
              "type": "syntax"
            },
            {
              "id": "t15_mt3",
              "line": 2,
              "faultyPattern": "border-width-2",
              "fixedReplacement": "border-2",
              "title": "Tailwind Border Width Utility",
              "description": "Tailwind border width is 'border-2', not 'border-width-2'.",
              "hint": "Change 'border-width-2' to 'border-2'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Box Model Inspector</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Box Model & box-sizing</span>\n  </div>\n  <div style=\"display: flex; gap: 16px; font-family: sans-serif; max-width: 600px;\">\n  <div style=\"box-sizing: border-box; flex: 1; padding: 20px; border: 4px solid #3b82f6; outline: 2px dashed #1d4ed8; outline-offset: 4px;\">\n    <h3>Card with Outline</h3>\n    <p style=\"margin: 0; font-size: 14px;\">Outlines do not take up space in the box model calculations.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Box Model Inspector</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Box Model & box-sizing</span>\n  </div>\n  <div style=\"display: flex; gap: 16px; font-family: sans-serif; max-width: 600px;\">\n  <div style=\"box-sizing: content-box; flex: 1; padding: 20; border: 4 solid #3b82f6; outline: 2px dashed #1d4ed8; outline-space: 4px;\">\n    <h3>Card with Outline</h3>\n    <p style=\"margin: 0; font-size: 14px;\">Outlines do not take up space in the box model calculations.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t15_h1",
              "line": 2,
              "faultyPattern": "box-sizing: content-box;",
              "fixedReplacement": "box-sizing: border-box;",
              "title": "Flex Item Sizing Calculation",
              "description": "Use 'box-sizing: border-box' so internal padding does not distort flex item dimensions.",
              "hint": "Change 'content-box' to 'border-box'.",
              "type": "layout"
            },
            {
              "id": "t15_h2",
              "line": 2,
              "faultyPattern": "padding: 20;",
              "fixedReplacement": "padding: 20px;",
              "title": "Missing Unit on Padding",
              "description": "CSS lengths require units (px).",
              "hint": "Add 'px' to 20.",
              "type": "syntax"
            },
            {
              "id": "t15_h3",
              "line": 2,
              "faultyPattern": "border: 4 solid #3b82f6;",
              "fixedReplacement": "border: 4px solid #3b82f6;",
              "title": "Missing Unit on Border Width",
              "description": "Specify '4px' on the border shorthand.",
              "hint": "Add 'px' to 4.",
              "type": "syntax"
            },
            {
              "id": "t15_h4",
              "line": 2,
              "faultyPattern": "outline-space: 4px;",
              "fixedReplacement": "outline-offset: 4px;",
              "title": "Outline Offset Property",
              "description": "The CSS property to space an outline from the border is 'outline-offset', not 'outline-space'.",
              "hint": "Change 'outline-space' to 'outline-offset'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Box Model Inspector</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Box Model & box-sizing</span>\n  </div>\n  <div class=\"flex gap-4 font-sans max-w-xl\">\n  <div class=\"box-border flex-1 p-5 border-4 border-blue-500 outline-dashed outline-2 outline-blue-700 outline-offset-4\">\n    <h3 class=\"font-bold text-lg\">Card with Outline</h3>\n    <p class=\"m-0 text-sm text-slate-600\">Outlines do not take up space in the box model calculations.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Box Model Inspector</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Box Model & box-sizing</span>\n  </div>\n  <div class=\"flex gap-4 font-sans max-w-xl\">\n  <div class=\"box-content flex-1 padding-5 border-width-4 border-blue-500 outline-dashed outline-2 outline-blue-700 offset-outline-4\">\n    <h3 class=\"font-bold text-lg\">Card with Outline</h3>\n    <p class=\"m-0 text-sm text-slate-600\">Outlines do not take up space in the box model calculations.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t15_ht1",
              "line": 2,
              "faultyPattern": "box-content",
              "fixedReplacement": "box-border",
              "title": "Tailwind Box Sizing Utility",
              "description": "Use 'box-border' to constrain flex child dimensions.",
              "hint": "Change 'box-content' to 'box-border'.",
              "type": "layout"
            },
            {
              "id": "t15_ht2",
              "line": 2,
              "faultyPattern": "padding-5",
              "fixedReplacement": "p-5",
              "title": "Tailwind Padding Shorthand",
              "description": "Padding utility is 'p-5', not 'padding-5'.",
              "hint": "Change 'padding-5' to 'p-5'.",
              "type": "syntax"
            },
            {
              "id": "t15_ht3",
              "line": 2,
              "faultyPattern": "border-width-4",
              "fixedReplacement": "border-4",
              "title": "Tailwind Border Width Utility",
              "description": "Border width utility is 'border-4'.",
              "hint": "Change 'border-width-4' to 'border-4'.",
              "type": "syntax"
            },
            {
              "id": "t15_ht4",
              "line": 2,
              "faultyPattern": "offset-outline-4",
              "fixedReplacement": "outline-offset-4",
              "title": "Tailwind Outline Offset Utility",
              "description": "Tailwind outline offset is 'outline-offset-4', not 'offset-outline-4'.",
              "hint": "Change 'offset-outline-4' to 'outline-offset-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 16,
    "title": "16. CSS Display Properties",
    "category": "CSS",
    "description": "Block, inline, inline-block, none, and contents display types.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(99,102,241,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(99,102,241,0.25);\">Pinterest Tags Bar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Display Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 12px; background: #f8fafc; border-radius: 12px;\">\n    <div style=\"margin-bottom: 12px;\">\n      <span style=\"display: inline-block; width: 120px; height: 40px; background: #e0e7ff; color: #4338ca; font-weight: 700; text-align: center; line-height: 40px; border-radius: 8px;\">Badge</span>\n      <span style=\"font-size: 12px; color: #64748b; margin-left: 10px;\">Inline-block preserves dimensions</span>\n    </div>\n    <div style=\"display: block; margin-top: 12px; color: #0f172a; font-weight: 600; padding: 10px 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;\">Block layout row takes full width</div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(99,102,241,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(99,102,241,0.25);\">Pinterest Tags Bar</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Display Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 12px; background: #f8fafc; border-radius: 12px;\">\n    <div style=\"margin-bottom: 12px;\">\n      <span style=\"display: inline; width: 120px; height: 40px; background: #e0e7ff; color: #4338ca; font-weight: 700; text-align: center; line-height: 40px; border-radius: 8px;\">Badge</span>\n      <span style=\"font-size: 12px; color: #64748b; margin-left: 10px;\">Inline-block preserves dimensions</span>\n    </div>\n    <div style=\"display: true; margin-top: 12px; color: #0f172a; font-weight: 600; padding: 10px 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;\">Block layout row takes full width</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t16_s1",
              "line": 2,
              "faultyPattern": "display: inline;",
              "fixedReplacement": "display: inline-block;",
              "title": "Inline Element Ignores Width and Height",
              "description": "Plain inline elements (`display: inline`) cannot have width and height applied. Use `inline-block`.",
              "hint": "Change 'display: inline;' to 'display: inline-block;'.",
              "type": "layout"
            },
            {
              "id": "t16_s2",
              "line": 3,
              "faultyPattern": "display: true;",
              "fixedReplacement": "display: block;",
              "title": "Invalid Display Keyword",
              "description": "'true' is not a valid CSS display property value. Use 'block'.",
              "hint": "Change 'display: true;' to 'display: block;'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Display & Flow</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Display Properties</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <span class=\"inline-block w-28 h-10 bg-indigo-100 text-center leading-10 rounded-md\">Badge</span>\n  <div class=\"block mt-3 text-slate-600\">Block layout row</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Display & Flow</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Display Properties</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <span class=\"inline w-28 h-10 bg-indigo-100 text-center leading-10 rounded-md\">Badge</span>\n  <div class=\"display-block mt-3 text-slate-600\">Block layout row</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t16_st1",
              "line": 2,
              "faultyPattern": "inline w-28",
              "fixedReplacement": "inline-block w-28",
              "title": "Tailwind Inline-Block Utility",
              "description": "To apply width and height to an inline element, use 'inline-block'.",
              "hint": "Change 'inline' to 'inline-block'.",
              "type": "layout"
            },
            {
              "id": "t16_st2",
              "line": 3,
              "faultyPattern": "display-block",
              "fixedReplacement": "block",
              "title": "Tailwind Block Utility",
              "description": "Tailwind display utility is 'block', not 'display-block'.",
              "hint": "Change 'display-block' to 'block'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Display & Flow</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Display Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <div style=\"display: none;\">Confidential Internal Data</div>\n  <div style=\"visibility: hidden; height: 0;\">Preserved Geometry Placeholder</div>\n  <span style=\"display: inline-block; padding: 8px 16px; background: #0284c7; color: #fff; border-radius: 4px;\">Submit Action</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Display & Flow</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Display Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <div style=\"display: hidden;\">Confidential Internal Data</div>\n  <div style=\"visibility: none; height: 0;\">Preserved Geometry Placeholder</div>\n  <span style=\"display: inline; padding: 8px 16px; background: #0284c7; color: #fff; border-radius: 4px;\">Submit Action</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t16_m1",
              "line": 2,
              "faultyPattern": "display: hidden;",
              "fixedReplacement": "display: none;",
              "title": "Display None Syntax",
              "description": "To remove an element completely from the document flow, use 'display: none', not 'display: hidden'.",
              "hint": "Change 'display: hidden;' to 'display: none;'.",
              "type": "syntax"
            },
            {
              "id": "t16_m2",
              "line": 3,
              "faultyPattern": "visibility: none;",
              "fixedReplacement": "visibility: hidden;",
              "title": "Visibility Hidden Syntax",
              "description": "The visibility property accepts 'hidden' or 'visible', not 'none'.",
              "hint": "Change 'visibility: none;' to 'visibility: hidden;'.",
              "type": "syntax"
            },
            {
              "id": "t16_m3",
              "line": 4,
              "faultyPattern": "display: inline;",
              "fixedReplacement": "display: inline-block;",
              "title": "Button Padding Alignment",
              "description": "Vertical padding and dimensions on buttons require 'inline-block'.",
              "hint": "Change 'display: inline;' to 'display: inline-block;'.",
              "type": "layout"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Display & Flow</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Display Properties</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"hidden\">Confidential Internal Data</div>\n  <div class=\"invisible h-0\">Preserved Geometry Placeholder</div>\n  <span class=\"inline-block px-4 py-2 bg-sky-600 text-white rounded\">Submit Action</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Display & Flow</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Display Properties</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"display-none\">Confidential Internal Data</div>\n  <div class=\"display-invisible h-0\">Preserved Geometry Placeholder</div>\n  <span class=\"inline px-4 py-2 bg-sky-600 text-white rounded\">Submit Action</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t16_mt1",
              "line": 2,
              "faultyPattern": "display-none",
              "fixedReplacement": "hidden",
              "title": "Tailwind Hidden Utility",
              "description": "Tailwind uses 'hidden' for display: none.",
              "hint": "Change 'display-none' to 'hidden'.",
              "type": "syntax"
            },
            {
              "id": "t16_mt2",
              "line": 3,
              "faultyPattern": "display-invisible",
              "fixedReplacement": "invisible",
              "title": "Tailwind Invisible Utility",
              "description": "Tailwind uses 'invisible' for visibility: hidden.",
              "hint": "Change 'display-invisible' to 'invisible'.",
              "type": "syntax"
            },
            {
              "id": "t16_mt3",
              "line": 4,
              "faultyPattern": "inline px-4",
              "fixedReplacement": "inline-block px-4",
              "title": "Tailwind Inline-Block Utility",
              "description": "Use 'inline-block' for buttons with vertical padding.",
              "hint": "Change 'inline' to 'inline-block'.",
              "type": "layout"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Display & Flow</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Display Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div style=\"display: contents;\">\n    <h3 style=\"margin: 0;\">Unwrapped Children</h3>\n    <p style=\"margin: 8px 0;\">The parent container produces no box itself with display: contents.</p>\n  </div>\n  <span style=\"display: inline-block; vertical-align: middle; width: 16px; height: 16px; background: #22c55e; border-radius: 50%;\"></span>\n  <span style=\"display: inline; vertical-align: middle; margin-left: 8px; font-weight: bold;\">System Active</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Display & Flow</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Display Properties</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div style=\"display: no-box;\">\n    <h3 style=\"margin: 0;\">Unwrapped Children</h3>\n    <p style=\"margin: 8px 0;\">The parent container produces no box itself with display: contents.</p>\n  </div>\n  <span style=\"display: inline; vertical-align: middle; width: 16; height: 16; background: #22c55e; border-radius: 50%;\"></span>\n  <span style=\"display: inline; vertical-align: middle; margin-left: 8px; font-weight: bold;\">System Active</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t16_h1",
              "line": 2,
              "faultyPattern": "display: no-box;",
              "fixedReplacement": "display: contents;",
              "title": "Phantom Box Display is 'contents'",
              "description": "To make an element's children render as if direct children of the grandparent, use 'display: contents'.",
              "hint": "Change 'display: no-box;' to 'display: contents;'.",
              "type": "layout"
            },
            {
              "id": "t16_h2",
              "line": 6,
              "faultyPattern": "display: inline; vertical-align",
              "fixedReplacement": "display: inline-block; vertical-align",
              "title": "Dot Indicator Requires Inline-Block",
              "description": "Dimensions (16px) require inline-block on span tags.",
              "hint": "Change 'display: inline;' to 'display: inline-block;'.",
              "type": "layout"
            },
            {
              "id": "t16_h3",
              "line": 6,
              "faultyPattern": "width: 16;",
              "fixedReplacement": "width: 16px;",
              "title": "Missing Unit on Width",
              "description": "Add 'px' units to width.",
              "hint": "Use '16px'.",
              "type": "syntax"
            },
            {
              "id": "t16_h4",
              "line": 6,
              "faultyPattern": "height: 16;",
              "fixedReplacement": "height: 16px;",
              "title": "Missing Unit on Height",
              "description": "Add 'px' units to height.",
              "hint": "Use '16px'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Display & Flow</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Display Properties</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"contents\">\n    <h3 class=\"m-0 text-lg font-bold\">Unwrapped Children</h3>\n    <p class=\"my-2 text-sm text-slate-600\">The parent container produces no box itself with display: contents.</p>\n  </div>\n  <span class=\"inline-block align-middle w-4 h-4 bg-green-500 rounded-full\"></span>\n  <span class=\"inline align-middle ml-2 font-bold text-slate-800\">System Active</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Display & Flow</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Display Properties</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"display-contents\">\n    <h3 class=\"m-0 text-lg font-bold\">Unwrapped Children</h3>\n    <p class=\"my-2 text-sm text-slate-600\">The parent container produces no box itself with display: contents.</p>\n  </div>\n  <span class=\"inline align-middle w-4 h-4 bg-green-500 rounded-full\"></span>\n  <span class=\"inline align-middle ml-2 font-bold text-slate-800\">System Active</span>\n  <div class=\"display-none\">Archived</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t16_ht1",
              "line": 2,
              "faultyPattern": "display-contents",
              "fixedReplacement": "contents",
              "title": "Tailwind Contents Utility",
              "description": "Tailwind utility is 'contents', not 'display-contents'.",
              "hint": "Change 'display-contents' to 'contents'.",
              "type": "syntax"
            },
            {
              "id": "t16_ht2",
              "line": 6,
              "faultyPattern": "inline align-middle",
              "fixedReplacement": "inline-block align-middle",
              "title": "Inline-Block Indicator Utility",
              "description": "Change 'inline' to 'inline-block' so w-4 and h-4 take effect.",
              "hint": "Use 'inline-block'.",
              "type": "layout"
            },
            {
              "id": "t16_ht3",
              "line": 8,
              "faultyPattern": "display-none",
              "fixedReplacement": "hidden",
              "title": "Tailwind Hidden Utility",
              "description": "Tailwind uses 'hidden' for display: none.",
              "hint": "Change 'display-none' to 'hidden'.",
              "type": "syntax"
            },
            {
              "id": "t16_ht4",
              "line": 8,
              "faultyPattern": "Archived",
              "fixedReplacement": "Archived Record",
              "title": "Archived Label Spec",
              "description": "Label must read 'Archived Record'.",
              "hint": "Change 'Archived' to 'Archived Record'.",
              "type": "semantic"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 17,
    "title": "17. CSS Sizing Units (px, rem, em, %, vh, vw, clamp)",
    "category": "CSS",
    "description": "Absolute vs relative length units: px, rem, em, viewport units (vh, vw), %, and clamp() fluid sizing.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Fluid Sizing Units</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 1.5rem; width: 100%;\">\n  <h2 style=\"font-size: 1.5rem; margin-bottom: 0.5rem;\">Responsive Scalability</h2>\n  <p style=\"font-size: 1rem; line-height: 1.5;\">Root em (rem) provides consistent scaling relative to root html element.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Fluid Sizing Units</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 1.5rm; width: 100;\">\n  <h2 style=\"font-size: 1.5rem; margin-bottom: 0.5rem;\">Responsive Scalability</h2>\n  <p style=\"font-size: 1rem; line-height: 1.5;\">Root em (rem) provides consistent scaling relative to root html element.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t17_s1",
              "line": 1,
              "faultyPattern": "padding: 1.5rm;",
              "fixedReplacement": "padding: 1.5rem;",
              "title": "Invalid Unit 'rm'",
              "description": "Root em unit is 'rem', not 'rm'.",
              "hint": "Change '1.5rm' to '1.5rem'.",
              "type": "syntax"
            },
            {
              "id": "t17_s2",
              "line": 1,
              "faultyPattern": "width: 100;",
              "fixedReplacement": "width: 100%;",
              "title": "Missing Percentage Unit",
              "description": "Full width requires percentage unit '%'. A bare number is invalid.",
              "hint": "Change '100' to '100%'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Fluid Sizing Units</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div class=\"p-6 w-full font-sans\">\n  <h2 class=\"text-2xl mb-2 font-bold\">Responsive Scalability</h2>\n  <p class=\"text-base leading-normal text-slate-700\">Root em (rem) provides consistent scaling.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Fluid Sizing Units</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div class=\"p-6 w-100 font-sans\">\n  <h2 class=\"text-24 mb-2 font-bold\">Responsive Scalability</h2>\n  <p class=\"text-base leading-normal text-slate-700\">Root em (rem) provides consistent scaling.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t17_st1",
              "line": 1,
              "faultyPattern": "w-100",
              "fixedReplacement": "w-full",
              "title": "Tailwind Full Width Utility",
              "description": "Tailwind 100% width is 'w-full', not 'w-100'.",
              "hint": "Change 'w-100' to 'w-full'.",
              "type": "syntax"
            },
            {
              "id": "t17_st2",
              "line": 2,
              "faultyPattern": "text-24",
              "fixedReplacement": "text-2xl",
              "title": "Tailwind Font Size Utility",
              "description": "Tailwind 24px (1.5rem) font size is 'text-2xl', not 'text-24'.",
              "hint": "Change 'text-24' to 'text-2xl'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Fluid Sizing Units</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div style=\"min-height: 100vh; width: clamp(280px, 50vw, 600px); margin: 0 auto; padding: 1.5em; font-family: sans-serif; background: #f8fafc;\">\n  <h3 style=\"margin-top: 0;\">Viewport Height Container</h3>\n  <p>Container expands fluidly between 280px and 600px using CSS clamp().</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Fluid Sizing Units</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div style=\"min-height: 100v; width: clamp(280, 50vw, 600); margin: 0 auto; padding: 1.5ems; font-family: sans-serif; background: #f8fafc;\">\n  <h3 style=\"margin-top: 0;\">Viewport Height Container</h3>\n  <p>Container expands fluidly between 280px and 600px using CSS clamp().</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t17_m1",
              "line": 1,
              "faultyPattern": "min-height: 100v;",
              "fixedReplacement": "min-height: 100vh;",
              "title": "Invalid Viewport Height Unit",
              "description": "Viewport height unit is 'vh', not 'v'.",
              "hint": "Change '100v' to '100vh'.",
              "type": "syntax"
            },
            {
              "id": "t17_m2",
              "line": 1,
              "faultyPattern": "clamp(280, 50vw, 600)",
              "fixedReplacement": "clamp(280px, 50vw, 600px)",
              "title": "Missing Length Units in clamp()",
              "description": "Min and max bounds in clamp() must include length units (e.g. px).",
              "hint": "Add 'px' to 280 and 600: 'clamp(280px, 50vw, 600px)'.",
              "type": "syntax"
            },
            {
              "id": "t17_m3",
              "line": 1,
              "faultyPattern": "padding: 1.5ems;",
              "fixedReplacement": "padding: 1.5em;",
              "title": "Invalid Unit 'ems'",
              "description": "The CSS em unit is 'em' (singular), not 'ems'.",
              "hint": "Change '1.5ems' to '1.5em'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Fluid Sizing Units</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div class=\"min-h-screen w-[clamp(280px,50vw,600px)] mx-auto p-6 font-sans bg-slate-50\">\n  <h3 class=\"mt-0 font-bold text-lg\">Viewport Height Container</h3>\n  <p class=\"text-sm text-slate-600\">Container expands fluidly between 280px and 600px.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Fluid Sizing Units</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div class=\"min-h-100vh w-clamp-50 mx-auto pad-6 font-sans bg-slate-50\">\n  <h3 class=\"mt-0 font-bold text-lg\">Viewport Height Container</h3>\n  <p class=\"text-sm text-slate-600\">Container expands fluidly between 280px and 600px.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t17_mt1",
              "line": 1,
              "faultyPattern": "min-h-100vh",
              "fixedReplacement": "min-h-screen",
              "title": "Tailwind 100vh Utility",
              "description": "Tailwind 100vh min-height utility is 'min-h-screen'.",
              "hint": "Change 'min-h-100vh' to 'min-h-screen'.",
              "type": "syntax"
            },
            {
              "id": "t17_mt2",
              "line": 1,
              "faultyPattern": "w-clamp-50",
              "fixedReplacement": "w-[clamp(280px,50vw,600px)]",
              "title": "Tailwind Arbitrary Clamp Sizing",
              "description": "Use arbitrary bracket notation for custom fluid clamp sizing.",
              "hint": "Use 'w-[clamp(280px,50vw,600px)]'.",
              "type": "syntax"
            },
            {
              "id": "t17_mt3",
              "line": 1,
              "faultyPattern": "pad-6",
              "fixedReplacement": "p-6",
              "title": "Tailwind Padding Utility",
              "description": "Padding shorthand is 'p-6', not 'pad-6'.",
              "hint": "Change 'pad-6' to 'p-6'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Fluid Sizing Units</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px; max-width: 75ch; margin: 0 auto;\">\n  <h1 style=\"font-size: clamp(1.5rem, 4vw, 2.5rem); line-height: 1.1;\">Typography in Fluid Viewports</h1>\n  <div style=\"width: calc(100% - 32px); height: 50vh; background: #e2e8f0; border-radius: 8px; padding: 16px;\">\n    <p style=\"margin: 0; font-size: 1rem;\">Calculated element offset with strict mathematical spaces.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Fluid Sizing Units</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px; max-width: 75characters; margin: 0 auto;\">\n  <h1 style=\"font-size: clamp(1.5, 4vw, 2.5); line-height: 1.1;\">Typography in Fluid Viewports</h1>\n  <div style=\"width: calc(100%-32px); height: 50v; background: #e2e8f0; border-radius: 8px; padding: 16px;\">\n    <p style=\"margin: 0; font-size: 1rem;\">Calculated element offset with strict mathematical spaces.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t17_h1",
              "line": 1,
              "faultyPattern": "max-width: 75characters;",
              "fixedReplacement": "max-width: 75ch;",
              "title": "Character Width Unit is 'ch'",
              "description": "The CSS character unit based on the width of the '0' glyph is 'ch', not 'characters'.",
              "hint": "Change '75characters' to '75ch'.",
              "type": "syntax"
            },
            {
              "id": "t17_h2",
              "line": 2,
              "faultyPattern": "clamp(1.5, 4vw, 2.5)",
              "fixedReplacement": "clamp(1.5rem, 4vw, 2.5rem)",
              "title": "clamp() Missing rem Units",
              "description": "Values in clamp() require valid units like rem.",
              "hint": "Add 'rem' to 1.5 and 2.5.",
              "type": "syntax"
            },
            {
              "id": "t17_h3",
              "line": 3,
              "faultyPattern": "calc(100%-32px)",
              "fixedReplacement": "calc(100% - 32px)",
              "title": "calc() Operator Spacing",
              "description": "In CSS calc(), mathematical addition and subtraction operators (+ and -) MUST be surrounded by whitespace.",
              "hint": "Add spaces around '-': 'calc(100% - 32px)'.",
              "type": "syntax"
            },
            {
              "id": "t17_h4",
              "line": 3,
              "faultyPattern": "height: 50v;",
              "fixedReplacement": "height: 50vh;",
              "title": "Viewport Height Unit",
              "description": "Viewport height unit requires 'vh'.",
              "hint": "Change '50v' to '50vh'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Fluid Sizing Units</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div class=\"p-6 max-w-prose mx-auto font-sans\">\n  <h1 class=\"text-[clamp(1.5rem,4vw,2.5rem)] leading-none font-bold\">Typography in Fluid Viewports</h1>\n  <div class=\"w-[calc(100%-2rem)] h-64 bg-slate-200 rounded-lg p-4 mt-4\">\n    <p class=\"m-0 text-base\">Calculated element offset with strict mathematical spaces.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Fluid Sizing Units</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Sizing Units (px, rem, em, %, vh, vw, clamp)</span>\n  </div>\n  <div class=\"p-6 max-w-75characters mx-auto font-sans\">\n  <h1 class=\"text-clamp-fluid leading-none font-bold\">Typography in Fluid Viewports</h1>\n  <div class=\"w-calc-full h-64 bg-slate-200 rounded-lg pad-4 mt-4\">\n    <p class=\"m-0 text-base\">Calculated element offset with strict mathematical spaces.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t17_ht1",
              "line": 1,
              "faultyPattern": "max-w-75characters",
              "fixedReplacement": "max-w-prose",
              "title": "Tailwind Prose Max Width",
              "description": "Tailwind 65-75ch reading width utility is 'max-w-prose'.",
              "hint": "Change 'max-w-75characters' to 'max-w-prose'.",
              "type": "syntax"
            },
            {
              "id": "t17_ht2",
              "line": 2,
              "faultyPattern": "text-clamp-fluid",
              "fixedReplacement": "text-[clamp(1.5rem,4vw,2.5rem)]",
              "title": "Tailwind Arbitrary Fluid Text",
              "description": "Arbitrary fluid font sizes must use bracket notation.",
              "hint": "Use 'text-[clamp(1.5rem,4vw,2.5rem)]'.",
              "type": "syntax"
            },
            {
              "id": "t17_ht3",
              "line": 3,
              "faultyPattern": "w-calc-full",
              "fixedReplacement": "w-[calc(100%-2rem)]",
              "title": "Tailwind Arbitrary calc Width",
              "description": "Use 'w-[calc(100%-2rem)]' for calculated widths.",
              "hint": "Change 'w-calc-full' to 'w-[calc(100%-2rem)]'.",
              "type": "syntax"
            },
            {
              "id": "t17_ht4",
              "line": 3,
              "faultyPattern": "pad-4",
              "fixedReplacement": "p-4",
              "title": "Tailwind Padding Utility",
              "description": "Padding utility is 'p-4', not 'pad-4'.",
              "hint": "Change 'pad-4' to 'p-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 18,
    "title": "18. CSS Backgrounds & Gradients",
    "category": "CSS",
    "description": "background-color, background-image, background-size, repeat, position, linear-gradient, radial-gradient, and background-clip.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Aurora Gradients</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Pinterest Ambient Hero</span>\n  </div>\n  <div style=\"background-color: #0f172a; background-image: radial-gradient(circle at top right, rgba(236,72,153,0.3), transparent 60%); background-size: cover; background-repeat: no-repeat; width: 100%; height: 180px; border-radius: 12px; color: #ffffff; padding: 24px; font-family: sans-serif; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 10px 25px -5px rgba(15,23,42,0.4);\">\n    <div>\n      <span style=\"font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #f472b6;\">Featured Spec</span>\n      <h3 style=\"margin: 4px 0 0 0; font-size: 18px; font-weight: 800;\">Hero Banner Stage</h3>\n    </div>\n    <div style=\"display: flex; align-items: center; justify-content: space-between;\">\n      <p style=\"margin: 0; font-size: 12px; color: #94a3b8;\">Solid hero backdrop with cover scaling rules.</p>\n      <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; background: rgba(56,189,248,0.15); padding: 4px 10px; border-radius: 20px;\">Explore ↗</span>\n    </div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Aurora Gradients</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Pinterest Ambient Hero</span>\n  </div>\n  <div style=\"background-color: #0f172a; background-image: radial-gradient(circle at top right, rgba(236,72,153,0.3), transparent 60%); background-size: fill; background-repeat: none; width: 100%; height: 180px; border-radius: 12px; color: #ffffff; padding: 24px; font-family: sans-serif; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 10px 25px -5px rgba(15,23,42,0.4);\">\n    <div>\n      <span style=\"font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #f472b6;\">Featured Spec</span>\n      <h3 style=\"margin: 4px 0 0 0; font-size: 18px; font-weight: 800;\">Hero Banner Stage</h3>\n    </div>\n    <div style=\"display: flex; align-items: center; justify-content: space-between;\">\n      <p style=\"margin: 0; font-size: 12px; color: #94a3b8;\">Solid hero backdrop with cover scaling rules.</p>\n      <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; background: rgba(56,189,248,0.15); padding: 4px 10px; border-radius: 20px;\">Explore ↗</span>\n    </div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t18_s1",
              "line": 1,
              "faultyPattern": "background-size: fill;",
              "fixedReplacement": "background-size: cover;",
              "title": "Background-Size Keyword is 'cover'",
              "description": "'fill' is not a valid CSS background-size keyword. Use 'cover' or 'contain'.",
              "hint": "Change 'background-size: fill;' to 'background-size: cover;'.",
              "type": "syntax"
            },
            {
              "id": "t18_s2",
              "line": 1,
              "faultyPattern": "background-repeat: none;",
              "fixedReplacement": "background-repeat: no-repeat;",
              "title": "Background-Repeat Keyword is 'no-repeat'",
              "description": "To prevent background image tiling, use 'no-repeat', not 'none'.",
              "hint": "Change 'background-repeat: none;' to 'background-repeat: no-repeat;'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Aurora Gradients</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div class=\"bg-slate-900 bg-cover bg-no-repeat w-full h-44 rounded-lg text-white p-5 font-sans\">\n  <h3 class=\"font-bold text-lg\">Hero Banner Stage</h3>\n  <p class=\"text-sm text-slate-300\">Solid hero backdrop with cover scaling.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Aurora Gradients</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div class=\"bg-slate-900 bg-fill bg-none-repeat w-full h-44 rounded-lg text-white p-5 font-sans\">\n  <h3 class=\"font-bold text-lg\">Hero Banner Stage</h3>\n  <p class=\"text-sm text-slate-300\">Solid hero backdrop with cover scaling.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t18_st1",
              "line": 1,
              "faultyPattern": "bg-fill",
              "fixedReplacement": "bg-cover",
              "title": "Tailwind Background Cover Utility",
              "description": "Tailwind background-size: cover utility is 'bg-cover', not 'bg-fill'.",
              "hint": "Change 'bg-fill' to 'bg-cover'.",
              "type": "syntax"
            },
            {
              "id": "t18_st2",
              "line": 1,
              "faultyPattern": "bg-none-repeat",
              "fixedReplacement": "bg-no-repeat",
              "title": "Tailwind No Repeat Utility",
              "description": "Tailwind background repeat utility is 'bg-no-repeat'.",
              "hint": "Change 'bg-none-repeat' to 'bg-no-repeat'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Aurora Gradients</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div style=\"background: linear-gradient(135deg, #2563eb, #9333ea); background-position: center; background-attachment: fixed; padding: 32px; border-radius: 12px; color: #fff; font-family: sans-serif;\">\n  <h2 style=\"margin: 0;\">Multi-Stop Linear Gradient</h2>\n  <p style=\"margin-top: 8px;\">Smooth 135-degree color progression across modern viewport layers.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Aurora Gradients</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div style=\"background: gradient(135deg, #2563eb, #9333ea); background-align: center; background-scroll: false; padding: 32px; border-radius: 12px; color: #fff; font-family: sans-serif;\">\n  <h2 style=\"margin: 0;\">Multi-Stop Linear Gradient</h2>\n  <p style=\"margin-top: 8px;\">Smooth 135-degree color progression across modern viewport layers.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t18_m1",
              "line": 1,
              "faultyPattern": "background: gradient(135deg, #2563eb, #9333ea);",
              "fixedReplacement": "background: linear-gradient(135deg, #2563eb, #9333ea);",
              "title": "Gradient Function Name is 'linear-gradient'",
              "description": "CSS linear gradients must use the 'linear-gradient()' function, not 'gradient()'.",
              "hint": "Change 'gradient(' to 'linear-gradient('.",
              "type": "syntax"
            },
            {
              "id": "t18_m2",
              "line": 1,
              "faultyPattern": "background-align: center;",
              "fixedReplacement": "background-position: center;",
              "title": "Background Position Property",
              "description": "CSS positions backgrounds with 'background-position', not 'background-align'.",
              "hint": "Change 'background-align:' to 'background-position:'.",
              "type": "syntax"
            },
            {
              "id": "t18_m3",
              "line": 1,
              "faultyPattern": "background-scroll: false;",
              "fixedReplacement": "background-attachment: fixed;",
              "title": "Fixed Background Attachment",
              "description": "To fix the background relative to the viewport, use 'background-attachment: fixed;'.",
              "hint": "Change 'background-scroll: false;' to 'background-attachment: fixed;'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Aurora Gradients</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div class=\"bg-gradient-to-br from-blue-600 to-purple-600 bg-center bg-fixed p-8 rounded-xl text-white font-sans\">\n  <h2 class=\"m-0 font-bold text-xl\">Multi-Stop Linear Gradient</h2>\n  <p class=\"mt-2 text-sm text-blue-100\">Smooth color progression across modern viewport layers.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Aurora Gradients</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div class=\"bg-gradient-br from-blue-600 to-purple-600 bg-position-center bg-attachment-fixed p-8 rounded-xl text-white font-sans\">\n  <h2 class=\"m-0 font-bold text-xl\">Multi-Stop Linear Gradient</h2>\n  <p class=\"mt-2 text-sm text-blue-100\">Smooth color progression across modern viewport layers.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t18_mt1",
              "line": 1,
              "faultyPattern": "bg-gradient-br",
              "fixedReplacement": "bg-gradient-to-br",
              "title": "Tailwind Gradient Direction",
              "description": "Gradient to bottom-right is 'bg-gradient-to-br', not 'bg-gradient-br'.",
              "hint": "Change 'bg-gradient-br' to 'bg-gradient-to-br'.",
              "type": "syntax"
            },
            {
              "id": "t18_mt2",
              "line": 1,
              "faultyPattern": "bg-position-center",
              "fixedReplacement": "bg-center",
              "title": "Tailwind Background Position",
              "description": "Center background is 'bg-center', not 'bg-position-center'.",
              "hint": "Change 'bg-position-center' to 'bg-center'.",
              "type": "syntax"
            },
            {
              "id": "t18_mt3",
              "line": 1,
              "faultyPattern": "bg-attachment-fixed",
              "fixedReplacement": "bg-fixed",
              "title": "Tailwind Background Attachment",
              "description": "Fixed background attachment utility is 'bg-fixed'.",
              "hint": "Change 'bg-attachment-fixed' to 'bg-fixed'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Aurora Gradients</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 28px; max-width: 600px;\">\n  <h1 style=\"background: linear-gradient(90deg, #ec4899, #8b5cf6); -webkit-background-clip: text; background-clip: text; color: transparent; font-size: 2.2rem; margin: 0;\">Gradient Clipped Typography</h1>\n  <div style=\"background: radial-gradient(circle at center, #1e293b, #0f172a); background-origin: border-box; background-size: contain; height: 160px; border-radius: 8px; margin-top: 16px;\"></div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Aurora Gradients</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 28px; max-width: 600px;\">\n  <h1 style=\"background: linear-gradient(90deg, #ec4899, #8b5cf6); background-clip: text; color: #000000; font-size: 2.2rem; margin: 0;\">Gradient Clipped Typography</h1>\n  <div style=\"background: radial(circle at center, #1e293b, #0f172a); background-origin: border; background-size: fit; height: 160px; border-radius: 8px; margin-top: 16px;\"></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t18_h1",
              "line": 2,
              "faultyPattern": "background-clip: text; color: #000000;",
              "fixedReplacement": "-webkit-background-clip: text; background-clip: text; color: transparent;",
              "title": "Clipped Text Requires Transparent Color and Vendor Prefix",
              "description": "To reveal a background gradient through text, the text color must be 'transparent' and include '-webkit-background-clip: text'.",
              "hint": "Add '-webkit-background-clip: text;' and set 'color: transparent;'.",
              "type": "syntax"
            },
            {
              "id": "t18_h2",
              "line": 3,
              "faultyPattern": "background: radial(",
              "fixedReplacement": "background: radial-gradient(",
              "title": "Radial Gradient Function Name",
              "description": "Radial gradient requires the function 'radial-gradient()', not 'radial()'.",
              "hint": "Change 'radial(' to 'radial-gradient('.",
              "type": "syntax"
            },
            {
              "id": "t18_h3",
              "line": 3,
              "faultyPattern": "background-origin: border;",
              "fixedReplacement": "background-origin: border-box;",
              "title": "Background Origin Box Value",
              "description": "Background origin values are box-model boxes: 'border-box', 'padding-box', or 'content-box'.",
              "hint": "Change 'border' to 'border-box'.",
              "type": "syntax"
            },
            {
              "id": "t18_h4",
              "line": 3,
              "faultyPattern": "background-size: fit;",
              "fixedReplacement": "background-size: contain;",
              "title": "Background Size Keyword",
              "description": "Valid background-size keywords are 'contain' or 'cover', not 'fit'.",
              "hint": "Change 'fit' to 'contain'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Aurora Gradients</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div class=\"p-7 max-w-xl font-sans\">\n  <h1 class=\"bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent text-3xl font-extrabold m-0\">Gradient Clipped Typography</h1>\n  <div class=\"bg-[radial-gradient(circle_at_center,_#1e293b,_#0f172a)] bg-origin-border bg-contain h-40 rounded-lg mt-4\"></div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Aurora Gradients</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Backgrounds & Gradients</span>\n  </div>\n  <div class=\"p-7 max-w-xl font-sans\">\n  <h1 class=\"bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-black text-3xl font-extrabold m-0\">Gradient Clipped Typography</h1>\n  <div class=\"bg-radial-circle bg-border-origin bg-fit h-40 rounded-lg mt-4\"></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t18_ht1",
              "line": 2,
              "faultyPattern": "text-black",
              "fixedReplacement": "text-transparent",
              "title": "Tailwind Text Transparent with bg-clip-text",
              "description": "When clipping backgrounds to text, text color must be 'text-transparent'.",
              "hint": "Change 'text-black' to 'text-transparent'.",
              "type": "syntax"
            },
            {
              "id": "t18_ht2",
              "line": 3,
              "faultyPattern": "bg-radial-circle",
              "fixedReplacement": "bg-[radial-gradient(circle_at_center,_#1e293b,_#0f172a)]",
              "title": "Tailwind Arbitrary Radial Gradient",
              "description": "Tailwind uses arbitrary values for radial gradients.",
              "hint": "Use 'bg-[radial-gradient(circle_at_center,_#1e293b,_#0f172a)]'.",
              "type": "syntax"
            },
            {
              "id": "t18_ht3",
              "line": 3,
              "faultyPattern": "bg-border-origin",
              "fixedReplacement": "bg-origin-border",
              "title": "Tailwind Background Origin",
              "description": "Tailwind background origin is 'bg-origin-border', not 'bg-border-origin'.",
              "hint": "Change 'bg-border-origin' to 'bg-origin-border'.",
              "type": "syntax"
            },
            {
              "id": "t18_ht4",
              "line": 3,
              "faultyPattern": "bg-fit",
              "fixedReplacement": "bg-contain",
              "title": "Tailwind Background Size Contain",
              "description": "Tailwind background size contain is 'bg-contain', not 'bg-fit'.",
              "hint": "Change 'bg-fit' to 'bg-contain'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 19,
    "title": "19. CSS Pseudo-classes",
    "category": "CSS",
    "description": "State and structural selectors: :hover, :focus, :focus-visible, :first-child, :nth-child(), and :not().",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<style>\n  .cta-btn:hover {\n    background-color: #1d4ed8;\n  }\n  .input-field:focus {\n    border-color: #2563eb;\n    outline: none;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">Interactive States</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-classes</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <button class=\"cta-btn\" style=\"background: #2563eb; color: #fff; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;\">Action</button>\n  <input class=\"input-field\" placeholder=\"Type here...\" style=\"margin-left: 12px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;\" />\n</div>\n</div>",
          "faultyCode": "<style>\n  .cta-btn::hover {\n    background-color: #1d4ed8;\n  }\n  .input-field:focus-state {\n    border-color: #2563eb;\n    outline: none;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">Interactive States</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-classes</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <button class=\"cta-btn\" style=\"background: #2563eb; color: #fff; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer;\">Action</button>\n  <input class=\"input-field\" placeholder=\"Type here...\" style=\"margin-left: 12px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;\" />\n</div>\n</div>",
          "errors": [
            {
              "id": "t19_s1",
              "line": 2,
              "faultyPattern": ".cta-btn::hover",
              "fixedReplacement": ".cta-btn:hover",
              "title": "Pseudo-Classes Use Single Colon",
              "description": "Pseudo-classes like ':hover' represent element states and use a single colon (':'), not double colons ('::').",
              "hint": "Change '::hover' to ':hover'.",
              "type": "syntax"
            },
            {
              "id": "t19_s2",
              "line": 5,
              "faultyPattern": ".input-field:focus-state",
              "fixedReplacement": ".input-field:focus",
              "title": "Focus Pseudo-Class is ':focus'",
              "description": "The CSS pseudo-class for keyboard/mouse focus is ':focus', not ':focus-state'.",
              "hint": "Change ':focus-state' to ':focus'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Interactive States</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-classes</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <button class=\"bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded\">Action</button>\n  <input class=\"ml-3 p-2 border border-slate-300 rounded focus:border-blue-600 focus:outline-none\" placeholder=\"Type here...\" />\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Interactive States</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-classes</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <button class=\"bg-blue-600 onhover:bg-blue-700 text-white px-4 py-2 rounded\">Action</button>\n  <input class=\"ml-3 p-2 border border-slate-300 rounded onfocus:border-blue-600 focus:outline-none\" placeholder=\"Type here...\" />\n</div>\n</div>",
          "errors": [
            {
              "id": "t19_st1",
              "line": 2,
              "faultyPattern": "onhover:bg-blue-700",
              "fixedReplacement": "hover:bg-blue-700",
              "title": "Tailwind Hover Modifier",
              "description": "Tailwind state modifier is 'hover:', not 'onhover:'.",
              "hint": "Change 'onhover:' to 'hover:'.",
              "type": "syntax"
            },
            {
              "id": "t19_st2",
              "line": 3,
              "faultyPattern": "onfocus:border-blue-600",
              "fixedReplacement": "focus:border-blue-600",
              "title": "Tailwind Focus Modifier",
              "description": "Tailwind focus modifier is 'focus:', not 'onfocus:'.",
              "hint": "Change 'onfocus:' to 'focus:'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<style>\n  ul.list li:first-child { font-weight: bold; }\n  ul.list li:nth-child(even) { background-color: #f1f5f9; }\n  button:disabled { opacity: 0.5; cursor: not-allowed; }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">Interactive States</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-classes</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <ul class=\"list\" style=\"list-style: none; padding: 0; max-width: 300px;\">\n    <li style=\"padding: 8px;\">Alpha Tier</li>\n    <li style=\"padding: 8px;\">Beta Tier</li>\n    <li style=\"padding: 8px;\">Gamma Tier</li>\n  </ul>\n  <button disabled style=\"margin-top: 12px; padding: 8px 16px;\">Disabled</button>\n</div>\n</div>",
          "faultyCode": "<style>\n  ul.list li:first { font-weight: bold; }\n  ul.list li:nth-child(even-rows) { background-color: #f1f5f9; }\n  button:disable { opacity: 0.5; cursor: not-allowed; }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">Interactive States</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-classes</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <ul class=\"list\" style=\"list-style: none; padding: 0; max-width: 300px;\">\n    <li style=\"padding: 8px;\">Alpha Tier</li>\n    <li style=\"padding: 8px;\">Beta Tier</li>\n    <li style=\"padding: 8px;\">Gamma Tier</li>\n  </ul>\n  <button disabled style=\"margin-top: 12px; padding: 8px 16px;\">Disabled</button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t19_m1",
              "line": 2,
              "faultyPattern": "li:first {",
              "fixedReplacement": "li:first-child {",
              "title": "First Child Selector",
              "description": "The CSS pseudo-class to select the first child element is ':first-child', not ':first'.",
              "hint": "Change ':first' to ':first-child'.",
              "type": "syntax"
            },
            {
              "id": "t19_m2",
              "line": 3,
              "faultyPattern": "nth-child(even-rows)",
              "fixedReplacement": "nth-child(even)",
              "title": "nth-child Keyword Parameter",
              "description": ":nth-child accepts 'even', 'odd', or formula 'An+B', not 'even-rows'.",
              "hint": "Change 'even-rows' to 'even'.",
              "type": "syntax"
            },
            {
              "id": "t19_m3",
              "line": 4,
              "faultyPattern": "button:disable {",
              "fixedReplacement": "button:disabled {",
              "title": "Disabled State Pseudo-Class",
              "description": "The state pseudo-class for disabled form controls is ':disabled' (past participle).",
              "hint": "Change ':disable' to ':disabled'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Interactive States</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-classes</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <ul class=\"list-none p-0 max-w-xs\">\n    <li class=\"p-2 first:font-bold even:bg-slate-100\">Alpha Tier</li>\n    <li class=\"p-2 first:font-bold even:bg-slate-100\">Beta Tier</li>\n    <li class=\"p-2 first:font-bold even:bg-slate-100\">Gamma Tier</li>\n  </ul>\n  <button disabled class=\"mt-3 px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed\">Disabled</button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Interactive States</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-classes</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <ul class=\"list-none p-0 max-w-xs\">\n    <li class=\"p-2 first-child:font-bold nth-even:bg-slate-100\">Alpha Tier</li>\n    <li class=\"p-2 first-child:font-bold nth-even:bg-slate-100\">Beta Tier</li>\n    <li class=\"p-2 first-child:font-bold nth-even:bg-slate-100\">Gamma Tier</li>\n  </ul>\n  <button disabled class=\"mt-3 px-4 py-2 disable:opacity-50 disabled:cursor-not-allowed\">Disabled</button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t19_mt1",
              "line": 3,
              "faultyPattern": "first-child:font-bold",
              "fixedReplacement": "first:font-bold",
              "title": "Tailwind First Modifier",
              "description": "Tailwind uses 'first:', not 'first-child:'.",
              "hint": "Change 'first-child:' to 'first:'.",
              "type": "syntax"
            },
            {
              "id": "t19_mt2",
              "line": 3,
              "faultyPattern": "nth-even:bg-slate-100",
              "fixedReplacement": "even:bg-slate-100",
              "title": "Tailwind Even Modifier",
              "description": "Tailwind uses 'even:', not 'nth-even:'.",
              "hint": "Change 'nth-even:' to 'even:'.",
              "type": "syntax"
            },
            {
              "id": "t19_mt3",
              "line": 7,
              "faultyPattern": "disable:opacity-50",
              "fixedReplacement": "disabled:opacity-50",
              "title": "Tailwind Disabled Modifier",
              "description": "Tailwind disabled state modifier is 'disabled:', not 'disable:'.",
              "hint": "Change 'disable:' to 'disabled:'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<style>\n  input:focus-visible { outline: 2px solid #6366f1; outline-offset: 2px; }\n  .item:not(.active) { opacity: 0.6; }\n  .item:is(.featured, .highlighted) { font-weight: bold; }\n  p:last-of-type { margin-bottom: 0; }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">Interactive States</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-classes</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px; max-width: 480px;\">\n  <input placeholder=\"Accessible focus...\" style=\"padding: 8px; border: 1px solid #94a3b8; border-radius: 4px; width: 100%; box-sizing: border-box;\" />\n  <div class=\"item\" style=\"padding: 8px 0;\">Item A (Inactive)</div>\n  <div class=\"item active featured\" style=\"padding: 8px 0;\">Item B (Active Featured)</div>\n  <p style=\"color: #64748b; font-size: 13px;\">Footer explanation notice.</p>\n</div>\n</div>",
          "faultyCode": "<style>\n  input:focus-ring { outline: 2px solid #6366f1; outline-offset: 2px; }\n  .item:is-not(.active) { opacity: 0.6; }\n  .item:matches-all(.featured, .highlighted) { font-weight: bold; }\n  p:last-type { margin-bottom: 0; }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">Interactive States</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-classes</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px; max-width: 480px;\">\n  <input placeholder=\"Accessible focus...\" style=\"padding: 8px; border: 1px solid #94a3b8; border-radius: 4px; width: 100%; box-sizing: border-box;\" />\n  <div class=\"item\" style=\"padding: 8px 0;\">Item A (Inactive)</div>\n  <div class=\"item active featured\" style=\"padding: 8px 0;\">Item B (Active Featured)</div>\n  <p style=\"color: #64748b; font-size: 13px;\">Footer explanation notice.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t19_h1",
              "line": 2,
              "faultyPattern": "input:focus-ring",
              "fixedReplacement": "input:focus-visible",
              "title": "Accessible Focus is ':focus-visible'",
              "description": "The CSS pseudo-class triggered specifically during keyboard navigation is ':focus-visible'.",
              "hint": "Change ':focus-ring' to ':focus-visible'.",
              "type": "syntax"
            },
            {
              "id": "t19_h2",
              "line": 3,
              "faultyPattern": ".item:is-not(.active)",
              "fixedReplacement": ".item:not(.active)",
              "title": "Negation Pseudo-Class is ':not()'",
              "description": "The CSS negation pseudo-class is ':not()', not ':is-not()'.",
              "hint": "Change ':is-not(' to ':not('.",
              "type": "syntax"
            },
            {
              "id": "t19_h3",
              "line": 4,
              "faultyPattern": ":matches-all(",
              "fixedReplacement": ":is(",
              "title": "Matching Pseudo-Class is ':is()'",
              "description": "The standard selector matching pseudo-class is ':is()', replacing legacy experimental syntax.",
              "hint": "Change ':matches-all(' to ':is('.",
              "type": "syntax"
            },
            {
              "id": "t19_h4",
              "line": 5,
              "faultyPattern": "p:last-type",
              "fixedReplacement": "p:last-of-type",
              "title": "Last Of Type Selector",
              "description": "The CSS pseudo-class to match the last element of its tag name is ':last-of-type'.",
              "hint": "Change ':last-type' to ':last-of-type'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Interactive States</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-classes</span>\n  </div>\n  <div class=\"p-6 max-w-md font-sans\">\n  <input class=\"w-full p-2 border border-slate-400 rounded focus-visible:outline-indigo-500 focus-visible:outline-offset-2\" placeholder=\"Accessible focus...\" />\n  <div class=\"[&:not(.active)]:opacity-60 py-2\">Item A (Inactive)</div>\n  <div class=\"active font-bold py-2\">Item B (Active Featured)</div>\n  <p class=\"text-xs text-slate-500 last:mb-0\">Footer explanation notice.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Interactive States</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-classes</span>\n  </div>\n  <div class=\"p-6 max-w-md font-sans\">\n  <input class=\"w-full p-2 border border-slate-400 rounded focus-ring:outline-indigo-500 focus-ring:outline-offset-2\" placeholder=\"Accessible focus...\" />\n  <div class=\"not-active:opacity-60 py-2\">Item A (Inactive)</div>\n  <div class=\"active font-bold py-2\">Item B (Active Featured)</div>\n  <p class=\"text-xs text-slate-500 last-item:mb-0\">Footer explanation notice.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t19_ht1",
              "line": 2,
              "faultyPattern": "focus-ring:outline-indigo-500",
              "fixedReplacement": "focus-visible:outline-indigo-500",
              "title": "Tailwind Focus-Visible Modifier",
              "description": "Tailwind accessible keyboard focus modifier is 'focus-visible:'.",
              "hint": "Change 'focus-ring:' to 'focus-visible:'.",
              "type": "syntax"
            },
            {
              "id": "t19_ht2",
              "line": 2,
              "faultyPattern": "focus-ring:outline-offset-2",
              "fixedReplacement": "focus-visible:outline-offset-2",
              "title": "Tailwind Focus-Visible Modifier",
              "description": "Apply 'focus-visible:' modifier.",
              "hint": "Change 'focus-ring:' to 'focus-visible:'.",
              "type": "syntax"
            },
            {
              "id": "t19_ht3",
              "line": 3,
              "faultyPattern": "not-active:opacity-60",
              "fixedReplacement": "[&:not(.active)]:opacity-60",
              "title": "Tailwind Arbitrary Not Selector",
              "description": "Use arbitrary variant '[&:not(.active)]:' for compound negation.",
              "hint": "Use '[&:not(.active)]:opacity-60'.",
              "type": "syntax"
            },
            {
              "id": "t19_ht4",
              "line": 5,
              "faultyPattern": "last-item:mb-0",
              "fixedReplacement": "last:mb-0",
              "title": "Tailwind Last Child Modifier",
              "description": "Tailwind modifier is 'last:', not 'last-item:'.",
              "hint": "Change 'last-item:mb-0' to 'last:mb-0'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 20,
    "title": "20. CSS Pseudo-elements",
    "category": "CSS",
    "description": "Generated and styled content: ::before, ::after, content property, ::placeholder, ::first-letter, and ::marker.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<style>\n  .quote::before {\n    content: \"“\";\n    font-size: 24px;\n    color: #3b82f6;\n  }\n  input::placeholder {\n    color: #94a3b8;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Pseudo Decorators</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-elements</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <p class=\"quote\">Design is intelligence made visible.</p>\n  <input placeholder=\"Enter reference ID\" style=\"padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;\" />\n</div>\n</div>",
          "faultyCode": "<style>\n  .quote::before {\n    text: \"“\";\n    font-size: 24px;\n    color: #3b82f6;\n  }\n  input:placeholder-text {\n    color: #94a3b8;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Pseudo Decorators</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-elements</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <p class=\"quote\">Design is intelligence made visible.</p>\n  <input placeholder=\"Enter reference ID\" style=\"padding: 8px; border: 1px solid #cbd5e1; border-radius: 4px;\" />\n</div>\n</div>",
          "errors": [
            {
              "id": "t20_s1",
              "line": 3,
              "faultyPattern": "text: \"“\";",
              "fixedReplacement": "content: \"“\";",
              "title": "Generated Content Requires 'content'",
              "description": "Pseudo-elements render content using the 'content' property, not 'text'.",
              "hint": "Change 'text:' to 'content:'.",
              "type": "syntax"
            },
            {
              "id": "t20_s2",
              "line": 7,
              "faultyPattern": "input:placeholder-text",
              "fixedReplacement": "input::placeholder",
              "title": "Placeholder Pseudo-Element",
              "description": "The CSS pseudo-element for input placeholders is '::placeholder'.",
              "hint": "Change ':placeholder-text' to '::placeholder'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pseudo Decorators</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-elements</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <p class=\"before:content-['“'] before:text-2xl before:text-blue-500 font-medium\">Design is intelligence made visible.</p>\n  <input class=\"p-2 border border-slate-300 rounded placeholder:text-slate-400 mt-3\" placeholder=\"Enter reference ID\" />\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pseudo Decorators</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-elements</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <p class=\"before:text-['“'] before:text-2xl before:text-blue-500 font-medium\">Design is intelligence made visible.</p>\n  <input class=\"p-2 border border-slate-300 rounded placeholder-color-slate-400 mt-3\" placeholder=\"Enter reference ID\" />\n</div>\n</div>",
          "errors": [
            {
              "id": "t20_st1",
              "line": 2,
              "faultyPattern": "before:text-['“']",
              "fixedReplacement": "before:content-['“']",
              "title": "Tailwind Pseudo Content Utility",
              "description": "Tailwind generates pseudo content via 'before:content-[...]', not 'before:text-'.",
              "hint": "Change 'before:text-' to 'before:content-'.",
              "type": "syntax"
            },
            {
              "id": "t20_st2",
              "line": 3,
              "faultyPattern": "placeholder-color-slate-400",
              "fixedReplacement": "placeholder:text-slate-400",
              "title": "Tailwind Placeholder Text Color",
              "description": "Tailwind styles placeholder text with 'placeholder:text-{color}'.",
              "hint": "Change to 'placeholder:text-slate-400'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<style>\n  .lead-article::first-letter {\n    font-size: 200%;\n    font-weight: bold;\n    color: #4338ca;\n  }\n  ul.custom-bullet li::marker {\n    color: #10b981;\n    font-size: 1.2em;\n  }\n  .tag::after {\n    content: \" ★\";\n    color: #f59e0b;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Pseudo Decorators</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-elements</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <p class=\"lead-article\">Mastering CSS requires deep intuition for layout modes.</p>\n  <ul class=\"custom-bullet\" style=\"padding-left: 20px;\">\n    <li>Grid Systems</li>\n    <li>Flexbox Containers</li>\n  </ul>\n  <span class=\"tag\">Certified</span>\n</div>\n</div>",
          "faultyCode": "<style>\n  .lead-article:first-character {\n    font-size: 200%;\n    font-weight: bold;\n    color: #4338ca;\n  }\n  ul.custom-bullet li::bullet {\n    color: #10b981;\n    font-size: 1.2em;\n  }\n  .tag::after {\n    value: \" ★\";\n    color: #f59e0b;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Pseudo Decorators</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-elements</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <p class=\"lead-article\">Mastering CSS requires deep intuition for layout modes.</p>\n  <ul class=\"custom-bullet\" style=\"padding-left: 20px;\">\n    <li>Grid Systems</li>\n    <li>Flexbox Containers</li>\n  </ul>\n  <span class=\"tag\">Certified</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t20_m1",
              "line": 2,
              "faultyPattern": ".lead-article:first-character",
              "fixedReplacement": ".lead-article::first-letter",
              "title": "First Letter Pseudo-Element",
              "description": "The CSS pseudo-element for drop caps is '::first-letter', not ':first-character'.",
              "hint": "Change ':first-character' to '::first-letter'.",
              "type": "syntax"
            },
            {
              "id": "t20_m2",
              "line": 7,
              "faultyPattern": "li::bullet",
              "fixedReplacement": "li::marker",
              "title": "List Marker Pseudo-Element",
              "description": "The CSS pseudo-element for list bullets is '::marker', not '::bullet'.",
              "hint": "Change '::bullet' to '::marker'.",
              "type": "syntax"
            },
            {
              "id": "t20_m3",
              "line": 12,
              "faultyPattern": "value: \" ★\";",
              "fixedReplacement": "content: \" ★\";",
              "title": "Generated Content Property",
              "description": "Pseudo-element text is assigned via 'content', not 'value'.",
              "hint": "Change 'value:' to 'content:'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pseudo Decorators</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-elements</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <p class=\"first-letter:text-4xl first-letter:font-bold first-letter:text-indigo-700\">Mastering CSS requires deep intuition.</p>\n  <ul class=\"pl-5 marker:text-emerald-500 marker:text-lg list-disc mt-3\">\n    <li>Grid Systems</li>\n  </ul>\n  <span class=\"after:content-['★'] after:text-amber-500 font-semibold mt-3 inline-block\">Certified </span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pseudo Decorators</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-elements</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <p class=\"first-char:text-4xl first-letter:font-bold first-letter:text-indigo-700\">Mastering CSS requires deep intuition.</p>\n  <ul class=\"pl-5 bullet:text-emerald-500 marker:text-lg list-disc mt-3\">\n    <li>Grid Systems</li>\n  </ul>\n  <span class=\"after:text-['★'] after:text-amber-500 font-semibold mt-3 inline-block\">Certified </span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t20_mt1",
              "line": 2,
              "faultyPattern": "first-char:text-4xl",
              "fixedReplacement": "first-letter:text-4xl",
              "title": "Tailwind First-Letter Modifier",
              "description": "Tailwind pseudo modifier is 'first-letter:', not 'first-char:'.",
              "hint": "Change 'first-char:' to 'first-letter:'.",
              "type": "syntax"
            },
            {
              "id": "t20_mt2",
              "line": 3,
              "faultyPattern": "bullet:text-emerald-500",
              "fixedReplacement": "marker:text-emerald-500",
              "title": "Tailwind Marker Modifier",
              "description": "Tailwind list bullet modifier is 'marker:', not 'bullet:'.",
              "hint": "Change 'bullet:' to 'marker:'.",
              "type": "syntax"
            },
            {
              "id": "t20_mt3",
              "line": 6,
              "faultyPattern": "after:text-['★']",
              "fixedReplacement": "after:content-['★']",
              "title": "Tailwind After Content Utility",
              "description": "Generated pseudo content uses 'after:content-[...]', not 'after:text-'.",
              "hint": "Change 'after:text-' to 'after:content-'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<style>\n  .badge-counter::before {\n    content: \"•\";\n    display: inline-block;\n    margin-right: 6px;\n    color: #22c55e;\n  }\n  .callout::first-line {\n    font-weight: 700;\n    color: #0f172a;\n  }\n  ::selection {\n    background-color: #fef08a;\n    color: #854d0e;\n  }\n  a.ext::after {\n    content: \" ↗\";\n    font-size: 0.85em;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Pseudo Decorators</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-elements</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px; max-width: 520px;\">\n  <span class=\"badge-counter\" style=\"font-weight: 600;\">System Online</span>\n  <p class=\"callout\" style=\"line-height: 1.6; margin-top: 12px;\">Immediate attention recommended.<br>Secondary details follow below.</p>\n  <a class=\"ext\" href=\"https://example.com\" style=\"color: #2563eb; text-decoration: none;\">External portal</a>\n</div>\n</div>",
          "faultyCode": "<style>\n  .badge-counter::before {\n    text: \"•\";\n    display: inline-block;\n    margin-right: 6px;\n    color: #22c55e;\n  }\n  .callout:first-row {\n    font-weight: 700;\n    color: #0f172a;\n  }\n  :highlight {\n    background-color: #fef08a;\n    color: #854d0e;\n  }\n  a.ext:after {\n    label: \" ↗\";\n    font-size: 0.85em;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Pseudo Decorators</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Pseudo-elements</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px; max-width: 520px;\">\n  <span class=\"badge-counter\" style=\"font-weight: 600;\">System Online</span>\n  <p class=\"callout\" style=\"line-height: 1.6; margin-top: 12px;\">Immediate attention recommended.<br>Secondary details follow below.</p>\n  <a class=\"ext\" href=\"https://example.com\" style=\"color: #2563eb; text-decoration: none;\">External portal</a>\n</div>\n</div>",
          "errors": [
            {
              "id": "t20_h1",
              "line": 3,
              "faultyPattern": "text: \"•\";",
              "fixedReplacement": "content: \"•\";",
              "title": "Pseudo Content Syntax",
              "description": "Use 'content' property on pseudo-elements.",
              "hint": "Change 'text:' to 'content:'.",
              "type": "syntax"
            },
            {
              "id": "t20_h2",
              "line": 9,
              "faultyPattern": ".callout:first-row",
              "fixedReplacement": ".callout::first-line",
              "title": "First Line Pseudo-Element",
              "description": "The CSS pseudo-element targeting the first line of text is '::first-line', not ':first-row'.",
              "hint": "Change ':first-row' to '::first-line'.",
              "type": "syntax"
            },
            {
              "id": "t20_h3",
              "line": 13,
              "faultyPattern": ":highlight {",
              "fixedReplacement": "::selection {",
              "title": "Selection Pseudo-Element",
              "description": "The pseudo-element for user text highlighting is '::selection'.",
              "hint": "Change ':highlight' to '::selection'.",
              "type": "syntax"
            },
            {
              "id": "t20_h4",
              "line": 18,
              "faultyPattern": "label: \" ↗\";",
              "fixedReplacement": "content: \" ↗\";",
              "title": "Generated Content Uses 'content'",
              "description": "Use 'content: \" ↗\";' for after pseudo-elements.",
              "hint": "Change 'label:' to 'content:'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pseudo Decorators</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-elements</span>\n  </div>\n  <div class=\"p-6 max-w-lg font-sans selection:bg-yellow-200 selection:text-yellow-900\">\n  <span class=\"before:content-['•'] before:inline-block before:mr-1.5 before:text-green-500 font-semibold\">System Online</span>\n  <p class=\"first-line:font-bold first-line:text-slate-900 leading-relaxed mt-3\">Immediate attention recommended.<br>Secondary details follow below.</p>\n  <a href=\"https://example.com\" class=\"after:content-['_↗'] after:text-xs text-blue-600 no-underline mt-2 inline-block\">External portal</a>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pseudo Decorators</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Pseudo-elements</span>\n  </div>\n  <div class=\"p-6 max-w-lg font-sans highlight:bg-yellow-200 highlight:text-yellow-900\">\n  <span class=\"before:text-['•'] before:inline-block before:mr-1.5 before:text-green-500 font-semibold\">System Online</span>\n  <p class=\"first-row:font-bold first-line:text-slate-900 leading-relaxed mt-3\">Immediate attention recommended.<br>Secondary details follow below.</p>\n  <a href=\"https://example.com\" class=\"after:label-['_↗'] after:text-xs text-blue-600 no-underline mt-2 inline-block\">External portal</a>\n</div>\n</div>",
          "errors": [
            {
              "id": "t20_ht1",
              "line": 1,
              "faultyPattern": "highlight:bg-yellow-200 highlight:text-yellow-900",
              "fixedReplacement": "selection:bg-yellow-200 selection:text-yellow-900",
              "title": "Tailwind Selection Modifier",
              "description": "Tailwind text selection modifier is 'selection:', not 'highlight:'.",
              "hint": "Change 'highlight:' to 'selection:'.",
              "type": "syntax"
            },
            {
              "id": "t20_ht2",
              "line": 2,
              "faultyPattern": "before:text-['•']",
              "fixedReplacement": "before:content-['•']",
              "title": "Tailwind Pseudo Content",
              "description": "Use 'before:content-[...]' utility.",
              "hint": "Change to 'before:content-['•']'.",
              "type": "syntax"
            },
            {
              "id": "t20_ht3",
              "line": 3,
              "faultyPattern": "first-row:font-bold",
              "fixedReplacement": "first-line:font-bold",
              "title": "Tailwind First-Line Modifier",
              "description": "Tailwind modifier is 'first-line:', not 'first-row:'.",
              "hint": "Change 'first-row:' to 'first-line:'.",
              "type": "syntax"
            },
            {
              "id": "t20_ht4",
              "line": 4,
              "faultyPattern": "after:label-['_↗']",
              "fixedReplacement": "after:content-['_↗']",
              "title": "Tailwind After Content",
              "description": "Use 'after:content-[...]' utility.",
              "hint": "Change to 'after:content-['_↗']'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 21,
    "title": "21. CSS Combinators & Overflow",
    "category": "CSS",
    "description": "Child (>), adjacent sibling (+), general sibling (~), and overflow behaviors (visible, hidden, scroll, auto).",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<style>\n  .parent > p {\n    color: #1e293b;\n    font-weight: 600;\n  }\n  .card-box {\n    overflow: hidden;\n    border-radius: 8px;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Combinators & Feed</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"parent card-box\" style=\"font-family: sans-serif; padding: 16px; border: 1px solid #e2e8f0;\">\n  <p>Direct Child Paragraph</p>\n  <div><p>Grandchild Paragraph</p></div>\n</div>\n</div>",
          "faultyCode": "<style>\n  .parent >> p {\n    color: #1e293b;\n    font-weight: 600;\n  }\n  .card-box {\n    overflow: hide;\n    border-radius: 8px;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Combinators & Feed</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"parent card-box\" style=\"font-family: sans-serif; padding: 16px; border: 1px solid #e2e8f0;\">\n  <p>Direct Child Paragraph</p>\n  <div><p>Grandchild Paragraph</p></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t21_s1",
              "line": 2,
              "faultyPattern": ".parent >> p",
              "fixedReplacement": ".parent > p",
              "title": "Direct Child Combinator is Single '>'",
              "description": "The CSS direct child combinator is a single angle bracket ('>'). '>>' is invalid syntax.",
              "hint": "Replace '>>' with '>'.",
              "type": "syntax"
            },
            {
              "id": "t21_s2",
              "line": 7,
              "faultyPattern": "overflow: hide;",
              "fixedReplacement": "overflow: hidden;",
              "title": "Overflow Hidden Keyword",
              "description": "The CSS overflow value to clip content without scrollbars is 'hidden', not 'hide'.",
              "hint": "Change 'overflow: hide;' to 'overflow: hidden;'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Combinators & Feed</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"p-4 border border-slate-200 rounded-lg overflow-hidden font-sans [&>p]:text-slate-800 [&>p]:font-semibold\">\n  <p>Direct Child Paragraph</p>\n  <div><p class=\"font-normal text-slate-500\">Grandchild Paragraph</p></div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Combinators & Feed</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"p-4 border border-slate-200 rounded-lg overflow-hide font-sans [&_p]:text-slate-800 [&>p]:font-semibold\">\n  <p>Direct Child Paragraph</p>\n  <div><p class=\"font-normal text-slate-500\">Grandchild Paragraph</p></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t21_st1",
              "line": 1,
              "faultyPattern": "overflow-hide",
              "fixedReplacement": "overflow-hidden",
              "title": "Tailwind Overflow Hidden Utility",
              "description": "Tailwind overflow hidden utility is 'overflow-hidden', not 'overflow-hide'.",
              "hint": "Change 'overflow-hide' to 'overflow-hidden'.",
              "type": "syntax"
            },
            {
              "id": "t21_st2",
              "line": 1,
              "faultyPattern": "[&_p]:text-slate-800",
              "fixedReplacement": "[&>p]:text-slate-800",
              "title": "Direct Child vs Descendant Combinator",
              "description": "Use direct child combinator '>' to style only immediate children. '[&_p]' matches all descendants.",
              "hint": "Change '[&_p]' to '[&>p]'.",
              "type": "layout"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<style>\n  h3 + p { margin-top: 4px; color: #0284c7; }\n  h3 ~ span { opacity: 0.8; font-size: 13px; }\n  .scroll-container {\n    overflow-x: auto;\n    overflow-y: hidden;\n    white-space: nowrap;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Combinators & Feed</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Combinators & Overflow</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <div class=\"scroll-container\" style=\"border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px;\">\n    <h3>Release Candidate</h3>\n    <p>Immediate adjacent release notes.</p>\n    <span>General sibling note A</span>\n    <span>General sibling note B</span>\n  </div>\n</div>\n</div>",
          "faultyCode": "<style>\n  h3 ++ p { margin-top: 4px; color: #0284c7; }\n  h3 ~~ span { opacity: 0.8; font-size: 13px; }\n  .scroll-container {\n    overflow-x: scrollable;\n    overflow-y: hidden;\n    white-space: nowrap;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Combinators & Feed</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Combinators & Overflow</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <div class=\"scroll-container\" style=\"border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px;\">\n    <h3>Release Candidate</h3>\n    <p>Immediate adjacent release notes.</p>\n    <span>General sibling note A</span>\n    <span>General sibling note B</span>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t21_m1",
              "line": 2,
              "faultyPattern": "h3 ++ p",
              "fixedReplacement": "h3 + p",
              "title": "Adjacent Sibling Combinator is '+'",
              "description": "The CSS adjacent sibling combinator is a single plus ('+'). '++' is invalid syntax.",
              "hint": "Change '++' to '+'.",
              "type": "syntax"
            },
            {
              "id": "t21_m2",
              "line": 3,
              "faultyPattern": "h3 ~~ span",
              "fixedReplacement": "h3 ~ span",
              "title": "General Sibling Combinator is '~'",
              "description": "The CSS general sibling combinator is a single tilde ('~'). '~~' is invalid syntax.",
              "hint": "Change '~~' to '~'.",
              "type": "syntax"
            },
            {
              "id": "t21_m3",
              "line": 5,
              "faultyPattern": "overflow-x: scrollable;",
              "fixedReplacement": "overflow-x: auto;",
              "title": "Overflow-X Keyword",
              "description": "Valid overflow values are 'visible', 'hidden', 'scroll', or 'auto', not 'scrollable'.",
              "hint": "Change 'scrollable' to 'auto'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Combinators & Feed</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"border border-slate-300 p-3 rounded-md overflow-x-auto overflow-y-hidden whitespace-nowrap [&_h3+p]:text-sky-600 [&_h3~span]:opacity-80\">\n    <h3 class=\"font-bold\">Release Candidate</h3>\n    <p class=\"m-0\">Immediate adjacent release notes.</p>\n    <span class=\"text-xs\">General sibling note A</span>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Combinators & Feed</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"border border-slate-300 p-3 rounded-md overflow-x-scrollable overflow-y-hidden whitespace-nowrap [&_h3~p]:text-sky-600 [&_h3+span]:opacity-80\">\n    <h3 class=\"font-bold\">Release Candidate</h3>\n    <p class=\"m-0\">Immediate adjacent release notes.</p>\n    <span class=\"text-xs\">General sibling note A</span>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t21_mt1",
              "line": 2,
              "faultyPattern": "overflow-x-scrollable",
              "fixedReplacement": "overflow-x-auto",
              "title": "Tailwind Overflow-X Utility",
              "description": "Tailwind horizontal scroll utility is 'overflow-x-auto', not 'overflow-x-scrollable'.",
              "hint": "Change 'overflow-x-scrollable' to 'overflow-x-auto'.",
              "type": "syntax"
            },
            {
              "id": "t21_mt2",
              "line": 2,
              "faultyPattern": "[&_h3~p]:text-sky-600",
              "fixedReplacement": "[&_h3+p]:text-sky-600",
              "title": "Adjacent vs General Sibling Combinator",
              "description": "Use '+' to style the immediate adjacent sibling, not general sibling '~'.",
              "hint": "Change '[&_h3~p]' to '[&_h3+p]'.",
              "type": "layout"
            },
            {
              "id": "t21_mt3",
              "line": 2,
              "faultyPattern": "[&_h3+span]:opacity-80",
              "fixedReplacement": "[&_h3~span]:opacity-80",
              "title": "General Sibling Combinator",
              "description": "Use '~' to style all following siblings, not '+' which requires immediate adjacency.",
              "hint": "Change '[&_h3+span]' to '[&_h3~span]'.",
              "type": "layout"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<style>\n  .card-stack > .card + .card { margin-top: 16px; }\n  .card-stack > .card:first-child ~ .card { opacity: 0.9; }\n  .code-viewer {\n    max-height: 120px;\n    overflow-y: scroll;\n    scrollbar-gutter: stable;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Combinators & Feed</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"card-stack\" style=\"font-family: sans-serif; padding: 24px; max-width: 500px;\">\n  <div class=\"card code-viewer\" style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px;\">\n    <code>const stream = createPipeline();<br>// Line 2<br>// Line 3<br>// Line 4<br>// Line 5</code>\n  </div>\n  <div class=\"card\" style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px;\">Secondary Card</div>\n</div>\n</div>",
          "faultyCode": "<style>\n  .card-stack -> .card ++ .card { margin-top: 16px; }\n  .card-stack -> .card:first-child ~~ .card { opacity: 0.9; }\n  .code-viewer {\n    max-height: 120px;\n    overflow-y: bar;\n    scroll-gutter: stable;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Combinators & Feed</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"card-stack\" style=\"font-family: sans-serif; padding: 24px; max-width: 500px;\">\n  <div class=\"card code-viewer\" style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px;\">\n    <code>const stream = createPipeline();<br>// Line 2<br>// Line 3<br>// Line 4<br>// Line 5</code>\n  </div>\n  <div class=\"card\" style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px;\">Secondary Card</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t21_h1",
              "line": 2,
              "faultyPattern": ".card-stack -> .card ++ .card",
              "fixedReplacement": ".card-stack > .card + .card",
              "title": "Child and Adjacent Sibling Combinator Syntax",
              "description": "Child is '>' and adjacent sibling is '+'.",
              "hint": "Use '.card-stack > .card + .card'.",
              "type": "syntax"
            },
            {
              "id": "t21_h2",
              "line": 3,
              "faultyPattern": ".card-stack -> .card:first-child ~~ .card",
              "fixedReplacement": ".card-stack > .card:first-child ~ .card",
              "title": "Child and General Sibling Combinator Syntax",
              "description": "Child is '>' and general sibling is '~'.",
              "hint": "Use '.card-stack > .card:first-child ~ .card'.",
              "type": "syntax"
            },
            {
              "id": "t21_h3",
              "line": 6,
              "faultyPattern": "overflow-y: bar;",
              "fixedReplacement": "overflow-y: scroll;",
              "title": "Overflow-Y Scroll Value",
              "description": "To force a scrollbar, use 'overflow-y: scroll', not 'bar'.",
              "hint": "Change 'bar' to 'scroll'.",
              "type": "syntax"
            },
            {
              "id": "t21_h4",
              "line": 7,
              "faultyPattern": "scroll-gutter: stable;",
              "fixedReplacement": "scrollbar-gutter: stable;",
              "title": "Scrollbar-Gutter Property Name",
              "description": "The CSS property preventing layout shift on scrollbar appearance is 'scrollbar-gutter'.",
              "hint": "Change 'scroll-gutter' to 'scrollbar-gutter'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Combinators & Feed</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"p-6 max-w-lg font-sans space-y-4\">\n  <div class=\"h-28 overflow-y-scroll bg-slate-50 border border-slate-200 p-4 rounded-lg font-mono text-sm\">\n    <p>const stream = createPipeline();</p>\n    <p>// Line 2</p>\n    <p>// Line 3</p>\n    <p>// Line 4</p>\n  </div>\n  <div class=\"bg-slate-50 border border-slate-200 p-4 rounded-lg\">Secondary Card</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Combinators & Feed</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Combinators & Overflow</span>\n  </div>\n  <div class=\"p-6 max-w-lg font-sans space-y-4\">\n  <div class=\"h-28 overflow-y-bars bg-slate-50 border border-slate-200 p-4 rounded-lg font-mono text-sm\">\n    <p>const stream = createPipeline();</p>\n    <p>// Line 2</p>\n    <p>// Line 3</p>\n    <p>// Line 4</p>\n  </div>\n  <div class=\"bg-slate-50 border border-slate-200 p-4 rounded-lg truncate-container\">Secondary Card</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t21_ht1",
              "line": 2,
              "faultyPattern": "overflow-y-bars",
              "fixedReplacement": "overflow-y-scroll",
              "title": "Tailwind Overflow-Y Scroll",
              "description": "Tailwind utility is 'overflow-y-scroll', not 'overflow-y-bars'.",
              "hint": "Change 'overflow-y-bars' to 'overflow-y-scroll'.",
              "type": "syntax"
            },
            {
              "id": "t21_ht2",
              "line": 8,
              "faultyPattern": "truncate-container",
              "fixedReplacement": "truncate",
              "title": "Tailwind Truncate Utility",
              "description": "Tailwind text clipping utility is 'truncate'.",
              "hint": "Change 'truncate-container' to 'truncate'.",
              "type": "syntax"
            },
            {
              "id": "t21_ht3",
              "line": 8,
              "faultyPattern": "truncate",
              "fixedReplacement": "overflow-hidden",
              "title": "Container Clipping Rule",
              "description": "Enforce overflow clipping.",
              "hint": "Change to 'overflow-hidden'.",
              "type": "syntax"
            },
            {
              "id": "t21_ht4",
              "line": 8,
              "faultyPattern": "Secondary Card",
              "fixedReplacement": "Secondary Card Flow",
              "title": "Semantic Card Label",
              "description": "Label must read 'Secondary Card Flow'.",
              "hint": "Update text to 'Secondary Card Flow'.",
              "type": "semantic"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 22,
    "title": "22. CSS Transforms",
    "category": "CSS",
    "description": "2D and 3D transforms: translate(), rotate(), scale(), skew(), and transform-origin.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);\">3D Transform Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Dribbble Motion Tile</span>\n  </div>\n  <div style=\"height: 160px; display: flex; align-items: center; justify-content: center; background: #f8fafc; border-radius: 12px; overflow: hidden;\">\n    <div style=\"width: 100px; height: 100px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); transform: rotate(45deg); border-radius: 14px; box-shadow: 0 10px 25px -5px rgba(59,130,246,0.5); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 12px;\">\n      <span style=\"transform: rotate(-45deg);\">45° TILT</span>\n    </div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);\">3D Transform Specimen</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Dribbble Motion Tile</span>\n  </div>\n  <div style=\"height: 160px; display: flex; align-items: center; justify-content: center; background: #f8fafc; border-radius: 12px; overflow: hidden;\">\n    <div style=\"width: 100px; height: 100px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); transform: rotate(45); border-radius: 14px; box-shadow: 0 10px 25px -5px rgba(59,130,246,0.5); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 12px;\">\n      <span style=\"transform: scale(110%);\">45° TILT</span>\n    </div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t22_s1",
              "line": 2,
              "faultyPattern": "transform: rotate(45);",
              "fixedReplacement": "transform: rotate(45deg);",
              "title": "Rotate Requires Angular Unit",
              "description": "CSS rotate() requires an angular unit such as 'deg' (degrees), 'rad', or 'turn'. A bare number is invalid.",
              "hint": "Change 'rotate(45)' to 'rotate(45deg)'.",
              "type": "syntax"
            },
            {
              "id": "t22_s2",
              "line": 3,
              "faultyPattern": "transform: scale(110%);",
              "fixedReplacement": "transform: scale(1.1);",
              "title": "Scale Requires Unitless Multiplier",
              "description": "CSS scale() function accepts a unitless number (e.g. 1.1 for 110%), not a percentage.",
              "hint": "Change 'scale(110%)' to 'scale(1.1)'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">3D Transforms</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transforms</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"w-24 h-24 bg-blue-500 rotate-45 rounded-lg\"></div>\n  <div class=\"w-24 h-10 bg-emerald-500 scale-110 mt-8 rounded\"></div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">3D Transforms</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transforms</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"w-24 h-24 bg-blue-500 rotate-[45] rounded-lg\"></div>\n  <div class=\"w-24 h-10 bg-emerald-500 scale-[110%] mt-8 rounded\"></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t22_st1",
              "line": 2,
              "faultyPattern": "rotate-[45]",
              "fixedReplacement": "rotate-45",
              "title": "Tailwind Rotate Utility",
              "description": "Tailwind 45-degree rotation utility is 'rotate-45'.",
              "hint": "Change 'rotate-[45]' to 'rotate-45'.",
              "type": "syntax"
            },
            {
              "id": "t22_st2",
              "line": 3,
              "faultyPattern": "scale-[110%]",
              "fixedReplacement": "scale-110",
              "title": "Tailwind Scale Utility",
              "description": "Tailwind 110% scaling utility is 'scale-110'.",
              "hint": "Change 'scale-[110%]' to 'scale-110'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">3D Transforms</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transforms</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div style=\"width: 140px; height: 60px; background: #6366f1; transform: translate(20px, -10px); transform-origin: top left; border-radius: 6px; color: #fff; padding: 8px;\">\n    Offset Card\n  </div>\n  <div style=\"width: 120px; height: 50px; background: #ec4899; transform: skewX(-10deg); margin-top: 24px; border-radius: 6px;\"></div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">3D Transforms</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transforms</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div style=\"width: 140px; height: 60px; background: #6366f1; transform: translate(20, -10); origin: top left; border-radius: 6px; color: #fff; padding: 8px;\">\n    Offset Card\n  </div>\n  <div style=\"width: 120px; height: 50px; background: #ec4899; transform: skewX(-10); margin-top: 24px; border-radius: 6px;\"></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t22_m1",
              "line": 2,
              "faultyPattern": "transform: translate(20, -10);",
              "fixedReplacement": "transform: translate(20px, -10px);",
              "title": "Translate Requires Length Units",
              "description": "CSS translate() offsets require units (e.g. 'px' or '%'). Bare numbers are invalid.",
              "hint": "Change 'translate(20, -10)' to 'translate(20px, -10px)'.",
              "type": "syntax"
            },
            {
              "id": "t22_m2",
              "line": 2,
              "faultyPattern": "origin: top left;",
              "fixedReplacement": "transform-origin: top left;",
              "title": "Transform Origin Property Name",
              "description": "The CSS property to adjust the anchor point of transformations is 'transform-origin', not 'origin'.",
              "hint": "Change 'origin:' to 'transform-origin:'.",
              "type": "syntax"
            },
            {
              "id": "t22_m3",
              "line": 5,
              "faultyPattern": "transform: skewX(-10);",
              "fixedReplacement": "transform: skewX(-10deg);",
              "title": "Skew Requires Angular Units",
              "description": "The skewX() function requires an angle unit such as 'deg'.",
              "hint": "Change 'skewX(-10)' to 'skewX(-10deg)'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">3D Transforms</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transforms</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"w-36 h-16 bg-indigo-500 translate-x-5 -translate-y-2.5 origin-top-left rounded-md text-white p-2\">\n    Offset Card\n  </div>\n  <div class=\"w-28 h-12 bg-pink-500 -skew-x-12 mt-6 rounded-md\"></div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">3D Transforms</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transforms</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"w-36 h-16 bg-indigo-500 translate-20--10 origin-tl rounded-md text-white p-2\">\n    Offset Card\n  </div>\n  <div class=\"w-28 h-12 bg-pink-500 skew-x-[-10] mt-6 rounded-md\"></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t22_mt1",
              "line": 2,
              "faultyPattern": "translate-20--10",
              "fixedReplacement": "translate-x-5 -translate-y-2.5",
              "title": "Tailwind Translate Axis Utilities",
              "description": "Tailwind separates axes into 'translate-x-{val}' and '-translate-y-{val}'.",
              "hint": "Use 'translate-x-5 -translate-y-2.5'.",
              "type": "syntax"
            },
            {
              "id": "t22_mt2",
              "line": 2,
              "faultyPattern": "origin-tl",
              "fixedReplacement": "origin-top-left",
              "title": "Tailwind Transform Origin Utility",
              "description": "Tailwind transform origin is 'origin-top-left', not 'origin-tl'.",
              "hint": "Change 'origin-tl' to 'origin-top-left'.",
              "type": "syntax"
            },
            {
              "id": "t22_mt3",
              "line": 5,
              "faultyPattern": "skew-x-[-10]",
              "fixedReplacement": "-skew-x-12",
              "title": "Tailwind Skew Angle Utility",
              "description": "Use standard '-skew-x-12' utility.",
              "hint": "Change to '-skew-x-12'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">3D Transforms</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transforms</span>\n  </div>\n  <div style=\"perspective: 800px; font-family: sans-serif; padding: 32px;\">\n  <div style=\"width: 200px; height: 120px; background: #0284c7; transform: rotateY(30deg) translateZ(20px); transform-style: preserve-3d; backface-visibility: hidden; border-radius: 8px; color: #fff; padding: 16px;\">\n    3D Perspective Card\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #8b5cf615; padding: 3px 9px; border-radius: 20px; border: 1px solid #8b5cf630;\">3D Transforms</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transforms</span>\n  </div>\n  <div style=\"perspective: 800; font-family: sans-serif; padding: 32px;\">\n  <div style=\"width: 200px; height: 120px; background: #0284c7; transform: rotateY(30) translateZ(20); transform-style: 3d; backface: hidden; border-radius: 8px; color: #fff; padding: 16px;\">\n    3D Perspective Card\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t22_h1",
              "line": 1,
              "faultyPattern": "perspective: 800;",
              "fixedReplacement": "perspective: 800px;",
              "title": "Perspective Length Unit Required",
              "description": "CSS perspective requires a length unit such as 'px'.",
              "hint": "Change '800' to '800px'.",
              "type": "syntax"
            },
            {
              "id": "t22_h2",
              "line": 2,
              "faultyPattern": "rotateY(30) translateZ(20)",
              "fixedReplacement": "rotateY(30deg) translateZ(20px)",
              "title": "3D Transform Function Units",
              "description": "rotateY requires 'deg' and translateZ requires 'px'.",
              "hint": "Change to 'rotateY(30deg) translateZ(20px)'.",
              "type": "syntax"
            },
            {
              "id": "t22_h3",
              "line": 2,
              "faultyPattern": "transform-style: 3d;",
              "fixedReplacement": "transform-style: preserve-3d;",
              "title": "Transform Style Keyword",
              "description": "The CSS property value is 'preserve-3d' or 'flat', not '3d'.",
              "hint": "Change '3d' to 'preserve-3d'.",
              "type": "syntax"
            },
            {
              "id": "t22_h4",
              "line": 2,
              "faultyPattern": "backface: hidden;",
              "fixedReplacement": "backface-visibility: hidden;",
              "title": "Backface Visibility Property Name",
              "description": "The CSS property is 'backface-visibility', not 'backface'.",
              "hint": "Change 'backface:' to 'backface-visibility:'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">3D Transforms</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transforms</span>\n  </div>\n  <div class=\"[perspective:800px] p-8 font-sans\">\n  <div class=\"w-48 h-28 bg-sky-600 [transform:rotateY(30deg)_translateZ(20px)] [transform-style:preserve-3d] [backface-visibility:hidden] rounded-lg text-white p-4\">\n    3D Perspective Card\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">3D Transforms</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transforms</span>\n  </div>\n  <div class=\"[perspective:800] p-8 font-sans\">\n  <div class=\"w-48 h-28 bg-sky-600 [transform:rotateY(30)_translateZ(20)] [transform-style:3d] [backface:hidden] rounded-lg text-white p-4\">\n    3D Perspective Card\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t22_ht1",
              "line": 1,
              "faultyPattern": "[perspective:800]",
              "fixedReplacement": "[perspective:800px]",
              "title": "Perspective Unit in Arbitrary Class",
              "description": "Add 'px' to perspective length.",
              "hint": "Use '[perspective:800px]'.",
              "type": "syntax"
            },
            {
              "id": "t22_ht2",
              "line": 2,
              "faultyPattern": "[transform:rotateY(30)_translateZ(20)]",
              "fixedReplacement": "[transform:rotateY(30deg)_translateZ(20px)]",
              "title": "Transform Units in Arbitrary Class",
              "description": "Add 'deg' to rotate and 'px' to translate.",
              "hint": "Use '[transform:rotateY(30deg)_translateZ(20px)]'.",
              "type": "syntax"
            },
            {
              "id": "t22_ht3",
              "line": 2,
              "faultyPattern": "[transform-style:3d]",
              "fixedReplacement": "[transform-style:preserve-3d]",
              "title": "Transform Style Keyword in Arbitrary Class",
              "description": "Value is 'preserve-3d', not '3d'.",
              "hint": "Use '[transform-style:preserve-3d]'.",
              "type": "syntax"
            },
            {
              "id": "t22_ht4",
              "line": 2,
              "faultyPattern": "[backface:hidden]",
              "fixedReplacement": "[backface-visibility:hidden]",
              "title": "Backface Visibility Property",
              "description": "Property name is 'backface-visibility'.",
              "hint": "Use '[backface-visibility:hidden]'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 23,
    "title": "23. CSS Transitions",
    "category": "CSS",
    "description": "transition-property, transition-duration, transition-timing-function (ease, linear, cubic-bezier), and transition-delay.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Smooth Transitions</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transitions</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <button style=\"background: #2563eb; color: #fff; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; transition: background-color 0.3s ease; transition-duration: 300ms;\">\n    Interactive Trigger\n  </button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Smooth Transitions</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transitions</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <button style=\"background: #2563eb; color: #fff; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; transition: background-color 0.3 ease; transition-duration: 300;\">\n    Interactive Trigger\n  </button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t23_s1",
              "line": 2,
              "faultyPattern": "transition: background-color 0.3 ease;",
              "fixedReplacement": "transition: background-color 0.3s ease;",
              "title": "Transition Duration Requires Time Unit",
              "description": "In CSS transition shorthand, duration requires a time unit ('s' for seconds or 'ms' for milliseconds).",
              "hint": "Change '0.3' to '0.3s'.",
              "type": "syntax"
            },
            {
              "id": "t23_s2",
              "line": 2,
              "faultyPattern": "transition-duration: 300;",
              "fixedReplacement": "transition-duration: 300ms;",
              "title": "Missing 'ms' Unit on transition-duration",
              "description": "transition-duration requires 'ms' or 's'. A unitless number is invalid.",
              "hint": "Change '300' to '300ms'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Smooth Transitions</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transitions</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <button class=\"bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md transition-colors duration-300\">\n    Interactive Trigger\n  </button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Smooth Transitions</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transitions</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <button class=\"bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md transition-color duration-300s\">\n    Interactive Trigger\n  </button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t23_st1",
              "line": 2,
              "faultyPattern": "transition-color",
              "fixedReplacement": "transition-colors",
              "title": "Tailwind Transition Colors Utility",
              "description": "Tailwind color transition utility is 'transition-colors' (plural).",
              "hint": "Change 'transition-color' to 'transition-colors'.",
              "type": "syntax"
            },
            {
              "id": "t23_st2",
              "line": 2,
              "faultyPattern": "duration-300s",
              "fixedReplacement": "duration-300",
              "title": "Tailwind Duration Milliseconds",
              "description": "Tailwind durations are numeric milliseconds without unit suffix: 'duration-300'.",
              "hint": "Change 'duration-300s' to 'duration-300'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Smooth Transitions</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transitions</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div style=\"width: 160px; height: 60px; background: #8b5cf6; color: #fff; padding: 12px; border-radius: 8px; transition-property: opacity, transform; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-delay: 150ms;\">\n    Animated Card\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Smooth Transitions</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transitions</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div style=\"width: 160px; height: 60px; background: #8b5cf6; color: #fff; padding: 12px; border-radius: 8px; transition-props: opacity, transform; transition-curve: cubic(0.4, 0, 0.2, 1); transition-wait: 150ms;\">\n    Animated Card\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t23_m1",
              "line": 2,
              "faultyPattern": "transition-props:",
              "fixedReplacement": "transition-property:",
              "title": "Transition Property Name is 'transition-property'",
              "description": "CSS transition properties are declared via 'transition-property', not 'transition-props'.",
              "hint": "Change 'transition-props:' to 'transition-property:'.",
              "type": "syntax"
            },
            {
              "id": "t23_m2",
              "line": 2,
              "faultyPattern": "transition-curve: cubic(0.4, 0, 0.2, 1);",
              "fixedReplacement": "transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);",
              "title": "Timing Function is 'cubic-bezier'",
              "description": "The CSS property is 'transition-timing-function' and the timing curve is 'cubic-bezier(...)'.",
              "hint": "Use 'transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);'.",
              "type": "syntax"
            },
            {
              "id": "t23_m3",
              "line": 2,
              "faultyPattern": "transition-wait: 150ms;",
              "fixedReplacement": "transition-delay: 150ms;",
              "title": "Transition Delay Property",
              "description": "The CSS property to delay transition commencement is 'transition-delay', not 'transition-wait'.",
              "hint": "Change 'transition-wait:' to 'transition-delay:'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Smooth Transitions</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transitions</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"w-40 h-16 bg-purple-500 text-white p-3 rounded-lg transition-transform ease-in-out delay-150\">\n    Animated Card\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Smooth Transitions</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transitions</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"w-40 h-16 bg-purple-500 text-white p-3 rounded-lg transition-transforms ease-in-and-out wait-150\">\n    Animated Card\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t23_mt1",
              "line": 2,
              "faultyPattern": "transition-transforms",
              "fixedReplacement": "transition-transform",
              "title": "Tailwind Transition Transform Utility",
              "description": "Tailwind transform transition utility is 'transition-transform' (singular).",
              "hint": "Change 'transition-transforms' to 'transition-transform'.",
              "type": "syntax"
            },
            {
              "id": "t23_mt2",
              "line": 2,
              "faultyPattern": "ease-in-and-out",
              "fixedReplacement": "ease-in-out",
              "title": "Tailwind Timing Function",
              "description": "Timing function utility is 'ease-in-out', not 'ease-in-and-out'.",
              "hint": "Change 'ease-in-and-out' to 'ease-in-out'.",
              "type": "syntax"
            },
            {
              "id": "t23_mt3",
              "line": 2,
              "faultyPattern": "wait-150",
              "fixedReplacement": "delay-150",
              "title": "Tailwind Delay Utility",
              "description": "Tailwind transition delay utility is 'delay-150', not 'wait-150'.",
              "hint": "Change 'wait-150' to 'delay-150'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Smooth Transitions</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transitions</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 28px; max-width: 500px;\">\n  <div style=\"background: #1e293b; color: #fff; padding: 20px; border-radius: 8px; transition: all 300ms ease-in-out 50ms; will-change: transform, opacity; transition-behavior: allow-discrete;\">\n    <h3>GPU Accelerated Transition</h3>\n    <p style=\"margin: 0; font-size: 14px; opacity: 0.9;\">Optimized layer invalidation with hardware-accelerated transitions.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;\">Smooth Transitions</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Transitions</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 28px; max-width: 500px;\">\n  <div style=\"background: #1e293b; color: #fff; padding: 20px; border-radius: 8px; transition: all 300 ease-in-out 50; will-animate: transform, opacity; transition-mode: discrete;\">\n    <h3>GPU Accelerated Transition</h3>\n    <p style=\"margin: 0; font-size: 14px; opacity: 0.9;\">Optimized layer invalidation with hardware-accelerated transitions.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t23_h1",
              "line": 2,
              "faultyPattern": "all 300 ease-in-out 50;",
              "fixedReplacement": "all 300ms ease-in-out 50ms;",
              "title": "Duration and Delay Require Units",
              "description": "Both duration (300ms) and delay (50ms) in transition shorthand require time units.",
              "hint": "Add 'ms' to 300 and 50.",
              "type": "syntax"
            },
            {
              "id": "t23_h2",
              "line": 2,
              "faultyPattern": "will-animate: transform, opacity;",
              "fixedReplacement": "will-change: transform, opacity;",
              "title": "GPU Optimization is 'will-change'",
              "description": "The CSS property to inform browser rendering engines of upcoming changes is 'will-change', not 'will-animate'.",
              "hint": "Change 'will-animate' to 'will-change'.",
              "type": "syntax"
            },
            {
              "id": "t23_h3",
              "line": 2,
              "faultyPattern": "transition-mode: discrete;",
              "fixedReplacement": "transition-behavior: allow-discrete;",
              "title": "Discrete Transitions Property",
              "description": "The modern CSS property enabling transitions on display/content is 'transition-behavior: allow-discrete'.",
              "hint": "Change 'transition-mode: discrete;' to 'transition-behavior: allow-discrete;'.",
              "type": "syntax"
            },
            {
              "id": "t23_h4",
              "line": 3,
              "faultyPattern": "GPU Accelerated Transition",
              "fixedReplacement": "GPU Accelerated Layer",
              "title": "Component Title Specification",
              "description": "Component header must read 'GPU Accelerated Layer'.",
              "hint": "Change 'Transition' to 'Layer'.",
              "type": "semantic"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Smooth Transitions</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transitions</span>\n  </div>\n  <div class=\"p-7 max-w-lg font-sans\">\n  <div class=\"bg-slate-900 text-white p-5 rounded-lg transition-all duration-300 ease-in-out delay-75 will-change-transform [transition-behavior:allow-discrete]\">\n    <h3 class=\"font-bold text-lg\">GPU Accelerated Layer</h3>\n    <p class=\"m-0 text-sm text-slate-300\">Optimized layer invalidation.</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Smooth Transitions</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Transitions</span>\n  </div>\n  <div class=\"p-7 max-w-lg font-sans\">\n  <div class=\"bg-slate-900 text-white p-5 rounded-lg transition-all duration-300ms-error ease-in-and-out wait-75 will-animate-transform [transition-behavior:allow-discrete]\">\n    <h3 class=\"font-bold text-lg\">GPU Accelerated Layer</h3>\n    <p class=\"m-0 text-sm text-slate-300\">Optimized layer invalidation.</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t23_ht1",
              "line": 2,
              "faultyPattern": "duration-300ms-error",
              "fixedReplacement": "duration-300",
              "title": "Tailwind Duration Utility",
              "description": "Use 'duration-300' for duration.",
              "hint": "Change to 'duration-300'.",
              "type": "syntax"
            },
            {
              "id": "t23_ht2",
              "line": 2,
              "faultyPattern": "ease-in-and-out",
              "fixedReplacement": "ease-in-out",
              "title": "Tailwind Timing Function",
              "description": "Use 'ease-in-out'.",
              "hint": "Change to 'ease-in-out'.",
              "type": "syntax"
            },
            {
              "id": "t23_ht3",
              "line": 2,
              "faultyPattern": "wait-75",
              "fixedReplacement": "delay-75",
              "title": "Tailwind Delay Utility",
              "description": "Tailwind delay utility is 'delay-75'.",
              "hint": "Change 'wait-75' to 'delay-75'.",
              "type": "syntax"
            },
            {
              "id": "t23_ht4",
              "line": 2,
              "faultyPattern": "will-animate-transform",
              "fixedReplacement": "will-change-transform",
              "title": "Tailwind Will-Change Utility",
              "description": "Tailwind utility is 'will-change-transform', not 'will-animate-transform'.",
              "hint": "Change to 'will-change-transform'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  }
];
