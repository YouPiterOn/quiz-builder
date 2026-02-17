import { QuizzesResponse, QuizzesResponseSchema } from '@/app/schemas/quizes';
import { useQuery } from '@tanstack/react-query';

export const useQuizzesQuery = (page: number, pageSize: number) => {
  return useQuery({
    queryKey: ['quizzes', page, pageSize],
    queryFn: async (): Promise<QuizzesResponse> => {
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001';
      const response = await fetch(
        `${apiBase}/quizzes?page=${page}&limit=${pageSize}`,
      );

      if (!response.ok) {
        throw new Error('Failed to fetch quizzes');
      }

      return QuizzesResponseSchema.parse(await response.json());
    },
    staleTime: 1000 * 60 * 5,
  });
};
