import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../../services/apiService';

export const useDeleteJobMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation<void, Error, string>({
    mutationFn: (id: string) => apiService.deleteJob(id),
    onSuccess: () => {
      // Invalidate and refetch jobs
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
};
