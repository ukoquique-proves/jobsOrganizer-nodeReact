import { useQuery } from '@tanstack/react-query';
import { apiService } from '../../services/apiService';
import { Job } from '../../../../shared/types';
import { calculatePriority } from '../../../../shared/utils/jobUtils';
import { normalizeContactInfo } from '../../../../shared/utils/contactUtils';

export const useJobsQuery = () => {
  return useQuery<Job[], Error>({
    queryKey: ['jobs'],
    queryFn: async () => {
      const fetchedJobs = await apiService.getJobs();
      const processedJobs = fetchedJobs.map(job => {
        const priority = calculatePriority(job);
        const normalized = normalizeContactInfo(job);
        return { ...normalized, priority };
      });
      return processedJobs;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
