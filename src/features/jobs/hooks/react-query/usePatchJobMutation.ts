import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../../services/apiService';
import { Job, ApiJobDTO } from '../../../../shared/types';

export const usePatchJobMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Job, Error, { id: string; fields: Partial<ApiJobDTO> }>({
    mutationFn: ({ id, fields }) => apiService.patchJob(id, fields),
    onSuccess: (updatedJob) => {
      // Update the specific job in the cache
      queryClient.setQueryData<Job[]>(['jobs'], (oldJobs = []) => 
        oldJobs.map(job => job.id === updatedJob.id ? updatedJob : job)
      );
    },
  });
};
