import { Router } from 'express';
import * as jobController from '../controllers/jobController.js';
import { validateRequest } from '../middleware/validate.js';
import { createJobSchema, updateJobSchema, patchJobSchema } from '../../lib/schemas.js';

const router = Router();

// GET /api/jobs - Get all jobs
router.get('/', jobController.getAllJobs);

// GET /api/jobs/:id - Get job by ID
router.get('/:id', jobController.getJobById);

// POST /api/jobs - Create new job
router.post('/', validateRequest(createJobSchema), jobController.createJob);

// PUT /api/jobs/:id - Update job
router.put('/:id', validateRequest(updateJobSchema), jobController.updateJob);

// DELETE /api/jobs/:id - Delete job
router.delete('/:id', jobController.deleteJob);

// PATCH /api/jobs/:id - Partial update of job fields (status, notes, priority)
router.patch('/:id', validateRequest(patchJobSchema), jobController.patchJob);

export default router;
