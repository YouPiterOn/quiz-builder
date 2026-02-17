import { useQuery } from '@tanstack/react-query';
import { QuizDetails, QuizDetailsSchema } from '@/app/schemas/quizDetails';

export const useQuizQuery = (quizId: number) => {
  return useQuery({
    queryKey: ['quiz', quizId],
    enabled: Number.isFinite(quizId) && quizId > 0,
    queryFn: async (): Promise<QuizDetails> => {
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001';
      const response = await fetch(`${apiBase}/quizzes/${quizId}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch quiz ${quizId}`);
      }

      const payload = (await response.json()) as unknown;
      return QuizDetailsSchema.parse(payload);
    },
  });
};
