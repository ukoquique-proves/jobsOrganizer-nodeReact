import { Router } from 'express';
import * as responseController from '../controllers/responseController.js';
import { validateRequest } from '../middleware/validate.js';
import { createResponseSchema } from '../../lib/schemas.js';

const router = Router();

// POST /api/responses - Create new response
router.post('/', validateRequest(createResponseSchema), responseController.createResponse);

// GET /api/responses/job/:jobId - Get responses for a job
router.get('/job/:jobId', responseController.getResponsesByJob);

// DELETE /api/responses/:id - Delete response
router.delete('/:id', responseController.deleteResponse);

export default router;
