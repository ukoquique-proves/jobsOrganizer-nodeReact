import { Job, Response, ApiJobDTO } from '../../../../shared/types.ts';
import { IJobService } from './jobService';
import { IResponseService } from './responseService';
import { IImportService } from './importService';

import { API_BASE_URL } from '../../../config';

class ApiService implements IJobService, IResponseService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      // Handle 204 No Content responses
      if (response.status === 204) {
        return {} as T;
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Job endpoints
  async getJobs(): Promise<Job[]> {
    return this.request<Job[]>('/jobs');
  }

  async getJob(id: string): Promise<Job> {
    return this.request<Job>(`/jobs/${id}`);
  }

  async createJob(job: ApiJobDTO): Promise<Job> {
    return this.request<Job>('/jobs', {
      method: 'POST',
      body: JSON.stringify(job),
    });
  }

  async updateJob(id: string, job: ApiJobDTO): Promise<Job> {
    return this.request<Job>(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(job),
    });
  }

  async deleteJob(id: string): Promise<void> {
    return this.request<void>(`/jobs/${id}`, {
      method: 'DELETE',
    });
  }

  /**
   * PATCH /api/jobs/:id - Partial update of job fields (status, notes, priority)
   */
  async patchJob(id: string, fields: Partial<ApiJobDTO>): Promise<Job> {
    return this.request<Job>(`/jobs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(fields),
    });
  }

  // Response endpoints
  async createResponse(response: {
    jobId: string;
    date: string;
    type: string;
    message: string;
    sender: string;
  }): Promise<Response> {
    return this.request<Response>('/responses', {
      method: 'POST',
      body: JSON.stringify(response),
    });
  }

  async getJobResponses(jobId: string): Promise<Response[]> {
    return this.request<Response[]>(`/responses/job/${jobId}`);
  }

  async deleteResponse(id: string): Promise<void> {
    return this.request<void>(`/responses/${id}`, {
      method: 'DELETE',
    });
  }

  // Import endpoint
  async importFromMarkdown(): Promise<{ created: number; skipped: number; errors: unknown[] }> {
    return this.request<{ created: number; skipped: number; errors: unknown[] }>(
      '/import/markdown',
      {
        method: 'POST',
      }
    );
  }
}

export const apiService: IJobService & IResponseService & IImportService = new ApiService();
