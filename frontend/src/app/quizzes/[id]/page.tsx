'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { QuestionCard } from '@/components/QuestionCard';
import { useQuizQuery } from '@/hooks/useQuizQuery';

function QuizDetailsPageContent() {
  const params = useParams<{ id: string }>();
  const quizId = useMemo(() => Number(params.id), [params.id]);
  const quizQuery = useQuizQuery(quizId);

  if (!Number.isFinite(quizId) || quizId < 1) {
    return <p className="text-sm text-red-600">Invalid quiz id.</p>;
  }

  if (quizQuery.isLoading) {
    return <p className="text-sm text-muted-foreground">Loading quiz...</p>;
  }

  if (quizQuery.isError) {
    return (
      <p className="text-sm text-red-600">
        Could not load quiz details. Please try again.
      </p>
    );
  }

  const quiz = quizQuery.data;
  if (!quiz) {
    return <p className="text-sm text-muted-foreground">Quiz not found.</p>;
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="text-2xl font-semibold">{quiz.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {quiz.questions.length} question{quiz.questions.length === 1 ? '' : 's'}
      </p>

      <div className="mt-6 space-y-3">
        {quiz.questions.map((question, index) => (
          <QuestionCard
            key={question.id}
            index={index}
            question={{
              id: question.id,
              text: question.text,
              type: question.type,
              options: question.options ?? undefined,
              answers: question.answers ?? undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function QuizDetailsPage() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <main className="min-h-screen bg-background text-foreground">
      <QueryClientProvider client={queryClient}>
        <QuizDetailsPageContent />
      </QueryClientProvider>
    </main>
  );
}
