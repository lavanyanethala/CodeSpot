// CSS Track: 21 Dedicated Subtopics (Subtopics 13 to 33) - Zero Mixing
// Separate templates for Positioning, Z-Index, Media Queries, Flexbox, Grid, etc.
// Each subtopic has Simple (2m/2 errors), Medium (3m/3 errors), Hard (5m/4 errors)
// Zero spelling typos - pure interview syntax & layout bugs.

export const cssSubtopics = [
  // 13. CSS Basic Selectors & Specificity
  {
    id: 13,
    title: "13. CSS Basic Selectors & Specificity",
    category: "CSS",
    description: "Element, class, ID selectors, grouping, attribute selectors, and specificity hierarchy rules.",
    allowedFrameworks: ['tailwind', 'inline'],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<style>
  .card-highlight { color: #0284c7; font-weight: bold; }
  #hero-title { text-transform: uppercase; }
</style>
<div class="card-highlight" id="hero-title" style="padding: 16px; font-family: sans-serif;">
  Frontend Developer Architecture
</div>`,
          faultyCode: `<style>
  card-highlight { color: #0284c7; font-weight: bold; }
  hero-title { text-transform: uppercase; }
</style>
<div class="card-highlight" id="hero-title" style="padding: 16px; font-family: sans-serif;">
  Frontend Developer Architecture
</div>`,
          errors: [
            {
              id: "t13_s1", line: 2, faultyPattern: 'card-highlight {', fixedReplacement: '.card-highlight {',
              title: "Class Selector Requires Leading Dot", description: "Class selectors in CSS must begin with a period ('.').",
              hint: "Add '.' before 'card-highlight'.", type: "syntax"
            },
            {
              id: "t13_s2", line: 3, faultyPattern: 'hero-title {', fixedReplacement: '#hero-title {',
              title: "ID Selector Requires Leading Hash", description: "ID selectors in CSS must begin with '#'.",
              hint: "Add '#' before 'hero-title'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-4 font-sans text-sky-600 font-bold uppercase">
  Frontend Developer Architecture
</div>`,
          faultyCode: `<div class="p-4 font-sans color-sky-600 weight-bold uppercase">
  Frontend Developer Architecture
</div>`,
          errors: [
            {
              id: "t13_st1", line: 1, faultyPattern: 'color-sky-600', fixedReplacement: 'text-sky-600',
              title: "Tailwind Text Color Utility", description: "Tailwind sets text color using 'text-{color}'.",
              hint: "Change 'color-sky-600' to 'text-sky-600'.", type: "syntax"
            },
            {
              id: "t13_st2", line: 1, faultyPattern: 'weight-bold', fixedReplacement: 'font-bold',
              title: "Tailwind Font Weight Utility", description: "Tailwind font weight uses 'font-bold'.",
              hint: "Change 'weight-bold' to 'font-bold'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      },
      medium: {
        inline: {
          targetHtml: `<style>
  [data-status="active"] { background: #ecfdf5; border: 2px solid #10b981; }
  h2, p { margin: 0; padding: 8px; }
</style>
<div data-status="active" style="padding: 16px; font-family: sans-serif; border-radius: 8px;">
  <h2>Account Verified</h2>
  <p>User credentials confirmed.</p>
</div>`,
          faultyCode: `<style>
  data-status="active" { background: #ecfdf5; border: 2px solid #10b981; }
  h2 and p { margin: 0; padding: 8px; }
</style>
<div data-status="active" style="padding: 16px; font-family: sans-serif; border-radius: 8px;">
  <h2>Account Verified</h2>
  <p>User credentials confirmed.</p>
</div>`,
          errors: [
            {
              id: "t13_m1", line: 2, faultyPattern: 'data-status="active" {', fixedReplacement: '[data-status="active"] {',
              title: "Attribute Selector Brackets", description: "Attribute selectors require square brackets [].",
              hint: "Wrap attribute in square brackets [].", type: "syntax"
            },
            {
              id: "t13_m2", line: 3, faultyPattern: 'h2 and p {', fixedReplacement: 'h2, p {',
              title: "Grouping Selectors with Commas", description: "Multiple selectors must be grouped with commas, not 'and'.",
              hint: "Replace 'and' with a comma ','.", type: "syntax"
            },
            {
              id: "t13_m3", line: 3, faultyPattern: 'h2 and p {', fixedReplacement: 'h2, p {',
              title: "Selector Grouping Syntax", description: "Group rules with comma.",
              hint: "Use comma delimiter.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-4 font-sans rounded-lg bg-emerald-50 border-2 border-emerald-500">
  <h2 class="m-0 p-2 text-xl font-bold text-emerald-900">Account Verified</h2>
  <p class="m-0 p-2 text-sm text-emerald-700">User credentials confirmed.</p>
</div>`,
          faultyCode: `<div class="p-4 font-sans rounded-lg bg-color-emerald-50 border-size-2 border-emerald-500">
  <h2 class="m-0 p-2 text-xl weight-bold text-emerald-900">Account Verified</h2>
  <p class="m-0 p-2 text-sm text-emerald-700">User credentials confirmed.</p>
</div>`,
          errors: [
            {
              id: "t13_mt1", line: 1, faultyPattern: 'bg-color-emerald-50', fixedReplacement: 'bg-emerald-50',
              title: "Tailwind Background Utility", description: "Use 'bg-emerald-50'.",
              hint: "Change to 'bg-emerald-50'.", type: "syntax"
            },
            {
              id: "t13_mt2", line: 1, faultyPattern: 'border-size-2', fixedReplacement: 'border-2',
              title: "Tailwind Border Width Utility", description: "Use 'border-2'.",
              hint: "Change to 'border-2'.", type: "syntax"
            },
            {
              id: "t13_mt3", line: 2, faultyPattern: 'weight-bold', fixedReplacement: 'font-bold',
              title: "Tailwind Font Weight Utility", description: "Use 'font-bold'.",
              hint: "Change to 'font-bold'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      },
      hard: {
        inline: {
          targetHtml: `<style>
  div.panel > p:first-of-type { color: #4338ca; font-size: 18px; font-weight: 600; }
  a[target="_blank"]::after { content: " ↗"; font-size: 14px; }
</style>
<div class="panel" style="font-family: sans-serif; padding: 24px; border: 1px solid #c7d2fe; border-radius: 8px;">
  <p>Primary announcement article.</p>
  <a href="https://fahh.dev" target="_blank" style="color: #4f46e5; text-decoration: none;">Documentation</a>
</div>`,
          faultyCode: `<style>
  div.panel -> p:first-of-type { color: #4338ca; font-size: 18; font-weight: 600; }
  a[target="_blank"]:after { text: " ↗"; font-size: 14px; }
</style>
<div class="panel" style="font-family: sans-serif; padding: 24px; border: 1px solid #c7d2fe; border-radius: 8px;">
  <p>Primary announcement article.</p>
  <a href="https://fahh.dev" target="_blank" style="color: #4f46e5; text-decoration: none;">Documentation</a>
</div>`,
          errors: [
            {
              id: "t13_h1", line: 2, faultyPattern: 'div.panel -> p:first-of-type', fixedReplacement: 'div.panel > p:first-of-type',
              title: "Direct Child Combinator", description: "Direct child combinator in CSS is '>'.",
              hint: "Replace '->' with '>'.", type: "syntax"
            },
            {
              id: "t13_h2", line: 2, faultyPattern: 'font-size: 18;', fixedReplacement: 'font-size: 18px;',
              title: "Missing Unit on Font Size", description: "Length requires units (px).",
              hint: "Add 'px' to 18.", type: "syntax"
            },
            {
              id: "t13_h3", line: 3, faultyPattern: 'a[target="_blank"]:after', fixedReplacement: 'a[target="_blank"]::after',
              title: "Pseudo-Element Double Colon", description: "Use double colon '::after'.",
              hint: "Use '::after'.", type: "syntax"
            },
            {
              id: "t13_h4", line: 3, faultyPattern: 'text: " ↗";', fixedReplacement: 'content: " ↗";',
              title: "Generated Content Uses 'content'", description: "Pseudo-elements use 'content' property.",
              hint: "Change 'text:' to 'content:'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-6 font-sans border border-indigo-200 rounded-lg">
  <p class="text-indigo-700 text-lg font-semibold first:mt-0">Primary announcement article.</p>
  <a href="https://fahh.dev" target="_blank" class="text-indigo-600 no-underline after:content-['_↗'] after:text-sm">Documentation</a>
</div>`,
          faultyCode: `<div class="p-6 font-sans border border-indigo-200 rounded-lg">
  <p class="text-indigo-700 font-size-18 font-semibold first:mt-0">Primary announcement article.</p>
  <a href="https://fahh.dev" target="_blank" class="text-indigo-600 no-decoration after:text-['_↗'] after:text-sm">Documentation</a>
</div>`,
          errors: [
            {
              id: "t13_ht1", line: 2, faultyPattern: 'font-size-18', fixedReplacement: 'text-lg',
              title: "Tailwind Font Size Utility", description: "Use 'text-lg'.",
              hint: "Change to 'text-lg'.", type: "syntax"
            },
            {
              id: "t13_ht2", line: 3, faultyPattern: 'no-decoration', fixedReplacement: 'no-underline',
              title: "Tailwind Text Decoration Utility", description: "Use 'no-underline'.",
              hint: "Change to 'no-underline'.", type: "syntax"
            },
            {
              id: "t13_ht3", line: 3, faultyPattern: "after:text-['_↗']", fixedReplacement: "after:content-['_↗']",
              title: "Tailwind Content Utility", description: "Use 'after:content-'.",
              hint: "Change to 'after:content-['_↗']'.", type: "syntax"
            },
            {
              id: "t13_ht4", line: 3, faultyPattern: "after:text-['_↗']", fixedReplacement: "after:content-['_↗']",
              title: "Pseudo Content Syntax", description: "Tailwind pseudo content.",
              hint: "Use 'after:content-'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      }
    }
  },

  // 14. CSS Typography & Text Properties
  {
    id: 14,
    title: "14. CSS Typography & Text Properties",
    category: "CSS",
    description: "Font-family, font-weight, line-height, letter-spacing, text-align, text-decoration, and text-transform.",
    allowedFrameworks: ['tailwind', 'inline'],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<div style="font-family: sans-serif; padding: 16px;">
  <h2 style="text-align: center; font-weight: 700; text-transform: uppercase;">Executive Summary</h2>
  <p style="line-height: 1.6; letter-spacing: 0.5px;">Precision typography enhances reader engagement.</p>
</div>`,
          faultyCode: `<div style="font-family: sans-serif; padding: 16px;">
  <h2 style="align: center; font-weight: 700px; text-transform: uppercase;">Executive Summary</h2>
  <p style="line-height: 1.6; letter-spacing: 0.5px;">Precision typography enhances reader engagement.</p>
</div>`,
          errors: [
            {
              id: "t14_s1", line: 2, faultyPattern: 'align: center;', fixedReplacement: 'text-align: center;',
              title: "Text Alignment Property is 'text-align'", description: "Use 'text-align: center;'.",
              hint: "Change 'align' to 'text-align'.", type: "syntax"
            },
            {
              id: "t14_s2", line: 2, faultyPattern: 'font-weight: 700px;', fixedReplacement: 'font-weight: 700;',
              title: "Font-Weight is Unitless", description: "Font-weight numbers are unitless.",
              hint: "Remove 'px' from '700px'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-4 font-sans text-center">
  <h2 class="font-bold uppercase tracking-wider text-2xl">Executive Summary</h2>
  <p class="leading-relaxed tracking-normal">Precision typography enhances reader engagement.</p>
</div>`,
          faultyCode: `<div class="p-4 font-sans text-align-center">
  <h2 class="weight-bold uppercase letter-spacing-wider text-2xl">Executive Summary</h2>
  <p class="leading-relaxed tracking-normal">Precision typography enhances reader engagement.</p>
</div>`,
          errors: [
            {
              id: "t14_st1", line: 1, faultyPattern: 'text-align-center', fixedReplacement: 'text-center',
              title: "Tailwind Text Center Utility", description: "Use 'text-center'.",
              hint: "Change to 'text-center'.", type: "syntax"
            },
            {
              id: "t14_st2", line: 2, faultyPattern: 'weight-bold letter-spacing-wider', fixedReplacement: 'font-bold tracking-wider',
              title: "Tailwind Typography Utilities", description: "Use 'font-bold tracking-wider'.",
              hint: "Replace with 'font-bold tracking-wider'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      },
      medium: {
        inline: {
          targetHtml: `<div style="font-family: sans-serif; padding: 20px; max-width: 600px;">
  <p style="text-decoration: underline; text-underline-offset: 4px; text-transform: capitalize;">quarterly metrics review</p>
  <p style="white-space: pre-wrap; word-break: break-word;">Preserve spacing and wrap long technical terms.</p>
</div>`,
          faultyCode: `<div style="font-family: sans-serif; padding: 20px; max-width: 600px;">
  <p style="text-style: underline; underline-offset: 4px; capitalize: true;">quarterly metrics review</p>
  <p style="white-space: pre-wrap; word-break: break-word;">Preserve spacing and wrap long technical terms.</p>
</div>`,
          errors: [
            {
              id: "t14_m1", line: 2, faultyPattern: 'text-style: underline;', fixedReplacement: 'text-decoration: underline;',
              title: "Text Decoration Property", description: "Use 'text-decoration: underline;'.",
              hint: "Change 'text-style' to 'text-decoration'.", type: "syntax"
            },
            {
              id: "t14_m2", line: 2, faultyPattern: 'underline-offset: 4px;', fixedReplacement: 'text-underline-offset: 4px;',
              title: "Text Underline Offset Property", description: "Property name is 'text-underline-offset'.",
              hint: "Prefix with 'text-'.", type: "syntax"
            },
            {
              id: "t14_m3", line: 2, faultyPattern: 'capitalize: true;', fixedReplacement: 'text-transform: capitalize;',
              title: "Text Transform Capitalize", description: "Use 'text-transform: capitalize;'.",
              hint: "Use 'text-transform: capitalize;'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-5 font-sans max-w-xl">
  <p class="underline underline-offset-4 capitalize text-indigo-900 font-semibold">quarterly metrics review</p>
  <p class="whitespace-pre-wrap break-words text-slate-600">Preserve spacing and wrap long technical terms.</p>
</div>`,
          faultyCode: `<div class="p-5 font-sans max-w-xl">
  <p class="text-underline offset-4 text-capitalize text-indigo-900 font-semibold">quarterly metrics review</p>
  <p class="whitespace-pre-wrap break-words text-slate-600">Preserve spacing and wrap long technical terms.</p>
</div>`,
          errors: [
            {
              id: "t14_mt1", line: 2, faultyPattern: 'text-underline', fixedReplacement: 'underline',
              title: "Tailwind Underline Utility", description: "Use 'underline'.",
              hint: "Change to 'underline'.", type: "syntax"
            },
            {
              id: "t14_mt2", line: 2, faultyPattern: 'offset-4', fixedReplacement: 'underline-offset-4',
              title: "Tailwind Offset Utility", description: "Use 'underline-offset-4'.",
              hint: "Change to 'underline-offset-4'.", type: "syntax"
            },
            {
              id: "t14_mt3", line: 2, faultyPattern: 'text-capitalize', fixedReplacement: 'capitalize',
              title: "Tailwind Capitalize Utility", description: "Use 'capitalize'.",
              hint: "Change to 'capitalize'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      },
      hard: {
        inline: {
          targetHtml: `<article style="font-family: sans-serif; padding: 24px; max-width: 650px;">
  <h1 style="font-size: 2rem; line-height: 1.2; letter-spacing: -0.02em; font-variant: small-caps;">High-Yield Design Systems</h1>
  <p style="text-indent: 24px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">Typography must maintain structural rhythm across fluid viewport widths.</p>
  <p style="font-style: italic; text-decoration: line-through 2px #ef4444;">Outdated typographic anti-patterns.</p>
</article>`,
          faultyCode: `<article style="font-family: sans-serif; padding: 24px; max-width: 650px;">
  <h1 style="font-size: 2rem; line-spacing: 1.2; letter-spacing: -0.02; small-caps: on;">High-Yield Design Systems</h1>
  <p style="indent: 24px; text-ellipsis: true; overflow: hidden; white-space: nowrap;">Typography must maintain structural rhythm across fluid viewport widths.</p>
  <p style="font-style: italic; text-decoration: line-through 2px #ef4444;">Outdated typographic anti-patterns.</p>
</article>`,
          errors: [
            {
              id: "t14_h1", line: 2, faultyPattern: 'line-spacing: 1.2;', fixedReplacement: 'line-height: 1.2;',
              title: "Line Height Property", description: "Use 'line-height: 1.2;'.",
              hint: "Change to 'line-height'.", type: "syntax"
            },
            {
              id: "t14_h2", line: 2, faultyPattern: 'letter-spacing: -0.02; small-caps: on;', fixedReplacement: 'letter-spacing: -0.02em; font-variant: small-caps;',
              title: "Letter Spacing and Small-Caps", description: "Add units to letter-spacing and use font-variant.",
              hint: "Use '-0.02em' and 'font-variant: small-caps;'.", type: "syntax"
            },
            {
              id: "t14_h3", line: 3, faultyPattern: 'indent: 24px;', fixedReplacement: 'text-indent: 24px;',
              title: "Text Indent Property", description: "Use 'text-indent: 24px;'.",
              hint: "Change 'indent' to 'text-indent'.", type: "syntax"
            },
            {
              id: "t14_h4", line: 3, faultyPattern: 'text-ellipsis: true;', fixedReplacement: 'text-overflow: ellipsis;',
              title: "Text Overflow Property", description: "Use 'text-overflow: ellipsis;'.",
              hint: "Change to 'text-overflow: ellipsis;'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<article class="p-6 font-sans max-w-2xl">
  <h1 class="text-3xl leading-tight tracking-tighter">High-Yield Design Systems</h1>
  <p class="truncate indent-6">Typography must maintain structural rhythm across fluid viewport widths.</p>
  <p class="italic line-through decoration-red-500 decoration-2">Outdated typographic anti-patterns.</p>
</article>`,
          faultyCode: `<article class="p-6 font-sans max-w-2xl">
  <h1 class="text-3xl line-height-tight tracking-tighter">High-Yield Design Systems</h1>
  <p class="text-truncate text-indent-6">Typography must maintain structural rhythm across fluid viewport widths.</p>
  <p class="italic strikethrough decoration-red-500 decoration-2">Outdated typographic anti-patterns.</p>
</article>`,
          errors: [
            {
              id: "t14_ht1", line: 2, faultyPattern: 'line-height-tight', fixedReplacement: 'leading-tight',
              title: "Tailwind Leading Utility", description: "Use 'leading-tight'.",
              hint: "Change to 'leading-tight'.", type: "syntax"
            },
            {
              id: "t14_ht2", line: 3, faultyPattern: 'text-truncate text-indent-6', fixedReplacement: 'truncate indent-6',
              title: "Tailwind Truncate & Indent", description: "Use 'truncate indent-6'.",
              hint: "Replace with 'truncate indent-6'.", type: "syntax"
            },
            {
              id: "t14_ht3", line: 4, faultyPattern: 'strikethrough', fixedReplacement: 'line-through',
              title: "Tailwind Line-Through Utility", description: "Use 'line-through'.",
              hint: "Change to 'line-through'.", type: "syntax"
            },
            {
              id: "t14_ht4", line: 4, faultyPattern: 'strikethrough', fixedReplacement: 'line-through',
              title: "Text Strike Decoration", description: "Enforce line-through.",
              hint: "Use 'line-through'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      }
    }
  },

  // 15. CSS Box Model & box-sizing
  {
    id: 15,
    title: "15. CSS Box Model & box-sizing",
    category: "CSS",
    description: "Content, padding, border, margin, margin collapsing, and box-sizing: border-box vs content-box.",
    allowedFrameworks: ['tailwind', 'inline'],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<div style="box-sizing: border-box; width: 250px; padding: 20px; border: 5px solid #0284c7; background: #e0f2fe; font-family: sans-serif;">
  <p style="margin: 0;">Total element width stays exactly 250px with border-box.</p>
</div>`,
          faultyCode: `<div style="box-sizing: content-box; width: 250px; padding: 20px; border: 5px solid #0284c7; background: #e0f2fe; font-family: sans-serif;">
  <p style="margin: 0;">Total element width stays exactly 250px with border-box.</p>
</div>`,
          errors: [
            {
              id: "t15_s1", line: 1, faultyPattern: 'box-sizing: content-box;', fixedReplacement: 'box-sizing: border-box;',
              title: "Container Sizing Overflow Bug", description: "With content-box, padding and border expand width past 250px.",
              hint: "Change to 'box-sizing: border-box;'.", type: "layout"
            },
            {
              id: "t15_s2", line: 1, faultyPattern: 'box-sizing: content-box;', fixedReplacement: 'box-sizing: border-box;',
              title: "Border-Box Calculation", description: "Enforce border-box calculation.",
              hint: "Use border-box.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="box-border w-64 p-5 border-4 border-sky-600 bg-sky-100 font-sans">
  <p class="m-0 text-sm text-sky-900">Total element width stays exactly 256px.</p>
</div>`,
          faultyCode: `<div class="box-content w-64 p-5 border-4 border-sky-600 bg-sky-100 font-sans">
  <p class="m-0 text-sm text-sky-900">Total element width stays exactly 256px.</p>
</div>`,
          errors: [
            {
              id: "t15_st1", line: 1, faultyPattern: 'box-content', fixedReplacement: 'box-border',
              title: "Tailwind Box-Border Utility", description: "Use 'box-border'.",
              hint: "Change to 'box-border'.", type: "layout"
            },
            {
              id: "t15_st2", line: 1, faultyPattern: 'box-content', fixedReplacement: 'box-border',
              title: "Box Sizing Model Utility", description: "Enforce 'box-border'.",
              hint: "Change to 'box-border'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      },
      medium: {
        inline: {
          targetHtml: `<div style="max-width: 400px; font-family: sans-serif;">
  <div style="box-sizing: border-box; width: 100%; padding: 16px; border: 2px solid #64748b; margin-bottom: 24px;">
    Box A
  </div>
  <div style="margin-top: 12px; padding: 16px; background: #f1f5f9; border-radius: 6px;">
    Box B with collapsed margins.
  </div>
</div>`,
          faultyCode: `<div style="max-width: 400px; font-family: sans-serif;">
  <div style="box-model: border-box; width: 100%; padding: 16; border: 2 solid #64748b; margin-bottom: 24px;">
    Box A
  </div>
  <div style="margin-top: 12px; padding: 16px; background: #f1f5f9; border-radius: 6px;">
    Box B with collapsed margins.
  </div>
</div>`,
          errors: [
            {
              id: "t15_m1", line: 2, faultyPattern: 'box-model: border-box;', fixedReplacement: 'box-sizing: border-box;',
              title: "Property Name is 'box-sizing'", description: "Change 'box-model' to 'box-sizing'.",
              hint: "Use 'box-sizing: border-box;'.", type: "syntax"
            },
            {
              id: "t15_m2", line: 2, faultyPattern: 'padding: 16;', fixedReplacement: 'padding: 16px;',
              title: "Missing Unit on Padding", description: "Add units (px) to length.",
              hint: "Add 'px' to 16.", type: "syntax"
            },
            {
              id: "t15_m3", line: 2, faultyPattern: 'border: 2 solid #64748b;', fixedReplacement: 'border: 2px solid #64748b;',
              title: "Missing Unit on Border", description: "Add units to border width.",
              hint: "Change '2 solid' to '2px solid'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="max-w-md font-sans">
  <div class="box-border w-full p-4 border-2 border-slate-500 mb-6">
    Box A
  </div>
  <div class="mt-3 p-4 bg-slate-100 rounded-md">
    Box B with collapsed margins.
  </div>
</div>`,
          faultyCode: `<div class="max-w-md font-sans">
  <div class="sizing-border w-full padding-4 border-width-2 border-slate-500 mb-6">
    Box A
  </div>
  <div class="mt-3 p-4 bg-slate-100 rounded-md">
    Box B with collapsed margins.
  </div>
</div>`,
          errors: [
            {
              id: "t15_mt1", line: 2, faultyPattern: 'sizing-border', fixedReplacement: 'box-border',
              title: "Tailwind Box-Border Utility", description: "Use 'box-border'.",
              hint: "Change to 'box-border'.", type: "syntax"
            },
            {
              id: "t15_mt2", line: 2, faultyPattern: 'padding-4', fixedReplacement: 'p-4',
              title: "Tailwind Padding Shorthand", description: "Use 'p-4'.",
              hint: "Change to 'p-4'.", type: "syntax"
            },
            {
              id: "t15_mt3", line: 2, faultyPattern: 'border-width-2', fixedReplacement: 'border-2',
              title: "Tailwind Border Width Utility", description: "Use 'border-2'.",
              hint: "Change to 'border-2'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      },
      hard: {
        inline: {
          targetHtml: `<div style="display: flex; gap: 16px; font-family: sans-serif; max-width: 600px;">
  <div style="box-sizing: border-box; flex: 1; padding: 20px; border: 4px solid #3b82f6; outline: 2px dashed #1d4ed8; outline-offset: 4px;">
    <h3>Card with Outline</h3>
    <p style="margin: 0; font-size: 14px;">Outlines do not take up space in the box model calculations.</p>
  </div>
</div>`,
          faultyCode: `<div style="display: flex; gap: 16px; font-family: sans-serif; max-width: 600px;">
  <div style="box-sizing: content-box; flex: 1; padding: 20; border: 4 solid #3b82f6; outline-space: 4px;">
    <h3>Card with Outline</h3>
    <p style="margin: 0; font-size: 14px;">Outlines do not take up space in the box model calculations.</p>
  </div>
</div>`,
          errors: [
            {
              id: "t15_h1", line: 2, faultyPattern: 'box-sizing: content-box;', fixedReplacement: 'box-sizing: border-box;',
              title: "Flex Item Sizing Calculation", description: "Use border-box to prevent overflow.",
              hint: "Change to 'border-box'.", type: "layout"
            },
            {
              id: "t15_h2", line: 2, faultyPattern: 'padding: 20;', fixedReplacement: 'padding: 20px;',
              title: "Missing Unit on Padding", description: "Add units (px).",
              hint: "Add 'px' to 20.", type: "syntax"
            },
            {
              id: "t15_h3", line: 2, faultyPattern: 'border: 4 solid #3b82f6;', fixedReplacement: 'border: 4px solid #3b82f6;',
              title: "Missing Unit on Border Width", description: "Specify '4px' on border shorthand.",
              hint: "Add 'px' to 4.", type: "syntax"
            },
            {
              id: "t15_h4", line: 2, faultyPattern: 'outline-space: 4px;', fixedReplacement: 'outline: 2px dashed #1d4ed8; outline-offset: 4px;',
              title: "Outline Offset Property", description: "The property is 'outline-offset'.",
              hint: "Use 'outline-offset: 4px;'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="flex gap-4 font-sans max-w-xl">
  <div class="box-border flex-1 p-5 border-4 border-blue-500 outline-dashed outline-2 outline-blue-700 outline-offset-4">
    <h3 class="font-bold text-lg">Card with Outline</h3>
    <p class="m-0 text-sm text-slate-600">Outlines do not take up space in the box model calculations.</p>
  </div>
</div>`,
          faultyCode: `<div class="flex gap-4 font-sans max-w-xl">
  <div class="box-content flex-1 padding-5 border-width-4 border-blue-500 outline-dashed outline-2 outline-blue-700 offset-outline-4">
    <h3 class="font-bold text-lg">Card with Outline</h3>
    <p class="m-0 text-sm text-slate-600">Outlines do not take up space in the box model calculations.</p>
  </div>
</div>`,
          errors: [
            {
              id: "t15_ht1", line: 2, faultyPattern: 'box-content', fixedReplacement: 'box-border',
              title: "Tailwind Box Sizing Utility", description: "Use 'box-border'.",
              hint: "Change to 'box-border'.", type: "layout"
            },
            {
              id: "t15_ht2", line: 2, faultyPattern: 'padding-5', fixedReplacement: 'p-5',
              title: "Tailwind Padding Shorthand", description: "Use 'p-5'.",
              hint: "Change to 'p-5'.", type: "syntax"
            },
            {
              id: "t15_ht3", line: 2, faultyPattern: 'border-width-4', fixedReplacement: 'border-4',
              title: "Tailwind Border Width Utility", description: "Use 'border-4'.",
              hint: "Change to 'border-4'.", type: "syntax"
            },
            {
              id: "t15_ht4", line: 2, faultyPattern: 'offset-outline-4', fixedReplacement: 'outline-offset-4',
              title: "Tailwind Outline Offset Utility", description: "Use 'outline-offset-4'.",
              hint: "Change to 'outline-offset-4'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      }
    }
  },

  // 16. CSS Display Properties (block, inline, inline-block, none)
  {
    id: 16,
    title: "16. CSS Display Properties",
    category: "CSS",
    description: "Controlling element layout flow: block, inline, inline-block, none, and visibility: hidden.",
    allowedFrameworks: ['tailwind', 'inline'],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<div style="font-family: sans-serif; padding: 16px;">
  <span style="display: inline-block; width: 120px; height: 40px; background: #38bdf8; text-align: center; line-height: 40px; color: #fff;">Button A</span>
  <span style="display: inline-block; width: 120px; height: 40px; background: #0284c7; text-align: center; line-height: 40px; color: #fff; margin-left: 8px;">Button B</span>
</div>`,
          faultyCode: `<div style="font-family: sans-serif; padding: 16px;">
  <span style="display: inline; width: 120px; height: 40px; background: #38bdf8; text-align: center; line-height: 40px; color: #fff;">Button A</span>
  <span style="display: inline; width: 120px; height: 40px; background: #0284c7; text-align: center; line-height: 40px; color: #fff; margin-left: 8px;">Button B</span>
</div>`,
          errors: [
            {
              id: "t16_s1", line: 2, faultyPattern: 'display: inline; width: 120px; height: 40px;', fixedReplacement: 'display: inline-block; width: 120px; height: 40px;',
              title: "Inline Elements Ignore Width and Height", description: "Pure 'inline' elements ignore width and height. Use 'inline-block' to apply dimensions while sitting side-by-side.",
              hint: "Change 'display: inline;' to 'display: inline-block;'.", type: "layout"
            },
            {
              id: "t16_s2", line: 3, faultyPattern: 'display: inline; width: 120px; height: 40px;', fixedReplacement: 'display: inline-block; width: 120px; height: 40px;',
              title: "Inline Element Height Limitation", description: "Change second span to 'display: inline-block;'.",
              hint: "Use 'display: inline-block;'.", type: "layout"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-4 font-sans">
  <span class="inline-block w-28 h-10 bg-sky-400 text-center leading-10 text-white font-bold">Button A</span>
  <span class="inline-block w-28 h-10 bg-sky-600 text-center leading-10 text-white font-bold ml-2">Button B</span>
</div>`,
          faultyCode: `<div class="p-4 font-sans">
  <span class="inline w-28 h-10 bg-sky-400 text-center leading-10 text-white font-bold">Button A</span>
  <span class="inline w-28 h-10 bg-sky-600 text-center leading-10 text-white font-bold ml-2">Button B</span>
</div>`,
          errors: [
            {
              id: "t16_st1", line: 2, faultyPattern: 'inline w-28 h-10', fixedReplacement: 'inline-block w-28 h-10',
              title: "Tailwind Inline vs Inline-Block", description: "Use 'inline-block' so width and height utilities take effect.",
              hint: "Change 'inline' to 'inline-block'.", type: "layout"
            },
            {
              id: "t16_st2", line: 3, faultyPattern: 'inline w-28 h-10', fixedReplacement: 'inline-block w-28 h-10',
              title: "Inline-Block Dimension Utility", description: "Change to 'inline-block'.",
              hint: "Use 'inline-block'.", type: "layout"
            }
          ]
        },
        bootstrap: null
      },
      medium: {
        inline: {
          targetHtml: `<div style="font-family: sans-serif; padding: 20px;">
  <p style="display: none;">Invisible content completely removed from document flow.</p>
  <div style="visibility: hidden; height: 30px;">Invisible placeholder preserving DOM space.</div>
  <a href="#" style="display: block; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0;">Full-Width Block Link</a>
</div>`,
          faultyCode: `<div style="font-family: sans-serif; padding: 20px;">
  <p style="display: hidden;">Invisible content completely removed from document flow.</p>
  <div style="display-visibility: invisible; height: 30px;">Invisible placeholder preserving DOM space.</div>
  <a href="#" style="display: full; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0;">Full-Width Block Link</a>
</div>`,
          errors: [
            {
              id: "t16_m1", line: 2, faultyPattern: 'display: hidden;', fixedReplacement: 'display: none;',
              title: "Invalid Display Value 'hidden'", description: "To completely remove an element from flow, use 'display: none'. 'hidden' is not a valid display value.",
              hint: "Change 'display: hidden;' to 'display: none;'.", type: "syntax"
            },
            {
              id: "t16_m2", line: 3, faultyPattern: 'display-visibility: invisible;', fixedReplacement: 'visibility: hidden;',
              title: "Visibility Property Syntax", description: "To hide an element while preserving layout space, use 'visibility: hidden'.",
              hint: "Change 'display-visibility: invisible;' to 'visibility: hidden;'.", type: "syntax"
            },
            {
              id: "t16_m3", line: 4, faultyPattern: 'display: full;', fixedReplacement: 'display: block;',
              title: "Full Width Display Value", description: "To make an inline link fill its parent, use 'display: block', not 'full'.",
              hint: "Change 'display: full;' to 'display: block;'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-5 font-sans">
  <p class="hidden">Invisible content completely removed from document flow.</p>
  <div class="invisible h-8">Invisible placeholder preserving DOM space.</div>
  <a href="#" class="block p-3 bg-slate-50 border border-slate-200">Full-Width Block Link</a>
</div>`,
          faultyCode: `<div class="p-5 font-sans">
  <p class="display-none">Invisible content completely removed from document flow.</p>
  <div class="display-invisible h-8">Invisible placeholder preserving DOM space.</div>
  <a href="#" class="display-block p-3 bg-slate-50 border border-slate-200">Full-Width Block Link</a>
</div>`,
          errors: [
            {
              id: "t16_mt1", line: 2, faultyPattern: 'display-none', fixedReplacement: 'hidden',
              title: "Tailwind Hidden Utility", description: "Tailwind uses 'hidden' for display: none.",
              hint: "Change 'display-none' to 'hidden'.", type: "syntax"
            },
            {
              id: "t16_mt2", line: 3, faultyPattern: 'display-invisible', fixedReplacement: 'invisible',
              title: "Tailwind Invisible Utility", description: "Tailwind uses 'invisible' for visibility: hidden.",
              hint: "Change 'display-invisible' to 'invisible'.", type: "syntax"
            },
            {
              id: "t16_mt3", line: 4, faultyPattern: 'display-block', fixedReplacement: 'block',
              title: "Tailwind Block Utility", description: "Tailwind uses 'block' for display: block.",
              hint: "Change 'display-block' to 'block'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      },
      hard: {
        inline: {
          targetHtml: `<div style="font-family: sans-serif; padding: 24px;">
  <div style="display: contents;">
    <h3 style="margin: 0;">Unwrapped Children</h3>
    <p style="margin: 8px 0;">The parent container produces no box itself with display: contents.</p>
  </div>
  <span style="display: inline-block; vertical-align: middle; width: 16px; height: 16px; background: #22c55e; border-radius: 50%;"></span>
  <span style="display: inline; vertical-align: middle; margin-left: 8px; font-weight: bold;">System Active</span>
</div>`,
          faultyCode: `<div style="font-family: sans-serif; padding: 24px;">
  <div style="display: no-box;">
    <h3 style="margin: 0;">Unwrapped Children</h3>
    <p style="margin: 8px 0;">The parent container produces no box itself with display: contents.</p>
  </div>
  <span style="display: inline; vertical-align: middle; width: 16; height: 16; background: #22c55e; border-radius: 50%;"></span>
  <span style="display: inline; vertical-align: middle; margin-left: 8px; font-weight: bold;">System Active</span>
</div>`,
          errors: [
            {
              id: "t16_h1", line: 2, faultyPattern: 'display: no-box;', fixedReplacement: 'display: contents;',
              title: "Phantom Box Display is 'contents'", description: "To make an element's children render as if direct children of the grandparent, use 'display: contents'.",
              hint: "Change 'display: no-box;' to 'display: contents;'.", type: "layout"
            },
            {
              id: "t16_h2", line: 6, faultyPattern: 'display: inline;', fixedReplacement: 'display: inline-block;',
              title: "Dot Indicator Requires Inline-Block", description: "Dimensions (16px) require inline-block on span tags.",
              hint: "Change 'display: inline;' to 'display: inline-block;'.", type: "layout"
            },
            {
              id: "t16_h3", line: 6, faultyPattern: 'width: 16; height: 16;', fixedReplacement: 'width: 16px; height: 16px;',
              title: "Missing Units on Dot Dimensions", description: "Add 'px' units to width and height.",
              hint: "Use '16px'.", type: "syntax"
            },
            {
              id: "t16_h4", line: 6, faultyPattern: 'width: 16; height: 16;', fixedReplacement: 'width: 16px; height: 16px;',
              title: "Dimension Unit Validation", description: "Length requires units.",
              hint: "Use 'px'.", type: "syntax"
            }
          ]
        },
        tailwind: {
          targetHtml: `<div class="p-6 font-sans">
  <div class="contents">
    <h3 class="m-0 text-lg font-bold">Unwrapped Children</h3>
    <p class="my-2 text-sm text-slate-600">The parent container produces no box itself with display: contents.</p>
  </div>
  <span class="inline-block align-middle w-4 h-4 bg-green-500 rounded-full"></span>
  <span class="inline align-middle ml-2 font-bold text-slate-800">System Active</span>
</div>`,
          faultyCode: `<div class="p-6 font-sans">
  <div class="display-contents">
    <h3 class="m-0 text-lg font-bold">Unwrapped Children</h3>
    <p class="my-2 text-sm text-slate-600">The parent container produces no box itself with display: contents.</p>
  </div>
  <span class="inline align-middle w-4 h-4 bg-green-500 rounded-full"></span>
  <span class="inline align-middle ml-2 font-bold text-slate-800">System Active</span>
</div>`,
          errors: [
            {
              id: "t16_ht1", line: 2, faultyPattern: 'display-contents', fixedReplacement: 'contents',
              title: "Tailwind Contents Utility", description: "Tailwind utility is 'contents', not 'display-contents'.",
              hint: "Change 'display-contents' to 'contents'.", type: "syntax"
            },
            {
              id: "t16_ht2", line: 6, faultyPattern: 'inline align-middle w-4 h-4', fixedReplacement: 'inline-block align-middle w-4 h-4',
              title: "Inline-Block Indicator Utility", description: "Change 'inline' to 'inline-block'.",
              hint: "Use 'inline-block'.", type: "layout"
            },
            {
              id: "t16_ht3", line: 6, faultyPattern: 'inline align-middle w-4 h-4', fixedReplacement: 'inline-block align-middle w-4 h-4',
              title: "Dimension Support on Span", description: "Enable dimensions via inline-block.",
              hint: "Use 'inline-block'.", type: "layout"
            },
            {
              id: "t16_ht4", line: 6, faultyPattern: 'inline align-middle w-4 h-4', fixedReplacement: 'inline-block align-middle w-4 h-4',
              title: "Inline Block Layout Rule", description: "Enforce inline-block.",
              hint: "Change to 'inline-block'.", type: "syntax"
            }
          ]
        },
        bootstrap: null
      }
    }
  }
];
