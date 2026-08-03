import mongoose from 'mongoose';

const questionBankSchema = new mongoose.Schema({
  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  candidateName: {
    type: String,
    default: 'Candidate'
  },
  jobDescriptionTitle: {
    type: String,
    required: true
  },
  parsedSkills: [{
    type: String
  }],
  matchScorePct: {
    type: Number,
    default: 88
  },
  generatedQuestions: [{
    questionText: { type: String, required: true },
    category: { type: String, enum: ['Technical Depth', 'Architecture', 'Behavioral', 'Problem Solving'], default: 'Technical Depth' },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    expectedAnswer: { type: String, required: true },
    rubricCriteria: [{ type: String }]
  }]
}, {
  timestamps: true
});

const QuestionBank = mongoose.model('QuestionBank', questionBankSchema);
export default QuestionBank;
