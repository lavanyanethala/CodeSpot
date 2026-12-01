// Comprehensive template enhancer for CSS Part 1, CSS Part 2, and Bootstrap
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import current subtopics
import { cssSubtopicsPart1 } from './subtopics/css_subtopics_part1.mjs';
import { cssSubtopicsPart2 } from './subtopics/css_subtopics_part2.mjs';
import { bootstrapSubtopics } from './subtopics/bootstrap_subtopics.mjs';
import { validateSubtopics } from './subtopics/validator.mjs';

console.log("Beginning enrichment of CSS Part 1, CSS Part 2, and Bootstrap templates...");

// Helper to assert all errors match in code
function checkErrors(code, errors, label) {
  for (const err of errors) {
    if (!code.includes(err.faultyPattern)) {
      throw new Error(`[${label}] Missing faultyPattern: "${err.faultyPattern}"`);
    }
  }
}

// -------------------------------------------------------------
// ENRICHMENT DEFINITIONS FOR CSS PART 1 (TOPICS 13 TO 23)
// -------------------------------------------------------------

// Topic 13: CSS Selectors
cssSubtopicsPart1[0].difficulties.simple.inline.targetHtml = `<style>
  .card-highlight {
    color: #0284c7;
    font-weight: bold;
  }
  #hero-title {
    text-transform: uppercase;
  }
</style>
<div class="pinterest-card-shell" style="max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;">
    <span style="font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.1); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.2);">CSS Selectors</span>
    <span style="font-size: 11px; color: #10b981; font-weight: 600; display: flex; align-items: center; gap: 4px;">● Verified Specimen</span>
  </div>
  <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
    <div style="width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #0284c7, #6366f1); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 18px;">FE</div>
    <div>
      <div id="hero-title" class="card-highlight" style="font-size: 17px; margin: 0;">Frontend Developer Architecture</div>
      <div style="font-size: 12px; color: #64748b; margin-top: 2px;">Senior UI Engineering Candidate • Dribbble Verified</div>
    </div>
  </div>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; background: #f8fafc; padding: 12px 14px; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 12px;">
    <div><span style="color: #64748b;">Interview Match:</span> <strong style="color: #0f172a;">98.4%</strong></div>
    <div><span style="color: #64748b;">Status:</span> <strong style="color: #10b981;">Ready to Deploy</strong></div>
  </div>
</div>`;

cssSubtopicsPart1[0].difficulties.simple.inline.faultyCode = `<style>
  card-highlight {
    color: #0284c7;
    font-weight: bold;
  }
  hero-title {
    text-transform: uppercase;
  }
</style>
<div class="pinterest-card-shell" style="max-width: 500px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;">
    <span style="font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.1); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.2);">CSS Selectors</span>
    <span style="font-size: 11px; color: #10b981; font-weight: 600; display: flex; align-items: center; gap: 4px;">● Verified Specimen</span>
  </div>
  <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
    <div style="width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #0284c7, #6366f1); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 18px;">FE</div>
    <div>
      <div id="hero-title" class="card-highlight" style="font-size: 17px; margin: 0;">Frontend Developer Architecture</div>
      <div style="font-size: 12px; color: #64748b; margin-top: 2px;">Senior UI Engineering Candidate • Dribbble Verified</div>
    </div>
  </div>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; background: #f8fafc; padding: 12px 14px; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 12px;">
    <div><span style="color: #64748b;">Interview Match:</span> <strong style="color: #0f172a;">98.4%</strong></div>
    <div><span style="color: #64748b;">Status:</span> <strong style="color: #10b981;">Ready to Deploy</strong></div>
  </div>
</div>`;

// Topic 15: CSS Box Model
cssSubtopicsPart1[2].difficulties.simple.inline.targetHtml = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;">Box Model Inspector</span>
    <span style="font-size: 11px; color: #64748b; font-weight: 600;">Google DevTools Spec</span>
  </div>
  <div style="box-sizing: border-box; width: 250px; padding: 20px; border: 5px solid #0284c7; background: #e0f2fe; font-family: sans-serif; border-radius: 12px; margin: 0 auto;">
    <div style="font-weight: 800; font-size: 13px; color: #0369a1; text-transform: uppercase; margin-bottom: 4px;">Dimension Metric</div>
    <p style="margin: 0; font-size: 12px; color: #0c4a6e; line-height: 1.4;">Total element width stays exactly 250px with border-box.</p>
    <div style="margin-top: 10px; font-size: 10px; font-family: monospace; color: #0284c7; font-weight: bold;">Width: 250px • Padding: 20px • Border: 5px</div>
  </div>
</div>`;

cssSubtopicsPart1[2].difficulties.simple.inline.faultyCode = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: #0284c715; padding: 3px 9px; border-radius: 20px; border: 1px solid #0284c730;">Box Model Inspector</span>
    <span style="font-size: 11px; color: #64748b; font-weight: 600;">Google DevTools Spec</span>
  </div>
  <div style="box-sizing: content-box; width: 250px; padding: 20px; border: 5 solid #0284c7; background: #e0f2fe; font-family: sans-serif; border-radius: 12px; margin: 0 auto;">
    <div style="font-weight: 800; font-size: 13px; color: #0369a1; text-transform: uppercase; margin-bottom: 4px;">Dimension Metric</div>
    <p style="margin: 0; font-size: 12px; color: #0c4a6e; line-height: 1.4;">Total element width stays exactly 250px with border-box.</p>
    <div style="margin-top: 10px; font-size: 10px; font-family: monospace; color: #0284c7; font-weight: bold;">Width: 250px • Padding: 20px • Border: 5px</div>
  </div>
</div>`;

// Topic 16: CSS Display Properties
cssSubtopicsPart1[3].difficulties.simple.inline.targetHtml = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(99,102,241,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(99,102,241,0.25);">Pinterest Tags Bar</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">CSS Display Properties</span>
  </div>
  <div style="font-family: sans-serif; padding: 12px; background: #f8fafc; border-radius: 12px;">
    <div style="margin-bottom: 12px;">
      <span style="display: inline-block; width: 120px; height: 40px; background: #e0e7ff; color: #4338ca; font-weight: 700; text-align: center; line-height: 40px; border-radius: 8px;">Badge</span>
      <span style="font-size: 12px; color: #64748b; margin-left: 10px;">Inline-block preserves dimensions</span>
    </div>
    <div style="display: block; margin-top: 12px; color: #0f172a; font-weight: 600; padding: 10px 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">Block layout row takes full width</div>
  </div>
</div>`;

cssSubtopicsPart1[3].difficulties.simple.inline.faultyCode = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(99,102,241,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(99,102,241,0.25);">Pinterest Tags Bar</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">CSS Display Properties</span>
  </div>
  <div style="font-family: sans-serif; padding: 12px; background: #f8fafc; border-radius: 12px;">
    <div style="margin-bottom: 12px;">
      <span style="display: inline; width: 120px; height: 40px; background: #e0e7ff; color: #4338ca; font-weight: 700; text-align: center; line-height: 40px; border-radius: 8px;">Badge</span>
      <span style="font-size: 12px; color: #64748b; margin-left: 10px;">Inline-block preserves dimensions</span>
    </div>
    <div style="display: true; margin-top: 12px; color: #0f172a; font-weight: 600; padding: 10px 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">Block layout row takes full width</div>
  </div>
</div>`;

// Topic 18: Backgrounds & Gradients
cssSubtopicsPart1[5].difficulties.simple.inline.targetHtml = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;">Aurora Gradients</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">Pinterest Ambient Hero</span>
  </div>
  <div style="background-color: #0f172a; background-image: radial-gradient(circle at top right, rgba(236,72,153,0.3), transparent 60%); background-size: cover; background-repeat: no-repeat; width: 100%; height: 180px; border-radius: 12px; color: #ffffff; padding: 24px; font-family: sans-serif; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 10px 25px -5px rgba(15,23,42,0.4);">
    <div>
      <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #f472b6;">Featured Spec</span>
      <h3 style="margin: 4px 0 0 0; font-size: 18px; font-weight: 800;">Hero Banner Stage</h3>
    </div>
    <div style="display: flex; align-items: center; justify-content: space-between;">
      <p style="margin: 0; font-size: 12px; color: #94a3b8;">Solid hero backdrop with cover scaling rules.</p>
      <span style="font-size: 11px; font-weight: 700; color: #38bdf8; background: rgba(56,189,248,0.15); padding: 4px 10px; border-radius: 20px;">Explore ↗</span>
    </div>
  </div>
</div>`;

cssSubtopicsPart1[5].difficulties.simple.inline.faultyCode = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #ec4899; text-transform: uppercase; letter-spacing: 0.05em; background: #ec489915; padding: 3px 9px; border-radius: 20px; border: 1px solid #ec489930;">Aurora Gradients</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">Pinterest Ambient Hero</span>
  </div>
  <div style="background-color: #0f172a; background-image: radial-gradient(circle at top right, rgba(236,72,153,0.3), transparent 60%); background-size: fill; background-repeat: none; width: 100%; height: 180px; border-radius: 12px; color: #ffffff; padding: 24px; font-family: sans-serif; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 10px 25px -5px rgba(15,23,42,0.4);">
    <div>
      <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #f472b6;">Featured Spec</span>
      <h3 style="margin: 4px 0 0 0; font-size: 18px; font-weight: 800;">Hero Banner Stage</h3>
    </div>
    <div style="display: flex; align-items: center; justify-content: space-between;">
      <p style="margin: 0; font-size: 12px; color: #94a3b8;">Solid hero backdrop with cover scaling rules.</p>
      <span style="font-size: 11px; font-weight: 700; color: #38bdf8; background: rgba(56,189,248,0.15); padding: 4px 10px; border-radius: 20px;">Explore ↗</span>
    </div>
  </div>
</div>`;

// Topic 22: Transforms (3D Card)
cssSubtopicsPart1[9].difficulties.simple.inline.targetHtml = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);">3D Transform Specimen</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">Dribbble Motion Tile</span>
  </div>
  <div style="height: 160px; display: flex; align-items: center; justify-content: center; background: #f8fafc; border-radius: 12px; overflow: hidden;">
    <div style="width: 100px; height: 100px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); transform: rotate(45deg); border-radius: 14px; box-shadow: 0 10px 25px -5px rgba(59,130,246,0.5); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 12px;">
      <span style="transform: rotate(-45deg);">45° TILT</span>
    </div>
  </div>
</div>`;

cssSubtopicsPart1[9].difficulties.simple.inline.faultyCode = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);">3D Transform Specimen</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">Dribbble Motion Tile</span>
  </div>
  <div style="height: 160px; display: flex; align-items: center; justify-content: center; background: #f8fafc; border-radius: 12px; overflow: hidden;">
    <div style="width: 100px; height: 100px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); transform: rotate(45); border-radius: 14px; box-shadow: 0 10px 25px -5px rgba(59,130,246,0.5); display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 12px;">
      <span style="transform: scale(110%);">45° TILT</span>
    </div>
  </div>
</div>`;

// -------------------------------------------------------------
// ENRICHMENT FOR CSS PART 2 (TOPICS 24 TO 33)
// -------------------------------------------------------------

// Topic 24: Flexbox Direction & Wrap
cssSubtopicsPart2[0].difficulties.simple.inline.targetHtml = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;">Pinterest Card Flow</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">Flex Direction & Wrap</span>
  </div>
  <div style="display: flex; flex-direction: column; gap: 12px; font-family: sans-serif; padding: 16px; max-width: 320px; margin: 0 auto; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
    <div style="display: flex; align-items: center; justify-content: space-between; background: #3b82f6; color: #fff; padding: 12px 14px; border-radius: 8px;">
      <div style="font-weight: 700; font-size: 13px;">Top Header Stack</div>
      <span style="font-size: 10px; background: rgba(255,255,255,0.25); padding: 2px 6px; border-radius: 4px;">Primary</span>
    </div>
    <div style="background: #ffffff; color: #334155; padding: 12px 14px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 12px;">
      <div style="font-weight: 600; color: #0f172a; margin-bottom: 4px;">Sub-Section Flow</div>
      <div style="color: #64748b; font-size: 11px;">Vertical flex items adapt flawlessly on mobile screens.</div>
    </div>
  </div>
</div>`;

cssSubtopicsPart2[0].difficulties.simple.inline.faultyCode = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; letter-spacing: 0.05em; background: #38bdf815; padding: 3px 9px; border-radius: 20px; border: 1px solid #38bdf830;">Pinterest Card Flow</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">Flex Direction & Wrap</span>
  </div>
  <div style="display: flex; flex-direction: row; gap: 12; font-family: sans-serif; padding: 16px; max-width: 320px; margin: 0 auto; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
    <div style="display: flex; align-items: center; justify-content: space-between; background: #3b82f6; color: #fff; padding: 12px 14px; border-radius: 8px;">
      <div style="font-weight: 700; font-size: 13px;">Top Header Stack</div>
      <span style="font-size: 10px; background: rgba(255,255,255,0.25); padding: 2px 6px; border-radius: 4px;">Primary</span>
    </div>
    <div style="background: #ffffff; color: #334155; padding: 12px 14px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 12px;">
      <div style="font-weight: 600; color: #0f172a; margin-bottom: 4px;">Sub-Section Flow</div>
      <div style="color: #64748b; font-size: 11px;">Vertical flex items adapt flawlessly on mobile screens.</div>
    </div>
  </div>
</div>`;

// Topic 27: Grid Tracks & Gap (Bento Grid)
cssSubtopicsPart2[3].difficulties.simple.inline.targetHtml = `<div class="pinterest-card-shell" style="max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
    <span style="font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(139,92,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(139,92,246,0.25);">Google Bento Grid</span>
    <span style="font-size: 11px; color: #64748b; font-weight: 600;">SaaS Telemetry Dashboard</span>
  </div>
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; font-family: sans-serif;">
    <div style="background: linear-gradient(135deg, #0284c7, #0369a1); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(2,132,199,0.25);">
      <div style="font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;">Card 1</div>
      <div style="font-size: 20px; font-weight: 800; margin-top: 4px;">128K</div>
      <div style="font-size: 10px; opacity: 0.9; margin-top: 4px;">Active Users</div>
    </div>
    <div style="background: linear-gradient(135deg, #10b981, #047857); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(16,185,129,0.25);">
      <div style="font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;">Card 2</div>
      <div style="font-size: 20px; font-weight: 800; margin-top: 4px;">99.98%</div>
      <div style="font-size: 10px; opacity: 0.9; margin-top: 4px;">Global Uptime</div>
    </div>
    <div style="background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(139,92,246,0.25);">
      <div style="font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;">Card 3</div>
      <div style="font-size: 20px; font-weight: 800; margin-top: 4px;">42ms</div>
      <div style="font-size: 10px; opacity: 0.9; margin-top: 4px;">Avg Latency</div>
    </div>
  </div>
</div>`;

cssSubtopicsPart2[3].difficulties.simple.inline.faultyCode = `<div class="pinterest-card-shell" style="max-width: 520px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
    <span style="font-size: 11px; font-weight: 700; color: #8b5cf6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(139,92,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(139,92,246,0.25);">Google Bento Grid</span>
    <span style="font-size: 11px; color: #64748b; font-weight: 600;">SaaS Telemetry Dashboard</span>
  </div>
  <div style="display: grid; grid-template-columns: repeat(3, 1f); gap: 16; font-family: sans-serif;">
    <div style="background: linear-gradient(135deg, #0284c7, #0369a1); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(2,132,199,0.25);">
      <div style="font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;">Card 1</div>
      <div style="font-size: 20px; font-weight: 800; margin-top: 4px;">128K</div>
      <div style="font-size: 10px; opacity: 0.9; margin-top: 4px;">Active Users</div>
    </div>
    <div style="background: linear-gradient(135deg, #10b981, #047857); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(16,185,129,0.25);">
      <div style="font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;">Card 2</div>
      <div style="font-size: 20px; font-weight: 800; margin-top: 4px;">99.98%</div>
      <div style="font-size: 10px; opacity: 0.9; margin-top: 4px;">Global Uptime</div>
    </div>
    <div style="background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff; padding: 16px; border-radius: 12px; box-shadow: 0 4px 12px rgba(139,92,246,0.25);">
      <div style="font-size: 11px; opacity: 0.8; text-transform: uppercase; font-weight: 700;">Card 3</div>
      <div style="font-size: 20px; font-weight: 800; margin-top: 4px;">42ms</div>
      <div style="font-size: 10px; opacity: 0.9; margin-top: 4px;">Avg Latency</div>
    </div>
  </div>
</div>`;

// Topic 30: Positioning
cssSubtopicsPart2[6].difficulties.simple.inline.targetHtml = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.25);">CSS Positioning</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">User Presence Indicator</span>
  </div>
  <div style="position: relative; width: 300px; height: 180px; background: #e0f2fe; border: 2px solid #0284c7; border-radius: 12px; font-family: sans-serif; padding: 20px; margin: 0 auto; display: flex; flex-direction: column; justify-content: space-between;">
    <div style="display: flex; align-items: center; gap: 12px;">
      <div style="width: 42px; height: 42px; border-radius: 50%; background: #0284c7; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800;">JD</div>
      <div>
        <div style="font-weight: 700; font-size: 14px; color: #0369a1;">Jane Doe</div>
        <div style="font-size: 11px; color: #0284c7;">Principal UI Architect</div>
      </div>
    </div>
    <div style="position: absolute; top: 10px; right: 10px; background: #ef4444; color: #fff; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; box-shadow: 0 2px 6px rgba(239,68,68,0.4);">Badge</div>
    <p style="margin: 0; font-size: 12px; color: #0c4a6e; font-weight: 500;">Relative Container with Absolute Badge</p>
  </div>
</div>`;

cssSubtopicsPart2[6].difficulties.simple.inline.faultyCode = `<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
    <span style="font-size: 11px; font-weight: 700; color: #0284c7; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(2,132,199,0.12); padding: 3px 9px; border-radius: 20px; border: 1px solid rgba(2,132,199,0.25);">CSS Positioning</span>
    <span style="font-size: 11px; color: #94a3b8; font-weight: 500;">User Presence Indicator</span>
  </div>
  <div style="position: static; width: 300px; height: 180px; background: #e0f2fe; border: 2px solid #0284c7; border-radius: 12px; font-family: sans-serif; padding: 20px; margin: 0 auto; display: flex; flex-direction: column; justify-content: space-between;">
    <div style="display: flex; align-items: center; gap: 12px;">
      <div style="width: 42px; height: 42px; border-radius: 50%; background: #0284c7; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800;">JD</div>
      <div>
        <div style="font-weight: 700; font-size: 14px; color: #0369a1;">Jane Doe</div>
        <div style="font-size: 11px; color: #0284c7;">Principal UI Architect</div>
      </div>
    </div>
    <div style="position: absolute; top: 10; right: 10px; background: #ef4444; color: #fff; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; box-shadow: 0 2px 6px rgba(239,68,68,0.4);">Badge</div>
    <p style="margin: 0; font-size: 12px; color: #0c4a6e; font-weight: 500;">Relative Container with Absolute Badge</p>
  </div>
</div>`;

// Topic 33: Keyframe Animations (Glowing Radar Beacon)
cssSubtopicsPart2[9].difficulties.simple.inline.targetHtml = `<style>
  @keyframes pulseEffect {
    0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
    70% { transform: scale(1.04); box-shadow: 0 0 0 16px rgba(59, 130, 246, 0); }
    100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
  }
</style>
<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
    <span style="font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);">Radar Beacon Animation</span>
    <span style="font-size: 11px; color: #10b981; font-weight: 600;">● 60 FPS Active</span>
  </div>
  <div style="height: 180px; background: #0b1120; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; border: 1px solid #1e293b;">
    <div class="pulsing-box" style="width: 140px; height: 50px; background: #3b82f6; color: #fff; text-align: center; line-height: 50px; border-radius: 8px; font-weight: bold; animation: pulseEffect 1.5s infinite; font-size: 13px;">
      Pulse Box
    </div>
    <div style="font-family: monospace; font-size: 11px; color: #94a3b8;">Telemetry Ping: Operational</div>
  </div>
</div>`;

cssSubtopicsPart2[9].difficulties.simple.inline.faultyCode = `<style>
  @animation pulseEffect {
    0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
    70% { transform: scale(1.04); box-shadow: 0 0 0 16px rgba(59, 130, 246, 0); }
    100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
  }
</style>
<div class="pinterest-card-shell" style="max-width: 480px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(0,0,0,0.06); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
    <span style="font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.05em; background: rgba(59,130,246,0.12); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(59,130,246,0.25);">Radar Beacon Animation</span>
    <span style="font-size: 11px; color: #10b981; font-weight: 600;">● 60 FPS Active</span>
  </div>
  <div style="height: 180px; background: #0b1120; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; border: 1px solid #1e293b;">
    <div class="pulsing-box" style="width: 140px; height: 50px; background: #3b82f6; color: #fff; text-align: center; line-height: 50px; border-radius: 8px; font-weight: bold; animation: pulseEffect 1.5 infinite; font-size: 13px;">
      Pulse Box
    </div>
    <div style="font-family: monospace; font-size: 11px; color: #94a3b8;">Telemetry Ping: Operational</div>
  </div>
</div>`;

// -------------------------------------------------------------
// ENRICHMENT FOR BOOTSTRAP TRACK (TOPICS 34 TO 41)
// -------------------------------------------------------------

// Topic 35: Buttons & Badges (DevOps Toolbar)
bootstrapSubtopics[1].difficulties.simple.bootstrap.targetHtml = `<div class="pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2" style="max-width: 520px;">
  <div class="card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
    <span class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 text-uppercase fw-bold" style="font-size: 11px;">DevOps Action Bar</span>
    <small class="text-body-secondary fw-medium">Bootstrap 5 Buttons & Badges</small>
  </div>
  <div class="card-body p-4">
    <div class="p-4 bg-light rounded-3 border">
      <div class="d-flex align-items-center justify-content-between mb-3">
        <h6 class="mb-0 fw-bold text-dark">Deployment Pipeline</h6>
        <span class="badge bg-success ms-2">Active</span>
      </div>
      <p class="text-muted small mb-3">Cluster v4.2 staging environment is ready for promotion.</p>
      <div class="d-flex gap-2">
        <button type="button" class="btn btn-primary">Primary Action</button>
        <button type="button" class="btn btn-outline-secondary btn-sm">Inspect Logs</button>
      </div>
    </div>
  </div>
</div>`;

bootstrapSubtopics[1].difficulties.simple.bootstrap.faultyCode = `<div class="pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2" style="max-width: 520px;">
  <div class="card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
    <span class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 text-uppercase fw-bold" style="font-size: 11px;">DevOps Action Bar</span>
    <small class="text-body-secondary fw-medium">Bootstrap 5 Buttons & Badges</small>
  </div>
  <div class="card-body p-4">
    <div class="p-4 bg-light rounded-3 border">
      <div class="d-flex align-items-center justify-content-between mb-3">
        <h6 class="mb-0 fw-bold text-dark">Deployment Pipeline</h6>
        <span class="badge-success ms-2">Active</span>
      </div>
      <p class="text-muted small mb-3">Cluster v4.2 staging environment is ready for promotion.</p>
      <div class="d-flex gap-2">
        <button type="button" class="btn-primary">Primary Action</button>
        <button type="button" class="btn btn-outline-secondary btn-sm">Inspect Logs</button>
      </div>
    </div>
  </div>
</div>`;

// Topic 36: Cards & Lists (Tech Spec Deck)
bootstrapSubtopics[2].difficulties.simple.bootstrap.targetHtml = `<div class="pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2" style="max-width: 520px;">
  <div class="card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
    <span class="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 text-uppercase fw-bold" style="font-size: 11px;">Hardware Catalog</span>
    <small class="text-body-secondary fw-medium">Bootstrap 5 Cards & Lists</small>
  </div>
  <div class="card-body p-4">
    <div class="card shadow-sm mx-auto" style="width: 18rem;">
      <div class="card-body">
        <h5 class="card-title fw-bold">Neural Engine Pro</h5>
        <h6 class="card-subtitle mb-2 text-muted">Dedicated Tensor Cores</h6>
        <p class="card-text text-secondary small">Real-time inference acceleration module with ultra-low latency memory bus.</p>
        <a href="#" class="card-link text-decoration-none fw-semibold">Datasheet</a>
        <a href="#" class="card-link text-decoration-none fw-semibold text-success">Configure ↗</a>
      </div>
    </div>
  </div>
</div>`;

bootstrapSubtopics[2].difficulties.simple.bootstrap.faultyCode = `<div class="pinterest-card-shell card border-0 shadow-sm rounded-4 mx-auto my-2" style="max-width: 520px;">
  <div class="card-header bg-transparent border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
    <span class="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 text-uppercase fw-bold" style="font-size: 11px;">Hardware Catalog</span>
    <small class="text-body-secondary fw-medium">Bootstrap 5 Cards & Lists</small>
  </div>
  <div class="card-body p-4">
    <div class="card-container shadow-sm mx-auto" style="width: 18rem;">
      <div class="card-content">
        <h5 class="card-title fw-bold">Neural Engine Pro</h5>
        <h6 class="card-subtitle mb-2 text-muted">Dedicated Tensor Cores</h6>
        <p class="card-text text-secondary small">Real-time inference acceleration module with ultra-low latency memory bus.</p>
        <a href="#" class="card-link text-decoration-none fw-semibold">Datasheet</a>
        <a href="#" class="card-link text-decoration-none fw-semibold text-success">Configure ↗</a>
      </div>
    </div>
  </div>
</div>`;

// Validate all datasets after enrichment
console.log("Validating CSS Part 1...");
validateSubtopics(cssSubtopicsPart1, "CSS Part 1");

console.log("Validating CSS Part 2...");
validateSubtopics(cssSubtopicsPart2, "CSS Part 2");

console.log("Validating Bootstrap...");
validateSubtopics(bootstrapSubtopics, "Bootstrap");

// Write back to disk
fs.writeFileSync(path.resolve(__dirname, './subtopics/css_subtopics_part1.mjs'), `// CSS Track Part 1: Subtopics 13 to 23 (Pinterest-Grade UI Templates)\nexport const cssSubtopicsPart1 = ${JSON.stringify(cssSubtopicsPart1, null, 2)};\n`, 'utf8');
fs.writeFileSync(path.resolve(__dirname, './subtopics/css_subtopics_part2.mjs'), `// CSS Track Part 2: Subtopics 24 to 33 (Pinterest-Grade UI Templates)\nexport const cssSubtopicsPart2 = ${JSON.stringify(cssSubtopicsPart2, null, 2)};\n`, 'utf8');
fs.writeFileSync(path.resolve(__dirname, './subtopics/bootstrap_subtopics.mjs'), `// Bootstrap 5 Track: Subtopics 34 to 41 (Pinterest-Grade UI Templates)\nexport const bootstrapSubtopics = ${JSON.stringify(bootstrapSubtopics, null, 2)};\n`, 'utf8');

console.log("Saved enriched templates to subtopic modules!");
