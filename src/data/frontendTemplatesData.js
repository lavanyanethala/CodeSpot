/**
 * Curated Student Practice Templates (15 Progressive Challenges across Basic, Medium & Hard)
 * - Basic: Fresher essentials (tag spelling mistakes, missing tag names, missing CSS properties, CSS property typos)
 * - Medium: Semantic HTML structure, responsive CSS Flex/Transform layout, dropdowns/radios, and Bootstrap breakpoints
 * - Hard: Multi-row table merges, fieldsets/constraints, nested flex dashboards + ordering, 3D CSS transforms, and nested Bootstrap grids
 */

export const FRONTEND_TEMPLATES = [
  // =========================================================================
  // 1. HTML · TABLE (BASIC, MEDIUM, HARD — 100% PURE HTML)
  // =========================================================================
  {
    id: 'html-table-basic',
    category: 'HTML',
    topic: 'Table',
    subtopic: 'Table · Basic (Tag Spelling, Missing Tag Name & Border)',
    title: 'HTML Table Basic: Fix Tag Typos & Table Headers',
    difficulty: 'Basic',
    summary: 'Practice beginner HTML debugging: fix misspelled <table> / </tr> tags, fill in a missing <> tag name, and add table border="1" with <thead> headers.',
    objective: 'Fix the misspelled <tble> and </tble> tags to <table>/</table>, restore border="1" cellpadding="8" cellspacing="0", fix the blank <>Session</> tag and convert header cells to <th> inside <thead>, and fix the mismatched </trr> closing tag on the last row.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Table Basic</title>
  </head>
  <body>
    <h3>Daily Study Schedule</h3>
    <table border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>Session</th>
          <th>Subject</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Morning</td>
          <td>HTML Tables</td>
          <td>45 mins</td>
        </tr>
        <tr>
          <td>Afternoon</td>
          <td>HTML Forms</td>
          <td>50 mins</td>
        </tr>
        <tr>
          <td>Evening</td>
          <td>Revision Lab</td>
          <td>30 mins</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Table Basic</title>
  </head>
  <body>
    <h3>Daily Study Schedule</h3>
    <!-- BUG 1: Spelling mistake (<tble> instead of <table>) and missing border="1" -->
    <tble>
      <tr>
        <!-- BUG 2: Missing tag name <>...</> and plain <td> used for column headers -->
        <>Session</>
        <td>Subject</td>
        <td>Duration</td>
      </tr>
      <tr>
        <td>Morning</td>
        <td>HTML Tables</td>
        <td>45 mins</td>
      </tr>
      <tr>
        <td>Afternoon</td>
        <td>HTML Forms</td>
        <td>50 mins</td>
      </tr>
      <tr>
        <td>Evening</td>
        <td>Revision Lab</td>
        <td>30 mins</td>
      <!-- BUG 3: Misspelled closing tag </trr> instead of </tr> -->
      </trr>
    </tble>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-basic-tag-fix',
        shortLabel: 'Fix <tble> and </trr> tags',
        description: 'Fix tag spelling <tble> → <table> and closing tag </trr> → </tr>',
        hint: 'Rename <tble> to <table>, </tble> to </table>, and replace </trr> on the last row with </tr>.',
        targetTokens: ['<tble>', '</trr>'],
        allPatterns: [
          '<table\\b',
          '<\\/table>'
        ],
        forbidPattern: '<\\/?tble\\b|<\\/trr\\b'
      },
      {
        id: 'tbl-basic-border',
        shortLabel: 'Add table border="1"',
        description: 'Add border="1" on <table> so table rows and columns show clean borders',
        hint: 'Update <table> to <table border="1" cellpadding="8" cellspacing="0">.',
        targetTokens: ['<tble>', '<table>'],
        pattern: '<table[^>]*\\bborder=["\']1["\']'
      },
      {
        id: 'tbl-basic-headers',
        shortLabel: 'Fix <> & add <th> headers',
        description: 'Replace blank <>Session</>, wrap headers in <thead> with 3 <th> tags, and wrap rows in <tbody>',
        hint: 'Replace <>Session</> and header <td> tags with <th>Session</th>, <th>Subject</th>, <th>Duration</th> inside <thead>...</thead>, and wrap the 3 data rows inside <tbody>...</tbody>.',
        targetTokens: ['<>Session</>'],
        pattern: '<thead[\\s\\S]*?(<th\\b[^>]*>[\\s\\S]*?<\\/th>[\\s\\S]*?){3}[\\s\\S]*?<\\/thead>[\\s\\S]*?<tbody[\\s\\S]*?<\\/tbody>',
        allPatterns: [
          '<thead\\b[^>]*>[\\s\\S]*?<\\/thead>',
          '<tbody\\b[^>]*>[\\s\\S]*?<\\/tbody>',
          '(<th\\b[^>]*>[\\s\\S]*?<\\/th>[\\s\\S]*?){3}'
        ],
        forbidPattern: '<\\s*\\/?\\s*>'
      }
    ],
    hints: [
      'A misspelled <tble> tag stops the browser from recognizing the table — always verify opening and closing tag spellings.',
      'Replace empty <>Session</> with <th>Session</th>, wrap headers in <thead> with <th> tags, and add border="1".'
    ]
  },

  {
    id: 'html-table-medium',
    category: 'HTML',
    topic: 'Table',
    subtopic: 'Table · Medium (Caption, Scope & Colspan)',
    title: 'HTML Table Medium: Revenue Report & Colspan',
    difficulty: 'Medium',
    summary: 'Fix overflowing column spans, add accessible scope="col" headers, and include a semantic table <caption> in pure HTML.',
    objective: 'Restore the <caption> title, add border="1" on <table>, set scope="col" on all 3 <th> headers inside <thead>, wrap data rows in <tbody>, and fix colspan="5" to colspan="3".',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Table Medium</title>
  </head>
  <body>
    <table border="1" cellpadding="8" cellspacing="0">
      <caption><strong>Quarterly Revenue Summary</strong></caption>
      <thead>
        <tr>
          <th scope="col">Region</th>
          <th scope="col">Revenue</th>
          <th scope="col">Growth</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>North America</td>
          <td>$1,420,800</td>
          <td>+18.4%</td>
        </tr>
        <tr>
          <td>Europe</td>
          <td>$890,250</td>
          <td>+9.2%</td>
        </tr>
        <tr>
          <td colspan="3" align="center">
            <strong>Verified Across All 3 Columns</strong>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Table Medium</title>
  </head>
  <body>
    <table cellpadding="8" cellspacing="0">
      <!-- BUG 1: Use <caption> instead of <div> and add border="1" on <table> -->
      <div><strong>Quarterly Revenue Summary</strong></div>
      <tr>
        <!-- BUG 2: Wrap header row in <thead> and add scope="col" to each <th> -->
        <th>Region</th>
        <th>Revenue</th>
        <th>Growth</th>
      </tr>
      <tr>
        <td>North America</td>
        <td>$1,420,800</td>
        <td>+18.4%</td>
      </tr>
      <tr>
        <td>Europe</td>
        <td>$890,250</td>
        <td>+9.2%</td>
      </tr>
      <tr>
        <!-- BUG 3: colspan="5" overflows a 3-column table; change to colspan="3" inside <tbody> -->
        <td colspan="5" align="center">
          <strong>Verified Across All 3 Columns</strong>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-med-caption-border',
        shortLabel: 'Add <caption> & border="1"',
        description: 'Add <caption> inside <table> and restore border="1"',
        hint: 'Add border="1" on <table> and replace <div><strong>Quarterly Revenue Summary</strong></div> with <caption><strong>Quarterly Revenue Summary</strong></caption>.',
        targetTokens: ['<div><strong>Quarterly Revenue Summary</strong></div>'],
        allPatterns: [
          '<table[^>]*\\bborder=["\']1["\']',
          '<caption\\b[^>]*>[\\s\\S]*?<\\/caption>'
        ],
        forbidPattern: '<div[^>]*>\\s*<strong>Quarterly Revenue Summary'
      },
      {
        id: 'tbl-med-scope-col',
        shortLabel: 'Add <thead> & scope="col"',
        description: 'Add scope="col" to all 3 <th> column headers inside <thead>',
        hint: 'Wrap the header row inside <thead> and set scope="col" on Region, Revenue, and Growth <th> cells.',
        targetTokens: ['<th>Region</th>'],
        pattern: '<thead[\\s\\S]*?(<th[^>]*\\bscope=["\']col["\'][^>]*>[\\s\\S]*?<\\/th>[\\s\\S]*?){3}<\\/thead>'
      },
      {
        id: 'tbl-med-colspan-3',
        shortLabel: 'Fix colspan="5" → "3"',
        description: 'Fix overflowing colspan="5" to colspan="3" inside <tbody>',
        hint: 'Wrap data rows in <tbody>...</tbody> and update <td colspan="5"> to <td colspan="3" align="center">.',
        targetTokens: ['colspan="5"'],
        pattern: '<tbody[\\s\\S]*?colspan=["\']3["\'][\\s\\S]*?<\\/tbody>',
        forbidPattern: 'colspan=["\']5["\']'
      }
    ],
    hints: [
      'A 3-column table overflows cleanly unless the bottom banner uses colspan="3".',
      'Use <caption> right inside <table border="1">, <thead> with scope="col", and <tbody> for data rows.'
    ]
  },

  {
    id: 'html-table-hard',
    category: 'HTML',
    topic: 'Table',
    subtopic: 'Table · Hard (Rowspan, Colspan, Scope Row & Tfoot)',
    title: 'HTML Table Hard: Sprint Matrix with Rowspan & Tfoot',
    difficulty: 'Hard',
    summary: 'Master complex table merging by combining rowspan="2", accessible scope="row", <thead>, <tbody>, and <tfoot>.',
    objective: 'Restore rowspan="2" on the Frontend track cell so merged rows align properly, add scope="col" and scope="row" headers, fix the misspelled </tbdy> closing tag, and place the footer summary inside <tfoot> with colspan="3".',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Table Hard</title>
  </head>
  <body>
    <table border="1" cellpadding="8" cellspacing="0">
      <caption><strong>Fullstack Cohort Matrix</strong></caption>
      <thead>
        <tr>
          <th scope="col">Track</th>
          <th scope="col">Module</th>
          <th scope="col">Target</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="2"><strong>Frontend</strong></td>
          <th scope="row">HTML Tables &amp; Forms</th>
          <td>6 Labs</td>
        </tr>
        <tr>
          <th scope="row">CSS Flex &amp; Transform</th>
          <td>6 Labs</td>
        </tr>
        <tr>
          <td><strong>Framework</strong></td>
          <th scope="row">Bootstrap Grid</th>
          <td>3 Labs</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3" align="center"><strong>Total Curated Practice Labs: 15</strong></td>
        </tr>
      </tfoot>
    </table>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Table Hard</title>
  </head>
  <body>
    <table border="1" cellpadding="8" cellspacing="0">
      <caption><strong>Fullstack Cohort Matrix</strong></caption>
      <thead>
        <tr>
          <th>Track</th>
          <th>Module</th>
          <th>Target</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <!-- BUG 1: Missing rowspan="2" pushes next row's columns out of alignment -->
          <td><strong>Frontend</strong></td>
          <td>HTML Tables &amp; Forms</td>
          <td>6 Labs</td>
        </tr>
        <tr>
          <td>CSS Flex &amp; Transform</td>
          <td>6 Labs</td>
        </tr>
        <tr>
          <td><strong>Framework</strong></td>
          <td>Bootstrap Grid</td>
          <td>3 Labs</td>
        </tr>
      </tbdy>
      <tr>
        <!-- BUG 3: Wrap inside <tfoot> and change colspan="2" to colspan="3" -->
        <td colspan="2" align="center"><strong>Total Curated Practice Labs: 15</strong></td>
      </tr>
    </table>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-hard-rowspan',
        shortLabel: 'Add rowspan="2"',
        description: 'Set rowspan="2" on the Frontend cell so row 2 aligns across 3 columns',
        hint: 'Update <td><strong>Frontend</strong></td> to <td rowspan="2"><strong>Frontend</strong></td>.',
        targetTokens: ['<td><strong>Frontend</strong></td>'],
        pattern: '<td[^>]*\\browspan=["\']2["\'][^>]*>[\\s\\S]*?Frontend'
      },
      {
        id: 'tbl-hard-scope-attrs',
        shortLabel: 'Add scope="col" & scope="row"',
        description: 'Add scope="col" to all 3 <th> headers and convert module cells to <th scope="row">',
        hint: 'Add scope="col" on Track/Module/Target <th> cells and convert module cells into <th scope="row">...</th>.',
        targetTokens: ['<th>Track</th>', '<td>HTML Tables &amp; Forms</td>'],
        allPatterns: [
          '(<th[^>]*\\bscope=["\']col["\'][\\s\\S]*?){3}',
          '(<th[^>]*\\bscope=["\']row["\'][\\s\\S]*?){3}'
        ]
      },
      {
        id: 'tbl-hard-tfoot',
        shortLabel: 'Fix </tbdy> & add <tfoot>',
        description: 'Fix closing </tbdy> → </tbody> and wrap bottom summary inside <tfoot> with colspan="3"',
        hint: 'Fix </tbdy> to </tbody>, wrap the summary row inside <tfoot>...</tfoot>, and change colspan="2" to colspan="3".',
        targetTokens: ['</tbdy>', 'colspan="2"'],
        allPatterns: [
          '<\\/tbody>',
          '<tfoot\\b[^>]*>[\\s\\S]*?colspan=["\']3["\'][\\s\\S]*?<\\/tfoot>'
        ],
        forbidPattern: 'colspan=["\']2["\']|<\\/tbdy\\b'
      }
    ],
    hints: [
      'Notice the second row under Frontend only has 2 cells because the first column must span 2 rows using rowspan="2".',
      'Fix the misspelled </tbdy> closing tag, add <th scope="row"> for the 3 modules, and wrap the bottom row inside <tfoot>.'
    ]
  },

  // =========================================================================
  // 2. HTML · FORM (BASIC, MEDIUM, HARD — 100% PURE HTML)
  // =========================================================================
  {
    id: 'html-form-basic',
    category: 'HTML',
    topic: 'Form',
    subtopic: 'Form · Basic (Tag Spelling, Label For & Input Types)',
    title: 'HTML Form Basic: Fix Form Tag Typos & Mask Password',
    difficulty: 'Basic',
    summary: 'Debug beginner HTML form spelling mistakes (<frm>, <lable>, <buton>), link labels using for/id, and hide plain-text passwords with type="password".',
    objective: 'Fix the misspelled <frm>/</frm> tags to <form>/</form> and <buton>/</buton> to <button type="submit">...</button>, fix <lable> to <label for="user-email"> (and add for="user-pass" / id="user-pass"), and set type="email" name="email" plus type="password" name="password".',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Form Basic</title>
  </head>
  <body>
    <h3>Developer Sign In</h3>
    <form action="/login" method="POST">
      <p>
        <label for="user-email">Work Email:</label><br />
        <input id="user-email" name="email" type="email" required placeholder="dev@studio.com" />
      </p>
      <p>
        <label for="user-pass">Password:</label><br />
        <input id="user-pass" name="password" type="password" value="Secret#94" required placeholder="••••••••" />
      </p>
      <button type="submit">Sign In &rarr;</button>
    </form>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Form Basic</title>
  </head>
  <body>
    <h3>Developer Sign In</h3>
    <!-- BUG 1: Spelling mistake <frm> instead of <form> -->
    <frm action="/login" method="POST">
      <p>
        <!-- BUG 2: Label spelling typo (<lable>) and Email input uses type="text" -->
        <lable for="user-email">Work Email:</lable><br />
        <input id="user-email" type="text" placeholder="dev@studio.com" />
      </p>
      <p>
        <!-- BUG 3: Label lacks for="user-pass" and Password input exposes "Secret#94" as plain text -->
        <label>Password:</label><br />
        <input type="text" value="Secret#94" placeholder="••••••••" />
      </p>
      <!-- BUG 4: Spelling mistake <buton> instead of <button> -->
      <buton type="submit">Sign In &rarr;</buton>
    </frm>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-basic-tags',
        shortLabel: 'Fix <frm> & <buton> tags',
        description: 'Fix misspelled tags <frm> → <form> and <buton> → <button type="submit">',
        hint: 'Replace <frm>...</frm> with <form>...</form> and <buton>...</buton> with <button type="submit">...</button>.',
        targetTokens: ['<frm action', '<buton type'],
        allPatterns: [
          '<form\\b[\\s\\S]*?<\\/form>',
          '<button[^>]*\\btype=["\']submit["\'][^>]*>[\\s\\S]*?<\\/button>'
        ],
        forbidPattern: '<\\/?frm\\b|<\\/?buton\\b'
      },
      {
        id: 'frm-basic-labels',
        shortLabel: 'Fix <lable> & for/id link',
        description: 'Fix <lable> spelling to <label> and link Password label/input via for="user-pass" & id="user-pass"',
        hint: 'Change <lable> to <label>, add for="user-pass" to Password <label>, and id="user-pass" to the password <input>.',
        targetTokens: ['<lable for', '<label>Password:</label>'],
        allPatterns: [
          '<label[^>]*for=["\']user-email["\'][^>]*>[\\s\\S]*?<\\/label>',
          '<input[^>]*id=["\']user-email["\']',
          '<label[^>]*for=["\']user-pass["\'][^>]*>[\\s\\S]*?<\\/label>',
          '<input[^>]*id=["\']user-pass["\']'
        ],
        forbidPattern: '<\\/?lable\\b'
      },
      {
        id: 'frm-basic-types-names',
        shortLabel: 'Set type="email"/"password"',
        description: 'Set type="email", type="password", required, and name="email"/"password" attributes',
        hint: 'Set name="email" type="email" required on the email input, and name="password" type="password" required to mask the password.',
        targetTokens: ['value="Secret#94"'],
        allPatterns: [
          'type=["\']email["\']',
          'type=["\']password["\']',
          'name=["\']email["\']',
          'name=["\']password["\']',
          '<input[^>]*type=["\']password["\'][^>]*required|<input[^>]*required[^>]*type=["\']password["\']'
        ]
      }
    ],
    hints: [
      'Watch out for HTML tag spelling errors (<frm>, <lable>, <buton>) — the browser renders them as unknown inline text.',
      'Change the password <input> from type="text" to type="password" so "Secret#94" is hidden cleanly.'
    ]
  },

  {
    id: 'html-form-medium',
    category: 'HTML',
    topic: 'Form',
    subtopic: 'Form · Medium (Select Dropdown, Radios & Textarea)',
    title: 'HTML Form Medium: Track Enrollment Survey',
    difficulty: 'Medium',
    summary: 'Implement multi-choice radio groups sharing one name, <select> dropdown menus, checkbox consent, and multi-line <textarea>.',
    objective: 'Replace #track-list with a <select id="track" name="track"> dropdown containing <option>s, share name="level" on all 3 radio buttons, convert #goal-box into <textarea rows="3" cols="34">, and fix <buton> to <button type="submit">.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Form Medium</title>
  </head>
  <body>
    <h3>Course Enrollment Form</h3>
    <form action="/enroll" method="POST">
      <p>
        <label for="track">Choose Track:</label><br />
        <select id="track" name="track">
          <option value="html">HTML Core</option>
          <option value="css">CSS Layouts</option>
          <option value="bootstrap">Bootstrap 5</option>
        </select>
      </p>
      <p>
        Skill Level:<br />
        <label><input type="radio" name="level" value="basic" checked /> Basic</label>
        <label><input type="radio" name="level" value="medium" /> Medium</label>
        <label><input type="radio" name="level" value="hard" /> Hard</label>
      </p>
      <p>
        <label><input type="checkbox" name="alerts" checked /> Enable practice reminders</label>
      </p>
      <p>
        <label for="goal-box">Study Goals:</label><br />
        <textarea id="goal-box" name="goals" rows="3" cols="34" placeholder="Write your weekly learning goal..."></textarea>
      </p>
      <button type="submit">Save Preferences</button>
    </form>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Form Medium</title>
  </head>
  <body>
    <h3>Course Enrollment Form</h3>
    <form action="/enroll" method="POST">
      <p>
        <label for="track">Choose Track:</label><br />
        <!-- BUG 1: Replace static spans with <select id="track" name="track"> and <option> items -->
        <div id="track-list">
          <span>HTML Core</span> | <span>CSS Layouts</span> | <span>Bootstrap 5</span>
        </div>
      </p>
      <p>
        Skill Level:<br />
        <!-- BUG 2: Radios have different names (lvl-1, lvl-2, lvl-3) instead of shared name="level" -->
        <label><input type="radio" name="lvl-1" value="basic" checked /> Basic</label>
        <label><input type="radio" name="lvl-2" value="medium" /> Medium</label>
        <label><input type="radio" name="lvl-3" value="hard" /> Hard</label>
      </p>
      <p>
        <label><input type="checkbox" name="alerts" checked /> Enable practice reminders</label>
      </p>
      <p>
        <label for="goal-box">Study Goals:</label><br />
        <!-- BUG 3: Convert single-line <input> to multi-line <textarea> and fix <buton> -->
        <input id="goal-box" type="text" name="goals" placeholder="Write your weekly learning goal..." />
      </p>
      <buton>Save Preferences</buton>
    </form>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-med-select',
        shortLabel: 'Add <select> dropdown',
        description: 'Replace #track-list spans with a <select id="track" name="track"> dropdown and <option>s',
        hint: 'Use <select id="track" name="track"> containing 3 <option> choices for HTML Core, CSS Layouts, and Bootstrap 5.',
        targetTokens: ['id="track-list"'],
        pattern: '<select[^>]*\\bid=["\']track["\'][\\s\\S]*?(<option\\b[\\s\\S]*?<\\/option>[\\s\\S]*?){3}<\\/select>',
        forbidPattern: 'id=["\']track-list["\']'
      },
      {
        id: 'frm-med-radios',
        shortLabel: 'Share name="level" on radios',
        description: 'Group all 3 radio inputs under shared name="level"',
        hint: 'Update lvl-1, lvl-2, and lvl-3 so all three radio buttons use name="level".',
        targetTokens: ['name="lvl-1"'],
        pattern: '(type=["\']radio["\'][^>]*\\bname=["\']level["\'][\\s\\S]*?){3}'
      },
      {
        id: 'frm-med-textarea-btn',
        shortLabel: 'Use <textarea> & <button>',
        description: 'Convert #goal-box input into <textarea rows="3" cols="34"> and fix <buton> to <button type="submit">',
        hint: 'Replace <input id="goal-box" ...> with <textarea id="goal-box" name="goals" rows="3" cols="34"></textarea> and change <buton> to <button type="submit">.',
        targetTokens: ['id="goal-box"', '<buton>'],
        allPatterns: [
          '<textarea[^>]*\\bid=["\']goal-box["\'][^>]*\\brows=["\']3["\']',
          '<button[^>]*\\btype=["\']submit["\'][^>]*>[\\s\\S]*?<\\/button>'
        ],
        forbidPattern: '<\\/?buton\\b'
      }
    ],
    hints: [
      'Radio buttons only allow a single selection when every radio option shares the exact same name="level".',
      'Replace #track-list with <select id="track" name="track"> and fix <buton> to <button type="submit">.'
    ]
  },

  {
    id: 'html-form-hard',
    category: 'HTML',
    topic: 'Form',
    subtopic: 'Form · Hard (Fieldset, Legend, Datalist & Input Constraints)',
    title: 'HTML Form Hard: Workshop Booking with Fieldset & Validation',
    difficulty: 'Hard',
    summary: 'Structure grouped form sections using <fieldset> and <legend>, wire <datalist> autocomplete, and enforce HTML5 date/number/tel constraints.',
    objective: 'Wrap both form sections in <fieldset> + <legend>, set type="date" and type="number" (min="1" max="5"), match list="cities" with <datalist id="cities">, enforce type="tel" pattern="[0-9]{10}", and include <button type="reset">.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Form Hard</title>
  </head>
  <body>
    <h3>Workshop Seat Reservation</h3>
    <form action="/book" method="POST">
      <fieldset>
        <legend>Attendee Details</legend>
        <p>
          <label for="phone-num">Phone (10 digits):</label><br />
          <input id="phone-num" name="phone" type="tel" pattern="[0-9]{10}" required placeholder="9876543210" />
        </p>
        <p>
          <label for="city-input">Preferred City:</label><br />
          <input id="city-input" name="city" type="text" list="cities" required placeholder="Select city..." />
          <datalist id="cities">
            <option value="Hyderabad"></option>
            <option value="Bengaluru"></option>
            <option value="Chennai"></option>
          </datalist>
        </p>
      </fieldset>
      <fieldset>
        <legend>Booking Schedule</legend>
        <p>
          <label for="session-date">Workshop Date:</label><br />
          <input id="session-date" name="date" type="date" required />
        </p>
        <p>
          <label for="seat-count">Seats (1–5):</label><br />
          <input id="seat-count" name="seats" type="number" min="1" max="5" value="2" required />
        </p>
      </fieldset>
      <button type="reset">Clear Form</button>
      &nbsp;
      <button type="submit">Confirm Seats</button>
    </form>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>HTML Form Hard</title>
  </head>
  <body>
    <h3>Workshop Seat Reservation</h3>
    <form action="/book" method="POST">
      <div id="group-attendee">
        <div><strong>Attendee Details</strong></div>
        <p>
          <label for="phone-num">Phone (10 digits):</label><br />
          <input id="phone-num" name="phone" type="text" placeholder="9876543210" />
        </p>
        <p>
          <label for="city-input">Preferred City:</label><br />
          <input id="city-input" name="city" type="text" list="city-mismatch" placeholder="Select city..." />
          <datalist id="cities">
            <option value="Hyderabad"></option>
            <option value="Bengaluru"></option>
            <option value="Chennai"></option>
          </datalist>
        </p>
      </div>
      <div id="group-schedule">
        <div><strong>Booking Schedule</strong></div>
        <p>
          <label for="session-date">Workshop Date:</label><br />
          <input id="session-date" name="date" type="text" />
        </p>
        <p>
          <label for="seat-count">Seats (1–5):</label><br />
          <input id="seat-count" name="seats" type="text" value="2" />
        </p>
      </div>
      <button type="button">Clear Form</button>
      &nbsp;
      <button type="submit">Confirm Seats</button>
    </form>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-hard-fieldset',
        shortLabel: 'Add <fieldset> & <legend>',
        description: 'Wrap both form sections in <fieldset> with <legend> titles',
        hint: 'Replace #group-attendee and #group-schedule divs with <fieldset><legend>...</legend>...</fieldset>.',
        targetTokens: ['id="group-attendee"'],
        pattern: '(<fieldset\\b[^>]*>[\\s\\S]*?<legend\\b[^>]*>[\\s\\S]*?<\\/legend>[\\s\\S]*?<\\/fieldset>[\\s\\S]*?){2}',
        forbidPattern: 'id=["\']group-(?:attendee|schedule)["\']'
      },
      {
        id: 'frm-hard-datalist',
        shortLabel: 'Fix list="cities" & tel pattern',
        description: 'Connect city input list="cities" to <datalist id="cities"> and enforce phone tel pattern',
        hint: 'Fix list="city-mismatch" to list="cities", set type="tel" pattern="[0-9]{10}" required on #phone-num.',
        targetTokens: ['list="city-mismatch"', 'id="phone-num"'],
        allPatterns: [
          'type=["\']tel["\']',
          'pattern=["\']\\[0-9\\]\\{10\\}["\']',
          'list=["\']cities["\']',
          '<datalist[^>]*id=["\']cities["\']'
        ]
      },
      {
        id: 'frm-hard-date-number-reset',
        shortLabel: 'Add date, number & reset',
        description: 'Use type="date", type="number" (min="1" max="5"), and <button type="reset">',
        hint: 'Set type="date" on #session-date, type="number" min="1" max="5" required on #seat-count, and type="reset" on Clear Form.',
        targetTokens: ['id="session-date"', 'id="seat-count"'],
        allPatterns: [
          'type=["\']date["\']',
          'type=["\']number["\']',
          'min=["\']1["\']',
          'max=["\']5["\']',
          '<button[^>]*\\btype=["\']reset["\']'
        ]
      }
    ],
    hints: [
      'Wrap each group inside <fieldset> with a <legend> label so bordered field boxes render.',
      'Switch #session-date to type="date", #seat-count to type="number" min="1" max="5", and match list="cities".'
    ]
  },

  // =========================================================================
  // 3. CSS · FLEX (BASIC, MEDIUM, HARD)
  // =========================================================================
  {
    id: 'css-flex-basic',
    category: 'CSS',
    topic: 'Flex',
    subtopic: 'Flex · Basic (CSS Typos, Pill Shape & Offcanvas Navbar)',
    title: 'CSS Flex Basic: Responsive Navbar & Mobile Offcanvas',
    difficulty: 'Basic',
    summary: 'Debug beginner CSS mistakes: fix misspelled properties (boder-radius, text-decoraton, pading), align a horizontal flex navbar on desktop, and collapse links into a mobile offcanvas menu icon.',
    objective: 'Fix boder-radius and display: block on .nav-bar to display: flex; justify-content: space-between; align-items: center; border-radius: 14px;, align .nav-links horizontally with gap: 16px; list-style: none;, fix text-decoraton → text-decoration: none on .nav-links a, and fix .nav-btn padding + border-radius: 9999px. Switch Viewport to Mobile (375px) to test the ☰ offcanvas drawer.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f8fafc;
      }
      .drawer-toggle {
        display: none;
      }
      .nav-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 12px 18px;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
      }
      .nav-brand {
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.04em;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 16px;
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .nav-links a {
        color: #cbd5e1;
        text-decoration: none;
        font-size: 12px;
      }
      .nav-btn {
        background-color: #ff6b4a;
        color: #ffffff;
        border: none;
        padding: 7px 14px;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 700;
        white-space: nowrap;
        cursor: pointer;
      }
      .menu-icon,
      .offcanvas-menu {
        display: none;
      }
      @media (max-width: 480px) {
        .nav-links,
        .nav-btn {
          display: none;
        }
        .menu-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background-color: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          font-size: 16px;
          cursor: pointer;
        }
        .drawer-toggle:checked ~ .offcanvas-menu {
          display: flex;
          flex-direction: column;
          gap: 12px;
          position: fixed;
          top: 0;
          right: 0;
          width: 210px;
          height: 100%;
          padding: 18px;
          background-color: #0f172a;
          color: #ffffff;
          z-index: 50;
          box-sizing: border-box;
        }
        .offcanvas-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .menu-close {
          font-size: 20px;
          line-height: 1;
          cursor: pointer;
          color: #cbd5e1;
        }
        .drawer-link {
          color: #cbd5e1;
          text-decoration: none;
          font-size: 13px;
          padding: 4px 0;
        }
        .drawer-cta {
          background-color: #ff6b4a;
          color: #ffffff;
          border: none;
          padding: 9px 14px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          margin-top: 6px;
        }
      }
    </style>
  </head>
  <body>
    <input type="checkbox" id="drawer-target" class="drawer-toggle" />
    <header class="nav-bar">
      <div class="nav-brand">CODESPOT</div>
      <ul class="nav-links">
        <li><a href="#">Overview</a></li>
        <li><a href="#">Practice</a></li>
        <li><a href="#">Tracks</a></li>
      </ul>
      <button class="nav-btn">Start Coding</button>
      <label for="drawer-target" class="menu-icon" aria-label="Open menu">&#9776;</label>
    </header>
    <aside class="offcanvas-menu">
      <div class="offcanvas-top">
        <span class="nav-brand">CODESPOT</span>
        <label for="drawer-target" class="menu-close" aria-label="Close menu">&times;</label>
      </div>
      <a href="#" class="drawer-link">Overview</a>
      <a href="#" class="drawer-link">Practice</a>
      <a href="#" class="drawer-link">Tracks</a>
      <button class="drawer-cta">Start Coding</button>
    </aside>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f8fafc;
      }
      .drawer-toggle {
        display: none;
      }
      .nav-bar {
        /* BUG 1: Missing display: flex alignment + CSS spelling mistake "boder-radius" */
        display: block;
        gap: 10px;
        padding: 12px 18px;
        background-color: #0f172a;
        color: #ffffff;
        boder-radius: 14px;
      }
      .nav-brand {
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.04em;
      }
      .nav-links {
        /* BUG 2: Missing display: flex, gap: 16px, list-style: none, and typo "text-decoraton" below */
        display: block;
        list-style: disc;
        margin: 8px 0 10px 0;
        padding-left: 18px;
      }
      .nav-links a {
        color: #cbd5e1;
        text-decoraton: none;
        font-size: 12px;
      }
      .nav-btn {
        /* BUG 3: Misspelled "pading" and square corners (border-radius: 0px) */
        background-color: #ff6b4a;
        color: #ffffff;
        border: none;
        pading: 7px 14px;
        border-radius: 0px;
        font-size: 11px;
        font-weight: 700;
        white-space: nowrap;
        cursor: pointer;
      }
      .menu-icon,
      .offcanvas-menu {
        display: none;
      }
      @media (max-width: 480px) {
        .nav-links,
        .nav-btn {
          display: none;
        }
        .menu-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background-color: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          font-size: 16px;
          cursor: pointer;
        }
        .drawer-toggle:checked ~ .offcanvas-menu {
          display: flex;
          flex-direction: column;
          gap: 12px;
          position: fixed;
          top: 0;
          right: 0;
          width: 210px;
          height: 100%;
          padding: 18px;
          background-color: #0f172a;
          color: #ffffff;
          z-index: 50;
          box-sizing: border-box;
        }
        .offcanvas-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .menu-close {
          font-size: 20px;
          line-height: 1;
          cursor: pointer;
          color: #cbd5e1;
        }
        .drawer-link {
          color: #cbd5e1;
          text-decoration: none;
          font-size: 13px;
          padding: 4px 0;
        }
        .drawer-cta {
          background-color: #ff6b4a;
          color: #ffffff;
          border: none;
          padding: 9px 14px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          margin-top: 6px;
        }
      }
    </style>
  </head>
  <body>
    <input type="checkbox" id="drawer-live" class="drawer-toggle" />
    <header class="nav-bar">
      <div class="nav-brand">CODESPOT</div>
      <ul class="nav-links">
        <li><a href="#">Overview</a></li>
        <li><a href="#">Practice</a></li>
        <li><a href="#">Tracks</a></li>
      </ul>
      <button class="nav-btn">Start Coding</button>
      <label for="drawer-live" class="menu-icon" aria-label="Open menu">&#9776;</label>
    </header>
    <aside class="offcanvas-menu">
      <div class="offcanvas-top">
        <span class="nav-brand">CODESPOT</span>
        <label for="drawer-live" class="menu-close" aria-label="Close menu">&times;</label>
      </div>
      <a href="#" class="drawer-link">Overview</a>
      <a href="#" class="drawer-link">Practice</a>
      <a href="#" class="drawer-link">Tracks</a>
      <button class="drawer-cta">Start Coding</button>
    </aside>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'flex-basic-header',
        shortLabel: 'Fix .nav-bar flex & border-radius',
        description: 'Fix "boder-radius" → border-radius: 14px and set display: flex; justify-content: space-between; align-items: center;',
        hint: 'In .nav-bar, fix the typo boder-radius to border-radius: 14px; and update display: block to display: flex; justify-content: space-between; align-items: center;.',
        targetTokens: ['boder-radius: 14px;', 'display: block;'],
        allPatterns: [
          '\\.nav-bar\\s*\\{[^}]*border-radius\\s*:\\s*14px',
          '\\.nav-bar\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.nav-bar\\s*\\{[^}]*justify-content\\s*:\\s*space-between',
          '\\.nav-bar\\s*\\{[^}]*align-items\\s*:\\s*center'
        ],
        forbidPattern: 'boder-radius'
      },
      {
        id: 'flex-basic-links',
        shortLabel: 'Fix .nav-links flex & text-decoration',
        description: 'Align .nav-links horizontally (display: flex; gap: 16px; list-style: none) and fix "text-decoraton" → text-decoration: none',
        hint: 'Set .nav-links to display: flex; align-items: center; gap: 16px; list-style: none; padding: 0; and fix text-decoraton in .nav-links a to text-decoration: none;.',
        targetTokens: ['text-decoraton: none;', 'list-style: disc;'],
        allPatterns: [
          '\\.nav-links\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.nav-links\\s*\\{[^}]*gap\\s*:\\s*16px',
          '\\.nav-links\\s*\\{[^}]*list-style\\s*:\\s*none',
          '\\.nav-links\\s+a\\s*\\{[^}]*text-decoration\\s*:\\s*none'
        ],
        forbidPattern: 'text-decoraton'
      },
      {
        id: 'flex-basic-btn',
        shortLabel: 'Fix .nav-btn padding & pill shape',
        description: 'Fix "pading" → padding: 7px 14px and update border-radius to 9999px on .nav-btn',
        hint: 'In .nav-btn, rename pading to padding: 7px 14px; and set border-radius: 9999px;.',
        targetTokens: ['pading: 7px 14px;', 'border-radius: 0px;'],
        allPatterns: [
          '\\.nav-btn\\s*\\{[^}]*\\bpadding\\s*:\\s*7px\\s+14px',
          '\\.nav-btn\\s*\\{[^}]*border-radius\\s*:\\s*(?:9999px|999px|20px)'
        ],
        forbidPattern: '\\bpading\\s*:'
      }
    ],
    hints: [
      'Check for misspelled CSS properties (boder-radius, text-decoraton, pading) so all rules apply cleanly.',
      'Use display: flex; justify-content: space-between; align-items: center; on .nav-bar and gap: 16px; list-style: none; on .nav-links.'
    ]
  },

  {
    id: 'css-flex-medium',
    category: 'CSS',
    topic: 'Flex',
    subtopic: 'Flex · Medium (Flex-Wrap, Column Cards & Footer Alignment)',
    title: 'CSS Flex Medium: Equal-Height Cards & Aligned Footers',
    difficulty: 'Medium',
    summary: 'Lay out 3 cards across a wrapping flex container with vertical column internals, equal-height card alignment, and rounded pill footers.',
    objective: 'Set .cards-row to display: flex; flex-wrap: wrap; gap: 12px;, give .flex-card flex: 1 1 140px; display: flex; flex-direction: column; justify-content: space-between;, align .card-footer horizontally, and restore border-radius: 9999px on .pill.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f8fafc;
      }
      .cards-row {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: stretch;
      }
      .flex-card {
        flex: 1 1 140px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 14px;
        padding: 14px;
      }
      .flex-card h4 {
        margin: 0 0 6px 0;
        font-size: 14px;
        color: #0f172a;
      }
      .flex-card p {
        margin: 0 0 12px 0;
        font-size: 12px;
        color: #475569;
        line-height: 1.45;
      }
      .card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .pill {
        padding: 4px 10px;
        border-radius: 9999px;
        background-color: #eef2ff;
        color: #3b66ff;
        font-size: 10px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="cards-row">
      <div class="flex-card">
        <div>
          <h4>Basic Tier</h4>
          <p>Core flex axes.</p>
        </div>
        <div class="card-footer">
          <span class="pill">HTML/CSS</span>
          <strong style="font-size:12px; color:#0f172a;">Free</strong>
        </div>
      </div>

      <div class="flex-card">
        <div>
          <h4>Medium Tier</h4>
          <p>Responsive wrapping cards with equal card height across variable copy lines.</p>
        </div>
        <div class="card-footer">
          <span class="pill">FLEX</span>
          <strong style="font-size:12px; color:#0f172a;">Pro</strong>
        </div>
      </div>

      <div class="flex-card">
        <div>
          <h4>Hard Tier</h4>
          <p>Nested axes and flex order.</p>
        </div>
        <div class="card-footer">
          <span class="pill">SYSTEM</span>
          <strong style="font-size:12px; color:#0f172a;">Team</strong>
        </div>
      </div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f8fafc;
      }
      .cards-row {
        /* BUG 1: Missing display: flex, flex-wrap: wrap, and gap: 12px */
        display: block;
      }
      .flex-card {
        /* BUG 2: Needs flex: 1 1 140px; display: flex; flex-direction: column; justify-content: space-between; */
        display: block;
        margin-bottom: 10px;
        background-color: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 14px;
        padding: 14px;
      }
      .flex-card h4 {
        margin: 0 0 6px 0;
        font-size: 14px;
        color: #0f172a;
      }
      .flex-card p {
        margin: 0 0 12px 0;
        font-size: 12px;
        color: #475569;
        line-height: 1.45;
      }
      .card-footer {
        display: block;
      }
      .pill {
        padding: 4px 10px;
        /* BUG 3: Missing pill rounding (border-radius: 0px) and .card-footer above needs flex alignment */
        border-radius: 0px;
        background-color: #eef2ff;
        color: #3b66ff;
        font-size: 10px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="cards-row">
      <div class="flex-card">
        <div>
          <h4>Basic Tier</h4>
          <p>Core flex axes.</p>
        </div>
        <div class="card-footer">
          <span class="pill">HTML/CSS</span>
          <strong style="font-size:12px; color:#0f172a;">Free</strong>
        </div>
      </div>

      <div class="flex-card">
        <div>
          <h4>Medium Tier</h4>
          <p>Responsive wrapping cards with equal card height across variable copy lines.</p>
        </div>
        <div class="card-footer">
          <span class="pill">FLEX</span>
          <strong style="font-size:12px; color:#0f172a;">Pro</strong>
        </div>
      </div>

      <div class="flex-card">
        <div>
          <h4>Hard Tier</h4>
          <p>Nested axes and flex order.</p>
        </div>
        <div class="card-footer">
          <span class="pill">SYSTEM</span>
          <strong style="font-size:12px; color:#0f172a;">Team</strong>
        </div>
      </div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'flex-med-row',
        shortLabel: 'Flex wrap .cards-row',
        description: 'Configure .cards-row with display: flex; flex-wrap: wrap; gap: 12px;',
        hint: 'In .cards-row, set display: flex; flex-wrap: wrap; gap: 12px; align-items: stretch;.',
        targetTokens: ['display: block;'],
        allPatterns: [
          '\\.cards-row\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.cards-row\\s*\\{[^}]*flex-wrap\\s*:\\s*wrap',
          '\\.cards-row\\s*\\{[^}]*gap\\s*:\\s*12px'
        ]
      },
      {
        id: 'flex-med-card-col',
        shortLabel: 'Column flex on .flex-card',
        description: 'Set .flex-card to flex: 1 1 140px; display: flex; flex-direction: column; justify-content: space-between;',
        hint: 'Give .flex-card flex: 1 1 140px; display: flex; flex-direction: column; justify-content: space-between;.',
        targetTokens: ['margin-bottom: 10px;'],
        allPatterns: [
          '\\.flex-card\\s*\\{[^}]*flex\\s*:',
          '\\.flex-card\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.flex-card\\s*\\{[^}]*flex-direction\\s*:\\s*column',
          '\\.flex-card\\s*\\{[^}]*justify-content\\s*:\\s*space-between'
        ]
      },
      {
        id: 'flex-med-footer',
        shortLabel: 'Fix .card-footer flex & .pill shape',
        description: 'Align .card-footer with flex space-between and set .pill border-radius: 9999px',
        hint: 'Set .card-footer to display: flex; justify-content: space-between; align-items: center; and update .pill border-radius to 9999px;.',
        targetTokens: ['border-radius: 0px;', '.card-footer'],
        allPatterns: [
          '\\.card-footer\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.card-footer\\s*\\{[^}]*justify-content\\s*:\\s*space-between',
          '\\.card-footer\\s*\\{[^}]*align-items\\s*:\\s*center',
          '\\.pill\\s*\\{[^}]*border-radius\\s*:\\s*(?:9999px|999px|20px)'
        ]
      }
    ],
    hints: [
      'Make .cards-row a wrapping flex container and let .flex-card expand evenly with flex: 1 1 140px.',
      'Fix .card-footer with display: flex; justify-content: space-between; align-items: center; and round .pill with border-radius: 9999px;.'
    ]
  },

  {
    id: 'css-flex-hard',
    category: 'CSS',
    topic: 'Flex',
    subtopic: 'Flex · Hard (Sidebar Flex-Shrink, Wrapping & Visual Order)',
    title: 'CSS Flex Hard: Split Dashboard & Visual Order',
    difficulty: 'Hard',
    summary: 'Combine a fixed flex-shrink sidebar, expanding main content pane, visual flex order reordering, and wrapped stat chips.',
    objective: 'Set .shell to display: flex; gap: 14px;, lock .sidebar width using flex: 0 0 130px; flex-direction: column; justify-content: space-between;, let .workspace grow with flex: 1; flex-direction: column;, flex-wrap .kpi-row, and move .alert-banner to the top using order: -1;.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f1f5f9;
      }
      .shell {
        display: flex;
        gap: 14px;
        align-items: stretch;
        min-height: 210px;
      }
      .sidebar {
        flex: 0 0 130px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
        padding: 14px;
        font-size: 12px;
      }
      .workspace {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .kpi-row {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .kpi-box {
        flex: 1 1 90px;
        background-color: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 10px;
        font-size: 11px;
      }
      .alert-banner {
        order: -1;
        background-color: #fff1ee;
        border: 1px solid #ff6b4a;
        color: #9a3412;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 12px;
        font-weight: 600;
      }
      @media (max-width: 400px) {
        .shell {
          flex-direction: column;
        }
        .sidebar {
          flex: none;
        }
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <aside class="sidebar">
        <div>
          <strong style="color:#ff6b4a;">CODESPOT</strong>
          <p style="font-size:11px; color:#94a3b8; margin:8px 0 0 0;">Sidebar Nav</p>
        </div>
        <span style="font-size:10px; color:#64748b;">v2.0 Studio</span>
      </aside>

      <main class="workspace">
        <div class="kpi-row">
          <div class="kpi-box"><strong>15</strong><br />Templates</div>
          <div class="kpi-box"><strong>3</strong><br />Levels</div>
          <div class="kpi-box"><strong>AI</strong><br />Line Coach</div>
        </div>
        <div class="alert-banner">Priority Notice: Promoted to top via flex order: -1</div>
      </main>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f1f5f9;
      }
      .shell {
        display: block;
        min-height: 210px;
      }
      .sidebar {
        display: block;
        margin-bottom: 10px;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
        padding: 14px;
        font-size: 12px;
      }
      .workspace {
        display: block;
      }
      .kpi-row {
        display: block;
        margin-bottom: 10px;
      }
      .kpi-box {
        background-color: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 10px;
        font-size: 11px;
        margin-bottom: 8px;
      }
      .alert-banner {
        order: 0;
        background-color: #fff1ee;
        border: 1px solid #ff6b4a;
        color: #9a3412;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 12px;
        font-weight: 600;
      }
      @media (max-width: 400px) {
        .shell {
          flex-direction: column;
        }
        .sidebar {
          flex: none;
        }
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <aside class="sidebar">
        <div>
          <strong style="color:#ff6b4a;">CODESPOT</strong>
          <p style="font-size:11px; color:#94a3b8; margin:8px 0 0 0;">Sidebar Nav</p>
        </div>
        <span style="font-size:10px; color:#64748b;">v2.0 Studio</span>
      </aside>

      <main class="workspace">
        <div class="kpi-row">
          <div class="kpi-box"><strong>15</strong><br />Templates</div>
          <div class="kpi-box"><strong>3</strong><br />Levels</div>
          <div class="kpi-box"><strong>AI</strong><br />Line Coach</div>
        </div>
        <div class="alert-banner">Priority Notice: Promoted to top via flex order: -1</div>
      </main>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'flex-hard-shell-sidebar',
        shortLabel: 'Flex .shell & fixed .sidebar',
        description: 'Arrange .shell side-by-side and lock .sidebar with flex: 0 0 130px; flex-direction: column; justify-content: space-between;',
        hint: 'Set .shell to display: flex; gap: 14px; and .sidebar to flex: 0 0 130px; display: flex; flex-direction: column; justify-content: space-between;.',
        targetTokens: ['min-height: 210px;'],
        allPatterns: [
          '\\.shell\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.sidebar\\s*\\{[^}]*flex\\s*:\\s*0\\s+0\\s+130px',
          '\\.sidebar\\s*\\{[^}]*flex-direction\\s*:\\s*column',
          '\\.sidebar\\s*\\{[^}]*justify-content\\s*:\\s*space-between'
        ]
      },
      {
        id: 'flex-hard-workspace-kpi',
        shortLabel: 'Expand .workspace & .kpi-row',
        description: 'Set .workspace with flex: 1; display: flex; flex-direction: column; and .kpi-row with display: flex; flex-wrap: wrap;',
        hint: 'Set .workspace to flex: 1; display: flex; flex-direction: column; gap: 10px; and .kpi-row to display: flex; flex-wrap: wrap; gap: 10px; with flex: 1 1 90px on .kpi-box.',
        targetTokens: ['.workspace {'],
        allPatterns: [
          '\\.workspace\\s*\\{[^}]*flex\\s*:\\s*1',
          '\\.workspace\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.workspace\\s*\\{[^}]*flex-direction\\s*:\\s*column',
          '\\.kpi-row\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.kpi-row\\s*\\{[^}]*flex-wrap\\s*:\\s*wrap'
        ]
      },
      {
        id: 'flex-hard-order',
        shortLabel: 'Promote .alert-banner with order: -1',
        description: 'Promote .alert-banner above .kpi-row using order: -1',
        hint: 'Inside .alert-banner, update order: 0; to order: -1;.',
        targetTokens: ['order: 0;'],
        pattern: '\\.alert-banner\\s*\\{[^}]*order\\s*:\\s*-1'
      }
    ],
    hints: [
      'Use flex: 0 0 130px on .sidebar so it stays fixed beside the growing .workspace (flex: 1).',
      'Set .alert-banner order: -1 to move it above .kpi-row inside the flex column .workspace.'
    ]
  },

  // =========================================================================
  // 4. CSS · TRANSFORM (BASIC, MEDIUM, HARD)
  // =========================================================================
  {
    id: 'css-transform-basic',
    category: 'CSS',
    topic: 'Transform',
    subtopic: 'Transform · Basic (Translate Center, Rotate & Hover Scale)',
    title: 'CSS Transform Basic: Center Card & Rotate Badge',
    difficulty: 'Basic',
    summary: 'Fix CSS property typos, missing translate(-50%, -50%) centering, rotated badge styling, and hover scaling.',
    objective: 'Center .spot-card with top: 50%; left: 50%; transform: translate(-50%, -50%);, fix .corner-badge "tranform" typo → transform: rotate(-8deg) scale(1.05);, and add .spot-card:hover { transform: translate(-50%, -54%) scale(1.04); }.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
      }
      .stage {
        position: relative;
        height: 230px;
        background-color: #eff3ff;
        border: 1px solid #cbd5e1;
        border-radius: 16px;
        overflow: hidden;
      }
      .spot-card {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: min(240px, calc(100% - 24px));
        box-sizing: border-box;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
        padding: 18px;
        text-align: center;
        transition: transform 0.25s ease;
      }
      .spot-card:hover {
        transform: translate(-50%, -54%) scale(1.04);
      }
      .corner-badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 9999px;
        background-color: #ff6b4a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        transform: rotate(-8deg) scale(1.05);
        margin-bottom: 8px;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="spot-card">
        <span class="corner-badge">TRANSFORM</span>
        <h3 style="margin:0 0 6px 0; font-size:16px;">Centered Card</h3>
        <p style="margin:0; font-size:12px; color:#cbd5e1;">Positioned via translate(-50%, -50%).</p>
      </div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
      }
      .stage {
        position: relative;
        height: 230px;
        background-color: #eff3ff;
        border: 1px solid #cbd5e1;
        border-radius: 16px;
        overflow: hidden;
      }
      .spot-card {
        /* BUG 1: Pinned at top-left (12px) instead of centered via translate(-50%, -50%) */
        position: absolute;
        top: 12px;
        left: 12px;
        width: min(240px, calc(100% - 24px));
        box-sizing: border-box;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
        padding: 18px;
        text-align: center;
        transition: transform 0.25s ease;
      }
      .corner-badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 9999px;
        background-color: #ff6b4a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        /* BUG 2: Misspelled "tranform" and missing rotate(-8deg) scale(1.05) */
        tranform: rotate(0deg);
        margin-bottom: 8px;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="spot-card">
        <span class="corner-badge">TRANSFORM</span>
        <h3 style="margin:0 0 6px 0; font-size:16px;">Centered Card</h3>
        <p style="margin:0; font-size:12px; color:#cbd5e1;">Positioned via translate(-50%, -50%).</p>
      </div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tf-basic-center',
        shortLabel: 'Center .spot-card with translate',
        description: 'Center .spot-card with top: 50%; left: 50%; transform: translate(-50%, -50%);',
        hint: 'In .spot-card, set top: 50%; left: 50%; transform: translate(-50%, -50%);.',
        targetTokens: ['top: 12px;', 'left: 12px;'],
        allPatterns: [
          '\\.spot-card\\s*\\{[^}]*top\\s*:\\s*50%',
          '\\.spot-card\\s*\\{[^}]*left\\s*:\\s*50%',
          '\\.spot-card\\s*\\{[^}]*transform\\s*:\\s*translate\\(\\s*-50%\\s*,\\s*-50%\\s*\\)'
        ]
      },
      {
        id: 'tf-basic-badge-rotate',
        shortLabel: 'Fix tranform & rotate(-8deg)',
        description: 'Fix "tranform" → transform: rotate(-8deg) scale(1.05) on .corner-badge',
        hint: 'Rename tranform to transform: rotate(-8deg) scale(1.05); inside .corner-badge.',
        targetTokens: ['tranform: rotate(0deg);'],
        pattern: '\\.corner-badge\\s*\\{[^}]*transform\\s*:\\s*rotate\\(-8deg\\)\\s*scale\\(1\\.05\\)',
        forbidPattern: '\\btranform\\s*:'
      },
      {
        id: 'tf-basic-hover-scale',
        shortLabel: 'Add .spot-card:hover scale',
        description: 'Add .spot-card:hover rule using translate(-50%, -54%) scale(1.04)',
        hint: 'Add .spot-card:hover { transform: translate(-50%, -54%) scale(1.04); }.',
        targetTokens: ['transition: transform 0.25s ease;'],
        pattern: '\\.spot-card:hover\\s*\\{[^}]*transform\\s*:[^}]*scale\\('
      }
    ],
    hints: [
      'Use top: 50%; left: 50%; transform: translate(-50%, -50%); to center .spot-card inside .stage.',
      'Fix the CSS property typo tranform → transform: rotate(-8deg) scale(1.05); on .corner-badge and add .spot-card:hover.'
    ]
  },

  {
    id: 'css-transform-medium',
    category: 'CSS',
    topic: 'Transform',
    subtopic: 'Transform · Medium (Skew, Origin Pivot & Hover Lift)',
    title: 'CSS Transform Medium: Skewed Ribbon & Origin Pivot Tiles',
    difficulty: 'Medium',
    summary: 'Apply skewX(), set explicit transform-origin pivot corners, and combine translateY + scale hover transitions cleanly.',
    objective: 'Slant .skew-tag with transform: skewX(-12deg); and border-radius: 6px;, anchor .pivot-card with transform-origin: top left; transform: rotate(-4deg);, and add transition + hover translateY(-8px) scale(1.03) lift.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f8fafc;
      }
      .tf-row {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        align-items: center;
        padding: 16px 8px;
      }
      .skew-tag {
        display: inline-block;
        padding: 6px 14px;
        background-color: #3b66ff;
        color: #ffffff;
        font-size: 11px;
        font-weight: 700;
        border-radius: 6px;
        transform: skewX(-12deg);
        margin-bottom: 12px;
      }
      .pivot-card {
        flex: 1 1 130px;
        background-color: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 14px;
        padding: 16px;
        transform-origin: top left;
        transform: rotate(-4deg);
        transition: transform 0.25s ease;
      }
      .lift-card {
        flex: 1 1 130px;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
        padding: 16px;
        transition: transform 0.25s ease;
      }
      .lift-card:hover {
        transform: translateY(-8px) scale(1.03);
      }
    </style>
  </head>
  <body>
    <span class="skew-tag">TRANSFORM PRO</span>
    <div class="tf-row">
      <div class="pivot-card">
        <strong style="font-size:13px; color:#0f172a;">Origin Pivot</strong>
        <p style="margin:6px 0 0 0; font-size:11px; color:#475569;">Rotated from top left corner.</p>
      </div>
      <div class="lift-card">
        <strong style="font-size:13px;">Hover Elevation</strong>
        <p style="margin:6px 0 0 0; font-size:11px; color:#cbd5e1;">Lifts via translateY(-8px) scale(1.03).</p>
      </div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #f8fafc;
      }
      .tf-row {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        align-items: center;
        padding: 16px 8px;
      }
      .skew-tag {
        display: inline-block;
        padding: 6px 14px;
        background-color: #3b66ff;
        color: #ffffff;
        font-size: 11px;
        font-weight: 700;
        border-radius: 0px;
        transform: skewX(0deg);
        margin-bottom: 12px;
      }
      .pivot-card {
        flex: 1 1 130px;
        background-color: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 14px;
        padding: 16px;
        transform-origin: center;
        transform: rotate(0deg);
      }
      .lift-card {
        flex: 1 1 130px;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
        padding: 16px;
        transition: none;
      }
    </style>
  </head>
  <body>
    <span class="skew-tag">TRANSFORM PRO</span>
    <div class="tf-row">
      <div class="pivot-card">
        <strong style="font-size:13px; color:#0f172a;">Origin Pivot</strong>
        <p style="margin:6px 0 0 0; font-size:11px; color:#475569;">Rotated from top left corner.</p>
      </div>
      <div class="lift-card">
        <strong style="font-size:13px;">Hover Elevation</strong>
        <p style="margin:6px 0 0 0; font-size:11px; color:#cbd5e1;">Lifts via translateY(-8px) scale(1.03).</p>
      </div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tf-med-skew',
        shortLabel: 'Fix .skew-tag radius & skewX',
        description: 'Set .skew-tag border-radius to 6px and slant with transform: skewX(-12deg)',
        hint: 'In .skew-tag, set border-radius: 6px; and transform: skewX(-12deg);.',
        targetTokens: ['border-radius: 0px;', 'transform: skewX(0deg);'],
        allPatterns: [
          '\\.skew-tag\\s*\\{[^}]*border-radius\\s*:\\s*6px',
          '\\.skew-tag\\s*\\{[^}]*transform\\s*:\\s*skewX\\(-12deg\\)'
        ]
      },
      {
        id: 'tf-med-origin',
        shortLabel: 'Set top-left origin & rotate',
        description: 'Set transform-origin: top left and transform: rotate(-4deg) on .pivot-card',
        hint: 'Update .pivot-card with transform-origin: top left; transform: rotate(-4deg); transition: transform 0.25s ease;.',
        targetTokens: ['transform-origin: center;'],
        allPatterns: [
          '\\.pivot-card\\s*\\{[^}]*transform-origin\\s*:\\s*top\\s+left',
          '\\.pivot-card\\s*\\{[^}]*transform\\s*:\\s*rotate\\(-4deg\\)'
        ]
      },
      {
        id: 'tf-med-hover-lift',
        shortLabel: 'Add transition & :hover lift',
        description: 'Configure transition: transform on .lift-card and .lift-card:hover translateY(-8px) scale(1.03)',
        hint: 'Set transition: transform 0.25s ease; in .lift-card and add .lift-card:hover { transform: translateY(-8px) scale(1.03); }.',
        targetTokens: ['transition: none;'],
        allPatterns: [
          '\\.lift-card\\s*\\{[^}]*transition\\s*:\\s*transform',
          '\\.lift-card:hover\\s*\\{[^}]*translateY\\(-8px\\)'
        ]
      }
    ],
    hints: [
      'Update .skew-tag to border-radius: 6px; and slant it with transform: skewX(-12deg);.',
      'Give .lift-card transition: transform 0.25s ease; and add .lift-card:hover.'
    ]
  },

  {
    id: 'css-transform-hard',
    category: 'CSS',
    topic: 'Transform',
    subtopic: 'Transform · Hard (3D Perspective, Preserve-3D & TranslateZ)',
    title: 'CSS Transform Hard: 3D Isometric Spatial Stage',
    difficulty: 'Hard',
    summary: 'Construct true 3D depth with parent perspective, valid rotateX/rotateY angles with units, transform-style: preserve-3d, and elevated translateZ layers.',
    objective: 'Add perspective: 900px; to .stage-3d, set transform-style: preserve-3d; and add deg units to rotateX(14deg) rotateY(-18deg); on .card-3d, elevate .chip-3d with transform: translateZ(28px);, and flatten cleanly on :hover.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #0f172a;
      }
      .stage-3d {
        perspective: 900px;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 220px;
      }
      .card-3d {
        width: 100%;
        max-width: 245px;
        box-sizing: border-box;
        background: linear-gradient(135deg, #1e293b 0%, #3b66ff 100%);
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 16px;
        padding: 20px;
        color: #ffffff;
        transform-style: preserve-3d;
        transform: rotateX(14deg) rotateY(-18deg);
        transition: transform 0.35s ease;
        box-shadow: 0 22px 45px rgba(0, 0, 0, 0.45);
      }
      .card-3d:hover {
        transform: rotateX(0deg) rotateY(0deg) scale(1.04);
      }
      .chip-3d {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 9999px;
        background-color: #ff6b4a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        transform: translateZ(28px);
        margin-bottom: 10px;
      }
    </style>
  </head>
  <body>
    <div class="stage-3d">
      <div class="card-3d">
        <span class="chip-3d">3D PRESERVE SPACE</span>
        <h3 style="margin:0 0 6px 0; font-size:17px;">Isometric Spatial Card</h3>
        <p style="margin:0; font-size:12px; color:#e2e8f0;">Perspective + rotateX/Y + translateZ depth.</p>
      </div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background-color: #0f172a;
      }
      .stage-3d {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 220px;
      }
      .card-3d {
        width: 100%;
        max-width: 245px;
        box-sizing: border-box;
        background: linear-gradient(135deg, #1e293b 0%, #3b66ff 100%);
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 16px;
        padding: 20px;
        color: #ffffff;
        transform: rotateX(14) rotateY(-18);
        transition: transform 0.35s ease;
        box-shadow: 0 22px 45px rgba(0, 0, 0, 0.45);
      }
      .chip-3d {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 9999px;
        background-color: #ff6b4a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        transform: translateZ(0px);
        margin-bottom: 10px;
      }
    </style>
  </head>
  <body>
    <div class="stage-3d">
      <div class="card-3d">
        <span class="chip-3d">3D PRESERVE SPACE</span>
        <h3 style="margin:0 0 6px 0; font-size:17px;">Isometric Spatial Card</h3>
        <p style="margin:0; font-size:12px; color:#e2e8f0;">Perspective + rotateX/Y + translateZ depth.</p>
      </div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tf-hard-perspective',
        shortLabel: 'Add perspective: 900px',
        description: 'Add perspective: 900px on .stage-3d parent container',
        hint: 'Add perspective: 900px; inside .stage-3d.',
        targetTokens: ['.stage-3d {'],
        pattern: '\\.stage-3d\\s*\\{[^}]*perspective\\s*:\\s*\\d+px'
      },
      {
        id: 'tf-hard-preserve-rotate',
        shortLabel: 'Add deg units & preserve-3d',
        description: 'Add deg units to rotateX(14deg) rotateY(-18deg) and enable transform-style: preserve-3d',
        hint: 'In .card-3d, add transform-style: preserve-3d; and fix unitless angles to rotateX(14deg) rotateY(-18deg);.',
        targetTokens: ['rotateX(14) rotateY(-18)'],
        allPatterns: [
          '\\.card-3d\\s*\\{[^}]*transform-style\\s*:\\s*preserve-3d',
          '\\.card-3d\\s*\\{[^}]*rotateX\\(14deg\\)',
          '\\.card-3d\\s*\\{[^}]*rotateY\\(-18deg\\)'
        ]
      },
      {
        id: 'tf-hard-translatez-hover',
        shortLabel: 'Add translateZ(28px) & :hover',
        description: 'Set .chip-3d transform: translateZ(28px) and flatten .card-3d:hover to rotateX(0deg) rotateY(0deg)',
        hint: 'Update .chip-3d to transform: translateZ(28px); and add .card-3d:hover { transform: rotateX(0deg) rotateY(0deg) scale(1.04); }.',
        targetTokens: ['translateZ(0px)'],
        allPatterns: [
          '\\.chip-3d\\s*\\{[^}]*translateZ\\(28px\\)',
          '\\.card-3d:hover\\s*\\{[^}]*rotateX\\(0deg\\)'
        ]
      }
    ],
    hints: [
      'CSS angles without "deg" like rotateX(14) are rejected by the browser — always add units (14deg, -18deg).',
      'Parent .stage-3d needs perspective: 900px;, .card-3d needs preserve-3d + :hover, and .chip-3d needs translateZ(28px).'
    ]
  },

  // =========================================================================
  // 5. BOOTSTRAP · GRID (BASIC, MEDIUM, HARD)
  // =========================================================================
  {
    id: 'bs-grid-basic',
    category: 'BOOTSTRAP',
    topic: 'Grid',
    subtopic: 'Grid · Basic (Link Tag Typo, Row & Col-4 Grid)',
    title: 'Bootstrap Grid Basic: 3 Equal Cards Row',
    difficulty: 'Basic',
    requiresExplicitBootstrapCdn: true,
    summary: 'Fix the misspelled <lin> stylesheet tag in <head>, restore container-fluid on the banner, and arrange 3 cards using row g-3 and col-md-4.',
    objective: 'Fix the misspelled <lin> tag in <head> to <link>, add container-fluid to the banner, wrap the cards in <div class="row g-3">, and apply class="col-md-4" on all 3 card wrappers.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  </head>
  <body class="bg-light">
    <div class="container-fluid bg-dark text-white p-3 rounded-3 mb-3">
      <strong class="fs-6">Bootstrap 12-Column Grid</strong>
    </div>

    <div class="container p-0">
      <div class="row g-3">
        <div class="col-md-4">
          <div class="card p-3 border-0 shadow-sm h-100">
            <span class="badge bg-primary align-self-start mb-2">4 / 12</span>
            <h6 class="fw-bold mb-1">Column 01</h6>
            <p class="small text-secondary mb-0">col-md-4 takes 4 of 12 columns.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card p-3 border-0 shadow-sm h-100">
            <span class="badge bg-success align-self-start mb-2">4 / 12</span>
            <h6 class="fw-bold mb-1">Column 02</h6>
            <p class="small text-secondary mb-0">row g-3 adds crisp gutters.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card p-3 border-0 shadow-sm h-100">
            <span class="badge bg-warning text-dark align-self-start mb-2">4 / 12</span>
            <h6 class="fw-bold mb-1">Column 03</h6>
            <p class="small text-secondary mb-0">Equals 12 total grid columns.</p>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>`,
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- BUG 1: Spelling mistake (<lin> instead of <link>) stops Bootstrap CSS from loading -->
    <lin href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  </head>
  <body class="bg-light">
    <!-- BUG 2: Missing container-fluid class on the banner -->
    <div class="bg-dark text-white p-3 rounded-3 mb-3">
      <strong class="fs-6">Bootstrap 12-Column Grid</strong>
    </div>

    <div class="container p-0">
      <div class="mb-3">
        <div>
          <div class="card p-3 border-0 shadow-sm h-100 mb-2">
            <!-- BUG 3: Wrap all 3 cards with class="col-md-4" inside class="row g-3" -->
            <span class="badge bg-primary align-self-start mb-2">4 / 12</span>
            <h6 class="fw-bold mb-1">Column 01</h6>
            <p class="small text-secondary mb-0">col-md-4 takes 4 of 12 columns.</p>
          </div>
        </div>
        <div>
          <div class="card p-3 border-0 shadow-sm h-100 mb-2">
            <span class="badge bg-success align-self-start mb-2">4 / 12</span>
            <h6 class="fw-bold mb-1">Column 02</h6>
            <p class="small text-secondary mb-0">row g-3 adds crisp gutters.</p>
          </div>
        </div>
        <div>
          <div class="card p-3 border-0 shadow-sm h-100">
            <span class="badge bg-warning text-dark align-self-start mb-2">4 / 12</span>
            <h6 class="fw-bold mb-1">Column 03</h6>
            <p class="small text-secondary mb-0">Equals 12 total grid columns.</p>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'bs-basic-head-cdn',
        shortLabel: 'Fix <lin> → <link> CDN tag',
        description: 'Fix misspelled <lin> tag to <link> so Bootstrap 5 CDN stylesheet loads',
        hint: 'Change <lin href="..."> inside <head> to <link href="...">. ',
        targetTokens: ['<lin '],
        pattern: '<link[^>]*href=["\'][^"\']*bootstrap[^"\']*\\.min\\.css["\']',
        forbidPattern: '<lin\\b'
      },
      {
        id: 'bs-basic-row-fluid',
        shortLabel: 'Add container-fluid & row g-3',
        description: 'Add container-fluid to the banner and wrap cards inside class="row g-3"',
        hint: 'Add container-fluid to the top banner <div> and change <div class="mb-3"> around the cards to <div class="row g-3">.',
        targetTokens: ['bg-dark text-white', '<div class="mb-3">'],
        allPatterns: [
          'class=["\'][^"\']*\\bcontainer-fluid\\b',
          'class=["\'][^"\']*\\brow\\b[^"\']*\\bg-3\\b'
        ]
      },
      {
        id: 'bs-basic-col4',
        shortLabel: 'Add col-md-4 to all 3 cards',
        description: 'Assign class="col-md-4" to all 3 card wrappers',
        hint: 'Add class="col-md-4" to each of the 3 <div> column wrappers.',
        targetTokens: ['class="card p-3 border-0 shadow-sm h-100 mb-2"'],
        pattern: '(class=["\'][^"\']*\\bcol-md-4\\b[\\s\\S]*?){3}'
      }
    ],
    hints: [
      'Start by fixing <lin ...> to <link ...> in <head> so Bootstrap utilities become active.',
      'Add container-fluid on the banner, wrap cards in row g-3, and set col-md-4 on the 3 column wrappers.'
    ]
  },

  {
    id: 'bs-grid-medium',
    category: 'BOOTSTRAP',
    topic: 'Grid',
    subtopic: 'Grid · Medium (Responsive Breakpoints & Split Dashboard)',
    title: 'Bootstrap Grid Medium: 4-KPI Row & 8/4 Dashboard',
    difficulty: 'Medium',
    summary: 'Combine responsive column breakpoints (col-6 col-md-3) with an asymmetric 8-column main + 4-column sidebar grid split.',
    objective: 'Wrap the 4 metric cards in row g-3 with col-6 col-md-3 each, and wrap the lower panels in row g-3 using col-12 col-md-8 col-lg-9 for Main Workspace and col-12 col-md-4 col-lg-3 for Sidebar.',
    errorlessHtml: `<div class="container-fluid p-0">
  <div class="row g-3 mb-3">
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Topics</div>
        <strong class="fs-6 text-primary">5 Tracks</strong>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Levels</div>
        <strong class="fs-6 text-dark">Basic–Hard</strong>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Grid Cols</div>
        <strong class="fs-6 text-success">12 Cols</strong>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Status</div>
        <strong class="fs-6 text-warning">Active</strong>
      </div>
    </div>
  </div>

  <div class="row g-3">
    <div class="col-12 col-md-8 col-lg-9">
      <div class="p-3 bg-dark text-white rounded-3 h-100">
        <h6 class="fw-bold mb-1">Main Workspace (8–9 Columns)</h6>
        <p class="small text-white-50 mb-0">Expands dynamically on tablet (col-md-8) and desktop (col-lg-9).</p>
      </div>
    </div>
    <div class="col-12 col-md-4 col-lg-3">
      <div class="p-3 bg-light border rounded-3 h-100">
        <h6 class="fw-bold mb-1">Sidebar (3–4 Cols)</h6>
        <p class="small text-secondary mb-0">col-12 col-md-4 col-lg-3</p>
      </div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container-fluid p-0">
  <!-- BUG 1: Add class="row g-3 mb-3" and give all 4 cards class="col-6 col-md-3" -->
  <div class="mb-3">
    <div class="mb-2">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Topics</div>
        <strong class="fs-6 text-primary">5 Tracks</strong>
      </div>
    </div>
    <div class="mb-2">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Levels</div>
        <strong class="fs-6 text-dark">Basic–Hard</strong>
      </div>
    </div>
    <div class="mb-2">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Grid Cols</div>
        <strong class="fs-6 text-success">12 Cols</strong>
      </div>
    </div>
    <div>
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Status</div>
        <strong class="fs-6 text-warning">Active</strong>
      </div>
    </div>
  </div>

  <!-- BUG 2: Add class="row g-3" and responsive col-12 col-md-8 col-lg-9 / col-12 col-md-4 col-lg-3 columns -->
  <div>
    <div class="mb-2">
      <div class="p-3 bg-dark text-white rounded-3 h-100">
        <h6 class="fw-bold mb-1">Main Workspace (8–9 Columns)</h6>
        <p class="small text-white-50 mb-0">Expands dynamically on tablet (col-md-8) and desktop (col-lg-9).</p>
      </div>
    </div>
    <div>
      <div class="p-3 bg-light border rounded-3 h-100">
        <h6 class="fw-bold mb-1">Sidebar (3–4 Cols)</h6>
        <p class="small text-secondary mb-0">col-12 col-md-4 col-lg-3</p>
      </div>
    </div>
  </div>
</div>`,
    expectedRules: [
      {
        id: 'bs-med-kpi-grid',
        shortLabel: 'Add row g-3 & col-6 col-md-3',
        description: 'Arrange 4 metric cards inside <div class="row g-3 mb-3"> with col-6 col-md-3',
        hint: 'Add class="row g-3 mb-3" to the KPI wrapper and class="col-6 col-md-3" to all 4 cards.',
        targetTokens: ['<div class="mb-3">'],
        allPatterns: [
          'class=["\'][^"\']*\\brow\\b[^"\']*\\bg-3\\b[^"\']*\\bmb-3\\b',
          '(class=["\'][^"\']*\\bcol-6\\b[^"\']*\\bcol-md-3\\b[\\s\\S]*?){4}'
        ]
      },
      {
        id: 'bs-med-split-row',
        shortLabel: 'Split 8/4 responsive grid row',
        description: 'Split Main Workspace & Sidebar inside row g-3 using col-12 col-md-8 col-lg-9 and col-12 col-md-4 col-lg-3',
        hint: 'Add class="row g-3" on the lower wrapper, use col-12 col-md-8 col-lg-9 on Main Workspace, and col-12 col-md-4 col-lg-3 on Sidebar.',
        targetTokens: ['Main Workspace (8–9 Columns)'],
        allPatterns: [
          'class=["\'][^"\']*\\bcol-12\\b[^"\']*\\bcol-md-8\\b[^"\']*\\bcol-lg-9\\b',
          'class=["\'][^"\']*\\bcol-12\\b[^"\']*\\bcol-md-4\\b[^"\']*\\bcol-lg-3\\b'
        ]
      }
    ],
    hints: [
      'Both the top 4-card strip and bottom 2-panel split need class="row g-3".',
      'Use col-6 col-md-3 across the 4 KPI tiles, and col-12 col-md-8 col-lg-9 alongside col-12 col-md-4 col-lg-3 below.'
    ]
  },

  {
    id: 'bs-grid-hard',
    category: 'BOOTSTRAP',
    topic: 'Grid',
    subtopic: 'Grid · Hard (Nested Grids, Row-Cols, Order & Offset)',
    title: 'Bootstrap Grid Hard: Nested Row-Cols, Ordering & Offsets',
    difficulty: 'Hard',
    summary: 'Combine nested row-cols-2 grids, visual order-md-1 / order-md-2 swapping, and centered offset-md-2 grid columns.',
    objective: 'Swap column positions visually using col-md-4 order-md-2 and col-md-8 order-md-1, arrange inner tiles with nested row row-cols-2 g-2, and center the bottom banner using col-md-8 offset-md-2.',
    errorlessHtml: `<div class="container-fluid p-0">
  <div class="row g-3 mb-3">
    <div class="col-md-4 order-md-2">
      <div class="p-3 bg-primary text-white rounded-3 h-100">
        <span class="badge bg-white text-primary mb-2">order-md-2</span>
        <h6 class="fw-bold mb-1">Summary Rail</h6>
        <p class="small mb-0 opacity-75">First in HTML, displayed on the RIGHT.</p>
      </div>
    </div>

    <div class="col-md-8 order-md-1">
      <div class="p-3 bg-white border rounded-3 h-100">
        <h6 class="fw-bold mb-2">Nested Grid Matrix (order-md-1)</h6>
        <div class="row row-cols-2 g-2">
          <div class="col"><div class="p-2 bg-light border rounded small">Tile 1</div></div>
          <div class="col"><div class="p-2 bg-light border rounded small">Tile 2</div></div>
          <div class="col"><div class="p-2 bg-light border rounded small">Tile 3</div></div>
          <div class="col"><div class="p-2 bg-light border rounded small">Tile 4</div></div>
        </div>
      </div>
    </div>
  </div>

  <div class="row">
    <div class="col-md-8 offset-md-2">
      <div class="p-2 px-3 bg-dark text-white rounded-3 text-center small">
        Centered via <strong>col-md-8 offset-md-2</strong> (2 + 8 + 2 = 12 cols)
      </div>
    </div>
  </div>
</div>`,
    starterCode: `<div class="container-fluid p-0">
  <div class="row g-3 mb-3">
    <div class="col-md-4">
      <div class="p-3 bg-primary text-white rounded-3 h-100">
        <span class="badge bg-white text-primary mb-2">order-md-2</span>
        <h6 class="fw-bold mb-1">Summary Rail</h6>
        <p class="small mb-0 opacity-75">First in HTML, displayed on the RIGHT.</p>
      </div>
    </div>

    <div class="col-md-8">
      <div class="p-3 bg-white border rounded-3 h-100">
        <h6 class="fw-bold mb-2">Nested Grid Matrix (order-md-1)</h6>
        <div>
          <div class="col"><div class="p-2 bg-light border rounded small mb-1">Tile 1</div></div>
          <div class="col"><div class="p-2 bg-light border rounded small mb-1">Tile 2</div></div>
          <div class="col"><div class="p-2 bg-light border rounded small mb-1">Tile 3</div></div>
          <div class="col"><div class="p-2 bg-light border rounded small">Tile 4</div></div>
        </div>
      </div>
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <div class="p-2 px-3 bg-dark text-white rounded-3 text-center small">
        Centered via <strong>col-md-8 offset-md-2</strong> (2 + 8 + 2 = 12 cols)
      </div>
    </div>
  </div>
</div>`,
    expectedRules: [
      {
        id: 'bs-hard-order',
        shortLabel: 'Add order-md-1 & order-md-2',
        description: 'Reorder columns visually with col-md-4 order-md-2 and col-md-8 order-md-1',
        hint: 'Add order-md-2 to the col-md-4 Summary Rail and order-md-1 to the col-md-8 Nested Grid Matrix.',
        targetTokens: ['<div class="col-md-4">'],
        allPatterns: [
          'class=["\'][^"\']*\\bcol-md-4\\b[^"\']*\\border-md-2\\b',
          'class=["\'][^"\']*\\bcol-md-8\\b[^"\']*\\border-md-1\\b'
        ]
      },
      {
        id: 'bs-hard-nested-rowcols',
        shortLabel: 'Add row row-cols-2 g-2',
        description: 'Arrange the 4 inner tiles using a nested row row-cols-2 g-2 grid',
        hint: 'Add class="row row-cols-2 g-2" to the inner <div> wrapping Tile 1–4.',
        targetTokens: ['Tile 1'],
        pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*\\brow-cols-2\\b[^"\']*\\bg-2\\b'
      },
      {
        id: 'bs-hard-offset',
        shortLabel: 'Center with col-md-8 offset-md-2',
        description: 'Center the bottom banner using class="col-md-8 offset-md-2"',
        hint: 'Change class="col-md-6" to class="col-md-8 offset-md-2".',
        targetTokens: ['class="col-md-6"'],
        pattern: 'class=["\'][^"\']*\\bcol-md-8\\b[^"\']*\\boffset-md-2\\b'
      }
    ],
    hints: [
      'Bootstrap order-md-1 / order-md-2 reorders flex grid columns visually without changing DOM source order.',
      'Nest <div class="row row-cols-2 g-2"> inside col-md-8 and use col-md-8 offset-md-2 on the bottom row.'
    ]
  },

  {
    id: 'bs-navbar-offcanvas',
    category: 'BOOTSTRAP',
    topic: 'Navbar Offcanvas',
    subtopic: 'Offcanvas · Responsive Navbar & Mobile Drawer',
    title: 'Bootstrap Offcanvas: Responsive Mobile Menu Drawer',
    difficulty: 'Basic',
    summary: 'Build a responsive navbar that expands links on desktop (navbar-expand-md) and toggles a slide-over Bootstrap Offcanvas drawer on mobile viewports.',
    objective: 'Add navbar-expand-md to <nav>, fix data-bs-togle="offcnvas" → data-bs-toggle="offcanvas" on .navbar-toggler, and restore class="offcanvas offcanvas-end text-bg-dark" on #mobileOffcanvas.',
    errorlessHtml: `<nav class="navbar navbar-expand-md navbar-dark bg-dark rounded-3 px-3 mb-3">
  <div class="container-fluid px-0">
    <a class="navbar-brand fw-bold" href="#">CODESPOT</a>
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="offcanvas"
      data-bs-target="#mobileOffcanvas"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="offcanvas offcanvas-end text-bg-dark" tabindex="-1" id="mobileOffcanvas">
      <div class="offcanvas-header border-bottom border-secondary">
        <h6 class="offcanvas-title fw-bold mb-0">CODESPOT MENU</h6>
        <button
          type="button"
          class="btn-close btn-close-white"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div class="offcanvas-body align-items-md-center">
        <ul class="navbar-nav ms-auto gap-md-2 mb-2 mb-md-0">
          <li class="nav-item"><a class="nav-link active" href="#">Overview</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Practice</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Tracks</a></li>
        </ul>
        <button class="btn btn-primary btn-sm rounded-pill ms-md-3 px-3">Start Coding</button>
      </div>
    </div>
  </div>
</nav>`,
    starterCode: `<nav class="navbar navbar-dark bg-dark rounded-3 px-3 mb-3">
  <div class="container-fluid px-0">
    <a class="navbar-brand fw-bold" href="#">CODESPOT</a>
    <!-- BUG 1 & 2: Missing navbar-expand-md on <nav> and misspelled data-bs-togle / offcnvas below -->
    <button
      class="navbar-toggler"
      type="button"
      data-bs-togle="offcnvas"
      data-bs-target="#mobileOffcanvas"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- BUG 3: Replaced "offcanvas offcanvas-end" with "d-none" so drawer never mounts -->
    <div class="d-none text-bg-dark" tabindex="-1" id="mobileOffcanvas">
      <div class="offcanvas-header border-bottom border-secondary">
        <h6 class="offcanvas-title fw-bold mb-0">CODESPOT MENU</h6>
        <button
          type="button"
          class="btn-close btn-close-white"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div class="offcanvas-body align-items-md-center">
        <ul class="navbar-nav ms-auto gap-md-2 mb-2 mb-md-0">
          <li class="nav-item"><a class="nav-link active" href="#">Overview</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Practice</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Tracks</a></li>
        </ul>
        <button class="btn btn-primary btn-sm rounded-pill ms-md-3 px-3">Start Coding</button>
      </div>
    </div>
  </div>
</nav>`,
    expectedRules: [
      {
        id: 'bs-offc-expand',
        shortLabel: 'Add navbar-expand-md on <nav>',
        description: 'Add navbar-expand-md on <nav> so navigation expands horizontally on tablet/desktop',
        hint: 'Update <nav class="navbar ..."> to include navbar-expand-md.',
        targetTokens: ['class="navbar navbar-dark'],
        pattern: 'class=["\'][^"\']*\\bnavbar\\b[^"\']*\\bnavbar-expand-md\\b'
      },
      {
        id: 'bs-offc-toggle',
        shortLabel: 'Fix data-bs-toggle="offcanvas"',
        description: 'Fix attribute typos data-bs-togle="offcnvas" → data-bs-toggle="offcanvas"',
        hint: 'On .navbar-toggler, fix data-bs-togle="offcnvas" to data-bs-toggle="offcanvas".',
        targetTokens: ['data-bs-togle="offcnvas"'],
        pattern: 'data-bs-toggle=["\']offcanvas["\']',
        forbidPattern: 'data-bs-togle|offcnvas'
      },
      {
        id: 'bs-offc-drawer',
        shortLabel: 'Restore offcanvas offcanvas-end drawer',
        description: 'Set class="offcanvas offcanvas-end text-bg-dark" on #mobileOffcanvas',
        hint: 'Replace class="d-none text-bg-dark" with class="offcanvas offcanvas-end text-bg-dark".',
        targetTokens: ['class="d-none text-bg-dark"'],
        pattern: 'class=["\'][^"\']*\\boffcanvas\\b[^"\']*\\boffcanvas-end\\b'
      }
    ],
    hints: [
      'Use navbar-expand-md on <nav> so the hamburger toggler appears automatically on < 768px mobile screens.',
      'Wire .navbar-toggler with data-bs-toggle="offcanvas" targeting #mobileOffcanvas (class="offcanvas offcanvas-end").'
    ]
  }
];
