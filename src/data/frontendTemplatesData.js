import { HTML_TEMPLATES } from './htmlTemplates.js';
import { CSS_TEMPLATES } from './cssTemplates.js';
import { BOOTSTRAP_TEMPLATES } from './bootstrapTemplates.js';

/**
 * Full Syllabus Practice Templates (HTML, CSS, Bootstrap × Basic, Medium, Hard)
 * Extensible: add new topics/levels in htmlTemplates.js, cssTemplates.js, or bootstrapTemplates.js.
 */
export const FRONTEND_TEMPLATES = [
  ...HTML_TEMPLATES,
  ...CSS_TEMPLATES,
  ...BOOTSTRAP_TEMPLATES
];
