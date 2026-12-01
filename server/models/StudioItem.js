import mongoose from 'mongoose';

const guidedStepSchema = new mongoose.Schema({
  stepNumber: { type: Number, required: true },
  title: { type: String, required: true },
  easyExplanation: { type: String, required: true },
  howToBuild: { type: String, required: true },
  checkRule: { type: String, required: true }
}, { _id: false });

const expectedRuleSchema = new mongoose.Schema({
  id: { type: String, required: true },
  description: { type: String, required: true },
  hint: { type: String },
  ruleType: { type: String, default: 'regex' }, // 'regex', 'dom', 'css', 'exact'
  pattern: { type: String }, // Regex string or CSS property check
  allPatterns: [{ type: String }], // Multi-part order-independent regex patterns
  forbidPattern: { type: String }, // Pattern that must NOT appear outside comments
  element: { type: String }, // Selector or tag name
  property: { type: String },
  expectedValue: { type: String },
  penalty: { type: Number, default: 0 }
}, { _id: false });

const studioItemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  summary: { type: String, required: true, trim: true },
  itemType: {
    type: String,
    enum: ['challenge', 'custom-template', 'game'],
    required: true,
    default: 'challenge'
  },
  gameMechanic: {
    type: String,
    enum: ['flexbox-arena', 'grid-sniper', 'specificity-duel', 'bootstrap-grid', 'semantic-a11y', null],
    default: null
  },
  targetSpec: {
    targetLayout: { type: String },
    targetSelector: { type: String },
    parMoves: { type: Number, default: 3 },
    parTimeSeconds: { type: Number, default: 120 },
    objectives: [{ type: String }]
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  category: {
    type: String,
    default: 'HTML/CSS'
  },
  uploadedTemplateCode: { type: String, default: '' },
  starterCode: { type: String, required: true },
  targetHtml: { type: String, default: '' },
  expectedRules: [expectedRuleSchema],
  recognizedSections: [{ type: String }],
  guidedSteps: [guidedStepSchema],
  hints: [{ type: String }],
  hazardCount: { type: Number, default: 1 },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const StudioItem = mongoose.models.StudioItem || mongoose.model('StudioItem', studioItemSchema);

export default StudioItem;
