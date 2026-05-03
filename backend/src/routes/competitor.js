import express from 'express';
import { analyzeCompetitor, getCompetitorReport } from '../controllers/competitorController.js';

const router = express.Router();

router.post('/analyze', analyzeCompetitor);
router.get('/report', getCompetitorReport);

export default router;
