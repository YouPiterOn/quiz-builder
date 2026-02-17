import { z } from 'zod';

export const QuestionTypeSchema = z.enum(['boolean', 'input', 'checkbox']);

export const QuizQuestionSchema = z.object({
  id: z.number(),
  text: z.string(),
  type: QuestionTypeSchema,
  options: z.array(z.string()).nullable().optional(),
  answers: z.array(z.string()).nullable().optional(),
});

export const QuizDetailsSchema = z.object({
  id: z.number(),
  title: z.string(),
  questions: z.array(QuizQuestionSchema),
});

export type QuizDetails = z.infer<typeof QuizDetailsSchema>;
