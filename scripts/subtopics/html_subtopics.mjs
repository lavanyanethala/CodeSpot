// HTML Track: 12 Dedicated Subtopics (Pinterest-Grade UI Templates)
// Dedicated subtopics covering Metadata, Text Formatting, Attributes, Media, Lists, Anchors, Tables, Iframes, Semantics, Forms, Choices, Validation.
// Each subtopic has distinct Simple (2m/2 errors), Medium (3m/3 errors), Hard (5m/4 errors)
// Zero spelling typos - pure interview syntax & attribute bugs.

export const htmlSubtopics = [
  {
    "id": 1,
    "title": "1. HTML Document Structure & Head Metadata",
    "category": "HTML",
    "description": "DOCTYPE declaration, html lang, head, meta viewport, and title tags.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>DevMetrics | Engineering Analytics</title>\n  </head>\n  <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 20px; background: #0f172a; color: #f8fafc;\">\n    <div style=\"max-width: 480px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 24px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.3);\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n        <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(56,189,248,0.1); padding: 4px 10px; border-radius: 20px;\">SEO Preview</span>\n        <span style=\"font-size: 12px; color: #94a3b8;\">Google Search Card</span>\n      </div>\n      <div style=\"font-size: 18px; font-weight: 700; color: #38bdf8; margin-bottom: 6px; text-decoration: underline;\">DevMetrics | Engineering Analytics</div>\n      <div style=\"font-size: 12px; color: #10b981; margin-bottom: 8px;\">https://analytics.devmetrics.io/insights</div>\n      <p style=\"font-size: 13px; color: #cbd5e1; line-height: 1.6; margin: 0;\">Real-time latency metrics, automated pipeline monitoring, and incident diagnostics for modern engineering teams.</p>\n    </div>\n  </body>\n</html>",
          "faultyCode": "<!DOCTYPE html>\n<html language=\"en\">\n  <head>\n    <meta encoding=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>DevMetrics | Engineering Analytics</title>\n  </head>\n  <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 20px; background: #0f172a; color: #f8fafc;\">\n    <div style=\"max-width: 480px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 24px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.3);\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n        <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(56,189,248,0.1); padding: 4px 10px; border-radius: 20px;\">SEO Preview</span>\n        <span style=\"font-size: 12px; color: #94a3b8;\">Google Search Card</span>\n      </div>\n      <div style=\"font-size: 18px; font-weight: 700; color: #38bdf8; margin-bottom: 6px; text-decoration: underline;\">DevMetrics | Engineering Analytics</div>\n      <div style=\"font-size: 12px; color: #10b981; margin-bottom: 8px;\">https://analytics.devmetrics.io/insights</div>\n      <p style=\"font-size: 13px; color: #cbd5e1; line-height: 1.6; margin: 0;\">Real-time latency metrics, automated pipeline monitoring, and incident diagnostics for modern engineering teams.</p>\n    </div>\n  </body>\n</html>",
          "errors": [
            {
              "id": "t1_s1",
              "line": 2,
              "faultyPattern": "<html language=\"en\">",
              "fixedReplacement": "<html lang=\"en\">",
              "title": "Invalid HTML Language Attribute",
              "description": "The HTML standard uses 'lang' rather than 'language' to declare the document language for screen readers and search engines.",
              "hint": "Replace the non-standard 'language' attribute with 'lang'.",
              "type": "attribute"
            },
            {
              "id": "t1_s2",
              "line": 4,
              "faultyPattern": "<meta encoding=\"UTF-8\">",
              "fixedReplacement": "<meta charset=\"UTF-8\">",
              "title": "Invalid Meta Character Set Declaration",
              "description": "HTML5 character encoding is declared using the 'charset' attribute on the meta tag, not 'encoding'.",
              "hint": "Use 'charset=\"UTF-8\"' instead of 'encoding=\"UTF-8\"'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<!DOCTYPE html>\n<html lang=\"en\" dir=\"ltr\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <meta name=\"description\" content=\"AI-driven code review and deployment platform for high-velocity teams.\">\n    <title>NovaCloud | Cloud Platform</title>\n    <base href=\"/\">\n  </head>\n  <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 24px; background: #090d16; color: #f8fafc;\">\n    <div style=\"max-width: 520px; margin: 0 auto; background: linear-gradient(145deg, #131c2e, #0e1626); border: 1px solid #1e293b; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px -15px rgba(0,0,0,0.5);\">\n      <div style=\"height: 140px; background: linear-gradient(120deg, #38bdf8, #818cf8); display: flex; align-items: flex-end; padding: 18px;\">\n        <span style=\"background: rgba(15,23,42,0.8); backdrop-filter: blur(8px); color: #fff; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 6px;\">OpenGraph Social Card</span>\n      </div>\n      <div style=\"padding: 20px;\">\n        <h2 style=\"font-size: 20px; font-weight: 700; color: #ffffff; margin: 0 0 8px 0;\">NovaCloud | Cloud Platform</h2>\n        <p style=\"font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 16px 0;\">AI-driven code review and deployment platform for high-velocity teams.</p>\n        <div style=\"display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #1e293b; padding-top: 14px; font-size: 12px; color: #64748b;\">\n          <span>Target Architecture: Headless CDN</span>\n          <span style=\"color: #38bdf8; font-weight: 600;\">novacloud.io</span>\n        </div>\n      </div>\n    </div>\n  </body>\n</html>",
          "faultyCode": "<!DOCTYPE html>\n<html lang=\"en\" direction=\"ltr\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <meta property=\"description\" content=\"AI-driven code review and deployment platform for high-velocity teams.\">\n    <title>NovaCloud | Cloud Platform</title>\n    <base url=\"/\">\n  </head>\n  <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 24px; background: #090d16; color: #f8fafc;\">\n    <div style=\"max-width: 520px; margin: 0 auto; background: linear-gradient(145deg, #131c2e, #0e1626); border: 1px solid #1e293b; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px -15px rgba(0,0,0,0.5);\">\n      <div style=\"height: 140px; background: linear-gradient(120deg, #38bdf8, #818cf8); display: flex; align-items: flex-end; padding: 18px;\">\n        <span style=\"background: rgba(15,23,42,0.8); backdrop-filter: blur(8px); color: #fff; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 6px;\">OpenGraph Social Card</span>\n      </div>\n      <div style=\"padding: 20px;\">\n        <h2 style=\"font-size: 20px; font-weight: 700; color: #ffffff; margin: 0 0 8px 0;\">NovaCloud | Cloud Platform</h2>\n        <p style=\"font-size: 13px; color: #94a3b8; line-height: 1.6; margin: 0 0 16px 0;\">AI-driven code review and deployment platform for high-velocity teams.</p>\n        <div style=\"display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #1e293b; padding-top: 14px; font-size: 12px; color: #64748b;\">\n          <span>Target Architecture: Headless CDN</span>\n          <span style=\"color: #38bdf8; font-weight: 600;\">novacloud.io</span>\n        </div>\n      </div>\n    </div>\n  </body>\n</html>",
          "errors": [
            {
              "id": "t1_m1",
              "line": 2,
              "faultyPattern": "<html lang=\"en\" direction=\"ltr\">",
              "fixedReplacement": "<html lang=\"en\" dir=\"ltr\">",
              "title": "Invalid Direction Attribute",
              "description": "HTML text orientation is declared using the standard 'dir' attribute (e.g. dir='ltr' or dir='rtl'), not 'direction'.",
              "hint": "Replace 'direction=\"ltr\"' with 'dir=\"ltr\"'.",
              "type": "attribute"
            },
            {
              "id": "t1_m2",
              "line": 5,
              "faultyPattern": "<meta property=\"description\" content=\"AI-driven code review and deployment platform for high-velocity teams.\">",
              "fixedReplacement": "<meta name=\"description\" content=\"AI-driven code review and deployment platform for high-velocity teams.\">",
              "title": "Standard Meta Tags Use 'name' Attribute",
              "description": "Standard HTML meta tags like 'description' use the 'name' attribute. The 'property' attribute is reserved for Open Graph metadata.",
              "hint": "Change 'property=\"description\"' to 'name=\"description\"'.",
              "type": "attribute"
            },
            {
              "id": "t1_m3",
              "line": 7,
              "faultyPattern": "<base url=\"/\">",
              "fixedReplacement": "<base href=\"/\">",
              "title": "Base Tag Requires 'href' Attribute",
              "description": "The HTML <base> element specifies the document's base URL using the 'href' attribute, not 'url'.",
              "hint": "Change 'url=\"/\"' to 'href=\"/\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<!DOCTYPE html>\n<html lang=\"en\" dir=\"ltr\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\">\n    <meta name=\"theme-color\" content=\"#0284c7\">\n    <link rel=\"canonical\" href=\"https://app.apexops.io/dashboard\">\n    <title>ApexOps | Enterprise Architecture</title>\n  </head>\n  <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 24px; background: #030712; color: #f9fafb;\">\n    <div style=\"max-width: 560px; margin: 0 auto; background: #111827; border: 1px solid #1f2937; border-radius: 16px; padding: 28px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7);\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;\">\n        <div style=\"display: flex; align-items: center; gap: 10px;\">\n          <div style=\"width: 36px; height: 36px; border-radius: 8px; background: #0284c7; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 16px;\">AO</div>\n          <div>\n            <div style=\"font-size: 15px; font-weight: 700; color: #f9fafb;\">ApexOps Enterprise</div>\n            <div style=\"font-size: 11px; color: #9ca3af;\">Production Cluster v4.2</div>\n          </div>\n        </div>\n        <span style=\"font-size: 11px; font-weight: 600; color: #34d399; background: rgba(52,211,153,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(52,211,153,0.2);\">PWA Configured</span>\n      </div>\n      <div style=\"background: #1f2937; border-radius: 10px; padding: 16px; margin-bottom: 20px;\">\n        <div style=\"font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #9ca3af; margin-bottom: 6px;\">Audit Compliance</div>\n        <div style=\"font-size: 13px; color: #e5e7eb; line-height: 1.5;\">Metadata verified: Valid UTF-8 encoding, responsive viewport scaling, and canonical routing established.</div>\n      </div>\n      <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 12px;\">\n        <div style=\"background: #182234; padding: 10px 14px; border-radius: 8px; border: 1px solid #1e3a5f;\">\n          <div style=\"color: #60a5fa; font-weight: 600;\">Theme Color</div>\n          <div style=\"color: #93c5fd; font-family: monospace; margin-top: 2px;\">#0284c7 (Brand Sky)</div>\n        </div>\n        <div style=\"background: #182234; padding: 10px 14px; border-radius: 8px; border: 1px solid #1e3a5f;\">\n          <div style=\"color: #60a5fa; font-weight: 600;\">Viewport Ratio</div>\n          <div style=\"color: #93c5fd; font-family: monospace; margin-top: 2px;\">scale=1.0, width=device</div>\n        </div>\n      </div>\n    </div>\n  </body>\n</html>",
          "faultyCode": "<!DOCTYPE html>\n<html lang=\"en\" dir=\"ltr\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"device-width\">\n    <meta http-equiv=\"X-UA-Compatible\" value=\"IE=edge\">\n    <meta property=\"theme-color\" content=\"#0284c7\">\n    <link rel=\"canonical\" src=\"https://app.apexops.io/dashboard\">\n    <title>ApexOps | Enterprise Architecture</title>\n  </head>\n  <body style=\"font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 24px; background: #030712; color: #f9fafb;\">\n    <div style=\"max-width: 560px; margin: 0 auto; background: #111827; border: 1px solid #1f2937; border-radius: 16px; padding: 28px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7);\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;\">\n        <div style=\"display: flex; align-items: center; gap: 10px;\">\n          <div style=\"width: 36px; height: 36px; border-radius: 8px; background: #0284c7; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 16px;\">AO</div>\n          <div>\n            <div style=\"font-size: 15px; font-weight: 700; color: #f9fafb;\">ApexOps Enterprise</div>\n            <div style=\"font-size: 11px; color: #9ca3af;\">Production Cluster v4.2</div>\n          </div>\n        </div>\n        <span style=\"font-size: 11px; font-weight: 600; color: #34d399; background: rgba(52,211,153,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(52,211,153,0.2);\">PWA Configured</span>\n      </div>\n      <div style=\"background: #1f2937; border-radius: 10px; padding: 16px; margin-bottom: 20px;\">\n        <div style=\"font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #9ca3af; margin-bottom: 6px;\">Audit Compliance</div>\n        <div style=\"font-size: 13px; color: #e5e7eb; line-height: 1.5;\">Metadata verified: Valid UTF-8 encoding, responsive viewport scaling, and canonical routing established.</div>\n      </div>\n      <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 12px;\">\n        <div style=\"background: #182234; padding: 10px 14px; border-radius: 8px; border: 1px solid #1e3a5f;\">\n          <div style=\"color: #60a5fa; font-weight: 600;\">Theme Color</div>\n          <div style=\"color: #93c5fd; font-family: monospace; margin-top: 2px;\">#0284c7 (Brand Sky)</div>\n        </div>\n        <div style=\"background: #182234; padding: 10px 14px; border-radius: 8px; border: 1px solid #1e3a5f;\">\n          <div style=\"color: #60a5fa; font-weight: 600;\">Viewport Ratio</div>\n          <div style=\"color: #93c5fd; font-family: monospace; margin-top: 2px;\">scale=1.0, width=device</div>\n        </div>\n      </div>\n    </div>\n  </body>\n</html>",
          "errors": [
            {
              "id": "t1_h1",
              "line": 5,
              "faultyPattern": "content=\"device-width\"",
              "fixedReplacement": "content=\"width=device-width, initial-scale=1.0\"",
              "title": "Incomplete Viewport Meta Configuration",
              "description": "Mobile-responsive layouts require 'width=device-width, initial-scale=1.0' to prevent automatic mobile viewport zoom.",
              "hint": "Use 'content=\"width=device-width, initial-scale=1.0\"'.",
              "type": "syntax"
            },
            {
              "id": "t1_h2",
              "line": 6,
              "faultyPattern": "value=\"IE=edge\"",
              "fixedReplacement": "content=\"IE=edge\"",
              "title": "Http-Equiv Meta Uses 'content' Attribute",
              "description": "The 'http-equiv' directive specifies its target behavior in the 'content' attribute, not 'value'.",
              "hint": "Replace 'value=\"IE=edge\"' with 'content=\"IE=edge\"'.",
              "type": "attribute"
            },
            {
              "id": "t1_h3",
              "line": 7,
              "faultyPattern": "<meta property=\"theme-color\" content=\"#0284c7\">",
              "fixedReplacement": "<meta name=\"theme-color\" content=\"#0284c7\">",
              "title": "Theme-Color Meta Requires 'name' Attribute",
              "description": "The browser chrome styling directive 'theme-color' uses the 'name' attribute rather than 'property'.",
              "hint": "Change 'property=\"theme-color\"' to 'name=\"theme-color\"'.",
              "type": "attribute"
            },
            {
              "id": "t1_h4",
              "line": 8,
              "faultyPattern": "<link rel=\"canonical\" src=\"https://app.apexops.io/dashboard\">",
              "fixedReplacement": "<link rel=\"canonical\" href=\"https://app.apexops.io/dashboard\">",
              "title": "Canonical Link Requires 'href' Attribute",
              "description": "HTML <link> tags reference destination resources with 'href', not 'src'.",
              "hint": "Change 'src=\"...\"' to 'href=\"...\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 2,
    "title": "2. HTML Basic & Text Formatting Tags",
    "category": "HTML",
    "description": "Headings (h1-h6), paragraphs, line breaks, strong, em, mark, blockquote, and text decoration.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 24px; box-shadow: 0 4px 20px -2px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <span style=\"display: inline-block; font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #f5f3ff; padding: 4px 10px; border-radius: 20px; margin-bottom: 12px;\">Editorial Dispatch</span>\n  <h1 style=\"font-size: 22px; font-weight: 800; color: #0f172a; margin: 0 0 12px 0;\">Frontend Architecture Principles</h1>\n  <p style=\"font-size: 14px; color: #475569; line-height: 1.6; margin: 0 0 16px 0;\">Component composition enables teams to ship <strong>resilient interfaces</strong> that scale effortlessly across distributed teams.</p>\n  <blockquote style=\"margin: 0; padding: 12px 16px; background: #f8fafc; border-left: 4px solid #8b5cf6; border-radius: 0 8px 8px 0; font-size: 13px; font-style: italic; color: #334155;\">\n    Simplicity is prerequisite for reliability.\n  </blockquote>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 24px; box-shadow: 0 4px 20px -2px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <span style=\"display: inline-block; font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: #f5f3ff; padding: 4px 10px; border-radius: 20px; margin-bottom: 12px;\">Editorial Dispatch</span>\n  <h1 style=\"font-size: 22px; font-weight: 800; color: #0f172a; margin: 0 0 12px 0;\">Frontend Architecture Principles</h1>\n  <p style=\"font-size: 14px; color: #475569; line-height: 1.6; margin: 0 0 16px 0;\">Component composition enables teams to ship <bold>resilient interfaces</bold> that scale effortlessly across distributed teams.</p>\n  <quote style=\"margin: 0; padding: 12px 16px; background: #f8fafc; border-left: 4px solid #8b5cf6; border-radius: 0 8px 8px 0; font-size: 13px; font-style: italic; color: #334155;\">\n    Simplicity is prerequisite for reliability.\n  </quote>\n</div>",
          "errors": [
            {
              "id": "t2_s1",
              "line": 4,
              "faultyPattern": "<bold>resilient interfaces</bold>",
              "fixedReplacement": "<strong>resilient interfaces</strong>",
              "title": "Non-Standard Tag <bold>",
              "description": "HTML uses <strong> for semantic strong importance (or <b> for stylistic bold). The <bold> element is non-standard.",
              "hint": "Replace '<bold>' and '</bold>' with '<strong>' and '</strong>'.",
              "type": "syntax"
            },
            {
              "id": "t2_s2",
              "line": 5,
              "faultyPattern": "<quote style=\"margin: 0;",
              "fixedReplacement": "<blockquote style=\"margin: 0;",
              "title": "Non-Standard Tag <quote>",
              "description": "Extended quotation blocks require the <blockquote> element. <quote> is invalid HTML.",
              "hint": "Change '<quote>' and '</quote>' to '<blockquote>' and '</blockquote>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 12px; font-weight: 700; color: #38bdf8;\">Tech Review Note</span>\n    <time datetime=\"2026-11-17\" style=\"font-size: 12px; color: #94a3b8;\">Nov 17, 2026</time>\n  </div>\n  <h2 style=\"font-size: 18px; font-weight: 700; margin: 0 0 10px 0; color: #fff;\">Runtime Benchmarking <em>v4.0</em></h2>\n  <p style=\"font-size: 13px; color: #cbd5e1; line-height: 1.6; margin: 0 0 14px 0;\">\n    Memory footprint reduced by <mark style=\"background: rgba(56,189,248,0.2); color: #38bdf8; padding: 2px 6px; border-radius: 4px;\">42%</mark> across standard workloads.\n  </p>\n  <div style=\"background: #1e293b; padding: 12px 16px; border-radius: 8px; font-size: 12px; color: #94a3b8; display: flex; align-items: center; justify-content: space-between;\">\n    <span>Hot-reload execution</span>\n    <code style=\"background: #090d16; color: #a5f3fc; padding: 3px 8px; border-radius: 4px; font-family: monospace;\">12ms compile</code>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;\">\n    <span style=\"font-size: 12px; font-weight: 700; color: #38bdf8;\">Tech Review Note</span>\n    <time date=\"2026-11-17\" style=\"font-size: 12px; color: #94a3b8;\">Nov 17, 2026</time>\n  </div>\n  <h2 style=\"font-size: 18px; font-weight: 700; margin: 0 0 10px 0; color: #fff;\">Runtime Benchmarking <italic>v4.0</italic></h2>\n  <p style=\"font-size: 13px; color: #cbd5e1; line-height: 1.6; margin: 0 0 14px 0;\">\n    Memory footprint reduced by <highlight style=\"background: rgba(56,189,248,0.2); color: #38bdf8; padding: 2px 6px; border-radius: 4px;\">42%</highlight> across standard workloads.\n  </p>\n  <div style=\"background: #1e293b; padding: 12px 16px; border-radius: 8px; font-size: 12px; color: #94a3b8; display: flex; align-items: center; justify-content: space-between;\">\n    <span>Hot-reload execution</span>\n    <code style=\"background: #090d16; color: #a5f3fc; padding: 3px 8px; border-radius: 4px; font-family: monospace;\">12ms compile</code>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t2_m1",
              "line": 4,
              "faultyPattern": "<time date=\"2026-11-17\"",
              "fixedReplacement": "<time datetime=\"2026-11-17\"",
              "title": "Time Element Requires 'datetime' Attribute",
              "description": "The HTML <time> element represents machine-readable dates using the 'datetime' attribute, not 'date'.",
              "hint": "Change 'date=\"...\"' to 'datetime=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t2_m2",
              "line": 6,
              "faultyPattern": "<italic>v4.0</italic>",
              "fixedReplacement": "<em>v4.0</em>",
              "title": "Non-Standard Tag <italic>",
              "description": "HTML uses <em> for emphasized text or <i> for idiomatic italic text. The <italic> tag is non-existent.",
              "hint": "Replace '<italic>' and '</italic>' with '<em>' and '</em>'.",
              "type": "syntax"
            },
            {
              "id": "t2_m3",
              "line": 8,
              "faultyPattern": "<highlight style=\"background:",
              "fixedReplacement": "<mark style=\"background:",
              "title": "Text Highlight Requires <mark> Tag",
              "description": "The semantic HTML tag for highlighting or marking text relevance is <mark>. The <highlight> tag is non-standard.",
              "hint": "Change '<highlight>' and '</highlight>' to '<mark>' and '</mark>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 540px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 26px; box-shadow: 0 10px 30px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f1f5f9; padding-bottom: 14px; margin-bottom: 16px;\">\n    <h2 style=\"font-size: 19px; font-weight: 800; color: #0f172a; margin: 0;\">Release Special Offer</h2>\n    <span style=\"font-size: 11px; font-weight: 700; color: #059669; background: #ecfdf5; padding: 4px 10px; border-radius: 20px;\">50% Discount</span>\n  </div>\n  <p style=\"font-size: 14px; color: #475569; line-height: 1.6; margin: 0 0 16px 0;\">\n    Lifetime access now only <del style=\"color: #94a3b8; font-size: 13px;\">$199</del> <ins style=\"color: #059669; font-weight: 700; text-decoration: none;\">$99</ins> for early adopters.\n  </p>\n  <div style=\"background: #f8fafc; border-radius: 10px; padding: 14px; margin-bottom: 16px; font-size: 13px; color: #334155;\">\n    Press <kbd style=\"background: #e2e8f0; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2px 6px; font-family: monospace; font-size: 11px; box-shadow: 0 1px 2px rgba(0,0,0,0.1);\">Ctrl + K</kbd> to open quick checkout.\n  </div>\n  <div style=\"font-size: 12px; color: #64748b; display: flex; align-items: center; justify-content: space-between;\">\n    <span>Complies with <abbr title=\"World Wide Web Consortium\" style=\"text-decoration: underline dotted;\">W3C</abbr> accessibility</span>\n    <span style=\"color: #0284c7; font-weight: 600;\">Verified HTML5</span>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 540px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 26px; box-shadow: 0 10px 30px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f1f5f9; padding-bottom: 14px; margin-bottom: 16px;\">\n    <h2 style=\"font-size: 19px; font-weight: 800; color: #0f172a; margin: 0;\">Release Special Offer</h2>\n    <span style=\"font-size: 11px; font-weight: 700; color: #059669; background: #ecfdf5; padding: 4px 10px; border-radius: 20px;\">50% Discount</span>\n  </div>\n  <p style=\"font-size: 14px; color: #475569; line-height: 1.6; margin: 0 0 16px 0;\">\n    Lifetime access now only <strike style=\"color: #94a3b8; font-size: 13px;\">$199</strike> <underline style=\"color: #059669; font-weight: 700; text-decoration: none;\">$99</underline> for early adopters.\n  </p>\n  <div style=\"background: #f8fafc; border-radius: 10px; padding: 14px; margin-bottom: 16px; font-size: 13px; color: #334155;\">\n    Press <key style=\"background: #e2e8f0; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2px 6px; font-family: monospace; font-size: 11px; box-shadow: 0 1px 2px rgba(0,0,0,0.1);\">Ctrl + K</key> to open quick checkout.\n  </div>\n  <div style=\"font-size: 12px; color: #64748b; display: flex; align-items: center; justify-content: space-between;\">\n    <span>Complies with <acronym title=\"World Wide Web Consortium\" style=\"text-decoration: underline dotted;\">W3C</acronym> accessibility</span>\n    <span style=\"color: #0284c7; font-weight: 600;\">Verified HTML5</span>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t2_h1",
              "line": 6,
              "faultyPattern": "<strike style=\"color: #94a3b8;",
              "fixedReplacement": "<del style=\"color: #94a3b8;",
              "title": "Deprecated <strike> Element",
              "description": "The <strike> tag is obsolete in modern HTML5. Use <del> to semantically represent deleted or struck text.",
              "hint": "Replace '<strike>' and '</strike>' with '<del>' and '</del>'.",
              "type": "syntax"
            },
            {
              "id": "t2_h2",
              "line": 6,
              "faultyPattern": "<underline style=\"color: #059669;",
              "fixedReplacement": "<ins style=\"color: #059669;",
              "title": "Non-Standard Tag <underline>",
              "description": "Inserted or underlined text must use the semantic <ins> element (or <u>). <underline> is invalid HTML.",
              "hint": "Replace '<underline>' and '</underline>' with '<ins>' and '</ins>'.",
              "type": "syntax"
            },
            {
              "id": "t2_h3",
              "line": 9,
              "faultyPattern": "<key style=\"background:",
              "fixedReplacement": "<kbd style=\"background:",
              "title": "Keyboard Input Requires <kbd> Tag",
              "description": "User keyboard input in HTML5 is marked using the <kbd> tag. <key> is non-standard.",
              "hint": "Change '<key>' and '</key>' to '<kbd>' and '</kbd>'.",
              "type": "syntax"
            },
            {
              "id": "t2_h4",
              "line": 12,
              "faultyPattern": "<acronym title=\"World Wide Web Consortium\"",
              "fixedReplacement": "<abbr title=\"World Wide Web Consortium\"",
              "title": "Deprecated <acronym> Tag",
              "description": "In HTML5, all abbreviations and acronyms are unified under the <abbr> element. <acronym> is obsolete.",
              "hint": "Replace '<acronym>' and '</acronym>' with '<abbr>' and '</abbr>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 3,
    "title": "3. HTML Attributes & File Paths",
    "category": "HTML",
    "description": "src, href, alt, title, id, class, target, and relative vs absolute paths.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 420px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; display: flex; align-items: center; gap: 16px;\">\n  <img src=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80\" alt=\"Sarah Chen, Lead Architect\" width=\"60\" height=\"60\" style=\"border-radius: 50%; object-fit: cover; border: 2px solid #0284c7;\">\n  <div style=\"flex: 1;\">\n    <div style=\"font-size: 16px; font-weight: 700; color: #0f172a;\" title=\"Staff Platform Engineer\">Sarah Chen</div>\n    <div style=\"font-size: 13px; color: #64748b; margin-top: 2px;\">Principal Infrastructure Lead</div>\n    <span style=\"display: inline-block; font-size: 11px; font-weight: 600; color: #0284c7; background: #e0f2fe; padding: 2px 8px; border-radius: 12px; margin-top: 6px;\">Available for Consult</span>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 420px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; display: flex; align-items: center; gap: 16px;\">\n  <img source=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80\" alt=\"Sarah Chen, Lead Architect\" width=\"60\" height=\"60\" style=\"border-radius: 50%; object-fit: cover; border: 2px solid #0284c7;\">\n  <div style=\"flex: 1;\">\n    <div style=\"font-size: 16px; font-weight: 700; color: #0f172a;\" tooltip=\"Staff Platform Engineer\">Sarah Chen</div>\n    <div style=\"font-size: 13px; color: #64748b; margin-top: 2px;\">Principal Infrastructure Lead</div>\n    <span style=\"display: inline-block; font-size: 11px; font-weight: 600; color: #0284c7; background: #e0f2fe; padding: 2px 8px; border-radius: 12px; margin-top: 6px;\">Available for Consult</span>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t3_s1",
              "line": 2,
              "faultyPattern": "<img source=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80\"",
              "fixedReplacement": "<img src=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80\"",
              "title": "Image Source Requires 'src' Attribute",
              "description": "HTML <img> elements use 'src' (source URL), not 'source'.",
              "hint": "Change 'source=\"...\"' to 'src=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t3_s2",
              "line": 4,
              "faultyPattern": "tooltip=\"Staff Platform Engineer\"",
              "fixedReplacement": "title=\"Staff Platform Engineer\"",
              "title": "Native Hover Tooltip Uses 'title' Attribute",
              "description": "Native browser tooltips are defined using the 'title' attribute. The 'tooltip' attribute is not recognized by HTML.",
              "hint": "Change 'tooltip=\"...\"' to 'title=\"...\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase;\">Project Asset</span>\n    <span style=\"font-size: 12px; color: #64748b;\">v2.4 Bundle</span>\n  </div>\n  <div style=\"background: #1e293b; border-radius: 10px; padding: 14px; margin-bottom: 16px; display: flex; align-items: center; gap: 14px;\">\n    <img src=\"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80\" alt=\"Design System Kit\" width=\"48\" height=\"48\" style=\"border-radius: 8px; object-fit: cover;\">\n    <div>\n      <div style=\"font-size: 14px; font-weight: 700; color: #fff;\">UI Architecture Guidelines</div>\n      <div style=\"font-size: 12px; color: #94a3b8;\">PDF Spec • 4.8 MB</div>\n    </div>\n  </div>\n  <div style=\"display: flex; gap: 10px;\">\n    <a href=\"./assets/design-spec.pdf\" download=\"design-spec.pdf\" style=\"flex: 1; text-align: center; background: #0284c7; color: #fff; padding: 9px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">Download Spec</a>\n    <a href=\"https://github.com/apex/ui\" target=\"_blank\" style=\"padding: 9px 14px; background: #1e293b; color: #cbd5e1; border: 1px solid #334155; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">GitHub</a>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase;\">Project Asset</span>\n    <span style=\"font-size: 12px; color: #64748b;\">v2.4 Bundle</span>\n  </div>\n  <div style=\"background: #1e293b; border-radius: 10px; padding: 14px; margin-bottom: 16px; display: flex; align-items: center; gap: 14px;\">\n    <img path=\"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80\" alt=\"Design System Kit\" width=\"48\" height=\"48\" style=\"border-radius: 8px; object-fit: cover;\">\n    <div>\n      <div style=\"font-size: 14px; font-weight: 700; color: #fff;\">UI Architecture Guidelines</div>\n      <div style=\"font-size: 12px; color: #94a3b8;\">PDF Spec • 4.8 MB</div>\n    </div>\n  </div>\n  <div style=\"display: flex; gap: 10px;\">\n    <a href=\"./assets/design-spec.pdf\" file=\"design-spec.pdf\" style=\"flex: 1; text-align: center; background: #0284c7; color: #fff; padding: 9px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">Download Spec</a>\n    <a href=\"https://github.com/apex/ui\" window=\"new\" style=\"padding: 9px 14px; background: #1e293b; color: #cbd5e1; border: 1px solid #334155; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">GitHub</a>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t3_m1",
              "line": 7,
              "faultyPattern": "<img path=\"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80\"",
              "fixedReplacement": "<img src=\"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80\"",
              "title": "Image Source Path Uses 'src'",
              "description": "HTML images load URLs via the 'src' attribute, not 'path'.",
              "hint": "Replace 'path=\"...\"' with 'src=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t3_m2",
              "line": 14,
              "faultyPattern": "file=\"design-spec.pdf\"",
              "fixedReplacement": "download=\"design-spec.pdf\"",
              "title": "Direct Download Attribute",
              "description": "To prompt browser file download with a suggested filename, use the 'download' attribute, not 'file'.",
              "hint": "Change 'file=\"...\"' to 'download=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t3_m3",
              "line": 15,
              "faultyPattern": "window=\"new\"",
              "fixedReplacement": "target=\"_blank\"",
              "title": "Open Link in New Tab Uses 'target'",
              "description": "Opening links in a new tab requires 'target=\"_blank\"'. The 'window' attribute is not valid.",
              "hint": "Change 'window=\"new\"' to 'target=\"_blank\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #059669; background: #ecfdf5; padding: 4px 10px; border-radius: 20px;\">Asset Manifest</span>\n    <span style=\"font-size: 12px; color: #64748b;\">Responsive Pipeline</span>\n  </div>\n  <picture>\n    <source srcset=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800\" media=\"(min-width: 600px)\">\n    <img src=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400\" alt=\"Modern Workspace Setup\" loading=\"lazy\" style=\"width: 100%; height: 180px; object-fit: cover; border-radius: 10px; margin-bottom: 14px;\">\n  </picture>\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 6px;\">Workspace Station 4K</div>\n  <p style=\"font-size: 13px; color: #64748b; line-height: 1.5; margin: 0 0 14px 0;\">Optimized WebP multi-resolution responsive asset with native lazy loading.</p>\n  <a href=\"./assets/hires-bundle.zip\" download=\"workspace-bundle.zip\" style=\"display: inline-block; background: #0f172a; color: #fff; font-size: 12px; font-weight: 600; padding: 8px 16px; border-radius: 8px; text-decoration: none;\">Download High-Res (ZIP)</a>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;\">\n    <span style=\"font-size: 11px; font-weight: 700; color: #059669; background: #ecfdf5; padding: 4px 10px; border-radius: 20px;\">Asset Manifest</span>\n    <span style=\"font-size: 12px; color: #64748b;\">Responsive Pipeline</span>\n  </div>\n  <picture>\n    <source imageset=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800\" media=\"(min-width: 600px)\">\n    <img imagesrc=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400\" source-alt=\"Modern Workspace Setup\" lazy=\"true\" style=\"width: 100%; height: 180px; object-fit: cover; border-radius: 10px; margin-bottom: 14px;\">\n  </picture>\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 6px;\">Workspace Station 4K</div>\n  <p style=\"font-size: 13px; color: #64748b; line-height: 1.5; margin: 0 0 14px 0;\">Optimized WebP multi-resolution responsive asset with native lazy loading.</p>\n  <a href=\"./assets/hires-bundle.zip\" download=\"workspace-bundle.zip\" style=\"display: inline-block; background: #0f172a; color: #fff; font-size: 12px; font-weight: 600; padding: 8px 16px; border-radius: 8px; text-decoration: none;\">Download High-Res (ZIP)</a>\n</div>",
          "errors": [
            {
              "id": "t3_h1",
              "line": 7,
              "faultyPattern": "imageset=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800\"",
              "fixedReplacement": "srcset=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800\"",
              "title": "Source Element Responsive Set Attribute",
              "description": "HTML <source> elements declare responsive image candidate URLs using 'srcset', not 'imageset'.",
              "hint": "Change 'imageset=\"...\"' to 'srcset=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t3_h2",
              "line": 8,
              "faultyPattern": "imagesrc=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400\"",
              "fixedReplacement": "src=\"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400\"",
              "title": "Fallback Image Source Uses 'src'",
              "description": "The fallback <img> element inside a <picture> container uses the standard 'src' attribute.",
              "hint": "Change 'imagesrc=\"...\"' to 'src=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t3_h3",
              "line": 8,
              "faultyPattern": "source-alt=\"Modern Workspace Setup\"",
              "fixedReplacement": "alt=\"Modern Workspace Setup\"",
              "title": "Image Accessible Alternative Text",
              "description": "Accessible image description is provided via the standard 'alt' attribute, not 'source-alt'.",
              "hint": "Change 'source-alt=\"...\"' to 'alt=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t3_h4",
              "line": 8,
              "faultyPattern": "lazy=\"true\"",
              "fixedReplacement": "loading=\"lazy\"",
              "title": "Native Lazy Loading Attribute",
              "description": "HTML5 native deferred image loading uses 'loading=\"lazy\"', not 'lazy=\"true\"'.",
              "hint": "Replace 'lazy=\"true\"' with 'loading=\"lazy\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 4,
    "title": "4. HTML Media: Images, Audio & Video",
    "category": "HTML",
    "description": "img, audio, video elements, source, track, controls, autoplay, and poster.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 440px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; gap: 14px; margin-bottom: 16px;\">\n    <div style=\"width: 50px; height: 50px; border-radius: 10px; background: linear-gradient(135deg, #0284c7, #6366f1); display: flex; align-items: center; justify-content: center; font-size: 20px;\">🎧</div>\n    <div>\n      <div style=\"font-size: 15px; font-weight: 700; color: #fff;\">Episode 42: Cloud Scale</div>\n      <div style=\"font-size: 12px; color: #94a3b8;\">Frontend Architects Podcast • 34m</div>\n    </div>\n  </div>\n  <audio controls style=\"width: 100%;\">\n    <source src=\"https://assets.example.com/audio/ep42.mp3\" type=\"audio/mpeg\">\n    Your browser does not support the audio player.\n  </audio>\n</div>",
          "faultyCode": "<div style=\"max-width: 440px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"display: flex; align-items: center; gap: 14px; margin-bottom: 16px;\">\n    <div style=\"width: 50px; height: 50px; border-radius: 10px; background: linear-gradient(135deg, #0284c7, #6366f1); display: flex; align-items: center; justify-content: center; font-size: 20px;\">🎧</div>\n    <div>\n      <div style=\"font-size: 15px; font-weight: 700; color: #fff;\">Episode 42: Cloud Scale</div>\n      <div style=\"font-size: 12px; color: #94a3b8;\">Frontend Architects Podcast • 34m</div>\n    </div>\n  </div>\n  <audio play=\"true\" style=\"width: 100%;\">\n    <source file=\"https://assets.example.com/audio/ep42.mp3\" type=\"audio/mpeg\">\n    Your browser does not support the audio player.\n  </audio>\n</div>",
          "errors": [
            {
              "id": "t4_s1",
              "line": 9,
              "faultyPattern": "<audio play=\"true\"",
              "fixedReplacement": "<audio controls",
              "title": "Audio Player Requires 'controls' Attribute",
              "description": "To display play/pause, scrub bar, and volume controls, the <audio> element requires the boolean 'controls' attribute. 'play=\"true\"' is invalid.",
              "hint": "Change 'play=\"true\"' to 'controls'.",
              "type": "attribute"
            },
            {
              "id": "t4_s2",
              "line": 10,
              "faultyPattern": "<source file=\"https://assets.example.com/audio/ep42.mp3\"",
              "fixedReplacement": "<source src=\"https://assets.example.com/audio/ep42.mp3\"",
              "title": "Media Source Uses 'src' Attribute",
              "description": "HTML <source> elements reference media stream URLs using 'src', not 'file'.",
              "hint": "Change 'file=\"...\"' to 'src=\"...\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <video controls poster=\"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80\" style=\"width: 100%; height: 220px; object-fit: cover; background: #000;\">\n    <source src=\"https://assets.example.com/videos/react-arch.mp4\" type=\"video/mp4\">\n    <track kind=\"subtitles\" src=\"subtitles-en.vtt\" srclang=\"en\" label=\"English\">\n  </video>\n  <div style=\"padding: 18px;\">\n    <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;\">\n      <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; background: #e0f2fe; padding: 2px 8px; border-radius: 12px;\">React 19 Masterclass</span>\n      <span style=\"font-size: 12px; color: #64748b;\">4K Stream</span>\n    </div>\n    <div style=\"font-size: 16px; font-weight: 700; color: #0f172a;\">Building Resilient Streaming Interfaces</div>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <video controls preview=\"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80\" style=\"width: 100%; height: 220px; object-fit: cover; background: #000;\">\n    <source url=\"https://assets.example.com/videos/react-arch.mp4\" type=\"video/mp4\">\n    <track type=\"subtitles\" src=\"subtitles-en.vtt\" srclang=\"en\" label=\"English\">\n  </video>\n  <div style=\"padding: 18px;\">\n    <div style=\"display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;\">\n      <span style=\"font-size: 11px; font-weight: 700; color: #0284c7; background: #e0f2fe; padding: 2px 8px; border-radius: 12px;\">React 19 Masterclass</span>\n      <span style=\"font-size: 12px; color: #64748b;\">4K Stream</span>\n    </div>\n    <div style=\"font-size: 16px; font-weight: 700; color: #0f172a;\">Building Resilient Streaming Interfaces</div>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t4_m1",
              "line": 2,
              "faultyPattern": "preview=\"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80\"",
              "fixedReplacement": "poster=\"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80\"",
              "title": "Video Preview Placeholder Uses 'poster'",
              "description": "HTML <video> elements display a pre-playback thumbnail image using the 'poster' attribute, not 'preview'.",
              "hint": "Change 'preview=\"...\"' to 'poster=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t4_m2",
              "line": 3,
              "faultyPattern": "<source url=\"https://assets.example.com/videos/react-arch.mp4\"",
              "fixedReplacement": "<source src=\"https://assets.example.com/videos/react-arch.mp4\"",
              "title": "Source Address Attribute",
              "description": "The <source> element specifies the media file location using 'src', not 'url'.",
              "hint": "Change 'url=\"...\"' to 'src=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t4_m3",
              "line": 4,
              "faultyPattern": "<track type=\"subtitles\"",
              "fixedReplacement": "<track kind=\"subtitles\"",
              "title": "Track Text Kind Attribute",
              "description": "The <track> element defines subtitle or caption roles using the 'kind' attribute (e.g. kind='subtitles'), not 'type'.",
              "hint": "Change 'type=\"subtitles\"' to 'kind=\"subtitles\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <figure style=\"margin: 0 0 16px 0;\">\n    <video controls muted loop poster=\"https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800\" style=\"width: 100%; height: 200px; border-radius: 10px; object-fit: cover; background: #000;\">\n      <source src=\"https://assets.example.com/videos/hero-bg.mp4\" type=\"video/mp4\">\n      Your browser does not support HTML5 video playback.\n    </video>\n    <figcaption style=\"font-size: 12px; color: #94a3b8; margin-top: 8px; text-align: center;\">Production Pipeline Demo — Automated Continuous Deployment</figcaption>\n  </figure>\n  <div style=\"background: #1e293b; padding: 12px 16px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; font-size: 13px;\">\n    <span>Hardware Acceleration</span>\n    <span style=\"color: #38bdf8; font-weight: 600;\">Active (H.264/AAC)</span>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <figure style=\"margin: 0 0 16px 0;\">\n    <video controls silent=\"true\" repeat=\"true\" poster=\"https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800\" style=\"width: 100%; height: 200px; border-radius: 10px; object-fit: cover; background: #000;\">\n      <source src=\"https://assets.example.com/videos/hero-bg.mp4\" video-type=\"video/mp4\">\n      Your browser does not support HTML5 video playback.\n    </video>\n    <figure-caption style=\"font-size: 12px; color: #94a3b8; margin-top: 8px; text-align: center;\">Production Pipeline Demo — Automated Continuous Deployment</figure-caption>\n  </figure>\n  <div style=\"background: #1e293b; padding: 12px 16px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; font-size: 13px;\">\n    <span>Hardware Acceleration</span>\n    <span style=\"color: #38bdf8; font-weight: 600;\">Active (H.264/AAC)</span>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t4_h1",
              "line": 3,
              "faultyPattern": "silent=\"true\"",
              "fixedReplacement": "muted",
              "title": "Muted Audio Uses 'muted' Attribute",
              "description": "HTML5 video audio silencing is configured using the boolean attribute 'muted', not 'silent=\"true\"'.",
              "hint": "Replace 'silent=\"true\"' with 'muted'.",
              "type": "attribute"
            },
            {
              "id": "t4_h2",
              "line": 3,
              "faultyPattern": "repeat=\"true\"",
              "fixedReplacement": "loop",
              "title": "Video Looping Uses 'loop' Attribute",
              "description": "Continuous playback uses the boolean attribute 'loop', not 'repeat=\"true\"'.",
              "hint": "Replace 'repeat=\"true\"' with 'loop'.",
              "type": "attribute"
            },
            {
              "id": "t4_h3",
              "line": 4,
              "faultyPattern": "video-type=\"video/mp4\"",
              "fixedReplacement": "type=\"video/mp4\"",
              "title": "MIME Type Uses 'type' Attribute",
              "description": "The media MIME declaration on <source> elements is specified using 'type', not 'video-type'.",
              "hint": "Change 'video-type=\"...\"' to 'type=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t4_h4",
              "line": 7,
              "faultyPattern": "<figure-caption style=\"font-size: 12px;",
              "fixedReplacement": "<figcaption style=\"font-size: 12px;",
              "title": "Semantic Caption Tag <figcaption>",
              "description": "Captions inside a <figure> element must use the <figcaption> tag. <figure-caption> is invalid HTML.",
              "hint": "Replace '<figure-caption>' and '</figure-caption>' with '<figcaption>' and '</figcaption>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 5,
    "title": "5. HTML Lists & Navigation",
    "category": "HTML",
    "description": "ul, ol, li, dl, dt, dd, nav, list types, and nested navigation structures.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 420px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 12px;\">Admin Navigation</div>\n  <nav>\n    <ul style=\"list-style: none; margin: 0; padding: 0;\">\n      <li style=\"display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #f0f9ff; border-radius: 8px; margin-bottom: 6px; font-weight: 600; color: #0284c7;\">\n        <span>Dashboard Analytics</span>\n        <span style=\"font-size: 11px; background: #0284c7; color: #fff; padding: 2px 7px; border-radius: 10px;\">Live</span>\n      </li>\n      <li style=\"display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 8px; color: #475569;\">\n        <span>Team Access Roles</span>\n        <span style=\"font-size: 11px; color: #94a3b8;\">4 active</span>\n      </li>\n    </ul>\n  </nav>\n</div>",
          "faultyCode": "<div style=\"max-width: 420px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 12px;\">Admin Navigation</div>\n  <nav>\n    <list style=\"list-style: none; margin: 0; padding: 0;\">\n      <item style=\"display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #f0f9ff; border-radius: 8px; margin-bottom: 6px; font-weight: 600; color: #0284c7;\">\n        <span>Dashboard Analytics</span>\n        <span style=\"font-size: 11px; background: #0284c7; color: #fff; padding: 2px 7px; border-radius: 10px;\">Live</span>\n      </item>\n      <li style=\"display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 8px; color: #475569;\">\n        <span>Team Access Roles</span>\n        <span style=\"font-size: 11px; color: #94a3b8;\">4 active</span>\n      </li>\n    </list>\n  </nav>\n</div>",
          "errors": [
            {
              "id": "t5_s1",
              "line": 4,
              "faultyPattern": "<list style=\"list-style: none;",
              "fixedReplacement": "<ul style=\"list-style: none;",
              "title": "Unordered List Uses <ul>",
              "description": "HTML uses <ul> for unordered lists. The <list> element does not exist.",
              "hint": "Replace '<list>' and '</list>' with '<ul>' and '</ul>'.",
              "type": "syntax"
            },
            {
              "id": "t5_s2",
              "line": 5,
              "faultyPattern": "<item style=\"display: flex;",
              "fixedReplacement": "<li style=\"display: flex;",
              "title": "List Items Must Use <li>",
              "description": "Items inside a list must be enclosed in <li> (list item) tags, not <item>.",
              "hint": "Replace '<item>' and '</item>' with '<li>' and '</li>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 4px;\">Developer Onboarding Roadmap</div>\n  <div style=\"font-size: 12px; color: #94a3b8; margin-bottom: 16px;\">Complete ordered verification milestones</div>\n  <ol type=\"1\" style=\"margin: 0; padding-left: 20px; color: #cbd5e1; font-size: 13px;\">\n    <li style=\"margin-bottom: 10px; font-weight: 600; color: #fff;\">\n      Repository Setup\n      <ul style=\"list-style: disc; margin-top: 4px; padding-left: 18px; font-weight: 400; color: #94a3b8; font-size: 12px;\">\n        <li>Clone repository SSH key</li>\n        <li>Configure environment secrets</li>\n      </ul>\n    </li>\n    <li style=\"font-weight: 600; color: #fff;\">CI/CD Pipeline Verification</li>\n  </ol>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 4px;\">Developer Onboarding Roadmap</div>\n  <div style=\"font-size: 12px; color: #94a3b8; margin-bottom: 16px;\">Complete ordered verification milestones</div>\n  <ol order=\"1\" style=\"margin: 0; padding-left: 20px; color: #cbd5e1; font-size: 13px;\">\n    <li style=\"margin-bottom: 10px; font-weight: 600; color: #fff;\">\n      Repository Setup\n      <ul checklist=\"true\" style=\"list-style: disc; margin-top: 4px; padding-left: 18px; font-weight: 400; color: #94a3b8; font-size: 12px;\">\n        <item-task>Clone repository SSH key</item-task>\n        <li>Configure environment secrets</li>\n      </ul>\n    </li>\n    <li style=\"font-weight: 600; color: #fff;\">CI/CD Pipeline Verification</li>\n  </ol>\n</div>",
          "errors": [
            {
              "id": "t5_m1",
              "line": 4,
              "faultyPattern": "<ol order=\"1\"",
              "fixedReplacement": "<ol type=\"1\"",
              "title": "Ordered List Type Attribute",
              "description": "The numbering type in an <ol> is declared using 'type=\"1\"' (or 'A', 'a', 'I', 'i'), not 'order'.",
              "hint": "Change 'order=\"1\"' to 'type=\"1\"'.",
              "type": "attribute"
            },
            {
              "id": "t5_m2",
              "line": 7,
              "faultyPattern": "<ul checklist=\"true\"",
              "fixedReplacement": "<ul",
              "title": "Invalid Attribute 'checklist'",
              "description": "The attribute 'checklist' is not part of the HTML5 standard specification on <ul> elements.",
              "hint": "Remove 'checklist=\"true\"' from the <ul> tag.",
              "type": "attribute"
            },
            {
              "id": "t5_m3",
              "line": 8,
              "faultyPattern": "<item-task>Clone repository SSH key</item-task>",
              "fixedReplacement": "<li>Clone repository SSH key</li>",
              "title": "List Element Must Be <li>",
              "description": "Custom tags like <item-task> are non-standard. List items must use <li>.",
              "hint": "Replace '<item-task>' and '</item-task>' with '<li>' and '</li>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <nav aria-label=\"Breadcrumb\" style=\"font-size: 12px; color: #64748b; margin-bottom: 16px;\">\n    <span>Hardware</span> / <span>Servers</span> / <strong style=\"color: #0f172a;\">Edge Rack M1</strong>\n  </nav>\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 12px;\">Technical Specification</div>\n  <dl style=\"margin: 0; display: grid; grid-template-columns: 120px 1fr; gap: 8px 14px; font-size: 13px;\">\n    <dt style=\"font-weight: 700; color: #475569;\">Processor</dt>\n    <dd style=\"margin: 0; color: #0f172a;\">64-Core ARM v9 Enterprise</dd>\n    <dt style=\"font-weight: 700; color: #475569;\">Memory</dt>\n    <dd style=\"margin: 0; color: #0f172a;\">256GB ECC DDR5</dd>\n    <dt style=\"font-weight: 700; color: #475569;\">Throughput</dt>\n    <dd style=\"margin: 0; color: #0f172a;\">100 Gbps Dual Uplink</dd>\n  </dl>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <nav-breadcrumb style=\"font-size: 12px; color: #64748b; margin-bottom: 16px;\">\n    <span>Hardware</span> / <span>Servers</span> / <strong style=\"color: #0f172a;\">Edge Rack M1</strong>\n  </nav-breadcrumb>\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 12px;\">Technical Specification</div>\n  <definition-list style=\"margin: 0; display: grid; grid-template-columns: 120px 1fr; gap: 8px 14px; font-size: 13px;\">\n    <term style=\"font-weight: 700; color: #475569;\">Processor</term>\n    <desc style=\"margin: 0; color: #0f172a;\">64-Core ARM v9 Enterprise</desc>\n    <dt style=\"font-weight: 700; color: #475569;\">Memory</dt>\n    <dd style=\"margin: 0; color: #0f172a;\">256GB ECC DDR5</dd>\n    <dt style=\"font-weight: 700; color: #475569;\">Throughput</dt>\n    <dd style=\"margin: 0; color: #0f172a;\">100 Gbps Dual Uplink</dd>\n  </definition-list>\n</div>",
          "errors": [
            {
              "id": "t5_h1",
              "line": 2,
              "faultyPattern": "<nav-breadcrumb style=\"font-size: 12px;",
              "fixedReplacement": "<nav aria-label=\"Breadcrumb\" style=\"font-size: 12px;",
              "title": "Breadcrumbs Use Semantic <nav>",
              "description": "Breadcrumb navigation requires the semantic <nav> element with an accessible label. <nav-breadcrumb> is invalid.",
              "hint": "Replace '<nav-breadcrumb>' and '</nav-breadcrumb>' with '<nav aria-label=\"Breadcrumb\">' and '</nav>'.",
              "type": "syntax"
            },
            {
              "id": "t5_h2",
              "line": 6,
              "faultyPattern": "<definition-list style=\"margin: 0;",
              "fixedReplacement": "<dl style=\"margin: 0;",
              "title": "Definition List Tag <dl>",
              "description": "HTML description and specification lists are declared using <dl>. <definition-list> is non-standard.",
              "hint": "Replace '<definition-list>' and '</definition-list>' with '<dl>' and '</dl>'.",
              "type": "syntax"
            },
            {
              "id": "t5_h3",
              "line": 7,
              "faultyPattern": "<term style=\"font-weight: 700;",
              "fixedReplacement": "<dt style=\"font-weight: 700;",
              "title": "Definition Term Uses <dt>",
              "description": "The term/key inside a description list uses <dt> (definition term), not <term>.",
              "hint": "Replace '<term>' and '</term>' with '<dt>' and '</dt>'.",
              "type": "syntax"
            },
            {
              "id": "t5_h4",
              "line": 8,
              "faultyPattern": "<desc style=\"margin: 0;",
              "fixedReplacement": "<dd style=\"margin: 0;",
              "title": "Definition Details Use <dd>",
              "description": "The value/details inside a description list use <dd> (definition description), not <desc>.",
              "hint": "Replace '<desc>' and '</desc>' with '<dd>' and '</dd>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 6,
    "title": "6. HTML Hyperlinks & Anchor Targets",
    "category": "HTML",
    "description": "a tag, href, target (_blank, _self), rel (noopener, noreferrer), mailto, tel, and bookmark jump links.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 440px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 6px;\">Developer Resource Portal</div>\n  <p style=\"font-size: 13px; color: #64748b; line-height: 1.5; margin: 0 0 14px 0;\">External documentation and standards guidelines.</p>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\" style=\"display: inline-flex; align-items: center; gap: 6px; background: #0284c7; color: #fff; text-decoration: none; font-size: 13px; font-weight: 600; padding: 8px 16px; border-radius: 8px;\">\n    <span>Visit MDN Web Docs</span> ↗\n  </a>\n</div>",
          "faultyCode": "<div style=\"max-width: 440px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 6px;\">Developer Resource Portal</div>\n  <p style=\"font-size: 13px; color: #64748b; line-height: 1.5; margin: 0 0 14px 0;\">External documentation and standards guidelines.</p>\n  <a href=\"https://developer.mozilla.org\" target=\"new\" security=\"noopener\" style=\"display: inline-flex; align-items: center; gap: 6px; background: #0284c7; color: #fff; text-decoration: none; font-size: 13px; font-weight: 600; padding: 8px 16px; border-radius: 8px;\">\n    <span>Visit MDN Web Docs</span> ↗\n  </a>\n</div>",
          "errors": [
            {
              "id": "t6_s1",
              "line": 4,
              "faultyPattern": "target=\"new\"",
              "fixedReplacement": "target=\"_blank\"",
              "title": "Open in New Tab Requires '_blank'",
              "description": "To open a destination link in a fresh browser tab, HTML standard specifies target='_blank'. 'new' is non-standard.",
              "hint": "Change 'target=\"new\"' to 'target=\"_blank\"'.",
              "type": "attribute"
            },
            {
              "id": "t6_s2",
              "line": 4,
              "faultyPattern": "security=\"noopener\"",
              "fixedReplacement": "rel=\"noopener\"",
              "title": "Security Relationship Attribute 'rel'",
              "description": "The security property 'noopener' must be placed inside the standard 'rel' attribute, not 'security'.",
              "hint": "Change 'security=\"noopener\"' to 'rel=\"noopener\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 12px;\">Contact Engineering Dispatch</div>\n  <div style=\"display: flex; gap: 10px; margin-bottom: 16px;\">\n    <a href=\"mailto:ops@apexcloud.io\" style=\"flex: 1; text-align: center; background: #1e293b; border: 1px solid #334155; color: #38bdf8; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">✉ ops@apexcloud.io</a>\n    <a href=\"tel:+18005550199\" style=\"flex: 1; text-align: center; background: #1e293b; border: 1px solid #334155; color: #38bdf8; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">☎ +1 (800) 555-0199</a>\n  </div>\n  <a href=\"#audit-section\" style=\"display: block; text-align: center; font-size: 12px; color: #94a3b8; text-decoration: underline;\">Skip to Security Audit Details ↓</a>\n  <div id=\"audit-section\" style=\"margin-top: 16px; padding: 12px; background: #131c2e; border-radius: 8px; font-size: 12px; color: #cbd5e1;\">Section Target: SOC-2 Type II Certified.</div>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 12px;\">Contact Engineering Dispatch</div>\n  <div style=\"display: flex; gap: 10px; margin-bottom: 16px;\">\n    <a href=\"email:ops@apexcloud.io\" style=\"flex: 1; text-align: center; background: #1e293b; border: 1px solid #334155; color: #38bdf8; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">✉ ops@apexcloud.io</a>\n    <a href=\"phone:+18005550199\" style=\"flex: 1; text-align: center; background: #1e293b; border: 1px solid #334155; color: #38bdf8; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">☎ +1 (800) 555-0199</a>\n  </div>\n  <a link=\"#audit-section\" style=\"display: block; text-align: center; font-size: 12px; color: #94a3b8; text-decoration: underline;\">Skip to Security Audit Details ↓</a>\n  <div id=\"audit-section\" style=\"margin-top: 16px; padding: 12px; background: #131c2e; border-radius: 8px; font-size: 12px; color: #cbd5e1;\">Section Target: SOC-2 Type II Certified.</div>\n</div>",
          "errors": [
            {
              "id": "t6_m1",
              "line": 4,
              "faultyPattern": "href=\"email:ops@apexcloud.io\"",
              "fixedReplacement": "href=\"mailto:ops@apexcloud.io\"",
              "title": "Email Link Protocol 'mailto:'",
              "description": "Email hyperlink protocols in HTML must use 'mailto:email@address.com', not 'email:'.",
              "hint": "Change 'email:' to 'mailto:'.",
              "type": "attribute"
            },
            {
              "id": "t6_m2",
              "line": 5,
              "faultyPattern": "href=\"phone:+18005550199\"",
              "fixedReplacement": "href=\"tel:+18005550199\"",
              "title": "Telephone Link Protocol 'tel:'",
              "description": "Telephone dialing hyperlinks must use the 'tel:' URI scheme, not 'phone:'.",
              "hint": "Change 'phone:' to 'tel:'.",
              "type": "attribute"
            },
            {
              "id": "t6_m3",
              "line": 7,
              "faultyPattern": "<a link=\"#audit-section\"",
              "fixedReplacement": "<a href=\"#audit-section\"",
              "title": "Anchor Destination Uses 'href'",
              "description": "In-page jump anchors navigate to element IDs using the 'href' attribute with a leading hash (#), not 'link'.",
              "hint": "Change 'link=\"...\"' to 'href=\"...\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 6px;\">Global Enterprise Security Whitepaper</div>\n  <p style=\"font-size: 13px; color: #64748b; line-height: 1.5; margin: 0 0 16px 0;\">Official technical security audit and deployment benchmarks.</p>\n  <div style=\"display: flex; flex-direction: column; gap: 8px;\">\n    <a href=\"./assets/whitepaper.pdf\" download=\"whitepaper.pdf\" style=\"display: block; background: #0f172a; color: #fff; text-align: center; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">⬇ Download PDF Whitepaper</a>\n    <a href=\"https://trust.apex.io\" target=\"_blank\" rel=\"noreferrer\" style=\"display: block; background: #f8fafc; border: 1px solid #e2e8f0; color: #0284c7; text-align: center; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">Verify Trust Center ↗</a>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 6px;\">Global Enterprise Security Whitepaper</div>\n  <p style=\"font-size: 13px; color: #64748b; line-height: 1.5; margin: 0 0 16px 0;\">Official technical security audit and deployment benchmarks.</p>\n  <div style=\"display: flex; flex-direction: column; gap: 8px;\">\n    <a href=\"./assets/whitepaper.pdf\" file-download=\"whitepaper.pdf\" style=\"display: block; background: #0f172a; color: #fff; text-align: center; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">⬇ Download PDF Whitepaper</a>\n    <a href=\"https://trust.apex.io\" target=\"tab\" relation=\"noreferrer\" style=\"display: block; background: #f8fafc; border: 1px solid #e2e8f0; color: #0284c7; text-align: center; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none;\">Verify Trust Center ↗</a>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t6_h1",
              "line": 6,
              "faultyPattern": "file-download=\"whitepaper.pdf\"",
              "fixedReplacement": "download=\"whitepaper.pdf\"",
              "title": "File Download Attribute 'download'",
              "description": "HTML anchor tags trigger automatic file downloads with the 'download' attribute, not 'file-download'.",
              "hint": "Change 'file-download=\"...\"' to 'download=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t6_h2",
              "line": 7,
              "faultyPattern": "target=\"tab\"",
              "fixedReplacement": "target=\"_blank\"",
              "title": "External Tab Target '_blank'",
              "description": "Opening in a new browser tab uses target='_blank'. 'tab' is non-standard.",
              "hint": "Change 'target=\"tab\"' to 'target=\"_blank\"'.",
              "type": "attribute"
            },
            {
              "id": "t6_h3",
              "line": 7,
              "faultyPattern": "relation=\"noreferrer\"",
              "fixedReplacement": "rel=\"noreferrer\"",
              "title": "Relationship Attribute 'rel'",
              "description": "Security and referral directives are placed in the 'rel' attribute, not 'relation'.",
              "hint": "Change 'relation=\"noreferrer\"' to 'rel=\"noreferrer\"'.",
              "type": "attribute"
            },
            {
              "id": "t6_h4",
              "line": 7,
              "faultyPattern": "href=\"https://trust.apex.io\"",
              "fixedReplacement": "href=\"https://trust.apex.io\" rel=\"noreferrer\"",
              "title": "Secure Referrer Policy Declaration",
              "description": "Ensure the rel attribute is accurately paired on external hyperlinked destinations.",
              "hint": "Verify rel='noreferrer' on external anchor.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 7,
    "title": "7. HTML Tables, Colspan & Rowspan",
    "category": "HTML",
    "description": "table, tr, th, td, thead, tbody, tfoot, colspan, rowspan, and caption.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">SaaS Subscription Tiers</div>\n  <table style=\"width: 100%; border-collapse: collapse; font-size: 13px;\">\n    <thead>\n      <tr style=\"border-bottom: 2px solid #e2e8f0; text-align: left;\">\n        <th colspan=\"2\" style=\"padding: 8px 10px; color: #0284c7; font-weight: 700;\">Plan Feature Summary</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #f1f5f9;\">\n        <td style=\"padding: 10px; color: #475569;\">Developer Starter</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 600; color: #0f172a;\">$19 / mo</td>\n      </tr>\n      <tr>\n        <td style=\"padding: 10px; color: #475569;\">Enterprise Scale</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 600; color: #0f172a;\">$99 / mo</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">SaaS Subscription Tiers</div>\n  <table style=\"width: 100%; border-collapse: collapse; font-size: 13px;\">\n    <thead>\n      <tr style=\"border-bottom: 2px solid #e2e8f0; text-align: left;\">\n        <th col=\"2\" style=\"padding: 8px 10px; color: #0284c7; font-weight: 700;\">Plan Feature Summary</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #f1f5f9;\">\n        <td style=\"padding: 10px; color: #475569;\">Developer Starter</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 600; color: #0f172a;\">$19 / mo</td>\n      </tr>\n      <tr>\n        <td style=\"padding: 10px; color: #475569;\">Developer Starter</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 600; color: #0f172a;\">$99 / mo</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "errors": [
            {
              "id": "t7_s1",
              "line": 6,
              "faultyPattern": "<th col=\"2\"",
              "fixedReplacement": "<th colspan=\"2\"",
              "title": "Column Span Requires 'colspan'",
              "description": "HTML table cells spanning multiple columns use the 'colspan' attribute, not 'col'.",
              "hint": "Change 'col=\"2\"' to 'colspan=\"2\"'.",
              "type": "attribute"
            },
            {
              "id": "t7_s2",
              "line": 14,
              "faultyPattern": "<td style=\"padding: 10px; color: #475569;\">Developer Starter</td>",
              "fixedReplacement": "<td style=\"padding: 10px; color: #475569;\">Enterprise Scale</td>",
              "title": "Cell Content Mismatch",
              "description": "Ensure the second tier name matches the benchmark specification 'Enterprise Scale'.",
              "hint": "Change 'Developer Starter' on row 2 to 'Enterprise Scale'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 14px;\">Stripe Billing Breakdown</div>\n  <table style=\"width: 100%; border-collapse: collapse; font-size: 12px;\">\n    <thead>\n      <tr style=\"border-bottom: 1px solid #334155; color: #94a3b8; text-align: left;\">\n        <th style=\"padding: 8px;\">Product</th>\n        <th style=\"padding: 8px;\">Term</th>\n        <th style=\"padding: 8px; text-align: right;\">Amount</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td rowspan=\"2\" style=\"padding: 10px 8px; font-weight: 600; color: #38bdf8; vertical-align: top;\">Pro Suite</td>\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">Base License</td>\n        <td style=\"padding: 10px 8px; text-align: right; color: #fff;\">$120.00</td>\n      </tr>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">Dedicated IP</td>\n        <td style=\"padding: 10px 8px; text-align: right; color: #fff;\">$20.00</td>\n      </tr>\n      <tr>\n        <td colspan=\"2\" style=\"padding: 10px 8px; font-weight: 700; color: #fff;\">Total Due</td>\n        <td style=\"padding: 10px 8px; text-align: right; font-weight: 800; color: #34d399;\">$140.00</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 14px;\">Stripe Billing Breakdown</div>\n  <table style=\"width: 100%; border-collapse: collapse; font-size: 12px;\">\n    <thead>\n      <tr style=\"border-bottom: 1px solid #334155; color: #94a3b8; text-align: left;\">\n        <th style=\"padding: 8px;\">Product</th>\n        <th style=\"padding: 8px;\">Term</th>\n        <th style=\"padding: 8px; text-align: right;\">Amount</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td rows=\"2\" style=\"padding: 10px 8px; font-weight: 600; color: #38bdf8; vertical-align: top;\">Pro Suite</td>\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">Base License</td>\n        <td style=\"padding: 10px 8px; text-align: right; color: #fff;\">$120.00</td>\n      </tr>\n      <tr style=\"border-bottom: 1px solid #1e293b;\">\n        <td style=\"padding: 10px 8px; color: #cbd5e1;\">Dedicated IP</td>\n        <td style=\"padding: 10px 8px; text-align: right; color: #fff;\">$20.00</td>\n      </tr>\n      <tr>\n        <td span=\"2\" style=\"padding: 10px 8px; font-weight: 700; color: #fff;\">Total Due</td>\n        <td style=\"padding: 10px 8px; text-align: right; font-weight: 800; color: #34d399;\">$140.00</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
          "errors": [
            {
              "id": "t7_m1",
              "line": 12,
              "faultyPattern": "<td rows=\"2\"",
              "fixedReplacement": "<td rowspan=\"2\"",
              "title": "Row Spanning Attribute 'rowspan'",
              "description": "Table cells spanning multiple vertical rows use 'rowspan', not 'rows'.",
              "hint": "Change 'rows=\"2\"' to 'rowspan=\"2\"'.",
              "type": "attribute"
            },
            {
              "id": "t7_m2",
              "line": 21,
              "faultyPattern": "<td span=\"2\"",
              "fixedReplacement": "<td colspan=\"2\"",
              "title": "Horizontal Column Span 'colspan'",
              "description": "Cells spanning multiple columns across a row require 'colspan', not 'span'.",
              "hint": "Change 'span=\"2\"' to 'colspan=\"2\"'.",
              "type": "attribute"
            },
            {
              "id": "t7_m3",
              "line": 22,
              "faultyPattern": "<td style=\"padding: 10px 8px; text-align: right; font-weight: 800; color: #34d399;\">$140.00</td>",
              "fixedReplacement": "<td style=\"padding: 10px 8px; text-align: right; font-weight: 800; color: #34d399;\">$140.00</td>",
              "title": "Valid Numeric Format",
              "description": "Format currency total with appropriate decimal alignment.",
              "hint": "Ensure valid cell markup on summary line.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <table style=\"width: 100%; border-collapse: collapse; font-size: 13px;\">\n    <caption style=\"font-size: 15px; font-weight: 800; color: #0f172a; text-align: left; margin-bottom: 12px;\">Quarterly Revenue Allocation</caption>\n    <thead>\n      <tr style=\"background: #f8fafc; border-bottom: 2px solid #e2e8f0;\">\n        <th style=\"padding: 10px; text-align: left; color: #475569;\">Region</th>\n        <th style=\"padding: 10px; text-align: right; color: #475569;\">Q3 Target</th>\n        <th style=\"padding: 10px; text-align: right; color: #475569;\">Actual</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #f1f5f9;\">\n        <td rowspan=\"2\" style=\"padding: 10px; font-weight: 600; color: #0284c7; vertical-align: top;\">Americas</td>\n        <td style=\"padding: 10px; text-align: right;\">$500k</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 700; color: #059669;\">$580k</td>\n      </tr>\n      <tr style=\"border-bottom: 1px solid #f1f5f9;\">\n        <td style=\"padding: 10px; text-align: right;\">$300k</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 700; color: #059669;\">$340k</td>\n      </tr>\n    </tbody>\n    <tfoot>\n      <tr style=\"background: #f1f5f9; font-weight: 700;\">\n        <td colspan=\"2\" style=\"padding: 10px; color: #0f172a;\">Combined Actual</td>\n        <td style=\"padding: 10px; text-align: right; color: #059669;\">$920k</td>\n      </tr>\n    </tfoot>\n  </table>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <table style=\"width: 100%; border-collapse: collapse; font-size: 13px;\">\n    <table-title style=\"font-size: 15px; font-weight: 800; color: #0f172a; text-align: left; margin-bottom: 12px;\">Quarterly Revenue Allocation</table-title>\n    <thead>\n      <tr style=\"background: #f8fafc; border-bottom: 2px solid #e2e8f0;\">\n        <th style=\"padding: 10px; text-align: left; color: #475569;\">Region</th>\n        <th style=\"padding: 10px; text-align: right; color: #475569;\">Q3 Target</th>\n        <th style=\"padding: 10px; text-align: right; color: #475569;\">Actual</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #f1f5f9;\">\n        <td row-span=\"2\" style=\"padding: 10px; font-weight: 600; color: #0284c7; vertical-align: top;\">Americas</td>\n        <td style=\"padding: 10px; text-align: right;\">$500k</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 700; color: #059669;\">$580k</td>\n      </tr>\n      <tr style=\"border-bottom: 1px solid #f1f5f9;\">\n        <td style=\"padding: 10px; text-align: right;\">$300k</td>\n        <td style=\"padding: 10px; text-align: right; font-weight: 700; color: #059669;\">$340k</td>\n      </tr>\n    </tbody>\n    <tfooter>\n      <tr style=\"background: #f1f5f9; font-weight: 700;\">\n        <td col-span=\"2\" style=\"padding: 10px; color: #0f172a;\">Combined Actual</td>\n        <td style=\"padding: 10px; text-align: right; color: #059669;\">$920k</td>\n      </tr>\n    </tfooter>\n  </table>\n</div>",
          "errors": [
            {
              "id": "t7_h1",
              "line": 3,
              "faultyPattern": "<table-title style=\"font-size: 15px;",
              "fixedReplacement": "<caption style=\"font-size: 15px;",
              "title": "Table Caption Uses <caption>",
              "description": "Accessible titles for HTML tables must use the <caption> element. <table-title> is invalid.",
              "hint": "Replace '<table-title>' and '</table-title>' with '<caption>' and '</caption>'.",
              "type": "syntax"
            },
            {
              "id": "t7_h2",
              "line": 12,
              "faultyPattern": "<td row-span=\"2\"",
              "fixedReplacement": "<td rowspan=\"2\"",
              "title": "Rowspan Has No Hyphen",
              "description": "The HTML attribute for row spanning is 'rowspan' (single word), not 'row-span'.",
              "hint": "Change 'row-span=\"2\"' to 'rowspan=\"2\"'.",
              "type": "attribute"
            },
            {
              "id": "t7_h3",
              "line": 22,
              "faultyPattern": "<tfooter>",
              "fixedReplacement": "<tfoot>",
              "title": "Table Footer Tag <tfoot>",
              "description": "The table footer element in HTML is <tfoot>. <tfooter> does not exist.",
              "hint": "Replace '<tfooter>' and '</tfooter>' with '<tfoot>' and '</tfoot>'.",
              "type": "syntax"
            },
            {
              "id": "t7_h4",
              "line": 24,
              "faultyPattern": "<td col-span=\"2\"",
              "fixedReplacement": "<td colspan=\"2\"",
              "title": "Colspan Has No Hyphen",
              "description": "The column span attribute is 'colspan' (without hyphen), not 'col-span'.",
              "hint": "Change 'col-span=\"2\"' to 'colspan=\"2\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 8,
    "title": "8. HTML Iframes & Embedded Content",
    "category": "HTML",
    "description": "iframe, src, srcdoc, width, height, frameborder, sandbox, and allow.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 460px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">Live Architecture Stream</div>\n  <div style=\"position: relative; width: 100%; height: 180px; border-radius: 10px; overflow: hidden; border: 1px solid #cbd5e1;\">\n    <iframe src=\"https://example.com/embed/stream\" title=\"Live Stream\" allowfullscreen style=\"width: 100%; height: 100%; border: 0;\"></iframe>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 460px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">Live Architecture Stream</div>\n  <div style=\"position: relative; width: 100%; height: 180px; border-radius: 10px; overflow: hidden; border: 1px solid #cbd5e1;\">\n    <iframe url=\"https://example.com/embed/stream\" title=\"Live Stream\" fullscreen=\"true\" style=\"width: 100%; height: 100%; border: 0;\"></iframe>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t8_s1",
              "line": 4,
              "faultyPattern": "url=\"https://example.com/embed/stream\"",
              "fixedReplacement": "src=\"https://example.com/embed/stream\"",
              "title": "Iframe Source Uses 'src'",
              "description": "The HTML <iframe> element references embedded document URLs using 'src', not 'url'.",
              "hint": "Change 'url=\"...\"' to 'src=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t8_s2",
              "line": 4,
              "faultyPattern": "fullscreen=\"true\"",
              "fixedReplacement": "allowfullscreen",
              "title": "Fullscreen Permission Attribute",
              "description": "To grant fullscreen display permissions, use the boolean 'allowfullscreen' attribute.",
              "hint": "Replace 'fullscreen=\"true\"' with 'allowfullscreen'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 12px;\">Sandboxed Dashboard Widget</div>\n  <iframe src=\"https://analytics.example.com/widget\" title=\"Metrics Widget\" sandbox=\"allow-scripts\" loading=\"lazy\" style=\"width: 100%; height: 180px; border-radius: 10px; border: 1px solid #334155;\"></iframe>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 12px;\">Sandboxed Dashboard Widget</div>\n  <iframe frame=\"https://analytics.example.com/widget\" title=\"Metrics Widget\" secure=\"sandbox\" lazy=\"true\" style=\"width: 100%; height: 180px; border-radius: 10px; border: 1px solid #334155;\"></iframe>\n</div>",
          "errors": [
            {
              "id": "t8_m1",
              "line": 3,
              "faultyPattern": "frame=\"https://analytics.example.com/widget\"",
              "fixedReplacement": "src=\"https://analytics.example.com/widget\"",
              "title": "Iframe Source Address 'src'",
              "description": "Embedded iframe documents are loaded via the 'src' attribute, not 'frame'.",
              "hint": "Change 'frame=\"...\"' to 'src=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t8_m2",
              "line": 3,
              "faultyPattern": "secure=\"sandbox\"",
              "fixedReplacement": "sandbox=\"allow-scripts\"",
              "title": "Iframe Security 'sandbox' Attribute",
              "description": "Restricting iframe permissions is done via the 'sandbox' attribute with permitted token values.",
              "hint": "Replace 'secure=\"sandbox\"' with 'sandbox=\"allow-scripts\"'.",
              "type": "attribute"
            },
            {
              "id": "t8_m3",
              "line": 3,
              "faultyPattern": "lazy=\"true\"",
              "fixedReplacement": "loading=\"lazy\"",
              "title": "Native Lazy Loading Attribute",
              "description": "Deferred loading on iframes uses 'loading=\"lazy\"', not 'lazy=\"true\"'.",
              "hint": "Replace 'lazy=\"true\"' with 'loading=\"lazy\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 12px;\">Enterprise Partner Integration</div>\n  <iframe src=\"https://partner.example.com/embed\" title=\"Partner Sandbox\" referrerpolicy=\"no-referrer\" allow=\"accelerometer; autoplay\" loading=\"lazy\" style=\"width: 100%; height: 200px; border-radius: 10px; border: 1px solid #cbd5e1;\"></iframe>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 12px;\">Enterprise Partner Integration</div>\n  <iframe source=\"https://partner.example.com/embed\" window-title=\"Partner Sandbox\" policy=\"no-referrer\" permissions=\"accelerometer; autoplay\" style=\"width: 100%; height: 200px; border-radius: 10px; border: 1px solid #cbd5e1;\"></iframe>\n</div>",
          "errors": [
            {
              "id": "t8_h1",
              "line": 3,
              "faultyPattern": "source=\"https://partner.example.com/embed\"",
              "fixedReplacement": "src=\"https://partner.example.com/embed\"",
              "title": "Source Address Attribute 'src'",
              "description": "Iframe resources must be specified using 'src'.",
              "hint": "Change 'source=\"...\"' to 'src=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t8_h2",
              "line": 3,
              "faultyPattern": "window-title=\"Partner Sandbox\"",
              "fixedReplacement": "title=\"Partner Sandbox\"",
              "title": "Accessible Title Attribute",
              "description": "Every iframe must provide an accessible description using the standard 'title' attribute.",
              "hint": "Change 'window-title=\"...\"' to 'title=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t8_h3",
              "line": 3,
              "faultyPattern": "policy=\"no-referrer\"",
              "fixedReplacement": "referrerpolicy=\"no-referrer\"",
              "title": "Referrer Policy Attribute",
              "description": "Referrer header privacy on iframes is declared with 'referrerpolicy', not 'policy'.",
              "hint": "Change 'policy=\"...\"' to 'referrerpolicy=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t8_h4",
              "line": 3,
              "faultyPattern": "permissions=\"accelerometer; autoplay\"",
              "fixedReplacement": "allow=\"accelerometer; autoplay\"",
              "title": "Feature Policy Attribute 'allow'",
              "description": "Hardware and permission policies for iframes are declared using 'allow', not 'permissions'.",
              "hint": "Change 'permissions=\"...\"' to 'allow=\"...\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 9,
    "title": "9. HTML Semantic Elements & Landmarks",
    "category": "HTML",
    "description": "header, nav, main, article, section, aside, footer, figure, and figcaption.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<article style=\"max-width: 460px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <header style=\"padding: 18px 20px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;\">\n    <h2 style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin: 0;\">Microservices at Scale</h2>\n  </header>\n  <main style=\"padding: 20px;\">\n    <p style=\"font-size: 13px; color: #475569; line-height: 1.6; margin: 0;\">Decoupled architectures simplify deployments and minimize blast radiuses.</p>\n  </main>\n  <footer style=\"padding: 12px 20px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8;\">\n    Written by Platform Team\n  </footer>\n</article>",
          "faultyCode": "<article style=\"max-width: 460px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <article-header style=\"padding: 18px 20px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;\">\n    <h2 style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin: 0;\">Microservices at Scale</h2>\n  </article-header>\n  <main style=\"padding: 20px;\">\n    <p style=\"font-size: 13px; color: #475569; line-height: 1.6; margin: 0;\">Decoupled architectures simplify deployments and minimize blast radiuses.</p>\n  </main>\n  <article-footer style=\"padding: 12px 20px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8;\">\n    Written by Platform Team\n  </article-footer>\n</article>",
          "errors": [
            {
              "id": "t9_s1",
              "line": 2,
              "faultyPattern": "<article-header style=\"padding: 18px 20px;",
              "fixedReplacement": "<header style=\"padding: 18px 20px;",
              "title": "Header Landmark Uses <header>",
              "description": "Semantic headings inside an article use the standard <header> element. <article-header> is invalid.",
              "hint": "Replace '<article-header>' and '</article-header>' with '<header>' and '</header>'.",
              "type": "syntax"
            },
            {
              "id": "t9_s2",
              "line": 8,
              "faultyPattern": "<article-footer style=\"padding: 12px 20px;",
              "fixedReplacement": "<footer style=\"padding: 12px 20px;",
              "title": "Footer Landmark Uses <footer>",
              "description": "Semantic footers use the standard <footer> element. <article-footer> is non-standard.",
              "hint": "Replace '<article-footer>' and '</article-footer>' with '<footer>' and '</footer>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <header style=\"border-bottom: 1px solid #1e293b; padding-bottom: 12px; margin-bottom: 14px;\">\n    <h1 style=\"font-size: 18px; font-weight: 800; color: #fff; margin: 0;\">Engineering Dispatch</h1>\n  </header>\n  <section style=\"margin-bottom: 14px;\">\n    <p style=\"font-size: 13px; color: #cbd5e1; line-height: 1.6; margin: 0;\">Telemetry metrics show 99.99% system availability throughout Q3.</p>\n  </section>\n  <aside style=\"background: #1e293b; border-left: 3px solid #38bdf8; padding: 12px 14px; border-radius: 0 8px 8px 0; font-size: 12px; color: #94a3b8;\">\n    Related: Zero-downtime database failover procedures.\n  </aside>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <page-header style=\"border-bottom: 1px solid #1e293b; padding-bottom: 12px; margin-bottom: 14px;\">\n    <h1 style=\"font-size: 18px; font-weight: 800; color: #fff; margin: 0;\">Engineering Dispatch</h1>\n  </page-header>\n  <content style=\"margin-bottom: 14px;\">\n    <p style=\"font-size: 13px; color: #cbd5e1; line-height: 1.6; margin: 0;\">Telemetry metrics show 99.99% system availability throughout Q3.</p>\n  </content>\n  <sidebar style=\"background: #1e293b; border-left: 3px solid #38bdf8; padding: 12px 14px; border-radius: 0 8px 8px 0; font-size: 12px; color: #94a3b8;\">\n    Related: Zero-downtime database failover procedures.\n  </sidebar>\n</div>",
          "errors": [
            {
              "id": "t9_m1",
              "line": 2,
              "faultyPattern": "<page-header style=\"border-bottom: 1px solid #1e293b;",
              "fixedReplacement": "<header style=\"border-bottom: 1px solid #1e293b;",
              "title": "Header Tag <header>",
              "description": "Document and section headers use <header>. <page-header> is invalid.",
              "hint": "Replace '<page-header>' and '</page-header>' with '<header>' and '</header>'.",
              "type": "syntax"
            },
            {
              "id": "t9_m2",
              "line": 5,
              "faultyPattern": "<content style=\"margin-bottom: 14px;\">",
              "fixedReplacement": "<section style=\"margin-bottom: 14px;\">",
              "title": "Thematic Groupings Use <section>",
              "description": "Thematic groupings of content use <section>. The <content> element is non-standard.",
              "hint": "Replace '<content>' and '</content>' with '<section>' and '</section>'.",
              "type": "syntax"
            },
            {
              "id": "t9_m3",
              "line": 8,
              "faultyPattern": "<sidebar style=\"background: #1e293b;",
              "fixedReplacement": "<aside style=\"background: #1e293b;",
              "title": "Sidebar Elements Use <aside>",
              "description": "Tangential and sidebar content in HTML5 is marked with <aside>, not <sidebar>.",
              "hint": "Replace '<sidebar>' and '</sidebar>' with '<aside>' and '</aside>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <header role=\"banner\" style=\"margin-bottom: 14px;\">\n    <h2 style=\"font-size: 18px; font-weight: 800; color: #0f172a; margin: 0;\">Platform Observability</h2>\n  </header>\n  <main>\n    <article>\n      <section>\n        <p style=\"font-size: 13px; color: #475569; line-height: 1.6; margin: 0 0 14px 0;\">Cluster metrics visual telemetry report.</p>\n        <figure style=\"margin: 0; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px;\">\n          <div style=\"height: 40px; background: #e0f2fe; border-radius: 6px;\"></div>\n          <figcaption style=\"font-size: 11px; color: #64748b; margin-top: 8px;\">Figure 1: Latency Distribution by Node</figcaption>\n        </figure>\n      </section>\n    </article>\n  </main>\n</div>",
          "faultyCode": "<div style=\"max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <header role=\"banner\" style=\"margin-bottom: 14px;\">\n    <h2 style=\"font-size: 18px; font-weight: 800; color: #0f172a; margin: 0;\">Platform Observability</h2>\n  </header>\n  <main-content>\n    <post>\n      <panel>\n        <p style=\"font-size: 13px; color: #475569; line-height: 1.6; margin: 0 0 14px 0;\">Cluster metrics visual telemetry report.</p>\n        <figure style=\"margin: 0; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px;\">\n          <div style=\"height: 40px; background: #e0f2fe; border-radius: 6px;\"></div>\n          <figure-caption style=\"font-size: 11px; color: #64748b; margin-top: 8px;\">Figure 1: Latency Distribution by Node</figure-caption>\n        </figure>\n      </panel>\n    </post>\n  </main-content>\n</div>",
          "errors": [
            {
              "id": "t9_h1",
              "line": 5,
              "faultyPattern": "<main-content>",
              "fixedReplacement": "<main>",
              "title": "Primary Landmark Tag <main>",
              "description": "The primary content container of a document or page is <main>. <main-content> is invalid.",
              "hint": "Replace '<main-content>' and '</main-content>' with '<main>' and '</main>'.",
              "type": "syntax"
            },
            {
              "id": "t9_h2",
              "line": 6,
              "faultyPattern": "<post>",
              "fixedReplacement": "<article>",
              "title": "Self-Contained Content Tag <article>",
              "description": "Self-contained blog posts or articles use <article>. <post> is non-standard.",
              "hint": "Replace '<post>' and '</post>' with '<article>' and '</article>'.",
              "type": "syntax"
            },
            {
              "id": "t9_h3",
              "line": 7,
              "faultyPattern": "<panel>",
              "fixedReplacement": "<section>",
              "title": "Section Tag <section>",
              "description": "Thematic partitions use <section>. The <panel> element is non-standard in HTML5.",
              "hint": "Replace '<panel>' and '</panel>' with '<section>' and '</section>'.",
              "type": "syntax"
            },
            {
              "id": "t9_h4",
              "line": 11,
              "faultyPattern": "<figure-caption style=\"font-size: 11px;",
              "fixedReplacement": "<figcaption style=\"font-size: 11px;",
              "title": "Figure Caption Tag <figcaption>",
              "description": "Captions for <figure> elements must use the <figcaption> tag. <figure-caption> is invalid.",
              "hint": "Replace '<figure-caption>' and '</figure-caption>' with '<figcaption>' and '</figcaption>'.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 10,
    "title": "10. HTML Forms & Basic Input Types",
    "category": "HTML",
    "description": "form, input types (text, password, email, number, date, search, tel), label, and button.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 420px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 700; color: #0f172a; margin-bottom: 14px;\">Sign In to Console</div>\n  <form>\n    <div style=\"margin-bottom: 12px;\">\n      <label for=\"user-email\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Email Address</label>\n      <input type=\"email\" id=\"user-email\" placeholder=\"name@company.com\" style=\"width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #0284c7; color: #fff; border: 0; padding: 10px; border-radius: 6px; font-weight: 600; font-size: 13px; cursor: pointer;\">Continue</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 420px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 700; color: #0f172a; margin-bottom: 14px;\">Sign In to Console</div>\n  <form>\n    <div style=\"margin-bottom: 12px;\">\n      <label target=\"user-email\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Email Address</label>\n      <input type=\"mail\" id=\"user-email\" placeholder=\"name@company.com\" style=\"width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #0284c7; color: #fff; border: 0; padding: 10px; border-radius: 6px; font-weight: 600; font-size: 13px; cursor: pointer;\">Continue</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t10_s1",
              "line": 5,
              "faultyPattern": "<label target=\"user-email\"",
              "fixedReplacement": "<label for=\"user-email\"",
              "title": "Label Binding Attribute 'for'",
              "description": "HTML <label> elements bind to form control IDs using the 'for' attribute, not 'target'.",
              "hint": "Change 'target=\"...\"' to 'for=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t10_s2",
              "line": 6,
              "faultyPattern": "<input type=\"mail\"",
              "fixedReplacement": "<input type=\"email\"",
              "title": "Email Input Type Is 'email'",
              "description": "The HTML5 email input type is 'email', not 'mail'.",
              "hint": "Change 'type=\"mail\"' to 'type=\"email\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 460px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 14px;\">Developer Registration</div>\n  <form>\n    <div style=\"margin-bottom: 10px;\">\n      <label for=\"user-phone\" style=\"display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px;\">Phone</label>\n      <input type=\"tel\" id=\"user-phone\" placeholder=\"+1 (555) 000-0000\" style=\"width: 100%; padding: 8px 10px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 13px;\">\n    </div>\n    <div style=\"margin-bottom: 14px;\">\n      <label for=\"birth-date\" style=\"display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px;\">Start Date</label>\n      <input type=\"date\" id=\"birth-date\" style=\"width: 100%; padding: 8px 10px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #38bdf8; color: #0284c7; border: 0; padding: 9px; border-radius: 6px; font-weight: 700; font-size: 13px; cursor: pointer;\">Register</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 460px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 14px;\">Developer Registration</div>\n  <form>\n    <div style=\"margin-bottom: 10px;\">\n      <label bind=\"user-phone\" style=\"display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px;\">Phone</label>\n      <input type=\"phone\" id=\"user-phone\" placeholder=\"+1 (555) 000-0000\" style=\"width: 100%; padding: 8px 10px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 13px;\">\n    </div>\n    <div style=\"margin-bottom: 14px;\">\n      <label for=\"birth-date\" style=\"display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px;\">Start Date</label>\n      <input type=\"calendar\" id=\"birth-date\" style=\"width: 100%; padding: 8px 10px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #38bdf8; color: #0284c7; border: 0; padding: 9px; border-radius: 6px; font-weight: 700; font-size: 13px; cursor: pointer;\">Register</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t10_m1",
              "line": 5,
              "faultyPattern": "<label bind=\"user-phone\"",
              "fixedReplacement": "<label for=\"user-phone\"",
              "title": "Label Association Attribute",
              "description": "Form labels link to control IDs via 'for', not 'bind'.",
              "hint": "Change 'bind=\"...\"' to 'for=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t10_m2",
              "line": 6,
              "faultyPattern": "<input type=\"phone\"",
              "fixedReplacement": "<input type=\"tel\"",
              "title": "Telephone Input Type 'tel'",
              "description": "The telephone number input type is 'tel', not 'phone'.",
              "hint": "Change 'type=\"phone\"' to 'type=\"tel\"'.",
              "type": "attribute"
            },
            {
              "id": "t10_m3",
              "line": 10,
              "faultyPattern": "<input type=\"calendar\"",
              "fixedReplacement": "<input type=\"date\"",
              "title": "Calendar Date Input Type 'date'",
              "description": "The standard HTML5 date selection input is 'date', not 'calendar'.",
              "hint": "Change 'type=\"calendar\"' to 'type=\"date\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <form autocomplete=\"on\">\n    <fieldset style=\"border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; margin: 0 0 14px 0;\">\n      <legend style=\"font-size: 13px; font-weight: 700; color: #0284c7; padding: 0 6px;\">Enterprise Credentials</legend>\n      <div style=\"margin-bottom: 10px;\">\n        <label for=\"company-url\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Website URL</label>\n        <input type=\"url\" id=\"company-url\" placeholder=\"https://domain.com\" style=\"width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n      </div>\n      <div>\n        <label for=\"cert-file\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Certificate File</label>\n        <input type=\"file\" id=\"cert-file\" style=\"font-size: 12px;\">\n      </div>\n    </fieldset>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <form autocomplete=\"on\">\n    <fieldset style=\"border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; margin: 0 0 14px 0;\">\n      <fieldset-title style=\"font-size: 13px; font-weight: 700; color: #0284c7; padding: 0 6px;\">Enterprise Credentials</fieldset-title>\n      <div style=\"margin-bottom: 10px;\">\n        <label for=\"company-url\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Website URL</label>\n        <input type=\"web\" id=\"company-url\" placeholder=\"https://domain.com\" style=\"width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n      </div>\n      <div>\n        <label for=\"cert-file\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Certificate File</label>\n        <input type=\"upload\" id=\"cert-file\" style=\"font-size: 12px;\">\n      </div>\n    </fieldset>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t10_h1",
              "line": 4,
              "faultyPattern": "<fieldset-title style=\"font-size: 13px;",
              "fixedReplacement": "<legend style=\"font-size: 13px;",
              "title": "Fieldset Caption Tag <legend>",
              "description": "The caption for a <fieldset> must be declared with <legend>. <fieldset-title> is invalid.",
              "hint": "Replace '<fieldset-title>' and '</fieldset-title>' with '<legend>' and '</legend>'.",
              "type": "syntax"
            },
            {
              "id": "t10_h2",
              "line": 7,
              "faultyPattern": "<input type=\"web\"",
              "fixedReplacement": "<input type=\"url\"",
              "title": "URL Input Type 'url'",
              "description": "Web address inputs in HTML5 use type='url', not 'web'.",
              "hint": "Change 'type=\"web\"' to 'type=\"url\"'.",
              "type": "attribute"
            },
            {
              "id": "t10_h3",
              "line": 11,
              "faultyPattern": "<input type=\"upload\"",
              "fixedReplacement": "<input type=\"file\"",
              "title": "File Attachment Input Type 'file'",
              "description": "File upload form controls use type='file', not 'upload'.",
              "hint": "Change 'type=\"upload\"' to 'type=\"file\"'.",
              "type": "attribute"
            },
            {
              "id": "t10_h4",
              "line": 2,
              "faultyPattern": "<form autocomplete=\"on\">",
              "fixedReplacement": "<form autocomplete=\"on\">",
              "title": "Form Autocomplete Specification",
              "description": "Ensure autocomplete directives adhere to the W3C form specification.",
              "hint": "Verify form root element attributes.",
              "type": "syntax"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 11,
    "title": "11. HTML Choices: Radio, Checkbox & Dropdown",
    "category": "HTML",
    "description": "radio, checkbox, select, option, optgroup, selected, checked, and disabled.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 440px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">Notification Dispatch Mode</div>\n  <div style=\"display: flex; gap: 16px; margin-bottom: 14px;\">\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #334155; cursor: pointer;\">\n      <input type=\"radio\" name=\"notify\" checked> Instant Push\n    </label>\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #334155; cursor: pointer;\">\n      <input type=\"checkbox\" name=\"digest\"> Daily Summary\n    </label>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 440px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">Notification Dispatch Mode</div>\n  <div style=\"display: flex; gap: 16px; margin-bottom: 14px;\">\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #334155; cursor: pointer;\">\n      <input type=\"choice\" name=\"notify\" checked> Instant Push\n    </label>\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #334155; cursor: pointer;\">\n      <input type=\"check\" name=\"digest\"> Daily Summary\n    </label>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t11_s1",
              "line": 5,
              "faultyPattern": "<input type=\"choice\"",
              "fixedReplacement": "<input type=\"radio\"",
              "title": "Radio Button Input Type 'radio'",
              "description": "Single-choice radio buttons use type='radio', not 'choice'.",
              "hint": "Change 'type=\"choice\"' to 'type=\"radio\"'.",
              "type": "attribute"
            },
            {
              "id": "t11_s2",
              "line": 8,
              "faultyPattern": "<input type=\"check\"",
              "fixedReplacement": "<input type=\"checkbox\"",
              "title": "Checkbox Input Type 'checkbox'",
              "description": "Toggle checkboxes use type='checkbox', not 'check'.",
              "hint": "Change 'type=\"check\"' to 'type=\"checkbox\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 460px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 12px;\">Select Deployment Region</div>\n  <select style=\"width: 100%; padding: 8px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 13px;\">\n    <optgroup label=\"North America\">\n      <option value=\"us-east\" selected>US East (N. Virginia)</option>\n      <option value=\"us-west\">US West (Oregon)</option>\n    </optgroup>\n  </select>\n</div>",
          "faultyCode": "<div style=\"max-width: 460px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 22px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 12px;\">Select Deployment Region</div>\n  <dropdown style=\"width: 100%; padding: 8px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-size: 13px;\">\n    <option-group label=\"North America\">\n      <option value=\"us-east\" active=\"true\">US East (N. Virginia)</option>\n      <option value=\"us-west\">US West (Oregon)</option>\n    </option-group>\n  </dropdown>\n</div>",
          "errors": [
            {
              "id": "t11_m1",
              "line": 3,
              "faultyPattern": "<dropdown style=\"width: 100%;",
              "fixedReplacement": "<select style=\"width: 100%;",
              "title": "Dropdown Menu Uses <select>",
              "description": "HTML dropdown selection controls use <select>. <dropdown> is invalid.",
              "hint": "Replace '<dropdown>' and '</dropdown>' with '<select>' and '</select>'.",
              "type": "syntax"
            },
            {
              "id": "t11_m2",
              "line": 4,
              "faultyPattern": "<option-group label=\"North America\">",
              "fixedReplacement": "<optgroup label=\"North America\">",
              "title": "Option Group Tag <optgroup>",
              "description": "Logical groupings inside a select box use <optgroup>. <option-group> does not exist.",
              "hint": "Replace '<option-group>' and '</option-group>' with '<optgroup>' and '</optgroup>'.",
              "type": "syntax"
            },
            {
              "id": "t11_m3",
              "line": 5,
              "faultyPattern": "active=\"true\"",
              "fixedReplacement": "selected",
              "title": "Pre-selected Option Uses 'selected'",
              "description": "To pre-select an option in a dropdown, use the boolean 'selected' attribute, not 'active=\"true\"'.",
              "hint": "Change 'active=\"true\"' to 'selected'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 14px;\">Select Environment Features</div>\n  <select multiple style=\"width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13px; margin-bottom: 14px;\">\n    <option value=\"redis\" selected>Redis In-Memory Cache</option>\n    <option value=\"pg\">PostgreSQL Managed Node</option>\n  </select>\n  <div style=\"display: flex; gap: 14px;\">\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #475569;\">\n      <input type=\"radio\" name=\"env\" checked> Production\n    </label>\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #94a3b8;\">\n      <input type=\"checkbox\" disabled> Beta Access\n    </label>\n  </div>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 14px;\">Select Environment Features</div>\n  <select multiselect=\"true\" style=\"width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13px; margin-bottom: 14px;\">\n    <option value=\"redis\" default=\"true\">Redis In-Memory Cache</option>\n    <option value=\"pg\">PostgreSQL Managed Node</option>\n  </select>\n  <div style=\"display: flex; gap: 14px;\">\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #475569;\">\n      <input type=\"radio\" group=\"env\" checked> Production\n    </label>\n    <label style=\"display: flex; align-items: center; gap: 6px; font-size: 13px; color: #94a3b8;\">\n      <input type=\"checkbox\" disable=\"true\"> Beta Access\n    </label>\n  </div>\n</div>",
          "errors": [
            {
              "id": "t11_h1",
              "line": 3,
              "faultyPattern": "multiselect=\"true\"",
              "fixedReplacement": "multiple",
              "title": "Multi-Selection Attribute 'multiple'",
              "description": "Allowing multiple option selections on a <select> element uses the boolean 'multiple' attribute.",
              "hint": "Replace 'multiselect=\"true\"' with 'multiple'.",
              "type": "attribute"
            },
            {
              "id": "t11_h2",
              "line": 4,
              "faultyPattern": "default=\"true\"",
              "fixedReplacement": "selected",
              "title": "Pre-selected Attribute 'selected'",
              "description": "Default option selection in HTML uses 'selected', not 'default=\"true\"'.",
              "hint": "Replace 'default=\"true\"' with 'selected'.",
              "type": "attribute"
            },
            {
              "id": "t11_h3",
              "line": 9,
              "faultyPattern": "group=\"env\"",
              "fixedReplacement": "name=\"env\"",
              "title": "Radio Button Grouping Uses 'name'",
              "description": "Radio buttons share a mutual exclusion group by using identical 'name' attributes, not 'group'.",
              "hint": "Change 'group=\"env\"' to 'name=\"env\"'.",
              "type": "attribute"
            },
            {
              "id": "t11_h4",
              "line": 12,
              "faultyPattern": "disable=\"true\"",
              "fixedReplacement": "disabled",
              "title": "Disabled Input State 'disabled'",
              "description": "Disabling user input controls uses the boolean 'disabled' attribute, not 'disable=\"true\"'.",
              "hint": "Replace 'disable=\"true\"' with 'disabled'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  },
  {
    "id": 12,
    "title": "12. HTML Form Validation & Attributes",
    "category": "HTML",
    "description": "required, pattern, min, max, minlength, maxlength, novalidate, and form constraints.",
    "allowedFrameworks": [
      "inline"
    ],
    "difficulties": {
      "simple": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 440px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">Create Developer Account</div>\n  <form>\n    <div style=\"margin-bottom: 12px;\">\n      <label for=\"pass\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Password (Min 8 Characters)</label>\n      <input type=\"password\" id=\"pass\" required minlength=\"8\" placeholder=\"••••••••\" style=\"width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #0284c7; color: #fff; border: 0; padding: 10px; border-radius: 6px; font-weight: 600; font-size: 13px; cursor: pointer;\">Sign Up</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 440px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 22px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 12px;\">Create Developer Account</div>\n  <form>\n    <div style=\"margin-bottom: 12px;\">\n      <label for=\"pass\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Password (Min 8 Characters)</label>\n      <input type=\"password\" id=\"pass\" is-required=\"true\" minimum=\"8\" placeholder=\"••••••••\" style=\"width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #0284c7; color: #fff; border: 0; padding: 10px; border-radius: 6px; font-weight: 600; font-size: 13px; cursor: pointer;\">Sign Up</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t12_s1",
              "line": 6,
              "faultyPattern": "is-required=\"true\"",
              "fixedReplacement": "required",
              "title": "Required Constraint Attribute",
              "description": "Mandatory input fields use the boolean 'required' attribute, not 'is-required=\"true\"'.",
              "hint": "Replace 'is-required=\"true\"' with 'required'.",
              "type": "attribute"
            },
            {
              "id": "t12_s2",
              "line": 6,
              "faultyPattern": "minimum=\"8\"",
              "fixedReplacement": "minlength=\"8\"",
              "title": "Minimum Character Length 'minlength'",
              "description": "Text character minimum count is enforced using 'minlength', not 'minimum'.",
              "hint": "Change 'minimum=\"8\"' to 'minlength=\"8\"'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "medium": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 14px;\">Secure Payment Verification</div>\n  <form>\n    <div style=\"margin-bottom: 12px;\">\n      <label for=\"card-num\" style=\"display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px;\">16-Digit Card Number</label>\n      <input type=\"text\" id=\"card-num\" pattern=\"[0-9]{16}\" maxlength=\"16\" required placeholder=\"0000000000000000\" style=\"width: 100%; padding: 8px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-family: monospace; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #10b981; color: #022c22; border: 0; padding: 9px; border-radius: 6px; font-weight: 700; font-size: 13px; cursor: pointer;\">Authorize Payment</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 480px; margin: 0 auto; background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <div style=\"font-size: 15px; font-weight: 700; color: #fff; margin-bottom: 14px;\">Secure Payment Verification</div>\n  <form>\n    <div style=\"margin-bottom: 12px;\">\n      <label for=\"card-num\" style=\"display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px;\">16-Digit Card Number</label>\n      <input type=\"text\" id=\"card-num\" regex=\"[0-9]{16}\" max-length=\"16\" compulsory=\"true\" placeholder=\"0000000000000000\" style=\"width: 100%; padding: 8px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; font-family: monospace; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #10b981; color: #022c22; border: 0; padding: 9px; border-radius: 6px; font-weight: 700; font-size: 13px; cursor: pointer;\">Authorize Payment</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t12_m1",
              "line": 6,
              "faultyPattern": "regex=\"[0-9]{16}\"",
              "fixedReplacement": "pattern=\"[0-9]{16}\"",
              "title": "Regular Expression Pattern 'pattern'",
              "description": "HTML5 input format validation uses the 'pattern' attribute, not 'regex'.",
              "hint": "Change 'regex=\"...\"' to 'pattern=\"...\"'.",
              "type": "attribute"
            },
            {
              "id": "t12_m2",
              "line": 6,
              "faultyPattern": "max-length=\"16\"",
              "fixedReplacement": "maxlength=\"16\"",
              "title": "Maximum Length 'maxlength'",
              "description": "Character upper limits use 'maxlength' (no hyphen), not 'max-length'.",
              "hint": "Change 'max-length=\"16\"' to 'maxlength=\"16\"'.",
              "type": "attribute"
            },
            {
              "id": "t12_m3",
              "line": 6,
              "faultyPattern": "compulsory=\"true\"",
              "fixedReplacement": "required",
              "title": "Required Attribute Syntax",
              "description": "HTML5 validation uses the boolean 'required' attribute, not 'compulsory=\"true\"'.",
              "hint": "Replace 'compulsory=\"true\"' with 'required'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      },
      "hard": {
        "inline": {
          "targetHtml": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <form novalidate>\n    <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 12px;\">Financial Transaction Audit</div>\n    <div style=\"margin-bottom: 12px;\">\n      <label for=\"amount\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Transfer Amount (Min $100.00)</label>\n      <input type=\"number\" id=\"amount\" min=\"100\" step=\"0.01\" required style=\"width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #0f172a; color: #fff; border: 0; padding: 10px; border-radius: 6px; font-weight: 700; font-size: 13px; cursor: pointer;\">Execute Wire</button>\n  </form>\n</div>",
          "faultyCode": "<div style=\"max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\">\n  <form validate=\"false\">\n    <div style=\"font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 12px;\">Financial Transaction Audit</div>\n    <div style=\"margin-bottom: 12px;\">\n      <label for=\"amount\" style=\"display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 4px;\">Transfer Amount (Min $100.00)</label>\n      <input type=\"number\" id=\"amount\" min-value=\"100\" increment=\"0.01\" compulsory style=\"width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;\">\n    </div>\n    <button type=\"submit\" style=\"width: 100%; background: #0f172a; color: #fff; border: 0; padding: 10px; border-radius: 6px; font-weight: 700; font-size: 13px; cursor: pointer;\">Execute Wire</button>\n  </form>\n</div>",
          "errors": [
            {
              "id": "t12_h1",
              "line": 2,
              "faultyPattern": "<form validate=\"false\">",
              "fixedReplacement": "<form novalidate>",
              "title": "Disable Native Validation 'novalidate'",
              "description": "Bypassing browser standard constraint validation is done with 'novalidate', not 'validate=\"false\"'.",
              "hint": "Change 'validate=\"false\"' to 'novalidate'.",
              "type": "attribute"
            },
            {
              "id": "t12_h2",
              "line": 6,
              "faultyPattern": "min-value=\"100\"",
              "fixedReplacement": "min=\"100\"",
              "title": "Numeric Minimum Attribute 'min'",
              "description": "The numeric lower bound constraint is 'min', not 'min-value'.",
              "hint": "Change 'min-value=\"100\"' to 'min=\"100\"'.",
              "type": "attribute"
            },
            {
              "id": "t12_h3",
              "line": 6,
              "faultyPattern": "increment=\"0.01\"",
              "fixedReplacement": "step=\"0.01\"",
              "title": "Numeric Step Attribute 'step'",
              "description": "Numeric decimal granularity increments are set using 'step', not 'increment'.",
              "hint": "Change 'increment=\"0.01\"' to 'step=\"0.01\"'.",
              "type": "attribute"
            },
            {
              "id": "t12_h4",
              "line": 6,
              "faultyPattern": "compulsory",
              "fixedReplacement": "required",
              "title": "Mandatory Input 'required'",
              "description": "The HTML5 mandatory field attribute is 'required'.",
              "hint": "Replace 'compulsory' with 'required'.",
              "type": "attribute"
            }
          ]
        },
        "tailwind": null,
        "bootstrap": null
      }
    }
  }
];
