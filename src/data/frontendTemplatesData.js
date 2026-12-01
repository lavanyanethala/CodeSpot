/**
 * Focused Curated Frontend Practice Templates (15 Progressive Challenges)
 * Topics requested:
 * - HTML: Table (Basic, Medium, Hard) & Form (Basic, Medium, Hard) [Pure HTML — Zero CSS]
 * - CSS: Flex (Basic, Medium, Hard) & Transform (Basic, Medium, Hard)
 * - Bootstrap: Grid (Basic, Medium, Hard)
 *
 * Each template contains:
 * - errorlessHtml: Top Target Design (0 mistakes)
 * - starterCode: Bottom Broken Practice Design (matches template layout with intentional mistakes)
 * - expectedRules: Strict regex / pattern verification rules
 */

export const FRONTEND_TEMPLATES = [
  // =========================================================================
  // 1. HTML · TABLE (BASIC, MEDIUM, HARD — 100% PURE HTML)
  // =========================================================================
  {
    id: 'html-table-basic',
    category: 'HTML',
    topic: 'Table',
    subtopic: 'Table · Basic (Rows, Headers & Grid Border)',
    title: 'HTML Table Basic: Student Schedule',
    difficulty: 'Basic',
    summary: 'Build a structured data table using <table> borders, <thead> with <th> column headers, and <tbody> data rows in pure HTML.',
    objective: 'Restore border="1" cellpadding="8" cellspacing="0" on <table>, wrap header cells in <thead> with <th> tags, and wrap the 3 data rows inside <tbody>.',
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
    <table>
      <tr>
        <td>Session</td>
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
      </tr>
    </table>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-basic-border',
        description: 'Add border="1" on <table> so rows and columns show clean borders',
        hint: 'Update <table> to <table border="1" cellpadding="8" cellspacing="0">.',
        pattern: '<table[^>]*\\bborder=["\']1["\']'
      },
      {
        id: 'tbl-basic-thead-tbody',
        description: 'Wrap header row in <thead> and data rows in <tbody>',
        hint: 'Enclose the first <tr> inside <thead>...</thead> and the 3 session rows inside <tbody>...</tbody>.',
        pattern: '<thead[\\s\\S]*?<\\/thead>[\\s\\S]*?<tbody[\\s\\S]*?<\\/tbody>',
        allPatterns: [
          '<thead\\b[^>]*>[\\s\\S]*?<\\/thead>',
          '<tbody\\b[^>]*>[\\s\\S]*?<\\/tbody>',
          '<thead[\\s\\S]*?<\\/thead>[\\s\\S]*?<tbody[\\s\\S]*?<\\/tbody>'
        ]
      },
      {
        id: 'tbl-basic-th',
        description: 'Convert all 3 header cells from <td> to <th>',
        hint: 'Change <td>Session</td>, <td>Subject</td>, and <td>Duration</td> inside <thead> into <th>...</th>.',
        pattern: '(<th\\b[^>]*>[\\s\\S]*?<\\/th>[\\s\\S]*?){3}'
      }
    ],
    hints: [
      'Add border="1" cellpadding="8" cellspacing="0" directly on the <table> tag.',
      'Wrap the first row inside <thead> using <th> tags, and wrap all body rows inside <tbody>.'
    ]
  },

  {
    id: 'html-table-medium',
    category: 'HTML',
    topic: 'Table',
    subtopic: 'Table · Medium (Caption, Scope & Colspan)',
    title: 'HTML Table Medium: Revenue Report & Colspan',
    difficulty: 'Medium',
    summary: 'Fix overflowing column spans, add accessible scope="col" headers, and include a table <caption> in pure HTML.',
    objective: 'Restore the <caption> title, add border="1" cellpadding="8" cellspacing="0", set scope="col" on all 3 <th> headers, wrap rows inside <thead> and <tbody>, and fix colspan="5" to colspan="3".',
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
      <div><strong>Quarterly Revenue Summary</strong></div>
      <tr>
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
        description: 'Add <caption> inside <table> and restore border="1"',
        hint: 'Add border="1" on <table> and replace <div><strong>Quarterly Revenue Summary</strong></div> with <caption><strong>Quarterly Revenue Summary</strong></caption>.',
        pattern: '<table[^>]*\\bborder=["\']1["\'][\\s\\S]*?<caption\\b',
        allPatterns: [
          '<table[^>]*\\bborder=["\']1["\']',
          '<caption\\b[^>]*>[\\s\\S]*?<\\/caption>'
        ],
        forbidPattern: '<div[^>]*>\\s*<strong>Quarterly Revenue Summary'
      },
      {
        id: 'tbl-med-scope-col',
        description: 'Add scope="col" to all 3 <th> column headers inside <thead>',
        hint: 'Wrap the header row inside <thead> and set scope="col" on Region, Revenue, and Growth <th> cells.',
        pattern: '<thead[\\s\\S]*?(<th[^>]*\\bscope=["\']col["\'][^>]*>[\\s\\S]*?<\\/th>[\\s\\S]*?){3}<\\/thead>'
      },
      {
        id: 'tbl-med-colspan-3',
        description: 'Fix overflowing colspan="5" to colspan="3" inside <tbody>',
        hint: 'Wrap data rows in <tbody>...</tbody> and update <td colspan="5"> to <td colspan="3" align="center">.',
        pattern: '<tbody[\\s\\S]*?colspan=["\']3["\'][\\s\\S]*?<\\/tbody>',
        forbidPattern: 'colspan=["\']5["\']'
      }
    ],
    hints: [
      'A 3-column table overflows cleanly unless the banner uses colspan="3".',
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
    objective: 'Restore rowspan="2" on the Core UI track cell so merged rows align properly, add scope="row" to module cells, wrap headers in <thead> with scope="col", and place the summary inside <tfoot> with colspan="3".',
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
      </tbody>
      <tr>
        <td colspan="2" align="center"><strong>Total Curated Practice Labs: 15</strong></td>
      </tr>
    </table>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'tbl-hard-rowspan',
        description: 'Set rowspan="2" on the Frontend cell so row 2 aligns across 3 columns',
        hint: 'Update <td><strong>Frontend</strong></td> to <td rowspan="2"><strong>Frontend</strong></td>.',
        pattern: '<td[^>]*\\browspan=["\']2["\'][^>]*>[\\s\\S]*?Frontend'
      },
      {
        id: 'tbl-hard-scope-attrs',
        description: 'Add scope="col" to all 3 <th> headers and scope="row" to module cells',
        hint: 'Add scope="col" on Track/Module/Target <th> cells and convert module cells into <th scope="row">...</th>.',
        pattern: '(<th[^>]*\\bscope=["\']col["\'][\\s\\S]*?){3}[\\s\\S]*?(<th[^>]*\\bscope=["\']row["\'][\\s\\S]*?){3}'
      },
      {
        id: 'tbl-hard-tfoot',
        description: 'Wrap summary row inside <tfoot> using colspan="3"',
        hint: 'Enclose the bottom summary <tr> in <tfoot>...</tfoot> and change colspan="2" to colspan="3".',
        pattern: '<tfoot\\b[^>]*>[\\s\\S]*?colspan=["\']3["\'][\\s\\S]*?<\\/tfoot>',
        forbidPattern: 'colspan=["\']2["\']'
      }
    ],
    hints: [
      'Notice the second row under Frontend only has 2 cells because the first column must span 2 rows using rowspan="2".',
      'Use <th scope="row"> for the 3 module names and put the bottom total row inside <tfoot> with colspan="3".'
    ]
  },

  // =========================================================================
  // 2. HTML · FORM (BASIC, MEDIUM, HARD — 100% PURE HTML)
  // =========================================================================
  {
    id: 'html-form-basic',
    category: 'HTML',
    topic: 'Form',
    subtopic: 'Form · Basic (Form Tag, Labels, Email & Password)',
    title: 'HTML Form Basic: Accessible Sign-In Gateway',
    difficulty: 'Basic',
    summary: 'Convert wrapper divs into a valid <form>, link labels with for/id, secure password masking, and submit with <button type="submit">.',
    objective: 'Replace #signup-box with <form>, bind Email and Password labels with for/id, change input types to email and password with required and name attributes, and convert #submit-action into <button type="submit">.',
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
    <div id="signup-box">
      <p>
        <label>Work Email:</label><br />
        <input type="text" placeholder="dev@studio.com" />
      </p>
      <p>
        <label>Password:</label><br />
        <input type="text" value="Secret#94" placeholder="••••••••" />
      </p>
      <div id="submit-action">Sign In &rarr;</div>
    </div>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-basic-form-btn',
        description: 'Replace #signup-box with <form> and #submit-action with <button type="submit">',
        hint: 'Use <form action="/login" method="POST">...</form> and <button type="submit">Sign In &rarr;</button>.',
        pattern: '<form\\b[\\s\\S]*?<button[^>]*\\btype=["\']submit["\'][^>]*>[\\s\\S]*?<\\/button>[\\s\\S]*?<\\/form>',
        forbidPattern: 'id=["\'](?:signup-box|submit-action)["\']'
      },
      {
        id: 'frm-basic-labels',
        description: 'Link labels to inputs with matching for and id attributes',
        hint: 'Add for="user-email" / id="user-email" and for="user-pass" / id="user-pass".',
        pattern: '<label[^>]*for=["\']user-email["\'][\\s\\S]*?<input[^>]*id=["\']user-email["\'][\\s\\S]*?<label[^>]*for=["\']user-pass["\'][\\s\\S]*?<input[^>]*id=["\']user-pass["\']'
      },
      {
        id: 'frm-basic-types-names',
        description: 'Set type="email", type="password", required, and name attributes',
        hint: 'Set name="email" type="email" required on the email input, and name="password" type="password" required to mask the password.',
        pattern: 'name=["\']email["\'][\\s\\S]*?type=["\']email["\'][\\s\\S]*?required[\\s\\S]*?name=["\']password["\'][\\s\\S]*?type=["\']password["\'][\\s\\S]*?required',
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
      'Notice the password field shows "Secret#94" as readable text because type="text" was used instead of type="password".',
      'Wrap the controls in <form>...</form>, link labels with for/id, and convert the bottom div into <button type="submit">.'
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
    objective: 'Replace #track-list with a <select id="track" name="track"> dropdown containing <option>s, share name="level" on both radio buttons, convert #goal-box into <textarea rows="3" cols="34">, and set type="submit" on <button>.',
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
        <div id="track-list">
          <span>HTML Core</span> | <span>CSS Layouts</span> | <span>Bootstrap 5</span>
        </div>
      </p>
      <p>
        Skill Level:<br />
        <label><input type="radio" name="lvl-1" value="basic" checked /> Basic</label>
        <label><input type="radio" name="lvl-2" value="medium" /> Medium</label>
        <label><input type="radio" name="lvl-3" value="hard" /> Hard</label>
      </p>
      <p>
        <label><input type="checkbox" name="alerts" checked /> Enable practice reminders</label>
      </p>
      <p>
        <label for="goal-box">Study Goals:</label><br />
        <input id="goal-box" type="text" name="goals" placeholder="Write your weekly learning goal..." />
      </p>
      <button>Save Preferences</button>
    </form>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'frm-med-select',
        description: 'Replace #track-list spans with a <select id="track" name="track"> dropdown and <option>s',
        hint: 'Use <select id="track" name="track"> containing <option> choices for HTML Core, CSS Layouts, and Bootstrap 5.',
        pattern: '<select[^>]*\\bid=["\']track["\'][\\s\\S]*?(<option\\b[\\s\\S]*?<\\/option>[\\s\\S]*?){3}<\\/select>',
        forbidPattern: 'id=["\']track-list["\']'
      },
      {
        id: 'frm-med-radios',
        description: 'Group all 3 radio inputs under shared name="level"',
        hint: 'Update lvl-1, lvl-2, and lvl-3 so all three radio buttons use name="level".',
        pattern: '(type=["\']radio["\'][^>]*\\bname=["\']level["\'][\\s\\S]*?){3}'
      },
      {
        id: 'frm-med-textarea-btn',
        description: 'Convert #goal-box input into <textarea rows="3" cols="34"> and add type="submit" on <button>',
        hint: 'Replace <input id="goal-box" ...> with <textarea id="goal-box" name="goals" rows="3" cols="34">...</textarea> and add type="submit" to <button>.',
        pattern: '<textarea[^>]*\\bid=["\']goal-box["\'][\\s\\S]*?<\\/textarea>[\\s\\S]*?<button[^>]*\\btype=["\']submit["\']',
        allPatterns: [
          '<textarea[^>]*\\bid=["\']goal-box["\'][^>]*\\brows=["\']3["\']',
          '<button[^>]*\\btype=["\']submit["\']'
        ]
      }
    ],
    hints: [
      'Radio buttons only allow single choice when every option shares the exact same name="level".',
      'Replace #track-list with <select id="track" name="track"> and replace the single-line #goal-box input with <textarea>.'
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
    objective: 'Wrap both form sections in <fieldset> + <legend>, set type="date" and type="number" (min="1" max="5"), match list="cities" with <datalist id="cities">, and include a <button type="reset"> alongside <button type="submit">.',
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
        description: 'Wrap both form sections in <fieldset> with <legend> titles',
        hint: 'Replace #group-attendee and #group-schedule divs with <fieldset><legend>...</legend>...</fieldset>.',
        pattern: '(<fieldset\\b[^>]*>[\\s\\S]*?<legend\\b[^>]*>[\\s\\S]*?<\\/legend>[\\s\\S]*?<\\/fieldset>[\\s\\S]*?){2}',
        forbidPattern: 'id=["\']group-(?:attendee|schedule)["\']'
      },
      {
        id: 'frm-hard-datalist',
        description: 'Connect city input list="cities" to <datalist id="cities"> and enforce phone tel pattern',
        hint: 'Fix list="city-mismatch" to list="cities", set type="tel" pattern="[0-9]{10}" required on #phone-num.',
        pattern: 'type=["\']tel["\'][\\s\\S]*?pattern=["\']\\[0-9\\]\\{10\\}["\'][\\s\\S]*?list=["\']cities["\'][\\s\\S]*?<datalist[^>]*id=["\']cities["\']',
        allPatterns: [
          'type=["\']tel["\']',
          'pattern=["\']\\[0-9\\]\\{10\\}["\']',
          'list=["\']cities["\']',
          '<datalist[^>]*id=["\']cities["\']'
        ]
      },
      {
        id: 'frm-hard-date-number-reset',
        description: 'Use type="date", type="number" (min="1" max="5"), and <button type="reset">',
        hint: 'Set type="date" on #session-date, type="number" min="1" max="5" required on #seat-count, and type="reset" on Clear Form.',
        pattern: 'type=["\']date["\'][\\s\\S]*?type=["\']number["\'][\\s\\S]*?<button[^>]*\\btype=["\']reset["\']',
        allPatterns: [
          '<input[^>]*id=["\']session-date["\'][^>]*type=["\']date["\']',
          '<input[^>]*id=["\']seat-count["\'][^>]*type=["\']number["\']',
          'min=["\']1["\'][\\s\\S]*?max=["\']5["\']',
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
    subtopic: 'Flex · Basic (Horizontal Axis, Space-Between & Gap)',
    title: 'CSS Flex Basic: Single-Row Navbar Alignment',
    difficulty: 'Basic',
    summary: 'Align brand, navigation list items, and CTA button along one horizontal axis using display: flex, justify-content, and align-items.',
    objective: 'Style .nav-bar with display: flex; justify-content: space-between; align-items: center;, convert .nav-links into a horizontal flex row with gap: 16px; list-style: none;, and round .nav-btn with border-radius: 9999px.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background: #f8fafc;
      }
      .nav-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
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
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <header class="nav-bar">
      <div class="nav-brand">CODESPOT</div>
      <ul class="nav-links">
        <li><a href="#">Overview</a></li>
        <li><a href="#">Practice</a></li>
        <li><a href="#">Tracks</a></li>
      </ul>
      <button class="nav-btn">Start Coding</button>
    </header>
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
        background: #f8fafc;
      }
      .nav-bar {
        display: block;
        padding: 12px 18px;
        background-color: #0f172a;
        color: #ffffff;
        border-radius: 14px;
      }
      .nav-brand {
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.04em;
        margin-bottom: 8px;
      }
      .nav-links {
        display: block;
        list-style: disc;
        margin: 0 0 10px 0;
        padding-left: 18px;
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
        border-radius: 0px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <header class="nav-bar">
      <div class="nav-brand">CODESPOT</div>
      <ul class="nav-links">
        <li><a href="#">Overview</a></li>
        <li><a href="#">Practice</a></li>
        <li><a href="#">Tracks</a></li>
      </ul>
      <button class="nav-btn">Start Coding</button>
    </header>
  </body>
</html>`,
    expectedRules: [
      {
        id: 'flex-basic-header',
        description: 'Set .nav-bar to display: flex; justify-content: space-between; align-items: center;',
        hint: 'Update .nav-bar from display: block to display: flex; justify-content: space-between; align-items: center;.',
        pattern: '\\.nav-bar\\s*\\{[^}]*display\\s*:\\s*flex',
        allPatterns: [
          '\\.nav-bar\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.nav-bar\\s*\\{[^}]*justify-content\\s*:\\s*space-between',
          '\\.nav-bar\\s*\\{[^}]*align-items\\s*:\\s*center'
        ]
      },
      {
        id: 'flex-basic-links',
        description: 'Align .nav-links horizontally using display: flex; gap: 16px; list-style: none;',
        hint: 'Change .nav-links display: block and list-style: disc to display: flex; align-items: center; gap: 16px; list-style: none; padding: 0;.',
        pattern: '\\.nav-links\\s*\\{[^}]*display\\s*:\\s*flex',
        allPatterns: [
          '\\.nav-links\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.nav-links\\s*\\{[^}]*gap\\s*:\\s*16px',
          '\\.nav-links\\s*\\{[^}]*list-style\\s*:\\s*none'
        ]
      },
      {
        id: 'flex-basic-btn',
        description: 'Give .nav-btn pill shape using border-radius: 9999px',
        hint: 'Update .nav-btn border-radius: 0px to border-radius: 9999px;.',
        pattern: '\\.nav-btn\\s*\\{[^}]*border-radius\\s*:\\s*(?:9999px|999px|20px)'
      }
    ],
    hints: [
      'Change .nav-bar display: block to display: flex; justify-content: space-between; align-items: center;.',
      'Also change .nav-links display: block to display: flex; gap: 16px; list-style: none;.'
    ]
  },

  {
    id: 'css-flex-medium',
    category: 'CSS',
    topic: 'Flex',
    subtopic: 'Flex · Medium (Flex-Wrap, Flex-Direction & Equal Cards)',
    title: 'CSS Flex Medium: Equal-Height Wrapping Feature Cards',
    difficulty: 'Medium',
    summary: 'Lay out 3 cards across a wrapping flex container with vertical column internals so bottom action pills align flush.',
    objective: 'Set .cards-row to display: flex; flex-wrap: wrap; gap: 12px;, give .card flex: 1 1 140px; display: flex; flex-direction: column; justify-content: space-between;, and align card footer tags.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background: #f8fafc;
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
        background: #ffffff;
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
        background: #eef2ff;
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
        background: #f8fafc;
      }
      .cards-row {
        display: block;
      }
      .flex-card {
        display: block;
        margin-bottom: 10px;
        background: #ffffff;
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
        border-radius: 9999px;
        background: #eef2ff;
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
        description: 'Configure .cards-row with display: flex; flex-wrap: wrap; gap: 12px;',
        hint: 'In .cards-row, set display: flex; flex-wrap: wrap; gap: 12px; align-items: stretch;.',
        pattern: '\\.cards-row\\s*\\{[^}]*display\\s*:\\s*flex',
        allPatterns: [
          '\\.cards-row\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.cards-row\\s*\\{[^}]*flex-wrap\\s*:\\s*wrap',
          '\\.cards-row\\s*\\{[^}]*gap\\s*:\\s*12px'
        ]
      },
      {
        id: 'flex-med-card-col',
        description: 'Set .flex-card to flex: 1 1 140px; display: flex; flex-direction: column; justify-content: space-between;',
        hint: 'Give .flex-card flex: 1 1 140px; display: flex; flex-direction: column; justify-content: space-between;.',
        pattern: '\\.flex-card\\s*\\{[^}]*flex-direction\\s*:\\s*column',
        allPatterns: [
          '\\.flex-card\\s*\\{[^}]*flex\\s*:',
          '\\.flex-card\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.flex-card\\s*\\{[^}]*flex-direction\\s*:\\s*column',
          '\\.flex-card\\s*\\{[^}]*justify-content\\s*:\\s*space-between'
        ]
      },
      {
        id: 'flex-med-footer',
        description: 'Align .card-footer badge and label horizontally using flex space-between',
        hint: 'Set .card-footer to display: flex; justify-content: space-between; align-items: center;.',
        pattern: '\\.card-footer\\s*\\{[^}]*display\\s*:\\s*flex[\\s\\S]*?justify-content\\s*:\\s*space-between'
      }
    ],
    hints: [
      'Make .cards-row a wrapping flex container and let .flex-card flex-grow inside it.',
      'Inside .flex-card, flex-direction: column + justify-content: space-between pushes .card-footer to the bottom cleanly.'
    ]
  },

  {
    id: 'css-flex-hard',
    category: 'CSS',
    topic: 'Flex',
    subtopic: 'Flex · Hard (Flex-Grow, Shrink, Order & Nested Axes)',
    title: 'CSS Flex Hard: Split Dashboard & Visual Order',
    difficulty: 'Hard',
    summary: 'Combine a fixed flex-shrink sidebar, expanding main content pane, visual flex order reordering, and wrapped stat chips.',
    objective: 'Set .shell to display: flex; gap: 14px;, lock .sidebar width using flex: 0 0 130px; flex-direction: column; justify-content: space-between;, let .workspace grow with flex: 1; flex-direction: column;, move .alert-banner to the top using order: -1;, and flex-wrap .kpi-row.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background: #f1f5f9;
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
        background: #0f172a;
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
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 10px;
        font-size: 11px;
      }
      .alert-banner {
        order: -1;
        background: #fff1ee;
        border: 1px solid #ff6b4a;
        color: #9a3412;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 12px;
        font-weight: 600;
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
        background: #f1f5f9;
      }
      .shell {
        display: block;
        min-height: 210px;
      }
      .sidebar {
        display: block;
        margin-bottom: 10px;
        background: #0f172a;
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
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 10px;
        font-size: 11px;
        margin-bottom: 8px;
      }
      .alert-banner {
        order: 0;
        background: #fff1ee;
        border: 1px solid #ff6b4a;
        color: #9a3412;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 12px;
        font-weight: 600;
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
        description: 'Arrange .shell side-by-side and lock .sidebar with flex: 0 0 130px; flex-direction: column; justify-content: space-between;',
        hint: 'Set .shell to display: flex; gap: 14px; and .sidebar to flex: 0 0 130px; display: flex; flex-direction: column; justify-content: space-between;.',
        pattern: '\\.shell\\s*\\{[^}]*display\\s*:\\s*flex[\\s\\S]*?\\.sidebar\\s*\\{[^}]*flex\\s*:\\s*0\\s+0\\s+130px',
        allPatterns: [
          '\\.shell\\s*\\{[^}]*display\\s*:\\s*flex',
          '\\.sidebar\\s*\\{[^}]*flex\\s*:\\s*0\\s+0\\s+130px',
          '\\.sidebar\\s*\\{[^}]*flex-direction\\s*:\\s*column',
          '\\.sidebar\\s*\\{[^}]*justify-content\\s*:\\s*space-between'
        ]
      },
      {
        id: 'flex-hard-workspace-kpi',
        description: 'Set .workspace with flex: 1; display: flex; flex-direction: column; and .kpi-row with display: flex; flex-wrap: wrap;',
        hint: 'Set .workspace to flex: 1; display: flex; flex-direction: column; gap: 10px; and .kpi-row to display: flex; flex-wrap: wrap; gap: 10px; with flex: 1 1 90px on .kpi-box.',
        pattern: '\\.workspace\\s*\\{[^}]*flex\\s*:\\s*1[\\s\\S]*?\\.kpi-row\\s*\\{[^}]*display\\s*:\\s*flex',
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
        description: 'Move .alert-banner above .kpi-row visually using order: -1',
        hint: 'Change order: 0; inside .alert-banner to order: -1;.',
        pattern: '\\.alert-banner\\s*\\{[^}]*order\\s*:\\s*-1'
      }
    ],
    hints: [
      'Use flex: 0 0 130px on .sidebar so it keeps a fixed width next to .workspace (flex: 1).',
      'Inside .workspace (display: flex; flex-direction: column), order: -1 places .alert-banner first cleanly.'
    ]
  },

  // =========================================================================
  // 4. CSS · TRANSFORM (BASIC, MEDIUM, HARD)
  // =========================================================================
  {
    id: 'css-transform-basic',
    category: 'CSS',
    topic: 'Transform',
    subtopic: 'Transform · Basic (Translate Centering, Rotate & Scale)',
    title: 'CSS Transform Basic: Centered Card & Tilted Ribbon',
    difficulty: 'Basic',
    summary: 'Center an element precisely with translate(-50%, -50%), tilt corner badges with rotate(), and scale cleanly on hover.',
    objective: 'Center .spot-card inside .stage with top: 50%; left: 50%; transform: translate(-50%, -50%);, rotate .corner-badge with transform: rotate(-8deg) scale(1.05);, and lift .spot-card:hover.',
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
        background: #eff3ff;
        border: 1px solid #cbd5e1;
        border-radius: 16px;
        overflow: hidden;
      }
      .spot-card {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 260px;
        background: #0f172a;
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
        background: #ff6b4a;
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
        background: #eff3ff;
        border: 1px solid #cbd5e1;
        border-radius: 16px;
        overflow: hidden;
      }
      .spot-card {
        position: absolute;
        top: 12px;
        left: 12px;
        transform: none;
        width: 260px;
        background: #0f172a;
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
        background: #ff6b4a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        transform: rotate(0deg);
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
        description: 'Center .spot-card with top: 50%; left: 50%; transform: translate(-50%, -50%);',
        hint: 'Update .spot-card top: 12px; left: 12px; transform: none; to top: 50%; left: 50%; transform: translate(-50%, -50%);.',
        pattern: '\\.spot-card\\s*\\{[^}]*top\\s*:\\s*50%[\\s\\S]*?left\\s*:\\s*50%[\\s\\S]*?transform\\s*:\\s*translate\\(\\s*-50%\\s*,\\s*-50%\\s*\\)'
      },
      {
        id: 'tf-basic-badge-rotate',
        description: 'Tilt .corner-badge with transform: rotate(-8deg) scale(1.05)',
        hint: 'Set transform: rotate(-8deg) scale(1.05); inside .corner-badge.',
        pattern: '\\.corner-badge\\s*\\{[^}]*transform\\s*:\\s*rotate\\(-8deg\\)\\s*scale\\(1\\.05\\)'
      },
      {
        id: 'tf-basic-hover-scale',
        description: 'Add .spot-card:hover rule using translate(-50%, -54%) scale(1.04)',
        hint: 'Add .spot-card:hover { transform: translate(-50%, -54%) scale(1.04); }.',
        pattern: '\\.spot-card:hover\\s*\\{[^}]*transform\\s*:[^}]*scale\\('
      }
    ],
    hints: [
      'Using top: 50% and left: 50% places the top-left corner in the middle — translate(-50%, -50%) pulls it half its width/height back to exact center.',
      'Tilt .corner-badge using transform: rotate(-8deg) scale(1.05); and add .spot-card:hover.'
    ]
  },

  {
    id: 'css-transform-medium',
    category: 'CSS',
    topic: 'Transform',
    subtopic: 'Transform · Medium (Skew, Transform-Origin & Hover Lift)',
    title: 'CSS Transform Medium: Skewed Ribbon & Origin Pivot Tiles',
    difficulty: 'Medium',
    summary: 'Apply skewX(), set explicit transform-origin pivot corners, and combine translateY + scale hover transitions cleanly.',
    objective: 'Slant .skew-tag using transform: skewX(-12deg);, anchor .pivot-card with transform-origin: top left; transform: rotate(-4deg);, and add transition + hover translateY(-8px) scale(1.03) lift.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background: #f8fafc;
      }
      .tf-row {
        display: flex;
        gap: 16px;
        align-items: center;
        padding: 16px 8px;
      }
      .skew-tag {
        display: inline-block;
        padding: 6px 14px;
        background: #3b66ff;
        color: #ffffff;
        font-size: 11px;
        font-weight: 700;
        border-radius: 6px;
        transform: skewX(-12deg);
        margin-bottom: 12px;
      }
      .pivot-card {
        flex: 1;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 14px;
        padding: 16px;
        transform-origin: top left;
        transform: rotate(-4deg);
        transition: transform 0.25s ease;
      }
      .lift-card {
        flex: 1;
        background: #0f172a;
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
        background: #f8fafc;
      }
      .tf-row {
        display: flex;
        gap: 16px;
        align-items: center;
        padding: 16px 8px;
      }
      .skew-tag {
        display: inline-block;
        padding: 6px 14px;
        background: #3b66ff;
        color: #ffffff;
        font-size: 11px;
        font-weight: 700;
        border-radius: 6px;
        transform: skewX(0deg);
        margin-bottom: 12px;
      }
      .pivot-card {
        flex: 1;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 14px;
        padding: 16px;
        transform-origin: center;
        transform: rotate(0deg);
      }
      .lift-card {
        flex: 1;
        background: #0f172a;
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
        description: 'Slant .skew-tag with transform: skewX(-12deg)',
        hint: 'Change transform: skewX(0deg) inside .skew-tag to transform: skewX(-12deg);.',
        pattern: '\\.skew-tag\\s*\\{[^}]*transform\\s*:\\s*skewX\\(-12deg\\)'
      },
      {
        id: 'tf-med-origin',
        description: 'Set transform-origin: top left and transform: rotate(-4deg) on .pivot-card',
        hint: 'Update .pivot-card with transform-origin: top left; transform: rotate(-4deg); transition: transform 0.25s ease;.',
        pattern: '\\.pivot-card\\s*\\{[^}]*transform-origin\\s*:\\s*top\\s+left[\\s\\S]*?transform\\s*:\\s*rotate\\(-4deg\\)'
      },
      {
        id: 'tf-med-hover-lift',
        description: 'Configure transition on .lift-card and .lift-card:hover translateY(-8px) scale(1.03)',
        hint: 'Set transition: transform 0.25s ease; in .lift-card and add .lift-card:hover { transform: translateY(-8px) scale(1.03); }.',
        pattern: '\\.lift-card\\s*\\{[^}]*transition\\s*:\\s*transform[\\s\\S]*?\\.lift-card:hover\\s*\\{[^}]*translateY\\(-8px\\)'
      }
    ],
    hints: [
      'transform-origin controls the pivot point before rotate(-4deg) spins the card.',
      'Remember to give .lift-card transition: transform 0.25s ease; and create the .lift-card:hover rule.'
    ]
  },

  {
    id: 'css-transform-hard',
    category: 'CSS',
    topic: 'Transform',
    subtopic: 'Transform · Hard (3D Perspective, RotateX/Y & Preserve-3D)',
    title: 'CSS Transform Hard: 3D Isometric Spatial Stage',
    difficulty: 'Hard',
    summary: 'Construct true 3D depth with parent perspective, valid rotateX/rotateY angles, transform-style: preserve-3d, and floating translateZ layers.',
    objective: 'Add perspective: 900px; to .stage-3d, set transform-style: preserve-3d; and transform: rotateX(14deg) rotateY(-18deg); on .card-3d, elevate .chip-3d with transform: translateZ(28px);, and flatten cleanly on hover.',
    errorlessHtml: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        padding: 16px;
        font-family: 'Ubuntu', sans-serif;
        background: #0f172a;
      }
      .stage-3d {
        perspective: 900px;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 220px;
      }
      .card-3d {
        width: 270px;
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
        background: #ff6b4a;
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
        background: #0f172a;
      }
      .stage-3d {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 220px;
      }
      .card-3d {
        width: 270px;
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
        background: #ff6b4a;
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
        description: 'Add perspective: 900px on .stage-3d parent container',
        hint: 'Add perspective: 900px; inside .stage-3d.',
        pattern: '\\.stage-3d\\s*\\{[^}]*perspective\\s*:\\s*\\d+px'
      },
      {
        id: 'tf-hard-preserve-rotate',
        description: 'Add deg units to rotateX(14deg) rotateY(-18deg) and enable transform-style: preserve-3d',
        hint: 'In .card-3d, add transform-style: preserve-3d; and fix unitless numbers to rotateX(14deg) rotateY(-18deg);.',
        pattern: '\\.card-3d\\s*\\{[^}]*transform-style\\s*:\\s*preserve-3d[\\s\\S]*?rotateX\\(14deg\\)\\s*rotateY\\(-18deg\\)',
        allPatterns: [
          '\\.card-3d\\s*\\{[^}]*transform-style\\s*:\\s*preserve-3d',
          'rotateX\\(14deg\\)\\s*rotateY\\(-18deg\\)'
        ]
      },
      {
        id: 'tf-hard-translatez-hover',
        description: 'Float .chip-3d with translateZ(28px) and flatten .card-3d on :hover',
        hint: 'Update .chip-3d to transform: translateZ(28px); and add .card-3d:hover { transform: rotateX(0deg) rotateY(0deg) scale(1.04); }.',
        pattern: '\\.chip-3d\\s*\\{[^}]*translateZ\\(28px\\)'
      }
    ],
    hints: [
      'CSS angles in rotateX(14) without "deg" are invalid and ignored — always write 14deg and -18deg.',
      'Parent .stage-3d needs perspective: 900px; and .card-3d needs transform-style: preserve-3d; so translateZ(28px) pops out.'
    ]
  },

  // =========================================================================
  // 5. BOOTSTRAP · GRID (BASIC, MEDIUM, HARD)
  // =========================================================================
  {
    id: 'bs-grid-basic',
    category: 'BOOTSTRAP',
    topic: 'Grid',
    subtopic: 'Grid · Basic (CDN Link, Container, Row & Col-4)',
    title: 'Bootstrap Grid Basic: 3 Equal Cards Row',
    difficulty: 'Basic',
    requiresExplicitBootstrapCdn: true,
    summary: 'Wire Bootstrap 5 CDN and arrange 3 equal-width cards across a 12-column row using container, row g-3, and col-md-4.',
    objective: 'Include the Bootstrap 5.3.3 CDN <link> in <head>, add container-fluid on the banner, wrap the 3 cards in <div class="row g-3">, and apply class="col-md-4" on each card wrapper.',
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
  </head>
  <body class="bg-light">
    <div class="bg-dark text-white p-3 rounded-3 mb-3">
      <strong class="fs-6">Bootstrap 12-Column Grid</strong>
    </div>

    <div class="container p-0">
      <div class="mb-3">
        <div>
          <div class="card p-3 border-0 shadow-sm h-100 mb-2">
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
        id: 'bs-basic-cdn',
        description: 'Link Bootstrap 5 CDN stylesheet inside <head>',
        hint: 'Add <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" /> in <head>.',
        pattern: '<link[^>]*href=["\'][^"\']*bootstrap[^"\']*\\.min\\.css["\']'
      },
      {
        id: 'bs-basic-row-fluid',
        description: 'Add container-fluid to the banner and class="row g-3" around cards',
        hint: 'Add container-fluid on the dark banner and class="row g-3" on the grid wrapper.',
        pattern: 'class=["\'][^"\']*\\bcontainer-fluid\\b[\\s\\S]*?class=["\'][^"\']*\\brow\\b[^"\']*\\bg-3\\b'
      },
      {
        id: 'bs-basic-col4',
        description: 'Assign class="col-md-4" to all 3 card column wrappers',
        hint: 'Give each of the 3 inner card column divs class="col-md-4".',
        pattern: '(class=["\'][^"\']*\\bcol-md-4\\b[\\s\\S]*?){3}'
      }
    ],
    hints: [
      'Always add the Bootstrap 5.3.3 CSS CDN <link> in <head> first so Bootstrap grid classes render.',
      'Wrap the 3 columns inside <div class="row g-3"> and give each card wrapper class="col-md-4".'
    ]
  },

  {
    id: 'bs-grid-medium',
    category: 'BOOTSTRAP',
    topic: 'Grid',
    subtopic: 'Grid · Medium (Responsive Breakpoints & Asymmetric Split)',
    title: 'Bootstrap Grid Medium: 4-KPI Row & 8/4 Dashboard',
    difficulty: 'Medium',
    summary: 'Combine responsive column breakpoints (col-6 col-md-3) with an asymmetric 8-column main + 4-column sidebar grid split.',
    objective: 'Wrap the 4 metric cards in row g-3 with col-6 col-md-3 each, then wrap the lower panels in row g-3 using col-12 col-md-8 col-lg-9 for Main Content and col-12 col-md-4 col-lg-3 for Sidebar.',
    errorlessHtml: `<div class="container-fluid p-0">
  <div class="row g-3 mb-3">
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Topics</div>
        <strong class="fs-5 text-primary">5 Tracks</strong>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Levels</div>
        <strong class="fs-5 text-dark">Basic–Hard</strong>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Grid Cols</div>
        <strong class="fs-5 text-success">12 Cols</strong>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Status</div>
        <strong class="fs-5 text-warning">Active</strong>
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
  <div class="mb-3">
    <div class="mb-2">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Topics</div>
        <strong class="fs-5 text-primary">5 Tracks</strong>
      </div>
    </div>
    <div class="mb-2">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Levels</div>
        <strong class="fs-5 text-dark">Basic–Hard</strong>
      </div>
    </div>
    <div class="mb-2">
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Grid Cols</div>
        <strong class="fs-5 text-success">12 Cols</strong>
      </div>
    </div>
    <div>
      <div class="p-3 bg-white border rounded-3">
        <div class="small text-secondary">Status</div>
        <strong class="fs-5 text-warning">Active</strong>
      </div>
    </div>
  </div>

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
        description: 'Arrange 4 metric cards inside <div class="row g-3 mb-3"> with col-6 col-md-3',
        hint: 'Add class="row g-3 mb-3" to the KPI wrapper and class="col-6 col-md-3" to all 4 cards.',
        pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*\\bg-3\\b[\\s\\S]*?(class=["\'][^"\']*\\bcol-6\\b[^"\']*\\bcol-md-3\\b[\\s\\S]*?){4}'
      },
      {
        id: 'bs-med-split-row',
        description: 'Split Main Workspace and Sidebar inside row g-3 using col-12 col-md-8 col-lg-9 and col-12 col-md-4 col-lg-3',
        hint: 'Add class="row g-3" on the lower wrapper, class="col-12 col-md-8 col-lg-9" on Main Workspace, and class="col-12 col-md-4 col-lg-3" on Sidebar.',
        pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*\\bg-3\\b[\\s\\S]*?\\bcol-md-8\\b[\\s\\S]*?\\bcol-lg-9\\b[\\s\\S]*?\\bcol-md-4\\b[\\s\\S]*?\\bcol-lg-3\\b',
        allPatterns: [
          'class=["\'][^"\']*\\bcol-12\\b[^"\']*\\bcol-md-8\\b[^"\']*\\bcol-lg-9\\b',
          'class=["\'][^"\']*\\bcol-12\\b[^"\']*\\bcol-md-4\\b[^"\']*\\bcol-lg-3\\b'
        ]
      }
    ],
    hints: [
      'Both the top 4-card strip and the bottom 2-panel split need class="row g-3".',
      'Four equal cards on tablet/desktop use col-md-3 (4 x 3 = 12 cols); asymmetric split uses col-md-8 + col-md-4.'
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
        description: 'Reorder columns visually with col-md-4 order-md-2 and col-md-8 order-md-1',
        hint: 'Add order-md-2 to the col-md-4 Summary Rail and order-md-1 to the col-md-8 Nested Grid Matrix.',
        pattern: 'class=["\'][^"\']*\\bcol-md-4\\b[^"\']*\\border-md-2\\b[\\s\\S]*?class=["\'][^"\']*\\bcol-md-8\\b[^"\']*\\border-md-1\\b',
        allPatterns: [
          'class=["\'][^"\']*\\bcol-md-4\\b[^"\']*\\border-md-2\\b',
          'class=["\'][^"\']*\\bcol-md-8\\b[^"\']*\\border-md-1\\b'
        ]
      },
      {
        id: 'bs-hard-nested-rowcols',
        description: 'Arrange the 4 inner tiles using a nested row row-cols-2 g-2 grid',
        hint: 'Add class="row row-cols-2 g-2" to the inner wrapper around Tile 1–4.',
        pattern: 'class=["\'][^"\']*\\brow\\b[^"\']*\\brow-cols-2\\b[^"\']*\\bg-2\\b'
      },
      {
        id: 'bs-hard-offset',
        description: 'Center the bottom banner using col-md-8 offset-md-2',
        hint: 'Update the bottom column from col-md-6 to class="col-md-8 offset-md-2".',
        pattern: 'class=["\'][^"\']*\\bcol-md-8\\b[^"\']*\\boffset-md-2\\b'
      }
    ],
    hints: [
      'Bootstrap order-md-1 / order-md-2 reorders flex grid columns visually without changing DOM source order.',
      'Nest <div class="row row-cols-2 g-2"> inside col-md-8, and use col-md-8 offset-md-2 (leaving 2 cols on each side).'
    ]
  }
];
