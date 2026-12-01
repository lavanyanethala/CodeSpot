// Script to enrich CSS & Bootstrap subtopics with authentic, Pinterest/Google-grade UI designs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to safely enrich a target/faulty pair
export function enrichPair(originalTarget, originalFaulty, errors, enricher) {
  const { newTarget, newFaulty } = enricher(originalTarget, originalFaulty);
  
  // Verify all faulty patterns exist in newFaulty
  for (const err of errors) {
    if (!newFaulty.includes(err.faultyPattern)) {
      throw new Error(`Enrichment broke faultyPattern: "${err.faultyPattern}"`);
    }
    // Verify that applying the fix to newFaulty produces valid code
    const fixedCode = newFaulty.replace(err.faultyPattern, err.fixedReplacement);
    if (fixedCode === newFaulty) {
      throw new Error(`Replacement failed for faultyPattern: "${err.faultyPattern}"`);
    }
  }

  return { newTarget, newFaulty };
}

console.log("Template enrichment helper loaded successfully.");
