import express from 'express';
import { trackRankings, getCurrentRankings } from '../controllers/serpController.js';

const router = express.Router();

router.post('/track', trackRankings);
router.get('/rankings', getCurrentRankings);

export default router;
