'use client';

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { useState } from 'react';
import { QuizCard } from '@/components/QuizCard';
import { useDeleteQuizMutation } from '@/hooks/useDeleteQuizMutation';
import { useQuizzesQuery } from '@/hooks/useQuizesQuery';

const PAGE_SIZE = 10;

function QuizzesPageContent() {
  const [page, setPage] = useState(1);
  const quizzesQuery = useQuizzesQuery(page, PAGE_SIZE);
  const deleteQuizMutation = useDeleteQuizMutation();

  async function deleteQuiz(id: number): Promise<void> {
    await deleteQuizMutation.mutateAsync(id);
  }

  if (quizzesQuery.isLoading) {
    return <p className="text-sm text-muted-foreground">Loading quizzes...</p>;
  }

  if (quizzesQuery.isError) {
    return (
      <p className="text-sm text-red-600">
        Could not load quizzes. Please try again.
      </p>
    );
  }

  const quizzes = quizzesQuery.data?.data ?? [];
  const totalPages = quizzesQuery.data?.totalPages ?? 1;

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-10">
      <h1 className="text-2xl font-semibold">Quizzes</h1>

      {quizzes.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No quizzes found.</p>
      ) : (
        <div className="mt-6 space-y-3">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              id={quiz.id}
              title={quiz.title}
              questionCount={quiz.questionCount}
              onDelete={deleteQuiz}
            />
          ))}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setPage((value) => Math.max(1, value - 1))}
          disabled={page === 1}
          className="rounded-md border border-border bg-background px-3 py-2 text-sm disabled:opacity-50"
        >
          Previous
        </button>

        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </p>

        <button
          type="button"
          onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
          disabled={page >= totalPages}
          className="rounded-md border border-border bg-background px-3 py-2 text-sm disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default function QuizzesPage() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <main className="min-h-screen bg-background text-foreground">
      <QueryClientProvider client={queryClient}>
        <QuizzesPageContent />
      </QueryClientProvider>
    </main>
  );
}
