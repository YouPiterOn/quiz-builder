import { z } from 'zod';

export const QuizListItemSchema = z.object({
  id: z.number(),
  title: z.string(),
  questionCount: z.number(),
});

export type QuizListItem = z.infer<typeof QuizListItemSchema>;

export const QuizzesResponseSchema = z.object({
  data: z.array(QuizListItemSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
});

export type QuizzesResponse = z.infer<typeof QuizzesResponseSchema>;
