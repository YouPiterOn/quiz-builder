import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteQuizMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001';
      const response = await fetch(`${apiBase}/quizzes/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete quiz ${id}`);
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });
};
