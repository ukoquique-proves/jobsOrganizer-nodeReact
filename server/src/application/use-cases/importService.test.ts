import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'fs/promises';
import { importService } from './importService.ts';
import { jobRepository } from '../../infrastructure/database/prisma/jobRepository.ts';

const sampleMd = `---
## Test Job

- **Company**: TestCo
- **Location**: Remote
- **URL**: https://test.com
- **Description**: Test description
- **Type**: FULL_TIME
- **Comments**: Some comments

`;

describe('importService.importMarkdownJobs', () => {
  beforeEach(() => {
    vi.spyOn(fs, 'readFile').mockResolvedValue(sampleMd as any);
    vi.spyOn(jobRepository, 'findByTitleAndCompany').mockResolvedValue(null as any);
    vi.spyOn(jobRepository, 'create').mockResolvedValue({} as any);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('creates new job when not exists', async () => {
    const result = await importService.importMarkdownJobs();

    expect(result.created).toBe(1);
    expect(result.skipped).toBe(0);
    expect(jobRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Test Job',
        company: 'TestCo',
        location: 'Remote',
        contactWebsite: 'https://test.com',
        description: 'Test description',
        type: expect.anything(),
        status: expect.anything(),
        priority: expect.anything(),
        comments: 'Some comments',
      })
    );
  });

  it('skips existing job', async () => {
    (jobRepository.findByTitleAndCompany as any).mockResolvedValue({ id: '1' });
    const result = await importService.importMarkdownJobs();

    expect(result.created).toBe(0);
    expect(result.skipped).toBe(1);
    expect(jobRepository.create).not.toHaveBeenCalled();
  });
});
