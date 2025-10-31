import { Job, ApiJobDTO } from '../../../../shared/types.ts';

export interface IJobService {
  getJobs(): Promise<Job[]>;
  getJob(id: string): Promise<Job>;
  createJob(job: ApiJobDTO): Promise<Job>;
  updateJob(id: string, job: ApiJobDTO): Promise<Job>;

  deleteJob(id: string): Promise<void>;
  /** Partial update of job fields (status, notes, priority) */
  patchJob(id: string, fields: Partial<ApiJobDTO>): Promise<Job>;
}
