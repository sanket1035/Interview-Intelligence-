import { parseResumeAndMatchJD } from '../services/resumeParserService.js';
import QuestionBank from '../models/QuestionBank.js';

// @desc    Parse resume and generate tailored 5-question interview bank
// @route   POST /api/questions/generate
// @access  Public / Private
export const generateQuestionBank = async (req, res, next) => {
  try {
    const { candidateName = 'Alex Mercer', jobDescriptionTitle = 'Senior Full-Stack Engineer', resumeText = '', jobDescriptionText = '' } = req.body;

    const analysis = parseResumeAndMatchJD({ resumeText, jobDescriptionText });

    const questionBank = await QuestionBank.create({
      candidateName,
      jobDescriptionTitle,
      parsedSkills: analysis.parsedSkills,
      matchScorePct: analysis.matchScorePct,
      generatedQuestions: analysis.questions
    });

    res.status(201).json({
      success: true,
      message: 'AI Resume-to-JD questions generated successfully',
      questionBank
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get generated question bank by ID
// @route   GET /api/questions/:id
// @access  Public / Private
export const getQuestionBankById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const questionBank = await QuestionBank.findById(id);

    if (!questionBank) {
      return res.status(404).json({ success: false, message: 'Question bank not found' });
    }

    res.status(200).json({
      success: true,
      questionBank
    });
  } catch (error) {
    next(error);
  }
};
