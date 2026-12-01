export function validateSubtopics(subtopicsList, moduleName = 'Module') {
  let errors = [];
  subtopicsList.forEach(t => {
    if (!t.id || !t.title || !t.category || !t.difficulties) {
      errors.push(`Topic ${t?.id || 'unknown'} missing basic metadata`);
      return;
    }
    const diffs = ['simple', 'medium', 'hard'];
    diffs.forEach(d => {
      const diffObj = t.difficulties[d];
      if (!diffObj) {
        errors.push(`Topic ${t.id} missing difficulty ${d}`);
        return;
      }
      
      const allowedFws = t.allowedFrameworks || ['inline'];
      allowedFws.forEach(fw => {
        const fwData = diffObj[fw];
        if (!fwData) {
          errors.push(`Topic ${t.id} [${d}] missing framework variant ${fw}`);
          return;
        }
        if (!fwData.targetHtml || !fwData.faultyCode || !Array.isArray(fwData.errors)) {
          errors.push(`Topic ${t.id} [${d}][${fw}] missing targetHtml/faultyCode/errors`);
          return;
        }
        
        const expectedCount = d === 'simple' ? 2 : d === 'medium' ? 3 : 4;
        if (fwData.errors.length !== expectedCount) {
          errors.push(`Topic ${t.id} [${d}][${fw}] has ${fwData.errors.length} errors, expected ${expectedCount}`);
        }
        
        fwData.errors.forEach((err, idx) => {
          if (!err.faultyPattern) {
            errors.push(`Topic ${t.id} [${d}][${fw}] error #${idx + 1} missing faultyPattern`);
          } else if (!fwData.faultyCode.includes(err.faultyPattern)) {
            errors.push(`Topic ${t.id} [${d}][${fw}] faultyCode does not contain faultyPattern: "${err.faultyPattern}"`);
          }
          if (!err.fixedReplacement) {
            errors.push(`Topic ${t.id} [${d}][${fw}] error #${idx + 1} missing fixedReplacement`);
          }
        });
      });
    });

    // Check distinct templates across simple, medium, hard
    const defaultFw = t.allowedFrameworks[0];
    const sCode = t.difficulties.simple[defaultFw]?.targetHtml;
    const mCode = t.difficulties.medium[defaultFw]?.targetHtml;
    const hCode = t.difficulties.hard[defaultFw]?.targetHtml;
    if (sCode && mCode && (sCode === mCode || sCode === hCode || mCode === hCode)) {
      errors.push(`Topic ${t.id} templates are not distinct across difficulty levels!`);
    }
  });

  if (errors.length > 0) {
    console.error(`[${moduleName}] Validation FAILED with ${errors.length} errors:`);
    errors.slice(0, 15).forEach(e => console.error('  - ' + e));
    if (errors.length > 15) console.error(`  ...and ${errors.length - 15} more`);
    return false;
  } else {
    console.log(`[${moduleName}] All ${subtopicsList.length} subtopics passed validation!`);
    return true;
  }
}
