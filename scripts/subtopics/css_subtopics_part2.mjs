// CSS Track Part 2: Subtopics 24 to 33 (Pinterest-Grade UI Templates)
export const cssSubtopicsPart2 = [
  {
    "id": 24,
    "title": "24. CSS Flexbox: Direction & Wrapping",
    "category": "CSS",
    "description": "flex-direction (row, column, row-reverse, column-reverse) and flex-wrap (nowrap, wrap, wrap-reverse).",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;\">Pinterest Card Flow</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Flex Direction & Wrap</span>\n  </div>\n  <div style=\"display: flex; flex-direction: column; gap: 12px; font-family: sans-serif; padding: 16px; max-width: 320px; margin: 0 auto; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;\">\n    <div style=\"display: flex; align-items: center; justify-content: space-between; background: #3b82f6; color: #fff; padding: 12px 14px; border-radius: 8px;\">\n      <div style=\"font-weight: 700; font-size: 13px;\">Top Header Stack</div>\n      <span style=\"font-size: 10px; background: rgba(255,255,255,0.25); padding: 2px 6px; border-radius: 4px;\">Primary</span>\n    </div>\n    <div style=\"background: #ffffff; color: #334155; padding: 12px 14px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 12px;\">\n      <div style=\"font-weight: 600; color: #0f172a; margin-bottom: 4px;\">Sub-Section Flow</div>\n      <div style=\"color: #64748b; font-size: 11px;\">Vertical flex items adapt flawlessly on mobile screens.</div>\n    </div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;\">Pinterest Card Flow</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">Flex Direction & Wrap</span>\n  </div>\n  <div style=\"display: flex; flex-direction: row; gap: 12; font-family: sans-serif; padding: 16px; max-width: 320px; margin: 0 auto; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;\">\n    <div style=\"display: flex; align-items: center; justify-content: space-between; background: #3b82f6; color: #fff; padding: 12px 14px; border-radius: 8px;\">\n      <div style=\"font-weight: 700; font-size: 13px;\">Top Header Stack</div>\n      <span style=\"font-size: 10px; background: rgba(255,255,255,0.25); padding: 2px 6px; border-radius: 4px;\">Primary</span>\n    </div>\n    <div style=\"background: #ffffff; color: #334155; padding: 12px 14px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 12px;\">\n      <div style=\"font-weight: 600; color: #0f172a; margin-bottom: 4px;\">Sub-Section Flow</div>\n      <div style=\"color: #64748b; font-size: 11px;\">Vertical flex items adapt flawlessly on mobile screens.</div>\n    </div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t24_s1",
              "line": 1,
              "faultyPattern": "flex-direction: row;",
              "fixedReplacement": "flex-direction: column;",
              "title": "Vertical Stacking Requires Column Direction",
              "description": "To stack flex items vertically, the main axis must be set to 'flex-direction: column'. 'row' aligns items horizontally.",
              "hint": "Change 'flex-direction: row;' to 'flex-direction: column;'.",
              "type": "layout"
            },
            {
              "id": "t24_s2",
              "line": 1,
              "faultyPattern": "gap: 12;",
              "fixedReplacement": "gap: 12px;",
              "title": "Missing Measurement Unit on Gap",
              "description": "CSS gap property requires length units (e.g. 12px). A unitless number is invalid.",
              "hint": "Add 'px' to 12.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Direction & Wrap</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div class=\"flex flex-col gap-3 font-sans p-4 max-w-xs bg-slate-50 rounded-lg\">\n  <div class=\"bg-blue-500 text-white p-3 rounded\">Top Header Stack</div>\n  <div class=\"bg-slate-500 text-white p-3 rounded\">Sub-Section Flow</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Direction & Wrap</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div class=\"flex flex-row gap-3 font-sans p-4 max-w-xs bg-slate-50 rounded-lg items-fill\">\n  <div class=\"bg-blue-500 text-white p-3 rounded\">Top Header Stack</div>\n  <div class=\"bg-slate-500 text-white p-3 rounded\">Sub-Section Flow</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t24_st1",
              "line": 1,
              "faultyPattern": "flex-row",
              "fixedReplacement": "flex-col",
              "title": "Tailwind Column Direction Utility",
              "description": "Tailwind uses 'flex-col' for vertical flex direction, not 'flex-row'.",
              "hint": "Change 'flex-row' to 'flex-col'.",
              "type": "layout"
            },
            {
              "id": "t24_st2",
              "line": 1,
              "faultyPattern": "items-fill",
              "fixedReplacement": "items-stretch",
              "title": "Cross-Axis Stretch Utility",
              "description": "Tailwind cross-axis stretch is 'items-stretch', not 'items-fill'.",
              "hint": "Change 'items-fill' to 'items-stretch'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;\">Flex Direction & Wrap</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div style=\"display: flex; flex-direction: column; flex-wrap: wrap; align-content: flex-start; max-height: 220px; gap: 10px; font-family: sans-serif; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px;\">\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 1</span>\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 2</span>\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 3</span>\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 4</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;\">Flex Direction & Wrap</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div style=\"display: flex; flex-direction: row; flex-wrap: nowrap; align-content: start-nowrap; max-height: 220px; gap: 10px; font-family: sans-serif; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px;\">\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 1</span>\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 2</span>\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 3</span>\n  <span style=\"background: #e0e7ff; color: #3730a3; padding: 8px 14px; border-radius: 4px;\">Node 4</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t24_m1",
              "line": 1,
              "faultyPattern": "flex-direction: row;",
              "fixedReplacement": "flex-direction: column;",
              "title": "Column Flow Layout",
              "description": "The container requires column flow direction to wrap into vertical columns.",
              "hint": "Change 'flex-direction: row;' to 'flex-direction: column;'.",
              "type": "layout"
            },
            {
              "id": "t24_m2",
              "line": 1,
              "faultyPattern": "flex-wrap: nowrap;",
              "fixedReplacement": "flex-wrap: wrap;",
              "title": "Flex Wrap Enablement",
              "description": "Items overflow the fixed container height unless 'flex-wrap: wrap' is enabled.",
              "hint": "Change 'nowrap' to 'wrap'.",
              "type": "layout"
            },
            {
              "id": "t24_m3",
              "line": 1,
              "faultyPattern": "align-content: start-nowrap;",
              "fixedReplacement": "align-content: flex-start;",
              "title": "Align-Content Keyword Syntax",
              "description": "The cross-axis multi-line alignment property accepts 'flex-start', not 'start-nowrap'.",
              "hint": "Change 'start-nowrap' to 'flex-start'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Direction & Wrap</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div class=\"flex flex-col flex-wrap content-start max-h-56 gap-2.5 p-4 border border-slate-300 rounded-lg font-sans\">\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 1</span>\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 2</span>\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 3</span>\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 4</span>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Direction & Wrap</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div class=\"flex flex-row flex-nowrap content-auto max-h-56 gap-2.5 p-4 border border-slate-300 rounded-lg font-sans\">\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 1</span>\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 2</span>\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 3</span>\n  <span class=\"bg-indigo-100 text-indigo-800 px-3 py-2 rounded\">Node 4</span>\n</div>\n</div>",
          "errors": [
            {
              "id": "t24_mt1",
              "line": 1,
              "faultyPattern": "flex-row",
              "fixedReplacement": "flex-col",
              "title": "Tailwind Column Direction",
              "description": "Change 'flex-row' to 'flex-col'.",
              "hint": "Use 'flex-col'.",
              "type": "layout"
            },
            {
              "id": "t24_mt2",
              "line": 1,
              "faultyPattern": "flex-nowrap",
              "fixedReplacement": "flex-wrap",
              "title": "Tailwind Flex Wrap Utility",
              "description": "Enable multi-line wrapping with 'flex-wrap'.",
              "hint": "Change 'flex-nowrap' to 'flex-wrap'.",
              "type": "layout"
            },
            {
              "id": "t24_mt3",
              "line": 1,
              "faultyPattern": "content-auto",
              "fixedReplacement": "content-start",
              "title": "Tailwind Cross-Axis Alignment",
              "description": "Tailwind utility is 'content-start', not 'content-auto'.",
              "hint": "Change 'content-auto' to 'content-start'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;\">Flex Direction & Wrap</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div style=\"display: flex; flex-direction: column-reverse; flex-wrap: wrap-reverse; justify-content: space-evenly; gap: 16px; max-height: 300px; font-family: sans-serif; padding: 24px; background: #0f172a; border-radius: 12px;\">\n  <div style=\"background: #1e293b; color: #38bdf8; padding: 14px; border-radius: 6px;\">Telemetry Pipeline A</div>\n  <div style=\"background: #1e293b; color: #38bdf8; padding: 14px; border-radius: 6px;\">Telemetry Pipeline B</div>\n  <div style=\"background: #1e293b; color: #38bdf8; padding: 14px; border-radius: 6px;\">Telemetry Pipeline C</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;\">Flex Direction & Wrap</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div style=\"display: flex; flex-direction: row-reverse; flex-wrap: reverse; justify-content: evenly; gap: 16; max-height: 300px; font-family: sans-serif; padding: 24px; background: #0f172a; border-radius: 12px;\">\n  <div style=\"background: #1e293b; color: #38bdf8; padding: 14px; border-radius: 6px;\">Telemetry Pipeline A</div>\n  <div style=\"background: #1e293b; color: #38bdf8; padding: 14px; border-radius: 6px;\">Telemetry Pipeline B</div>\n  <div style=\"background: #1e293b; color: #38bdf8; padding: 14px; border-radius: 6px;\">Telemetry Pipeline C</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t24_h1",
              "line": 1,
              "faultyPattern": "flex-direction: row-reverse;",
              "fixedReplacement": "flex-direction: column-reverse;",
              "title": "Reverse Column Layout",
              "description": "To reverse vertical flow order, use 'flex-direction: column-reverse'.",
              "hint": "Change 'row-reverse' to 'column-reverse'.",
              "type": "layout"
            },
            {
              "id": "t24_h2",
              "line": 1,
              "faultyPattern": "flex-wrap: reverse;",
              "fixedReplacement": "flex-wrap: wrap-reverse;",
              "title": "Wrap-Reverse Keyword",
              "description": "The CSS wrap direction keyword is 'wrap-reverse', not 'reverse'.",
              "hint": "Change 'flex-wrap: reverse;' to 'flex-wrap: wrap-reverse;'.",
              "type": "syntax"
            },
            {
              "id": "t24_h3",
              "line": 1,
              "faultyPattern": "justify-content: evenly;",
              "fixedReplacement": "justify-content: space-evenly;",
              "title": "Justify-Content Space Keyword",
              "description": "The CSS alignment keyword is 'space-evenly', not 'evenly'.",
              "hint": "Change 'evenly' to 'space-evenly'.",
              "type": "syntax"
            },
            {
              "id": "t24_h4",
              "line": 1,
              "faultyPattern": "gap: 16;",
              "fixedReplacement": "gap: 16px;",
              "title": "Missing Length Unit on Gap",
              "description": "Gap values require length units e.g. 16px.",
              "hint": "Add 'px' to 16.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Direction & Wrap</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div class=\"flex flex-col-reverse flex-wrap-reverse justify-evenly gap-4 max-h-72 p-6 bg-slate-900 rounded-xl font-sans\">\n  <div class=\"bg-slate-800 text-sky-400 p-3.5 rounded-md\">Telemetry Pipeline A</div>\n  <div class=\"bg-slate-800 text-sky-400 p-3.5 rounded-md\">Telemetry Pipeline B</div>\n  <div class=\"bg-slate-800 text-sky-400 p-3.5 rounded-md\">Telemetry Pipeline C</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Direction & Wrap</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Direction & Wrapping</span>\n  </div>\n  <div class=\"flex flex-row-reverse flex-reverse justify-space-evenly gap-[16] max-h-72 p-6 bg-slate-900 rounded-xl font-sans\">\n  <div class=\"bg-slate-800 text-sky-400 p-3.5 rounded-md\">Telemetry Pipeline A</div>\n  <div class=\"bg-slate-800 text-sky-400 p-3.5 rounded-md\">Telemetry Pipeline B</div>\n  <div class=\"bg-slate-800 text-sky-400 p-3.5 rounded-md\">Telemetry Pipeline C</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t24_ht1",
              "line": 1,
              "faultyPattern": "flex-row-reverse",
              "fixedReplacement": "flex-col-reverse",
              "title": "Tailwind Column Reverse Utility",
              "description": "Tailwind column reverse utility is 'flex-col-reverse'.",
              "hint": "Change 'flex-row-reverse' to 'flex-col-reverse'.",
              "type": "layout"
            },
            {
              "id": "t24_ht2",
              "line": 1,
              "faultyPattern": "flex-reverse",
              "fixedReplacement": "flex-wrap-reverse",
              "title": "Tailwind Wrap Reverse Utility",
              "description": "Tailwind wrap reverse utility is 'flex-wrap-reverse'.",
              "hint": "Change 'flex-reverse' to 'flex-wrap-reverse'.",
              "type": "syntax"
            },
            {
              "id": "t24_ht3",
              "line": 1,
              "faultyPattern": "justify-space-evenly",
              "fixedReplacement": "justify-evenly",
              "title": "Tailwind Justify Evenly Utility",
              "description": "Tailwind space-evenly utility is 'justify-evenly'.",
              "hint": "Change 'justify-space-evenly' to 'justify-evenly'.",
              "type": "syntax"
            },
            {
              "id": "t24_ht4",
              "line": 1,
              "faultyPattern": "gap-[16]",
              "fixedReplacement": "gap-4",
              "title": "Tailwind Gap 16px Utility",
              "description": "Standard 16px gap is 'gap-4'.",
              "hint": "Change 'gap-[16]' to 'gap-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 25,
    "title": "25. CSS Flexbox: Alignment & Justification",
    "category": "CSS",
    "description": "Main axis (justify-content) and cross axis (align-items, align-self) alignment rules.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.05em; background: #818cf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #818cf830;\">Flex Alignment Hub</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div style=\"display: flex; justify-content: space-between; align-items: center; font-family: sans-serif; padding: 16px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;\">\n  <h3 style=\"margin: 0; font-size: 18px;\">Dashboard Header</h3>\n  <button style=\"background: #2563eb; color: #fff; padding: 8px 16px; border: none; border-radius: 4px;\">Refresh</button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.05em; background: #818cf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #818cf830;\">Flex Alignment Hub</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div style=\"display: flex; justify-content: flex-start; align-items: middle; font-family: sans-serif; padding: 16px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;\">\n  <h3 style=\"margin: 0; font-size: 18px;\">Dashboard Header</h3>\n  <button style=\"background: #2563eb; color: #fff; padding: 8px 16px; border: none; border-radius: 4px;\">Refresh</button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t25_s1",
              "line": 1,
              "faultyPattern": "justify-content: flex-start;",
              "fixedReplacement": "justify-content: space-between;",
              "title": "Header Spread Requires 'space-between'",
              "description": "To push the title to the left and button to the right edges, use 'justify-content: space-between'.",
              "hint": "Change 'flex-start' to 'space-between'.",
              "type": "layout"
            },
            {
              "id": "t25_s2",
              "line": 1,
              "faultyPattern": "align-items: middle;",
              "fixedReplacement": "align-items: center;",
              "title": "Cross Axis Center Keyword is 'center'",
              "description": "In Flexbox, cross-axis centering uses 'align-items: center'. 'middle' is only valid for vertical-align in inline/table contexts.",
              "hint": "Change 'middle' to 'center'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Alignment Hub</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div class=\"flex justify-between items-center font-sans p-4 bg-white border border-slate-200 rounded-lg\">\n  <h3 class=\"m-0 text-lg font-bold\">Dashboard Header</h3>\n  <button class=\"bg-blue-600 text-white px-4 py-2 rounded\">Refresh</button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Alignment Hub</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div class=\"flex justify-start items-middle font-sans p-4 bg-white border border-slate-200 rounded-lg\">\n  <h3 class=\"m-0 text-lg font-bold\">Dashboard Header</h3>\n  <button class=\"bg-blue-600 text-white px-4 py-2 rounded\">Refresh</button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t25_st1",
              "line": 1,
              "faultyPattern": "justify-start",
              "fixedReplacement": "justify-between",
              "title": "Tailwind Justify-Between Utility",
              "description": "Tailwind space-between utility is 'justify-between'.",
              "hint": "Change 'justify-start' to 'justify-between'.",
              "type": "layout"
            },
            {
              "id": "t25_st2",
              "line": 1,
              "faultyPattern": "items-middle",
              "fixedReplacement": "items-center",
              "title": "Tailwind Align-Items Center",
              "description": "Cross-axis centering utility is 'items-center', not 'items-middle'.",
              "hint": "Change 'items-middle' to 'items-center'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.05em; background: #818cf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #818cf830;\">Flex Alignment Hub</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div style=\"display: flex; justify-content: center; align-items: stretch; gap: 16px; height: 160px; font-family: sans-serif; padding: 20px; background: #f1f5f9; border-radius: 8px;\">\n  <div style=\"background: #fff; padding: 16px; border: 1px solid #cbd5e1; border-radius: 6px; width: 140px;\">Panel A (Stretched)</div>\n  <div style=\"background: #fff; padding: 16px; border: 1px solid #cbd5e1; border-radius: 6px; width: 140px;\">Panel B (Stretched)</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.05em; background: #818cf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #818cf830;\">Flex Alignment Hub</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div style=\"display: flex; justify-items: center; align-content: stretch; flex-gap: 16px; height: 160px; font-family: sans-serif; padding: 20px; background: #f1f5f9; border-radius: 8px;\">\n  <div style=\"background: #fff; padding: 16px; border: 1px solid #cbd5e1; border-radius: 6px; width: 140px;\">Panel A (Stretched)</div>\n  <div style=\"background: #fff; padding: 16px; border: 1px solid #cbd5e1; border-radius: 6px; width: 140px;\">Panel B (Stretched)</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t25_m1",
              "line": 1,
              "faultyPattern": "justify-items: center;",
              "fixedReplacement": "justify-content: center;",
              "title": "justify-items Does Not Apply to Flexbox",
              "description": "'justify-items' is only valid in CSS Grid. Flexbox containers align items on the main axis with 'justify-content'.",
              "hint": "Change 'justify-items' to 'justify-content'.",
              "type": "layout"
            },
            {
              "id": "t25_m2",
              "line": 1,
              "faultyPattern": "align-content: stretch;",
              "fixedReplacement": "align-items: stretch;",
              "title": "Single Line Cross Axis Alignment",
              "description": "In single-line flex containers, use 'align-items: stretch'. 'align-content' only applies when lines wrap.",
              "hint": "Change 'align-content' to 'align-items'.",
              "type": "layout"
            },
            {
              "id": "t25_m3",
              "line": 1,
              "faultyPattern": "flex-gap: 16px;",
              "fixedReplacement": "gap: 16px;",
              "title": "Gap Property Syntax",
              "description": "The CSS property is 'gap', not 'flex-gap'.",
              "hint": "Change 'flex-gap' to 'gap'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Alignment Hub</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div class=\"flex justify-center items-stretch gap-4 h-40 p-5 bg-slate-100 rounded-lg font-sans\">\n  <div class=\"bg-white p-4 border border-slate-300 rounded-md w-36\">Panel A</div>\n  <div class=\"bg-white p-4 border border-slate-300 rounded-md w-36\">Panel B</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Alignment Hub</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div class=\"flex justify-items-center content-stretch flex-gap-4 h-40 p-5 bg-slate-100 rounded-lg font-sans\">\n  <div class=\"bg-white p-4 border border-slate-300 rounded-md w-36\">Panel A</div>\n  <div class=\"bg-white p-4 border border-slate-300 rounded-md w-36\">Panel B</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t25_mt1",
              "line": 1,
              "faultyPattern": "justify-items-center",
              "fixedReplacement": "justify-center",
              "title": "Tailwind Justify Center Utility",
              "description": "Flex main axis centering is 'justify-center', not 'justify-items-center'.",
              "hint": "Change 'justify-items-center' to 'justify-center'.",
              "type": "layout"
            },
            {
              "id": "t25_mt2",
              "line": 1,
              "faultyPattern": "content-stretch",
              "fixedReplacement": "items-stretch",
              "title": "Tailwind Align Items Stretch",
              "description": "Single-line cross-axis stretch is 'items-stretch'.",
              "hint": "Change 'content-stretch' to 'items-stretch'.",
              "type": "layout"
            },
            {
              "id": "t25_mt3",
              "line": 1,
              "faultyPattern": "flex-gap-4",
              "fixedReplacement": "gap-4",
              "title": "Tailwind Gap Utility",
              "description": "Tailwind gap utility is 'gap-4', not 'flex-gap-4'.",
              "hint": "Change 'flex-gap-4' to 'gap-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.05em; background: #818cf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #818cf830;\">Flex Alignment Hub</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div style=\"display: flex; justify-content: space-around; align-items: baseline; row-gap: 20px; font-family: sans-serif; padding: 24px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;\">\n  <span style=\"font-size: 32px; font-weight: bold; color: #0284c7;\">$99</span>\n  <span style=\"font-size: 14px; color: #64748b;\">/month billed annually</span>\n  <button style=\"align-self: flex-end; background: #0284c7; color: #fff; padding: 8px 16px; border: none; border-radius: 4px;\">Subscribe</button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.05em; background: #818cf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #818cf830;\">Flex Alignment Hub</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div style=\"display: flex; justify-content: around; align-items: base; gap-row: 20px; font-family: sans-serif; padding: 24px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;\">\n  <span style=\"font-size: 32px; font-weight: bold; color: #0284c7;\">$99</span>\n  <span style=\"font-size: 14px; color: #64748b;\">/month billed annually</span>\n  <button style=\"align-self: bottom; background: #0284c7; color: #fff; padding: 8px 16px; border: none; border-radius: 4px;\">Subscribe</button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t25_h1",
              "line": 1,
              "faultyPattern": "justify-content: around;",
              "fixedReplacement": "justify-content: space-around;",
              "title": "Space-Around Keyword",
              "description": "The CSS keyword is 'space-around', not 'around'.",
              "hint": "Change 'around' to 'space-around'.",
              "type": "syntax"
            },
            {
              "id": "t25_h2",
              "line": 1,
              "faultyPattern": "align-items: base;",
              "fixedReplacement": "align-items: baseline;",
              "title": "Baseline Alignment Keyword",
              "description": "Aligning text baselines requires 'align-items: baseline', not 'base'.",
              "hint": "Change 'base' to 'baseline'.",
              "type": "syntax"
            },
            {
              "id": "t25_h3",
              "line": 1,
              "faultyPattern": "gap-row: 20px;",
              "fixedReplacement": "row-gap: 20px;",
              "title": "Row Gap Property Name",
              "description": "The CSS property is 'row-gap', not 'gap-row'.",
              "hint": "Change 'gap-row' to 'row-gap'.",
              "type": "syntax"
            },
            {
              "id": "t25_h4",
              "line": 4,
              "faultyPattern": "align-self: bottom;",
              "fixedReplacement": "align-self: flex-end;",
              "title": "Align-Self Cross Axis Keyword",
              "description": "In Flexbox, cross-axis bottom alignment is 'align-self: flex-end', not 'bottom'.",
              "hint": "Change 'bottom' to 'flex-end'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Alignment Hub</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div class=\"flex justify-around items-baseline gap-y-5 p-6 bg-white border border-slate-200 rounded-xl font-sans\">\n  <span class=\"text-3xl font-bold text-sky-600\">$99</span>\n  <span class=\"text-sm text-slate-500\">/month billed annually</span>\n  <button class=\"self-end bg-sky-600 text-white px-4 py-2 rounded\">Subscribe</button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Alignment Hub</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Alignment & Justification</span>\n  </div>\n  <div class=\"flex justify-space-around items-base gap-row-5 p-6 bg-white border border-slate-200 rounded-xl font-sans\">\n  <span class=\"text-3xl font-bold text-sky-600\">$99</span>\n  <span class=\"text-sm text-slate-500\">/month billed annually</span>\n  <button class=\"self-bottom bg-sky-600 text-white px-4 py-2 rounded\">Subscribe</button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t25_ht1",
              "line": 1,
              "faultyPattern": "justify-space-around",
              "fixedReplacement": "justify-around",
              "title": "Tailwind Justify Around Utility",
              "description": "Tailwind utility is 'justify-around'.",
              "hint": "Change 'justify-space-around' to 'justify-around'.",
              "type": "syntax"
            },
            {
              "id": "t25_ht2",
              "line": 1,
              "faultyPattern": "items-base",
              "fixedReplacement": "items-baseline",
              "title": "Tailwind Baseline Alignment",
              "description": "Baseline alignment utility is 'items-baseline'.",
              "hint": "Change 'items-base' to 'items-baseline'.",
              "type": "syntax"
            },
            {
              "id": "t25_ht3",
              "line": 1,
              "faultyPattern": "gap-row-5",
              "fixedReplacement": "gap-y-5",
              "title": "Tailwind Row Gap Utility",
              "description": "Tailwind row gap is 'gap-y-5', not 'gap-row-5'.",
              "hint": "Change 'gap-row-5' to 'gap-y-5'.",
              "type": "syntax"
            },
            {
              "id": "t25_ht4",
              "line": 4,
              "faultyPattern": "self-bottom",
              "fixedReplacement": "self-end",
              "title": "Tailwind Align-Self Utility",
              "description": "Tailwind cross-axis end utility is 'self-end', not 'self-bottom'.",
              "hint": "Change 'self-bottom' to 'self-end'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 26,
    "title": "26. CSS Flexbox: Item Sizing & Ordering",
    "category": "CSS",
    "description": "flex-grow, flex-shrink, flex-basis shorthand, and order reordering properties.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Flex Sizing & Order</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div style=\"display: flex; gap: 12px; font-family: sans-serif; padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px;\">\n  <div style=\"flex-grow: 1; flex-shrink: 0; background: #e0f2fe; padding: 12px; border-radius: 4px;\">Dynamic Main Content Area</div>\n  <div style=\"width: 100px; background: #f1f5f9; padding: 12px; border-radius: 4px;\">Fixed Sidebar</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Flex Sizing & Order</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div style=\"display: flex; gap: 12px; font-family: sans-serif; padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px;\">\n  <div style=\"flex-grow: true; flex-shrink: none; background: #e0f2fe; padding: 12px; border-radius: 4px;\">Dynamic Main Content Area</div>\n  <div style=\"width: 100px; background: #f1f5f9; padding: 12px; border-radius: 4px;\">Fixed Sidebar</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t26_s1",
              "line": 2,
              "faultyPattern": "flex-grow: true;",
              "fixedReplacement": "flex-grow: 1;",
              "title": "Flex-Grow Requires Numeric Factor",
              "description": "flex-grow must be a non-negative number (e.g. 1). 'true' is invalid syntax.",
              "hint": "Change 'true' to '1'.",
              "type": "syntax"
            },
            {
              "id": "t26_s2",
              "line": 2,
              "faultyPattern": "flex-shrink: none;",
              "fixedReplacement": "flex-shrink: 0;",
              "title": "Flex-Shrink Requires Numeric Factor",
              "description": "To prevent shrinking, set 'flex-shrink: 0'. 'none' is invalid syntax.",
              "hint": "Change 'none' to '0'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Sizing & Order</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div class=\"flex gap-3 font-sans p-4 border border-slate-300 rounded-lg\">\n  <div class=\"grow shrink-0 bg-sky-100 p-3 rounded\">Dynamic Main Content Area</div>\n  <div class=\"w-24 bg-slate-100 p-3 rounded\">Fixed Sidebar</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Sizing & Order</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div class=\"flex gap-3 font-sans p-4 border border-slate-300 rounded-lg\">\n  <div class=\"flex-grow flex-shrink-none bg-sky-100 p-3 rounded\">Dynamic Main Content Area</div>\n  <div class=\"w-24 bg-slate-100 p-3 rounded\">Fixed Sidebar</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t26_st1",
              "line": 2,
              "faultyPattern": "flex-grow",
              "fixedReplacement": "grow",
              "title": "Tailwind Grow Utility",
              "description": "Tailwind standard flex-grow utility is 'grow'.",
              "hint": "Change 'flex-grow' to 'grow'.",
              "type": "syntax"
            },
            {
              "id": "t26_st2",
              "line": 2,
              "faultyPattern": "flex-shrink-none",
              "fixedReplacement": "shrink-0",
              "title": "Tailwind Shrink Zero Utility",
              "description": "Tailwind flex-shrink: 0 utility is 'shrink-0', not 'flex-shrink-none'.",
              "hint": "Change 'flex-shrink-none' to 'shrink-0'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Flex Sizing & Order</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div style=\"display: flex; gap: 16px; font-family: sans-serif; padding: 20px; background: #f8fafc; border-radius: 8px;\">\n  <div style=\"flex: 1 1 0%; order: 2; align-self: center; background: #fff; padding: 16px; border: 1px solid #cbd5e1; border-radius: 6px;\">Panel Primary (Reordered)</div>\n  <div style=\"flex: 0 0 120px; order: 1; background: #e2e8f0; padding: 16px; border-radius: 6px;\">Nav Badge</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Flex Sizing & Order</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div style=\"display: flex; gap: 16px; font-family: sans-serif; padding: 20px; background: #f8fafc; border-radius: 8px;\">\n  <div style=\"flex: 1 1 0; item-order: 2; align-item: center; background: #fff; padding: 16px; border: 1px solid #cbd5e1; border-radius: 6px;\">Panel Primary (Reordered)</div>\n  <div style=\"flex: 0 0 120px; order: 1; background: #e2e8f0; padding: 16px; border-radius: 6px;\">Nav Badge</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t26_m1",
              "line": 2,
              "faultyPattern": "flex: 1 1 0;",
              "fixedReplacement": "flex: 1 1 0%;",
              "title": "Flex Basis Unit in Shorthand",
              "description": "In flex shorthand, specifying unitless 0 can be misinterpreted in older engines. Use '0%'.",
              "hint": "Change '0' to '0%'.",
              "type": "syntax"
            },
            {
              "id": "t26_m2",
              "line": 2,
              "faultyPattern": "item-order: 2;",
              "fixedReplacement": "order: 2;",
              "title": "Flex Item Order Property Name",
              "description": "The CSS property to reorder flex children is 'order', not 'item-order'.",
              "hint": "Change 'item-order' to 'order'.",
              "type": "syntax"
            },
            {
              "id": "t26_m3",
              "line": 2,
              "faultyPattern": "align-item: center;",
              "fixedReplacement": "align-self: center;",
              "title": "Item Cross Axis Property is 'align-self'",
              "description": "To override alignment on a specific flex child, use 'align-self', not 'align-item'.",
              "hint": "Change 'align-item' to 'align-self'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Sizing & Order</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div class=\"flex gap-4 font-sans p-5 bg-slate-50 rounded-lg\">\n  <div class=\"flex-1 order-2 self-center bg-white p-4 border border-slate-300 rounded-md\">Panel Primary</div>\n  <div class=\"w-32 order-1 bg-slate-200 p-4 rounded-md\">Nav Badge</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Sizing & Order</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div class=\"flex gap-4 font-sans p-5 bg-slate-50 rounded-lg\">\n  <div class=\"flex-1-1-0 item-order-2 align-self-center bg-white p-4 border border-slate-300 rounded-md\">Panel Primary</div>\n  <div class=\"w-32 order-1 bg-slate-200 p-4 rounded-md\">Nav Badge</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t26_mt1",
              "line": 2,
              "faultyPattern": "flex-1-1-0",
              "fixedReplacement": "flex-1",
              "title": "Tailwind Flex 1 Utility",
              "description": "Tailwind 'flex: 1 1 0%' shorthand utility is 'flex-1'.",
              "hint": "Change 'flex-1-1-0' to 'flex-1'.",
              "type": "syntax"
            },
            {
              "id": "t26_mt2",
              "line": 2,
              "faultyPattern": "item-order-2",
              "fixedReplacement": "order-2",
              "title": "Tailwind Order Utility",
              "description": "Tailwind order utility is 'order-2', not 'item-order-2'.",
              "hint": "Change 'item-order-2' to 'order-2'.",
              "type": "syntax"
            },
            {
              "id": "t26_mt3",
              "line": 2,
              "faultyPattern": "align-self-center",
              "fixedReplacement": "self-center",
              "title": "Tailwind Align Self Utility",
              "description": "Tailwind align-self utility is 'self-center'.",
              "hint": "Change 'align-self-center' to 'self-center'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Flex Sizing & Order</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div style=\"display: flex; gap: 16px; font-family: sans-serif; padding: 24px; max-width: 640px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px;\">\n  <div style=\"flex: 0 0 240px; flex-basis: auto; order: -1; align-self: stretch; background: #f1f5f9; padding: 18px; border-radius: 8px;\">\n    Preceding Sidebar Navigation\n  </div>\n  <div style=\"flex: 1 1 auto; background: #eff6ff; padding: 18px; border-radius: 8px;\">\n    Fluid Body Workspace\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #10b981; text-transform: uppercase; letter-spacing: 0.05em; background: #10b98115; padding: 3px 9px; border-radius: 20px; border: 1px solid #10b98130;\">Flex Sizing & Order</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div style=\"display: flex; gap: 16px; font-family: sans-serif; padding: 24px; max-width: 640px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px;\">\n  <div style=\"flex: 0 0 240; basis: auto; flex-order: -1; self-align: stretch; background: #f1f5f9; padding: 18px; border-radius: 8px;\">\n    Preceding Sidebar Navigation\n  </div>\n  <div style=\"flex: 1 1 auto; background: #eff6ff; padding: 18px; border-radius: 8px;\">\n    Fluid Body Workspace\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t26_h1",
              "line": 2,
              "faultyPattern": "flex: 0 0 240;",
              "fixedReplacement": "flex: 0 0 240px;",
              "title": "Flex Basis Requires Length Unit",
              "description": "Flex basis in shorthand requires units e.g. 240px.",
              "hint": "Add 'px' to 240.",
              "type": "syntax"
            },
            {
              "id": "t26_h2",
              "line": 2,
              "faultyPattern": "basis: auto;",
              "fixedReplacement": "flex-basis: auto;",
              "title": "Flex-Basis Property Name",
              "description": "The CSS property is 'flex-basis', not 'basis'.",
              "hint": "Change 'basis:' to 'flex-basis:'.",
              "type": "syntax"
            },
            {
              "id": "t26_h3",
              "line": 2,
              "faultyPattern": "flex-order: -1;",
              "fixedReplacement": "order: -1;",
              "title": "Order Property Name",
              "description": "The CSS property is 'order', not 'flex-order'.",
              "hint": "Change 'flex-order' to 'order'.",
              "type": "syntax"
            },
            {
              "id": "t26_h4",
              "line": 2,
              "faultyPattern": "self-align: stretch;",
              "fixedReplacement": "align-self: stretch;",
              "title": "Align-Self Property Name",
              "description": "The CSS property is 'align-self', not 'self-align'.",
              "hint": "Change 'self-align' to 'align-self'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Sizing & Order</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div class=\"flex gap-4 font-sans p-6 max-w-2xl bg-white border border-slate-300 rounded-xl\">\n  <div class=\"flex-none basis-auto -order-1 self-stretch bg-slate-100 p-4 rounded-lg\">Preceding Sidebar Navigation</div>\n  <div class=\"flex-auto bg-blue-50 p-4 rounded-lg\">Fluid Body Workspace</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Flex Sizing & Order</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Flexbox: Item Sizing & Ordering</span>\n  </div>\n  <div class=\"flex gap-4 font-sans p-6 max-w-2xl bg-white border border-slate-300 rounded-xl\">\n  <div class=\"flex-fixed basis-automatic order-neg-1 align-stretch bg-slate-100 p-4 rounded-lg\">Preceding Sidebar Navigation</div>\n  <div class=\"flex-auto bg-blue-50 p-4 rounded-lg\">Fluid Body Workspace</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t26_ht1",
              "line": 2,
              "faultyPattern": "flex-fixed",
              "fixedReplacement": "flex-none",
              "title": "Tailwind Flex None Utility",
              "description": "Tailwind non-growing/shrinking utility is 'flex-none'.",
              "hint": "Change 'flex-fixed' to 'flex-none'.",
              "type": "syntax"
            },
            {
              "id": "t26_ht2",
              "line": 2,
              "faultyPattern": "basis-automatic",
              "fixedReplacement": "basis-auto",
              "title": "Tailwind Basis Auto Utility",
              "description": "Tailwind flex-basis auto utility is 'basis-auto'.",
              "hint": "Change 'basis-automatic' to 'basis-auto'.",
              "type": "syntax"
            },
            {
              "id": "t26_ht3",
              "line": 2,
              "faultyPattern": "order-neg-1",
              "fixedReplacement": "-order-1",
              "title": "Tailwind Negative Order Utility",
              "description": "Tailwind negative order uses leading minus: '-order-1'.",
              "hint": "Change 'order-neg-1' to '-order-1'.",
              "type": "syntax"
            },
            {
              "id": "t26_ht4",
              "line": 2,
              "faultyPattern": "align-stretch",
              "fixedReplacement": "self-stretch",
              "title": "Tailwind Self-Stretch Utility",
              "description": "Tailwind align-self stretch utility is 'self-stretch'.",
              "hint": "Change 'align-stretch' to 'self-stretch'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 27,
    "title": "27. CSS Grid: Track Definitions & Gap",
    "category": "CSS",
    "description": "grid-template-columns, grid-template-rows, fr fractional units, repeat(), and gap.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(139,92,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(139,92,246,0.25);\">Google Bento Grid</span>\n    <span style=\"font-size: 11px; color: #64748b; font-weight: 600;\">SaaS Telemetry Dashboard</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; font-family: sans-serif;\">\n    <div style=\"background: linear-gradient(135deg, #0284c7, #0369a1); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(2,132,199,0.25);\">\n      <div style=\"font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;\">Card 1</div>\n      <div style=\"font-size: 20px; font-weight: 800; margin-top: 4px;\">128K</div>\n      <div style=\"font-size: 10px; opacity: 0.9; margin-top: 4px;\">Active Users</div>\n    </div>\n    <div style=\"background: linear-gradient(135deg, #10b981, #047857); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(16,185,129,0.25);\">\n      <div style=\"font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;\">Card 2</div>\n      <div style=\"font-size: 20px; font-weight: 800; margin-top: 4px;\">99.98%</div>\n      <div style=\"font-size: 10px; opacity: 0.9; margin-top: 4px;\">Global Uptime</div>\n    </div>\n    <div style=\"background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(139,92,246,0.25);\">\n      <div style=\"font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;\">Card 3</div>\n      <div style=\"font-size: 20px; font-weight: 800; margin-top: 4px;\">42ms</div>\n      <div style=\"font-size: 10px; opacity: 0.9; margin-top: 4px;\">Avg Latency</div>\n    </div>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(139,92,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(139,92,246,0.25);\">Google Bento Grid</span>\n    <span style=\"font-size: 11px; color: #64748b; font-weight: 600;\">SaaS Telemetry Dashboard</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(3, 1f); gap: 16; font-family: sans-serif;\">\n    <div style=\"background: linear-gradient(135deg, #0284c7, #0369a1); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(2,132,199,0.25);\">\n      <div style=\"font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;\">Card 1</div>\n      <div style=\"font-size: 20px; font-weight: 800; margin-top: 4px;\">128K</div>\n      <div style=\"font-size: 10px; opacity: 0.9; margin-top: 4px;\">Active Users</div>\n    </div>\n    <div style=\"background: linear-gradient(135deg, #10b981, #047857); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(16,185,129,0.25);\">\n      <div style=\"font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;\">Card 2</div>\n      <div style=\"font-size: 20px; font-weight: 800; margin-top: 4px;\">99.98%</div>\n      <div style=\"font-size: 10px; opacity: 0.9; margin-top: 4px;\">Global Uptime</div>\n    </div>\n    <div style=\"background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(139,92,246,0.25);\">\n      <div style=\"font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;\">Card 3</div>\n      <div style=\"font-size: 20px; font-weight: 800; margin-top: 4px;\">42ms</div>\n      <div style=\"font-size: 10px; opacity: 0.9; margin-top: 4px;\">Avg Latency</div>\n    </div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t27_s1",
              "line": 1,
              "faultyPattern": "repeat(3, 1f);",
              "fixedReplacement": "repeat(3, 1fr);",
              "title": "Fractional Unit is 'fr'",
              "description": "The CSS Grid fraction unit is 'fr', not '1f'.",
              "hint": "Change '1f' to '1fr'.",
              "type": "syntax"
            },
            {
              "id": "t27_s2",
              "line": 1,
              "faultyPattern": "gap: 16;",
              "fixedReplacement": "gap: 16px;",
              "title": "Grid Gap Unit Required",
              "description": "Gap values require length units e.g. 16px.",
              "hint": "Add 'px' to 16.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pinterest Masonry Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div class=\"grid grid-cols-3 gap-4 font-sans p-4\">\n  <div class=\"bg-sky-100 p-4 text-center rounded-md\">Col 1</div>\n  <div class=\"bg-sky-100 p-4 text-center rounded-md\">Col 2</div>\n  <div class=\"bg-sky-100 p-4 text-center rounded-md\">Col 3</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pinterest Masonry Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div class=\"grid grid-cols-repeat-3 gap-[16] font-sans p-4\">\n  <div class=\"bg-sky-100 p-4 text-center rounded-md\">Col 1</div>\n  <div class=\"bg-sky-100 p-4 text-center rounded-md\">Col 2</div>\n  <div class=\"bg-sky-100 p-4 text-center rounded-md\">Col 3</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t27_st1",
              "line": 1,
              "faultyPattern": "grid-cols-repeat-3",
              "fixedReplacement": "grid-cols-3",
              "title": "Tailwind Grid Columns Utility",
              "description": "Tailwind 3-column grid utility is 'grid-cols-3'.",
              "hint": "Change 'grid-cols-repeat-3' to 'grid-cols-3'.",
              "type": "syntax"
            },
            {
              "id": "t27_st2",
              "line": 1,
              "faultyPattern": "gap-[16]",
              "fixedReplacement": "gap-4",
              "title": "Tailwind Gap 16px Utility",
              "description": "Tailwind 16px gap is 'gap-4'.",
              "hint": "Change 'gap-[16]' to 'gap-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Pinterest Masonry Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: minmax(150px, 1fr) 2fr; grid-template-rows: auto 1fr; gap: 20px; font-family: sans-serif; padding: 20px;\">\n  <div style=\"background: #f1f5f9; padding: 14px; border-radius: 6px;\">Sidebar Track</div>\n  <div style=\"background: #ecfdf5; padding: 14px; border-radius: 6px;\">Wide Content Track</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Pinterest Masonry Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: minmax(150, 1fr) 2f; grid-template-rows: fit-content; grid-gap: 20; font-family: sans-serif; padding: 20px;\">\n  <div style=\"background: #f1f5f9; padding: 14px; border-radius: 6px;\">Sidebar Track</div>\n  <div style=\"background: #ecfdf5; padding: 14px; border-radius: 6px;\">Wide Content Track</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t27_m1",
              "line": 1,
              "faultyPattern": "minmax(150, 1fr)",
              "fixedReplacement": "minmax(150px, 1fr)",
              "title": "minmax() Requires Length Units",
              "description": "The minimum bound in minmax() requires a valid unit like px.",
              "hint": "Add 'px' to 150.",
              "type": "syntax"
            },
            {
              "id": "t27_m2",
              "line": 1,
              "faultyPattern": "2f;",
              "fixedReplacement": "2fr;",
              "title": "Fraction Unit is 'fr'",
              "description": "Change '2f' to '2fr'.",
              "hint": "Change '2f' to '2fr'.",
              "type": "syntax"
            },
            {
              "id": "t27_m3",
              "line": 1,
              "faultyPattern": "grid-gap: 20;",
              "fixedReplacement": "gap: 20px;",
              "title": "Standard Gap Property and Unit",
              "description": "Use standard 'gap' property with '20px'.",
              "hint": "Change 'grid-gap: 20;' to 'gap: 20px;'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pinterest Masonry Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div class=\"grid grid-cols-[minmax(150px,1fr)_2fr] auto-rows-auto gap-5 font-sans p-5\">\n  <div class=\"bg-slate-100 p-3.5 rounded-md\">Sidebar Track</div>\n  <div class=\"bg-emerald-50 p-3.5 rounded-md\">Wide Content Track</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pinterest Masonry Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div class=\"grid grid-cols-[minmax(150,1fr)_2f] auto-rows-fit gap-20px font-sans p-5\">\n  <div class=\"bg-slate-100 p-3.5 rounded-md\">Sidebar Track</div>\n  <div class=\"bg-emerald-50 p-3.5 rounded-md\">Wide Content Track</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t27_mt1",
              "line": 1,
              "faultyPattern": "grid-cols-[minmax(150,1fr)_2f]",
              "fixedReplacement": "grid-cols-[minmax(150px,1fr)_2fr]",
              "title": "Tailwind Grid Arbitrary Units",
              "description": "Add 'px' to 150 and 'r' to 2fr.",
              "hint": "Use 'grid-cols-[minmax(150px,1fr)_2fr]'.",
              "type": "syntax"
            },
            {
              "id": "t27_mt2",
              "line": 1,
              "faultyPattern": "auto-rows-fit",
              "fixedReplacement": "auto-rows-auto",
              "title": "Tailwind Auto Rows Utility",
              "description": "Tailwind utility is 'auto-rows-auto', not 'auto-rows-fit'.",
              "hint": "Change 'auto-rows-fit' to 'auto-rows-auto'.",
              "type": "syntax"
            },
            {
              "id": "t27_mt3",
              "line": 1,
              "faultyPattern": "gap-20px",
              "fixedReplacement": "gap-5",
              "title": "Tailwind Gap 20px Utility",
              "description": "Tailwind 20px gap utility is 'gap-5'.",
              "hint": "Change 'gap-20px' to 'gap-5'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Pinterest Masonry Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fill, 120px); grid-auto-flow: dense; column-gap: 16px; row-gap: 24px; font-family: sans-serif; padding: 24px;\">\n  <div style=\"background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Tile 1</div>\n  <div style=\"background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Tile 2</div>\n  <div style=\"background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Tile 3</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.05em; background: #f59e0b15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f59e0b30;\">Pinterest Masonry Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: fill(120px); grid-flow: dense; gap-col: 16px; gap-row: 24px; font-family: sans-serif; padding: 24px;\">\n  <div style=\"background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Tile 1</div>\n  <div style=\"background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Tile 2</div>\n  <div style=\"background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Tile 3</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t27_h1",
              "line": 1,
              "faultyPattern": "grid-template-columns: fill(120px);",
              "fixedReplacement": "grid-template-columns: repeat(auto-fill, 120px);",
              "title": "Grid Repeat Syntax for Auto-Fill",
              "description": "auto-fill must be used inside 'repeat(auto-fill, ...)', not 'fill(...)'.",
              "hint": "Use 'repeat(auto-fill, 120px)'.",
              "type": "syntax"
            },
            {
              "id": "t27_h2",
              "line": 1,
              "faultyPattern": "grid-flow: dense;",
              "fixedReplacement": "grid-auto-flow: dense;",
              "title": "Grid Auto Flow Property Name",
              "description": "The CSS property is 'grid-auto-flow', not 'grid-flow'.",
              "hint": "Change 'grid-flow' to 'grid-auto-flow'.",
              "type": "syntax"
            },
            {
              "id": "t27_h3",
              "line": 1,
              "faultyPattern": "gap-col: 16px;",
              "fixedReplacement": "column-gap: 16px;",
              "title": "Column Gap Property Name",
              "description": "The CSS property is 'column-gap', not 'gap-col'.",
              "hint": "Change 'gap-col' to 'column-gap'.",
              "type": "syntax"
            },
            {
              "id": "t27_h4",
              "line": 1,
              "faultyPattern": "gap-row: 24px;",
              "fixedReplacement": "row-gap: 24px;",
              "title": "Row Gap Property Name",
              "description": "The CSS property is 'row-gap', not 'gap-row'.",
              "hint": "Change 'gap-row' to 'row-gap'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pinterest Masonry Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div class=\"grid [grid-template-columns:repeat(auto-fill,120px)] grid-flow-dense gap-x-4 gap-y-6 p-6 font-sans\">\n  <div class=\"bg-blue-500 text-white p-3 rounded-md\">Tile 1</div>\n  <div class=\"bg-blue-500 text-white p-3 rounded-md\">Tile 2</div>\n  <div class=\"bg-blue-500 text-white p-3 rounded-md\">Tile 3</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Pinterest Masonry Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Track Definitions & Gap</span>\n  </div>\n  <div class=\"grid [grid-template-columns:fill(120px)] grid-flow-pack gap-col-4 gap-row-6 p-6 font-sans\">\n  <div class=\"bg-blue-500 text-white p-3 rounded-md\">Tile 1</div>\n  <div class=\"bg-blue-500 text-white p-3 rounded-md\">Tile 2</div>\n  <div class=\"bg-blue-500 text-white p-3 rounded-md\">Tile 3</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t27_ht1",
              "line": 1,
              "faultyPattern": "[grid-template-columns:fill(120px)]",
              "fixedReplacement": "[grid-template-columns:repeat(auto-fill,120px)]",
              "title": "Tailwind Repeat Auto-Fill",
              "description": "Wrap in repeat(auto-fill, 120px).",
              "hint": "Use '[grid-template-columns:repeat(auto-fill,120px)]'.",
              "type": "syntax"
            },
            {
              "id": "t27_ht2",
              "line": 1,
              "faultyPattern": "grid-flow-pack",
              "fixedReplacement": "grid-flow-dense",
              "title": "Tailwind Grid Flow Dense",
              "description": "Tailwind utility is 'grid-flow-dense', not 'grid-flow-pack'.",
              "hint": "Change 'grid-flow-pack' to 'grid-flow-dense'.",
              "type": "syntax"
            },
            {
              "id": "t27_ht3",
              "line": 1,
              "faultyPattern": "gap-col-4",
              "fixedReplacement": "gap-x-4",
              "title": "Tailwind Column Gap Utility",
              "description": "Tailwind column gap is 'gap-x-4', not 'gap-col-4'.",
              "hint": "Change 'gap-col-4' to 'gap-x-4'.",
              "type": "syntax"
            },
            {
              "id": "t27_ht4",
              "line": 1,
              "faultyPattern": "gap-row-6",
              "fixedReplacement": "gap-y-6",
              "title": "Tailwind Row Gap Utility",
              "description": "Tailwind row gap is 'gap-y-6', not 'gap-row-6'.",
              "hint": "Change 'gap-row-6' to 'gap-y-6'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 28,
    "title": "28. CSS Grid: Item Placement & Spanning",
    "category": "CSS",
    "description": "grid-column, grid-row, span keyword, grid lines, and grid-template-areas.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Bento Dashboard Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; font-family: sans-serif; padding: 16px;\">\n  <div style=\"grid-column: span 2; grid-row: 1; background: #6366f1; color: #fff; padding: 16px; border-radius: 6px;\">Spans 2 Columns</div>\n  <div style=\"background: #e2e8f0; padding: 16px; border-radius: 6px;\">Item 2</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Bento Dashboard Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; font-family: sans-serif; padding: 16px;\">\n  <div style=\"grid-column: span-2; grid-row: line-1; background: #6366f1; color: #fff; padding: 16px; border-radius: 6px;\">Spans 2 Columns</div>\n  <div style=\"background: #e2e8f0; padding: 16px; border-radius: 6px;\">Item 2</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t28_s1",
              "line": 2,
              "faultyPattern": "grid-column: span-2;",
              "fixedReplacement": "grid-column: span 2;",
              "title": "Grid Column Span Syntax",
              "description": "The CSS grid span syntax requires a space between 'span' and the track count (e.g. 'span 2').",
              "hint": "Change 'span-2' to 'span 2'.",
              "type": "syntax"
            },
            {
              "id": "t28_s2",
              "line": 2,
              "faultyPattern": "grid-row: line-1;",
              "fixedReplacement": "grid-row: 1;",
              "title": "Grid Line Number Syntax",
              "description": "Numeric grid lines are specified with plain integers (e.g. 1), not 'line-1'.",
              "hint": "Change 'line-1' to '1'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Bento Dashboard Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div class=\"grid grid-cols-3 gap-3 font-sans p-4\">\n  <div class=\"col-span-2 row-start-1 bg-indigo-500 text-white p-4 rounded-md\">Spans 2 Columns</div>\n  <div class=\"bg-slate-200 p-4 rounded-md\">Item 2</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Bento Dashboard Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div class=\"grid grid-cols-3 gap-3 font-sans p-4\">\n  <div class=\"col-span-two row-1 bg-indigo-500 text-white p-4 rounded-md\">Spans 2 Columns</div>\n  <div class=\"bg-slate-200 p-4 rounded-md\">Item 2</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t28_st1",
              "line": 2,
              "faultyPattern": "col-span-two",
              "fixedReplacement": "col-span-2",
              "title": "Tailwind Column Span Utility",
              "description": "Tailwind 2-column span is 'col-span-2', not 'col-span-two'.",
              "hint": "Change 'col-span-two' to 'col-span-2'.",
              "type": "syntax"
            },
            {
              "id": "t28_st2",
              "line": 2,
              "faultyPattern": "row-1",
              "fixedReplacement": "row-start-1",
              "title": "Tailwind Row Start Utility",
              "description": "Tailwind row start utility is 'row-start-1', not 'row-1'.",
              "hint": "Change 'row-1' to 'row-start-1'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Bento Dashboard Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; font-family: sans-serif; padding: 20px;\">\n  <div style=\"grid-column: 1 / -1; background: #0f172a; color: #fff; padding: 14px; border-radius: 6px;\">Full Width Header Bar (1 / -1)</div>\n  <div style=\"grid-column: 1 / span 2; grid-row: 2 / span 2; background: #38bdf8; color: #0f172a; padding: 14px; border-radius: 6px;\">Quadrant Tile</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Bento Dashboard Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; font-family: sans-serif; padding: 20px;\">\n  <div style=\"grid-column: 1 / end; background: #0f172a; color: #fff; padding: 14px; border-radius: 6px;\">Full Width Header Bar (1 / -1)</div>\n  <div style=\"grid-column: 1 / 2; grid-row: 2 / 2; background: #38bdf8; color: #0f172a; padding: 14px; border-radius: 6px;\">Quadrant Tile</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t28_m1",
              "line": 2,
              "faultyPattern": "grid-column: 1 / end;",
              "fixedReplacement": "grid-column: 1 / -1;",
              "title": "Spanning to End Line",
              "description": "To span across all columns to the trailing edge, use '-1', not 'end'.",
              "hint": "Change '1 / end' to '1 / -1'.",
              "type": "syntax"
            },
            {
              "id": "t28_m2",
              "line": 3,
              "faultyPattern": "grid-column: 1 / 2;",
              "fixedReplacement": "grid-column: 1 / span 2;",
              "title": "Column Spanning Range",
              "description": "To span 2 columns from line 1, use '1 / span 2'. '1 / 2' only spans 1 column.",
              "hint": "Change '1 / 2' to '1 / span 2'.",
              "type": "layout"
            },
            {
              "id": "t28_m3",
              "line": 3,
              "faultyPattern": "grid-row: 2 / 2;",
              "fixedReplacement": "grid-row: 2 / span 2;",
              "title": "Zero Height Row Span",
              "description": "'grid-row: 2 / 2' defines a 0-height collapse. Use '2 / span 2'.",
              "hint": "Change '2 / 2' to '2 / span 2'.",
              "type": "layout"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Bento Dashboard Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div class=\"grid grid-cols-4 gap-3.5 font-sans p-5\">\n  <div class=\"col-span-full bg-slate-900 text-white p-3.5 rounded-md\">Full Width Header Bar</div>\n  <div class=\"col-span-2 row-span-2 row-start-2 bg-sky-400 text-slate-900 p-3.5 rounded-md\">Quadrant Tile</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Bento Dashboard Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div class=\"grid grid-cols-4 gap-3.5 font-sans p-5\">\n  <div class=\"col-full bg-slate-900 text-white p-3.5 rounded-md\">Full Width Header Bar</div>\n  <div class=\"col-span-one row-span-zero row-start-2 bg-sky-400 text-slate-900 p-3.5 rounded-md\">Quadrant Tile</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t28_mt1",
              "line": 2,
              "faultyPattern": "col-full",
              "fixedReplacement": "col-span-full",
              "title": "Tailwind Full Column Span",
              "description": "Tailwind full column span utility is 'col-span-full', not 'col-full'.",
              "hint": "Change 'col-full' to 'col-span-full'.",
              "type": "syntax"
            },
            {
              "id": "t28_mt2",
              "line": 3,
              "faultyPattern": "col-span-one",
              "fixedReplacement": "col-span-2",
              "title": "Tailwind Col Span 2",
              "description": "Tailwind utility is 'col-span-2'.",
              "hint": "Change to 'col-span-2'.",
              "type": "syntax"
            },
            {
              "id": "t28_mt3",
              "line": 3,
              "faultyPattern": "row-span-zero",
              "fixedReplacement": "row-span-2",
              "title": "Tailwind Row Span 2",
              "description": "Tailwind utility is 'row-span-2'.",
              "hint": "Change to 'row-span-2'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Bento Dashboard Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div style=\"display: grid; grid-template-areas: 'sidebar main' 'footer footer'; grid-template-columns: 200px 1fr; gap: 16px; font-family: sans-serif; padding: 24px;\">\n  <div style=\"grid-area: sidebar; justify-self: center; align-self: start; background: #e0f2fe; padding: 16px; border-radius: 8px;\">Sidebar Area</div>\n  <div style=\"grid-area: main; background: #f8fafc; padding: 16px; border-radius: 8px;\">Main Application Stage</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;\">Bento Dashboard Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div style=\"display: grid; grid-areas: 'sidebar main' 'footer footer'; grid-template-columns: 200px 1fr; gap: 16px; font-family: sans-serif; padding: 24px;\">\n  <div style=\"grid-zone: sidebar; justify-items: center; align-items: start; background: #e0f2fe; padding: 16px; border-radius: 8px;\">Sidebar Area</div>\n  <div style=\"grid-area: main; background: #f8fafc; padding: 16px; border-radius: 8px;\">Main Application Stage</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t28_h1",
              "line": 1,
              "faultyPattern": "grid-areas:",
              "fixedReplacement": "grid-template-areas:",
              "title": "Grid Template Areas Property Name",
              "description": "The CSS property to define named grid areas is 'grid-template-areas', not 'grid-areas'.",
              "hint": "Change 'grid-areas:' to 'grid-template-areas:'.",
              "type": "syntax"
            },
            {
              "id": "t28_h2",
              "line": 2,
              "faultyPattern": "grid-zone: sidebar;",
              "fixedReplacement": "grid-area: sidebar;",
              "title": "Grid Item Named Area Property",
              "description": "Assigning an element to a named area uses 'grid-area', not 'grid-zone'.",
              "hint": "Change 'grid-zone' to 'grid-area'.",
              "type": "syntax"
            },
            {
              "id": "t28_h3",
              "line": 2,
              "faultyPattern": "justify-items: center;",
              "fixedReplacement": "justify-self: center;",
              "title": "Grid Item Self Justification",
              "description": "On an individual grid item, use 'justify-self: center'. 'justify-items' only belongs on container.",
              "hint": "Change 'justify-items' to 'justify-self'.",
              "type": "syntax"
            },
            {
              "id": "t28_h4",
              "line": 2,
              "faultyPattern": "align-items: start;",
              "fixedReplacement": "align-self: start;",
              "title": "Grid Item Self Alignment",
              "description": "On an individual grid item, use 'align-self: start'. 'align-items' only belongs on container.",
              "hint": "Change 'align-items' to 'align-self'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Bento Dashboard Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div class=\"grid [grid-template-areas:'sidebar_main'_'footer_footer'] grid-cols-[200px_1fr] gap-4 font-sans p-6\">\n  <div class=\"[grid-area:sidebar] justify-self-center self-start bg-sky-100 p-4 rounded-lg\">Sidebar Area</div>\n  <div class=\"[grid-area:main] bg-slate-50 p-4 rounded-lg\">Main Application Stage</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Bento Dashboard Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Item Placement & Spanning</span>\n  </div>\n  <div class=\"grid [grid-areas:'sidebar_main'_'footer_footer'] grid-cols-[200px_1fr] gap-4 font-sans p-6\">\n  <div class=\"[grid-zone:sidebar] justify-items-center items-start bg-sky-100 p-4 rounded-lg\">Sidebar Area</div>\n  <div class=\"[grid-area:main] bg-slate-50 p-4 rounded-lg\">Main Application Stage</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t28_ht1",
              "line": 1,
              "faultyPattern": "[grid-areas:",
              "fixedReplacement": "[grid-template-areas:",
              "title": "Tailwind Arbitrary Grid Template Areas",
              "description": "Use 'grid-template-areas' in arbitrary declaration.",
              "hint": "Change 'grid-areas' to 'grid-template-areas'.",
              "type": "syntax"
            },
            {
              "id": "t28_ht2",
              "line": 2,
              "faultyPattern": "[grid-zone:sidebar]",
              "fixedReplacement": "[grid-area:sidebar]",
              "title": "Tailwind Grid Area Property",
              "description": "Change '[grid-zone:sidebar]' to '[grid-area:sidebar]'.",
              "hint": "Use '[grid-area:sidebar]'.",
              "type": "syntax"
            },
            {
              "id": "t28_ht3",
              "line": 2,
              "faultyPattern": "justify-items-center",
              "fixedReplacement": "justify-self-center",
              "title": "Tailwind Justify Self Utility",
              "description": "On grid item, use 'justify-self-center'.",
              "hint": "Change 'justify-items-center' to 'justify-self-center'.",
              "type": "syntax"
            },
            {
              "id": "t28_ht4",
              "line": 2,
              "faultyPattern": "items-start",
              "fixedReplacement": "self-start",
              "title": "Tailwind Align Self Utility",
              "description": "On grid item, use 'self-start'.",
              "hint": "Change 'items-start' to 'self-start'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 29,
    "title": "29. CSS Grid: Responsive Auto-Fit & Auto-Fill",
    "category": "CSS",
    "description": "repeat(auto-fit, minmax(...)) vs repeat(auto-fill, minmax(...)) fluid responsive layouts without media queries.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Product Catalog Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; font-family: sans-serif; padding: 16px;\">\n  <div style=\"background: #e0e7ff; padding: 18px; border-radius: 8px;\">Auto-Fitting Card A</div>\n  <div style=\"background: #e0e7ff; padding: 18px; border-radius: 8px;\">Auto-Fitting Card B</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Product Catalog Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(200, 1fr)); gap: 16; font-family: sans-serif; padding: 16px;\">\n  <div style=\"background: #e0e7ff; padding: 18px; border-radius: 8px;\">Auto-Fitting Card A</div>\n  <div style=\"background: #e0e7ff; padding: 18px; border-radius: 8px;\">Auto-Fitting Card B</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t29_s1",
              "line": 1,
              "faultyPattern": "minmax(200, 1fr)",
              "fixedReplacement": "minmax(200px, 1fr)",
              "title": "Missing Length Unit on minmax",
              "description": "minmax() minimum bound requires length unit 'px'.",
              "hint": "Add 'px' to 200.",
              "type": "syntax"
            },
            {
              "id": "t29_s2",
              "line": 1,
              "faultyPattern": "gap: 16;",
              "fixedReplacement": "gap: 16px;",
              "title": "Missing Unit on Grid Gap",
              "description": "Gap values require length units e.g. 16px.",
              "hint": "Add 'px' to 16.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Product Catalog Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div class=\"grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 font-sans p-4\">\n  <div class=\"bg-indigo-100 p-4 rounded-lg\">Auto-Fitting Card A</div>\n  <div class=\"bg-indigo-100 p-4 rounded-lg\">Auto-Fitting Card B</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Product Catalog Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div class=\"grid grid-cols-[repeat(auto-fit,minmax(200,1fr))] gap-[16] font-sans p-4\">\n  <div class=\"bg-indigo-100 p-4 rounded-lg\">Auto-Fitting Card A</div>\n  <div class=\"bg-indigo-100 p-4 rounded-lg\">Auto-Fitting Card B</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t29_st1",
              "line": 1,
              "faultyPattern": "minmax(200,1fr)",
              "fixedReplacement": "minmax(200px,1fr)",
              "title": "Tailwind Arbitrary Grid Minmax Unit",
              "description": "Add 'px' to 200 in arbitrary minmax value.",
              "hint": "Use 'minmax(200px,1fr)'.",
              "type": "syntax"
            },
            {
              "id": "t29_st2",
              "line": 1,
              "faultyPattern": "gap-[16]",
              "fixedReplacement": "gap-4",
              "title": "Tailwind Gap 16px Utility",
              "description": "Tailwind 16px gap is 'gap-4'.",
              "hint": "Change 'gap-[16]' to 'gap-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Product Catalog Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); grid-auto-rows: 150px; justify-content: center; gap: 16px; font-family: sans-serif; padding: 20px;\">\n  <div style=\"background: #f0fdf4; border: 1px solid #86efac; padding: 16px; border-radius: 8px;\">Auto-Fill Preserved Slot A</div>\n  <div style=\"background: #f0fdf4; border: 1px solid #86efac; padding: 16px; border-radius: 8px;\">Auto-Fill Preserved Slot B</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Product Catalog Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: auto-fill(minmax(180px, 1fr)); grid-auto-rows: 150; justify-items: center; gap: 16px; font-family: sans-serif; padding: 20px;\">\n  <div style=\"background: #f0fdf4; border: 1px solid #86efac; padding: 16px; border-radius: 8px;\">Auto-Fill Preserved Slot A</div>\n  <div style=\"background: #f0fdf4; border: 1px solid #86efac; padding: 16px; border-radius: 8px;\">Auto-Fill Preserved Slot B</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t29_m1",
              "line": 1,
              "faultyPattern": "auto-fill(minmax(180px, 1fr));",
              "fixedReplacement": "repeat(auto-fill, minmax(180px, 1fr));",
              "title": "auto-fill Requires repeat() Function",
              "description": "'auto-fill' is a keyword argument to repeat(), not a standalone function.",
              "hint": "Wrap in 'repeat(auto-fill, minmax(180px, 1fr));'.",
              "type": "syntax"
            },
            {
              "id": "t29_m2",
              "line": 1,
              "faultyPattern": "grid-auto-rows: 150;",
              "fixedReplacement": "grid-auto-rows: 150px;",
              "title": "Missing Length Unit on Auto Rows",
              "description": "grid-auto-rows requires length units (e.g. 150px).",
              "hint": "Add 'px' to 150.",
              "type": "syntax"
            },
            {
              "id": "t29_m3",
              "line": 1,
              "faultyPattern": "justify-items: center;",
              "fixedReplacement": "justify-content: center;",
              "title": "Grid Track Distribution",
              "description": "To center the entire grid track assembly inside the container, use 'justify-content: center'.",
              "hint": "Change 'justify-items' to 'justify-content'.",
              "type": "layout"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Product Catalog Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div class=\"grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] auto-rows-[150px] justify-center gap-4 font-sans p-5\">\n  <div class=\"bg-green-50 border border-green-300 p-4 rounded-lg\">Auto-Fill Slot A</div>\n  <div class=\"bg-green-50 border border-green-300 p-4 rounded-lg\">Auto-Fill Slot B</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Product Catalog Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div class=\"grid grid-cols-[auto-fill(minmax(180px,1fr))] auto-rows-150 justify-items-center gap-4 font-sans p-5\">\n  <div class=\"bg-green-50 border border-green-300 p-4 rounded-lg\">Auto-Fill Slot A</div>\n  <div class=\"bg-green-50 border border-green-300 p-4 rounded-lg\">Auto-Fill Slot B</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t29_mt1",
              "line": 1,
              "faultyPattern": "grid-cols-[auto-fill(minmax(180px,1fr))]",
              "fixedReplacement": "grid-cols-[repeat(auto-fill,minmax(180px,1fr))]",
              "title": "Tailwind Repeat Function Syntax",
              "description": "Wrap in repeat(auto-fill, ...).",
              "hint": "Use 'grid-cols-[repeat(auto-fill,minmax(180px,1fr))]'.",
              "type": "syntax"
            },
            {
              "id": "t29_mt2",
              "line": 1,
              "faultyPattern": "auto-rows-150",
              "fixedReplacement": "auto-rows-[150px]",
              "title": "Tailwind Arbitrary Auto-Rows",
              "description": "Use bracket notation for 150px row height.",
              "hint": "Change 'auto-rows-150' to 'auto-rows-[150px]'.",
              "type": "syntax"
            },
            {
              "id": "t29_mt3",
              "line": 1,
              "faultyPattern": "justify-items-center",
              "fixedReplacement": "justify-center",
              "title": "Tailwind Justify Center",
              "description": "Track distribution utility is 'justify-center'.",
              "hint": "Change 'justify-items-center' to 'justify-center'.",
              "type": "layout"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Product Catalog Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); grid-auto-flow: row dense; place-items: stretch; gap: 24px; font-family: sans-serif; padding: 24px; background: #ffffff; border-radius: 12px;\">\n  <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;\">Responsive Fluid Tile 1</div>\n  <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;\">Responsive Fluid Tile 2</div>\n  <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;\">Responsive Fluid Tile 3</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #06b6d4; text-transform: uppercase; letter-spacing: 0.05em; background: #06b6d415; padding: 3px 9px; border-radius: 20px; border: 1px solid #06b6d430;\">Product Catalog Grid</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(max(100%, 250px), 1fr)); grid-auto-flow: dense-row; place-content: stretch; gap: 24; font-family: sans-serif; padding: 24px; background: #ffffff; border-radius: 12px;\">\n  <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;\">Responsive Fluid Tile 1</div>\n  <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;\">Responsive Fluid Tile 2</div>\n  <div style=\"background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;\">Responsive Fluid Tile 3</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t29_h1",
              "line": 1,
              "faultyPattern": "max(100%, 250px)",
              "fixedReplacement": "min(100%, 250px)",
              "title": "Fluid Min Clamping",
              "description": "To prevent horizontal viewport overflow on narrow mobile screens, use 'min(100%, 250px)', not 'max()'.",
              "hint": "Change 'max(' to 'min('.",
              "type": "layout"
            },
            {
              "id": "t29_h2",
              "line": 1,
              "faultyPattern": "grid-auto-flow: dense-row;",
              "fixedReplacement": "grid-auto-flow: row dense;",
              "title": "Grid Auto Flow Dense Syntax",
              "description": "The CSS keyword order is 'row dense' or 'column dense', not 'dense-row'.",
              "hint": "Change 'dense-row' to 'row dense'.",
              "type": "syntax"
            },
            {
              "id": "t29_h3",
              "line": 1,
              "faultyPattern": "place-content: stretch;",
              "fixedReplacement": "place-items: stretch;",
              "title": "Grid Item Placement",
              "description": "To stretch the individual tile boxes across tracks, use 'place-items: stretch'.",
              "hint": "Change 'place-content' to 'place-items'.",
              "type": "layout"
            },
            {
              "id": "t29_h4",
              "line": 1,
              "faultyPattern": "gap: 24;",
              "fixedReplacement": "gap: 24px;",
              "title": "Missing Length Unit on Gap",
              "description": "Length properties require units.",
              "hint": "Add 'px' to 24.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Product Catalog Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div class=\"grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] grid-flow-row-dense place-items-stretch gap-6 font-sans p-6 bg-white rounded-xl\">\n  <div class=\"bg-slate-50 border border-slate-200 p-5 rounded-lg\">Responsive Fluid Tile 1</div>\n  <div class=\"bg-slate-50 border border-slate-200 p-5 rounded-lg\">Responsive Fluid Tile 2</div>\n  <div class=\"bg-slate-50 border border-slate-200 p-5 rounded-lg\">Responsive Fluid Tile 3</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Product Catalog Grid</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Grid: Responsive Auto-Fit & Auto-Fill</span>\n  </div>\n  <div class=\"grid grid-cols-[repeat(auto-fit,minmax(max(100%,250px),1fr))] grid-flow-dense-row place-content-stretch gap-[24] font-sans p-6 bg-white rounded-xl\">\n  <div class=\"bg-slate-50 border border-slate-200 p-5 rounded-lg\">Responsive Fluid Tile 1</div>\n  <div class=\"bg-slate-50 border border-slate-200 p-5 rounded-lg\">Responsive Fluid Tile 2</div>\n  <div class=\"bg-slate-50 border border-slate-200 p-5 rounded-lg\">Responsive Fluid Tile 3</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t29_ht1",
              "line": 1,
              "faultyPattern": "max(100%,250px)",
              "fixedReplacement": "min(100%,250px)",
              "title": "Fluid Min Clamping",
              "description": "Change 'max(' to 'min('.",
              "hint": "Use 'min(100%,250px)'.",
              "type": "layout"
            },
            {
              "id": "t29_ht2",
              "line": 1,
              "faultyPattern": "grid-flow-dense-row",
              "fixedReplacement": "grid-flow-row-dense",
              "title": "Tailwind Flow Row Dense",
              "description": "Tailwind utility is 'grid-flow-row-dense'.",
              "hint": "Change 'grid-flow-dense-row' to 'grid-flow-row-dense'.",
              "type": "syntax"
            },
            {
              "id": "t29_ht3",
              "line": 1,
              "faultyPattern": "place-content-stretch",
              "fixedReplacement": "place-items-stretch",
              "title": "Tailwind Place Items Stretch",
              "description": "Tailwind utility is 'place-items-stretch'.",
              "hint": "Change to 'place-items-stretch'.",
              "type": "layout"
            },
            {
              "id": "t29_ht4",
              "line": 1,
              "faultyPattern": "gap-[24]",
              "fixedReplacement": "gap-6",
              "title": "Tailwind Gap 24px",
              "description": "Tailwind 24px gap is 'gap-6'.",
              "hint": "Change 'gap-[24]' to 'gap-6'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 30,
    "title": "30. CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)",
    "category": "CSS",
    "description": "position types (static, relative, absolute, fixed, sticky) and offset properties (top, right, bottom, left, inset).",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.25);\">CSS Positioning</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">User Presence Indicator</span>\n  </div>\n  <div style=\"position: relative; width: 300px; height: 180px; background: #e0f2fe; border: 2px solid #0284c7; border-radius: 12px; font-family: sans-serif; padding: 20px; margin: 0 auto; display: flex; flex-direction: column; justify-content: space-between;\">\n    <div style=\"display: flex; align-items: center; gap: 12px;\">\n      <div style=\"width: 42px; height: 42px; border-radius: 50%; background: #0284c7; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800;\">JD</div>\n      <div>\n        <div style=\"font-weight: 700; font-size: 14px; color: #0369a1;\">Jane Doe</div>\n        <div style=\"font-size: 11px; color: #0284c7;\">Principal UI Architect</div>\n      </div>\n    </div>\n    <div style=\"position: absolute; top: 10px; right: 10px; background: #ef4444; color: #fff; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; box-shadow: 0 2px 6px rgba(239,68,68,0.4);\">Badge</div>\n    <p style=\"margin: 0; font-size: 12px; color: #0c4a6e; font-weight: 500;\">Relative Container with Absolute Badge</p>\n  </div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.25);\">CSS Positioning</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">User Presence Indicator</span>\n  </div>\n  <div style=\"position: static; width: 300px; height: 180px; background: #e0f2fe; border: 2px solid #0284c7; border-radius: 12px; font-family: sans-serif; padding: 20px; margin: 0 auto; display: flex; flex-direction: column; justify-content: space-between;\">\n    <div style=\"display: flex; align-items: center; gap: 12px;\">\n      <div style=\"width: 42px; height: 42px; border-radius: 50%; background: #0284c7; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800;\">JD</div>\n      <div>\n        <div style=\"font-weight: 700; font-size: 14px; color: #0369a1;\">Jane Doe</div>\n        <div style=\"font-size: 11px; color: #0284c7;\">Principal UI Architect</div>\n      </div>\n    </div>\n    <div style=\"position: absolute; top: 10; right: 10px; background: #ef4444; color: #fff; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; box-shadow: 0 2px 6px rgba(239,68,68,0.4);\">Badge</div>\n    <p style=\"margin: 0; font-size: 12px; color: #0c4a6e; font-weight: 500;\">Relative Container with Absolute Badge</p>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t30_s1",
              "line": 1,
              "faultyPattern": "position: static;",
              "fixedReplacement": "position: relative;",
              "title": "Absolute Positioning Context Prerequisite",
              "description": "An absolute child positions itself relative to its nearest positioned ancestor. With 'position: static', the parent does not form a positioning context, causing the button to escape to the body element.",
              "hint": "Change 'position: static;' to 'position: relative;'.",
              "type": "layout"
            },
            {
              "id": "t30_s2",
              "line": 3,
              "faultyPattern": "top: 10;",
              "fixedReplacement": "top: 10px;",
              "title": "Missing Length Unit on Top Offset",
              "description": "Offset coordinates in CSS require length units (e.g. 10px). A unitless number is dropped.",
              "hint": "Add 'px' to 10.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Positioning</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div class=\"relative w-72 h-44 bg-sky-100 border-2 border-sky-600 rounded-lg font-sans p-4\">\n  <p class=\"m-0 text-sky-800\">Relative Parent Container</p>\n  <button class=\"absolute top-2.5 right-2.5 bg-sky-600 text-white px-3 py-1.5 rounded text-sm\">Close</button>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Positioning</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div class=\"static w-72 h-44 bg-sky-100 border-2 border-sky-600 rounded-lg font-sans p-4\">\n  <p class=\"m-0 text-sky-800\">Relative Parent Container</p>\n  <button class=\"absolute top-[10] right-2.5 bg-sky-600 text-white px-3 py-1.5 rounded text-sm\">Close</button>\n</div>\n</div>",
          "errors": [
            {
              "id": "t30_st1",
              "line": 1,
              "faultyPattern": "static",
              "fixedReplacement": "relative",
              "title": "Tailwind Relative Position Context",
              "description": "Parent container must have 'relative' to trap absolute children.",
              "hint": "Change 'static' to 'relative'.",
              "type": "layout"
            },
            {
              "id": "t30_st2",
              "line": 3,
              "faultyPattern": "top-[10]",
              "fixedReplacement": "top-2.5",
              "title": "Tailwind Top Offset Utility",
              "description": "Tailwind 10px offset utility is 'top-2.5'.",
              "hint": "Change 'top-[10]' to 'top-2.5'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">CSS Positioning</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div style=\"height: 280px; overflow-y: auto; border: 1px solid #cbd5e1; border-radius: 8px; font-family: sans-serif;\">\n  <div style=\"position: sticky; top: 0; background: #f8fafc; border-bottom: 2px solid #e2e8f0; padding: 12px 16px; font-weight: bold;\">\n    Sticky Column Header\n  </div>\n  <div style=\"padding: 16px; height: 400px;\">\n    Scroll down to test sticky boundary behavior.\n    <div style=\"position: fixed; bottom: 16px; right: 16px; background: #10b981; color: #fff; padding: 10px 18px; border-radius: 20px;\">\n      Live Support Widget\n    </div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">CSS Positioning</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div style=\"height: 280px; overflow-y: auto; border: 1px solid #cbd5e1; border-radius: 8px; font-family: sans-serif;\">\n  <div style=\"position: sticky; background: #f8fafc; border-bottom: 2px solid #e2e8f0; padding: 12px 16px; font-weight: bold;\">\n    Sticky Column Header\n  </div>\n  <div style=\"padding: 16px; height: 400px;\">\n    Scroll down to test sticky boundary behavior.\n    <div style=\"position: pin; bottom: 16; right: 16px; background: #10b981; color: #fff; padding: 10px 18px; border-radius: 20px;\">\n      Live Support Widget\n    </div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t30_m1",
              "line": 2,
              "faultyPattern": "position: sticky; background:",
              "fixedReplacement": "position: sticky; top: 0; background:",
              "title": "Sticky Positioning Prerequisite: Threshold Offset",
              "description": "An element with 'position: sticky' will NOT stick unless at least one threshold coordinate (such as 'top: 0') is specified.",
              "hint": "Add 'top: 0;' to the sticky element.",
              "type": "layout"
            },
            {
              "id": "t30_m2",
              "line": 7,
              "faultyPattern": "position: pin;",
              "fixedReplacement": "position: fixed;",
              "title": "Viewport Anchored Position is 'fixed'",
              "description": "To lock an element relative to the browser viewport window, use 'position: fixed'. 'pin' is not a valid CSS position keyword.",
              "hint": "Change 'position: pin;' to 'position: fixed;'.",
              "type": "syntax"
            },
            {
              "id": "t30_m3",
              "line": 7,
              "faultyPattern": "bottom: 16;",
              "fixedReplacement": "bottom: 16px;",
              "title": "Missing Length Unit on Bottom Offset",
              "description": "Offset coordinates require length units e.g. 16px.",
              "hint": "Add 'px' to 16.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Positioning</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div class=\"h-72 overflow-y-auto border border-slate-300 rounded-lg font-sans\">\n  <div class=\"sticky top-0 bg-slate-50 border-b-2 border-slate-200 p-3 font-bold\">Sticky Column Header</div>\n  <div class=\"p-4 h-96\">\n    Scroll down to test sticky boundary.\n    <div class=\"fixed bottom-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full\">Live Support</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Positioning</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div class=\"h-72 overflow-y-auto border border-slate-300 rounded-lg font-sans\">\n  <div class=\"sticky bg-slate-50 border-b-2 border-slate-200 p-3 font-bold\">Sticky Column Header</div>\n  <div class=\"p-4 h-96\">\n    Scroll down to test sticky boundary.\n    <div class=\"pin bottom-[16] right-4 bg-emerald-500 text-white px-4 py-2 rounded-full\">Live Support</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t30_mt1",
              "line": 2,
              "faultyPattern": "sticky bg-slate-50",
              "fixedReplacement": "sticky top-0 bg-slate-50",
              "title": "Tailwind Sticky Threshold Offset",
              "description": "Sticky elements must specify an offset like 'top-0'.",
              "hint": "Add 'top-0'.",
              "type": "layout"
            },
            {
              "id": "t30_mt2",
              "line": 5,
              "faultyPattern": "pin",
              "fixedReplacement": "fixed",
              "title": "Tailwind Fixed Utility",
              "description": "Viewport anchoring utility is 'fixed', not 'pin'.",
              "hint": "Change 'pin' to 'fixed'.",
              "type": "syntax"
            },
            {
              "id": "t30_mt3",
              "line": 5,
              "faultyPattern": "bottom-[16]",
              "fixedReplacement": "bottom-4",
              "title": "Tailwind Bottom 16px Utility",
              "description": "Tailwind 16px bottom offset is 'bottom-4'.",
              "hint": "Change 'bottom-[16]' to 'bottom-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">CSS Positioning</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div style=\"position: relative; width: 100%; max-width: 500px; height: 260px; background: #0f172a; border-radius: 12px; font-family: sans-serif; overflow: hidden;\">\n  <div style=\"position: absolute; inset: 0; background: rgba(15, 23, 42, 0.7); display: flex; align-items: center; justify-content: center; color: #fff;\">\n    Modal Overlay Layer (inset: 0)\n  </div>\n  <div style=\"position: fixed; inset-inline-end: 24px; bottom: 24px; background: #6366f1; color: #fff; padding: 12px 20px; border-radius: 8px;\">\n    Floating Operational Beacon\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: #3b82f615; padding: 3px 9px; border-radius: 20px; border: 1px solid #3b82f630;\">CSS Positioning</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div style=\"position: static; width: 100%; max-width: 500px; height: 260px; background: #0f172a; border-radius: 12px; font-family: sans-serif; overflow: hidden;\">\n  <div style=\"position: absolute; inset-box: 0; background: rgba(15, 23, 42, 0.7); display: flex; align-items: center; justify-content: center; color: #fff;\">\n    Modal Overlay Layer (inset: 0)\n  </div>\n  <div style=\"position: absolute-fixed; inset-inline-end: 24; bottom: 24px; background: #6366f1; color: #fff; padding: 12px 20px; border-radius: 8px;\">\n    Floating Operational Beacon\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t30_h1",
              "line": 1,
              "faultyPattern": "position: static;",
              "fixedReplacement": "position: relative;",
              "title": "Parent Positioning Context",
              "description": "The container must be 'position: relative' to constrain the absolute overlay inside it.",
              "hint": "Change 'position: static;' to 'position: relative;'.",
              "type": "layout"
            },
            {
              "id": "t30_h2",
              "line": 2,
              "faultyPattern": "inset-box: 0;",
              "fixedReplacement": "inset: 0;",
              "title": "Inset Shorthand Property Name",
              "description": "The CSS multi-side offset shorthand is 'inset: 0', not 'inset-box'.",
              "hint": "Change 'inset-box: 0;' to 'inset: 0;'.",
              "type": "syntax"
            },
            {
              "id": "t30_h3",
              "line": 5,
              "faultyPattern": "position: absolute-fixed;",
              "fixedReplacement": "position: fixed;",
              "title": "Fixed Position Keyword",
              "description": "Valid position keywords are 'static', 'relative', 'absolute', 'fixed', and 'sticky'. 'absolute-fixed' is invalid.",
              "hint": "Change 'absolute-fixed' to 'fixed'.",
              "type": "syntax"
            },
            {
              "id": "t30_h4",
              "line": 5,
              "faultyPattern": "inset-inline-end: 24;",
              "fixedReplacement": "inset-inline-end: 24px;",
              "title": "Logical Inset Coordinate Unit",
              "description": "Length values require units e.g. 24px.",
              "hint": "Add 'px' to 24.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Positioning</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div class=\"relative w-full max-w-lg h-64 bg-slate-900 rounded-xl font-sans overflow-hidden\">\n  <div class=\"absolute inset-0 bg-slate-900/70 flex items-center justify-center text-white\">Modal Overlay Layer</div>\n  <div class=\"fixed end-6 bottom-6 bg-indigo-500 text-white p-4 rounded-lg\">Floating Operational Beacon</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">CSS Positioning</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Positioning (Static, Relative, Absolute, Fixed, Sticky)</span>\n  </div>\n  <div class=\"static w-full max-w-lg h-64 bg-slate-900 rounded-xl font-sans overflow-hidden\">\n  <div class=\"absolute inset-full bg-slate-900/70 flex items-center justify-center text-white\">Modal Overlay Layer</div>\n  <div class=\"absolute-fixed end-6 bottom-[24] bg-indigo-500 text-white p-4 rounded-lg\">Floating Operational Beacon</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t30_ht1",
              "line": 1,
              "faultyPattern": "static",
              "fixedReplacement": "relative",
              "title": "Tailwind Relative Container",
              "description": "Change 'static' to 'relative'.",
              "hint": "Use 'relative'.",
              "type": "layout"
            },
            {
              "id": "t30_ht2",
              "line": 2,
              "faultyPattern": "inset-full",
              "fixedReplacement": "inset-0",
              "title": "Tailwind Inset Zero Utility",
              "description": "To cover 100% of the parent box, use 'inset-0', not 'inset-full'.",
              "hint": "Change 'inset-full' to 'inset-0'.",
              "type": "layout"
            },
            {
              "id": "t30_ht3",
              "line": 3,
              "faultyPattern": "absolute-fixed",
              "fixedReplacement": "fixed",
              "title": "Tailwind Fixed Position Utility",
              "description": "Viewport anchoring utility is 'fixed'.",
              "hint": "Change 'absolute-fixed' to 'fixed'.",
              "type": "syntax"
            },
            {
              "id": "t30_ht4",
              "line": 3,
              "faultyPattern": "bottom-[24]",
              "fixedReplacement": "bottom-6",
              "title": "Tailwind Bottom 24px Utility",
              "description": "Tailwind 24px bottom offset is 'bottom-6'.",
              "hint": "Change 'bottom-[24]' to 'bottom-6'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 31,
    "title": "31. CSS Z-Index & Stacking Context",
    "category": "CSS",
    "description": "z-index numeric layers, positioning prerequisite (relative/absolute/fixed/sticky), negative z-index, and isolation: isolate.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Z-Index Stacking Modal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div style=\"position: relative; width: 320px; height: 160px; font-family: sans-serif; padding: 20px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px;\">\n  <div style=\"position: relative; z-index: 10; background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Layer 1 (Foreground)</div>\n  <div style=\"position: relative; z-index: 5; margin-top: -16px; background: #e2e8f0; color: #334155; padding: 12px; border-radius: 6px;\">Layer 2 (Underneath)</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Z-Index Stacking Modal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div style=\"position: relative; width: 320px; height: 160px; font-family: sans-serif; padding: 20px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px;\">\n  <div style=\"position: static; z-index: 10; background: #3b82f6; color: #fff; padding: 12px; border-radius: 6px;\">Layer 1 (Foreground)</div>\n  <div style=\"position: relative; z-index: 5px; margin-top: -16px; background: #e2e8f0; color: #334155; padding: 12px; border-radius: 6px;\">Layer 2 (Underneath)</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t31_s1",
              "line": 2,
              "faultyPattern": "position: static;",
              "fixedReplacement": "position: relative;",
              "title": "z-index Has No Effect on Static Elements",
              "description": "In CSS, z-index only applies to positioned elements (elements whose position is NOT static, e.g. relative, absolute, fixed, or sticky). On a static element, z-index is completely ignored.",
              "hint": "Change 'position: static;' to 'position: relative;'.",
              "type": "layout"
            },
            {
              "id": "t31_s2",
              "line": 3,
              "faultyPattern": "z-index: 5px;",
              "fixedReplacement": "z-index: 5;",
              "title": "z-index is a Unitless Integer",
              "description": "z-index values must be unitless integers (e.g. 5). Adding 'px' is a syntax error that invalidates the declaration.",
              "hint": "Remove 'px' from '5px'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Z-Index Stacking Modal</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div class=\"relative w-80 h-40 font-sans p-5 bg-slate-50 border border-slate-300 rounded-lg\">\n  <div class=\"relative z-10 bg-blue-500 text-white p-3 rounded-md\">Layer 1 (Foreground)</div>\n  <div class=\"relative z-0 -mt-4 bg-slate-200 text-slate-700 p-3 rounded-md\">Layer 2 (Underneath)</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Z-Index Stacking Modal</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div class=\"relative w-80 h-40 font-sans p-5 bg-slate-50 border border-slate-300 rounded-lg\">\n  <div class=\"static z-10 bg-blue-500 text-white p-3 rounded-md\">Layer 1 (Foreground)</div>\n  <div class=\"relative z-[5px] -mt-4 bg-slate-200 text-slate-700 p-3 rounded-md\">Layer 2 (Underneath)</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t31_st1",
              "line": 2,
              "faultyPattern": "static",
              "fixedReplacement": "relative",
              "title": "Tailwind Positioned Element for z-index",
              "description": "z-index requires a non-static position utility like 'relative'.",
              "hint": "Change 'static' to 'relative'.",
              "type": "layout"
            },
            {
              "id": "t31_st2",
              "line": 3,
              "faultyPattern": "z-[5px]",
              "fixedReplacement": "z-0",
              "title": "Unitless z-index Utility",
              "description": "z-index cannot take 'px'. Use standard 'z-0'.",
              "hint": "Change 'z-[5px]' to 'z-0'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Z-Index Stacking Modal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div style=\"position: relative; font-family: sans-serif; padding: 24px;\">\n  <div style=\"isolation: isolate; position: relative; padding: 20px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;\">\n    <span style=\"position: relative; z-index: -1; background: #fef08a; padding: 2px 6px;\">Decorative Underlay (-1)</span>\n    <p style=\"position: relative; z-index: 1; margin-top: 8px;\">Stacking context isolated text</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Z-Index Stacking Modal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div style=\"position: relative; font-family: sans-serif; padding: 24px;\">\n  <div style=\"stacking-context: new; position: relative; padding: 20px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;\">\n    <span style=\"position: relative; z-index: under; background: #fef08a; padding: 2px 6px;\">Decorative Underlay (-1)</span>\n    <p style=\"position: relative; z-index: top; margin-top: 8px;\">Stacking context isolated text</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t31_m1",
              "line": 2,
              "faultyPattern": "stacking-context: new;",
              "fixedReplacement": "isolation: isolate;",
              "title": "Creating Independent Stacking Context",
              "description": "The CSS property to create an independent stacking context without changing z-index is 'isolation: isolate'. 'stacking-context' is not a CSS property.",
              "hint": "Change 'stacking-context: new;' to 'isolation: isolate;'.",
              "type": "syntax"
            },
            {
              "id": "t31_m2",
              "line": 3,
              "faultyPattern": "z-index: under;",
              "fixedReplacement": "z-index: -1;",
              "title": "Negative z-index Numeric Value",
              "description": "To push an element behind its parent content, use numeric '-1'. 'under' is not valid.",
              "hint": "Change 'z-index: under;' to 'z-index: -1;'.",
              "type": "syntax"
            },
            {
              "id": "t31_m3",
              "line": 4,
              "faultyPattern": "z-index: top;",
              "fixedReplacement": "z-index: 1;",
              "title": "Numeric z-index Value",
              "description": "z-index values must be integers (e.g. 1). 'top' is not valid.",
              "hint": "Change 'top' to '1'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Z-Index Stacking Modal</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div class=\"relative font-sans p-6\">\n  <div class=\"isolate relative p-5 bg-white border border-slate-200 rounded-lg\">\n    <span class=\"relative -z-10 bg-yellow-200 px-1.5 py-0.5 rounded\">Decorative Underlay</span>\n    <p class=\"relative z-10 mt-2\">Stacking context isolated text</p>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Z-Index Stacking Modal</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div class=\"relative font-sans p-6\">\n  <div class=\"stack-isolate relative p-5 bg-white border border-slate-200 rounded-lg\">\n    <span class=\"relative z-under bg-yellow-200 px-1.5 py-0.5 rounded\">Decorative Underlay</span>\n    <p class=\"relative z-top mt-2\">Stacking context isolated text</p>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t31_mt1",
              "line": 2,
              "faultyPattern": "stack-isolate",
              "fixedReplacement": "isolate",
              "title": "Tailwind Isolation Utility",
              "description": "Tailwind isolation utility is 'isolate', not 'stack-isolate'.",
              "hint": "Change 'stack-isolate' to 'isolate'.",
              "type": "syntax"
            },
            {
              "id": "t31_mt2",
              "line": 3,
              "faultyPattern": "z-under",
              "fixedReplacement": "-z-10",
              "title": "Tailwind Negative z-index Utility",
              "description": "Tailwind negative z-index utility is '-z-10'.",
              "hint": "Change 'z-under' to '-z-10'.",
              "type": "syntax"
            },
            {
              "id": "t31_mt3",
              "line": 4,
              "faultyPattern": "z-top",
              "fixedReplacement": "z-10",
              "title": "Tailwind Numeric z-index",
              "description": "Use numeric z-index utility 'z-10'.",
              "hint": "Change 'z-top' to 'z-10'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Z-Index Stacking Modal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div style=\"position: relative; font-family: sans-serif; padding: 28px; max-width: 520px;\">\n  <div style=\"isolation: isolate; position: relative; background: #1e293b; color: #fff; padding: 24px; border-radius: 12px;\">\n    <h3 style=\"position: relative; z-index: 100; margin: 0;\">Isolated Stacking Hierarchy</h3>\n    <div style=\"position: relative; z-index: 2; margin-top: 12px; background: #334155; padding: 12px; border-radius: 6px;\">Tier 2 Layer</div>\n    <div style=\"position: relative; z-index: 999; margin-top: 12px; background: #0284c7; padding: 12px; border-radius: 6px;\">Maximum Priority Modal Element</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: #6366f115; padding: 3px 9px; border-radius: 20px; border: 1px solid #6366f130;\">Z-Index Stacking Modal</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div style=\"position: relative; font-family: sans-serif; padding: 28px; max-width: 520px;\">\n  <div style=\"isolation: none; position: relative; background: #1e293b; color: #fff; padding: 24px; border-radius: 12px;\">\n    <h3 style=\"position: static; z-index: 100; margin: 0;\">Isolated Stacking Hierarchy</h3>\n    <div style=\"position: relative; z-index: 2.5; margin-top: 12px; background: #334155; padding: 12px; border-radius: 6px;\">Tier 2 Layer</div>\n    <div style=\"position: relative; z-index: max; margin-top: 12px; background: #0284c7; padding: 12px; border-radius: 6px;\">Maximum Priority Modal Element</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t31_h1",
              "line": 2,
              "faultyPattern": "isolation: none;",
              "fixedReplacement": "isolation: isolate;",
              "title": "Stacking Context Isolation Value",
              "description": "To encapsulate internal z-indexes from bleeding into sibling elements on the page, use 'isolation: isolate'.",
              "hint": "Change 'isolation: none;' to 'isolation: isolate;'.",
              "type": "layout"
            },
            {
              "id": "t31_h2",
              "line": 3,
              "faultyPattern": "position: static; z-index: 100;",
              "fixedReplacement": "position: relative; z-index: 100;",
              "title": "Static Position Drops z-index",
              "description": "z-index has no effect on static elements. Must be 'position: relative'.",
              "hint": "Change 'position: static;' to 'position: relative;'.",
              "type": "layout"
            },
            {
              "id": "t31_h3",
              "line": 4,
              "faultyPattern": "z-index: 2.5;",
              "fixedReplacement": "z-index: 2;",
              "title": "z-index Requires Integers",
              "description": "Fractional numbers (like 2.5) are invalid for z-index; only whole integers are allowed.",
              "hint": "Change '2.5' to '2'.",
              "type": "syntax"
            },
            {
              "id": "t31_h4",
              "line": 5,
              "faultyPattern": "z-index: max;",
              "fixedReplacement": "z-index: 999;",
              "title": "z-index Numeric Limit",
              "description": "'max' is not a valid z-index value. Use a high integer like 999.",
              "hint": "Change 'max' to '999'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Z-Index Stacking Modal</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div class=\"relative font-sans p-7 max-w-lg\">\n  <div class=\"isolate relative bg-slate-900 text-white p-6 rounded-xl\">\n    <h3 class=\"relative z-50 m-0 text-lg font-bold\">Isolated Stacking Hierarchy</h3>\n    <div class=\"relative z-20 mt-3 bg-slate-700 p-3 rounded-md\">Tier 2 Layer</div>\n    <div class=\"relative z-[999] mt-3 bg-sky-600 p-3 rounded-md\">Maximum Priority Modal Element</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Z-Index Stacking Modal</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Z-Index & Stacking Context</span>\n  </div>\n  <div class=\"relative font-sans p-7 max-w-lg\">\n  <div class=\"isolation-auto relative bg-slate-900 text-white p-6 rounded-xl\">\n    <h3 class=\"static z-50 m-0 text-lg font-bold\">Isolated Stacking Hierarchy</h3>\n    <div class=\"relative z-[2.5] mt-3 bg-slate-700 p-3 rounded-md\">Tier 2 Layer</div>\n    <div class=\"relative z-max mt-3 bg-sky-600 p-3 rounded-md\">Maximum Priority Modal Element</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t31_ht1",
              "line": 2,
              "faultyPattern": "isolation-auto",
              "fixedReplacement": "isolate",
              "title": "Tailwind Isolate Utility",
              "description": "Tailwind utility to create isolated context is 'isolate', not 'isolation-auto'.",
              "hint": "Change 'isolation-auto' to 'isolate'.",
              "type": "layout"
            },
            {
              "id": "t31_ht2",
              "line": 3,
              "faultyPattern": "static z-50",
              "fixedReplacement": "relative z-50",
              "title": "Tailwind Relative with z-index",
              "description": "Use 'relative' with z-50.",
              "hint": "Change 'static' to 'relative'.",
              "type": "layout"
            },
            {
              "id": "t31_ht3",
              "line": 4,
              "faultyPattern": "z-[2.5]",
              "fixedReplacement": "z-20",
              "title": "Integer z-index in Tailwind",
              "description": "z-index must be an integer.",
              "hint": "Use 'z-20'.",
              "type": "syntax"
            },
            {
              "id": "t31_ht4",
              "line": 5,
              "faultyPattern": "z-max",
              "fixedReplacement": "z-[999]",
              "title": "Tailwind Arbitrary Max z-index",
              "description": "Use arbitrary bracket 'z-[999]'.",
              "hint": "Change 'z-max' to 'z-[999]'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 32,
    "title": "32. CSS Media Queries & Breakpoints",
    "category": "CSS",
    "description": "@media rules, min-width, max-width, screen, orientation, and mobile-first responsive design.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<style>\n  .responsive-banner {\n    display: none;\n    background: #0284c7;\n    color: #fff;\n    padding: 12px;\n    border-radius: 6px;\n  }\n  @media screen and (min-width: 768px) {\n    .responsive-banner {\n      display: block;\n    }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Responsive Breakpoints</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <div class=\"responsive-banner\">Desktop Viewport Active (>= 768px)</div>\n  <p style=\"color: #64748b;\">Resize browser past 768px to reveal desktop banner.</p>\n</div>\n</div>",
          "faultyCode": "<style>\n  .responsive-banner {\n    display: none;\n    background: #0284c7;\n    color: #fff;\n    padding: 12px;\n    border-radius: 6px;\n  }\n  @media screen & (min-width: 768) {\n    .responsive-banner {\n      display: block;\n    }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Responsive Breakpoints</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 16px;\">\n  <div class=\"responsive-banner\">Desktop Viewport Active (>= 768px)</div>\n  <p style=\"color: #64748b;\">Resize browser past 768px to reveal desktop banner.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t32_s1",
              "line": 9,
              "faultyPattern": "screen & (min-width",
              "fixedReplacement": "screen and (min-width",
              "title": "Media Query Conjunction is 'and'",
              "description": "In CSS @media queries, conditions are joined with the English word 'and', not the ampersand symbol '&'.",
              "hint": "Replace '&' with 'and'.",
              "type": "syntax"
            },
            {
              "id": "t32_s2",
              "line": 9,
              "faultyPattern": "min-width: 768)",
              "fixedReplacement": "min-width: 768px)",
              "title": "Media Query Breakpoint Missing 'px'",
              "description": "Media feature expressions require explicit units (e.g. 768px). A unitless number causes the query to fail.",
              "hint": "Add 'px' to 768.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Responsive Breakpoints</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <div class=\"hidden md:block bg-sky-600 text-white p-3 rounded-md\">Desktop Viewport Active (>= 768px)</div>\n  <p class=\"text-slate-500 mt-2\">Resize browser past 768px.</p>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Responsive Breakpoints</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div class=\"p-4 font-sans\">\n  <div class=\"hidden tablet:block bg-sky-600 text-white p-3 rounded-md\">Desktop Viewport Active (>= 768px)</div>\n  <p class=\"text-slate-500 mt-2\">Resize browser past 768px.</p>\n</div>\n</div>",
          "errors": [
            {
              "id": "t32_st1",
              "line": 2,
              "faultyPattern": "tablet:block",
              "fixedReplacement": "md:block",
              "title": "Tailwind Standard Medium Breakpoint",
              "description": "Tailwind's 768px breakpoint prefix is 'md:', not 'tablet:'.",
              "hint": "Change 'tablet:block' to 'md:block'.",
              "type": "syntax"
            },
            {
              "id": "t32_st2",
              "line": 3,
              "faultyPattern": "past 768px.",
              "fixedReplacement": "past 768px threshold.",
              "title": "Semantic Text Notice",
              "description": "Update explanation text.",
              "hint": "Change 'past 768px.' to 'past 768px threshold.'.",
              "type": "semantic"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<style>\n  .adaptive-card {\n    background: #f1f5f9;\n    padding: 16px;\n    border-radius: 8px;\n  }\n  @media (min-width: 640px) and (max-width: 1024px) {\n    .adaptive-card {\n      background: #e0f2fe;\n    }\n  }\n  @media (orientation: landscape) {\n    .adaptive-card {\n      border: 2px solid #0284c7;\n    }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Responsive Breakpoints</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <div class=\"adaptive-card\">Adaptive Viewport Range Tile</div>\n</div>\n</div>",
          "faultyCode": "<style>\n  .adaptive-card {\n    background: #f1f5f9;\n    padding: 16px;\n    border-radius: 8px;\n  }\n  @media (min-width: 640px) && (max-width: 1024) {\n    .adaptive-card {\n      background: #e0f2fe;\n    }\n  }\n  @media (screen-orientation: landscape) {\n    .adaptive-card {\n      border: 2px solid #0284c7;\n    }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Responsive Breakpoints</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 20px;\">\n  <div class=\"adaptive-card\">Adaptive Viewport Range Tile</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t32_m1",
              "line": 7,
              "faultyPattern": "&&",
              "fixedReplacement": "and",
              "title": "Logical Conjunction Operator",
              "description": "CSS media features must be conjoined with 'and', not JavaScript double-ampersand '&&'.",
              "hint": "Replace '&&' with 'and'.",
              "type": "syntax"
            },
            {
              "id": "t32_m2",
              "line": 7,
              "faultyPattern": "(max-width: 1024)",
              "fixedReplacement": "(max-width: 1024px)",
              "title": "Missing Length Unit on max-width",
              "description": "Media query length limits require units e.g. 1024px.",
              "hint": "Add 'px' to 1024.",
              "type": "syntax"
            },
            {
              "id": "t32_m3",
              "line": 12,
              "faultyPattern": "(screen-orientation: landscape)",
              "fixedReplacement": "(orientation: landscape)",
              "title": "Media Feature Name is 'orientation'",
              "description": "The CSS media feature testing viewport aspect ratio is 'orientation', not 'screen-orientation'.",
              "hint": "Change 'screen-orientation' to 'orientation'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Responsive Breakpoints</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"bg-slate-100 sm:max-lg:bg-sky-100 landscape:border-2 landscape:border-sky-600 p-4 rounded-lg\">\n    Adaptive Viewport Range Tile\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Responsive Breakpoints</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"bg-slate-100 sm-to-lg:bg-sky-100 orientation-landscape:border-2 landscape:border-sky-600 p-4 rounded-lg\">\n    Adaptive Viewport Range Tile\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t32_mt1",
              "line": 2,
              "faultyPattern": "sm-to-lg:bg-sky-100",
              "fixedReplacement": "sm:max-lg:bg-sky-100",
              "title": "Tailwind Range Breakpoint Modifier",
              "description": "Tailwind range modifier syntax is 'sm:max-lg:', not 'sm-to-lg:'.",
              "hint": "Change 'sm-to-lg:' to 'sm:max-lg:'.",
              "type": "syntax"
            },
            {
              "id": "t32_mt2",
              "line": 2,
              "faultyPattern": "orientation-landscape:border-2",
              "fixedReplacement": "landscape:border-2",
              "title": "Tailwind Landscape Modifier",
              "description": "Tailwind orientation modifier is 'landscape:', not 'orientation-landscape:'.",
              "hint": "Change 'orientation-landscape:' to 'landscape:'.",
              "type": "syntax"
            },
            {
              "id": "t32_mt3",
              "line": 2,
              "faultyPattern": "landscape:border-sky-600",
              "fixedReplacement": "landscape:border-sky-600",
              "title": "Orientation Color Utility",
              "description": "Verify landscape modifier.",
              "hint": "Ensure 'landscape:border-sky-600'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<style>\n  @media (min-width: 1280px) {\n    .enterprise-grid { display: grid; grid-template-columns: repeat(4, 1fr); }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    * { animation-duration: 0.01ms !important; }\n  }\n  @media (hover: hover) and (pointer: fine) {\n    .hover-target:hover { background: #3b82f6; }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Responsive Breakpoints</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div class=\"enterprise-grid hover-target\" style=\"gap: 16px; padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px;\">\n    <div>Quad A</div><div>Quad B</div><div>Quad C</div><div>Quad D</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<style>\n  @media (min-width: 1280) {\n    .enterprise-grid { display: grid; grid-template-columns: repeat(4, 1fr); }\n  }\n  @media (reduced-motion: on) {\n    * { animation-duration: 0.01ms !important; }\n  }\n  @media (can-hover: true) and (pointer: fine) {\n    .hover-target:hover { background: #3b82f6; }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #14b8a6; text-transform: uppercase; letter-spacing: 0.05em; background: #14b8a615; padding: 3px 9px; border-radius: 20px; border: 1px solid #14b8a630;\">Responsive Breakpoints</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div class=\"enterprise-grid hover-target\" style=\"gap: 16px; padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px;\">\n    <div>Quad A</div><div>Quad B</div><div>Quad C</div><div>Quad D</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t32_h1",
              "line": 2,
              "faultyPattern": "(min-width: 1280)",
              "fixedReplacement": "(min-width: 1280px)",
              "title": "Breakpoint Unit Missing",
              "description": "1280 breakpoint requires 'px'.",
              "hint": "Add 'px' to 1280.",
              "type": "syntax"
            },
            {
              "id": "t32_h2",
              "line": 5,
              "faultyPattern": "(reduced-motion: on)",
              "fixedReplacement": "(prefers-reduced-motion: reduce)",
              "title": "Reduced Motion Feature Name",
              "description": "The CSS accessibility media feature is 'prefers-reduced-motion: reduce', not 'reduced-motion: on'.",
              "hint": "Change '(reduced-motion: on)' to '(prefers-reduced-motion: reduce)'.",
              "type": "syntax"
            },
            {
              "id": "t32_h3",
              "line": 8,
              "faultyPattern": "(can-hover: true)",
              "fixedReplacement": "(hover: hover)",
              "title": "Hover Media Feature Syntax",
              "description": "Testing hover capability requires '(hover: hover)', not '(can-hover: true)'.",
              "hint": "Change '(can-hover: true)' to '(hover: hover)'.",
              "type": "syntax"
            },
            {
              "id": "t32_h4",
              "line": 8,
              "faultyPattern": "(pointer: fine)",
              "fixedReplacement": "(pointer: fine)",
              "title": "Pointer Accuracy Feature",
              "description": "Validate pointer feature query.",
              "hint": "Ensure '(pointer: fine)'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Responsive Breakpoints</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"xl:grid xl:grid-cols-4 motion-reduce:transition-none hover:bg-blue-500 gap-4 p-4 border border-slate-300 rounded-lg\">\n    <div>Quad A</div><div>Quad B</div><div>Quad C</div><div>Quad D</div>\n  </div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Responsive Breakpoints</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Media Queries & Breakpoints</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"desktop-xl:grid xl:grid-cols-4 reduced-motion:transition-none can-hover:bg-blue-500 gap-4 p-4 border border-slate-300 rounded-lg\">\n    <div>Quad A</div><div>Quad B</div><div>Quad C</div><div>Quad D</div>\n  </div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t32_ht1",
              "line": 2,
              "faultyPattern": "desktop-xl:grid",
              "fixedReplacement": "xl:grid",
              "title": "Tailwind Extra Large Breakpoint",
              "description": "Tailwind 1280px breakpoint is 'xl:', not 'desktop-xl:'.",
              "hint": "Change 'desktop-xl:grid' to 'xl:grid'.",
              "type": "syntax"
            },
            {
              "id": "t32_ht2",
              "line": 2,
              "faultyPattern": "reduced-motion:transition-none",
              "fixedReplacement": "motion-reduce:transition-none",
              "title": "Tailwind Reduced Motion Modifier",
              "description": "Tailwind accessibility modifier is 'motion-reduce:', not 'reduced-motion:'.",
              "hint": "Change 'reduced-motion:' to 'motion-reduce:'.",
              "type": "syntax"
            },
            {
              "id": "t32_ht3",
              "line": 2,
              "faultyPattern": "can-hover:bg-blue-500",
              "fixedReplacement": "hover:bg-blue-500",
              "title": "Tailwind Hover Modifier",
              "description": "Tailwind hover modifier is 'hover:', not 'can-hover:'.",
              "hint": "Change 'can-hover:' to 'hover:'.",
              "type": "syntax"
            },
            {
              "id": "t32_ht4",
              "line": 2,
              "faultyPattern": "xl:grid-cols-4",
              "fixedReplacement": "xl:grid-cols-4",
              "title": "Grid Columns Utility",
              "description": "Validate xl:grid-cols-4 utility.",
              "hint": "Maintain 'xl:grid-cols-4'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  },
  {
    "id": 33,
    "title": "33. CSS Keyframe Animations",
    "category": "CSS",
    "description": "@keyframes rules, animation-name, animation-duration, iteration-count, and animation-fill-mode.",
    "allowedFrameworks": [
      "tailwind",
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<style>\n  @keyframes pulseEffect {\n    0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }\n    70% { transform: scale(1.04); box-shadow: 0 0 0 16px rgba(59, 130, 246, 0); }\n    100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);\">Radar Beacon Animation</span>\n    <span style=\"font-size: 11px; color: #10b981; font-weight: 600;\">● 60 FPS Active</span>\n  </div>\n  <div style=\"height: 180px; background: #0b1120; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; border: 1px solid #1e293b;\">\n    <div class=\"pulsing-box\" style=\"width: 140px; height: 50px; background: #3b82f6; color: #fff; text-align: center; line-height: 50px; border-radius: 8px; font-weight: bold; animation: pulseEffect 1.5s infinite; font-size: 13px;\">\n      Pulse Box\n    </div>\n    <div style=\"font-family: monospace; font-size: 11px; color: #94a3b8;\">Telemetry Ping: Operational</div>\n  </div>\n</div>",
          "faultyCode": "<style>\n  @animation pulseEffect {\n    0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }\n    70% { transform: scale(1.04); box-shadow: 0 0 0 16px rgba(59, 130, 246, 0); }\n    100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);\">Radar Beacon Animation</span>\n    <span style=\"font-size: 11px; color: #10b981; font-weight: 600;\">● 60 FPS Active</span>\n  </div>\n  <div style=\"height: 180px; background: #0b1120; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; border: 1px solid #1e293b;\">\n    <div class=\"pulsing-box\" style=\"width: 140px; height: 50px; background: #3b82f6; color: #fff; text-align: center; line-height: 50px; border-radius: 8px; font-weight: bold; animation: pulseEffect 1.5 infinite; font-size: 13px;\">\n      Pulse Box\n    </div>\n    <div style=\"font-family: monospace; font-size: 11px; color: #94a3b8;\">Telemetry Ping: Operational</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t33_s1",
              "line": 2,
              "faultyPattern": "@animation pulseEffect",
              "fixedReplacement": "@keyframes pulseEffect",
              "title": "At-Rule Name is '@keyframes'",
              "description": "CSS animation timelines are declared using the '@keyframes' at-rule, not '@animation'.",
              "hint": "Change '@animation' to '@keyframes'.",
              "type": "syntax"
            },
            {
              "id": "t33_s2",
              "line": 8,
              "faultyPattern": "pulseEffect 1.5 infinite;",
              "fixedReplacement": "pulseEffect 1.5s infinite;",
              "title": "Animation Duration Requires Time Unit",
              "description": "Animation duration requires a time unit ('s' for seconds or 'ms' for milliseconds). A bare number is invalid.",
              "hint": "Change '1.5' to '1.5s'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Keyframe Motion</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Keyframe Animations</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"animate-pulse w-36 h-12 bg-blue-500 text-white text-center leading-[48px] rounded-md\">Pulsing Target</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Keyframe Motion</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Keyframe Animations</span>\n  </div>\n  <div class=\"p-5 font-sans\">\n  <div class=\"animate-pulsing w-36 h-12 bg-blue-500 text-white text-center leading-[48px] rounded-md\">Pulsing Target</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t33_st1",
              "line": 2,
              "faultyPattern": "animate-pulsing",
              "fixedReplacement": "animate-pulse",
              "title": "Tailwind Pulse Animation Utility",
              "description": "Tailwind pulse animation is 'animate-pulse', not 'animate-pulsing'.",
              "hint": "Change 'animate-pulsing' to 'animate-pulse'.",
              "type": "syntax"
            },
            {
              "id": "t33_st2",
              "line": 2,
              "faultyPattern": "leading-[48px]",
              "fixedReplacement": "leading-[48px]",
              "title": "Line Height Utility",
              "description": "Validate line height arbitrary utility.",
              "hint": "Keep 'leading-[48px]'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<style>\n  @keyframes slideIn {\n    from { transform: translateX(-20px); opacity: 0; }\n    to { transform: translateX(0); opacity: 1; }\n  }\n  .slide-card {\n    animation-name: slideIn;\n    animation-duration: 400ms;\n    animation-fill-mode: forwards;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f43f5e; text-transform: uppercase; letter-spacing: 0.05em; background: #f43f5e15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f43f5e30;\">Keyframe Motion</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Keyframe Animations</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div class=\"slide-card\" style=\"background: #e0f2fe; padding: 16px; border-radius: 8px;\">Sliding Card Notice</div>\n</div>\n</div>",
          "faultyCode": "<style>\n  @keyframes slideIn {\n    from { transform: translateX(-20px); opacity: 0; }\n    to { transform: translateX(0); opacity: 1; }\n  }\n  .slide-card {\n    animation-call: slideIn;\n    animation-duration: 400;\n    animation-fill: forwards;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f43f5e; text-transform: uppercase; letter-spacing: 0.05em; background: #f43f5e15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f43f5e30;\">Keyframe Motion</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Keyframe Animations</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 24px;\">\n  <div class=\"slide-card\" style=\"background: #e0f2fe; padding: 16px; border-radius: 8px;\">Sliding Card Notice</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t33_m1",
              "line": 7,
              "faultyPattern": "animation-call: slideIn;",
              "fixedReplacement": "animation-name: slideIn;",
              "title": "Animation Name Property",
              "description": "The CSS property specifying the keyframes identifier is 'animation-name', not 'animation-call'.",
              "hint": "Change 'animation-call' to 'animation-name'.",
              "type": "syntax"
            },
            {
              "id": "t33_m2",
              "line": 8,
              "faultyPattern": "animation-duration: 400;",
              "fixedReplacement": "animation-duration: 400ms;",
              "title": "Missing 'ms' Unit on Duration",
              "description": "Duration requires time units (e.g. 400ms).",
              "hint": "Add 'ms' to 400.",
              "type": "syntax"
            },
            {
              "id": "t33_m3",
              "line": 9,
              "faultyPattern": "animation-fill: forwards;",
              "fixedReplacement": "animation-fill-mode: forwards;",
              "title": "Fill Mode Property Name",
              "description": "The CSS property is 'animation-fill-mode', not 'animation-fill'.",
              "hint": "Change 'animation-fill:' to 'animation-fill-mode:'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Keyframe Motion</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Keyframe Animations</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"animate-bounce [animation-fill-mode:forwards] bg-sky-100 p-4 rounded-lg\">Sliding Card Notice</div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Keyframe Motion</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Keyframe Animations</span>\n  </div>\n  <div class=\"p-6 font-sans\">\n  <div class=\"animate-bouncing fill-mode-forwards bg-sky-100 p-4 rounded-lg\">Sliding Card Notice</div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t33_mt1",
              "line": 2,
              "faultyPattern": "animate-bouncing",
              "fixedReplacement": "animate-bounce",
              "title": "Tailwind Bounce Animation",
              "description": "Tailwind bounce animation utility is 'animate-bounce'.",
              "hint": "Change 'animate-bouncing' to 'animate-bounce'.",
              "type": "syntax"
            },
            {
              "id": "t33_mt2",
              "line": 2,
              "faultyPattern": "fill-mode-forwards",
              "fixedReplacement": "[animation-fill-mode:forwards]",
              "title": "Tailwind Arbitrary Fill Mode",
              "description": "Use bracket notation '[animation-fill-mode:forwards]'.",
              "hint": "Use '[animation-fill-mode:forwards]'.",
              "type": "syntax"
            },
            {
              "id": "t33_mt3",
              "line": 2,
              "faultyPattern": "bg-sky-100",
              "fixedReplacement": "bg-sky-100",
              "title": "Card Background Utility",
              "description": "Validate background utility.",
              "hint": "Ensure 'bg-sky-100'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<style>\n  @keyframes shimmer {\n    0% { background-position: -200% 0; }\n    100% { background-position: 200% 0; }\n  }\n  .shimmer-loader {\n    animation: shimmer 2s linear infinite alternate;\n    animation-play-state: paused;\n    animation-iteration-count: 3;\n    will-change: background-position;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f43f5e; text-transform: uppercase; letter-spacing: 0.05em; background: #f43f5e15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f43f5e30;\">Keyframe Motion</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Keyframe Animations</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 28px; max-width: 480px;\">\n  <div class=\"shimmer-loader\" style=\"height: 48px; background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%); background-size: 200% 100%; border-radius: 8px;\"></div>\n</div>\n</div>",
          "faultyCode": "<style>\n  @keyframes shimmer {\n    0% { background-position: -200% 0; }\n    100% { background-position: 200% 0; }\n  }\n  .shimmer-loader {\n    animation: shimmer 2 linear forever alternate;\n    animation-state: paused;\n    animation-count: 3;\n    will-animate: background-position;\n  }\n</style>\n<div class=\"pinterest-card-shell\" style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #f43f5e; text-transform: uppercase; letter-spacing: 0.05em; background: #f43f5e15; padding: 3px 9px; border-radius: 20px; border: 1px solid #f43f5e30;\">Keyframe Motion</span>\n    <span style=\"font-size: 11px; color: #94a3b8; font-weight: 500;\">CSS Keyframe Animations</span>\n  </div>\n  <div style=\"font-family: sans-serif; padding: 28px; max-width: 480px;\">\n  <div class=\"shimmer-loader\" style=\"height: 48px; background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%); background-size: 200% 100%; border-radius: 8px;\"></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t33_h1",
              "line": 7,
              "faultyPattern": "shimmer 2 linear forever alternate;",
              "fixedReplacement": "shimmer 2s linear infinite alternate;",
              "title": "Duration Unit and Infinite Keyword",
              "description": "Add 's' to 2 and use 'infinite' instead of 'forever'.",
              "hint": "Use 'shimmer 2s linear infinite alternate;'.",
              "type": "syntax"
            },
            {
              "id": "t33_h2",
              "line": 8,
              "faultyPattern": "animation-state: paused;",
              "fixedReplacement": "animation-play-state: paused;",
              "title": "Play State Property Name",
              "description": "The CSS property is 'animation-play-state', not 'animation-state'.",
              "hint": "Change 'animation-state:' to 'animation-play-state:'.",
              "type": "syntax"
            },
            {
              "id": "t33_h3",
              "line": 9,
              "faultyPattern": "animation-count: 3;",
              "fixedReplacement": "animation-iteration-count: 3;",
              "title": "Iteration Count Property Name",
              "description": "The CSS property is 'animation-iteration-count', not 'animation-count'.",
              "hint": "Change 'animation-count:' to 'animation-iteration-count:'.",
              "type": "syntax"
            },
            {
              "id": "t33_h4",
              "line": 10,
              "faultyPattern": "will-animate: background-position;",
              "fixedReplacement": "will-change: background-position;",
              "title": "Browser Optimization Property is 'will-change'",
              "description": "Use 'will-change: background-position', not 'will-animate'.",
              "hint": "Change 'will-animate' to 'will-change'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": {
          "targetHtml": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Keyframe Motion</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Keyframe Animations</span>\n  </div>\n  <div class=\"p-7 max-w-md font-sans\">\n  <div class=\"animate-spin [animation-play-state:paused] [animation-iteration-count:3] will-change-transform w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full\"></div>\n</div>\n</div>",
          "faultyCode": "<div class=\"pinterest-card-shell max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl font-sans\">\n  <div class=\"flex items-center justify-between mb-4\">\n    <span class=\"text-[11px] font-bold text-sky-500 uppercase tracking-wider bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-sky-800\">Keyframe Motion</span>\n    <span class=\"text-xs text-slate-400 font-medium\">CSS Keyframe Animations</span>\n  </div>\n  <div class=\"p-7 max-w-md font-sans\">\n  <div class=\"animate-spinner animation-paused animation-count-3 will-animate-transform w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full\"></div>\n</div>\n</div>",
          "errors": [
            {
              "id": "t33_ht1",
              "line": 2,
              "faultyPattern": "animate-spinner",
              "fixedReplacement": "animate-spin",
              "title": "Tailwind Spin Animation Utility",
              "description": "Tailwind spin utility is 'animate-spin', not 'animate-spinner'.",
              "hint": "Change 'animate-spinner' to 'animate-spin'.",
              "type": "syntax"
            },
            {
              "id": "t33_ht2",
              "line": 2,
              "faultyPattern": "animation-paused",
              "fixedReplacement": "[animation-play-state:paused]",
              "title": "Tailwind Arbitrary Play State",
              "description": "Use '[animation-play-state:paused]'.",
              "hint": "Use '[animation-play-state:paused]'.",
              "type": "syntax"
            },
            {
              "id": "t33_ht3",
              "line": 2,
              "faultyPattern": "animation-count-3",
              "fixedReplacement": "[animation-iteration-count:3]",
              "title": "Tailwind Arbitrary Iteration Count",
              "description": "Use '[animation-iteration-count:3]'.",
              "hint": "Use '[animation-iteration-count:3]'.",
              "type": "syntax"
            },
            {
              "id": "t33_ht4",
              "line": 2,
              "faultyPattern": "will-animate-transform",
              "fixedReplacement": "will-change-transform",
              "title": "Tailwind Will Change Utility",
              "description": "Tailwind utility is 'will-change-transform'.",
              "hint": "Change 'will-animate-transform' to 'will-change-transform'.",
              "type": "syntax"
            }
          ]
        },
        "bootstrap": null
      }
    }
  }
];
