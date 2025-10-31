import { IJobRepository } from '../../domain/repositories/IJobRepository.js';
import { transformJobFromDB, transformJobToDB } from '../../utils/transformers.js';
import type { ApiJobDTO } from '../../../../shared/types.js';
import { Prisma, JobStatus, Priority } from '@prisma/client';
import { jobRepository } from '../../infrastructure/database/prisma/jobRepository.js';

export class JobService {
  constructor(private jobRepository: IJobRepository) {}

  async getAllJobs() {
    const jobs = await this.jobRepository.findAll();

    return jobs.map(transformJobFromDB);
  }

  async getJobById(id: string) {
    const job = await this.jobRepository.findById(id);

    if (!job) {
      return null;
    }

    return transformJobFromDB(job);
  }

  async createJob(jobData: ApiJobDTO) {
    const transformedData = transformJobToDB(jobData);
    const newJob = await this.jobRepository.create(transformedData);

    return transformJobFromDB(newJob);
  }

  async updateJob(id: string, jobData: ApiJobDTO) {
    const transformedData = transformJobToDB(jobData);
    const updatedJob = await this.jobRepository.update(id, transformedData);

    return transformJobFromDB(updatedJob);
  }

  async deleteJob(id: string) {
    return this.jobRepository.remove(id);
  }

  async updateJobStatus(id: string, status: string) {
    const updateData: Prisma.JobUpdateInput = { status: status.toUpperCase() as JobStatus };

    if (status.toUpperCase() === 'APPLIED') {
      updateData.applicationDate = new Date();
    }
    const updatedJob = await this.jobRepository.update(id, updateData);

    return transformJobFromDB(updatedJob);
  }

  async updateJobNotes(id: string, notes: string) {
    const updatedJob = await this.jobRepository.update(id, { notes });

    return transformJobFromDB(updatedJob);
  }

  /**
   * PATCH /api/jobs/:id - Partial update of job fields (status, notes, priority)
   */
  async patchJob(id: string, fields: Partial<{ status: string; notes: string; priority: string }>) {
    const updateData: Prisma.JobUpdateInput = {};
    const { status, notes, priority } = fields;

    if (status) {
      updateData.status = status.toUpperCase() as JobStatus;
      if (status.toUpperCase() === 'APPLIED') {
        updateData.applicationDate = new Date();
      }
    }
    if (notes) {
      updateData.notes = notes;
    }
    if (priority) {
      updateData.priority = priority.toUpperCase() as Priority;
    }
    const updatedJob = await this.jobRepository.update(id, updateData);

    return transformJobFromDB(updatedJob);
  }
}

export const jobService = new JobService(jobRepository);
