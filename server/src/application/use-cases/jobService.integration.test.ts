import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import prisma from '../../lib/prisma.js';
import { jobService } from './jobService.js';

// Ensure DATABASE_URL in .env points to a test database

describe('JobService Integration', () => {
  beforeAll(async () => {
    // Connect and clean test DB
    await prisma.$connect();
    await prisma.response.deleteMany();
    await prisma.job.deleteMany();
  });

  afterAll(async () => {
    // Clean up and disconnect
    await prisma.response.deleteMany();
    await prisma.job.deleteMany();
    await prisma.$disconnect();
  });

  it('creates, retrieves, and deletes a job', async () => {
    const jobDTO = {
      title: 'Integration Tester',
      company: 'Test Co',
      location: 'Testville',
      technologies: ['Test'],
      description: 'Integration test job',
      requirements: ['Testing'],
    };

    // Create
    const created = await jobService.createJob(jobDTO as any);

    expect(created).toHaveProperty('id');
    expect(created.title).toBe(jobDTO.title);

    // Retrieve
    const fetched = await jobService.getJobById(created.id);

    expect(fetched).not.toBeNull();
    expect(fetched!.company).toBe(jobDTO.company);

    // Delete
    await jobService.deleteJob(created.id);
    const afterDelete = await jobService.getJobById(created.id);

    expect(afterDelete).toBeNull();
  });
});
