import express from 'express';
import { performAudit, getAuditReport } from '../controllers/auditController.js';

const router = express.Router();

router.post('/site', performAudit);
router.get('/report', getAuditReport);

export default router;
