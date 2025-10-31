import { describe, it, expect, vi, beforeEach } from 'vitest';
import { JobService } from './jobService';
import { IJobRepository } from '../../domain/repositories/IJobRepository';
import { Job, JobStatus, JobType, Priority } from '@prisma/client';

// Mock Job Repository
const mockJobRepository: IJobRepository = {
  findAll: vi.fn(),
  findById: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
};

// Mock data
const mockJob: Job = {
  id: 'clx123abcde',
  title: 'Software Engineer',
  company: 'Tech Corp',
  location: 'Remote',
  type: JobType.FULL_TIME,
  status: JobStatus.NEW,
  priority: Priority.MEDIUM,
  technologies: ['React', 'Node.js'],
  description: 'A great job.',
  requirements: ['5 years of experience'],
  benefits: ['Health insurance'],
  salary: '100000',
  applicationDeadline: new Date(),
  dateAdded: new Date(),
  applicationDate: null,
  lastContact: null,
  notes: null,
  comments: null,
  contactEmail: null,
  contactPhone: null,
  contactWebsite: null,
  contactLinkedin: null,
  responses: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('JobService', () => {
  let jobService: JobService;

  beforeEach(() => {
    vi.clearAllMocks();
    jobService = new JobService(mockJobRepository);
  });

  describe('getAllJobs', () => {
    it('should return all jobs transformed from the database', async () => {
      // Arrange
      (mockJobRepository.findAll as vi.Mock).mockResolvedValue([mockJob]);

      // Act
      const result = await jobService.getAllJobs();

      // Assert
      expect(mockJobRepository.findAll).toHaveBeenCalledTimes(1);
      expect(result).toBeInstanceOf(Array);
      expect(result[0].id).toBe(mockJob.id);
      expect(result[0].title).toBe(mockJob.title);
    });
  });

  describe('createJob', () => {
    it('should create a new job and return it transformed', async () => {
      // Arrange
      const jobDTO = {
        title: 'Frontend Developer',
        company: 'Creative Inc.',
        location: 'New York, NY',
        type: 'FULL_TIME',
        technologies: ['Vue', 'CSS'],
        description: 'Job desc',
        requirements: ['reqs'],
      };

      (mockJobRepository.create as vi.Mock).mockResolvedValue(mockJob);

      // Act
      const result = await jobService.createJob(jobDTO as any);

      // Assert
      expect(mockJobRepository.create).toHaveBeenCalledTimes(1);
      expect(result.id).toBe(mockJob.id);
    });
  });
});
