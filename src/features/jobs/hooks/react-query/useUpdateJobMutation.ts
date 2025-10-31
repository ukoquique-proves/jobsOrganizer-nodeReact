import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../../services/apiService';
import { Job, ApiJobDTO } from '../../../../shared/types';

export const useUpdateJobMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Job, Error, { id: string; job: ApiJobDTO }>({
    mutationFn: ({ id, job }) => apiService.updateJob(id, job),
    onSuccess: () => {
      // Invalidate and refetch jobs
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
};
