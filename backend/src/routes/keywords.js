import express from 'express';
import { researchKeywords, getKeywordAnalysis } from '../controllers/keywordController.js';

const router = express.Router();

router.post('/research', researchKeywords);
router.get('/analysis', getKeywordAnalysis);

export default router;
