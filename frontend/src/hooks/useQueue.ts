import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/services/api/api.service';
import { QueueItem } from '@/types';

export const useQueue = () => {
  const queryClient = useQueryClient();

  const queueQuery = useQuery<QueueItem[]>({
    queryKey: ['queue'],
    queryFn: async () => {
      const res = await api.get('/queue');
      return res.data;
    },
  });

  const joinQueueMutation = useMutation({
    mutationFn: async (data: Partial<QueueItem>) => {
      const res = await api.post('/queue/join', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: QueueItem['status'] }) => {
      const res = await api.patch(`/queue/${id}/status`, { status });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  return {
    queue: queueQuery.data || [],
    isLoading: queueQuery.isLoading,
    joinQueue: joinQueueMutation.mutate,
    updateStatus: updateStatusMutation.mutate,
  };
};