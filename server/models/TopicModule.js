import mongoose from 'mongoose';

const MistakeCheckSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  hint: { type: String, required: true },
  testType: { type: String, enum: ['regex', 'dom', 'ast'], default: 'regex' },
  pattern: { type: String, required: true }
}, { _id: false });

const ReferenceDocSchema = new mongoose.Schema({
  chunkId: { type: String, required: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  content: { type: String, required: true },
  keywords: [{ type: String }]
}, { _id: false });

const TopicModuleSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  category: {
    type: String,
    required: true,
    enum: ['html', 'css']
  },
  topic: {
    type: String,
    required: true,
    enum: ['tables', 'forms', 'transforms', 'flex']
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  badge: {
    type: String,
    default: 'Frontend Core'
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  order: {
    type: Number,
    default: 1
  },
  originalTemplateCode: {
    type: String,
    required: true
  },
  erroneousTemplateCode: {
    type: String,
    required: true
  },
  starterCodeWithMistakes: {
    type: String,
    required: true
  },
  mistakesChecklist: [MistakeCheckSchema],
  referenceDocs: [ReferenceDocSchema]
}, {
  timestamps: true
});

const TopicModule = mongoose.models.TopicModule || mongoose.model('TopicModule', TopicModuleSchema);
export default TopicModule;
