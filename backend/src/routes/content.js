import express from 'express';
import { generateContent, optimizeContent } from '../controllers/contentController.js';

const router = express.Router();

router.post('/generate', generateContent);
router.post('/optimize', optimizeContent);

export default router;
