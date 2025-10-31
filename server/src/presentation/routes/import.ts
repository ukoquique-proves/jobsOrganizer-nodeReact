import { Router } from 'express';
import { importMarkdown } from '../controllers/importController.js';

const router = Router();

// POST /api/import/markdown
router.post('/markdown', importMarkdown);

export default router;
