import { IJobRepository } from '../domain/repositories/IJobRepository.js';
import { IResponseRepository } from '../domain/repositories/IResponseRepository.js';
import { JobService } from '../application/use-cases/jobService.js';
import { ResponseService } from '../application/use-cases/responseService.js';
import { ImportService } from '../application/use-cases/importService.js';
import { jobRepository } from '../infrastructure/database/prisma/jobRepository.js';
import { responseRepository } from '../infrastructure/database/prisma/responseRepository.js';

class Container {
  private services: Map<string, any> = new Map();

  // Register a service with a factory function
  register<T>(name: string, factory: () => T): void {
    this.services.set(name, factory);
  }

  // Resolve a service by name
  resolve<T>(name: string): T {
    const factory = this.services.get(name);
    if (!factory) {
      throw new Error(`Service ${name} not registered`);
    }
    return factory();
  }

  // Register all services
  registerServices(): void {
    // Repositories
    this.register<IJobRepository>('IJobRepository', () => jobRepository);
    this.register<IResponseRepository>('IResponseRepository', () => responseRepository);

    // Services
    this.register<JobService>('JobService', () => {
      const jobRepo = this.resolve<IJobRepository>('IJobRepository');
      return new JobService(jobRepo);
    });

    this.register<ResponseService>('ResponseService', () => {
      const responseRepo = this.resolve<IResponseRepository>('IResponseRepository');
      return new ResponseService(responseRepo);
    });

    this.register<ImportService>('ImportService', () => {
      const jobRepo = this.resolve<IJobRepository>('IJobRepository');
      return new ImportService(jobRepo);
    });
  }

  // Getters for commonly used services
  getJobService(): JobService {
    return this.resolve<JobService>('JobService');
  }

  getResponseService(): ResponseService {
    return this.resolve<ResponseService>('ResponseService');
  }

  getImportService(): ImportService {
    return this.resolve<ImportService>('ImportService');
  }
}

// Create and configure the container
export const container = new Container();
container.registerServices();
