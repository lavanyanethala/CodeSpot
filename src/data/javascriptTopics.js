// ============================================================================
// 8 DEDICATED JAVASCRIPT ES6+ & DOM MANIPULATION SUBTOPICS (34 to 41)
// Category: 'JavaScript' | Allowed Frameworks: ['inline']
// Standards: Zero spelling typos; authentic interview syntax & DOM logic bugs.
// ============================================================================

export const JAVASCRIPT_TOPICS = [
  {
    id: 34,
    title: "34. JavaScript DOM Selection & Text Content",
    category: "JavaScript",
    description: "Element selection with getElementById & querySelector, modifying textContent and dataset properties dynamically.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.3); }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; background: rgba(56,189,248,0.15); color: #38bdf8; margin-bottom: 12px; }
    h2 { font-size: 18px; margin: 0 0 8px 0; color: #ffffff; }
    p { font-size: 13px; color: #94a3b8; line-height: 1.5; margin: 0 0 16px 0; }
    .status { font-size: 12px; font-weight: 600; color: #10b981; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge" id="category-badge">JavaScript DOM</span>
    <h2 id="card-title">Cloud Deployment Active</h2>
    <p id="card-desc">Production server cluster operational with zero latency spikes.</p>
    <div class="status" id="status-indicator">● Status: Healthy</div>
  </div>
  <script>
    const badge = document.getElementById('category-badge');
    const title = document.querySelector('#card-title');
    const status = document.getElementById('status-indicator');
    
    badge.textContent = "Production Pipeline";
    title.textContent = "Cluster Node 01 Online";
    status.textContent = "● Status: Verified Active";
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.3); }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; background: rgba(56,189,248,0.15); color: #38bdf8; margin-bottom: 12px; }
    h2 { font-size: 18px; margin: 0 0 8px 0; color: #ffffff; }
    p { font-size: 13px; color: #94a3b8; line-height: 1.5; margin: 0 0 16px 0; }
    .status { font-size: 12px; font-weight: 600; color: #10b981; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge" id="category-badge">JavaScript DOM</span>
    <h2 id="card-title">Cloud Deployment Active</h2>
    <p id="card-desc">Production server cluster operational with zero latency spikes.</p>
    <div class="status" id="status-indicator">● Status: Healthy</div>
  </div>
  <script>
    const badge = document.getElementByID('category-badge');
    const title = document.querySelector('card-title');
    const status = document.getElementById('status-indicator');
    
    badge.textContent = "Production Pipeline";
    title.textContent = "Cluster Node 01 Online";
    status.textContent = "● Status: Verified Active";
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t34_s1",
              line: 23,
              faultyPattern: "document.getElementByID",
              fixedReplacement: "document.getElementById",
              title: "DOM Method Case Sensitivity",
              description: "The standard DOM selector method is 'getElementById' with a lowercase 'd'.",
              hint: "Change 'getElementByID' to 'getElementById'.",
              type: "syntax"
            },
            {
              id: "t34_s2",
              line: 24,
              faultyPattern: "querySelector('card-title')",
              fixedReplacement: "querySelector('#card-title')",
              title: "Missing ID Hash in querySelector",
              description: "querySelector requires CSS selector syntax; IDs must be prefixed with '#'.",
              hint: "Prefix 'card-title' with '#' e.g. '#card-title'.",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .dashboard { max-width: 460px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 22px; }
    .metric-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 14px; }
    .metric-box { background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 14px; }
    .metric-val { font-size: 22px; font-weight: 800; color: #38bdf8; }
    .metric-lbl { font-size: 11px; color: #94a3b8; text-transform: uppercase; margin-top: 4px; }
    .status-pill { font-size: 11px; padding: 3px 8px; border-radius: 12px; background: #10b98120; color: #10b981; }
  </style>
</head>
<body>
  <div class="dashboard">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <h3 style="margin: 0; font-size: 16px;">Analytics Engine</h3>
      <span class="status-pill" id="sync-status">Synced</span>
    </div>
    <div class="metric-grid">
      <div class="metric-box">
        <div class="metric-val" id="metric-tps">1,420</div>
        <div class="metric-lbl">Requests / Sec</div>
      </div>
      <div class="metric-box">
        <div class="metric-val" id="metric-uptime">99.98%</div>
        <div class="metric-lbl">Cluster Uptime</div>
      </div>
    </div>
  </div>
  <script>
    const tpsElement = document.querySelector('#metric-tps');
    const uptimeElement = document.querySelector('#metric-uptime');
    const statusElement = document.querySelector('#sync-status');

    tpsElement.textContent = "2,840";
    uptimeElement.textContent = "99.99%";
    statusElement.style.color = "#38bdf8";
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .dashboard { max-width: 460px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 22px; }
    .metric-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 14px; }
    .metric-box { background: #0f172a; border: 1px solid #1e293b; border-radius: 8px; padding: 14px; }
    .metric-val { font-size: 22px; font-weight: 800; color: #38bdf8; }
    .metric-lbl { font-size: 11px; color: #94a3b8; text-transform: uppercase; margin-top: 4px; }
    .status-pill { font-size: 11px; padding: 3px 8px; border-radius: 12px; background: #10b98120; color: #10b981; }
  </style>
</head>
<body>
  <div class="dashboard">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <h3 style="margin: 0; font-size: 16px;">Analytics Engine</h3>
      <span class="status-pill" id="sync-status">Synced</span>
    </div>
    <div class="metric-grid">
      <div class="metric-box">
        <div class="metric-val" id="metric-tps">1,420</div>
        <div class="metric-lbl">Requests / Sec</div>
      </div>
      <div class="metric-box">
        <div class="metric-val" id="metric-uptime">99.98%</div>
        <div class="metric-lbl">Cluster Uptime</div>
      </div>
    </div>
  </div>
  <script>
    const tpsElement = document.querySelectorAll('#metric-tps');
    const uptimeElement = document.querySelector('#metric-uptime');
    const statusElement = document.querySelector('#sync-status');

    tpsElement.textContent = "2,840";
    uptimeElement.text = "99.99%";
    statusElement.style.color = "#38bdf8";
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t34_m1",
              line: 30,
              faultyPattern: "document.querySelectorAll('#metric-tps')",
              fixedReplacement: "document.querySelector('#metric-tps')",
              title: "Single Element Query Method",
              description: "querySelectorAll returns a NodeList collection rather than a single DOM node. Use querySelector for single element targeting.",
              hint: "Use 'document.querySelector' instead of 'document.querySelectorAll'.",
              type: "syntax"
            },
            {
              id: "t34_m2",
              line: 35,
              faultyPattern: "uptimeElement.text = ",
              fixedReplacement: "uptimeElement.textContent = ",
              title: "Element Text Content Property",
              description: "DOM elements use 'textContent' (or 'innerText'), not '.text', to set plain text values.",
              hint: "Change 'uptimeElement.text' to 'uptimeElement.textContent'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .catalog { max-width: 480px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 16px; padding: 24px; }
    .tag-row { display: flex; gap: 8px; margin-top: 16px; flex-wrap: wrap; }
    .tech-tag { padding: 4px 12px; border-radius: 6px; font-size: 11px; font-weight: 600; background: #1e293b; color: #94a3b8; border: 1px solid #334155; }
    .tech-tag.active { background: #38bdf815; color: #38bdf8; border-color: #38bdf840; }
  </style>
</head>
<body>
  <div class="catalog">
    <h3 id="headline">Engineering Stack</h3>
    <div class="tag-row">
      <span class="tech-tag" data-lang="ts">TypeScript</span>
      <span class="tech-tag" data-lang="react">React</span>
      <span class="tech-tag" data-lang="node">Node.js</span>
    </div>
  </div>
  <script>
    const headline = document.querySelector('#headline');
    const tags = document.querySelectorAll('.tech-tag');

    headline.textContent = "Production Frontend Architecture";
    tags.forEach(tag => {
      tag.classList.add('active');
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .catalog { max-width: 480px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 16px; padding: 24px; }
    .tag-row { display: flex; gap: 8px; margin-top: 16px; flex-wrap: wrap; }
    .tech-tag { padding: 4px 12px; border-radius: 6px; font-size: 11px; font-weight: 600; background: #1e293b; color: #94a3b8; border: 1px solid #334155; }
    .tech-tag.active { background: #38bdf815; color: #38bdf8; border-color: #38bdf840; }
  </style>
</head>
<body>
  <div class="catalog">
    <h3 id="headline">Engineering Stack</h3>
    <div class="tag-row">
      <span class="tech-tag" data-lang="ts">TypeScript</span>
      <span class="tech-tag" data-lang="react">React</span>
      <span class="tech-tag" data-lang="node">Node.js</span>
    </div>
  </div>
  <script>
    const headline = document.querySelector('#headline');
    const tags = document.querySelectorAll('.tech-tag');

    headline.textContent = "Production Frontend Architecture";
    tags.forEach(tag => {
      tag.classList.push('active');
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t34_h1",
              line: 25,
              faultyPattern: "tag.classList.push('active');",
              fixedReplacement: "tag.classList.add('active');",
              title: "DOMTokenList Class Manipulation Method",
              description: "DOM elements have a 'classList' DOMTokenList which provides '.add()', not Array '.push()'.",
              hint: "Use 'tag.classList.add('active');' instead of '.push()'.",
              type: "syntax"
            }
          ]
        }
      }
    }
  },
  {
    id: 35,
    title: "35. JavaScript Event Listeners & Click Handlers",
    category: "JavaScript",
    description: "Adding click event listeners with addEventListener, event propagation, and preventing inline event handlers.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 400px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; text-align: center; }
    .counter { font-size: 32px; font-weight: 800; color: #38bdf8; margin: 12px 0; }
    .btn { background: #0284c7; color: #ffffff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background 0.2s; }
    .btn:hover { background: #0369a1; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 16px;">Telemetry Ping Counter</h3>
    <div class="counter" id="count-display">0</div>
    <button class="btn" id="ping-btn">Trigger Ping</button>
  </div>
  <script>
    let count = 0;
    const btn = document.getElementById('ping-btn');
    const display = document.getElementById('count-display');

    btn.addEventListener('click', () => {
      count++;
      display.textContent = count;
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 400px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; text-align: center; }
    .counter { font-size: 32px; font-weight: 800; color: #38bdf8; margin: 12px 0; }
    .btn { background: #0284c7; color: #ffffff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background 0.2s; }
    .btn:hover { background: #0369a1; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 16px;">Telemetry Ping Counter</h3>
    <div class="counter" id="count-display">0</div>
    <button class="btn" id="ping-btn">Trigger Ping</button>
  </div>
  <script>
    let count = 0;
    const btn = document.getElementById('ping-btn');
    const display = document.getElementById('count-display');

    btn.addEventListener('onclick', () => {
      count++;
      display.textContent = count;
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t35_s1",
              line: 23,
              faultyPattern: "addEventListener('onclick',",
              fixedReplacement: "addEventListener('click',",
              title: "Standard Event Listener Name",
              description: "The event name for addEventListener is 'click', without the 'on' prefix used in inline HTML attributes.",
              hint: "Change 'onclick' to 'click'.",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .alert-box { display: none; margin-top: 14px; padding: 12px; border-radius: 8px; background: rgba(56,189,248,0.15); border: 1px solid rgba(56,189,248,0.3); color: #38bdf8; font-size: 13px; }
    .alert-box.visible { display: block; }
    .btn-toggle { background: #3b82f6; color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 12px 0;">Security Diagnostics</h3>
    <button class="btn-toggle" id="toggle-diag-btn">Toggle Diagnostic Log</button>
    <div class="alert-box" id="diag-alert">
      ✓ All 12 firewall rules validated with 0 packet drops.
    </div>
  </div>
  <script>
    const toggleBtn = document.getElementById('toggle-diag-btn');
    const alertBox = document.getElementById('diag-alert');

    toggleBtn.addEventListener('click', function(e) {
      alertBox.classList.toggle('visible');
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .alert-box { display: none; margin-top: 14px; padding: 12px; border-radius: 8px; background: rgba(56,189,248,0.15); border: 1px solid rgba(56,189,248,0.3); color: #38bdf8; font-size: 13px; }
    .alert-box.visible { display: block; }
    .btn-toggle { background: #3b82f6; color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 12px 0;">Security Diagnostics</h3>
    <button class="btn-toggle" id="toggle-diag-btn">Toggle Diagnostic Log</button>
    <div class="alert-box" id="diag-alert">
      ✓ All 12 firewall rules validated with 0 packet drops.
    </div>
  </div>
  <script>
    const toggleBtn = document.getElementById('toggle-diag-btn');
    const alertBox = document.getElementById('diag-alert');

    toggleBtn.attachEvent('click', function(e) {
      alertBox.className.toggle('visible');
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t35_m1",
              line: 23,
              faultyPattern: "toggleBtn.attachEvent('click',",
              fixedReplacement: "toggleBtn.addEventListener('click',",
              title: "Standard W3C Event Listener Method",
              description: "Modern JavaScript uses 'addEventListener', not the obsolete Internet Explorer method 'attachEvent'.",
              hint: "Use 'addEventListener' instead of 'attachEvent'.",
              type: "syntax"
            },
            {
              id: "t35_m2",
              line: 24,
              faultyPattern: "alertBox.className.toggle('visible');",
              fixedReplacement: "alertBox.classList.toggle('visible');",
              title: "Class List Toggle Method",
              description: "The '.toggle()' method is a member of the 'classList' DOMTokenList, not the raw 'className' string.",
              hint: "Change 'alertBox.className.toggle' to 'alertBox.classList.toggle'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b0f19; color: #f8fafc; padding: 24px; margin: 0; }
    .nav-bar { max-width: 480px; margin: 0 auto; background: #1a2234; border: 1px solid #28354f; border-radius: 12px; padding: 8px; display: flex; gap: 8px; }
    .nav-btn { flex: 1; padding: 8px 12px; border-radius: 8px; border: none; background: transparent; color: #94a3b8; font-weight: 600; cursor: pointer; }
    .nav-btn.active { background: #38bdf8; color: #0b0f19; }
    .active-view { max-width: 480px; margin: 16px auto 0; text-align: center; font-size: 13px; color: #38bdf8; }
  </style>
</head>
<body>
  <div class="nav-bar" id="nav-container">
    <button class="nav-btn active" data-tab="overview">Overview</button>
    <button class="nav-btn" data-tab="logs">Logs</button>
    <button class="nav-btn" data-tab="metrics">Metrics</button>
  </div>
  <div class="active-view" id="view-indicator">Current View: Overview</div>
  <script>
    const container = document.getElementById('nav-container');
    const indicator = document.getElementById('view-indicator');

    container.addEventListener('click', (e) => {
      const button = e.target.closest('.nav-btn');
      if (!button) return;

      container.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      indicator.textContent = "Current View: " + button.dataset.tab;
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b0f19; color: #f8fafc; padding: 24px; margin: 0; }
    .nav-bar { max-width: 480px; margin: 0 auto; background: #1a2234; border: 1px solid #28354f; border-radius: 12px; padding: 8px; display: flex; gap: 8px; }
    .nav-btn { flex: 1; padding: 8px 12px; border-radius: 8px; border: none; background: transparent; color: #94a3b8; font-weight: 600; cursor: pointer; }
    .nav-btn.active { background: #38bdf8; color: #0b0f19; }
    .active-view { max-width: 480px; margin: 16px auto 0; text-align: center; font-size: 13px; color: #38bdf8; }
  </style>
</head>
<body>
  <div class="nav-bar" id="nav-container">
    <button class="nav-btn active" data-tab="overview">Overview</button>
    <button class="nav-btn" data-tab="logs">Logs</button>
    <button class="nav-btn" data-tab="metrics">Metrics</button>
  </div>
  <div class="active-view" id="view-indicator">Current View: Overview</div>
  <script>
    const container = document.getElementById('nav-container');
    const indicator = document.getElementById('view-indicator');

    container.addEventListener('click', (e) => {
      const button = e.target.closest('.nav-btn');
      if (!button) return;

      container.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      indicator.textContent = "Current View: " + button.data.tab;
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t35_h1",
              line: 28,
              faultyPattern: "button.data.tab",
              fixedReplacement: "button.dataset.tab",
              title: "HTML5 Data Attributes API",
              description: "HTML5 data-* attributes are accessed via the 'dataset' property, not 'data'.",
              hint: "Use 'button.dataset.tab' instead of 'button.data.tab'.",
              type: "syntax"
            }
          ]
        }
      }
    }
  },
  {
    id: 36,
    title: "36. JavaScript Element Creation & Dynamic Lists",
    category: "JavaScript",
    description: "Creating DOM elements with createElement, appending nodes with appendChild, and manipulating element trees.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    ul { list-style: none; padding: 0; margin: 12px 0 0 0; }
    li { background: #0f172a; padding: 8px 12px; border-radius: 6px; margin-bottom: 6px; font-size: 13px; display: flex; align-items: center; justify-content: space-between; }
    .btn-add { background: #10b981; color: white; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <h3 style="margin: 0; font-size: 15px;">Active Services</h3>
      <button class="btn-add" id="add-btn">+ Add Service</button>
    </div>
    <ul id="service-list">
      <li><span>API Gateway</span><span style="color: #10b981;">Online</span></li>
    </ul>
  </div>
  <script>
    const list = document.getElementById('service-list');
    const newService = document.createElement('li');
    newService.innerHTML = '<span>Auth Microservice</span><span style="color: #10b981;">Online</span>';
    list.appendChild(newService);
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    ul { list-style: none; padding: 0; margin: 12px 0 0 0; }
    li { background: #0f172a; padding: 8px 12px; border-radius: 6px; margin-bottom: 6px; font-size: 13px; display: flex; align-items: center; justify-content: space-between; }
    .btn-add { background: #10b981; color: white; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <h3 style="margin: 0; font-size: 15px;">Active Services</h3>
      <button class="btn-add" id="add-btn">+ Add Service</button>
    </div>
    <ul id="service-list">
      <li><span>API Gateway</span><span style="color: #10b981;">Online</span></li>
    </ul>
  </div>
  <script>
    const list = document.getElementById('service-list');
    const newService = document.createElement('<li/>');
    newService.innerHTML = '<span>Auth Microservice</span><span style="color: #10b981;">Online</span>';
    list.appendChild(newService);
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t36_s1",
              line: 22,
              faultyPattern: "document.createElement('<li/>')",
              fixedReplacement: "document.createElement('li')",
              title: "createElement Tag Name Syntax",
              description: "document.createElement expects a plain tag name string (e.g. 'li'), not HTML angle brackets or self-closing syntax.",
              hint: "Use 'document.createElement('li')'.",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .container { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .badge-wrap { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
    .badge { padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; background: #0f172a; border: 1px solid #334155; color: #38bdf8; }
  </style>
</head>
<body>
  <div class="container">
    <h3 style="margin: 0; font-size: 15px;">Assigned Microservices</h3>
    <div class="badge-wrap" id="badge-container"></div>
  </div>
  <script>
    const container = document.getElementById('badge-container');
    const services = ['Redis Cache', 'Kafka Broker', 'PostgreSQL'];

    services.forEach(name => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = name;
      container.appendChild(badge);
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .container { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .badge-wrap { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
    .badge { padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; background: #0f172a; border: 1px solid #334155; color: #38bdf8; }
  </style>
</head>
<body>
  <div class="container">
    <h3 style="margin: 0; font-size: 15px;">Assigned Microservices</h3>
    <div class="badge-wrap" id="badge-container"></div>
  </div>
  <script>
    const container = document.getElementById('badge-container');
    const services = ['Redis Cache', 'Kafka Broker', 'PostgreSQL'];

    services.forEach(name => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = name;
      container.appendNode(badge);
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t36_m1",
              line: 23,
              faultyPattern: "container.appendNode(badge);",
              fixedReplacement: "container.appendChild(badge);",
              title: "DOM Node Appending Method",
              description: "Standard DOM methods are '.appendChild(node)' or '.append(node)', not 'appendNode'.",
              hint: "Change 'appendNode' to 'appendChild'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .shell { max-width: 460px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 20px; }
    .item-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #0c1422; border: 1px solid #1a263a; border-radius: 8px; margin-top: 8px; }
    .del-btn { background: #ef444420; color: #ef4444; border: 1px solid #ef444440; border-radius: 6px; padding: 4px 8px; font-size: 11px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="shell">
    <h3 style="margin: 0; font-size: 15px;">Deployment Tasks</h3>
    <div id="tasks-container"></div>
  </div>
  <script>
    const container = document.getElementById('tasks-container');
    const tasks = [
      { id: 1, title: 'Compile WebAssembly Bundle' },
      { id: 2, title: 'Run Integration Tests' }
    ];

    tasks.forEach(task => {
      const row = document.createElement('div');
      row.className = 'item-row';
      
      const span = document.createElement('span');
      span.textContent = task.title;
      
      const btn = document.createElement('button');
      btn.className = 'del-btn';
      btn.textContent = 'Remove';
      btn.addEventListener('click', () => row.remove());

      row.appendChild(span);
      row.appendChild(btn);
      container.appendChild(row);
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .shell { max-width: 460px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 20px; }
    .item-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #0c1422; border: 1px solid #1a263a; border-radius: 8px; margin-top: 8px; }
    .del-btn { background: #ef444420; color: #ef4444; border: 1px solid #ef444440; border-radius: 6px; padding: 4px 8px; font-size: 11px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="shell">
    <h3 style="margin: 0; font-size: 15px;">Deployment Tasks</h3>
    <div id="tasks-container"></div>
  </div>
  <script>
    const container = document.getElementById('tasks-container');
    const tasks = [
      { id: 1, title: 'Compile WebAssembly Bundle' },
      { id: 2, title: 'Run Integration Tests' }
    ];

    tasks.forEach(task => {
      const row = document.createElement('div');
      row.className = 'item-row';
      
      const span = document.createElement('span');
      span.textContent = task.title;
      
      const btn = document.createElement('button');
      btn.className = 'del-btn';
      btn.textContent = 'Remove';
      btn.addEventListener('click', () => row.delete());

      row.appendChild(span);
      row.appendChild(btn);
      container.appendChild(row);
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t36_h1",
              line: 32,
              faultyPattern: "row.delete()",
              fixedReplacement: "row.remove()",
              title: "DOM Node Removal Method",
              description: "To remove an element from the DOM tree, use the standard '.remove()' method, not '.delete()'.",
              hint: "Use 'row.remove()'.",
              type: "syntax"
            }
          ]
        }
      }
    }
  },
  {
    id: 37,
    title: "37. JavaScript Form Input & Event Prevention",
    category: "JavaScript",
    description: "Handling submit events, event.preventDefault(), reading input values, and client-side validation logic.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 400px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    input { width: 100%; box-sizing: border-box; padding: 8px 12px; background: #0f172a; border: 1px solid #334155; border-radius: 6px; color: #fff; margin-bottom: 12px; }
    button { width: 100%; padding: 8px; background: #0284c7; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
    .msg { margin-top: 10px; font-size: 13px; color: #10b981; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 12px 0; font-size: 16px;">Subscriber Channel</h3>
    <form id="subscribe-form">
      <input type="email" id="email-input" value="engineer@dev.io">
      <button type="submit">Confirm Subscription</button>
      <div class="msg" id="feedback"></div>
    </form>
  </div>
  <script>
    const form = document.getElementById('subscribe-form');
    const input = document.getElementById('email-input');
    const feedback = document.getElementById('feedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.textContent = "Verified: " + input.value;
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 400px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    input { width: 100%; box-sizing: border-box; padding: 8px 12px; background: #0f172a; border: 1px solid #334155; border-radius: 6px; color: #fff; margin-bottom: 12px; }
    button { width: 100%; padding: 8px; background: #0284c7; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
    .msg { margin-top: 10px; font-size: 13px; color: #10b981; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 12px 0; font-size: 16px;">Subscriber Channel</h3>
    <form id="subscribe-form">
      <input type="email" id="email-input" value="engineer@dev.io">
      <button type="submit">Confirm Subscription</button>
      <div class="msg" id="feedback"></div>
    </form>
  </div>
  <script>
    const form = document.getElementById('subscribe-form');
    const input = document.getElementById('email-input');
    const feedback = document.getElementById('feedback');

    form.addEventListener('submit', (e) => {
      e.prevent();
      feedback.textContent = "Verified: " + input.val;
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t37_s1",
              line: 25,
              faultyPattern: "e.prevent();",
              fixedReplacement: "e.preventDefault();",
              title: "Form Submission Default Prevention",
              description: "The standard event method to stop default browser form submission is 'e.preventDefault()'.",
              hint: "Change 'e.prevent()' to 'e.preventDefault()'.",
              type: "syntax"
            },
            {
              id: "t37_s2",
              line: 26,
              faultyPattern: "input.val",
              fixedReplacement: "input.value",
              title: "Input Value Property",
              description: "Native HTML input elements store their current string in '.value', not '.val' (which is jQuery).",
              hint: "Change 'input.val' to 'input.value'.",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 22px; }
    .field { margin-bottom: 12px; }
    label { display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 4px; }
    input { width: 100%; box-sizing: border-box; padding: 8px 12px; background: #0f172a; border: 1px solid #334155; border-radius: 6px; color: #fff; }
    .status-badge { display: inline-block; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; background: #10b98120; color: #10b981; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 14px 0; font-size: 16px;">API Key Configuration</h3>
    <form id="api-form">
      <div class="field">
        <label>Server Token</label>
        <input type="text" id="token-input" value="sk_live_9921">
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 14px;">
        <span class="status-badge" id="token-status">Unverified</span>
        <button type="submit" style="background: #3b82f6; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; cursor: pointer; font-weight: 600;">Validate</button>
      </div>
    </form>
  </div>
  <script>
    const form = document.querySelector('#api-form');
    const tokenInput = document.querySelector('#token-input');
    const tokenStatus = document.querySelector('#token-status');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = tokenInput.value.trim();
      if (val.length >= 8) {
        tokenStatus.textContent = "Verified Token";
        tokenStatus.style.color = "#10b981";
      }
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 22px; }
    .field { margin-bottom: 12px; }
    label { display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 4px; }
    input { width: 100%; box-sizing: border-box; padding: 8px 12px; background: #0f172a; border: 1px solid #334155; border-radius: 6px; color: #fff; }
    .status-badge { display: inline-block; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; background: #10b98120; color: #10b981; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 14px 0; font-size: 16px;">API Key Configuration</h3>
    <form id="api-form">
      <div class="field">
        <label>Server Token</label>
        <input type="text" id="token-input" value="sk_live_9921">
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 14px;">
        <span class="status-badge" id="token-status">Unverified</span>
        <button type="submit" style="background: #3b82f6; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; cursor: pointer; font-weight: 600;">Validate</button>
      </div>
    </form>
  </div>
  <script>
    const form = document.querySelector('#api-form');
    const tokenInput = document.querySelector('#token-input');
    const tokenStatus = document.querySelector('#token-status');

    form.addEventListener('submit', (e) => {
      e.stopPropagation();
      const val = tokenInput.value.trim();
      if (val.length >= 8) {
        tokenStatus.textContent = "Verified Token";
        tokenStatus.style.color = "#10b981";
      }
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t37_m1",
              line: 30,
              faultyPattern: "e.stopPropagation();",
              fixedReplacement: "e.preventDefault();",
              title: "Default Action vs Bubble Prevention",
              description: "stopPropagation only stops event bubbling to parent nodes. To prevent form submission page reloads, use 'e.preventDefault()'.",
              hint: "Use 'e.preventDefault();'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 22px; }
    .input-box { width: 100%; box-sizing: border-box; padding: 8px 12px; background: #0c1422; border: 1px solid #283750; border-radius: 6px; color: #fff; }
    .error-hint { font-size: 11px; color: #f43f5e; margin-top: 4px; display: none; }
    .error-hint.show { display: block; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 12px 0;">Cluster Registration</h3>
    <form id="reg-form">
      <input type="text" id="cluster-name" class="input-box" value="prod-eu-west">
      <div class="error-hint" id="name-error">Cluster identifier must contain at least 5 alphanumeric characters.</div>
      <button type="submit" style="margin-top: 12px; width: 100%; padding: 8px; background: #0284c7; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">Register</button>
    </form>
  </div>
  <script>
    const form = document.getElementById('reg-form');
    const input = document.getElementById('cluster-name');
    const err = document.getElementById('name-error');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isValid = /^[a-z0-9-]{5,}$/i.test(input.value.trim());
      if (isValid) {
        err.classList.remove('show');
        input.style.borderColor = "#10b981";
      } else {
        err.classList.add('show');
      }
    });
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 22px; }
    .input-box { width: 100%; box-sizing: border-box; padding: 8px 12px; background: #0c1422; border: 1px solid #283750; border-radius: 6px; color: #fff; }
    .error-hint { font-size: 11px; color: #f43f5e; margin-top: 4px; display: none; }
    .error-hint.show { display: block; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 12px 0;">Cluster Registration</h3>
    <form id="reg-form">
      <input type="text" id="cluster-name" class="input-box" value="prod-eu-west">
      <div class="error-hint" id="name-error">Cluster identifier must contain at least 5 alphanumeric characters.</div>
      <button type="submit" style="margin-top: 12px; width: 100%; padding: 8px; background: #0284c7; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">Register</button>
    </form>
  </div>
  <script>
    const form = document.getElementById('reg-form');
    const input = document.getElementById('cluster-name');
    const err = document.getElementById('name-error');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isValid = /^[a-z0-9-]{5,}$/i.match(input.value.trim());
      if (isValid) {
        err.classList.remove('show');
        input.style.borderColor = "#10b981";
      } else {
        err.classList.add('show');
      }
    });
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t37_h1",
              line: 25,
              faultyPattern: "/^[a-z0-9-]{5,}$/i.match(",
              fixedReplacement: "/^[a-z0-9-]{5,}$/i.test(",
              title: "RegExp Testing Method",
              description: "Regular Expression objects execute boolean pattern validation with '.test(string)'. Strings provide '.match(regex)'.",
              hint: "Use regex.test(...) instead of regex.match(...).",
              type: "syntax"
            }
          ]
        }
      }
    }
  },
  {
    id: 38,
    title: "38. JavaScript Array Iteration & Rendering (map, filter)",
    category: "JavaScript",
    description: "Transforming data collections with .map(), filtering with .filter(), and generating dynamic HTML strings.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .box { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #334155; font-size: 13px; }
  </style>
</head>
<body>
  <div class="box">
    <h3 style="margin: 0 0 10px 0; font-size: 15px;">Microservice Nodes</h3>
    <div id="nodes-list"></div>
  </div>
  <script>
    const container = document.getElementById('nodes-list');
    const nodes = [
      { name: 'Gateway', port: 8080 },
      { name: 'Auth', port: 4000 },
      { name: 'Billing', port: 5000 }
    ];

    container.innerHTML = nodes.map(n => {
      return '<div class="row"><span>' + n.name + '</span><span style="color: #38bdf8;">:' + n.port + '</span></div>';
    }).join('');
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .box { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #334155; font-size: 13px; }
  </style>
</head>
<body>
  <div class="box">
    <h3 style="margin: 0 0 10px 0; font-size: 15px;">Microservice Nodes</h3>
    <div id="nodes-list"></div>
  </div>
  <script>
    const container = document.getElementById('nodes-list');
    const nodes = [
      { name: 'Gateway', port: 8080 },
      { name: 'Auth', port: 4000 },
      { name: 'Billing', port: 5000 }
    ];

    container.innerHTML = nodes.map(n => {
      '<div class="row"><span>' + n.name + '</span><span style="color: #38bdf8;">:' + n.port + '</span></div>';
    }).join('');
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t38_s1",
              line: 23,
              faultyPattern: "<div class=\"row\"><span>' + n.name",
              fixedReplacement: "return '<div class=\"row\"><span>' + n.name",
              title: "Array.prototype.map Explicit Return",
              description: "When using curly braces in an arrow function, an explicit 'return' statement is required.",
              hint: "Add 'return' before the HTML string in .map().",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .item { padding: 8px 12px; background: #0f172a; border-radius: 6px; margin-top: 6px; display: flex; justify-content: space-between; font-size: 13px; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 10px 0;">Critical Alerts (Sev-1)</h3>
    <div id="alerts-container"></div>
  </div>
  <script>
    const alerts = [
      { id: 1, title: 'Database Disk Full', severity: 1 },
      { id: 2, title: 'Cache Warming', severity: 3 },
      { id: 3, title: 'SSL Certificate Expiry', severity: 1 }
    ];

    const critical = alerts.filter(a => a.severity === 1);
    document.getElementById('alerts-container').innerHTML = critical
      .map(a => '<div class="item"><span>' + a.title + '</span><span style="color: #ef4444; font-weight: bold;">CRITICAL</span></div>')
      .join('');
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .item { padding: 8px 12px; background: #0f172a; border-radius: 6px; margin-top: 6px; display: flex; justify-content: space-between; font-size: 13px; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 10px 0;">Critical Alerts (Sev-1)</h3>
    <div id="alerts-container"></div>
  </div>
  <script>
    const alerts = [
      { id: 1, title: 'Database Disk Full', severity: 1 },
      { id: 2, title: 'Cache Warming', severity: 3 },
      { id: 3, title: 'SSL Certificate Expiry', severity: 1 }
    ];

    const critical = alerts.find(a => a.severity === 1);
    document.getElementById('alerts-container').innerHTML = critical
      .map(a => '<div class="item"><span>' + a.title + '</span><span style="color: #ef4444; font-weight: bold;">CRITICAL</span></div>')
      .join('');
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t38_m1",
              line: 23,
              faultyPattern: "alerts.find(a => a.severity === 1);",
              fixedReplacement: "alerts.filter(a => a.severity === 1);",
              title: "Array Filter vs Find",
              description: "Array.prototype.find returns only the first matching single object, not an array. Use .filter() to return a collection of matching items.",
              hint: "Use 'alerts.filter(...)' instead of 'alerts.find(...)'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .summary { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 12px; padding: 20px; }
    .metric { font-size: 28px; font-weight: 800; color: #10b981; }
  </style>
</head>
<body>
  <div class="summary">
    <h3 style="margin: 0 0 8px 0; font-size: 15px;">Total Compute Load</h3>
    <div class="metric" id="total-val">0 GHz</div>
  </div>
  <script>
    const clusters = [
      { name: 'US-East', load: 14.5 },
      { name: 'EU-Central', load: 22.0 },
      { name: 'AP-South', load: 18.5 }
    ];

    const total = clusters.reduce((acc, curr) => acc + curr.load, 0);
    document.getElementById('total-val').textContent = total.toFixed(1) + " GHz";
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .summary { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 12px; padding: 20px; }
    .metric { font-size: 28px; font-weight: 800; color: #10b981; }
  </style>
</head>
<body>
  <div class="summary">
    <h3 style="margin: 0 0 8px 0; font-size: 15px;">Total Compute Load</h3>
    <div class="metric" id="total-val">0 GHz</div>
  </div>
  <script>
    const clusters = [
      { name: 'US-East', load: 14.5 },
      { name: 'EU-Central', load: 22.0 },
      { name: 'AP-South', load: 18.5 }
    ];

    const total = clusters.reduce((acc, curr) => {
      acc + curr.load;
    }, 0);
    document.getElementById('total-val').textContent = total.toFixed(1) + " GHz";
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t38_h1",
              line: 23,
              faultyPattern: "acc + curr.load;",
              fixedReplacement: "return acc + curr.load;",
              title: "Array.prototype.reduce Accumulator Return",
              description: "The reducer callback must return the updated accumulator value on each iteration.",
              hint: "Add 'return acc + curr.load;'.",
              type: "syntax"
            }
          ]
        }
      }
    }
  },
  {
    id: 39,
    title: "39. JavaScript Timers & Interval Animations",
    category: "JavaScript",
    description: "Asynchronous timers with setInterval, clearInterval, setTimeout, and animated progress counters.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 400px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; text-align: center; }
    .timer { font-size: 36px; font-weight: 800; color: #f59e0b; margin: 12px 0; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 16px;">Session Expiry Clock</h3>
    <div class="timer" id="clock-display">30s</div>
  </div>
  <script>
    let seconds = 30;
    const display = document.getElementById('clock-display');
    const timerId = setInterval(() => {
      seconds--;
      display.textContent = seconds + "s";
      if (seconds <= 0) {
        clearInterval(timerId);
      }
    }, 1000);
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 400px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; text-align: center; }
    .timer { font-size: 36px; font-weight: 800; color: #f59e0b; margin: 12px 0; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 16px;">Session Expiry Clock</h3>
    <div class="timer" id="clock-display">30s</div>
  </div>
  <script>
    let seconds = 30;
    const display = document.getElementById('clock-display');
    const timerId = setInterval(() => {
      seconds--;
      display.textContent = seconds + "s";
      if (seconds <= 0) {
        stopInterval(timerId);
      }
    }, 1000);
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t39_s1",
              line: 22,
              faultyPattern: "stopInterval(timerId);",
              fixedReplacement: "clearInterval(timerId);",
              title: "Timer Clearing Method",
              description: "The standard browser method to cancel a running setInterval timer is 'clearInterval(timerId)', not 'stopInterval'.",
              hint: "Use 'clearInterval(timerId)' instead of 'stopInterval'.",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .progress-bar-bg { background: #0f172a; height: 10px; border-radius: 5px; overflow: hidden; margin-top: 12px; }
    .progress-bar-fill { background: #38bdf8; height: 100%; width: 75%; transition: width 0.3s; }
  </style>
</head>
<body>
  <div class="card">
    <div style="display: flex; justify-content: space-between; font-size: 13px;">
      <span>Asset Pipeline Loading</span>
      <span id="pct-label">75%</span>
    </div>
    <div class="progress-bar-bg">
      <div class="progress-bar-fill" id="fill"></div>
    </div>
  </div>
  <script>
    const fill = document.getElementById('fill');
    const label = document.getElementById('pct-label');

    setTimeout(() => {
      fill.style.width = "100%";
      label.textContent = "100%";
    }, 500);
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .progress-bar-bg { background: #0f172a; height: 10px; border-radius: 5px; overflow: hidden; margin-top: 12px; }
    .progress-bar-fill { background: #38bdf8; height: 100%; width: 75%; transition: width 0.3s; }
  </style>
</head>
<body>
  <div class="card">
    <div style="display: flex; justify-content: space-between; font-size: 13px;">
      <span>Asset Pipeline Loading</span>
      <span id="pct-label">75%</span>
    </div>
    <div class="progress-bar-bg">
      <div class="progress-bar-fill" id="fill"></div>
    </div>
  </div>
  <script>
    const fill = document.getElementById('fill');
    const label = document.getElementById('pct-label');

    setTimeOut(() => {
      fill.style.width = "100%";
      label.textContent = "100%";
    }, 500);
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t39_m1",
              line: 23,
              faultyPattern: "setTimeOut(() => {",
              fixedReplacement: "setTimeout(() => {",
              title: "Timer Function Casing",
              description: "The global timer function is spelled 'setTimeout' with a lowercase 'o'.",
              hint: "Change 'setTimeOut' to 'setTimeout'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .box { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 20px; text-align: center; }
    .status { font-size: 13px; color: #38bdf8; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="box">
    <h3 style="margin: 0; font-size: 15px;">Automated Health Poller</h3>
    <div class="status" id="poll-status">Connecting to cluster...</div>
  </div>
  <script>
    const status = document.getElementById('poll-status');
    let attempts = 0;

    const poller = setInterval(function checkHealth() {
      attempts++;
      status.textContent = "Ping attempt #" + attempts + ": Online";
      if (attempts >= 3) {
        clearInterval(poller);
      }
    }, 1000);
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .box { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 20px; text-align: center; }
    .status { font-size: 13px; color: #38bdf8; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="box">
    <h3 style="margin: 0; font-size: 15px;">Automated Health Poller</h3>
    <div class="status" id="poll-status">Connecting to cluster...</div>
  </div>
  <script>
    const status = document.getElementById('poll-status');
    let attempts = 0;

    const poller = setInterval(function checkHealth() {
      attempts++;
      status.textContent = "Ping attempt #" + attempts + ": Online";
      if (attempts >= 3) {
        clearTimeout(poller);
      }
    }, 1000);
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t39_h1",
              line: 23,
              faultyPattern: "clearTimeout(poller);",
              fixedReplacement: "clearInterval(poller);",
              title: "Matching Interval Clear Function",
              description: "Intervals initiated with setInterval should be cancelled using 'clearInterval', not 'clearTimeout'.",
              hint: "Use 'clearInterval(poller);'.",
              type: "syntax"
            }
          ]
        }
      }
    }
  },
  {
    id: 40,
    title: "40. JavaScript Fetch API & Async/Await",
    category: "JavaScript",
    description: "Network requests with window.fetch, promise resolution with async/await, JSON parsing, and error handling.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .data-text { font-size: 14px; color: #38bdf8; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 10px 0; font-size: 15px;">Async User Profile</h3>
    <div class="data-text" id="user-display">Loading profile...</div>
  </div>
  <script>
    async function loadUser() {
      const display = document.getElementById('user-display');
      const fakePromise = new Promise(resolve => {
        setTimeout(() => resolve({ name: 'Alex Rivera', role: 'Staff Engineer' }), 100);
      });

      const user = await fakePromise;
      display.textContent = user.name + " (" + user.role + ")";
    }

    loadUser();
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .data-text { font-size: 14px; color: #38bdf8; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 10px 0; font-size: 15px;">Async User Profile</h3>
    <div class="data-text" id="user-display">Loading profile...</div>
  </div>
  <script>
    function loadUser() {
      const display = document.getElementById('user-display');
      const fakePromise = new Promise(resolve => {
        setTimeout(() => resolve({ name: 'Alex Rivera', role: 'Staff Engineer' }), 100);
      });

      const user = await fakePromise;
      display.textContent = user.name + " (" + user.role + ")";
    }

    loadUser();
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t40_s1",
              line: 16,
              faultyPattern: "function loadUser() {",
              fixedReplacement: "async function loadUser() {",
              title: "Async Function Declaration",
              description: "The 'await' keyword can only be used inside functions declared with the 'async' modifier.",
              hint: "Add 'async' before 'function loadUser()'.",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .res-box { font-size: 13px; color: #10b981; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 15px;">Telemetry Parser</h3>
    <div class="res-box" id="res">Parsing payload...</div>
  </div>
  <script>
    async function fetchPayload() {
      const mockResponse = {
        json: async () => ({ status: 200, cluster: 'eu-central-1' })
      };

      const data = await mockResponse.json();
      document.getElementById('res').textContent = "Connected: " + data.cluster;
    }

    fetchPayload();
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .res-box { font-size: 13px; color: #10b981; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 15px;">Telemetry Parser</h3>
    <div class="res-box" id="res">Parsing payload...</div>
  </div>
  <script>
    async function fetchPayload() {
      const mockResponse = {
        json: async () => ({ status: 200, cluster: 'eu-central-1' })
      };

      const data = mockResponse.json();
      document.getElementById('res').textContent = "Connected: " + data.cluster;
    }

    fetchPayload();
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t40_m1",
              line: 23,
              faultyPattern: "const data = mockResponse.json();",
              fixedReplacement: "const data = await mockResponse.json();",
              title: "Awaiting Response JSON Promise",
              description: "The .json() method of Response returns a Promise that must be awaited before accessing properties.",
              hint: "Add 'await' before 'mockResponse.json()'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .container { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 12px; padding: 20px; }
    .status-text { font-size: 13px; color: #f59e0b; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="container">
    <h3 style="margin: 0; font-size: 15px;">Resilient Sync Pipeline</h3>
    <div class="status-text" id="sync-msg">Initializing...</div>
  </div>
  <script>
    async function syncData() {
      const msg = document.getElementById('sync-msg');
      try {
        const result = await Promise.resolve({ ok: true, synced: 42 });
        msg.textContent = "Sync Complete: " + result.synced + " records processed.";
        msg.style.color = "#10b981";
      } catch (err) {
        msg.textContent = "Sync Failed: " + err.message;
        msg.style.color = "#f43f5e";
      }
    }

    syncData();
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .container { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 12px; padding: 20px; }
    .status-text { font-size: 13px; color: #f59e0b; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="container">
    <h3 style="margin: 0; font-size: 15px;">Resilient Sync Pipeline</h3>
    <div class="status-text" id="sync-msg">Initializing...</div>
  </div>
  <script>
    async function syncData() {
      const msg = document.getElementById('sync-msg');
      try {
        const result = await Promise.resolve({ ok: true, synced: 42 });
        msg.textContent = "Sync Complete: " + result.synced + " records processed.";
        msg.style.color = "#10b981";
      } catch err {
        msg.textContent = "Sync Failed: " + err.message;
        msg.style.color = "#f43f5e";
      }
    }

    syncData();
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t40_h1",
              line: 23,
              faultyPattern: "catch err {",
              fixedReplacement: "catch (err) {",
              title: "Catch Block Error Parameter Syntax",
              description: "JavaScript catch block error parameters require parentheses: 'catch (err)'.",
              hint: "Use 'catch (err) {' with parentheses.",
              type: "syntax"
            }
          ]
        }
      }
    }
  },
  {
    id: 41,
    title: "41. JavaScript LocalStorage & State Persistence",
    category: "JavaScript",
    description: "Persisting state with localStorage.getItem and setItem, JSON string serialization, and cache fallback.",
    allowedFrameworks: ["inline"],
    difficulties: {
      simple: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .theme-val { font-size: 14px; color: #38bdf8; font-weight: 700; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 10px 0; font-size: 15px;">Stored Client Theme</h3>
    <div class="theme-val" id="theme-display">Default: Dark</div>
  </div>
  <script>
    localStorage.setItem('portal_theme', 'midnight');
    const saved = localStorage.getItem('portal_theme');
    document.getElementById('theme-display').textContent = "Active: " + saved;
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .theme-val { font-size: 14px; color: #38bdf8; font-weight: 700; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0 0 10px 0; font-size: 15px;">Stored Client Theme</h3>
    <div class="theme-val" id="theme-display">Default: Dark</div>
  </div>
  <script>
    localStorage.set('portal_theme', 'midnight');
    const saved = localStorage.getItem('portal_theme');
    document.getElementById('theme-display').textContent = "Active: " + saved;
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t41_s1",
              line: 16,
              faultyPattern: "localStorage.set('portal_theme',",
              fixedReplacement: "localStorage.setItem('portal_theme',",
              title: "Storage Interface Set Method",
              description: "The Web Storage API method to save key-value pairs is 'localStorage.setItem(key, value)'.",
              hint: "Change 'localStorage.set' to 'localStorage.setItem'.",
              type: "syntax"
            }
          ]
        }
      },
      medium: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .pref-text { font-size: 13px; color: #10b981; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 15px;">Cached Preferences Object</h3>
    <div class="pref-text" id="pref-output">Loading...</div>
  </div>
  <script>
    const userPrefs = { notifications: true, volume: 80 };
    localStorage.setItem('user_prefs', JSON.stringify(userPrefs));

    const raw = localStorage.getItem('user_prefs');
    const parsed = JSON.parse(raw);
    document.getElementById('pref-output').textContent = "Volume: " + parsed.volume + "%, Alerts: " + parsed.notifications;
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0b1120; color: #f8fafc; padding: 24px; margin: 0; }
    .card { max-width: 440px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px; }
    .pref-text { font-size: 13px; color: #10b981; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin: 0; font-size: 15px;">Cached Preferences Object</h3>
    <div class="pref-text" id="pref-output">Loading...</div>
  </div>
  <script>
    const userPrefs = { notifications: true, volume: 80 };
    localStorage.setItem('user_prefs', JSON.stringify(userPrefs));

    const raw = localStorage.getItem('user_prefs');
    const parsed = JSON.deserialize(raw);
    document.getElementById('pref-output').textContent = "Volume: " + parsed.volume + "%, Alerts: " + parsed.notifications;
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t41_m1",
              line: 21,
              faultyPattern: "JSON.deserialize(raw);",
              fixedReplacement: "JSON.parse(raw);",
              title: "JSON String Parsing Method",
              description: "Standard ECMAScript deserializes JSON strings into objects using 'JSON.parse()'.",
              hint: "Use 'JSON.parse(raw)' instead of 'JSON.deserialize'.",
              type: "syntax"
            }
          ]
        }
      },
      hard: {
        inline: {
          targetHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .box { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 20px; }
    .cache-pill { display: inline-block; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; background: #38bdf820; color: #38bdf8; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="box">
    <h3 style="margin: 0; font-size: 15px;">Persistent Workspace State</h3>
    <span class="cache-pill" id="cache-badge">Reading cache...</span>
  </div>
  <script>
    function getStoredToken(key) {
      const stored = localStorage.getItem(key);
      if (stored !== null) {
        return stored;
      }
      return 'fallback_session_token';
    }

    const token = getStoredToken('workspace_auth_id');
    document.getElementById('cache-badge').textContent = "Auth: " + token;
  </script>
</body>
</html>`,
          faultyCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; margin: 0; }
    .box { max-width: 440px; margin: 0 auto; background: #131d2e; border: 1px solid #1e2e46; border-radius: 14px; padding: 20px; }
    .cache-pill { display: inline-block; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; background: #38bdf820; color: #38bdf8; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="box">
    <h3 style="margin: 0; font-size: 15px;">Persistent Workspace State</h3>
    <span class="cache-pill" id="cache-badge">Reading cache...</span>
  </div>
  <script>
    function getStoredToken(key) {
      const stored = localStorage.getItem(key);
      if (stored !== undefined) {
        return stored;
      }
      return 'fallback_session_token';
    }

    const token = getStoredToken('workspace_auth_id');
    document.getElementById('cache-badge').textContent = "Auth: " + token;
  </script>
</body>
</html>`,
          errors: [
            {
              id: "t41_h1",
              line: 18,
              faultyPattern: "if (stored !== undefined) {",
              fixedReplacement: "if (stored !== null) {",
              title: "localStorage Non-Existent Key Return Value",
              description: "When an item does not exist in localStorage, getItem returns 'null', not 'undefined'.",
              hint: "Check 'stored !== null' instead of 'undefined'.",
              type: "syntax"
            }
          ]
        }
      }
    }
  }
];
