import express from 'express';
import { generateQuestionBank, getQuestionBankById } from '../controllers/questionGeneratorController.js';

const router = express.Router();

router.post('/generate', generateQuestionBank);
router.get('/:id', getQuestionBankById);

export default router;
