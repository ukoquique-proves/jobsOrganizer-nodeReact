import { z } from 'zod';

// Enums from Prisma schema
export const JobTypeSchema = z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'REMOTE', 'HYBRID']);
export const JobStatusSchema = z.enum([
  'NEW',
  'REVIEWING',
  'APPLIED',
  'INTERVIEW_SCHEDULED',
  'INTERVIEWED',
  'AWAITING_RESPONSE',
  'OFFER_RECEIVED',
  'REJECTED',
  'WITHDRAWN',
]);
export const PrioritySchema = z.enum(['HIGH', 'MEDIUM', 'LOW']);
export const ResponseTypeSchema = z.enum(['EMAIL', 'PHONE', 'LINKEDIN', 'OTHER']);

// Job Schemas
export const createJobSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  company: z.string().min(1, 'Company is required'),
  location: z.string().min(1, 'Location is required'),
  type: JobTypeSchema,
  technologies: z.array(z.string()).min(1, 'At least one technology is required'),
  description: z.string().min(1, 'Description is required'),
  requirements: z.array(z.string()).min(1, 'At least one requirement is required'),
  salary: z.string().optional(),
  benefits: z.array(z.string()).optional(),
  applicationDeadline: z.string().datetime().optional(),
});

export const updateJobSchema = createJobSchema.extend({
  status: z
    .preprocess(val => (typeof val === 'string' ? val.toUpperCase() : val), JobStatusSchema)
    .optional(),
  priority: z
    .preprocess(val => (typeof val === 'string' ? val.toUpperCase() : val), PrioritySchema)
    .optional(),
  notes: z.string().optional(),
});

export const patchJobSchema = z.object({
  title: z.string().min(1).optional(),
  company: z.string().min(1).optional(),
  location: z.string().min(1).optional(),
  type: JobTypeSchema.optional(),
  technologies: z.array(z.string()).min(1).optional(),
  description: z.string().min(1).optional(),
  requirements: z.array(z.string()).min(1).optional(),
  salary: z.string().optional(),
  benefits: z.array(z.string()).optional(),
  applicationDeadline: z.string().datetime().optional(),
  status: z
    .preprocess(val => (typeof val === 'string' ? val.toUpperCase() : val), JobStatusSchema)
    .optional(),
  priority: z
    .preprocess(val => (typeof val === 'string' ? val.toUpperCase() : val), PrioritySchema)
    .optional(),
  notes: z.string().nullable().optional(),
});

// Response Schema
export const createResponseSchema = z.object({
  jobId: z.string().cuid('Invalid Job ID'),
  date: z.string().datetime('Invalid date format'),
  type: ResponseTypeSchema,
  message: z.string().min(1, 'Message is required'),
  sender: z.string().min(1, 'Sender is required'),
});
