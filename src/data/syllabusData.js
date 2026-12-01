// ============================================================================
// DEDICATED WEB DEVELOPMENT SYLLABUS (HTML & CSS)
// MODULE 1: HTML (Topics 1 - 3)
// MODULE 2: CSS (Topics 4 - 10)
// ============================================================================

export const SYLLABUS_TOPICS = [
  {
    "id": 1,
    "title": "1. Lists: Ordered, Unordered & Definition",
    "category": "HTML",
    "description": "Ordered lists (<ol>), unordered lists (<ul>), list items (<li>), and definition/description lists (<dl>, <dt>, <dd>).",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Sprint Preparation</h2>\n  <div style=\"margin-bottom: 20px;\">\n    <h3 style=\"font-size: 14px; text-transform: uppercase; color: #94a3b8; margin: 0 0 8px 0;\">Team Requirements (Unordered)</h3>\n    <ul style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n      <li>Review architecture specifications</li>\n      <li>Set up staging environment</li>\n      <li>Verify CI/CD deployment tokens</li>\n    </ul>\n  </div>\n  <div>\n    <h3 style=\"font-size: 14px; text-transform: uppercase; color: #94a3b8; margin: 0 0 8px 0;\">Deployment Steps (Ordered)</h3>\n    <ol style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n      <li>Compile TypeScript source code</li>\n      <li>Execute end-to-end test suite</li>\n      <li>Promote build to production cluster</li>\n    </ol>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Sprint Preparation</h2>\n  <div style=\"margin-bottom: 20px;\">\n    <h3 style=\"font-size: 14px; text-transform: uppercase; color: #94a3b8; margin: 0 0 8px 0;\">Team Requirements (Unordered)</h3>\n    <list style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n      <li>Review architecture specifications</li>\n      <li>Set up staging environment</li>\n      <li>Verify CI/CD deployment tokens</li>\n    </list>\n  </div>\n  <div>\n    <h3 style=\"font-size: 14px; text-transform: uppercase; color: #94a3b8; margin: 0 0 8px 0;\">Deployment Steps (Ordered)</h3>\n    <ol numbers=\"true\" style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n      <li>Compile TypeScript source code</li>\n      <li>Execute end-to-end test suite</li>\n      <li>Promote build to production cluster</li>\n    </ol>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t1_s1",
              "line": 6,
              "faultyPattern": "<list style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n      <li>Review architecture specifications</li>\n      <li>Set up staging environment</li>\n      <li>Verify CI/CD deployment tokens</li>\n    </list>",
              "fixedReplacement": "<ul style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n      <li>Review architecture specifications</li>\n      <li>Set up staging environment</li>\n      <li>Verify CI/CD deployment tokens</li>\n    </ul>",
              "title": "Invalid HTML Tag <list>",
              "description": "HTML uses <ul> (unordered list) or <ol> (ordered list) for lists. The <list> tag does not exist.",
              "hint": "Replace <list> and </list> with <ul> and </ul>.",
              "type": "syntax"
            },
            {
              "id": "t1_s2",
              "line": 14,
              "faultyPattern": "<ol numbers=\"true\"",
              "fixedReplacement": "<ol",
              "title": "Non-standard numbers Attribute on <ol>",
              "description": "Ordered lists number items automatically. The 'numbers' attribute is invalid in HTML5.",
              "hint": "Remove 'numbers=\"true\"' from the <ol> tag.",
              "type": "attribute"
            }
          ]
        }
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">System Architecture Glossary</h2>\n  <dl style=\"margin: 0 0 20px 0; display: grid; gap: 12px;\">\n    <dt style=\"font-weight: 700; color: #38bdf8; font-size: 14px;\">Reverse Proxy</dt>\n    <dd style=\"margin: 0; padding-left: 14px; font-size: 13px; color: #cbd5e1; border-left: 2px solid #38bdf8;\">Routes incoming client requests to upstream microservices.</dd>\n    <dt style=\"font-weight: 700; color: #38bdf8; font-size: 14px;\">Load Balancer</dt>\n    <dd style=\"margin: 0; padding-left: 14px; font-size: 13px; color: #cbd5e1; border-left: 2px solid #38bdf8;\">Distributes network traffic evenly across backend servers.</dd>\n  </dl>\n  <h3 style=\"font-size: 14px; text-transform: uppercase; color: #94a3b8; margin: 0 0 8px 0;\">Execution Priority</h3>\n  <ol type=\"A\" style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n    <li>Initialize TLS certificates</li>\n    <li>Bind internal sockets</li>\n  </ol>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">System Architecture Glossary</h2>\n  <dl style=\"margin: 0 0 20px 0; display: grid; gap: 12px;\">\n    <data-term style=\"font-weight: 700; color: #38bdf8; font-size: 14px;\">Reverse Proxy</data-term>\n    <dd style=\"margin: 0; padding-left: 14px; font-size: 13px; color: #cbd5e1; border-left: 2px solid #38bdf8;\">Routes incoming client requests to upstream microservices.</dd>\n    <dt style=\"font-weight: 700; color: #38bdf8; font-size: 14px;\">Load Balancer</dt>\n    <desc style=\"margin: 0; padding-left: 14px; font-size: 13px; color: #cbd5e1; border-left: 2px solid #38bdf8;\">Distributes network traffic evenly across backend servers.</desc>\n  </dl>\n  <h3 style=\"font-size: 14px; text-transform: uppercase; color: #94a3b8; margin: 0 0 8px 0;\">Execution Priority</h3>\n  <ol type=\"A\" style=\"margin: 0; padding-left: 20px; line-height: 1.8; color: #e2e8f0;\">\n    <div style=\"color: #e2e8f0;\">Initialize TLS certificates</div>\n    <li>Bind internal sockets</li>\n  </ol>\n</div>",
          "errors": [
            {
              "id": "t1_m1",
              "line": 4,
              "faultyPattern": "<data-term style=\"font-weight: 700; color: #38bdf8; font-size: 14px;\">Reverse Proxy</data-term>",
              "fixedReplacement": "<dt style=\"font-weight: 700; color: #38bdf8; font-size: 14px;\">Reverse Proxy</dt>",
              "title": "Invalid Definition Term Tag",
              "description": "In a definition list (<dl>), terms are declared using <dt> (definition term), not <data-term>.",
              "hint": "Replace <data-term> and </data-term> with <dt> and </dt>.",
              "type": "syntax"
            },
            {
              "id": "t1_m2",
              "line": 8,
              "faultyPattern": "<desc style=\"margin: 0; padding-left: 14px; font-size: 13px; color: #cbd5e1; border-left: 2px solid #38bdf8;\">Distributes network traffic evenly across backend servers.</desc>",
              "fixedReplacement": "<dd style=\"margin: 0; padding-left: 14px; font-size: 13px; color: #cbd5e1; border-left: 2px solid #38bdf8;\">Distributes network traffic evenly across backend servers.</dd>",
              "title": "Invalid Definition Description Tag",
              "description": "Definition list descriptions must use <dd> (definition description), not <desc>.",
              "hint": "Replace <desc> and </desc> with <dd> and </dd>.",
              "type": "syntax"
            },
            {
              "id": "t1_m3",
              "line": 12,
              "faultyPattern": "<div style=\"color: #e2e8f0;\">Initialize TLS certificates</div>",
              "fixedReplacement": "<li>Initialize TLS certificates</li>",
              "title": "Direct <div> Inside <ol>",
              "description": "Ordered lists (<ol>) and unordered lists (<ul>) can only contain <li> elements as direct children.",
              "hint": "Replace the <div> child inside <ol> with <li>.",
              "type": "semantic"
            }
          ]
        }
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Engineering Release Sequence</h2>\n  <ol start=\"5\" reversed style=\"margin: 0 0 20px 0; padding-left: 22px; line-height: 1.8; color: #e2e8f0;\">\n    <li>Production Traffic Reroute</li>\n    <li>Database Schema Migration</li>\n    <li>Canary Node Verification</li>\n  </ol>\n  <ul style=\"list-style-type: circle; margin: 0 0 20px 0; padding-left: 22px; line-height: 1.8; color: #cbd5e1;\">\n    <li>Core Cluster</li>\n    <li>Edge Cache PoP</li>\n  </ul>\n  <dl style=\"margin: 0; display: grid; gap: 8px;\">\n    <dt style=\"font-weight: 700; color: #38bdf8;\">Rollback Plan</dt>\n    <dd style=\"margin: 0 0 0 16px; color: #94a3b8; font-size: 13px;\">Immediate snapshot restore within 60 seconds.</dd>\n  </dl>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Engineering Release Sequence</h2>\n  <ol start=\"five\" reversed=\"yes\" style=\"margin: 0 0 20px 0; padding-left: 22px; line-height: 1.8; color: #e2e8f0;\">\n    <li>Production Traffic Reroute</li>\n    <li>Database Schema Migration</li>\n    <li>Canary Node Verification</li>\n  </ol>\n  <ul bullet=\"circle\" style=\"list-style-type: circle; margin: 0 0 20px 0; padding-left: 22px; line-height: 1.8; color: #cbd5e1;\">\n    <li>Core Cluster</li>\n    <li>Edge Cache PoP</li>\n  </ul>\n  <dl style=\"margin: 0; display: grid; gap: 8px;\">\n    <dt style=\"font-weight: 700; color: #38bdf8;\">Rollback Plan\n      <dd style=\"margin: 0 0 0 16px; color: #94a3b8; font-size: 13px;\">Immediate snapshot restore within 60 seconds.</dd>\n    </dt>\n  </dl>\n</div>",
          "errors": [
            {
              "id": "t1_h1",
              "line": 3,
              "faultyPattern": "start=\"five\"",
              "fixedReplacement": "start=\"5\"",
              "title": "Invalid Non-Numeric 'start' Attribute",
              "description": "The <ol> 'start' attribute requires an integer value, not written text numbers.",
              "hint": "Change start=\"five\" to start=\"5\".",
              "type": "attribute"
            },
            {
              "id": "t1_h2",
              "line": 3,
              "faultyPattern": "reversed=\"yes\"",
              "fixedReplacement": "reversed",
              "title": "Invalid 'reversed' Boolean Attribute Value",
              "description": "In HTML5, boolean attributes like 'reversed' should be specified without a value or with reversed=\"reversed\".",
              "hint": "Replace reversed=\"yes\" with simply reversed.",
              "type": "attribute"
            },
            {
              "id": "t1_h3",
              "line": 8,
              "faultyPattern": "bullet=\"circle\" ",
              "fixedReplacement": "",
              "title": "Obsolete 'bullet' Attribute on <ul>",
              "description": "The 'bullet' attribute is invalid HTML. List bullet styles are controlled via CSS list-style-type.",
              "hint": "Remove bullet=\"circle\" from the <ul> element.",
              "type": "attribute"
            },
            {
              "id": "t1_h4",
              "line": 14,
              "faultyPattern": "<dt style=\"font-weight: 700; color: #38bdf8;\">Rollback Plan\n      <dd style=\"margin: 0 0 0 16px; color: #94a3b8; font-size: 13px;\">Immediate snapshot restore within 60 seconds.</dd>\n    </dt>",
              "fixedReplacement": "<dt style=\"font-weight: 700; color: #38bdf8;\">Rollback Plan</dt>\n    <dd style=\"margin: 0 0 0 16px; color: #94a3b8; font-size: 13px;\">Immediate snapshot restore within 60 seconds.</dd>",
              "title": "Nested <dd> Inside <dt>",
              "description": "In HTML definition lists, <dd> elements must be siblings of <dt>, never nested inside <dt>.",
              "hint": "Close the <dt> tag before starting the <dd> tag.",
              "type": "semantic"
            }
          ]
        }
      }
    }
  },
  {
    "id": 2,
    "title": "2. Table: Rows, Columns & Merging",
    "category": "HTML",
    "description": "Structured tabular data using <table>, <tr>, <th>, <td>, and cell spanning with colspan and rowspan.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Hosting Plans Overview</h2>\n  <table style=\"width: 100%; border-collapse: collapse; text-align: left; font-size: 14px;\">\n    <thead>\n      <tr style=\"border-bottom: 2px solid #334155; color: #94a3b8;\">\n        <th style=\"padding: 10px 8px;\">Tier</th>\n        <th style=\"padding: 10px 8px;\">Storage</th>\n        <th style=\"padding: 10px 8px;\">Price</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td style=\"padding: 10px 8px; font-weight: 600;\">Starter</td>\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">20 GB</td>\n        <td style=\"padding: 10px 8px; color: #38bdf8;\">$9/mo</td>\n      </tr>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td style=\"padding: 10px 8px; font-weight: 600;\">Pro</td>\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">100 GB</td>\n        <td style=\"padding: 10px 8px; color: #38bdf8;\">$29/mo</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Hosting Plans Overview</h2>\n  <table style=\"width: 100%; border-collapse: collapse; text-align: left; font-size: 14px;\">\n    <thead>\n      <tr style=\"border-bottom: 2px solid #334155; color: #94a3b8;\">\n        <th style=\"padding: 10px 8px;\">Tier</th>\n        <th style=\"padding: 10px 8px;\">Storage</th>\n        <th style=\"padding: 10px 8px;\">Price</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <tc style=\"padding: 10px 8px; font-weight: 600;\">Starter</tc>\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">20 GB</td>\n        <td style=\"padding: 10px 8px; color: #38bdf8;\">$9/mo</td>\n      </tr>\n      <td style=\"padding: 10px 8px; font-weight: 600;\">Pro</td>\n      <td style=\"padding: 10px 8px; color: #cbd5e1;\">100 GB</td>\n      <td style=\"padding: 10px 8px; color: #38bdf8;\">$29/mo</td>\n    </tbody>\n  </table>\n</div>",
          "errors": [
            {
              "id": "t2_s1",
              "line": 13,
              "faultyPattern": "<tc style=\"padding: 10px 8px; font-weight: 600;\">Starter</tc>",
              "fixedReplacement": "<td style=\"padding: 10px 8px; font-weight: 600;\">Starter</td>",
              "title": "Invalid HTML Tag <tc>",
              "description": "HTML tables use <td> (table data cell) or <th> (table header cell). The tag <tc> does not exist.",
              "hint": "Replace <tc> with <td> and </tc> with </td>.",
              "type": "syntax"
            },
            {
              "id": "t2_s2",
              "line": 17,
              "faultyPattern": "      <td style=\"padding: 10px 8px; font-weight: 600;\">Pro</td>\n      <td style=\"padding: 10px 8px; color: #cbd5e1;\">100 GB</td>\n      <td style=\"padding: 10px 8px; color: #38bdf8;\">$29/mo</td>",
              "fixedReplacement": "      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td style=\"padding: 10px 8px; font-weight: 600;\">Pro</td>\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">100 GB</td>\n        <td style=\"padding: 10px 8px; color: #38bdf8;\">$29/mo</td>\n      </tr>",
              "title": "Table Cells Outside Table Row <tr>",
              "description": "All <td> and <th> elements inside <tbody> or <thead> must be wrapped in a <tr> (table row).",
              "hint": "Wrap the 'Pro' tier cells inside a <tr style=\"border-bottom: 1px solid #1e293b;\">.</tr>.",
              "type": "structure"
            }
          ]
        }
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 540px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Quarterly Performance Matrix</h2>\n  <table style=\"width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;\">\n    <thead>\n      <tr style=\"background: #1e293b; color: #f8fafc;\">\n        <th scope=\"col\" style=\"padding: 10px;\">Department</th>\n        <th scope=\"col\" colspan=\"2\" style=\"padding: 10px; text-align: center;\">H1 Results (Q1 & Q2)</th>\n      </tr>\n      <tr style=\"border-bottom: 2px solid #334155; color: #94a3b8; font-size: 12px;\">\n        <th style=\"padding: 8px 10px;\"></th>\n        <th style=\"padding: 8px 10px; text-align: center;\">Q1 Growth</th>\n        <th style=\"padding: 8px 10px; text-align: center;\">Q2 Growth</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <th scope=\"row\" style=\"padding: 10px; font-weight: 600; color: #e2e8f0;\">DevOps</th>\n        <td style=\"padding: 10px; text-align: center; color: #34d399;\">+18%</td>\n        <td style=\"padding: 10px; text-align: center; color: #34d399;\">+24%</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "faultyCode": "<div style=\"max-width: 540px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Quarterly Performance Matrix</h2>\n  <table style=\"width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;\">\n    <thead>\n      <row style=\"background: #1e293b; color: #f8fafc;\">\n        <th scope=\"header\" style=\"padding: 10px;\">Department</th>\n        <th scope=\"col\" col-span=\"2\" style=\"padding: 10px; text-align: center;\">H1 Results (Q1 & Q2)</th>\n      </row>\n      <tr style=\"border-bottom: 2px solid #334155; color: #94a3b8; font-size: 12px;\">\n        <th style=\"padding: 8px 10px;\"></th>\n        <th style=\"padding: 8px 10px; text-align: center;\">Q1 Growth</th>\n        <th style=\"padding: 8px 10px; text-align: center;\">Q2 Growth</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <th scope=\"row\" style=\"padding: 10px; font-weight: 600; color: #e2e8f0;\">DevOps</th>\n        <td style=\"padding: 10px; text-align: center; color: #34d399;\">+18%</td>\n        <td style=\"padding: 10px; text-align: center; color: #34d399;\">+24%</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "errors": [
            {
              "id": "t2_m1",
              "line": 5,
              "faultyPattern": "<row style=\"background: #1e293b; color: #f8fafc;\">",
              "fixedReplacement": "<tr style=\"background: #1e293b; color: #f8fafc;\">",
              "title": "Invalid HTML Tag <row>",
              "description": "Table rows must be declared using <tr>, not <row>.",
              "hint": "Replace <row ...> with <tr ...>.",
              "type": "structure"
            },
            {
              "id": "t2_m2",
              "line": 6,
              "faultyPattern": "scope=\"header\"",
              "fixedReplacement": "scope=\"col\"",
              "title": "Invalid scope Attribute Value",
              "description": "The scope attribute specifies whether a header cell is for a column, row, colgroup, or rowgroup. 'header' is invalid.",
              "hint": "Change scope=\"header\" to scope=\"col\".",
              "type": "attribute"
            },
            {
              "id": "t2_m3",
              "line": 7,
              "faultyPattern": "col-span=\"2\"",
              "fixedReplacement": "colspan=\"2\"",
              "title": "Incorrect Column Span Attribute",
              "description": "HTML tables use the 'colspan' attribute (without a hyphen) to span across multiple columns.",
              "hint": "Replace 'col-span=\"2\"' with 'colspan=\"2\"'.",
              "type": "attribute"
            },
            {
              "id": "t2_m4",
              "line": 8,
              "faultyPattern": "</row>",
              "fixedReplacement": "</tr>",
              "title": "Invalid Closing Tag </row>",
              "description": "Close table rows with </tr> instead of </row>.",
              "hint": "Replace </row> with </tr>.",
              "type": "structure"
            }
          ]
        }
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 560px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Team Shift & Coverage Matrix</h2>\n  <table style=\"width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;\">\n    <thead>\n      <tr style=\"border-bottom: 2px solid #334155; color: #94a3b8;\">\n        <th style=\"padding: 10px;\">Region</th>\n        <th style=\"padding: 10px;\">Engineer</th>\n        <th style=\"padding: 10px;\">Coverage</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td rowspan=\"2\" style=\"padding: 10px; font-weight: 700; color: #38bdf8; vertical-align: top; border-right: 1px solid #1e293b;\">US-East</td>\n        <td style=\"padding: 10px; color: #e2e8f0;\">Alex Chen</td>\n        <td style=\"padding: 10px; color: #34d399;\">Morning Shift</td>\n      </tr>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td style=\"padding: 10px; color: #e2e8f0;\">Maria Santos</td>\n        <td style=\"padding: 10px; color: #34d399;\">Evening Shift</td>\n      </tr>\n      <tr style=\"background: #1e293b;\">\n        <td colspan=\"3\" style=\"padding: 10px; text-align: center; font-weight: 600; color: #94a3b8;\">All 24/7 on-call rotations active</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "faultyCode": "<div style=\"max-width: 560px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Team Shift & Coverage Matrix</h2>\n  <table style=\"width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;\">\n    <thead>\n      <tr style=\"border-bottom: 2px solid #334155; color: #94a3b8;\">\n        <th style=\"padding: 10px;\">Region</th>\n        <th style=\"padding: 10px;\">Engineer</th>\n        <th style=\"padding: 10px;\">Coverage</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td row-span=\"2\" style=\"padding: 10px; font-weight: 700; color: #38bdf8; vertical-align: top; border-right: 1px solid #1e293b;\">US-East</td>\n        <td style=\"padding: 10px; color: #e2e8f0;\">Alex Chen</td>\n        <td style=\"padding: 10px; color: #34d399;\">Morning Shift</td>\n      </tr>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td style=\"padding: 10px; color: #e2e8f0;\">Maria Santos</td>\n        <td style=\"padding: 10px; color: #34d399;\">Evening Shift</td>\n      </tr>\n      <tr style=\"background: #1e293b;\">\n        <td colspan=\"all\" style=\"padding: 10px; text-align: center; font-weight: 600; color: #94a3b8;\">All 24/7 on-call rotations active</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "errors": [
            {
              "id": "t2_h1",
              "line": 13,
              "faultyPattern": "row-span=\"2\"",
              "fixedReplacement": "rowspan=\"2\"",
              "title": "Hyphenated row-span Attribute",
              "description": "HTML cell merging uses 'rowspan' without a hyphen.",
              "hint": "Change row-span=\"2\" to rowspan=\"2\".",
              "type": "attribute"
            },
            {
              "id": "t2_h2",
              "line": 23,
              "faultyPattern": "colspan=\"all\"",
              "fixedReplacement": "colspan=\"3\"",
              "title": "Non-numeric colspan Value",
              "description": "The 'colspan' attribute requires a positive integer representing the number of columns spanned (in this table, 3 columns).",
              "hint": "Change colspan=\"all\" to colspan=\"3\".",
              "type": "attribute"
            }
          ]
        }
      }
    }
  },
  {
    "id": 3,
    "title": "3. Forms: Labels, Inputs, Dropdown, Checkbox & Button",
    "category": "HTML",
    "description": "Build interactive, accessible forms using <label>, inputs (text, number, password, date, color, file), <select> dropdowns, checkboxes, and buttons.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 440px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Account Access</h2>\n  <form style=\"display: flex; flex-direction: column; gap: 14px;\">\n    <div>\n      <label for=\"userEmail\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Email Address</label>\n      <input type=\"email\" id=\"userEmail\" placeholder=\"developer@example.com\" style=\"width: 100%; box-sizing: border-box; padding: 10px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 14px;\">\n    </div>\n    <div>\n      <label for=\"userPass\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Password</label>\n      <input type=\"password\" id=\"userPass\" placeholder=\"••••••••\" style=\"width: 100%; box-sizing: border-box; padding: 10px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 14px;\">\n    </div>\n    <button type=\"submit\" style=\"padding: 10px 16px; background: #0284c7; color: #fff; font-weight: 600; font-size: 14px; border: none; border-radius: 6px; cursor: pointer;\">Sign In</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 440px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Account Access</h2>\n  <form style=\"display: flex; flex-direction: column; gap: 14px;\">\n    <div>\n      <label target=\"userEmail\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Email Address</label>\n      <input type=\"email\" id=\"userEmail\" placeholder=\"developer@example.com\" style=\"width: 100%; box-sizing: border-box; padding: 10px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 14px;\">\n    </div>\n    <div>\n      <label for=\"userPass\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Password</label>\n      <input type=\"pass\" id=\"userPass\" placeholder=\"••••••••\" style=\"width: 100%; box-sizing: border-box; padding: 10px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 14px;\">\n    </div>\n    <button type=\"submit\" style=\"padding: 10px 16px; background: #0284c7; color: #fff; font-weight: 600; font-size: 14px; border: none; border-radius: 6px; cursor: pointer;\">Sign In</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t3_s1",
              "line": 5,
              "faultyPattern": "target=\"userEmail\"",
              "fixedReplacement": "for=\"userEmail\"",
              "title": "Invalid Label Target Attribute",
              "description": "HTML <label> elements associate with form inputs using the 'for' attribute, matching the input's 'id'. 'target' is used on links.",
              "hint": "Replace target=\"userEmail\" with for=\"userEmail\".",
              "type": "attribute"
            },
            {
              "id": "t3_s2",
              "line": 10,
              "faultyPattern": "type=\"pass\"",
              "fixedReplacement": "type=\"password\"",
              "title": "Invalid Input Type 'pass'",
              "description": "To mask characters in a password field, use type=\"password\". type=\"pass\" is unrecognized.",
              "hint": "Change type=\"pass\" to type=\"password\".",
              "type": "attribute"
            }
          ]
        }
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Profile Configuration</h2>\n  <form style=\"display: flex; flex-direction: column; gap: 14px;\">\n    <div>\n      <label for=\"experienceYears\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Years of Experience</label>\n      <input type=\"number\" id=\"experienceYears\" min=\"0\" max=\"40\" value=\"5\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n    </div>\n    <div>\n      <label for=\"startDate\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Available Start Date</label>\n      <input type=\"date\" id=\"startDate\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n    </div>\n    <div>\n      <label for=\"primaryRole\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Primary Specialization</label>\n      <select id=\"primaryRole\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n        <option value=\"frontend\">Frontend Architect</option>\n        <option value=\"backend\">Backend Engineer</option>\n        <option value=\"fullstack\">Fullstack Lead</option>\n      </select>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px;\">\n      <input type=\"checkbox\" id=\"newsletterAgree\" checked style=\"accent-color: #0284c7;\">\n      <label for=\"newsletterAgree\" style=\"font-size: 13px; color: #cbd5e1; cursor: pointer;\">Receive monthly tech updates</label>\n    </div>\n    <button type=\"submit\" style=\"padding: 10px 16px; background: #0284c7; color: #fff; font-weight: 600; font-size: 14px; border: none; border-radius: 6px; cursor: pointer;\">Save Profile</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Profile Configuration</h2>\n  <form style=\"display: flex; flex-direction: column; gap: 14px;\">\n    <div>\n      <label for=\"experienceYears\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Years of Experience</label>\n      <input type=\"number\" id=\"experienceYears\" min=\"0\" max=\"40\" value=\"5\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n    </div>\n    <div>\n      <label for=\"startDate\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Available Start Date</label>\n      <input type=\"date\" id=\"startDate\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n    </div>\n    <div>\n      <label for=\"primaryRole\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Primary Specialization</label>\n      <dropdown id=\"primaryRole\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n        <option value=\"frontend\">Frontend Architect</option>\n        <option value=\"backend\">Backend Engineer</option>\n        <option value=\"fullstack\">Fullstack Lead</option>\n      </dropdown>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px;\">\n      <input type=\"check\" id=\"newsletterAgree\" checked style=\"accent-color: #0284c7;\">\n      <label for=\"newsletterAgree\" style=\"font-size: 13px; color: #cbd5e1; cursor: pointer;\">Receive monthly tech updates</label>\n    </div>\n    <button action=\"submit\" style=\"padding: 10px 16px; background: #0284c7; color: #fff; font-weight: 600; font-size: 14px; border: none; border-radius: 6px; cursor: pointer;\">Save Profile</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t3_m1",
              "line": 15,
              "faultyPattern": "<dropdown id=\"primaryRole\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n        <option value=\"frontend\">Frontend Architect</option>\n        <option value=\"backend\">Backend Engineer</option>\n        <option value=\"fullstack\">Fullstack Lead</option>\n      </dropdown>",
              "fixedReplacement": "<select id=\"primaryRole\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n        <option value=\"frontend\">Frontend Architect</option>\n        <option value=\"backend\">Backend Engineer</option>\n        <option value=\"fullstack\">Fullstack Lead</option>\n      </select>",
              "title": "Invalid HTML Tag <dropdown>",
              "description": "HTML dropdown selection menus use the <select> tag, not <dropdown>.",
              "hint": "Replace <dropdown> and </dropdown> with <select> and </select>.",
              "type": "syntax"
            },
            {
              "id": "t3_m2",
              "line": 22,
              "faultyPattern": "type=\"check\"",
              "fixedReplacement": "type=\"checkbox\"",
              "title": "Invalid Input Type 'check'",
              "description": "HTML checkbox inputs require type=\"checkbox\", not type=\"check\".",
              "hint": "Change type=\"check\" to type=\"checkbox\".",
              "type": "attribute"
            },
            {
              "id": "t3_m3",
              "line": 25,
              "faultyPattern": "action=\"submit\"",
              "fixedReplacement": "type=\"submit\"",
              "title": "Invalid Button Attribute 'action'",
              "description": "Button behavior is defined using the 'type' attribute (e.g. type=\"submit\" or type=\"button\"). 'action' belongs on <form>.",
              "hint": "Change action=\"submit\" to type=\"submit\".",
              "type": "attribute"
            }
          ]
        }
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Creative Studio Asset Upload</h2>\n  <form style=\"display: flex; flex-direction: column; gap: 14px;\">\n    <div>\n      <label for=\"themeColor\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Brand Primary Color</label>\n      <input type=\"color\" id=\"themeColor\" value=\"#0284c7\" style=\"width: 60px; height: 38px; border: 1px solid #334155; border-radius: 6px; background: #1e293b; cursor: pointer;\">\n    </div>\n    <div>\n      <label for=\"avatarUpload\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Profile Image File</label>\n      <input type=\"file\" id=\"avatarUpload\" accept=\"image/png, image/jpeg\" style=\"font-size: 13px; color: #cbd5e1;\">\n    </div>\n    <div>\n      <label for=\"rolePref\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Preferred Workspace</label>\n      <select id=\"rolePref\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n        <option value=\"cloud\">Cloud IDE</option>\n        <option value=\"local\" selected>Local Devcontainer</option>\n      </select>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px;\">\n      <input type=\"checkbox\" id=\"termsAck\" checked style=\"accent-color: #0284c7;\">\n      <label for=\"termsAck\" style=\"font-size: 13px; color: #cbd5e1; cursor: pointer;\">Accept open source license</label>\n    </div>\n    <button type=\"submit\" style=\"padding: 10px 16px; background: #0284c7; color: #fff; font-weight: 600; font-size: 14px; border: none; border-radius: 6px; cursor: pointer;\">Publish Assets</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #1e293b;\">\n  <h2 style=\"font-size: 18px; margin: 0 0 16px 0; color: #38bdf8;\">Creative Studio Asset Upload</h2>\n  <form style=\"display: flex; flex-direction: column; gap: 14px;\">\n    <div>\n      <label for=\"themeColor\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Brand Primary Color</label>\n      <input type=\"colour\" id=\"themeColor\" value=\"#0284c7\" style=\"width: 60px; height: 38px; border: 1px solid #334155; border-radius: 6px; background: #1e293b; cursor: pointer;\">\n    </div>\n    <div>\n      <label for=\"avatarUpload\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Profile Image File</label>\n      <input type=\"upload\" id=\"avatarUpload\" accept=\"image/png, image/jpeg\" style=\"font-size: 13px; color: #cbd5e1;\">\n    </div>\n    <div>\n      <label for=\"rolePref\" style=\"display: block; font-size: 12px; font-weight: 600; color: #94a3b8; margin-bottom: 6px;\">Preferred Workspace</label>\n      <select id=\"rolePref\" style=\"width: 100%; box-sizing: border-box; padding: 9px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff;\">\n        <option value=\"cloud\">Cloud IDE</option>\n        <option value=\"local\" check=\"true\">Local Devcontainer</option>\n      </select>\n    </div>\n    <div style=\"display: flex; align-items: center; gap: 8px;\">\n      <input type=\"checkbox\" id=\"termsAck\" isChecked style=\"accent-color: #0284c7;\">\n      <label for=\"termsAck\" style=\"font-size: 13px; color: #cbd5e1; cursor: pointer;\">Accept open source license</label>\n    </div>\n    <button type=\"submit\" style=\"padding: 10px 16px; background: #0284c7; color: #fff; font-weight: 600; font-size: 14px; border: none; border-radius: 6px; cursor: pointer;\">Publish Assets</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t3_h1",
              "line": 6,
              "faultyPattern": "type=\"colour\"",
              "fixedReplacement": "type=\"color\"",
              "title": "Invalid Input Type 'colour'",
              "description": "HTML color pickers use the American English spelling type=\"color\".",
              "hint": "Change type=\"colour\" to type=\"color\".",
              "type": "attribute"
            },
            {
              "id": "t3_h2",
              "line": 10,
              "faultyPattern": "type=\"upload\"",
              "fixedReplacement": "type=\"file\"",
              "title": "Invalid Input Type 'upload'",
              "description": "File picker inputs in HTML are declared with type=\"file\", not type=\"upload\".",
              "hint": "Change type=\"upload\" to type=\"file\".",
              "type": "attribute"
            },
            {
              "id": "t3_h3",
              "line": 16,
              "faultyPattern": "check=\"true\"",
              "fixedReplacement": "selected",
              "title": "Invalid Option Selection Attribute",
              "description": "In a <select> dropdown, the default selected item uses the boolean attribute 'selected', not 'check=\"true\"'.",
              "hint": "Replace check=\"true\" with selected.",
              "type": "attribute"
            },
            {
              "id": "t3_h4",
              "line": 20,
              "faultyPattern": "isChecked",
              "fixedReplacement": "checked",
              "title": "Invalid Checkbox State Attribute",
              "description": "In standard HTML, a pre-checked checkbox uses the boolean attribute 'checked' (not 'isChecked').",
              "hint": "Replace isChecked with checked.",
              "type": "attribute"
            }
          ]
        }
      }
    }
  },
  {
    "id": 4,
    "title": "4. Box Model: Margin, Padding & Border",
    "category": "CSS",
    "description": "Master CSS box model dimensions: margin spacing, internal padding, border styles, and box-sizing calculation.",
    "allowedFrameworks": [
      "css"
    ],
    "difficulties": {
      "simple": {
        "css": {
          "targetHtml": "<style>\n  .metric-card {\n    max-width: 440px;\n    margin: 20px auto;\n    padding: 24px;\n    border: 2px solid #38bdf8;\n    border-radius: 12px;\n    background: #0f172a;\n    color: #f8fafc;\n    font-family: sans-serif;\n  }\n</style>\n<div class=\"metric-card\">\n  <h3 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Cluster Health</h3>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 14px;\">All pods are operating within normal CPU and memory thresholds.</p>\n</div>",
          "faultyCode": "<style>\n  .metric-card {\n    max-width: 440px;\n    margin: 20px auto;\n    padding: 24;\n    border: 2px line #38bdf8;\n    border-radius: 12px;\n    background: #0f172a;\n    color: #f8fafc;\n    font-family: sans-serif;\n  }\n</style>\n<div class=\"metric-card\">\n  <h3 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Cluster Health</h3>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 14px;\">All pods are operating within normal CPU and memory thresholds.</p>\n</div>",
          "errors": [
            {
              "id": "t4_s1",
              "line": 5,
              "faultyPattern": "padding: 24;",
              "fixedReplacement": "padding: 24px;",
              "title": "Missing CSS Unit on Padding",
              "description": "Non-zero CSS dimensions require a unit such as 'px'. '24' without a unit is ignored by browsers.",
              "hint": "Change padding: 24; to padding: 24px;.",
              "type": "syntax"
            },
            {
              "id": "t4_s2",
              "line": 6,
              "faultyPattern": "border: 2px line #38bdf8;",
              "fixedReplacement": "border: 2px solid #38bdf8;",
              "title": "Invalid Border Style 'line'",
              "description": "CSS border-style must be a valid keyword such as 'solid', 'dashed', or 'dotted'. 'line' is invalid.",
              "hint": "Replace 'line' with 'solid'.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "css": {
          "targetHtml": "<style>\n  .pricing-box {\n    box-sizing: border-box;\n    width: 100%;\n    max-width: 460px;\n    margin: 20px auto;\n    padding: 20px 24px;\n    border: 2px dashed #0284c7;\n    border-radius: 12px;\n    background: #0f172a;\n    color: #f8fafc;\n    font-family: sans-serif;\n  }\n</style>\n<div class=\"pricing-box\">\n  <h4 style=\"margin: 0 0 6px 0; color: #38bdf8; font-size: 16px;\">Enterprise Tier</h4>\n  <p style=\"margin: 0; color: #cbd5e1; font-size: 13px;\">Dedicated infrastructure with 99.99% uptime guarantee.</p>\n</div>",
          "faultyCode": "<style>\n  .pricing-box {\n    box-sizing: border;\n    width: 100%;\n    max-width: 460px;\n    margin: 20px center;\n    padding: 20px 24px;\n    border: 2px dashed;\n    border-radius: 12px;\n    background: #0f172a;\n    color: #f8fafc;\n    font-family: sans-serif;\n  }\n</style>\n<div class=\"pricing-box\">\n  <h4 style=\"margin: 0 0 6px 0; color: #38bdf8; font-size: 16px;\">Enterprise Tier</h4>\n  <p style=\"margin: 0; color: #cbd5e1; font-size: 13px;\">Dedicated infrastructure with 99.99% uptime guarantee.</p>\n</div>",
          "errors": [
            {
              "id": "t4_m1",
              "line": 3,
              "faultyPattern": "box-sizing: border;",
              "fixedReplacement": "box-sizing: border-box;",
              "title": "Invalid box-sizing Value",
              "description": "Valid values for box-sizing are 'border-box' and 'content-box'. 'border' alone is invalid.",
              "hint": "Change box-sizing: border; to box-sizing: border-box;.",
              "type": "syntax"
            },
            {
              "id": "t4_m2",
              "line": 6,
              "faultyPattern": "margin: 20px center;",
              "fixedReplacement": "margin: 20px auto;",
              "title": "Invalid Margin Keyword 'center'",
              "description": "To center a block container horizontally, use 'auto' for the left/right margins, not 'center'.",
              "hint": "Replace 'center' with 'auto'.",
              "type": "syntax"
            },
            {
              "id": "t4_m3",
              "line": 8,
              "faultyPattern": "border: 2px dashed;",
              "fixedReplacement": "border: 2px dashed #0284c7;",
              "title": "Incomplete Border Shorthand Color",
              "description": "The border shorthand requires a width, style, and color. Add '#0284c7' for high-contrast visibility.",
              "hint": "Use border: 2px dashed #0284c7;.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "css": {
          "targetHtml": "<style>\n  .audit-card {\n    box-sizing: border-box;\n    max-width: 480px;\n    margin: 24px auto;\n    padding: 14px 20px 18px 20px;\n    border: 1px solid #334155;\n    border-radius: 12px;\n    background: #0f172a;\n    color: #f8fafc;\n    font-family: sans-serif;\n  }\n</style>\n<div class=\"audit-card\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;\">\n    <span style=\"color: #38bdf8; font-weight: 700; font-size: 14px;\">Security Audit</span>\n    <span style=\"color: #34d399; font-size: 12px;\">Passed 100%</span>\n  </div>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Boundary encapsulation verified across all DOM containers.</p>\n</div>",
          "faultyCode": "<style>\n  .audit-card {\n    box-sizing: padding-box;\n    max-width: 480px;\n    margin-horizontal: auto;\n    padding: 14px 20px 18px 20px 10px;\n    border: 1px solid #334155;\n    border-radius: 12px 12px;\n    background: #0f172a;\n    color: #f8fafc;\n    font-family: sans-serif;\n  }\n</style>\n<div class=\"audit-card\">\n  <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;\">\n    <span style=\"color: #38bdf8; font-weight: 700; font-size: 14px;\">Security Audit</span>\n    <span style=\"color: #34d399; font-size: 12px;\">Passed 100%</span>\n  </div>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Boundary encapsulation verified across all DOM containers.</p>\n</div>",
          "errors": [
            {
              "id": "t4_h1",
              "line": 3,
              "faultyPattern": "box-sizing: padding-box;",
              "fixedReplacement": "box-sizing: border-box;",
              "title": "Obsolete/Invalid 'padding-box'",
              "description": "'padding-box' has been removed from modern web standards. Use 'border-box'.",
              "hint": "Change box-sizing to border-box.",
              "type": "syntax"
            },
            {
              "id": "t4_h2",
              "line": 5,
              "faultyPattern": "margin-horizontal: auto;",
              "fixedReplacement": "margin: 24px auto;",
              "title": "Invalid Property 'margin-horizontal'",
              "description": "Standard CSS uses 'margin: 24px auto;' or 'margin-inline: auto;', not 'margin-horizontal'.",
              "hint": "Use margin: 24px auto;.",
              "type": "syntax"
            },
            {
              "id": "t4_h3",
              "line": 6,
              "faultyPattern": "padding: 14px 20px 18px 20px 10px;",
              "fixedReplacement": "padding: 14px 20px 18px 20px;",
              "title": "Too Many Values in Padding Shorthand",
              "description": "CSS padding shorthand accepts at most 4 values (top, right, bottom, left). 5 values cause the entire declaration to fail.",
              "hint": "Remove the 5th value: padding: 14px 20px 18px 20px;.",
              "type": "syntax"
            },
            {
              "id": "t4_h4",
              "line": 8,
              "faultyPattern": "border-radius: 12px 12px;",
              "fixedReplacement": "border-radius: 12px;",
              "title": "Redundant Two-Value Border Radius",
              "description": "When applying uniform rounding across all 4 corners, specify a single radius value.",
              "hint": "Change border-radius: 12px 12px; to border-radius: 12px;.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 5,
    "title": "5. Flex & Flex Properties",
    "category": "CSS",
    "description": "Build flexible 1D layouts with display: flex, justify-content, align-items, flex-direction, gap, and flex-wrap.",
    "allowedFrameworks": [
      "css"
    ],
    "difficulties": {
      "simple": {
        "css": {
          "targetHtml": "<style>\n  .nav-bar {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    max-width: 520px;\n    margin: 20px auto;\n    padding: 12px 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 10px;\n    font-family: sans-serif;\n  }\n</style>\n<nav class=\"nav-bar\">\n  <div style=\"font-weight: 700; color: #38bdf8;\">DevSpace</div>\n  <div style=\"display: flex; gap: 16px; font-size: 13px;\">\n    <a href=\"#\" style=\"color: #f8fafc; text-decoration: none;\">Projects</a>\n    <a href=\"#\" style=\"color: #94a3b8; text-decoration: none;\">Docs</a>\n  </div>\n</nav>",
          "faultyCode": "<style>\n  .nav-bar {\n    display: flexible;\n    justify-content: space-between;\n    align-items: middle;\n    max-width: 520px;\n    margin: 20px auto;\n    padding: 12px 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 10px;\n    font-family: sans-serif;\n  }\n</style>\n<nav class=\"nav-bar\">\n  <div style=\"font-weight: 700; color: #38bdf8;\">DevSpace</div>\n  <div style=\"display: flex; gap: 16px; font-size: 13px;\">\n    <a href=\"#\" style=\"color: #f8fafc; text-decoration: none;\">Projects</a>\n    <a href=\"#\" style=\"color: #94a3b8; text-decoration: none;\">Docs</a>\n  </div>\n</nav>",
          "errors": [
            {
              "id": "t5_s1",
              "line": 3,
              "faultyPattern": "display: flexible;",
              "fixedReplacement": "display: flex;",
              "title": "Invalid display Property 'flexible'",
              "description": "To activate the flexbox layout module on a container, use 'display: flex;'. 'flexible' is invalid.",
              "hint": "Change display: flexible; to display: flex;.",
              "type": "syntax"
            },
            {
              "id": "t5_s2",
              "line": 5,
              "faultyPattern": "align-items: middle;",
              "fixedReplacement": "align-items: center;",
              "title": "Invalid align-items Keyword 'middle'",
              "description": "In flexbox, cross-axis alignment uses 'center', not 'middle' (which is only for vertical-align).",
              "hint": "Change align-items: middle; to align-items: center;.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "css": {
          "targetHtml": "<style>\n  .badge-container {\n    display: flex;\n    flex-direction: row;\n    flex-wrap: wrap;\n    justify-content: space-evenly;\n    gap: 16px;\n    max-width: 480px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .tag {\n    padding: 8px 16px;\n    background: #1e293b;\n    color: #38bdf8;\n    border-radius: 20px;\n    font-size: 13px;\n    font-weight: 600;\n  }\n</style>\n<div class=\"badge-container\">\n  <div class=\"tag\">TypeScript</div>\n  <div class=\"tag\">React 19</div>\n  <div class=\"tag\">GraphQL</div>\n  <div class=\"tag\">Docker</div>\n</div>",
          "faultyCode": "<style>\n  .badge-container {\n    display: flex;\n    flex-direction: row;\n    flex-wrap: wrapping;\n    justify-content: space-evenly-spaced;\n    gap: 16;\n    max-width: 480px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .tag {\n    padding: 8px 16px;\n    background: #1e293b;\n    color: #38bdf8;\n    border-radius: 20px;\n    font-size: 13px;\n    font-weight: 600;\n  }\n</style>\n<div class=\"badge-container\">\n  <div class=\"tag\">TypeScript</div>\n  <div class=\"tag\">React 19</div>\n  <div class=\"tag\">GraphQL</div>\n  <div class=\"tag\">Docker</div>\n</div>",
          "errors": [
            {
              "id": "t5_m1",
              "line": 5,
              "faultyPattern": "flex-wrap: wrapping;",
              "fixedReplacement": "flex-wrap: wrap;",
              "title": "Invalid flex-wrap Value 'wrapping'",
              "description": "Valid values for flex-wrap are 'nowrap', 'wrap', and 'wrap-reverse'. 'wrapping' is invalid.",
              "hint": "Change flex-wrap: wrapping; to flex-wrap: wrap;.",
              "type": "syntax"
            },
            {
              "id": "t5_m2",
              "line": 6,
              "faultyPattern": "justify-content: space-evenly-spaced;",
              "fixedReplacement": "justify-content: space-evenly;",
              "title": "Invalid justify-content Keyword",
              "description": "The CSS standard keyword for equal distribution is 'space-evenly', not 'space-evenly-spaced'.",
              "hint": "Use justify-content: space-evenly;.",
              "type": "syntax"
            },
            {
              "id": "t5_m3",
              "line": 7,
              "faultyPattern": "gap: 16;",
              "fixedReplacement": "gap: 16px;",
              "title": "Missing Unit on Flex gap",
              "description": "The 'gap' property requires a unit like 'px' or 'rem'.",
              "hint": "Change gap: 16; to gap: 16px;.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "css": {
          "targetHtml": "<style>\n  .app-shell {\n    display: flex;\n    flex-direction: column;\n    max-width: 500px;\n    margin: 20px auto;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    overflow: hidden;\n    font-family: sans-serif;\n  }\n  .app-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 16px;\n    background: #1e293b;\n    color: #38bdf8;\n    font-weight: 700;\n  }\n  .app-content {\n    flex-grow: 1;\n    align-self: center;\n    padding: 24px;\n    color: #f8fafc;\n  }\n</style>\n<div class=\"app-shell\">\n  <header class=\"app-header\">\n    <span>Admin Gateway</span>\n    <span style=\"font-size: 12px; color: #34d399;\">Active</span>\n  </header>\n  <main class=\"app-content\">\n    <p style=\"margin: 0;\">Microservices telemetry running with automated autoscaling.</p>\n  </main>\n</div>",
          "faultyCode": "<style>\n  .app-shell {\n    display: flex;\n    flex-direction: vertical;\n    max-width: 500px;\n    margin: 20px auto;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    overflow: hidden;\n    font-family: sans-serif;\n  }\n  .app-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 16px;\n    background: #1e293b;\n    color: #38bdf8;\n    font-weight: 700;\n  }\n  .app-content {\n    flex-grow: yes;\n    align-self: baseline-center;\n    padding: 24px;\n    color: #f8fafc;\n  }\n</style>\n<div class=\"app-shell\">\n  <header class=\"app-header\">\n    <span>Admin Gateway</span>\n    <span style=\"font-size: 12px; color: #34d399;\">Active</span>\n  </header>\n  <main class=\"app-content\">\n    <p style=\"margin: 0;\">Microservices telemetry running with automated autoscaling.</p>\n  </main>\n</div>",
          "errors": [
            {
              "id": "t5_h1",
              "line": 4,
              "faultyPattern": "flex-direction: vertical;",
              "fixedReplacement": "flex-direction: column;",
              "title": "Invalid flex-direction Keyword 'vertical'",
              "description": "To stack flex items vertically, use 'flex-direction: column;'. 'vertical' is not valid CSS.",
              "hint": "Change flex-direction: vertical; to flex-direction: column;.",
              "type": "syntax"
            },
            {
              "id": "t5_h2",
              "line": 23,
              "faultyPattern": "flex-grow: yes;",
              "fixedReplacement": "flex-grow: 1;",
              "title": "Invalid flex-grow Value 'yes'",
              "description": "flex-grow accepts unitless positive numbers representing growth factor, e.g. 1.",
              "hint": "Change flex-grow: yes; to flex-grow: 1;.",
              "type": "syntax"
            },
            {
              "id": "t5_h3",
              "line": 24,
              "faultyPattern": "align-self: baseline-center;",
              "fixedReplacement": "align-self: center;",
              "title": "Invalid align-self Keyword",
              "description": "Valid align-self values include 'auto', 'flex-start', 'flex-end', 'center', 'baseline', and 'stretch'.",
              "hint": "Use align-self: center;.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 6,
    "title": "6. Grid & Grid Properties",
    "category": "CSS",
    "description": "Design 2D layouts using display: grid, grid-template-columns, grid-template-rows, repeat(), fr units, gap, and grid-column spanning.",
    "allowedFrameworks": [
      "css"
    ],
    "difficulties": {
      "simple": {
        "css": {
          "targetHtml": "<style>\n  .photo-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n    max-width: 500px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .grid-card {\n    background: #1e293b;\n    padding: 16px;\n    border-radius: 8px;\n    text-align: center;\n    color: #38bdf8;\n    font-weight: 600;\n    font-size: 13px;\n  }\n</style>\n<div class=\"photo-grid\">\n  <div class=\"grid-card\">UI Design</div>\n  <div class=\"grid-card\">API Layer</div>\n  <div class=\"grid-card\">Database</div>\n</div>",
          "faultyCode": "<style>\n  .photo-grid {\n    display: grids;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16;\n    max-width: 500px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .grid-card {\n    background: #1e293b;\n    padding: 16px;\n    border-radius: 8px;\n    text-align: center;\n    color: #38bdf8;\n    font-weight: 600;\n    font-size: 13px;\n  }\n</style>\n<div class=\"photo-grid\">\n  <div class=\"grid-card\">UI Design</div>\n  <div class=\"grid-card\">API Layer</div>\n  <div class=\"grid-card\">Database</div>\n</div>",
          "errors": [
            {
              "id": "t6_s1",
              "line": 3,
              "faultyPattern": "display: grids;",
              "fixedReplacement": "display: grid;",
              "title": "Invalid display Property 'grids'",
              "description": "CSS Grid is enabled via 'display: grid;'. The plural 'grids' is invalid.",
              "hint": "Change display: grids; to display: grid;.",
              "type": "syntax"
            },
            {
              "id": "t6_s2",
              "line": 5,
              "faultyPattern": "gap: 16;",
              "fixedReplacement": "gap: 16px;",
              "title": "Missing Unit on Grid Gap",
              "description": "Grid gap dimensions require a unit such as 'px'.",
              "hint": "Change gap: 16; to gap: 16px;.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "css": {
          "targetHtml": "<style>\n  .dashboard-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n    max-width: 520px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .featured-cell {\n    grid-column: span 2;\n    background: #0284c7;\n    color: #fff;\n    padding: 16px;\n    border-radius: 8px;\n    font-weight: 700;\n  }\n  .single-cell {\n    background: #1e293b;\n    color: #cbd5e1;\n    padding: 16px;\n    border-radius: 8px;\n    text-align: center;\n  }\n</style>\n<div class=\"dashboard-grid\">\n  <div class=\"featured-cell\">Primary Analytics (Span 2)</div>\n  <div class=\"single-cell\">Latency 4ms</div>\n</div>",
          "faultyCode": "<style>\n  .dashboard-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fra);\n    gap: 16px;\n    max-width: 520px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .featured-cell {\n    grid-column: span-2;\n    place-items: center-middle;\n    background: #0284c7;\n    color: #fff;\n    padding: 16px;\n    border-radius: 8px;\n    font-weight: 700;\n  }\n  .single-cell {\n    background: #1e293b;\n    color: #cbd5e1;\n    padding: 16px;\n    border-radius: 8px;\n    text-align: center;\n  }\n</style>\n<div class=\"dashboard-grid\">\n  <div class=\"featured-cell\">Primary Analytics (Span 2)</div>\n  <div class=\"single-cell\">Latency 4ms</div>\n</div>",
          "errors": [
            {
              "id": "t6_m1",
              "line": 4,
              "faultyPattern": "repeat(3, 1fra);",
              "fixedReplacement": "repeat(3, 1fr);",
              "title": "Invalid Grid Fraction Unit '1fra'",
              "description": "The CSS grid fractional unit is 'fr', not 'fra'.",
              "hint": "Change repeat(3, 1fra); to repeat(3, 1fr);.",
              "type": "syntax"
            },
            {
              "id": "t6_m2",
              "line": 14,
              "faultyPattern": "grid-column: span-2;",
              "fixedReplacement": "grid-column: span 2;",
              "title": "Invalid Hyphen in Column Span",
              "description": "CSS grid column spanning uses 'span 2' (with a space), not 'span-2'.",
              "hint": "Change grid-column: span-2; to grid-column: span 2;.",
              "type": "syntax"
            },
            {
              "id": "t6_m3",
              "line": 15,
              "faultyPattern": "    place-items: center-middle;\n",
              "fixedReplacement": "",
              "title": "Invalid place-items on Grid Item",
              "description": "place-items is a grid container alignment shorthand, and 'center-middle' is an invalid value. Remove it.",
              "hint": "Remove place-items: center-middle;.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "css": {
          "targetHtml": "<style>\n  .magazine-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n    grid-auto-flow: row;\n    gap: 16px;\n    max-width: 540px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .banner-item {\n    grid-column: 1 / -1;\n    background: #0284c7;\n    color: #fff;\n    padding: 16px;\n    border-radius: 8px;\n    font-weight: 700;\n  }\n  .sub-item {\n    background: #1e293b;\n    padding: 14px;\n    border-radius: 8px;\n    color: #cbd5e1;\n    font-size: 13px;\n  }\n</style>\n<div class=\"magazine-grid\">\n  <div class=\"banner-item\">Headline Release Notes</div>\n  <div class=\"sub-item\">Edge CDN Routing</div>\n  <div class=\"sub-item\">Telemetry Engine</div>\n</div>",
          "faultyCode": "<style>\n  .magazine-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(200, 1fr));\n    grid-auto-flow: rows;\n    gap: 16px;\n    max-width: 540px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .banner-item {\n    grid-column: 1 / -0;\n    background: #0284c7;\n    color: #fff;\n    padding: 16px;\n    border-radius: 8px;\n    font-weight: 700;\n  }\n  .sub-item {\n    background: #1e293b;\n    padding: 14px;\n    border-radius: 8px;\n    color: #cbd5e1;\n    font-size: 13px;\n  }\n</style>\n<div class=\"magazine-grid\">\n  <div class=\"banner-item\">Headline Release Notes</div>\n  <div class=\"sub-item\">Edge CDN Routing</div>\n  <div class=\"sub-item\">Telemetry Engine</div>\n</div>",
          "errors": [
            {
              "id": "t6_h1",
              "line": 4,
              "faultyPattern": "minmax(200, 1fr)",
              "fixedReplacement": "minmax(200px, 1fr)",
              "title": "Missing Unit in minmax() Definition",
              "description": "The minimum parameter in minmax() requires a unit like 'px' (e.g. minmax(200px, 1fr)).",
              "hint": "Change 200 to 200px.",
              "type": "syntax"
            },
            {
              "id": "t6_h2",
              "line": 5,
              "faultyPattern": "grid-auto-flow: rows;",
              "fixedReplacement": "grid-auto-flow: row;",
              "title": "Invalid Plural Keyword 'rows'",
              "description": "The grid-auto-flow property accepts 'row' or 'column' (singular), not 'rows'.",
              "hint": "Change grid-auto-flow: rows; to grid-auto-flow: row;.",
              "type": "syntax"
            },
            {
              "id": "t6_h3",
              "line": 15,
              "faultyPattern": "grid-column: 1 / -0;",
              "fixedReplacement": "grid-column: 1 / -1;",
              "title": "Invalid Grid Line Index -0",
              "description": "To span to the last grid line in an explicit track, use -1. In CSS Grid, -0 evaluates to 0 and is invalid.",
              "hint": "Change grid-column: 1 / -0; to grid-column: 1 / -1;.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 7,
    "title": "7. Media Queries",
    "category": "CSS",
    "description": "Responsive layouts and viewport adaptation using @media screen and (max-width / min-width).",
    "allowedFrameworks": [
      "css"
    ],
    "difficulties": {
      "simple": {
        "css": {
          "targetHtml": "<style>\n  .responsive-box {\n    display: flex;\n    flex-direction: row;\n    gap: 16px;\n    max-width: 500px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .card-pane {\n    flex: 1;\n    background: #1e293b;\n    padding: 16px;\n    border-radius: 8px;\n    color: #38bdf8;\n    text-align: center;\n  }\n  @media screen and (max-width: 768px) {\n    .responsive-box {\n      flex-direction: column;\n    }\n  }\n</style>\n<div class=\"responsive-box\">\n  <div class=\"card-pane\">Sidebar Nav</div>\n  <div class=\"card-pane\">Main Feed</div>\n</div>",
          "faultyCode": "<style>\n  .responsive-box {\n    display: flex;\n    flex-direction: row;\n    gap: 16px;\n    max-width: 500px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  .card-pane {\n    flex: 1;\n    background: #1e293b;\n    padding: 16px;\n    border-radius: 8px;\n    color: #38bdf8;\n    text-align: center;\n  }\n  @media screen (max-width: 768) {\n    .responsive-box {\n      flex-direction: column;\n    }\n  }\n</style>\n<div class=\"responsive-box\">\n  <div class=\"card-pane\">Sidebar Nav</div>\n  <div class=\"card-pane\">Main Feed</div>\n</div>",
          "errors": [
            {
              "id": "t7_s1",
              "line": 21,
              "faultyPattern": "@media screen (max-width: 768)",
              "fixedReplacement": "@media screen and (max-width: 768px)",
              "title": "Missing 'and' & 'px' Unit in Media Query",
              "description": "Media query conditions combining media type and media features require the 'and' operator and pixel units.",
              "hint": "Use @media screen and (max-width: 768px).",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "css": {
          "targetHtml": "<style>\n  .adaptive-nav {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    max-width: 520px;\n    margin: 20px auto;\n    padding: 16px 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n  }\n  @media (min-width: 640px) {\n    .adaptive-nav {\n      background: #131d31;\n      border-color: #38bdf8;\n    }\n  }\n  @media screen and (orientation: portrait) {\n    .nav-label {\n      color: #34d399;\n    }\n  }\n</style>\n<div class=\"adaptive-nav\">\n  <span class=\"nav-label\" style=\"font-weight: 700;\">NovaPlatform</span>\n  <span style=\"font-size: 13px; color: #94a3b8;\">Responsive Breakpoint</span>\n</div>",
          "faultyCode": "<style>\n  .adaptive-nav {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    max-width: 520px;\n    margin: 20px auto;\n    padding: 16px 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n  }\n  @media queries (min-width: 640px) {\n    .adaptive-nav {\n      background: #131d31;\n      border-color: #38bdf8;\n    }\n  }\n  @media screen and (orientation = portrait) {\n    .nav-label {\n      color: #34d399;\n    }\n  }\n</style>\n<div class=\"adaptive-nav\">\n  <span class=\"nav-label\" style=\"font-weight: 700;\">NovaPlatform</span>\n  <span style=\"font-size: 13px; color: #94a3b8;\">Responsive Breakpoint</span>\n</div>",
          "errors": [
            {
              "id": "t7_m1",
              "line": 14,
              "faultyPattern": "@media queries (min-width: 640px)",
              "fixedReplacement": "@media (min-width: 640px)",
              "title": "Invalid Keyword 'queries' in @media",
              "description": "Media queries start directly with '@media (feature: value)', not '@media queries'.",
              "hint": "Replace '@media queries' with '@media'.",
              "type": "syntax"
            },
            {
              "id": "t7_m2",
              "line": 20,
              "faultyPattern": "(orientation = portrait)",
              "fixedReplacement": "(orientation: portrait)",
              "title": "Equals Sign in Media Feature",
              "description": "CSS media features use colons (e.g. orientation: portrait), not equal signs.",
              "hint": "Change (orientation = portrait) to (orientation: portrait).",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "css": {
          "targetHtml": "<style>\n  .theme-box {\n    max-width: 500px;\n    margin: 20px auto;\n    padding: 24px;\n    background: #0f172a;\n    color: #f8fafc;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  @media only screen and (min-width: 768px) and (max-width: 1024px) {\n    .theme-box {\n      border-color: #38bdf8;\n    }\n  }\n  @media (prefers-color-scheme: dark) {\n    .theme-box {\n      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);\n    }\n  }\n</style>\n<div class=\"theme-box\">\n  <h3 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Adaptive Dark Palette</h3>\n  <p style=\"margin: 0; color: #cbd5e1; font-size: 14px;\">Color contrast and breakpoint thresholds verified across viewports.</p>\n</div>",
          "faultyCode": "<style>\n  .theme-box {\n    max-width: 500px;\n    margin: 20px auto;\n    padding: 24px;\n    background: #0f172a;\n    color: #f8fafc;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n  }\n  @media only-screen and (min-width: 768px) and (max-width: 1024) {\n    .theme-box {\n      border-color: #38bdf8;\n    }\n  }\n  @media (color-scheme: dark) {\n    .theme-box {\n      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);\n    }\n  }\n</style>\n<div class=\"theme-box\">\n  <h3 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Adaptive Dark Palette</h3>\n  <p style=\"margin: 0; color: #cbd5e1; font-size: 14px;\">Color contrast and breakpoint thresholds verified across viewports.</p>\n</div>",
          "errors": [
            {
              "id": "t7_h1",
              "line": 12,
              "faultyPattern": "only-screen",
              "fixedReplacement": "only screen",
              "title": "Hyphenated 'only-screen'",
              "description": "The 'only' keyword and 'screen' media type must be separated by a space: 'only screen'.",
              "hint": "Change only-screen to only screen.",
              "type": "syntax"
            },
            {
              "id": "t7_h2",
              "line": 12,
              "faultyPattern": "(max-width: 1024)",
              "fixedReplacement": "(max-width: 1024px)",
              "title": "Missing 'px' Unit on max-width",
              "description": "Viewport width queries require a unit like 'px'.",
              "hint": "Use (max-width: 1024px).",
              "type": "syntax"
            },
            {
              "id": "t7_h3",
              "line": 17,
              "faultyPattern": "@media (color-scheme: dark)",
              "fixedReplacement": "@media (prefers-color-scheme: dark)",
              "title": "Incorrect Media Feature Name",
              "description": "The standard user preference media feature is 'prefers-color-scheme', not 'color-scheme'.",
              "hint": "Change (color-scheme: dark) to (prefers-color-scheme: dark).",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 8,
    "title": "8. Position",
    "category": "CSS",
    "description": "Document positioning flow using static, relative, absolute, fixed, sticky, coordinates, and z-index layering.",
    "allowedFrameworks": [
      "css"
    ],
    "difficulties": {
      "simple": {
        "css": {
          "targetHtml": "<style>\n  .profile-card {\n    position: relative;\n    max-width: 440px;\n    margin: 24px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n  }\n  .status-badge {\n    position: absolute;\n    top: -8px;\n    right: 16px;\n    background: #0284c7;\n    color: #fff;\n    font-size: 11px;\n    font-weight: 700;\n    padding: 3px 10px;\n    border-radius: 12px;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);\n  }\n</style>\n<div class=\"profile-card\">\n  <span class=\"status-badge\">ONLINE</span>\n  <h4 style=\"margin: 0 0 6px 0; color: #38bdf8;\">DevOps Lead Engineer</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">On-call incident responder for primary Kubernetes cluster.</p>\n</div>",
          "faultyCode": "<style>\n  .profile-card {\n    position: fixed-relative;\n    max-width: 440px;\n    margin: 24px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n  }\n  .status-badge {\n    position: pinned;\n    top: -8px;\n    right: 16px;\n    background: #0284c7;\n    color: #fff;\n    font-size: 11px;\n    font-weight: 700;\n    padding: 3px 10px;\n    border-radius: 12px;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);\n  }\n</style>\n<div class=\"profile-card\">\n  <span class=\"status-badge\">ONLINE</span>\n  <h4 style=\"margin: 0 0 6px 0; color: #38bdf8;\">DevOps Lead Engineer</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">On-call incident responder for primary Kubernetes cluster.</p>\n</div>",
          "errors": [
            {
              "id": "t8_s1",
              "line": 3,
              "faultyPattern": "position: fixed-relative;",
              "fixedReplacement": "position: relative;",
              "title": "Invalid Position Keyword 'fixed-relative'",
              "description": "To create a positioning context for absolute children, use 'position: relative;'.",
              "hint": "Change position: fixed-relative; to position: relative;.",
              "type": "syntax"
            },
            {
              "id": "t8_s2",
              "line": 13,
              "faultyPattern": "position: pinned;",
              "fixedReplacement": "position: absolute;",
              "title": "Invalid Position Keyword 'pinned'",
              "description": "To position an element relative to its nearest positioned ancestor, use 'position: absolute;'.",
              "hint": "Change position: pinned; to position: absolute;.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "css": {
          "targetHtml": "<style>\n  .scroll-container {\n    height: 180px;\n    overflow-y: auto;\n    max-width: 460px;\n    margin: 20px auto;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    padding: 16px;\n    font-family: sans-serif;\n    color: #f8fafc;\n  }\n  .sticky-header {\n    position: sticky;\n    top: 0;\n    z-index: 10;\n    background: #1e293b;\n    padding: 10px 14px;\n    border-radius: 6px;\n    color: #38bdf8;\n    font-weight: 700;\n    font-size: 14px;\n    margin-bottom: 12px;\n  }\n</style>\n<div class=\"scroll-container\">\n  <div class=\"sticky-header\">API Endpoint Index</div>\n  <p style=\"color: #cbd5e1; font-size: 13px; line-height: 1.6; margin: 0 0 20px 0;\">\n    GET /v1/health<br>\n    POST /v1/auth/token<br>\n    GET /v1/deployments<br>\n    POST /v1/clusters/sync<br>\n    GET /v1/telemetry/metrics\n  </p>\n</div>",
          "faultyCode": "<style>\n  .scroll-container {\n    height: 180px;\n    overflow-y: auto;\n    max-width: 460px;\n    margin: 20px auto;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    padding: 16px;\n    font-family: sans-serif;\n    color: #f8fafc;\n  }\n  .sticky-header {\n    position: stick;\n    top: 0px;\n    z-index: top;\n    background: #1e293b;\n    padding: 10px 14px;\n    border-radius: 6px;\n    color: #38bdf8;\n    font-weight: 700;\n    font-size: 14px;\n    margin-bottom: 12px;\n  }\n</style>\n<div class=\"scroll-container\">\n  <div class=\"sticky-header\">API Endpoint Index</div>\n  <p style=\"color: #cbd5e1; font-size: 13px; line-height: 1.6; margin: 0 0 20px 0;\">\n    GET /v1/health<br>\n    POST /v1/auth/token<br>\n    GET /v1/deployments<br>\n    POST /v1/clusters/sync<br>\n    GET /v1/telemetry/metrics\n  </p>\n</div>",
          "errors": [
            {
              "id": "t8_m1",
              "line": 14,
              "faultyPattern": "position: stick;",
              "fixedReplacement": "position: sticky;",
              "title": "Invalid Position Keyword 'stick'",
              "description": "The CSS property for sticky positioning is 'position: sticky;', not 'stick'.",
              "hint": "Change position: stick; to position: sticky;.",
              "type": "syntax"
            },
            {
              "id": "t8_m2",
              "line": 16,
              "faultyPattern": "z-index: top;",
              "fixedReplacement": "z-index: 10;",
              "title": "Invalid z-index Keyword 'top'",
              "description": "z-index accepts an integer value (such as 10) or 'auto', not keywords like 'top'.",
              "hint": "Change z-index: top; to z-index: 10;.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "css": {
          "targetHtml": "<style>\n  .modal-overlay {\n    position: fixed;\n    inset: 0;\n    background: rgba(15, 23, 42, 0.75);\n    z-index: 1000;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    font-family: sans-serif;\n  }\n  .modal-dialog {\n    position: relative;\n    max-width: 440px;\n    width: 90%;\n    background: #1e293b;\n    border: 1px solid #334155;\n    border-radius: 12px;\n    padding: 24px;\n    color: #f8fafc;\n  }\n</style>\n<div class=\"modal-overlay\">\n  <div class=\"modal-dialog\">\n    <h3 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Cluster Confirmation</h3>\n    <p style=\"margin: 0; color: #cbd5e1; font-size: 14px;\">Confirming deployment roll-out to high-availability cluster.</p>\n  </div>\n</div>",
          "faultyCode": "<style>\n  .modal-overlay {\n    position: floating;\n    inset: 0px 0px 0px 0px;\n    background: rgba(15, 23, 42, 0.75);\n    z-index: 1000px;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    font-family: sans-serif;\n  }\n  .modal-dialog {\n    position: relative;\n    max-width: 440px;\n    width: 90%;\n    background: #1e293b;\n    border: 1px solid #334155;\n    border-radius: 12px;\n    padding: 24px;\n    color: #f8fafc;\n  }\n</style>\n<div class=\"modal-overlay\">\n  <div class=\"modal-dialog\">\n    <h3 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Cluster Confirmation</h3>\n    <p style=\"margin: 0; color: #cbd5e1; font-size: 14px;\">Confirming deployment roll-out to high-availability cluster.</p>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t8_h1",
              "line": 3,
              "faultyPattern": "position: floating;",
              "fixedReplacement": "position: fixed;",
              "title": "Invalid Position Keyword 'floating'",
              "description": "To fix a backdrop relative to the viewport, use 'position: fixed;'.",
              "hint": "Change position: floating; to position: fixed;.",
              "type": "syntax"
            },
            {
              "id": "t8_h2",
              "line": 4,
              "faultyPattern": "inset: 0px 0px 0px 0px;",
              "fixedReplacement": "inset: 0;",
              "title": "Redundant Inset Value",
              "description": "The inset shorthand for covering the entire viewport is simply 'inset: 0;'.",
              "hint": "Simplify to inset: 0;.",
              "type": "syntax"
            },
            {
              "id": "t8_h3",
              "line": 6,
              "faultyPattern": "z-index: 1000px;",
              "fixedReplacement": "z-index: 1000;",
              "title": "Unit on z-index Property",
              "description": "z-index is a unitless integer. Adding 'px' makes the declaration invalid.",
              "hint": "Change z-index: 1000px; to z-index: 1000;.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 9,
    "title": "9. Transform",
    "category": "CSS",
    "description": "2D and 3D spatial transformations using translate(), rotate(), scale(), skew(), and transform-origin.",
    "allowedFrameworks": [
      "css"
    ],
    "difficulties": {
      "simple": {
        "css": {
          "targetHtml": "<style>\n  .btn-wrapper {\n    display: flex;\n    justify-content: center;\n    padding: 40px;\n    font-family: sans-serif;\n  }\n  .interactive-btn {\n    padding: 12px 28px;\n    background: #0284c7;\n    color: #fff;\n    border: none;\n    border-radius: 8px;\n    font-weight: 700;\n    cursor: pointer;\n    transform: scale(1.1) rotate(5deg);\n  }\n</style>\n<div class=\"btn-wrapper\">\n  <button class=\"interactive-btn\">Deploy System</button>\n</div>",
          "faultyCode": "<style>\n  .btn-wrapper {\n    display: flex;\n    justify-content: center;\n    padding: 40px;\n    font-family: sans-serif;\n  }\n  .interactive-btn {\n    padding: 12px 28px;\n    background: #0284c7;\n    color: #fff;\n    border: none;\n    border-radius: 8px;\n    font-weight: 700;\n    cursor: pointer;\n    transform: zoom(1.1) rotate(5);\n  }\n</style>\n<div class=\"btn-wrapper\">\n  <button class=\"interactive-btn\">Deploy System</button>\n</div>",
          "errors": [
            {
              "id": "t9_s1",
              "line": 16,
              "faultyPattern": "zoom(1.1)",
              "fixedReplacement": "scale(1.1)",
              "title": "Invalid Transform Function 'zoom'",
              "description": "In CSS transform, scaling an element is done with the scale() function, not zoom().",
              "hint": "Change zoom(1.1) to scale(1.1).",
              "type": "syntax"
            },
            {
              "id": "t9_s2",
              "line": 16,
              "faultyPattern": "rotate(5)",
              "fixedReplacement": "rotate(5deg)",
              "title": "Missing Angular Unit on rotate()",
              "description": "CSS rotation angles require units like 'deg' (degrees) or 'rad' (radians).",
              "hint": "Change rotate(5) to rotate(5deg).",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "css": {
          "targetHtml": "<style>\n  .preview-card {\n    max-width: 440px;\n    margin: 30px auto;\n    padding: 24px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    transform: translateY(-8px) skewX(2deg);\n    transform-origin: center top;\n  }\n</style>\n<div class=\"preview-card\">\n  <h4 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Edge Accelerator</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Spatial transforms active with hardware GPU acceleration.</p>\n</div>",
          "faultyCode": "<style>\n  .preview-card {\n    max-width: 440px;\n    margin: 30px auto;\n    padding: 24px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    transform: moveY(-8px) skewX(2);\n    transform-origin: center top-edge;\n  }\n</style>\n<div class=\"preview-card\">\n  <h4 style=\"margin: 0 0 8px 0; color: #38bdf8;\">Edge Accelerator</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Spatial transforms active with hardware GPU acceleration.</p>\n</div>",
          "errors": [
            {
              "id": "t9_m1",
              "line": 10,
              "faultyPattern": "moveY(-8px)",
              "fixedReplacement": "translateY(-8px)",
              "title": "Invalid Transform Function 'moveY'",
              "description": "In CSS transform, vertical translation is done via translateY(), not moveY().",
              "hint": "Change moveY(-8px) to translateY(-8px).",
              "type": "syntax"
            },
            {
              "id": "t9_m2",
              "line": 10,
              "faultyPattern": "skewX(2)",
              "fixedReplacement": "skewX(2deg)",
              "title": "Missing Degree Unit on skewX",
              "description": "The skewX function requires angular units such as 'deg'.",
              "hint": "Change skewX(2) to skewX(2deg).",
              "type": "syntax"
            },
            {
              "id": "t9_m3",
              "line": 11,
              "faultyPattern": "transform-origin: center top-edge;",
              "fixedReplacement": "transform-origin: center top;",
              "title": "Invalid Keyword 'top-edge'",
              "description": "Valid vertical origin keywords are 'top', 'center', and 'bottom'. 'top-edge' is invalid.",
              "hint": "Change top-edge to top.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "css": {
          "targetHtml": "<style>\n  .isometric-card {\n    max-width: 420px;\n    margin: 40px auto;\n    padding: 24px;\n    background: #1e293b;\n    border: 1px solid #334155;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n    transform: translate(-10px, -10px) rotateZ(3deg) scaleX(1.05);\n  }\n</style>\n<div class=\"isometric-card\">\n  <h4 style=\"margin: 0 0 8px 0; color: #38bdf8;\">3D Perspective Surface</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Multi-axis matrix composition rendered with sub-pixel precision.</p>\n</div>",
          "faultyCode": "<style>\n  .isometric-card {\n    max-width: 420px;\n    margin: 40px auto;\n    padding: 24px;\n    background: #1e293b;\n    border: 1px solid #334155;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n    transform: translate(-10, -10) rotateZ(3degrees) scaleX(105%);\n  }\n</style>\n<div class=\"isometric-card\">\n  <h4 style=\"margin: 0 0 8px 0; color: #38bdf8;\">3D Perspective Surface</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Multi-axis matrix composition rendered with sub-pixel precision.</p>\n</div>",
          "errors": [
            {
              "id": "t9_h1",
              "line": 10,
              "faultyPattern": "translate(-10, -10)",
              "fixedReplacement": "translate(-10px, -10px)",
              "title": "Missing Units in translate() Function",
              "description": "Lengths inside translate() require units like 'px' or '%'.",
              "hint": "Change translate(-10, -10) to translate(-10px, -10px).",
              "type": "syntax"
            },
            {
              "id": "t9_h2",
              "line": 10,
              "faultyPattern": "rotateZ(3degrees)",
              "fixedReplacement": "rotateZ(3deg)",
              "title": "Invalid Unit 'degrees'",
              "description": "The CSS unit for degrees is 'deg', not 'degrees'.",
              "hint": "Change rotateZ(3degrees) to rotateZ(3deg).",
              "type": "syntax"
            },
            {
              "id": "t9_h3",
              "line": 10,
              "faultyPattern": "scaleX(105%)",
              "fixedReplacement": "scaleX(1.05)",
              "title": "Invalid Percentage in scaleX()",
              "description": "The scaleX function takes a unitless numeric ratio (e.g. 1.05 instead of 105%).",
              "hint": "Change scaleX(105%) to scaleX(1.05).",
              "type": "syntax"
            }
          ]
        }
      }
    }
  },
  {
    "id": 10,
    "title": "10. Transition",
    "category": "CSS",
    "description": "Animate styling states smoothly using transition-property, transition-duration, transition-timing-function, and transition-delay.",
    "allowedFrameworks": [
      "css"
    ],
    "difficulties": {
      "simple": {
        "css": {
          "targetHtml": "<style>\n  .btn-container {\n    display: flex;\n    justify-content: center;\n    padding: 30px;\n    font-family: sans-serif;\n  }\n  .smooth-btn {\n    padding: 12px 24px;\n    background: #0284c7;\n    color: #fff;\n    border: none;\n    border-radius: 8px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: background-color 300ms ease;\n  }\n  .smooth-btn:hover {\n    background: #38bdf8;\n  }\n</style>\n<div class=\"btn-container\">\n  <button class=\"smooth-btn\">Hover for Transition</button>\n</div>",
          "faultyCode": "<style>\n  .btn-container {\n    display: flex;\n    justify-content: center;\n    padding: 30px;\n    font-family: sans-serif;\n  }\n  .smooth-btn {\n    padding: 12px 24px;\n    background: #0284c7;\n    color: #fff;\n    border: none;\n    border-radius: 8px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: background-color 300 smooth;\n  }\n  .smooth-btn:hover {\n    background: #38bdf8;\n  }\n</style>\n<div class=\"btn-container\">\n  <button class=\"smooth-btn\">Hover for Transition</button>\n</div>",
          "errors": [
            {
              "id": "t10_s1",
              "line": 16,
              "faultyPattern": "300 smooth",
              "fixedReplacement": "300ms ease",
              "title": "Missing Unit & Invalid Timing Function",
              "description": "Transition durations require a time unit like 'ms' or 's', and timing functions use keywords like 'ease', not 'smooth'.",
              "hint": "Use 300ms ease.",
              "type": "syntax"
            }
          ]
        }
      },
      "medium": {
        "css": {
          "targetHtml": "<style>\n  .hover-card {\n    max-width: 440px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n    transition-property: transform, border-color;\n    transition-duration: 0.3s;\n    transition-delay: 100ms;\n  }\n  .hover-card:hover {\n    transform: translateY(-4px);\n    border-color: #38bdf8;\n  }\n</style>\n<div class=\"hover-card\">\n  <h4 style=\"margin: 0 0 6px 0; color: #38bdf8;\">Interactive Transition</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Smooth property interpolation on pointer hover state.</p>\n</div>",
          "faultyCode": "<style>\n  .hover-card {\n    max-width: 440px;\n    margin: 20px auto;\n    padding: 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n    transition-property: transforms, border-colors;\n    transition-duration: 0.3;\n    transition-delay: 100;\n  }\n  .hover-card:hover {\n    transform: translateY(-4px);\n    border-color: #38bdf8;\n  }\n</style>\n<div class=\"hover-card\">\n  <h4 style=\"margin: 0 0 6px 0; color: #38bdf8;\">Interactive Transition</h4>\n  <p style=\"margin: 0; color: #94a3b8; font-size: 13px;\">Smooth property interpolation on pointer hover state.</p>\n</div>",
          "errors": [
            {
              "id": "t10_m1",
              "line": 11,
              "faultyPattern": "transition-property: transforms, border-colors;",
              "fixedReplacement": "transition-property: transform, border-color;",
              "title": "Invalid Plural Transition Properties",
              "description": "CSS property names are singular: 'transform' and 'border-color'.",
              "hint": "Use transition-property: transform, border-color;.",
              "type": "syntax"
            },
            {
              "id": "t10_m2",
              "line": 12,
              "faultyPattern": "transition-duration: 0.3;",
              "fixedReplacement": "transition-duration: 0.3s;",
              "title": "Missing Unit on transition-duration",
              "description": "CSS transition-duration requires a time unit like 's' (seconds) or 'ms'.",
              "hint": "Change 0.3 to 0.3s.",
              "type": "syntax"
            },
            {
              "id": "t10_m3",
              "line": 13,
              "faultyPattern": "transition-delay: 100;",
              "fixedReplacement": "transition-delay: 100ms;",
              "title": "Missing Unit on transition-delay",
              "description": "CSS transition-delay requires a unit like 'ms'.",
              "hint": "Change 100 to 100ms.",
              "type": "syntax"
            }
          ]
        }
      },
      "hard": {
        "css": {
          "targetHtml": "<style>\n  .alert-banner {\n    max-width: 460px;\n    margin: 24px auto;\n    padding: 16px 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n    transition: opacity 0.4s cubic-bezier(0.25, 0.1, 0.25, 1), transform 400ms ease;\n  }\n  .alert-banner:hover {\n    transform: scale(1.03);\n    opacity: 0.95;\n  }\n</style>\n<div class=\"alert-banner\">\n  <span style=\"font-size: 12px; font-weight: 700; color: #34d399; text-transform: uppercase;\">Realtime Alert</span>\n  <p style=\"margin: 6px 0 0 0; color: #cbd5e1; font-size: 13px;\">Kubernetes node rebalancing completed without downtime.</p>\n</div>",
          "faultyCode": "<style>\n  .alert-banner {\n    max-width: 460px;\n    margin: 24px auto;\n    padding: 16px 20px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    border-radius: 12px;\n    font-family: sans-serif;\n    color: #f8fafc;\n    transition: opacity 0.4s bezier(0.25, 0.1, 0.25), transform 400s ease;\n  }\n  .alert-banner:hover {\n    transform: scale(1.03);\n    opacity: 0.95;\n  }\n</style>\n<div class=\"alert-banner\">\n  <span style=\"font-size: 12px; font-weight: 700; color: #34d399; text-transform: uppercase;\">Realtime Alert</span>\n  <p style=\"margin: 6px 0 0 0; color: #cbd5e1; font-size: 13px;\">Kubernetes node rebalancing completed without downtime.</p>\n</div>",
          "errors": [
            {
              "id": "t10_h1",
              "line": 11,
              "faultyPattern": "bezier(0.25, 0.1, 0.25)",
              "fixedReplacement": "cubic-bezier(0.25, 0.1, 0.25, 1)",
              "title": "Invalid Timing Function & Missing 4th Control Point",
              "description": "CSS cubic timing requires the function 'cubic-bezier(x1, y1, x2, y2)' with four control point coordinates.",
              "hint": "Use cubic-bezier(0.25, 0.1, 0.25, 1).",
              "type": "syntax"
            },
            {
              "id": "t10_h2",
              "line": 11,
              "faultyPattern": "400s ease",
              "fixedReplacement": "400ms ease",
              "title": "Erroneous Seconds Unit '400s'",
              "description": "A transition duration of 400s means 400 seconds (over 6 minutes). Use milliseconds (400ms).",
              "hint": "Change 400s to 400ms.",
              "type": "syntax"
            }
          ]
        }
      }
    }
  }
];

export function getTopicVariant(topic, difficulty = 'simple', framework = 'inline') {
  if (!topic || !topic.difficulties) return null;
  const diffObj = topic.difficulties[difficulty] || topic.difficulties.simple || topic.difficulties.medium || topic.difficulties.hard;
  if (!diffObj) return null;
  const allowed = topic.allowedFrameworks || (topic.category === 'HTML' ? ['inline'] : ['css', 'inline']);
  const targetFw = allowed.includes(framework) ? framework : allowed[0];
  return diffObj[targetFw] || diffObj.css || diffObj.inline || diffObj.tailwind || null;
}
