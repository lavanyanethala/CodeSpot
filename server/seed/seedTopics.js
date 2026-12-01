import TopicModule from '../models/TopicModule.js';
import { isMongoLive, FileStore } from '../config/db.js';

export const INITIAL_TOPICS = [
  {
    slug: 'html-tables',
    category: 'html',
    topic: 'tables',
    title: 'HTML Data Tables: Enterprise Financial Metrics & Asset Breakdown',
    description: 'Inspect and resolve critical semantic and accessibility defects in an enterprise tabular dataset: invalid column spanning, missing grouping elements, and unscoped header cells.',
    badge: 'HTML5 Data Architecture',
    difficulty: 'Beginner',
    order: 1,
    mistakesChecklist: [
      {
        id: 'tab-col-overflow',
        title: 'Fix Colspan Over-Allocation',
        description: 'The summary banner row uses colspan="4" in a 3-column table, which forces subsequent cells to spill outside the table boundary.',
        hint: 'Count the total columns in the header (Asset Name, Market Cap, 24h Volume = 3 columns). Set colspan="3" on the summary cell so it spans the exact width.',
        testType: 'regex',
        pattern: 'colspan\\s*=\\s*["\']3["\']'
      },
      {
        id: 'tab-missing-thead',
        title: 'Implement Semantic Table Partitioning (thead & tbody)',
        description: 'Table rows are rendered as loose children inside <table> without <thead> or <tbody> grouping elements, violating HTML5 semantic structure.',
        hint: 'Wrap the header <tr> with <thead>...</thead> and the data rows with <tbody>...</tbody>.',
        testType: 'regex',
        pattern: '<thead[\\s\\S]*?<\\/thead>[\\s\\S]*?<tbody[\\s\\S]*?<\\/tbody>'
      },
      {
        id: 'tab-unscoped-th',
        title: 'Add Accessible Column Scope (scope="col")',
        description: 'Header cells in the first row are plain <th> elements missing the scope="col" attribute required for assistive screen readers.',
        hint: 'Add scope="col" to all column header cells: <th scope="col">Asset Name</th>.',
        testType: 'regex',
        pattern: '<th[^>]*scope\\s*=\\s*["\']col["\'][^>]*>'
      }
    ],
    referenceDocs: [
      {
        chunkId: 'w3c-table-model',
        title: 'W3C HTML Table Model & Column Spanning Protocol',
        category: 'HTML Tables',
        keywords: ['table', 'colspan', 'rowspan', 'columns', 'grid'],
        content: 'In HTML table geometry, each table row must sum to the same total effective column count. A cell with colspan="N" spans across N columns. If the sum of colspan and single cells exceeds the table column count, browsers append phantom columns, causing horizontal overflow blowouts. Always ensure the sum of colspans in any row strictly matches the total header columns.'
      },
      {
        chunkId: 'w3c-table-semantics',
        title: 'Semantic Grouping with thead, tbody, and tfoot',
        category: 'HTML Tables',
        keywords: ['thead', 'tbody', 'tfoot', 'semantics', 'structure'],
        content: 'The <thead> element encapsulates the column headers of a table, establishing the formal schema. The <tbody> element encapsulates the operational data rows. Partitioning tables with <thead> and <tbody> allows browsers to optimize scrolling buffers, print repeatable headers across page breaks, and enables CSS sticky header positioning.'
      },
      {
        chunkId: 'wcag-table-accessibility',
        title: 'WCAG 2.1 Table Accessibility & Header Scopes',
        category: 'Accessibility',
        keywords: ['scope', 'accessibility', 'screen reader', 'th', 'wcag'],
        content: 'Under WCAG Success Criterion 1.3.1 (Info and Relationships), data cells must be programmatically associated with their corresponding headers. The scope attribute on a <th> element explicitly defines directionality: scope="col" associates the header with every data cell in that column; scope="row" associates it with cells in that row.'
      }
    ],
    originalTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #0B0F17;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
      margin: 0;
    }
    .table-container {
      max-width: 650px;
      margin: 0 auto;
      border: 1px solid #1E293B;
      border-radius: 12px;
      overflow: hidden;
      background: #0E131B;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 13px;
    }
    thead {
      background: #121824;
      border-bottom: 2px solid #22D3EE;
    }
    th {
      padding: 14px 16px;
      font-weight: 700;
      color: #22D3EE;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-size: 11px;
    }
    td {
      padding: 12px 16px;
      border-bottom: 1px solid #1A2234;
      color: #CBD5E1;
    }
    tbody tr:hover {
      background: rgba(34, 211, 238, 0.04);
    }
    .banner-cell {
      background: rgba(16, 185, 129, 0.1);
      color: #10B981;
      font-weight: 600;
      text-align: center;
      padding: 10px 16px;
      border-top: 1px solid rgba(16, 185, 129, 0.2);
    }
    .badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      background: rgba(34, 211, 238, 0.15);
      color: #38BDF8;
    }
  </style>
</head>
<body>
  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th scope="col">Asset Name</th>
          <th scope="col">Market Capitalization</th>
          <th scope="col">24h Trading Volume</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><span class="badge">BTC</span> Bitcoin Core</td>
          <td>$1,340,920,000</td>
          <td>$48,120,400</td>
        </tr>
        <tr>
          <td><span class="badge">ETH</span> Ethereum Node</td>
          <td>$412,850,000</td>
          <td>$24,680,100</td>
        </tr>
        <tr>
          <td><span class="badge">SOL</span> Solana Cluster</td>
          <td>$89,450,000</td>
          <td>$12,340,900</td>
        </tr>
        <tr>
          <td colspan="3" class="banner-cell">
            ✓ Verified Real-Time Telemetry Feed Across 3 Verified Markets
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</body>
</html>`,
    erroneousTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #0B0F17;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
      margin: 0;
    }
    .table-container {
      max-width: 650px;
      margin: 0 auto;
      border: 2px solid #EF4444;
      border-radius: 12px;
      overflow: visible;
      background: #0E131B;
      position: relative;
    }
    .error-tag {
      position: absolute;
      top: -12px;
      right: 16px;
      background: #EF4444;
      color: white;
      font-size: 10px;
      font-weight: bold;
      padding: 2px 8px;
      border-radius: 4px;
      text-transform: uppercase;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 13px;
    }
    th, td {
      padding: 12px 16px;
      border: 1px solid #334155;
    }
    .overflow-row td {
      background: rgba(239, 68, 68, 0.15);
      border: 2px dashed #EF4444;
      color: #FCA5A5;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="table-container">
    <div class="error-tag">⚠ Broken Layout: Colspan Overflow Blowout</div>
    <table>
      <tr>
        <th>Asset Name</th>
        <th>Market Capitalization</th>
        <th>24h Trading Volume</th>
      </tr>
      <tr>
        <td>Bitcoin Core</td>
        <td>$1,340,920,000</td>
        <td>$48,120,400</td>
      </tr>
      <tr class="overflow-row">
        <td colspan="4">
          ⚠ ERROR: colspan="4" in a 3-column table forces an extra phantom column blowout!
        </td>
      </tr>
    </table>
  </div>
</body>
</html>`,
    starterCodeWithMistakes: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Asset Table</title>
  <style>
    body {
      background: #0B0F17;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
    }
    .table-container {
      max-width: 650px;
      margin: 0 auto;
      border: 1px solid #1E293B;
      border-radius: 12px;
      overflow: hidden;
      background: #0E131B;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 13px;
    }
    th {
      padding: 14px 16px;
      color: #22D3EE;
      font-size: 11px;
      background: #121824;
      border-bottom: 2px solid #22D3EE;
    }
    td {
      padding: 12px 16px;
      border-bottom: 1px solid #1A2234;
      color: #CBD5E1;
    }
    .banner-cell {
      background: rgba(16, 185, 129, 0.1);
      color: #10B981;
      font-weight: 600;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="table-container">
    <!-- MISTAKE 2: Missing <thead> and <tbody> semantic wrappers -->
    <table>
      <!-- MISTAKE 3: <th> tags are missing scope="col" attribute -->
      <tr>
        <th>Asset Name</th>
        <th>Market Capitalization</th>
        <th>24h Trading Volume</th>
      </tr>
      <tr>
        <td>Bitcoin Core</td>
        <td>$1,340,920,000</td>
        <td>$48,120,400</td>
      </tr>
      <tr>
        <td>Ethereum Node</td>
        <td>$412,850,000</td>
        <td>$24,680,100</td>
      </tr>
      <tr>
        <!-- MISTAKE 1: colspan="4" in a 3-column table spills out of bounds! -->
        <td colspan="4" class="banner-cell">
          Verified Real-Time Telemetry Feed Across 3 Verified Markets
        </td>
      </tr>
    </table>
  </div>
</body>
</html>`
  },
  {
    slug: 'html-forms',
    category: 'html',
    topic: 'forms',
    title: 'HTML Form: Developer Onboarding & Validation Gateway',
    description: 'Fix missing input types, broken label associations, unvalidated constraints, and missing payload attributes in a registration form.',
    badge: 'HTML5 Form Accessibility',
    difficulty: 'Beginner',
    order: 2,
    mistakesChecklist: [
      {
        id: 'form-unlinked-label',
        title: 'Bind Labels to Inputs with for & id Attributes',
        description: 'Labels are orphaned with no for attribute, preventing clicks on labels from focusing the corresponding form controls.',
        hint: 'Add matching for and id attributes to each pair, e.g. <label for="user-email"> and <input id="user-email">.',
        testType: 'regex',
        pattern: '<label[^>]*for\\s*=\\s*["\'][^"\']+["\'][\\s\\S]*?<input[^>]*id\\s*=\\s*["\'][^"\']+["\']'
      },
      {
        id: 'form-missing-types',
        title: 'Assign Dedicated type="email" and type="password"',
        description: 'Email and password fields are using generic type="text", which leaves passwords exposed as plain text and skips browser email validation.',
        hint: 'Update inputs to use type="email" and type="password" with the required attribute.',
        testType: 'regex',
        pattern: 'type\\s*=\\s*["\']email["\'][\\s\\S]*?type\\s*=\\s*["\']password["\']'
      },
      {
        id: 'form-missing-names',
        title: 'Provide Form Control name Attributes for Payload Serialization',
        description: 'Input fields lack name attributes, causing them to be completely ignored when the form is submitted via FormData.',
        hint: 'Add name="email" and name="password" to the respective input elements.',
        testType: 'regex',
        pattern: 'name\\s*=\\s*["\']email["\'][\\s\\S]*?name\\s*=\\s*["\']password["\']'
      }
    ],
    referenceDocs: [
      {
        chunkId: 'html-label-association',
        title: 'Accessible Label Association (for & id Pairing)',
        category: 'HTML Forms',
        keywords: ['label', 'for', 'id', 'accessibility', 'focus'],
        content: 'Screen readers and assistive technologies rely on programmatic label association. When a <label> has a for attribute matching an <input id="...">, clicking the label shifts focus directly to the input, drastically expanding the clickable touch target according to WCAG 2.1 Success Criterion 2.5.5.'
      },
      {
        chunkId: 'html-input-types',
        title: 'HTML5 Semantic Input Types and Constraint Validation',
        category: 'HTML Forms',
        keywords: ['email', 'password', 'validation', 'required', 'input'],
        content: 'Using dedicated input types like type="email" triggers automatic client-side email pattern matching and specialized mobile soft keyboards. Pairing it with the required attribute activates native HTML5 constraint validation (the Constraint Validation API), blocking submission before invalid payloads reach the server.'
      },
      {
        chunkId: 'html-form-serialization',
        title: 'The Form Submission Protocol and the name Attribute',
        category: 'HTML Forms',
        keywords: ['name', 'formdata', 'serialization', 'post', 'payload'],
        content: 'An input element without a name attribute is legally non-submittable per the W3C HTML specification. When a form submits or when new FormData(formElement) is constructed, only controls possessing a valid name attribute are serialized into the request body or URL query parameters.'
      }
    ],
    originalTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #0B0F17;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
      margin: 0;
    }
    .form-card {
      max-width: 440px;
      margin: 0 auto;
      background: #0E131B;
      border: 1px solid #1E293B;
      border-radius: 16px;
      padding: 32px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.6);
    }
    h2 {
      margin: 0 0 8px 0;
      font-size: 20px;
      color: #FFFFFF;
    }
    p {
      color: #94A3B8;
      font-size: 13px;
      margin: 0 0 24px 0;
    }
    .field-group {
      margin-bottom: 20px;
    }
    label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: #38BDF8;
      margin-bottom: 6px;
      cursor: pointer;
    }
    input {
      width: 100%;
      box-sizing: border-box;
      padding: 12px 14px;
      background: #080C12;
      border: 1px solid #1E293B;
      border-radius: 8px;
      color: #FFFFFF;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    input:focus {
      border-color: #22D3EE;
      box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.2);
    }
    button {
      width: 100%;
      padding: 12px;
      border-radius: 8px;
      border: none;
      background: linear-gradient(135deg, #22D3EE 0%, #10B981 100%);
      color: #07090D;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      margin-top: 8px;
    }
  </style>
</head>
<body>
  <div class="form-card">
    <h2>Developer Registration</h2>
    <p>Complete your credentials to access the verified API environment.</p>
    <form action="/api/register" method="POST">
      <div class="field-group">
        <label for="dev-email">Work Email Address</label>
        <input 
          id="dev-email" 
          type="email" 
          name="email" 
          placeholder="developer@company.com" 
          required 
        />
      </div>
      <div class="field-group">
        <label for="dev-password">Master Password</label>
        <input 
          id="dev-password" 
          type="password" 
          name="password" 
          placeholder="••••••••••••" 
          required 
        />
      </div>
      <button type="submit">Complete Registration →</button>
    </form>
  </div>
</body>
</html>`,
    erroneousTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #0B0F17;
      color: #F8FAFC;
      font-family: sans-serif;
      padding: 24px;
    }
    .form-card {
      max-width: 440px;
      margin: 0 auto;
      background: #0E131B;
      border: 2px solid #EF4444;
      border-radius: 16px;
      padding: 32px;
    }
    .error-tag {
      background: #EF4444;
      color: white;
      font-size: 11px;
      font-weight: bold;
      padding: 4px 8px;
      border-radius: 4px;
      margin-bottom: 16px;
    }
    input {
      width: 100%;
      padding: 10px;
      background: #1E293B;
      border: 1px solid #475569;
      color: white;
      margin-bottom: 12px;
    }
  </style>
</head>
<body>
  <div class="form-card">
    <div class="error-tag">⚠ Broken Form: Missing Labels, Types & Names</div>
    <form>
      <!-- Orphan label: click will NOT focus input -->
      <label>Email (Unlinked)</label>
      <input type="text" value="plain-text-unvalidated">
      <label>Password (Insecure Text!)</label>
      <input type="text" value="secret12345_exposed">
    </form>
  </div>
</body>
</html>`,
    starterCodeWithMistakes: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Developer Portal Form</title>
  <style>
    body {
      background: #0B0F17;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
    }
    .form-card {
      max-width: 440px;
      margin: 0 auto;
      background: #0E131B;
      border: 1px solid #1E293B;
      border-radius: 16px;
      padding: 32px;
    }
    .field-group { margin-bottom: 20px; }
    label { display: block; font-size: 12px; font-weight: 600; color: #38BDF8; margin-bottom: 6px; }
    input {
      width: 100%;
      box-sizing: border-box;
      padding: 12px 14px;
      background: #080C12;
      border: 1px solid #1E293B;
      border-radius: 8px;
      color: #FFFFFF;
      font-size: 14px;
    }
    button {
      width: 100%;
      padding: 12px;
      border-radius: 8px;
      border: none;
      background: linear-gradient(135deg, #22D3EE 0%, #10B981 100%);
      color: #07090D;
      font-weight: 700;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="form-card">
    <h2>Developer Registration</h2>
    <form action="/api/register" method="POST">
      <!-- MISTAKE 1 & 3: Label lacks for attribute, input lacks id & name attributes -->
      <div class="field-group">
        <label>Work Email Address</label>
        <!-- MISTAKE 2: type="text" instead of type="email" with required -->
        <input type="text" placeholder="developer@company.com" />
      </div>

      <!-- MISTAKE 1 & 3: Label lacks for attribute, input lacks id & name attributes -->
      <div class="field-group">
        <label>Master Password</label>
        <!-- MISTAKE 2: type="text" instead of type="password" with required -->
        <input type="text" placeholder="••••••••••••" />
      </div>

      <button type="submit">Complete Registration →</button>
    </form>
  </div>
</body>
</html>`
  },
  {
    slug: 'css-transforms',
    category: 'css',
    topic: 'transforms',
    title: 'CSS Transforms: 3D Isometric Card & Perspective Stage',
    description: 'Debug syntax errors, transform origin clipping, and missing 3D perspective depth on an isometric interactive card stack.',
    badge: 'CSS3 3D Transformations',
    difficulty: 'Intermediate',
    order: 3,
    mistakesChecklist: [
      {
        id: 'tf-unitless-translate',
        title: 'Add Required Units to translate() Function',
        description: 'The translate(30, 20) call has unitless numbers, causing browsers to reject the entire transform declaration as invalid syntax.',
        hint: 'CSS translate() requires explicit units like px, rem, or %, e.g. translate(30px, 20px).',
        testType: 'regex',
        pattern: 'translate\\s*\\(\\s*-?\\d+px\\s*,\\s*-?\\d+px\\s*\\)'
      },
      {
        id: 'tf-missing-perspective',
        title: 'Declare perspective on the Parent Stage',
        description: 'The parent container is missing a perspective property, which flattens rotateX and rotateY 3D rotations into distorted 2D skew.',
        hint: 'Add perspective: 1000px (or similar depth value) to .perspective-stage.',
        testType: 'regex',
        pattern: 'perspective\\s*:\\s*\\d+px'
      },
      {
        id: 'tf-broken-origin',
        title: 'Configure transform-style: preserve-3d',
        description: 'The card stack children lose their spatial Z-index because transform-style: preserve-3d is missing.',
        hint: 'Add transform-style: preserve-3d to the rotating card element so child layers maintain their 3D coordinate space.',
        testType: 'regex',
        pattern: 'transform-style\\s*:\\s*preserve-3d'
      }
    ],
    referenceDocs: [
      {
        chunkId: 'css-transform-syntax',
        title: 'CSS Transform Function Syntax and Unit Constraints',
        category: 'CSS Transforms',
        keywords: ['transform', 'translate', 'rotate', 'units', 'px'],
        content: 'Unlike the unitless 0 value permitted in margin or padding, CSS transform translation functions (translate, translateX, translateY, translate3d) strictly mandate explicit length units (e.g. px, em, rem) or percentages. Omitting units causes the CSS parser to invalidate the entire declaration, resulting in zero transform being applied.'
      },
      {
        chunkId: 'css-3d-perspective',
        title: '3D Coordinate Systems & The perspective Property',
        category: 'CSS Transforms',
        keywords: ['perspective', 'rotateX', 'rotateY', 'depth', 'vanishing point'],
        content: 'To render elements with realistic 3D foreshortening, the ancestor element must declare perspective: [length]. Perspective defines the distance between the Z=0 plane and the viewer eye. Without perspective, rotations along the X and Y axes undergo orthographic projection, losing all visual depth.'
      },
      {
        chunkId: 'css-preserve-3d',
        title: 'Nested 3D Contexts with transform-style: preserve-3d',
        category: 'CSS Transforms',
        keywords: ['preserve-3d', 'transform-style', 'stacking', 'z-axis'],
        content: 'By default, elements are flattened into a 2D plane (transform-style: flat). When building layered 3D card assemblies or multi-layer scenes, setting transform-style: preserve-3d instructs the browser to calculate depth intersections across the Z-axis for all child elements.'
      }
    ],
    originalTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #07090D;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    .perspective-stage {
      perspective: 1000px;
    }
    .card-3d {
      width: 320px;
      height: 200px;
      background: linear-gradient(135deg, #0E131B 0%, #161F2E 100%);
      border: 1px solid rgba(34, 211, 238, 0.4);
      border-radius: 16px;
      padding: 24px;
      transform-style: preserve-3d;
      transform: rotateX(16deg) rotateY(-18deg) translate(20px, -10px);
      box-shadow: 0 25px 50px -12px rgba(34, 211, 238, 0.25);
      transition: transform 0.4s ease, box-shadow 0.4s ease;
    }
    .card-3d:hover {
      transform: rotateX(8deg) rotateY(-8deg) translate(20px, -20px) scale(1.05);
      box-shadow: 0 35px 60px -15px rgba(34, 211, 238, 0.4);
    }
    .chip {
      transform: translateZ(30px);
      display: inline-block;
      padding: 4px 10px;
      border-radius: 6px;
      background: rgba(34, 211, 238, 0.15);
      color: #22D3EE;
      font-size: 11px;
      font-weight: 700;
      border: 1px solid rgba(34, 211, 238, 0.3);
    }
    h3 {
      transform: translateZ(25px);
      margin: 16px 0 8px 0;
      color: #FFFFFF;
      font-size: 18px;
    }
    p {
      transform: translateZ(20px);
      color: #94A3B8;
      font-size: 12px;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="perspective-stage">
    <div class="card-3d">
      <span class="chip">3D SPATIAL ENGINE</span>
      <h3>Isometric Transform Node</h3>
      <p>True 3D depth with perspective foreshortening and preserve-3d child layer coordinates.</p>
    </div>
  </div>
</body>
</html>`,
    erroneousTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #07090D;
      color: #F8FAFC;
      font-family: sans-serif;
      padding: 40px;
    }
    .broken-card {
      width: 320px;
      height: 200px;
      background: #1E293B;
      border: 2px dashed #EF4444;
      padding: 24px;
      /* MISTAKE: unitless translate and missing perspective cause zero depth */
      transform: rotateX(25deg) rotateY(-25deg);
    }
    .error-label {
      color: #EF4444;
      font-weight: bold;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="broken-card">
    <div class="error-label">⚠ Flat Distortion Error</div>
    <p>Without perspective and preserve-3d, rotations collapse into flat 2D skews without spatial depth.</p>
  </div>
</body>
</html>`,
    starterCodeWithMistakes: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>3D Transform Practice</title>
  <style>
    body {
      background: #07090D;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    /* MISTAKE 2: Parent is missing perspective property (e.g. perspective: 1000px) */
    .perspective-stage {
      /* perspective needed here */
    }
    .card-3d {
      width: 320px;
      height: 200px;
      background: linear-gradient(135deg, #0E131B 0%, #161F2E 100%);
      border: 1px solid rgba(34, 211, 238, 0.4);
      border-radius: 16px;
      padding: 24px;
      /* MISTAKE 3: Missing transform-style: preserve-3d */

      /* MISTAKE 1: Unitless translate(20, -10) is rejected by browser CSS engines! */
      transform: rotateX(16deg) rotateY(-18deg) translate(20, -10);
    }
    .chip {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 6px;
      background: rgba(34, 211, 238, 0.15);
      color: #22D3EE;
      font-size: 11px;
    }
    h3 { margin: 16px 0 8px 0; color: #FFFFFF; font-size: 18px; }
    p { color: #94A3B8; font-size: 12px; }
  </style>
</head>
<body>
  <div class="perspective-stage">
    <div class="card-3d">
      <span class="chip">3D SPATIAL ENGINE</span>
      <h3>Isometric Transform Node</h3>
      <p>Fix unitless translate, add perspective, and preserve 3D coordinate space.</p>
    </div>
  </div>
</body>
</html>`
  },
  {
    slug: 'css-flexbox',
    category: 'css',
    topic: 'flex',
    title: 'CSS Flexbox: Responsive Header Bar & Ellipsis Safeguard',
    description: 'Resolve text truncation clipping, axis alignment conflict, and rigid flex-shrink overflow on a responsive navigation bar.',
    badge: 'Flexbox Layout Mechanics',
    difficulty: 'Intermediate',
    order: 4,
    mistakesChecklist: [
      {
        id: 'flex-min-width-zero',
        title: 'Apply min-width: 0 on Flex Item with Ellipsis',
        description: 'By default, flex items have min-width: auto. Without min-width: 0, text truncation fails and forces the container to blow out horizontally.',
        hint: 'Add min-width: 0 to the flex item holding the user email title to allow text-overflow: ellipsis to engage.',
        testType: 'regex',
        pattern: 'min-width\\s*:\\s*0'
      },
      {
        id: 'flex-axis-alignment',
        title: 'Align Main Axis with justify-content: space-between',
        description: 'The navbar is using justify-content: center, which clumps the brand logo, search bar, and action buttons together in the middle.',
        hint: 'Change justify-content to space-between to evenly distribute items along the main axis.',
        testType: 'regex',
        pattern: 'justify-content\\s*:\\s*space-between'
      },
      {
        id: 'flex-wrap-responsive',
        title: 'Enable Flex Wrapping for Responsive Adaptation',
        description: 'Action chips become clipped on narrower viewports because flex-wrap: wrap is missing from the actions container.',
        hint: 'Add flex-wrap: wrap (or flex-shrink: 1) so secondary buttons gracefully wrap when container space contracts.',
        testType: 'regex',
        pattern: 'flex-wrap\\s*:\\s*wrap'
      }
    ],
    referenceDocs: [
      {
        chunkId: 'flexbox-min-width',
        title: 'The min-width: auto Trap & Flex Text Truncation',
        category: 'CSS Flexbox',
        keywords: ['min-width', 'ellipsis', 'overflow', 'truncate', 'flex child'],
        content: 'Per the CSS Flexible Box Layout spec, flex items have a default min-width: auto (rather than 0). This causes a flex child to never shrink below the width of its content. When a flex item contains long unbroken text (like an email address), white-space: nowrap causes the item to blow out the entire container. Setting min-width: 0 explicitly overrides this, allowing text-overflow: ellipsis to work properly.'
      },
      {
        chunkId: 'flexbox-axes-alignment',
        title: 'Main Axis (justify-content) vs Cross Axis (align-items)',
        category: 'CSS Flexbox',
        keywords: ['justify-content', 'align-items', 'main axis', 'cross axis'],
        content: 'In row-direction flex containers, justify-content governs spacing along the horizontal main axis, while align-items controls vertical placement along the cross axis. justify-content: space-between pins the first child to the leading edge and the last child to the trailing edge, distributing remaining space evenly between interior elements.'
      },
      {
        chunkId: 'flexbox-wrapping',
        title: 'Flex Wrap Rules and Overflow Prevention',
        category: 'CSS Flexbox',
        keywords: ['flex-wrap', 'wrap', 'flex-shrink', 'responsive', 'clipping'],
        content: 'By default, flex-wrap is nowrap. If the cumulative flex-basis of items exceeds the container width and flex-shrink is constrained, items will violate the container boundaries and cause horizontal overflow. Setting flex-wrap: wrap creates a multi-line flex container that breaks items across rows dynamically.'
      }
    ],
    originalTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #07090D;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
      margin: 0;
    }
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #0E131B;
      border: 1px solid #1E293B;
      border-radius: 14px;
      padding: 12px 20px;
      max-width: 780px;
      margin: 0 auto;
      gap: 16px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      color: #22D3EE;
      flex-shrink: 0;
    }
    .user-profile {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0; /* CRITICAL: Enables clean text truncation */
      flex: 1;
    }
    .user-info {
      min-width: 0;
    }
    .user-name {
      font-size: 13px;
      font-weight: 600;
      color: #FFFFFF;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .user-email {
      font-size: 11px;
      color: #64748B;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap; /* CRITICAL: Responsive wrap */
      flex-shrink: 0;
    }
    .btn {
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid #1E293B;
      background: #121824;
      color: #CBD5E1;
    }
    .btn-primary {
      background: #10B981;
      color: #07090D;
      border: none;
    }
  </style>
</head>
<body>
  <nav class="navbar">
    <div class="brand">
      <span>&lt;/&gt;</span> CodeSpot
    </div>

    <div class="user-profile">
      <div class="user-info">
        <div class="user-name">Lavanya Nethala (Staff Frontend Engineer)</div>
        <div class="user-email">lavanyanethala73_enterprise_verified_domain_account@platform.dev</div>
      </div>
    </div>

    <div class="actions">
      <button class="btn">Settings</button>
      <button class="btn btn-primary">Publish</button>
    </div>
  </nav>
</body>
</html>`,
    erroneousTemplateCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background: #07090D;
      color: #F8FAFC;
      font-family: sans-serif;
      padding: 24px;
    }
    .navbar {
      display: flex;
      justify-content: center; /* MISTAKE: bunches everything in center */
      background: #0E131B;
      border: 2px solid #EF4444;
      padding: 12px;
      max-width: 600px;
      overflow: hidden;
    }
    .long-text {
      white-space: nowrap;
      /* MISTAKE: missing min-width: 0 causes text to push buttons off-screen! */
    }
  </style>
</head>
<body>
  <div class="navbar">
    <div>Logo</div>
    <div class="long-text">lavanyanethala73_extremely_long_unbroken_email_blowing_out_the_flex_axis@domain.com</div>
    <button>Action (Clipped Off!)</button>
  </div>
</body>
</html>`,
    starterCodeWithMistakes: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Flexbox Navbar Practice</title>
  <style>
    body {
      background: #07090D;
      color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
    }
    .navbar {
      display: flex;
      /* MISTAKE 2: justify-content: center bunches all elements in the center! */
      justify-content: center;
      align-items: center;
      background: #0E131B;
      border: 1px solid #1E293B;
      border-radius: 14px;
      padding: 12px 20px;
      max-width: 780px;
      margin: 0 auto;
      gap: 16px;
    }
    .brand {
      color: #22D3EE;
      font-weight: 700;
      flex-shrink: 0;
    }
    .user-profile {
      display: flex;
      align-items: center;
      /* MISTAKE 1: Missing min-width: 0 causes flex item to blow out container width! */
      flex: 1;
    }
    .user-info {
      /* min-width: 0 needed to allow text-overflow: ellipsis */
    }
    .user-email {
      font-size: 11px;
      color: #64748B;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .actions {
      display: flex;
      align-items: center;
      gap: 8px;
      /* MISTAKE 3: Missing flex-wrap: wrap causes action buttons to clip off-screen */
      flex-shrink: 0;
    }
    .btn {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid #1E293B;
      background: #121824;
      color: #CBD5E1;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <nav class="navbar">
    <div class="brand">&lt;/&gt; CodeSpot</div>
    <div class="user-profile">
      <div class="user-info">
        <div class="user-email">lavanyanethala73_enterprise_verified_domain_account@platform.dev</div>
      </div>
    </div>
    <div class="actions">
      <button class="btn">Settings</button>
      <button class="btn">Publish</button>
    </div>
  </nav>
</body>
</html>`
  }
];

export async function seedTopics() {
  try {
    if (isMongoLive) {
      const count = await TopicModule.countDocuments();
      if (count === 0) {
        console.log('[Seed] Seeding MongoDB database lavanyanethala73_db_user with 4 core topics...');
        await TopicModule.insertMany(INITIAL_TOPICS);
        console.log('[Seed] 4 topics successfully seeded to MongoDB.');
      } else {
        console.log(`[Seed] MongoDB already contains ${count} topic modules.`);
      }
    } else {
      const existing = FileStore.getTopics();
      if (!existing || existing.length === 0) {
        console.log('[Seed] Seeding local file store with 4 core topics...');
        INITIAL_TOPICS.forEach(t => FileStore.saveTopic(t));
        console.log('[Seed] 4 topics successfully seeded to local store.');
      }
    }
  } catch (err) {
    console.error('[Seed] Error seeding topics:', err.message);
  }
}
