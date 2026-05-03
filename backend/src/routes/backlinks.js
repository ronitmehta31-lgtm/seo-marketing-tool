import express from 'express';
import { generateBacklinks, analyzeBacklinks } from '../controllers/backlinkController.js';

const router = express.Router();

router.post('/generate', generateBacklinks);
router.post('/analyze', analyzeBacklinks);

export default router;
