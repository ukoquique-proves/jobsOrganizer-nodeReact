import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ResponseService } from './responseService.js';
import { IResponseRepository } from '../../domain/repositories/IResponseRepository.js';
import { Response as PrismaResponse, ResponseType } from '@prisma/client';

// Mock repository
const mockRepo: IResponseRepository = {
  findByJobId: vi.fn(),
  create: vi.fn(),
  remove: vi.fn(),
};

const now = new Date();
const mockResponse: PrismaResponse = {
  id: 'res123',
  jobId: 'job123',
  date: now,
  type: ResponseType.EMAIL,
  message: 'Hello',
  sender: 'Alice',
  createdAt: now,
  updatedAt: now,
};

describe('ResponseService', () => {
  let service: ResponseService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new ResponseService(mockRepo);
  });

  describe('getByJobId', () => {
    it('should return mapped responses', async () => {
      (mockRepo.findByJobId as vi.Mock).mockResolvedValue([mockResponse]);

      const result = await service.getByJobId('job123');

      expect(mockRepo.findByJobId).toHaveBeenCalledTimes(1);
      expect(result).toEqual([
        {
          id: 'res123',
          date: now.toISOString(),
          type: 'email',
          message: 'Hello',
          sender: 'Alice',
        },
      ]);
    });
  });

  describe('create', () => {
    it('should create and return new response', async () => {
      const data = {
        jobId: 'job123',
        date: now.toISOString(),
        type: 'email',
        message: 'Hello',
        sender: 'Alice',
      };

      (mockRepo.create as vi.Mock).mockResolvedValue(mockResponse);

      const result = await service.create(data as any);

      expect(mockRepo.create).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        id: 'res123',
        date: now.toISOString(),
        type: 'email',
        message: 'Hello',
        sender: 'Alice',
      });
    });
  });

  describe('delete', () => {
    it('should call remove on repository', async () => {
      await service.delete('res123');

      expect(mockRepo.remove).toHaveBeenCalledTimes(1);
      expect(mockRepo.remove).toHaveBeenCalledWith('res123');
    });
  });
});
